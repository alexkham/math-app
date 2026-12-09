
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
//     'law of sines',
//     'law of cosines',
//     'solving oblique triangles',
//     'ambiguous case SSA',
//     'triangle area trigonometry',
//     'Herons formula',
//     'sine rule',
//     'cosine rule',
//     'ASA AAS triangle',
//     'SAS triangle',
//     'SSS triangle',
//     'when to use law of sines',
//     'when to use law of cosines',
//     'triangle notation sides angles'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — aggregation: ambiguous-case (SSA) subcases
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Type of angle A</th>
//       <th style="${tableHeaders.aggregation}">Condition (with h = b·sin A)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Number of triangles</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; h</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0 (a too short to reach)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = h</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1 (right triangle)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">h &lt; a &lt; b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 (both acute and obtuse B valid)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1 (only acute B valid)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A obtuse</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≤ b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0 (side opposite obtuse must be longest)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A obtuse</td>
//       <td style="padding: 12px 15px; color: #34495e;">a &gt; b</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">1</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — comparison: SAS area formula vs Heron's formula
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Formula</th>
//       <th style="${tableHeaders.comparison}">Required input</th>
//       <th style="${tableHeaders.comparison}">Best for</th>
//       <th style="${tableHeaders.comparison}">Limitations</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A = ½ ab sin C</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides + included angle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SAS configuration; max at C = 90°</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires a known angle</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Heron&apos;s: √(s(s−a)(s−b)(s−c))</td>
//       <td style="padding: 12px 15px; color: #34495e;">three sides only (s = (a+b+c)/2)</td>
//       <td style="padding: 12px 15px; color: #34495e;">SSS when only area is sought, no angle computation needed</td>
//       <td style="padding: 12px 15px; color: #34495e;">yields no angle information</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: configuration → law decision
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Configuration</th>
//       <th style="${tableHeaders.summary}">What is given</th>
//       <th style="${tableHeaders.summary}">Start with</th>
//       <th style="${tableHeaders.summary}">Then use</th>
//       <th style="${tableHeaders.summary}">Number of solutions</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AAS</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two angles and a non-included side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A + B + C = 180° to get the third angle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining sides</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ASA</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two angles and the included side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A + B + C = 180° to get the third angle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining sides</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">SSA</a></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides and an angle opposite one of them</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for the unknown sine</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check both supplementary angle solutions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0, 1, or 2 (ambiguous case)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">SAS</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides and the included angle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Cosines for the third side</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining angles</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SSS</td>
//       <td style="padding: 12px 15px; color: #34495e;">all three sides</td>
//       <td style="padding: 12px 15px; color: #34495e;">Law of Cosines for the largest angle</td>
//       <td style="padding: 12px 15px; color: #34495e;">Law of Sines for remaining angles</td>
//       <td style="padding: 12px 15px; color: #34495e;">1 if triangle inequality holds; 0 otherwise</td>
//     </tr>
//   </tbody>
// </table>
// `

//   const faqQuestions = {
//     obj1: {
//       question: "What is the Law of Sines?",
//       answer: "The Law of Sines states that in any triangle, the ratio of each side to the sine of its opposite angle is constant: a/sinA = b/sinB = c/sinC. It is used to solve triangles when you know two angles and one side (ASA or AAS), or two sides and an angle opposite one of them (SSA, the ambiguous case)."
//     },
//     obj2: {
//       question: "What is the Law of Cosines?",
//       answer: "The Law of Cosines generalizes the Pythagorean theorem to all triangles: c² = a² + b² - 2ab·cos(C). It reduces to the Pythagorean theorem when C = 90°. It is used when you know two sides and the included angle (SAS) or all three sides (SSS) and need to find a missing side or angle."
//     },
//     obj3: {
//       question: "What is the ambiguous case (SSA)?",
//       answer: "The ambiguous case arises when two sides and a non-included angle are known (SSA). Depending on the measurements, this configuration can produce zero solutions (no triangle exists), exactly one solution, or two distinct triangles. The ambiguity occurs because the sine function gives the same value for supplementary angles, so two different angles may satisfy the equation."
//     },
//     obj4: {
//       question: "How do you choose between the Law of Sines and the Law of Cosines?",
//       answer: "Use the Law of Sines when you have a known angle-side opposite pair plus one additional piece (ASA, AAS, or SSA). Use the Law of Cosines when you have two sides and the included angle (SAS) or all three sides (SSS). The Law of Cosines is the only option when no angle-side opposite pair is available."
//     },
//     obj5: {
//       question: "How do you find the area of a triangle using trigonometry?",
//       answer: "When two sides and the included angle are known, the area is A = (1/2)ab·sin(C). This formula works for any triangle and reduces to the standard (1/2)·base·height formula when the angle is 90°. When all three sides are known, Heron's formula gives A = √(s(s-a)(s-b)(s-c)) where s = (a+b+c)/2 is the semi-perimeter."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Law of Sines and Law of Cosines",
//       "description": "Master the Law of Sines and Law of Cosines for oblique triangles, the ambiguous case, triangle area formulas, and Heron's formula.",
//       "url": "https://www.learnmathclass.com/trigonometry/sines-cosines-law",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
//       "about": { "@type": "Thing", "name": "Law of Sines and Law of Cosines" },
//       "teaches": [
//         "Standard triangle notation for sides and angles",
//         "The Law of Sines and when to use it",
//         "The ambiguous case (SSA) and its possible outcomes",
//         "The Law of Cosines and when to use it",
//         "Choosing between the two laws based on given information",
//         "Triangle area using the formula A = (1/2)ab sin(C)",
//         "Heron's formula for area from three sides",
//         "Applications of triangle solving in real-world problems",
//         "Mapping triangle configurations (AAS, ASA, SSA, SAS, SSS) to the appropriate solving strategy"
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
//         { "@type": "ListItem", "position": 3, "name": "Law of Sines and Cosines", "item": "https://www.learnmathclass.com/trigonometry/sines-cosines-law" }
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


// const sectionsContent={
//    obj0: {
//     title: `Key Terms`,
//     content: `
// - [Sine](!/trigonometry/definitions#sine) — the function at the core of both laws
// - [Cosine](!/trigonometry/definitions#cosine) — appears in the Law of Cosines correction term
// - [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — angles summing to $180°$, central to the ambiguous case
// - [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — used to recover angles from computed sides

// ## Formulas Used

// - [Law of Sines](!/trigonometry/formulas#law_of_sines)    —    $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$
// - [Law of Cosines](!/trigonometry/formulas#law_of_cosines) — $c^2 = a^2 + b^2 - 2ab\\cos C$
// - [Law of Tangents](!/trigonometry/formulas#law_of_tangents) — $\\frac{a - b}{a + b} = \\frac{\\tan\\frac{A - B}{2}}{\\tan\\frac{A + B}{2}}$
// - [Triangle Area - SAS](!/trigonometry/formulas#triangle_area_-_sas) — $A = \\frac{1}{2}ab\\sin C$
// - [Herons Formula](!/trigonometry/formulas#herons_formula) — $A = \\sqrt{s(s-a)(s-b)(s-c)}$
// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
//     link: '',
//   },
 
    
//      notation: {
//     title: `Triangle Notation`,
//     lead: `The labeling convention every triangle-solving statement assumes: case-paired letters, the side-angle teams they form, and two reserved letters the formulas lean on. The angle-sum constraint $A + B + C = 180°$ rides along — knowing two angles always gives the third.`,
//     inherited: `$\\sin$ and $\\cos$ come from the [right triangle page](!/trigonometry/right-triangle#notation), degrees and radians from [angle measure](!/trigonometry/degrees-radians#notation); the general-solution machinery for recovered angles lives with [solution sets](!/trigonometry/equations#notation).`,
//     entries: [
//       {
//         id: 'case-pairing',
//         tex: `$A, B, C$ · $a, b, c$`,
//         read: `capital A, B, C; lowercase a, b, c`,
//         means: `Case carries the geometry: capitals name the vertices — and the angles at them — while each lowercase letter names the side opposite its capital. $a$ faces $A$ from across the triangle, and every capital does double duty as point and angle measure.`,
//         cases: `The convention retires the [right-triangle labels](!/trigonometry/right-triangle#notation) — opp/adj/hyp give way to opposite-pairing — and the [Greek dress code](!/trigonometry/degrees-radians#notation) yields to Latin capitals inside triangle work.`,
//         confusedWith: `Adjacency. $a$ is not a side touching $A$ — it is the one side that avoids $A$ entirely, running between $B$ and $C$; reading "$a$ belongs to $A$" as adjacency inverts the whole convention.`,
//       },
//       {
//         id: 'side-angle-pairs',
//         tex: `$(a, A)$`,
//         read: `the side-angle pair a, A`,
//         means: `Pairs travel together: $(a, A)$, $(b, B)$, $(c, C)$ — one side and the angle directly across. **The Law of Sines** below is written entirely in these teams: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.`,
//         cases: `A complete pair is the price of admission — the strategies of **When to Use the Law of Sines** below are stated as "one complete pair plus one more piece"; the common ratio itself equals $2R$, twice the circumradius.`,
//         confusedWith: `A coordinate point. The parentheses group a team, not a location — $(a, A)$ mixes a length with an angle and plots nowhere.`,
//       },
//       {
//         id: 'reserved-letters',
//         tex: `$s$ · $R$`,
//         read: `little s, the semiperimeter; capital R, the circumradius`,
//         means: `Two reserved letters of triangle-solving: $s = \\frac{a+b+c}{2}$, half the perimeter, the workhorse of **Heron's Formula** below; and $R$, the radius of the circle through all three vertices, surfacing in $\\frac{a}{\\sin A} = 2R$.`,
//         cases: `Both are strong enough conventions to appear undefined in careless texts — a bare $s$ in a triangle formula means semiperimeter unless stated otherwise, and lowercase $r$ stays reserved for the inscribed circle.`,
//         confusedWith: `Arc length's $s$. The same letter measures the [arc](!/trigonometry/degrees-radians) in $s = r\\theta$ — an unrelated job; no circle in sight is the tell that Heron's $s$ is meant.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/trigonometry`,
//     symbolsLabel: `All trigonometry symbols`,
//     parentHref: `/trigonometry`,
//     parentLabel: `Trigonometry`,
//   },
//   obj2: {
//     title: `The Law of Sines`,
//     content: `The Law of Sines states that in any triangle, the ratio of each side to the sine of its opposite angle is constant:

// @academic[formula_callout:Law of Sines
// $$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$
// /trigonometry/formulas#law_of_sines]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Equivalently, the sines are proportional to their opposite sides:

// $$\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$$

// The common ratio $\\frac{a}{\\sin A}$ has a geometric interpretation: it equals the diameter of the circumscribed circle (the circle passing through all three vertices). If $R$ is the circumradius, then $\\frac{a}{\\sin A} = 2R$.

// The derivation proceeds by dropping an altitude from one vertex to the opposite side. In a triangle with vertices $A$, $B$, $C$, drop an altitude $h$ from $C$ to side $c$. This altitude can be expressed two ways:

// $$h = b\\sin A \\quad \\text{and} \\quad h = a\\sin B$$

// Setting these equal: $b\\sin A = a\\sin B$, which rearranges to $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. Repeating with an altitude from a different vertex produces the full three-way equality.

// The derivation works whether the triangle is acute or obtuse, though the obtuse case requires a slight adjustment (the altitude falls outside the triangle, and the supplementary angle identity $\\sin(180° - \\theta) = \\sin\\theta$ is invoked).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `When to Use the Law of Sines`,
//     content: `The Law of Sines requires at least one complete side-angle pair — a side and its opposite angle — to get started. Given one complete pair, the law can find any other side or angle if one additional piece of information is provided.

// **AAS (Angle-Angle-Side):** Two angles and a non-included side are known. The third angle follows from $A + B + C = 180°$. Then the Law of Sines finds the remaining two sides.

// Example: $A = 40°$, $B = 70°$, $a = 10$. Then $C = 180° - 40° - 70° = 70°$. From the Law of Sines:

// $$\\frac{10}{\\sin 40°} = \\frac{b}{\\sin 70°} \\quad \\Rightarrow \\quad b = \\frac{10\\sin 70°}{\\sin 40°}$$

// **ASA (Angle-Side-Angle):** Two angles and the included side are known. The third angle is computed first, then the Law of Sines provides the remaining sides. The distinction from AAS is organizational — the method is identical once the third angle is found.

// **SSA (Side-Side-Angle):** Two sides and an angle opposite one of them are known. This is the only configuration where the Law of Sines is the starting tool but the solution may not be unique — the ambiguous case (see below).

// The Law of Sines cannot start a solution when no complete side-angle pair is available. In SAS and SSS configurations, the Law of Cosines must be used first.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//  obj4: {
//     title: `The Ambiguous Case (SSA)`,
//     content: `When two sides and an angle opposite one of them are given — say $a$, $b$, and $A$ — the data may determine zero, one, or two distinct triangles. This is the ambiguous case, and it arises because the Law of Sines produces a sine value for the unknown angle, and $\\sin B = k$ (with $0 < k < 1$) has two solutions in $[0°, 180°)$: one acute ($B_1$) and one obtuse ($B_2 = 180° - B_1$).

// The analysis depends on whether $A$ is acute or obtuse, and on the relative sizes of $a$ and $b$.

// **When** $A$ **is acute:** Compute the height from the vertex opposite $b$: $h = b\\sin A$. This is the shortest distance from that vertex to the line containing side $a$.

// - If $a < h$: the side $a$ is too short to reach the opposite side. No triangle exists.
// - If $a = h$: the side $a$ just reaches, forming a right angle. Exactly one (right) triangle.
// - If $h < a < b$: the side $a$ reaches the opposite side at two different positions. Two distinct triangles exist.
// - If $a \\geq b$: only the acute solution for $B$ is geometrically valid (the obtuse candidate would make $A + B > 180°$). One triangle.

// **When** $A$ **is obtuse:**

// - If $a \\leq b$: no triangle (the side opposite the obtuse angle must be the longest).
// - If $a > b$: exactly one triangle (the obtuse angle is at $A$, so $B$ must be acute).

// In practice, the safest approach is computational: use the Law of Sines to find $\\sin B$, check whether the value is valid ($\\leq 1$), then check whether both the acute and obtuse solutions for $B$ produce a valid triangle (i.e., whether $A + B < 180°$ in each case).

// The six geometric subcases — four for an acute $A$ and two for an obtuse $A$ — collect into the decision table below.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `The Law of Cosines`,
//     content: `The Law of Cosines relates the three sides of a triangle to the cosine of one of its angles:

// @academic[formula_callout:Law of Cosines
// $$c^2 = a^2 + b^2 - 2ab\\cos C$$
// /trigonometry/formulas#law_of_cosines]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// Equivalently:

// $$a^2 = b^2 + c^2 - 2bc\\cos A$$
// $$b^2 = a^2 + c^2 - 2ac\\cos B$$

// Each form involves one angle and all three sides. The formula generalizes the Pythagorean theorem: when $C = 90°$, $\\cos C = 0$, and the equation reduces to $c^2 = a^2 + b^2$. The correction term $-2ab\\cos C$ accounts for the deviation from a right angle. When $C < 90°$ (acute), $\\cos C > 0$, and $c^2 < a^2 + b^2$. When $C > 90°$ (obtuse), $\\cos C < 0$, and $c^2 > a^2 + b^2$.

// The derivation uses coordinate geometry. Place the triangle with vertex $C$ at the origin, side $a$ along the positive $x$-axis. Then $B = (a, 0)$ and $A = (b\\cos C, b\\sin C)$. The distance from $A$ to $B$ is:

// $$c = \\sqrt{(b\\cos C - a)^2 + (b\\sin C)^2}$$

// Squaring and expanding:

// $$c^2 = b^2\\cos^2 C - 2ab\\cos C + a^2 + b^2\\sin^2 C = a^2 + b^2(\\cos^2 C + \\sin^2 C) - 2ab\\cos C$$

// Since $\\cos^2 C + \\sin^2 C = 1$ (the Pythagorean [identity](!/trigonometry/identities)):

// $$c^2 = a^2 + b^2 - 2ab\\cos C$$`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `When to Use the Law of Cosines`,
//     content: `The Law of Cosines is the starting tool when no complete side-angle pair is available — that is, when the Law of Sines cannot begin.

// **SAS (Side-Angle-Side):** Two sides and the included angle are known. The Law of Cosines directly computes the third side. Once all three sides and one angle are known, the remaining angles can be found using the Law of Sines (or the Law of Cosines again).

// Example: $a = 8$, $b = 6$, $C = 50°$. Find $c$:

// $$c^2 = 8^2 + 6^2 - 2(8)(6)\\cos 50° = 64 + 36 - 96\\cos 50° \\approx 100 - 61.7 = 38.3$$

// $$c \\approx 6.19$$

// **SSS (Side-Side-Side):** All three sides are known, and the angles must be found. Rearrange the Law of Cosines to solve for an angle:

// $$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$$

// Compute $\\cos C$, then apply [arccosine](!/trigonometry/inverse-functions) to find $C$. Repeat for another angle, or use $A + B + C = 180°$ for the third.

// A practical strategy for SSS: find the largest angle first (the one opposite the longest side). If its cosine is negative, the angle is obtuse, and the triangle contains an obtuse angle. If positive, all angles are acute. Finding the largest angle first resolves this question immediately, and the remaining angles (which must be acute) can be found more safely with the Law of Sines — since arcsine of a positive value always gives an acute angle, there is no ambiguity.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Choosing Between the Two Laws`,
//     content: `The decision framework is straightforward and depends entirely on what information is available:

// **Start with the Law of Sines when:**
// - AAS — two angles and a non-included side
// - ASA — two angles and the included side (find the third angle first)
// - SSA — two sides and an angle opposite one of them (watch for the ambiguous case)

// In each of these, at least one complete side-angle pair $(a, A)$ is either given or immediately obtainable.

// **Start with the Law of Cosines when:**
// - SAS — two sides and the included angle
// - SSS — all three sides, no angles

// In these configurations, no complete pair exists until after the first computation.

// **In combination:** Many problems require both laws. A typical SAS problem uses the Law of Cosines to find the third side, then switches to the Law of Sines for the remaining angles (which is faster than applying the Law of Cosines twice more). A typical SSS problem uses the Law of Cosines for the first (largest) angle, then switches to the Law of Sines for efficiency.

// **Configuration not possible:**
// - AAA — three angles, no sides. This determines the shape of the triangle (similarity class) but not its size. There is no unique solution.
// - Only one or two pieces of information — insufficient to determine any triangle.

// Any other combination of three pieces of information (out of three sides and three angles) falls into one of the cases above and is solvable by the appropriate law or combination.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Area of a Triangle Using Trigonometry`,
//     content: `The standard area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ requires knowing the height, which is often not directly given. Trigonometry provides an alternative that uses two sides and the included angle:

// @academic[formula_callout:Triangle Area - SAS
// $$A = \\frac{1}{2}ab\\sin C$$
// /trigonometry/formulas#triangle_area_-_sas]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// where $a$ and $b$ are two sides and $C$ is the angle between them.

// The derivation is direct. Drop an altitude $h$ from vertex $C$ to side $c$. Then $h = a\\sin B$ (from the right triangle formed). But the formula is more naturally derived as $h = b\\sin A$ from one perspective or $h = a\\sin B$ from another. Using $h = b\\sin A$:

// $$\\text{Area} = \\frac{1}{2} \\times a \\times h = \\frac{1}{2} \\times a \\times b\\sin C$$

// This holds for all triangles — acute, right, or obtuse. For a right triangle with $C = 90°$, $\\sin C = 1$, and the formula reduces to $\\frac{1}{2}ab$, consistent with the standard formula (where $a$ and $b$ are the legs).

// The formula requires exactly the SAS configuration: two sides and the included angle. If other configurations are given, the missing information must be found first using the Law of Sines or Law of Cosines.

// Note that $\\sin C > 0$ for all valid triangle angles ($0° < C < 180°$), so the area is always positive. The area is maximized when $C = 90°$ (for fixed side lengths), since $\\sin C$ achieves its maximum at $90°$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Heron&apos;s Formula`,
//     content: `When all three sides of a triangle are known but no angle has been computed, the area can be found directly using Heron&apos;s formula — without first finding any angle.

// Compute the semi-perimeter:

// $$s = \\frac{a + b + c}{2}$$

// Then the area is:

// @academic[formula_callout:Herons Formula
// $$A = \\sqrt{s(s-a)(s-b)(s-c)}$$
// /trigonometry/formulas#herons_formula]@

// @academic[formulas_link:Browse all trigonometry formulas
// /trigonometry/formulas]@

// **Example:** A triangle with sides $a = 5$, $b = 7$, $c = 9$.

// $$s = \\frac{5 + 7 + 9}{2} = \\frac{21}{2} = 10.5$$

// $$A = \\sqrt{10.5 \\times 5.5 \\times 3.5 \\times 1.5} = \\sqrt{10.5 \\times 5.5 \\times 3.5 \\times 1.5}$$

// $$= \\sqrt{303.1875} \\approx 17.41$$

// Heron&apos;s formula can be derived from the trigonometric area formula $\\frac{1}{2}ab\\sin C$ combined with the Law of Cosines. Express $\\cos C$ in terms of the sides, use $\\sin^2 C = 1 - \\cos^2 C$ to find $\\sin C$, substitute into the area formula, and simplify. The algebra is substantial but the result is elegant.

// The formula has the advantage of requiring only side lengths — no angles, no trigonometric function evaluations. It is useful when the sides are given numerically and the area is the only quantity sought. Its disadvantage is that it provides no angle information; if angles are also needed, the Law of Cosines is a more efficient starting point.

// A validity check: $s - a$, $s - b$, and $s - c$ must all be positive. If any of them is zero or negative, the three given lengths do not form a valid triangle (they violate the triangle inequality).

// The two area formulas — the SAS form and Heron&apos;s formula — sit side by side on what input they require and where each is the right choice.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Applications`,
//     content: `The Law of Sines and Law of Cosines apply wherever distances or angles must be determined indirectly — situations where direct measurement is impossible or impractical.

// **Surveying and land measurement.** A surveyor measures two distances and the angle between them (SAS) to determine the third distance — for example, the width of a river or the length of a property boundary obscured by terrain. Alternatively, from two known positions a measured distance apart, a surveyor observes the angles to a remote point (ASA) and computes the distance to it.

// **Navigation.** A ship or aircraft determines its position by measuring bearings (angles) to two known landmarks. The triangle formed by the vessel and the two landmarks is solved using the Law of Sines (typically an AAS or ASA configuration), yielding the distances from the vessel to each landmark.

// **Physics and engineering.** Forces acting at angles are resolved using the Law of Cosines. Two forces of known magnitudes acting at a known angle produce a resultant whose magnitude is computed by treating the force vectors as sides of a triangle — the Law of Cosines gives the resultant magnitude, and the Law of Sines gives the angle the resultant makes with each component force.

// **Indirect measurement.** The height of a mountain, the distance to a star (via parallax), or the span of a bridge can be determined by measuring accessible distances and angles and solving the resulting triangle. Each problem reduces to identifying the triangle, classifying the known information (AAS, ASA, SAS, SSA, SSS), and applying the appropriate law.

// In every application, the first step is geometric: identify the triangle, label the known and unknown elements, and determine which law applies. The computation follows mechanically from there.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//     // NEW capstone section: obj11
//     obj11:{
//       title:`Summary: Configuration to Solving Strategy`,
//       content:`Solving an oblique triangle reduces to a single decision: identify the configuration of given information and apply the appropriate law (or sequence of laws). The table below maps every solvable three-piece configuration — AAS, ASA, SSA, SAS, SSS — to the law that opens the problem, the law that finishes it, and the number of triangles the data determines. The SSA row links to the ambiguous-case detail covered above.`,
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
//   title: `Solving Triangles Without a Right Angle`,
//   content: `[Right triangle trigonometry](!/trigonometry/right-triangle) solves triangles that contain a $90°$ angle. Most triangles do not. A triangle formed by three survey markers, three cities on a map, or three forces acting on an object will almost never include a right angle. These oblique triangles — triangles with no right angle — require different tools.

// The Law of Sines and the Law of Cosines are those tools. Together, they provide a complete framework for solving any triangle given sufficient information: finding unknown sides from known angles and sides, finding unknown angles from known sides, computing areas, and handling the geometric ambiguities that arise when the given data does not determine a unique triangle. The Law of Cosines generalizes the Pythagorean theorem — reducing to it exactly when one angle is $90°$ — while the Law of Sines provides a proportional relationship between sides and the sines of their opposite angles. Which law to apply depends entirely on what is known: the configuration of given sides and angles determines the starting point, and the two laws often work in sequence to complete the solution.

// `,
// }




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
//         title: "Law of Sines and Cosines | Learn Math Class",
//         description: "Master the Law of Sines and Law of Cosines for oblique triangles: the ambiguous case, choosing the right law, triangle area, and Heron's formula.",
//         keywords: keyWords.join(", "),
//         url: "/trigonometry/sines-cosines-law",
//          name: "Law of Sines and Law of Cosines"
//       },

//        }
//     }
//    }

// export default function SinesCosinesLawPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj4Table,
//   obj9Table,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Law of Sines and Cosines</h1>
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
import renderTriangleLabelV2 from '@/app/utils/illustrations/trigonometry/triangles/triangleLabel.v2'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve triangles without a right angle. The page covers the law of sines and when to use it, the ambiguous SSA case, the law of cosines and when to use it, how to choose between the two laws, triangle area with trigonometry and Heron's formula, and applications.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="10,60 70,60 30,16" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.4" stroke-linejoin="round"/><text x="7" y="66" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="73" y="66" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">B</text><text x="30" y="12" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">C</text><text x="40" y="67" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">c</text><text x="55" y="36" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">a</text><text x="16" y="36" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">b</text><text x="40" y="77" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">a/sin A = b/sin B</text></svg>`,
}

const sw_lawApplications = {
  center: { name: 'The two laws', sub: 'distances and angles found indirectly' },
  quadrants: [
    { title: 'Surveying and land measurement', items: [
      { text: 'Two distances and the angle between them give the third distance.', note: 'SAS: the width of a river, a boundary obscured by terrain' },
      { text: 'Angles to a remote point from two known positions give the distance to it.', note: 'ASA' } ] },
    { title: 'Navigation', items: [
      'A ship or aircraft measures bearings to two known landmarks.',
      { text: 'The Law of Sines yields the distance from the vessel to each landmark.', note: 'typically AAS or ASA' } ] },
    { title: 'Physics and engineering', items: [
      'Two forces of known magnitudes act at a known angle.',
      'The Law of Cosines gives the magnitude of the resultant.',
      'The Law of Sines gives the angle it makes with each force.' ] },
    { title: 'Indirect measurement', items: [
      'The height of a mountain, the distance to a star (via parallax), the span of a bridge.',
      'Measure accessible distances and angles, then solve the resulting triangle.' ] }
  ],
  note: { label: 'The first step is geometric', text: 'Identify the triangle, label the known and unknown elements, and determine which law applies. The computation follows from there.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FormulaAnatomy from '@/app/components/infographics/FormulaAnatomy/FormulaAnatomy'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import trigonometryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/trigonometry'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Configuration to Solving Strategy"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Configuration","features":[{"id":"c1","name":"What is given","type":"text"},{"id":"c2","name":"Start with","type":"text"},{"id":"c3","name":"Then use","type":"text"},{"id":"c4","name":"Number of solutions","type":"text"}],"items":[{"id":"r1","name":"AAS","values":{"c1":"two angles and a non-included side","c2":"A + B + C = 180° to get the third angle","c3":"Law of Sines for remaining sides","c4":"1 (unique)"}},{"id":"r2","name":"ASA","values":{"c1":"two angles and the included side","c2":"A + B + C = 180° to get the third angle","c3":"Law of Sines for remaining sides","c4":"1 (unique)"}},{"id":"r3","name":"SSA","values":{"c1":"two sides and an angle opposite one of them","c2":"Law of Sines for the unknown sine","c3":"check both supplementary angle solutions","c4":"0, 1, or 2 (ambiguous case)"}},{"id":"r4","name":"SAS","values":{"c1":"two sides and the included angle","c2":"Law of Cosines for the third side","c3":"Law of Sines for remaining angles","c4":"1 (unique)"}},{"id":"r5","name":"SSS","values":{"c1":"all three sides","c2":"Law of Cosines for the largest angle","c3":"Law of Sines for remaining angles","c4":"1 if triangle inequality holds; 0 otherwise"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Heron&apos;s Formula"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Formula","features":[{"id":"c1","name":"Required input","type":"text"},{"id":"c2","name":"Best for","type":"text"},{"id":"c3","name":"Limitations","type":"text"}],"items":[{"id":"r1","name":"A = ½ ab sin C","values":{"c1":"two sides + included angle","c2":"SAS configuration; max at C = 90°","c3":"requires a known angle"}},{"id":"r2","name":"Heron's: √(s(s−a)(s−b)(s−c))","values":{"c1":"three sides only (s = (a+b+c)/2)","c2":"SSS when only area is sought, no angle computation needed","c3":"yields no angle information"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("The Ambiguous Case (SSA)"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type of angle A","features":[{"id":"c1","name":"Condition (with h = b·sin A)","type":"text"},{"id":"c2","name":"Number of triangles","type":"text"}],"items":[{"id":"r1","name":"A acute","values":{"c1":"a < h","c2":"0 (a too short to reach)"}},{"id":"r2","name":"A acute","values":{"c1":"a = h","c2":"1 (right triangle)"}},{"id":"r3","name":"A acute","values":{"c1":"h < a < b","c2":"2 (both acute and obtuse B valid)"}},{"id":"r4","name":"A acute","values":{"c1":"a ≥ b","c2":"1 (only acute B valid)"}},{"id":"r5","name":"A obtuse","values":{"c1":"a ≤ b","c2":"0 (side opposite obtuse must be longest)"}},{"id":"r6","name":"A obtuse","values":{"c1":"a > b","c2":"1"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use the law of sines", href: "/trigonometry/methods/law-of-sines", desc: "Two angles and a side (AAS, ASA): each side over the sine of its opposite angle is the same.", level: "composite", here: "#3" },
      { skill: "Handle the ambiguous case (SSA)", href: "/trigonometry/methods/ambiguous-case", desc: "Two sides and a non-included angle: zero, one or two triangles.", level: "composite", here: "#4" },
      { skill: "Use the law of cosines", href: "/trigonometry/methods/law-of-cosines", desc: "Two sides and the included angle (SAS), or three sides (SSS).", level: "composite", here: "#6" },
      { skill: "Choose the right method to solve a triangle", href: "/trigonometry/methods/which-triangle-law", desc: "A decision tree from what you know about the triangle to the method that solves it.", level: "strategy", here: "#7" },
      { skill: "Find the area of a triangle with trigonometry", href: "/trigonometry/methods/triangle-area", desc: "Half the product of two sides and the sine of the included angle, or Heron with three sides.", level: "composite", here: "#8" },
      { skill: "Solve bearing problems", href: "/trigonometry/methods/bearings-problems", desc: "Navigation: turn bearings into angles of a triangle, then use the triangle laws.", level: "applied", here: "#10" },
    ] },
    { title: "More trigonometry methods", items: [
      { skill: "Solve a right triangle", href: "/trigonometry/methods/solve-right-triangle", desc: "Find every missing side and angle from two pieces of information with SOH-CAH-TOA.", level: "composite" },
      { skill: "Solve height and distance problems", href: "/trigonometry/methods/heights-distances-problems", desc: "Angles of elevation and depression: draw the right triangle, pick the ratio, solve.", level: "applied" },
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
  const { pageTheorems } = await getPageRuleData('/trigonometry/sines-cosines-law')

  const keyWords=[
    'law of sines',
    'law of cosines',
    'solving oblique triangles',
    'ambiguous case SSA',
    'triangle area trigonometry',
    'Herons formula',
    'sine rule',
    'cosine rule',
    'ASA AAS triangle',
    'SAS triangle',
    'SSS triangle',
    'when to use law of sines',
    'when to use law of cosines',
    'triangle notation sides angles'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: ambiguous-case (SSA) subcases
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type of angle A</th>
      <th style="${tableHeaders.aggregation}">Condition (with h = b·sin A)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Number of triangles</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; h</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0 (a too short to reach)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = h</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1 (right triangle)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">h &lt; a &lt; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 (both acute and obtuse B valid)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A acute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1 (only acute B valid)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A obtuse</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≤ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0 (side opposite obtuse must be longest)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A obtuse</td>
      <td style="padding: 12px 15px; color: #34495e;">a &gt; b</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — comparison: SAS area formula vs Heron's formula
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Formula</th>
      <th style="${tableHeaders.comparison}">Required input</th>
      <th style="${tableHeaders.comparison}">Best for</th>
      <th style="${tableHeaders.comparison}">Limitations</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A = ½ ab sin C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides + included angle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SAS configuration; max at C = 90°</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires a known angle</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Heron&apos;s: √(s(s−a)(s−b)(s−c))</td>
      <td style="padding: 12px 15px; color: #34495e;">three sides only (s = (a+b+c)/2)</td>
      <td style="padding: 12px 15px; color: #34495e;">SSS when only area is sought, no angle computation needed</td>
      <td style="padding: 12px 15px; color: #34495e;">yields no angle information</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: configuration → law decision
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Configuration</th>
      <th style="${tableHeaders.summary}">What is given</th>
      <th style="${tableHeaders.summary}">Start with</th>
      <th style="${tableHeaders.summary}">Then use</th>
      <th style="${tableHeaders.summary}">Number of solutions</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">AAS</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two angles and a non-included side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A + B + C = 180° to get the third angle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">ASA</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two angles and the included side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A + B + C = 180° to get the third angle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="#4" style="${linkStyle}">SSA</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides and an angle opposite one of them</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for the unknown sine</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check both supplementary angle solutions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0, 1, or 2 (ambiguous case)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">SAS</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two sides and the included angle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Cosines for the third side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Sines for remaining angles</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 (unique)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">SSS</td>
      <td style="padding: 12px 15px; color: #34495e;">all three sides</td>
      <td style="padding: 12px 15px; color: #34495e;">Law of Cosines for the largest angle</td>
      <td style="padding: 12px 15px; color: #34495e;">Law of Sines for remaining angles</td>
      <td style="padding: 12px 15px; color: #34495e;">1 if triangle inequality holds; 0 otherwise</td>
    </tr>
  </tbody>
</table>
`

// FAQ pass 2026-10-31: cut three heading questions (choosing between the two
// laws, the ambiguous case, the area without the height: they restate the
// h2s Choosing Between the Two Laws, The Ambiguous Case (SSA) and Area of a
// Triangle Using Trigonometry). Kept the letter pairing and the Pythagorean
// link. Added the common ratio 2R (one sentence under The Law of Sines),
// arcsine missing an obtuse angle (pitfall box), why AAA solves nothing (one bullet
// under Choosing Between the Two Laws), Everest (fact box), the angle that
// gives the largest area (one sentence under Area) and Heron's formula
// exposing impossible lengths (validity check under Heron's Formula).
const faqQuestions = {
  obj1: {
    question: "What does the lowercase and uppercase letter pairing mean in triangle notation?",
    answer: "Lowercase a is the side opposite uppercase A, meaning the one side that does not touch that vertex at all. It runs between the other two vertices. Reading the pairing as adjacency inverts the entire convention and makes both laws produce wrong answers, so the opposite relationship is worth checking before substituting.",
    sectionId: "1"
  },
  obj2: {
    question: "How is the Law of Cosines related to the Pythagorean theorem?",
    answer: "It is the same statement with a correction term. When the angle between the two known sides is 90 degrees its cosine is zero, the correction vanishes, and what remains is exactly the Pythagorean theorem. For any other angle the term measures how far the triangle departs from being right-angled.",
    sectionId: "5"
  },
  obj3: {
    question: "What does the common ratio in the Law of Sines equal?",
    answer: "The diameter of the triangle's circumscribed circle: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$, where $R$ is the radius of the circle through all three vertices. That is why the ratio comes out the same for all three side-angle pairs, and it gives the circumradius directly from any one side and its opposite angle.",
    sectionId: "2"
  },
  obj4: {
    question: "Can the Law of Sines find an obtuse angle?",
    answer: "Not on its own, because arcsine returns angles only up to $90°$ and reports an obtuse angle as its acute supplement. With $a = 10$, $b = 4$, $C = 40°$, the third side is $c \\approx 7.40$; the Law of Sines gives $\\sin A \\approx 0.869$ and arcsine says $A \\approx 60.3°$, but the Law of Cosines gives $\\cos A \\approx -0.495$, so $A \\approx 119.7°$. Finding the largest angle first with the Law of Cosines avoids the trap.",
    sectionId: "6"
  },
  obj5: {
    question: "Why can't a triangle be solved from its three angles?",
    answer: "Because three angles fix the shape but not the size. Every triangle with angles $40°$, $60°$ and $80°$ is a scaled copy of every other, so no side length follows from them. The third angle also adds nothing, since $A + B + C = 180°$ already decides it from the other two, so AAA is really only two pieces of information.",
    sectionId: "7"
  },
  obj6: {
    question: "How was the height of Mount Everest first measured?",
    answer: "By solving triangles from far away. In 1849–50 the Great Trigonometrical Survey of India sighted Peak XV from six stations on the plains of Bihar, more than 100 miles off, and its triangles gave 29,002 feet, announced in 1856. The modern height, 8,848.86 m or about 29,032 feet, is only 30 feet more.",
    sectionId: "10"
  },
  obj7: {
    question: "Which angle between two fixed sides gives the largest triangle area?",
    answer: "A right angle. With sides $a$ and $b$ fixed, the area $\\frac{1}{2}ab\\sin C$ depends only on $\\sin C$, which reaches its maximum of $1$ at $C = 90°$. The largest area is then $\\frac{1}{2}ab$, the right triangle with $a$ and $b$ as legs. Opening the angle wider or closing it lowers the height, and the area with it.",
    sectionId: "8"
  },
  obj8: {
    question: "How does Heron's formula show that three lengths cannot form a triangle?",
    answer: "One of the factors under the root stops being positive. With $s = \\frac{a + b + c}{2}$, the factor $s - c$ equals $\\frac{a + b - c}{2}$, so it is positive exactly when $a + b > c$, the triangle inequality. For lengths 2, 3 and 6, $s = 5.5$ and $s - 6 = -0.5$, so no triangle exists. A factor of exactly zero means the three points lie on one line.",
    sectionId: "9"
  }
}

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Law of Sines and Law of Cosines",
      "description": "Master the Law of Sines and Law of Cosines for oblique triangles, the ambiguous case, triangle area formulas, and Heron's formula.",
      "url": "https://www.learnmathclass.com/trigonometry/sines-cosines-law",
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": { "@type": "EducationalAudience", "educationalRole": "student" },
      "about": { "@type": "Thing", "name": "Law of Sines and Law of Cosines" },
      "teaches": [
        "Standard triangle notation for sides and angles",
        "The Law of Sines and when to use it",
        "The ambiguous case (SSA) and its possible outcomes",
        "The Law of Cosines and when to use it",
        "Choosing between the two laws based on given information",
        "Triangle area using the formula A = (1/2)ab sin(C)",
        "Heron's formula for area from three sides",
        "Applications of triangle solving in real-world problems",
        "Mapping triangle configurations (AAS, ASA, SSA, SAS, SSS) to the appropriate solving strategy"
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
        { "@type": "ListItem", "position": 3, "name": "Law of Sines and Cosines", "item": "https://www.learnmathclass.com/trigonometry/sines-cosines-law" }
      ]
    },
  }


// Concept introduction (section 2, "The Law of Sines") — template A,
// definition last. Running instance: the triangle with angles 30°, 45°, 105°
// and a = 10, where every side over the sine of its opposite angle is 20.
// Old obj2 text is kept in sectionsContent.obj2, unused; its seven passages,
// three formula boxes and link, the lawSines demo frame and its line are
// carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRatioTable = ciTableOpen(['side', 'opposite angle', 'side ÷ sin(angle)']) +
  ciRow(['a = 10', 'A = 30°', '10 ÷ 0.5 = 20']) +
  ciRow(['b ≈ 14.14', 'B = 45°', '14.14 ÷ 0.7071 ≈ 20'], { shade: true }) +
  ciRow(['c ≈ 19.32', 'C = 105°', '19.32 ÷ 0.9659 ≈ 20'], { last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent={
   obj0: {
    title: `Key Terms`,
    content: `
- [Sine](!/trigonometry/definitions#sine) — the function at the core of both laws
- [Cosine](!/trigonometry/definitions#cosine) — appears in the Law of Cosines correction term
- [Supplementary Angles](!/trigonometry/definitions#supplementary_angles) — angles summing to $180°$, central to the ambiguous case
- [Inverse Trigonometric Function](!/trigonometry/definitions#inverse_trigonometric_function) — used to recover angles from computed sides

## Formulas Used

- [Law of Sines](!/trigonometry/formulas#law_of_sines)    —    $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$
- [Law of Cosines](!/trigonometry/formulas#law_of_cosines) — $c^2 = a^2 + b^2 - 2ab\\cos C$
- [Law of Tangents](!/trigonometry/formulas#law_of_tangents) — $\\frac{a - b}{a + b} = \\frac{\\tan\\frac{A - B}{2}}{\\tan\\frac{A + B}{2}}$
- [Triangle Area - SAS](!/trigonometry/formulas#triangle_area_-_sas) — $A = \\frac{1}{2}ab\\sin C$
- [Herons Formula](!/trigonometry/formulas#herons_formula) — $A = \\sqrt{s(s-a)(s-b)(s-c)}$
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Trigonometry Definitions](!/trigonometry/definitions) →@`,
    link: '',
  },
 
    
     notation: {
    title: `Triangle Notation`,
    lead: `The labeling convention every triangle-solving statement assumes: case-paired letters, the side-angle teams they form, and two reserved letters the formulas lean on. The angle-sum constraint $A + B + C = 180°$ rides along — knowing two angles always gives the third.`,
    inherited: `$\\sin$ and $\\cos$ come from the [right triangle page](!/trigonometry/right-triangle#notation), degrees and radians from [angle measure](!/trigonometry/degrees-radians#notation); the general-solution machinery for recovered angles lives with [solution sets](!/trigonometry/equations#notation).`,
    entries: [
      {
        id: 'case-pairing',
        tex: `$A, B, C$ · $a, b, c$`,
        read: `capital A, B, C; lowercase a, b, c`,
        means: `Case carries the geometry: capitals name the vertices — and the angles at them — while each lowercase letter names the side opposite its capital. $a$ faces $A$ from across the triangle, and every capital does double duty as point and angle measure.`,
        cases: `The convention retires the [right-triangle labels](!/trigonometry/right-triangle#notation) — opp/adj/hyp give way to opposite-pairing — and the [Greek dress code](!/trigonometry/degrees-radians#notation) yields to Latin capitals inside triangle work.`,
        confusedWith: `Adjacency. $a$ is not a side touching $A$ — it is the one side that avoids $A$ entirely, running between $B$ and $C$; reading "$a$ belongs to $A$" as adjacency inverts the whole convention.`,
      },
      {
        id: 'side-angle-pairs',
        tex: `$(a, A)$`,
        read: `the side-angle pair a, A`,
        means: `Pairs travel together: $(a, A)$, $(b, B)$, $(c, C)$ — one side and the angle directly across. **The Law of Sines** below is written entirely in these teams: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.`,
        cases: `A complete pair is the price of admission — the strategies of **When to Use the Law of Sines** below are stated as "one complete pair plus one more piece"; the common ratio itself equals $2R$, twice the circumradius.`,
        confusedWith: `A coordinate point. The parentheses group a team, not a location — $(a, A)$ mixes a length with an angle and plots nowhere.`,
      },
      {
        id: 'reserved-letters',
        tex: `$s$ · $R$`,
        read: `little s, the semiperimeter; capital R, the circumradius`,
        means: `Two reserved letters of triangle-solving: $s = \\frac{a+b+c}{2}$, half the perimeter, the workhorse of **Heron's Formula** below; and $R$, the radius of the circle through all three vertices, surfacing in $\\frac{a}{\\sin A} = 2R$.`,
        cases: `Both are strong enough conventions to appear undefined in careless texts — a bare $s$ in a triangle formula means semiperimeter unless stated otherwise, and lowercase $r$ stays reserved for the inscribed circle.`,
        confusedWith: `Arc length's $s$. The same letter measures the [arc](!/trigonometry/degrees-radians) in $s = r\\theta$ — an unrelated job; no circle in sight is the tell that Heron's $s$ is meant.`,
      },
    ],
    symbolsHref: `/math-symbols/trigonometry`,
    symbolsLabel: `All trigonometry symbols`,
    parentHref: `/trigonometry`,
    parentLabel: `Trigonometry`,
  },
  obj2: {
    title: `The Law of Sines`,
    content: `The Law of Sines states that in any triangle, the ratio of each side to the sine of its opposite angle is constant:

@academic[formula_callout:Law of Sines
$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$
/trigonometry/formulas#law_of_sines]@

@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Equivalently, the sines are proportional to their opposite sides:

@academic[formula_callout:The Law of Sines
$$\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$$]@

The common ratio $\\frac{a}{\\sin A}$ has a geometric interpretation: it equals the diameter of the circumscribed circle (the circle passing through all three vertices). If $R$ is the circumradius, then $\\frac{a}{\\sin A} = 2R$.

The derivation proceeds by dropping an altitude from one vertex to the opposite side. In a triangle with vertices $A$, $B$, $C$, drop an altitude $h$ from $C$ to side $c$. This altitude can be expressed two ways:

@academic[formula_callout:The Law of Sines
$$h = b\\sin A \\quad \\text{and} \\quad h = a\\sin B$$]@

Setting these equal: $b\\sin A = a\\sin B$, which rearranges to $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. Repeating with an altitude from a different vertex produces the full three-way equality.

The derivation works whether the triangle is acute or obtuse, though the obtuse case requires a slight adjustment (the altitude falls outside the triangle, and the supplementary angle identity $\\sin(180° - \\theta) = \\sin\\theta$ is invoked).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `When to Use the Law of Sines`,
    content: `The Law of Sines requires at least one complete side-angle pair — a side and its opposite angle — to get started. Given one complete pair, the law can find any other side or angle if one additional piece of information is provided.

**AAS (Angle-Angle-Side):** Two angles and a non-included side are known. The third angle follows from $A + B + C = 180°$. Then the Law of Sines finds the remaining two sides.

Example: $A = 40°$, $B = 70°$, $a = 10$. Then $C = 180° - 40° - 70° = 70°$. From the Law of Sines:

@academic[formula_callout:When to Use the Law of Sines
$$\\frac{10}{\\sin 40°} = \\frac{b}{\\sin 70°} \\quad \\Rightarrow \\quad b = \\frac{10\\sin 70°}{\\sin 40°}$$]@

**ASA (Angle-Side-Angle):** Two angles and the included side are known. The third angle is computed first, then the Law of Sines provides the remaining sides. The distinction from AAS is organizational — the method is identical once the third angle is found.

**SSA (Side-Side-Angle):** Two sides and an angle opposite one of them are known. This is the only configuration where the Law of Sines is the starting tool but the solution may not be unique — the ambiguous case (see below).

The Law of Sines cannot start a solution when no complete side-angle pair is available. In SAS and SSS configurations, the Law of Cosines must be used first.`,
    before: ``,
    after: ``,
    link: ``,
  },
 obj4: {
    title: `The Ambiguous Case (SSA)`,
    content: `When two sides and an angle opposite one of them are given — say $a$, $b$, and $A$ — the data may determine zero, one, or two distinct triangles. This is the ambiguous case, and it arises because the Law of Sines produces a sine value for the unknown angle, and $\\sin B = k$ (with $0 < k < 1$) has two solutions in $[0°, 180°)$: one acute ($B_1$) and one obtuse ($B_2 = 180° - B_1$).

The analysis depends on whether $A$ is acute or obtuse, and on the relative sizes of $a$ and $b$.

**When** $A$ **is acute:** Compute the height from vertex $C$, the far end of side $b$: $h = b\\sin A$. This is the shortest distance from $C$ to the line containing side $c$, the other side of angle $A$.

- If $a < h$: the side $a$ is too short to reach the opposite side. No triangle exists.
- If $a = h$: the side $a$ just reaches, forming a right angle. Exactly one (right) triangle.
- If $h < a < b$: the side $a$ reaches the opposite side at two different positions. Two distinct triangles exist.
- If $a \\geq b$: only the acute solution for $B$ is geometrically valid (the obtuse candidate would make $A + B > 180°$). One triangle.

**When** $A$ **is obtuse:**

- If $a \\leq b$: no triangle (the side opposite the obtuse angle must be the longest).
- If $a > b$: exactly one triangle (the obtuse angle is at $A$, so $B$ must be acute).

@academic[pitfall,aside:true,width:35%:Keeping only the acute angle
With $a = 7$, $b = 10$, $A = 35°$, the Law of Sines gives $\\sin B \\approx 0.819$; stopping at $B \\approx 55.0°$ loses a whole triangle. $B \\approx 125.0°$ also works, since $35° + 125.0° < 180°$.
[Read more](!#pitfall-keeping-only-the-acute-angle)]@

In practice, the safest approach is computational: use the Law of Sines to find $\\sin B$, check whether the value is valid ($\\leq 1$), then check whether both the acute and obtuse solutions for $B$ produce a valid triangle (i.e., whether $A + B < 180°$ in each case).

The six geometric subcases — four for an acute $A$ and two for an obtuse $A$ — collect into the decision table below.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `The Law of Cosines`,
    content: `The Law of Cosines relates the three sides of a triangle to the cosine of one of its angles:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

Equivalently:

@academic[formula_callout:The Law of Cosines
$$a^2 = b^2 + c^2 - 2bc\\cos A$$]@
@academic[formula_callout:The Law of Cosines
$$b^2 = a^2 + c^2 - 2ac\\cos B$$]@


Each form involves one angle and all three sides. The formula generalizes the Pythagorean theorem: when $C = 90°$, $\\cos C = 0$, and the equation reduces to $c^2 = a^2 + b^2$. The correction term $-2ab\\cos C$ accounts for the deviation from a right angle. When $C < 90°$ (acute), $\\cos C > 0$, and $c^2 < a^2 + b^2$. When $C > 90°$ (obtuse), $\\cos C < 0$, and $c^2 > a^2 + b^2$.

The derivation uses coordinate geometry. Place the triangle with vertex $C$ at the origin, side $a$ along the positive $x$-axis. Then $B = (a, 0)$ and $A = (b\\cos C, b\\sin C)$. The distance from $A$ to $B$ is:

@academic[formula_callout:The Law of Cosines
$$c = \\sqrt{(b\\cos C - a)^2 + (b\\sin C)^2}$$]@

Squaring and expanding:

@academic[formula_callout:The Law of Cosines
$$c^2 = b^2\\cos^2 C - 2ab\\cos C + a^2 + b^2\\sin^2 C = a^2 + b^2(\\cos^2 C + \\sin^2 C) - 2ab\\cos C$$]@

Since $\\cos^2 C + \\sin^2 C = 1$ (the Pythagorean [identity](!/trigonometry/identities)):

@academic[formula_callout:The Law of Cosines
$$c^2 = a^2 + b^2 - 2ab\\cos C$$]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `When to Use the Law of Cosines`,
    content: `The Law of Cosines is the starting tool when no complete side-angle pair is available — that is, when the Law of Sines cannot begin.

**SAS (Side-Angle-Side):** Two sides and the included angle are known. The Law of Cosines directly computes the third side. Once all three sides and one angle are known, the remaining angles can be found using the Law of Sines (or the Law of Cosines again).

Example: $a = 8$, $b = 6$, $C = 50°$. Find $c$:

@academic[formula_callout:When to Use the Law of Cosines
$$c^2 = 8^2 + 6^2 - 2(8)(6)\\cos 50° = 64 + 36 - 96\\cos 50° \\approx 100 - 61.7 = 38.3$$]@

@academic[formula_callout:When to Use the Law of Cosines
$$c \\approx 6.19$$]@

@academic[pitfall,aside:true,width:35%:Subtracting before multiplying by cos C
Working $64 + 36 - 96\\cos 50°$ as $(100 - 96)\\cos 50°$ gives $c^2 \\approx 2.57$ and $c \\approx 1.60$. Multiplying first gives $96\\cos 50° \\approx 61.7$, so $c^2 \\approx 38.3$ and $c \\approx 6.19$.
[Read more](!#pitfall-subtracting-before-multiplying-by-cos-c)]@

Here $c^2$ is the value of the whole right-hand side, and the third side is its square root. The angle between the two known sides is acute, so $c^2$ comes out below $8^2 + 6^2 = 100$ and the third side is shorter than it would be if the two sides met at a right angle. With an obtuse angle the cosine is negative, and $c^2$ lands above that value instead.

**SSS (Side-Side-Side):** All three sides are known, and the angles must be found. Rearrange the Law of Cosines to solve for an angle:

@academic[formula_callout:When to Use the Law of Cosines
$$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$$]@

Compute $\\cos C$, then apply [arccosine](!/trigonometry/inverse-functions) to find $C$. Repeat for another angle, or use $A + B + C = 180°$ for the third.

@academic[pitfall,aside:true,width:35%:Finding an obtuse angle with arcsine
With $a = 10$, $b = 4$, $C = 40°$, so $c \\approx 7.40$, the Law of Sines gives $\\sin A \\approx 0.869$ and arcsine returns $A \\approx 60.3°$. The angle opposite the longest side is obtuse: $\\cos A \\approx -0.495$, so $A \\approx 119.7°$.
[Read more](!#pitfall-finding-an-obtuse-angle-with-arcsine)]@

A practical strategy for SSS: find the largest angle first (the one opposite the longest side). If its cosine is negative, the angle is obtuse, and the triangle contains an obtuse angle. If positive, all angles are acute. Finding the largest angle first resolves this question immediately, and the remaining angles (which must be acute) can be found more safely with the Law of Sines — since arcsine of a positive value always gives an acute angle, there is no ambiguity.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Choosing Between the Two Laws`,
    content: `The decision framework is straightforward and depends entirely on what information is available:

**Start with the Law of Sines when:**
• AAS — two angles and a non-included side
• ASA — two angles and the included side (find the third angle first)
• SSA — two sides and an angle opposite one of them (watch for the ambiguous case)

In each of these, at least one complete side-angle pair $(a, A)$ is either given or immediately obtainable.

**Start with the Law of Cosines when:**
• SAS — two sides and the included angle
• SSS — all three sides, no angles

In these configurations, no complete pair exists until after the first computation.

**In combination:** Many problems require both laws. A typical SAS problem uses the Law of Cosines to find the third side, then switches to the Law of Sines for the remaining angles (which is faster than applying the Law of Cosines twice more). A typical SSS problem uses the Law of Cosines for the first (largest) angle, then switches to the Law of Sines for efficiency.

**Configuration not possible:**
• AAA — three angles, no sides. This determines the shape of the triangle (similarity class) but not its size. There is no unique solution.
• Only one or two pieces of information — insufficient to determine any triangle.

Any other combination of three pieces of information (out of three sides and three angles) falls into one of the cases above and is handled by the appropriate law or combination, although SSA data can give no triangle and SSS data must satisfy the triangle inequality.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Area of a Triangle Using Trigonometry`,
    content: `The standard area formula $A = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ requires knowing the height, which is often not directly given. Trigonometry provides an alternative that uses two sides and the included angle:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

where $a$ and $b$ are two sides and $C$ is the angle between them.

The derivation is direct. Drop an altitude $h$ from vertex $A$ to side $a$. Then $h = b\\sin C$ (from the right triangle formed). Using side $a$ as the base:

@academic[formula_callout:Area of a Triangle Using Trigonometry
$$\\text{Area} = \\frac{1}{2} \\times a \\times h = \\frac{1}{2} \\times a \\times b\\sin C$$]@

This holds for all triangles — acute, right, or obtuse. For a right triangle with $C = 90°$, $\\sin C = 1$, and the formula reduces to $\\frac{1}{2}ab$, consistent with the standard formula (where $a$ and $b$ are the legs).

@academic[pitfall,aside:true,width:35%:Using an angle that is not between the sides
For the triangle $a = 8$, $b = 6$, $C = 50°$, taking $\\frac{1}{2}(8)(6)\\sin A$ with $A \\approx 82.0°$ gives about $23.8$. The angle between the sides 8 and 6 is $C$, so the area is $\\frac{1}{2}(8)(6)\\sin 50° \\approx 18.4$.
[Read more](!#pitfall-using-an-angle-that-is-not-between-the-sides)]@

The formula requires exactly the SAS configuration: two sides and the included angle. If other configurations are given, the missing information must be found first using the Law of Sines or Law of Cosines.

Note that $\\sin C > 0$ for all valid triangle angles ($0° < C < 180°$), so the area is always positive. The area is maximized when $C = 90°$ (for fixed side lengths), since $\\sin C$ achieves its maximum at $90°$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Heron&apos;s Formula`,
    content: `When all three sides of a triangle are known but no angle has been computed, the area can be found directly using Heron&apos;s formula — without first finding any angle.

Compute the semi-perimeter:

@academic[formula_callout:Heron&apos;s Formula
$$s = \\frac{a + b + c}{2}$$]@

Then the area is:`,
  contentAfterRule3: `
@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@

@academic[example:Example
A triangle with sides $a = 5$, $b = 7$, $c = 9$.

$$s = \\frac{5 + 7 + 9}{2} = \\frac{21}{2} = 10.5$$

$$A = \\sqrt{10.5 \\times 5.5 \\times 3.5 \\times 1.5} = \\sqrt{303.1875}$$

$$\\approx 17.41$$]@

Heron&apos;s formula can be derived from the trigonometric area formula $\\frac{1}{2}ab\\sin C$ combined with the Law of Cosines. Express $\\cos C$ in terms of the sides, use $\\sin^2 C = 1 - \\cos^2 C$ to find $\\sin C$, substitute into the area formula, and simplify. The algebra is substantial but the result is elegant.

@academic[pitfall,aside:true,width:35%:Using the perimeter instead of the semi-perimeter
For sides 5, 7, 9, taking $s = 21$ gives $\\sqrt{21 \\cdot 16 \\cdot 14 \\cdot 12} \\approx 237.6$, far more than the triangle can hold. With $s = 10.5$ the area is $\\sqrt{10.5 \\cdot 5.5 \\cdot 3.5 \\cdot 1.5} \\approx 17.41$.
[Read more](!#pitfall-using-the-perimeter-instead-of-the-semi-perimeter)]@

The formula has the advantage of requiring only side lengths — no angles, no trigonometric function evaluations. It is useful when the sides are given numerically and the area is the only quantity sought. Its disadvantage is that it provides no angle information; if angles are also needed, the Law of Cosines is a more efficient starting point.

A validity check: $s - a$, $s - b$, and $s - c$ must all be positive. If any of them is zero or negative, the three given lengths do not form a valid triangle (they violate the triangle inequality).

The two area formulas — the SAS form and Heron&apos;s formula — sit side by side on what input they require and where each is the right choice.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Applications`,
    content: `The Law of Sines and Law of Cosines apply wherever distances or angles must be determined indirectly — situations where direct measurement is impossible or impractical.

**Surveying and land measurement.** A surveyor measures two distances and the angle between them (SAS) to determine the third distance — for example, the width of a river or the length of a property boundary obscured by terrain. Alternatively, from two known positions a measured distance apart, a surveyor observes the angles to a remote point (ASA) and computes the distance to it.

**Navigation.** A ship or aircraft determines its position by measuring bearings (angles) to two known landmarks. The triangle formed by the vessel and the two landmarks is solved using the Law of Sines (typically an AAS or ASA configuration), yielding the distances from the vessel to each landmark.


**Physics and engineering.** Forces acting at angles are resolved using the Law of Cosines. Two forces of known magnitudes acting at a known angle produce a resultant whose magnitude is computed by treating the force vectors as sides of a triangle — the Law of Cosines gives the resultant magnitude, and the Law of Sines gives the angle the resultant makes with each component force.

**Indirect measurement.** The height of a mountain, the distance to a star (via parallax), or the span of a bridge can be determined by measuring accessible distances and angles and solving the resulting triangle. Each problem reduces to identifying the triangle, classifying the known information (AAS, ASA, SAS, SSA, SSS), and applying the appropriate law.

In every application, the first step is geometric: identify the triangle, label the known and unknown elements, and determine which law applies. The computation follows mechanically from there.`,
    before: ``,
    after: ``,
    link: ``,
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page in three families: the Law of Sines, the Law of Cosines and the area of a triangle. Each family says which given information it needs, each formula carries a short note on what it gives, with a link to the section that explains it, and the buttons above the cards show one family at a time.

The Law of Sines appears in its two equivalent forms. The Law of Cosines appears for each of the three sides and once more solved for an angle. The area family gives the formula with two sides and the angle between them, and the semi-perimeter beside Heron's formula, which needs only the three sides.`,
    before: ``,
    after: `The choice between the two laws depends only on what is given. A side with its opposite angle opens the Law of Sines; two sides with the angle between them, or three sides, call for the Law of Cosines. Once enough parts are known, either area formula finishes the job.`,
    link: '',
  },
  obj16: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when solving oblique triangles. Each is marked where it happens in the sections above and worked through here in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip ignores a fact about triangles. The ambiguous case can give two triangles, the Law of Cosines multiplies $2ab$ by $\\cos C$ before subtracting, arcsine never returns an obtuse angle, the area formula uses the angle between the two sides, and Heron's formula uses the semi-perimeter. The triangle inequality, the rule that the largest angle faces the longest side, and simple bounds on the area catch each slip.`,
    link: ``,
  },
    // NEW capstone section: obj11
    obj11:{
      title:`Summary: Configuration to Solving Strategy`,
      content:`Solving an oblique triangle reduces to a single decision: identify the configuration of given information and apply the appropriate law (or sequence of laws). The table below maps every solvable three-piece configuration — AAS, ASA, SSA, SAS, SSS — to the law that opens the problem, the law that finishes it, and the number of triangles the data determines. The SSA row links to the ambiguous-case detail covered above.`,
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
      title: `Law of Sines and Law of Cosines FAQ`,
    },
  }



  const introContent = {
  id: "intro",
  title: `Solving Triangles Without a Right Angle`,
  content: `[Right triangle trigonometry](!/trigonometry/right-triangle) solves triangles that contain a $90°$ angle. Most triangles do not. A triangle formed by three survey markers, three cities on a map, or three forces acting on an object will almost never include a right angle. These oblique triangles — triangles with no right angle — require different tools.

The Law of Sines and the Law of Cosines are those tools. Together, they provide a complete framework for solving any triangle given sufficient information: finding unknown sides from known angles and sides, finding unknown angles from known sides, computing areas, and handling the geometric ambiguities that arise when the given data does not determine a unique triangle. The Law of Cosines generalizes the Pythagorean theorem — reducing to it exactly when one angle is $90°$ — while the Law of Sines provides a proportional relationship between sides and the sines of their opposite angles. Which law to apply depends entirely on what is known: the configuration of given sides and angles determines the starting point, and the two laws often work in sequence to complete the solution.

`,
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Authored figures. triangleLabel.v2 draws them; these are data only.
  // Package doc: app/utils/illustrations/trigonometry/triangles/triangleLabel.v2.md
  const tlAmbiguousCase = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309', secondary: '#06357A' }, 
    kind: 'swing', angleDeg: 35, bLength: 150, gap: 12,
    svgTitle: 'The same SSA data can give two triangles, one, or none',
    panels: [
      { length: 110, title: 'h < a < b', note: 'two triangles', tone: 'negation' },
      // exactly the height, computed - a rounded literal misses the tangency test
      { length: 150 * Math.sin(35 * Math.PI / 180), title: 'a = h', note: 'exactly one', tone: 'result' },
      { length: 60, title: 'a < h', note: 'none \u2014 it cannot reach', tone: 'muted' },
    ],
  };
  const tlAreaSAS = {style: { a: '#B45309', b: '#2563EB', c: '#06357A', fill: '#2563EB', primary: '#2563EB', result: '#B45309', secondary: '#06357A' }, 
    kind: 'altitude', width: 500, height: 268, angleDeg: 52, bLength: 170, aLength: 300,
    svgTitle: 'Half a b sin C is the ordinary area formula with b sin C as the height',
    heightLabel: 'h = b sin C', note: 'area = \u00bd \u00b7 a \u00b7 h  =  \u00bd ab sin C',
  };

  const conceptIntroFigures = {
    ratioTable: ciRatioTable,
  };

  const demoUnits = {
    lawSines: demoUnitFrame({
      svg: triangleDiagrams['law-of-sines'],
      caption: 'Law of Sines: a/sin A = b/sin B = c/sin C',
      text: 'In this oblique triangle each side is paired with the angle opposite it, and the three ratios side over sine of opposite angle come out equal, which the tool&#8217;s stats bar reports beside the picture. The largest side faces the largest angle for exactly this reason. Drag any vertex and watch the three ratios move together on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    lawCosines: demoUnitFrame({
      svg: triangleDiagrams['law-of-cosines'],
      caption: 'Law of Cosines: c&#178; = a&#178; + b&#178; &#8722; 2ab cos C',
      text: 'The side c is computed from the two sides that enclose the angle C and from cos&#8201;C; when C is a right angle the correction term vanishes and the statement is the Pythagorean theorem. Make C acute and c shrinks below the Pythagorean value, make it obtuse and c grows past it. Open the angle C and watch the correction term change sign on the',
      href: '/trigonometry/visual-tools/triangle-explorer',
      linkText: 'triangle explorer',
    }),
    ambiguousCase: demoUnitFrame({
      svg: renderTriangleLabelV2(tlAmbiguousCase),
      caption: 'The same b and A, three lengths of a',
      text: 'Side <em>b</em> and angle <em>A</em> are identical in all three panels; only the swung side <em>a</em> changes. Where its arc meets the base is where the third vertex can go &#8212; twice when <em>a</em> is longer than the height but shorter than <em>b</em>, once when it exactly equals the height, and nowhere when it falls short.',
    }),
    areaSAS: demoUnitFrame({
      svg: renderTriangleLabelV2(tlAreaSAS),
      caption: 'The height, written with a sine',
      text: 'Drop the altitude onto side <em>a</em> and it is the side opposite angle <em>C</em> in a small right triangle whose hypotenuse is <em>b</em> &#8212; so its length is <em>b</em>&#8201;sin&#8201;<em>C</em>. Half the base times that height is the ordinary area formula with nothing new in it.',
    }),
  };

  const lawChoiceCases = {
    prefaceTitle: 'What is given decides',
    preface: 'Which law to start with depends entirely on what information is available, and in particular on whether a complete side-angle pair $(a, A)$ is given or immediately obtainable.',
    conclusionTitle: 'In combination',
    conclusion: 'Many problems use both: a typical SAS problem finds the third side with the Law of Cosines, then switches to the Law of Sines for the remaining angles.',
    parent: {
      kicker: 'Solving a triangle',
      formula: 'three of the six parts given',
      splitBy: 'whether a complete side-angle pair is available',
    },
    cases: [
      {
        id: 'sines', condition: 'AAS, ASA, SSA',
        count: { n: 'S' },
        headline: 'Start with the Law of Sines',
        desc: 'a complete pair is given or immediately obtainable; watch for the ambiguous case with SSA',
      },
      {
        id: 'cosines', condition: 'SAS, SSS',
        count: { n: 'C' },
        headline: 'Start with the Law of Cosines',
        desc: 'no complete pair exists until after the first computation',
      },
      {
        id: 'none', condition: 'AAA, or fewer than three parts',
        count: { n: '✗' },
        headline: 'Not solvable',
        desc: 'AAA fixes the shape but not the size; fewer pieces cannot determine a triangle',
      },
    ],
  };

  const heronAnatomy = {
    header: {
      kicker: 'the formula, part by part',
      title: "Heron's formula",
      lede: 'the area of a triangle from its three sides alone, with no angle needed',
    },
    formula: [
      { kind: 'part', id: 'area', children: [ { kind: 'var', text: 'A' } ] },
      { kind: 'op', text: '=' },
      { kind: 'rad', children: [
        { kind: 'part', id: 's', children: [ { kind: 'var', text: 's' } ] },
        { kind: 'part', id: 'f', children: [
          { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 's' }, { kind: 'op', text: '−' }, { kind: 'var', text: 'a' }, { kind: 'op', text: ')', tight: true },
          { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 's' }, { kind: 'op', text: '−' }, { kind: 'var', text: 'b' }, { kind: 'op', text: ')', tight: true },
          { kind: 'op', text: '(', tight: true }, { kind: 'var', text: 's' }, { kind: 'op', text: '−' }, { kind: 'var', text: 'c' }, { kind: 'op', text: ')', tight: true },
        ] },
      ] },
    ],
    parts: [
      { id: 'area', chip: 'A', title: 'Area', side: 'top',
        tip: 'The area, from the three side lengths alone.',
        desc: 'No angle and no trigonometric function is needed, but no angle comes out either. If an angle is also wanted, the Law of Cosines is the better start. Example: sides 5, 7, 9 give A = √303.1875 ≈ 17.41.' },
      { id: 's', chip: 's = (a + b + c)/2', title: 'Semi-perimeter', side: 'bottom',
        tip: 'Half the perimeter, not the whole of it.',
        desc: 'Add the three sides and halve. Using the full perimeter is the usual slip, and it gives an area far too large. Example: s = (5 + 7 + 9)/2 = 10.5; with s = 21 the result would be about 237.6.' },
      { id: 'f', chip: 's − a, s − b, s − c', title: 'Three gaps', side: 'top',
        tip: 'How far s exceeds each side; all must be positive.',
        desc: 'Multiply s by the three gaps and take the square root. A gap that is zero or negative means the lengths break the triangle inequality and form no triangle. Example: 10.5 − 5 = 5.5, 10.5 − 7 = 3.5, 10.5 − 9 = 1.5, and 10.5 × 5.5 × 3.5 × 1.5 = 303.1875.' },
    ],
  };

  // MistakeFix batch 9, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'keeping-only-the-acute-angle', name: `Keeping only the acute angle`, errorAt: 1,
        what: `In the SSA case the Law of Sines gives a value of $\\sin B$, and the arcsine of that value is taken as the only answer. Sine has the same value at $B$ and at $180° - B$, so a second triangle can be lost.`,
        wrong: [`$a = 7$, $b = 10$, $A = 35°$.`, `Then $\\sin B = \\frac{10\\sin 35°}{7} \\approx 0.819$, so $B \\approx 55.0°$, $C \\approx 90.0°$, and one triangle is reported.`],
        right: [`$a = 7$, $b = 10$, $A = 35°$.`, `The second candidate is $B \\approx 180° - 55.0° = 125.0°$. Since $35° + 125.0° = 160.0° < 180°$, it gives a second triangle with $C \\approx 20.0°$ and $c \\approx 4.18$; the first triangle has $c \\approx 12.20$.`],
        why: `Arcsine returns only angles up to $90°$, and its single answer looks complete.`,
        check: `Compare $a$ with the height $h = b\\sin A = 10\\sin 35° \\approx 5.74$. Here $5.74 < 7 < 10$, so $h < a < b$, which is the two-triangle case in the table above.` },
      { id: 'subtracting-before-multiplying-by-cos-c', name: `Subtracting before multiplying by cos C`, errorAt: 1,
        what: `In the Law of Cosines the term $2ab\\cos C$ is a single product. Worked left to right, the expression subtracts $2ab$ from $a^2 + b^2$ first and then multiplies the difference by $\\cos C$.`,
        wrong: [`$a = 8$, $b = 6$, $C = 50°$.`, `$c^2 = (64 + 36 - 96)\\cos 50° = 4\\cos 50° \\approx 2.57$, so $c \\approx 1.60$.`],
        right: [`$a = 8$, $b = 6$, $C = 50°$.`, `$96\\cos 50° \\approx 61.71$, so $c^2 \\approx 100 - 61.71 = 38.29$ and $c \\approx 6.19$.`],
        why: `The expression is typed into a calculator in the order it is written, and the product $2ab\\cos C$ is split by the subtraction.`,
        check: `Any two sides of a triangle add up to more than the third. With $c \\approx 1.60$, $1.60 + 6 = 7.60 < 8$, so no triangle has these sides.` },
      { id: 'finding-an-obtuse-angle-with-arcsine', name: `Finding an obtuse angle with arcsine`, errorAt: 1,
        what: `After the third side is found, the Law of Sines is used for the angle opposite the longest side. Arcsine only returns angles up to $90°$, so an obtuse angle comes out as its acute supplement.`,
        wrong: [`$a = 10$, $b = 4$, $C = 40°$.`, `The Law of Cosines gives $c^2 = 116 - 80\\cos 40° \\approx 54.72$, so $c \\approx 7.40$. Then $\\sin A = \\frac{10\\sin 40°}{7.40} \\approx 0.869$, so $A \\approx 60.3°$, which leaves $B \\approx 79.7°$.`],
        right: [`$a = 10$, $b = 4$, $C = 40°$.`, `$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{16 + 54.72 - 100}{2(4)(7.40)} \\approx -0.495$, so $A \\approx 119.7°$ and $B \\approx 20.3°$.`],
        why: `The Law of Sines is quicker than the Law of Cosines, and the acute value it returns raises no alarm.`,
        check: `The largest angle faces the longest side. With $A \\approx 60.3°$ and $B \\approx 79.7°$, the shortest side $b = 4$ would face the largest angle, which is impossible.` },
      { id: 'using-an-angle-that-is-not-between-the-sides', name: `Using an angle that is not between the sides`, errorAt: 0,
        what: `The area formula $\\frac{1}{2}ab\\sin C$ needs the angle formed by the two sides in it. Another angle of the triangle is used instead.`,
        wrong: [`In the triangle with $a = 8$, $b = 6$, $C = 50°$, the angle $A \\approx 82.0°$ is used: $\\frac{1}{2}(8)(6)\\sin 82.0° \\approx 23.8$.`],
        right: [`The sides $a$ and $b$ meet at $C$, so the area is $\\frac{1}{2}(8)(6)\\sin 50° \\approx 24 \\times 0.766 \\approx 18.4$.`],
        why: `The formula is remembered as "two sides and an angle", without the word included.`,
        check: `The area does not depend on which pair of sides is used. With $c \\approx 6.19$ and $B \\approx 48.0°$, the sides $a$ and $c$ meet at $B$, and $\\frac{1}{2}(8)(6.19)\\sin 48.0° \\approx 18.4$ as well.` },
      { id: 'using-the-perimeter-instead-of-the-semi-perimeter', name: `Using the perimeter instead of the semi-perimeter`, errorAt: 0,
        what: `Heron&apos;s formula uses $s = \\frac{a + b + c}{2}$, half the perimeter. The halving is skipped and the full perimeter is used.`,
        wrong: [`For sides 5, 7, 9, $s = 21$ gives $\\sqrt{21 \\cdot 16 \\cdot 14 \\cdot 12} = \\sqrt{56448} \\approx 237.6$.`],
        right: [`$s = 10.5$, so the area is $\\sqrt{10.5 \\cdot 5.5 \\cdot 3.5 \\cdot 1.5} = \\sqrt{303.1875} \\approx 17.41$.`],
        why: `The letter $s$ looks as if it stands for the sum of the sides, and the halving is easy to drop when the formula is written from memory.`,
        check: `The area is at most half the product of any two sides, since $\\sin C \\leq 1$. For the sides 7 and 9 that bound is $\\frac{1}{2}(7)(9) = 31.5$, so $237.6$ is impossible.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'sines', name: 'Law of Sines', sub: 'Needs one complete pair, a side and its opposite angle: the cases AAS, ASA and SSA.', pairs: [
        [{ formula: '$\\displaystyle \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$', text: 'Each side over the sine of its opposite angle gives the same number, the diameter $2R$ of the circumscribed circle, as [the law of sines](!#2) shows.' },
         { formula: '$\\displaystyle \\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$', text: 'The same law turned over: the sines are proportional to their opposite sides; see [the law of sines](!#2).' }],
      ] },
      { id: 'cosines', name: 'Law of Cosines', sub: 'Starts when no side-angle pair is complete: SAS for the third side, SSS for an angle.', pairs: [
        [{ formula: '$c^2 = a^2 + b^2 - 2ab\\cos C$', text: 'The third side from two sides and the angle between them; at $C = 90°$ it becomes the Pythagorean theorem, as [the law of cosines](!#5) notes.' }, ''],
        [{ formula: '$a^2 = b^2 + c^2 - 2bc\\cos A$', text: 'The same law for side $a$ and its opposite angle, from [the law of cosines](!#5).' },
         { formula: '$b^2 = a^2 + c^2 - 2ac\\cos B$', text: 'The same law for side $b$; each form uses one angle and all three sides ([the law of cosines](!#5)).' }],
        [{ formula: '$\\displaystyle \\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$', text: 'The law solved for an angle when all three sides are known; a negative cosine means an obtuse angle, as [when to use the law of cosines](!#6) explains.' }, ''],
      ] },
      { id: 'area', name: 'Area', sub: 'Two ways to the area of a triangle without its height.', pairs: [
        [{ formula: '$\\displaystyle A = \\frac{1}{2}ab\\sin C$', text: 'Two sides and the angle between them, never another angle; see [area of a triangle using trigonometry](!#8).' }, ''],
        [{ formula: '$\\displaystyle s = \\frac{a + b + c}{2}$', text: "The semi-perimeter, half the perimeter, used by Heron's formula; see [Heron's formula](!#9)." },
         { formula: '$A = \\sqrt{s(s-a)(s-b)(s-c)}$', text: "The area from the three sides alone; if any factor under the root is not positive, the sides do not form a triangle ([Heron's formula](!#9))." }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "Deriving the law of cosines" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Derive', text: '$c^2 = a^2 + b^2 - 2ab\\cos C$' },
    steps: [
      { action: 'Place the triangle on axes', math: '$B = (a, 0)$ and $A = (b\\cos C, b\\sin C)$', why: 'Vertex $C$ at the origin, side $a$ along the positive $x$-axis.' },
      { action: 'Find the distance from $A$ to $B$', math: '$\\displaystyle c = \\sqrt{(b\\cos C - a)^2 + (b\\sin C)^2}$' },
      { action: 'Square and expand', math: '$c^2 = b^2\\cos^2 C - 2ab\\cos C + a^2 + b^2\\sin^2 C$' },
      { action: 'Group the squared terms', math: '$= a^2 + b^2(\\cos^2 C + \\sin^2 C) - 2ab\\cos C$' },
      { action: 'Use the Pythagorean identity', math: '$c^2 = a^2 + b^2 - 2ab\\cos C$', why: 'Since $\\cos^2 C + \\sin^2 C = 1$.' },
    ],
  };

   return {
      props:{
        pageTheorems,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    heronAnatomy,
    lawChoiceCases,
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
        title: "Law of Sines and Cosines | Learn Math Class",
        description: "Master the Law of Sines and Law of Cosines for oblique triangles: the ambiguous case, choosing the right law, triangle area, and Heron's formula.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/sines-cosines-law",
         name: "Law of Sines and Law of Cosines"
      },

       }
    }
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function SinesCosinesLawPage({ pageTheorems,  proofStepsData, formulaSummaryData, pitfallData,heronAnatomy, lawChoiceCases, 
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj9Table,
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
        lead: `Sine was defined in right triangles, but most triangles have no right angle.`,
        content: [
          `Take a triangle with angles $30°$, $45°$ and $105°$ and the side $a = 10$ opposite the $30°$ angle. There is no hypotenuse to divide by.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Each side divided by the sine of its opposite angle gives the same number, 20.`,
        content: [
          ciTable('ratioTable'),
          `The longest side sits opposite the largest angle, and the shortest opposite the smallest, in exactly the same proportion.`,
        ],
      },
      {
        id: 'pattern',
        lead: `A side and the sine of the angle opposite it grow together, in a fixed proportion.`,
        content: [
          `The derivation proceeds by dropping an altitude from one vertex to the opposite side. In a triangle with vertices $A$, $B$, $C$, drop an altitude $h$ from $C$ to side $c$. This altitude can be expressed two ways:`,
          `@academic[formula_callout:The Law of Sines
$$h = b\\sin A \\quad \\text{and} \\quad h = a\\sin B$$]@`,
          `Setting these equal: $b\\sin A = a\\sin B$, which rearranges to $\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$. Repeating with an altitude from a different vertex produces the full three-way equality.`,
          `The derivation works whether the triangle is acute or obtuse, though the obtuse case requires a slight adjustment (the altitude falls outside the triangle, and the supplementary angle identity $\\sin(180° - \\theta) = \\sin\\theta$ is invoked).`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [law of sines](!/trigonometry/definitions#law_of_sines) states that in any triangle each side divided by the sine of its opposite angle gives the same value: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$.`,
        formula: [
          `The Law of Sines states that in any triangle, the ratio of each side to the sine of its opposite angle is constant:`,
          <Theorem key={'thm-law-of-sines'} id="law-of-sines" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all trigonometry formulas
/trigonometry/formulas]@`,
          `Equivalently, the sines are proportional to their opposite sides:`,
          `@academic[formula_callout:The Law of Sines
$$\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$$]@`,
        ],
        footer: `So in the triangle above, $b = \\frac{10 \\sin 45°}{\\sin 30°} \\approx 14.14$.`,
      },
      {
        id: 'kind',
        lead: `The constant 20 is not arbitrary: it has a geometric meaning of its own.`,
        content: [
          `The common ratio $\\frac{a}{\\sin A}$ has a geometric interpretation: it equals the diameter of the circumscribed circle (the circle passing through all three vertices). If $R$ is the circumradius, then $\\frac{a}{\\sin A} = 2R$.`,
          <div key={'unit-lawSines'} dangerouslySetInnerHTML={{ __html: demoUnits.lawSines }} />,
          `The constant ratio is the diameter of the triangle&#8217;s circumscribed circle, which is why it is the same for all three pairs.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Two sides and an angle opposite one of them can fit two different triangles.`,
        content: [
          `Because $\\sin\\theta = \\sin(180° - \\theta)$, an angle found from its sine may be acute or obtuse. That case is treated in [the ambiguous case (SSA)](!/trigonometry/sines-cosines-law#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers when to use the law of sines, the ambiguous case, the law of cosines and when to use it, choosing between the two laws, triangle area, Heron's formula, applications, common pitfalls and a summary.`,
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
            current={'/trigonometry/sines-cosines-law'}
          />,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use the law of sines](!/trigonometry/methods/law-of-sines) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-ambiguousCase'} dangerouslySetInnerHTML={{ __html: demoUnits.ambiguousCase }} />,
          `Computing $\\sin B$ with the Law of Sines and checking both candidate angles settles which panel a given problem is in.`,
          <DiagramFrame
            key={'feature-matrix-sines-cosines-law-ambiguous-case-matrix'}
            id="sines-cosines-law-ambiguous-case-matrix"
            title="The Ambiguous Case (SSA)"
            source="/trigonometry/sines-cosines-law"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to handle the ambiguous case (SSA)](!/trigonometry/methods/ambiguous-case) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-law-of-cosines'} id="law-of-cosines" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
          <DiagramFrame
            key={'proof-steps-law-of-cosines-derivation-steps'}
            id="law-of-cosines-derivation-steps"
            title="Deriving the law of cosines"
            source="/trigonometry/sines-cosines-law"
            related={false}
            before={"The coordinate derivation above one step at a time; use Next and Back to move through it."}
            after={"The Pythagorean identity does the decisive work: it merges $b^2\\cos^2 C$ and $b^2\\sin^2 C$ into a single $b^2$."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
                  <div key={'unit-lawCosines'} dangerouslySetInnerHTML={{ __html: demoUnits.lawCosines }} />,
          `The law is thus the Pythagorean theorem with a correction for the angle not being right.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `@academic[punchline:The Law of Cosines opens any problem lacking a side-angle pair, and its sign exposes obtuse angles that arcsine misses.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use the law of cosines](!/trigonometry/methods/law-of-cosines) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-diagram'}
            id="law-of-sines-cosines-choice-cases"
            title="Which law to start with"
            source="/trigonometry/sines-cosines-law"
          >
            <CaseSplit data={lawChoiceCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which method should I use to solve a triangle?](!/trigonometry/methods/which-triangle-law) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-triangle-area-sas'} id="triangle-area-sas" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule2,
          <div key={'unit-areaSAS'} dangerouslySetInnerHTML={{ __html: demoUnits.areaSAS }} />,
          `Because $\\sin C$ peaks at $90°$, two fixed sides enclose the most area when they meet at a right angle.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the area of a triangle with trigonometry](!/trigonometry/methods/triangle-area) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-heron-formula'} id="heron-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-sines-cosines-law-heron-apos-matrix'}
            id="sines-cosines-law-heron-apos-matrix"
            title="Heron&apos;s Formula"
            source="/trigonometry/sines-cosines-law"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj9-diagram'}
            id="herons-formula-anatomy"
            title="Heron's formula, part by part"
            source="/trigonometry/sines-cosines-law"
            before={"Taking the formula apart: the area on the left, the semi-perimeter $s$, and the three differences under the root."}
            after={"The part most often misread is $s$: it is half the perimeter, not the perimeter. When an angle is also needed, the Law of Cosines is the better starting point."}
          >
            <FormulaAnatomy data={heronAnatomy} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'four-sides-sines-cosines-law-applications'}
            id="sines-cosines-law-applications"
            title="Applications"
            source="/trigonometry/sines-cosines-law"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_lawApplications} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve bearing problems](!/trigonometry/methods/bearings-problems) →@`,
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
            id="law-of-sines-cosines-formula-summary"
            title="Laws of sines and cosines"
            source="/trigonometry/sines-cosines-law"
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
            id="law-of-sines-cosines-pitfalls"
            title="Common pitfalls with the laws of sines and cosines"
            source="/trigonometry/sines-cosines-law"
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
            key={'feature-matrix-sines-cosines-law-summary-configuration-matrix'}
            id="sines-cosines-law-summary-configuration-matrix"
            title="Summary: Configuration to Solving Strategy"
            source="/trigonometry/sines-cosines-law"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Law of Sines and Cosines</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/trigonometry/sines-cosines-law" />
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