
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
// const keyWords = [
//   "venn diagram",
//   "venn diagram sets",
//   "two set venn diagram",
//   "three set venn diagram",
//   "venn diagram shading",
//   "venn diagram union intersection",
//   "how to read venn diagrams",
//   "venn diagram regions",
//   "set operations venn diagram",
//   "venn diagram complement",
//   "venn diagram examples",
//   "verify set identities venn diagram",
//   "de morgans law venn diagram",
//   "overlapping sets diagram"
// ]
//   // •

// //   \u2022 First item
// // \u2022 Second item

  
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

//   // obj2 — aggregation: 5 set operations and their Venn-diagram shadings (2-set diagram)
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Notation</th>
//       <th style="${tableHeaders.aggregation}">What to shade on the 2-set Venn &nbsp;(circles A and B)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both circles entirely &nbsp;(including the overlap)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only the lens-shaped overlap</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">everything inside the rectangle but outside circle A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">circle A with the overlap excluded</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
//       <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
//       <td style="padding: 12px 15px; color: #34495e;">both circles with the overlap excluded</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — aggregation: all 8 regions of a 3-set Venn diagram with membership pattern
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Region &nbsp;(formal)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">In A? &nbsp;In B? &nbsp;In C?</th>
//       <th style="${tableHeaders.aggregation}">Description</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B ∩ C</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✓ &nbsp; ✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">central region — in all three sets</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B ∩ C<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✓ &nbsp; ✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A and B but not C</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ C ∩ B<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✗ &nbsp; ✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A and C but not B</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ∩ C ∩ A<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✓ &nbsp; ✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in B and C but not A</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B<sup>c</sup> ∩ C<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✗ &nbsp; ✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A only</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ∩ A<sup>c</sup> ∩ C<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✓ &nbsp; ✗</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in B only</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">C ∩ A<sup>c</sup> ∩ B<sup>c</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✗ &nbsp; ✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in C only</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A<sup>c</sup> ∩ B<sup>c</sup> ∩ C<sup>c</sup></td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">✗ &nbsp; ✗ &nbsp; ✗</td>
//       <td style="padding: 12px 15px; color: #34495e;">outside all three circles</td>
//     </tr>
//   </tbody>
// </table>
// `

//   const sectionsContent = {
//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Venn Diagram](!/set-theory/definitions#venn_diagram) — overlapping curves representing sets and their relationships
// - [Union](!/set-theory/definitions#union) — total shaded area of all circles
// - [Intersection](!/set-theory/definitions#intersection) — the overlapping region between circles
// - [Complement](!/set-theory/definitions#complement) — area outside a circle but inside the rectangle
// - [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — represented by non-overlapping circles
// - [Universal Set](!/set-theory/definitions#universal_set) — represented by the enclosing rectangle`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//   link: '',
// },
//   obj1: {
//     title: `What Are Venn Diagrams`,
//     content: `
// A Venn diagram represents sets as closed curves — typically circles — drawn inside a rectangle that represents the universal set $U$. The interior of each curve contains the elements of that set.

// When curves overlap, the overlapping region represents elements belonging to multiple sets simultaneously. Each distinct region of the diagram corresponds to a unique combination of set memberships.

// The purpose of Venn diagrams is to visualize:

// - Relationships between sets (subset, disjoint, overlapping)

// - Results of [operations](!/set-theory/operations) like union, intersection, and complement

// - The logical structure of set expressions

// Every point in the diagram belongs to a specific region, and every region represents elements with a particular membership pattern — in some sets and not in others.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Two-Set Venn Diagrams`,
//     content: `
// A two-set Venn diagram consists of two overlapping circles inside a rectangle. Label the circles $A$ and $B$, with the rectangle representing $U$.

// This arrangement creates four distinct regions:

// - $A \\cap B$ — the lens-shaped overlap, elements in both sets

// - $A \\setminus B$ — the part of $A$ outside $B$, elements in $A$ only

// - $B \\setminus A$ — the part of $B$ outside $A$, elements in $B$ only

// - $(A \\cup B)^c$ — the area outside both circles, elements in neither set

// Visualizing operations:

// - [Union](!/set-theory/operations#union) $A \\cup B$: shade both circles entirely

// - [Intersection](!/set-theory/operations#intersection) $A \\cap B$: shade only the overlap

// - [Complement](!/set-theory/operations#complement) $A^c$: shade everything outside circle $A$

// - [Difference](!/set-theory/operations#set-difference) $A \\setminus B$: shade circle $A$ but not the overlap

// - [Symmetric difference](!/set-theory/operations#symmetric-difference) $A \\triangle B$: shade both circles except the overlap
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Three-Set Venn Diagrams`,
//     content: `
// A three-set Venn diagram uses three overlapping circles labeled $A$, $B$, and $C$. The circles must be arranged so that every possible combination of overlaps occurs.

// This produces eight distinct regions:

// - $A \\cap B \\cap C$ — the central region where all three overlap

// - $A \\cap B \\cap C^c$ — in $A$ and $B$ but not $C$

// - $A \\cap C \\cap B^c$ — in $A$ and $C$ but not $B$

// - $B \\cap C \\cap A^c$ — in $B$ and $C$ but not $A$

// - $A \\cap B^c \\cap C^c$ — in $A$ only

// - $B \\cap A^c \\cap C^c$ — in $B$ only

// - $C \\cap A^c \\cap B^c$ — in $C$ only

// - $A^c \\cap B^c \\cap C^c$ — outside all three circles

// Each region corresponds to one row of a truth table with three variables. The eight regions represent all $2^3 = 8$ possible membership combinations.

// For more than three sets, standard Venn diagrams become difficult to draw because circles cannot produce all required overlaps. Alternative shapes such as ellipses or more complex curves are needed.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Shading Regions`,
//     content: `
// To shade a region for a given set expression, work from the inside out:

// 1. Identify the innermost operations

// 2. Shade the regions corresponding to each subexpression

// 3. Combine according to the outer operation

// For $A \\cup (B \\cap C)$:

// - First shade $B \\cap C$ — the region where circles $B$ and $C$ overlap

// - Then shade all of $A$

// - The union combines both shaded areas

// For $(A \\cup B) \\cap C$:

// - First shade $A \\cup B$ — both circles $A$ and $B$

// - Then identify which parts lie inside $C$

// - The intersection keeps only the shaded region that falls within $C$

// Reading a shaded diagram requires the reverse process: examine which basic regions are shaded, then express the result using [set notation](!/math-symbols/set-theory). Complex shadings may require expressing the result as a union of disjoint regions.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Using Venn Diagrams to Verify Set Identities`,
//     content: `
// Venn diagrams provide a visual method for verifying [set identities](!/set-theory/rules). To check whether two expressions are equal:

// 1. Draw a Venn diagram and shade the regions for the left side of the identity

// 2. Draw another diagram and shade the regions for the right side

// 3. If the shaded regions match exactly, the identity holds

// Verifying [De Morgan's law](!/set-theory/rules#de-morgan-union) $(A \\cup B)^c = A^c \\cap B^c$:

// - Left side: shade $A \\cup B$ (both circles), then take the complement (shade everything outside)

// - Right side: $A^c$ is outside circle $A$; $B^c$ is outside circle $B$; their intersection is the region outside both circles

// - Both sides produce the same shaded region — the area outside both circles

// Verifying the [distributive law](!/set-theory/rules#intersection-distributes-over-union) $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$:

// - Left side: shade $B \\cup C$, then restrict to the part inside $A$

// - Right side: shade $A \\cap B$ and $A \\cap C$, then take their union

// - Both produce the same shaded regions within circle $A$

// This method works for any identity involving a finite number of sets, though it constitutes a verification rather than a formal proof.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// const introContent = {
//   id: "intro",
//   title: `Visualizing Set Relationships`,
//   content: `
// Venn diagrams provide a visual representation of [sets](!/set-theory) and their relationships. By depicting sets as overlapping regions, these diagrams make [set operations](!/set-theory/operations) immediately visible and offer an intuitive way to verify [set identities](!/set-theory/rules). They are indispensable tools for understanding how sets combine and interact.
//   `,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is a Venn diagram?",
//     answer: "A Venn diagram represents sets as overlapping circles inside a rectangle (the universal set). Overlapping regions show elements belonging to multiple sets. Each region corresponds to a unique combination of set memberships.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How many regions are in a two-set Venn diagram?",
//     answer: "Four regions: A ∩ B (elements in both), A \\ B (A only), B \\ A (B only), and (A ∪ B)ᶜ (neither set). Each region represents a distinct membership pattern.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How many regions are in a three-set Venn diagram?",
//     answer: "Eight regions, corresponding to all 2³ = 8 possible membership combinations. These include being in all three sets, exactly two sets, exactly one set, or none.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "How do you shade a Venn diagram for union and intersection?",
//     answer: "For union A ∪ B, shade both circles entirely. For intersection A ∩ B, shade only the overlapping region. Work from innermost operations outward for complex expressions.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How do you use a Venn diagram to verify set identities?",
//     answer: "Shade regions for each side of the identity separately. If both diagrams produce identical shaded regions, the identity holds. This works for De Morgan's laws, distributive laws, and other identities.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What does the rectangle represent in a Venn diagram?",
//     answer: "The rectangle represents the universal set U — all possible elements under consideration. Every point inside the rectangle belongs to U, and regions outside the circles represent elements not in those sets.",
//     sectionId: "1"
//   },
//   obj7: {
//     question: "How do you show set difference on a Venn diagram?",
//     answer: "For A \\ B (A minus B), shade circle A but exclude the overlapping region with B. This shows elements that belong to A but not to B.",
//     sectionId: "2"
//   },
//   obj8: {
//     question: "What is symmetric difference on a Venn diagram?",
//     answer: "For A △ B, shade both circles except the overlap. This represents elements in exactly one set — either A or B, but not both.",
//     sectionId: "2"
//   },
//   obj9: {
//     question: "Why can't you draw a standard Venn diagram for four or more sets?",
//     answer: "Circles cannot produce all required overlapping regions for four or more sets. Alternative shapes like ellipses or more complex curves are needed to represent all possible membership combinations.",
//     sectionId: "3"
//   },
//   obj10: {
//     question: "How do you shade (A ∪ B) ∩ C on a Venn diagram?",
//     answer: "First shade A ∪ B (both circles A and B). Then keep only the part that falls inside circle C. The result shows elements that are in A or B, and also in C.",
//     sectionId: "4"
//   }
// }
// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Venn Diagrams",
//     "description": "Learn to use Venn diagrams: visualize sets, shade regions for union, intersection, and complement, and verify set identities like De Morgan's laws.",
//     "url": "https://www.learnmathclass.com/set-theory/venn-diagrams",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "High School, College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Venn Diagrams"
//     },
//     "teaches": [
//       "What Venn diagrams represent",
//       "Two-set Venn diagram regions and operations",
//       "Three-set Venn diagram structure",
//       "Shading regions for set expressions",
//       "Verifying set identities visually"
//     ],
//     "keywords": keyWords.join(", "),
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "publisher": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "datePublished": "2024-01-15",
//     "dateModified": new Date().toISOString()
//   },

//   breadcrumb: {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     "itemListElement": [
//       {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": "https://www.learnmathclass.com"
//       },
//       {
//         "@type": "ListItem",
//         "position": 2,
//         "name": "Set Theory",
//         "item": "https://www.learnmathclass.com/set-theory"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Venn Diagrams",
//         "item": "https://www.learnmathclass.com/set-theory/venn-diagrams"
//       }
//     ]
//   },

//   faq: {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     "mainEntity": Object.keys(faqQuestions).map(key => ({
//       "@type": "Question",
//       "name": faqQuestions[key].question,
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": faqQuestions[key].answer
//       }
//     }))
//   }
// }

 
//   return {
//   props: {
//     sectionsContent,
//     introContent,
//     obj2Table,
//     obj3Table,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Venn Diagrams: Visualizing Sets and Operations | Learn Math Class",
//       description: "Learn to use Venn diagrams: visualize sets, shade regions for union, intersection, and complement, and verify set identities like De Morgan's laws.",
//       keywords: keyWords.join(", "),
//       url: "/set-theory/venn-diagrams",
//       name: "Venn Diagrams"
//     },
//   }
// }
//    }


// export default function VennDiagramsPage({seoData, sectionsContent, introContent, obj2Table, obj3Table, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }
    
//   const genericSections=[
//     {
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

//     // obj2: prose + 2-set Venn operation-shading aggregation table
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//           <div
//             key={'obj2-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj2Table }}
//           />,
//         ]
//     },

//     // obj3: prose + 3-set Venn 8-region aggregation table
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
//     // {
//     //     id:'6',
//     //     title:sectionsContent.obj6.title,
//     //     link:sectionsContent.obj6.link,
//     //     content:[
//     //       sectionsContent.obj6.content,
//     //     ]
//     // },
//     // {
//     //     id:'7',
//     //     title:sectionsContent.obj7.title,
//     //     link:sectionsContent.obj7.link,
//     //     content:[
//     //       sectionsContent.obj7.content,
//     //     ]
//     // },
//     // {
//     //     id:'8',
//     //     title:sectionsContent.obj8.title,
//     //     link:sectionsContent.obj8.link,
//     //     content:[
//     //       sectionsContent.obj8.content,
//     //     ]
//     // },
//     // {
//     //     id:'9',
//     //     title:sectionsContent.obj9.title,
//     //     link:sectionsContent.obj9.link,
//     //     content:[
//     //       sectionsContent.obj9.content,
//     //     ]
//     // },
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
  
// <Head>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Venn Diagrams</h1>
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
//         id="0"
//         title={sectionsContent.obj0.title}
//         content={sectionsContent.obj0.content}
//         after={sectionsContent.obj0.after}
//         variant="light"
//       />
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
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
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
import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
import threeSetsVennDiagrams from '@/app/components/venn-diagrams/3-sets/threeSetsVennDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to draw and read Venn diagrams for two and three sets. The page shows how to shade the regions for union, intersection, complement and difference, and how to use the diagrams to check set identities such as De Morgan's laws.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="28" r="15" fill="#85B7EB" fill-opacity="0.28"/><circle cx="48" cy="28" r="15" fill="#97C459" fill-opacity="0.28"/><circle cx="40" cy="42" r="15" fill="#FAC775" fill-opacity="0.28"/><path d="M40 15.6 A15 15 0 0 1 47.5 41 A15 15 0 0 1 32.5 41 A15 15 0 0 1 40 15.6 Z" fill="none"/><defs><clipPath id="stc1"><circle cx="32" cy="28" r="15"/></clipPath><clipPath id="stc2"><circle cx="48" cy="28" r="15"/></clipPath></defs><g clip-path="url(#stc1)"><g clip-path="url(#stc2)"><circle cx="40" cy="42" r="15" fill="#854F0B" fill-opacity="0.75"/></g></g><circle cx="32" cy="28" r="15" fill="none" stroke="#0C447C" stroke-width="1"/><circle cx="48" cy="28" r="15" fill="none" stroke="#27500A" stroke-width="1"/><circle cx="40" cy="42" r="15" fill="none" stroke="#854F0B" stroke-width="1"/><text x="22" y="20" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="58" y="20" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">B</text><text x="40" y="66" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">C</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle" font-style="italic">A &#8745; B &#8745; C</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Three-Set Venn Diagrams"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Region (formal)","features":[{"id":"c1","name":"In A? In B? In C?","type":"text"},{"id":"c2","name":"Description","type":"text"}],"items":[{"id":"r1","name":"A ∩ B ∩ C","values":{"c1":"✓ ✓ ✓","c2":"central region — in all three sets"}},{"id":"r2","name":"A ∩ B ∩ C$^{c}$","values":{"c1":"✓ ✓ ✗","c2":"in A and B but not C"}},{"id":"r3","name":"A ∩ C ∩ B$^{c}$","values":{"c1":"✓ ✗ ✓","c2":"in A and C but not B"}},{"id":"r4","name":"B ∩ C ∩ A$^{c}$","values":{"c1":"✗ ✓ ✓","c2":"in B and C but not A"}},{"id":"r5","name":"A ∩ B$^{c}$ ∩ C$^{c}$","values":{"c1":"✓ ✗ ✗","c2":"in A only"}},{"id":"r6","name":"B ∩ A$^{c}$ ∩ C$^{c}$","values":{"c1":"✗ ✓ ✗","c2":"in B only"}},{"id":"r7","name":"C ∩ A$^{c}$ ∩ B$^{c}$","values":{"c1":"✗ ✗ ✓","c2":"in C only"}},{"id":"r8","name":"A$^{c}$ ∩ B$^{c}$ ∩ C$^{c}$","values":{"c1":"✗ ✗ ✗","c2":"outside all three circles"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Two-Set Venn Diagrams"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Notation","type":"text"},{"id":"c2","name":"What to shade on the 2-set Venn (circles A and B)","type":"text"}],"items":[{"id":"r1","name":"Union","values":{"c1":"A ∪ B","c2":"both circles entirely (including the overlap)"}},{"id":"r2","name":"Intersection","values":{"c1":"A ∩ B","c2":"only the lens-shaped overlap"}},{"id":"r3","name":"Complement","values":{"c1":"A$^{c}$","c2":"everything inside the rectangle but outside circle A"}},{"id":"r4","name":"Set difference","values":{"c1":"A \\ B","c2":"circle A with the overlap excluded"}},{"id":"r5","name":"Symmetric difference","values":{"c1":"A △ B","c2":"both circles with the overlap excluded"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Fill a two-set Venn diagram", href: "/set-theory/methods/venn-two-sets", desc: "Place elements or counts in the four regions of a two-set Venn diagram: the overlap first, then each set alone, then the outside.", level: "composite", here: "#2" },
      { skill: "Fill a three-set Venn diagram", href: "/set-theory/methods/venn-three-sets", desc: "Fill the eight regions of a three-set Venn diagram from the center out: all three, the pair-only regions, each set alone, then the outside.", level: "composite", here: "#3" },
      { skill: "Solve Venn diagram survey problems", href: "/set-theory/methods/survey-problems", desc: "Turn survey wording such as \"both\", \"only A\", \"exactly one\" and \"neither\" into Venn regions, fill them center out, and add the regions asked for.", level: "applied", here: "#3" },
      { skill: "Prove a set identity", href: "/set-theory/methods/prove-set-identities", desc: "Prove that two set expressions are equal: show each side is a subset of the other, or rewrite one side with the laws of set algebra.", level: "composite", here: "#5" },
    ] },
    { title: "More set theory methods", items: [
      { skill: "Find the size of a union of sets", href: "/set-theory/methods/union-cardinality", desc: "Find $|A \\cup B|$ or $|A \\cup B \\cup C|$ from the set sizes and their overlaps with inclusion-exclusion; add directly when the sets are disjoint.", level: "composite" },
      { skill: "Check whether one set is a subset of another", href: "/set-theory/methods/subset-check", desc: "Test $A \\subseteq B$ element by element: every element of $A$ must be in $B$; for a proper subset, $B$ also needs an element outside $A$.", level: "composite" },
    ] },
  ],
  hub: { href: "/set-theory/methods", label: "All set theory methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/set-theory/venn-diagrams')
const keyWords = [
  "venn diagram",
  "venn diagram sets",
  "two set venn diagram",
  "three set venn diagram",
  "venn diagram shading",
  "venn diagram union intersection",
  "how to read venn diagrams",
  "venn diagram regions",
  "set operations venn diagram",
  "venn diagram complement",
  "venn diagram examples",
  "verify set identities venn diagram",
  "de morgans law venn diagram",
  "overlapping sets diagram"
]
  // •

//   \u2022 First item
// \u2022 Second item

  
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

  // obj2 — aggregation: 5 set operations and their Venn-diagram shadings (2-set diagram)
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">What to shade on the 2-set Venn &nbsp;(circles A and B)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both circles entirely &nbsp;(including the overlap)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only the lens-shaped overlap</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">everything inside the rectangle but outside circle A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">circle A with the overlap excluded</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
      <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
      <td style="padding: 12px 15px; color: #34495e;">both circles with the overlap excluded</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: all 8 regions of a 3-set Venn diagram with membership pattern
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Region &nbsp;(formal)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">In A? &nbsp;In B? &nbsp;In C?</th>
      <th style="${tableHeaders.aggregation}">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B ∩ C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✓ &nbsp; ✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">central region — in all three sets</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B ∩ C<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✓ &nbsp; ✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A and B but not C</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ C ∩ B<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✗ &nbsp; ✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A and C but not B</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ∩ C ∩ A<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✓ &nbsp; ✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in B and C but not A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ∩ B<sup>c</sup> ∩ C<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✓ &nbsp; ✗ &nbsp; ✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in A only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ∩ A<sup>c</sup> ∩ C<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✓ &nbsp; ✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in B only</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">C ∩ A<sup>c</sup> ∩ B<sup>c</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">✗ &nbsp; ✗ &nbsp; ✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">in C only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">A<sup>c</sup> ∩ B<sup>c</sup> ∩ C<sup>c</sup></td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">✗ &nbsp; ✗ &nbsp; ✗</td>
      <td style="padding: 12px 15px; color: #34495e;">outside all three circles</td>
    </tr>
  </tbody>
</table>
`

  // Concept introduction (section 1, "What Are Venn Diagrams") — template D,
  // comparison. Running instance: U = {1, …, 8}, A = {1, 2, 3, 4},
  // B = {3, 4, 5, 6}. Old obj1 text is kept in sectionsContent.obj1, unused;
  // its seven passages and the anatomy demo frame with its line are carried in
  // unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciWasteTable = ciTableOpen(['question about the lists', 'answer', 'checks: 8 elements × 2 lists']) +
    ciRow(['in both A and B?', '{3, 4}', '16']) +
    ciRow(['in A or B?', '{1, 2, 3, 4, 5, 6}', '16'], { shade: true }) +
    ciRow(['in A but not B?', '{1, 2}', '16']) +
    ciRow(['in neither?', '{7, 8}', '16'], { shade: true }) +
    ciRow(['total', '', '64 — every list scanned again for every question'], { last: true, color: '#a4243b', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent = {
    obj0: {
  title: `Key Terms`,
  content: `
- [Venn Diagram](!/set-theory/definitions#venn_diagram) — overlapping curves representing sets and their relationships
- [Union](!/set-theory/definitions#union) — total shaded area of all circles
- [Intersection](!/set-theory/definitions#intersection) — the overlapping region between circles
- [Complement](!/set-theory/definitions#complement) — area outside a circle but inside the rectangle
- [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — represented by non-overlapping circles
- [Universal Set](!/set-theory/definitions#universal_set) — represented by the enclosing rectangle`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
  link: '',
},
  obj1: {
    title: `What Are Venn Diagrams`,
    content: `
A Venn diagram represents sets as closed curves — typically circles — drawn inside a rectangle that represents the universal set $U$. The interior of each curve contains the elements of that set.

When curves overlap, the overlapping region represents elements belonging to multiple sets simultaneously. Each distinct region of the diagram corresponds to a unique combination of set memberships.

The purpose of Venn diagrams is to visualize:

- Relationships between sets (subset, disjoint, overlapping)

- Results of [operations](!/set-theory/operations) like union, intersection, and complement

- The logical structure of set expressions

Every point in the diagram belongs to a specific region, and every region represents elements with a particular membership pattern — in some sets and not in others.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Two-Set Venn Diagrams`,
    content: `
A two-set Venn diagram consists of two overlapping circles inside a rectangle. Label the circles $A$ and $B$, with the rectangle representing $U$.

This arrangement creates four distinct regions:

- $A \\cap B$ — the lens-shaped overlap, elements in both sets

- $A \\setminus B$ — the part of $A$ outside $B$, elements in $A$ only

- $B \\setminus A$ — the part of $B$ outside $A$, elements in $B$ only

- $(A \\cup B)^c$ — the area outside both circles, elements in neither set

Visualizing operations:

- [Union](!/set-theory/operations#union) $A \\cup B$: shade both circles entirely

- [Intersection](!/set-theory/operations#intersection) $A \\cap B$: shade only the overlap

- [Complement](!/set-theory/operations#complement) $A^c$: shade everything outside circle $A$

- [Difference](!/set-theory/operations#set-difference) $A \\setminus B$: shade circle $A$ but not the overlap

- [Symmetric difference](!/set-theory/operations#symmetric-difference) $A \\triangle B$: shade both circles except the overlap

@academic[pitfall,aside:true,width:35%:Leaving out the outside region
Shading only the crescent of $B$ for $A^c$ treats the complement as $B \\setminus A$. With $U = \\{1, \\dots, 6\\}$, $A = \\{1, 2, 3\\}$ and $B = \\{3, 4\\}$ that gives $\\{4\\}$, but $A^c = \\{4, 5, 6\\}$: the region outside both circles belongs to it too.
[Read more](!#pitfall-leaving-out-the-outside-region)]@

Each shading in this list is a choice among the four regions above, and the operations differ only in which combination of regions they choose. Because the four regions do not overlap and together fill the whole rectangle, a shaded set is read off by collecting the elements of the regions it covers. When a diagram lists actual elements, each element of $U$ is written in exactly one region, according to whether it belongs to $A$ and whether it belongs to $B$.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Three-Set Venn Diagrams`,
    content: `
A three-set Venn diagram uses three overlapping circles labeled $A$, $B$, and $C$. The circles must be arranged so that every possible combination of overlaps occurs.

This produces eight distinct regions:

- $A \\cap B \\cap C$ — the central region where all three overlap

- $A \\cap B \\cap C^c$ — in $A$ and $B$ but not $C$

- $A \\cap C \\cap B^c$ — in $A$ and $C$ but not $B$

- $B \\cap C \\cap A^c$ — in $B$ and $C$ but not $A$

- $A \\cap B^c \\cap C^c$ — in $A$ only

- $B \\cap A^c \\cap C^c$ — in $B$ only

- $C \\cap A^c \\cap B^c$ — in $C$ only

- $A^c \\cap B^c \\cap C^c$ — outside all three circles

@academic[pitfall,aside:true,width:35%:Leaving out the centre of an overlap
Shading only the region "in $A$ and $B$ but not $C$" for $A \\cap B$ drops the centre. With $A = \\{1, 2, 5\\}$, $B = \\{2, 3, 5\\}$, $C = \\{4, 5\\}$ that region holds only $2$, but $A \\cap B = \\{2, 5\\}$, with $5$ in the centre.
[Read more](!#pitfall-leaving-out-the-centre-of-an-overlap)]@

Each region corresponds to one row of a truth table with three variables. The eight regions represent all $2^3 = 8$ possible membership combinations.

For more than three sets, standard Venn diagrams become difficult to draw because circles cannot produce all required overlaps. Alternative shapes such as ellipses or more complex curves are needed.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Shading Regions`,
    content: `
To shade a region for a given set expression, work from the inside out:

1. Identify the innermost operations

2. Shade the regions corresponding to each subexpression

3. Combine according to the outer operation

@academic[example:Example
For $A \\cup (B \\cap C)$:

- First shade $B \\cap C$ — the region where circles $B$ and $C$ overlap

- Then shade all of $A$

- The union combines both shaded areas]@

@academic[example:Example
For $(A \\cup B) \\cap C$:

- First shade $A \\cup B$ — both circles $A$ and $B$

- Then identify which parts lie inside $C$

- The intersection keeps only the shaded region that falls within $C$]@

@academic[pitfall,aside:true,width:35%:Shading the operations in the wrong order
Combining $A$ and $B$ first in $A \\cup (B \\cap C)$ shades $(A \\cup B) \\cap C$ instead. With $A = \\{1\\}$, $B = \\{2\\}$, $C = \\{2, 3\\}$ that gives $\\{2\\}$; the bracket comes first, $B \\cap C = \\{2\\}$, and the answer is $\\{1, 2\\}$.
[Read more](!#pitfall-shading-the-operations-in-the-wrong-order)]@

The two examples use the same three circles and the same two operations, and they differ only in where the brackets stand. The bracket marks the operation that is shaded first, and the operation outside it is then applied to that shaded result. In the first example the whole of circle $A$ ends up shaded, while in the second every shaded region lies inside circle $C$.

Reading a shaded diagram requires the reverse process: examine which basic regions are shaded, then express the result using [set notation](!/math-symbols/set-theory). Complex shadings may require expressing the result as a union of disjoint regions.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Using Venn Diagrams to Verify Set Identities`,
    content: `
Venn diagrams provide a visual method for verifying [set identities](!/set-theory/rules). To check whether two expressions are equal:

1. Draw a Venn diagram and shade the regions for the left side of the identity

2. Draw another diagram and shade the regions for the right side

3. If the shaded regions match exactly, the identity holds

@academic[example:Example
Verifying [De Morgan's law](!/set-theory/rules#de-morgan-union) $(A \\cup B)^c = A^c \\cap B^c$:

- Left side: shade $A \\cup B$ (both circles), then take the complement (shade everything outside)

- Right side: $A^c$ is outside circle $A$; $B^c$ is outside circle $B$; their intersection is the region outside both circles

- Both sides produce the same shaded region — the area outside both circles]@

@academic[pitfall,aside:true,width:35%:Keeping the union under the complement
Writing $(A \\cup B)^c = A^c \\cup B^c$ moves the complement inside but keeps the union. With $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ the right side is $\\{1, 3, 4\\}$, but $(A \\cup B)^c = \\{4\\}$, which equals $A^c \\cap B^c$.
[Read more](!#pitfall-keeping-the-union-under-the-complement)]@

The two sides of the law build the same region in a different order. The left side combines the two sets first and takes a single complement at the end. The right side takes the complement of each set first and combines the two complements afterwards. Identities that move a complement inside brackets are where a side-by-side shading helps most, because each side can be shaded step by step and compared region by region.

@academic[example:Example
Verifying the [distributive law](!/set-theory/rules#intersection-distributes-over-union) $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$:

- Left side: shade $B \\cup C$, then restrict to the part inside $A$

- Right side: shade $A \\cap B$ and $A \\cap C$, then take their union

- Both produce the same shaded regions within circle $A$]@

This method works for any identity involving a finite number of sets, though it constitutes a verification rather than a formal proof.


Checking an identity this way needs no algebra and no list of laws to remember. Each side is shaded with the inside-out steps of the previous section, and the two pictures are compared region by region. Two circles cover identities in two sets, such as De Morgan's laws, and three circles cover identities in three sets, such as the distributive law above. When the two shadings differ in even one region, that region names the elements on which the two sides disagree.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when Venn diagrams are shaded and read. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip shades too little or in the wrong order. A complement includes the region outside every circle, the intersection of two sets includes the part that also lies in the third, a bracket is shaded first, and the complement of a union is the region outside both circles, not the union of the complements. Counting the elements, or testing one element against both sides, catches each slip.`,
    link: '',
  },
  faq: {
    title: `Venn Diagram FAQ`,
  },
};


const introContent = {
  id: "intro",
  title: `Visualizing Set Relationships`,
  content: `
Venn diagrams provide a visual representation of [sets](!/set-theory) and their relationships. By depicting sets as overlapping regions, these diagrams make [set operations](!/set-theory/operations) immediately visible and offer an intuitive way to verify [set identities](!/set-theory/rules). They are indispensable tools for understanding how sets combine and interact.
  `,
};

// Five questions. Those that merely restated a section heading were cut; the
// remaining ones surface facts the prose states only in passing.
// FAQ pass 2026-10-31: kept the five. Added whether union or intersection
// goes first without brackets (pitfall under "Shading Regions"), whether a
// matching shading is a proof (one sentence under "Using Venn Diagrams to
// Verify Set Identities"), Venn versus Euler diagrams (fact box in the same
// section) and the four-set symmetric diagram (fact box under "Three-Set
// Venn Diagrams"). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "How many regions does a Venn diagram have?",
    answer: "A two-set Venn diagram has four regions and a three-set diagram has eight. The rule is 2ⁿ for n sets, because every region corresponds to one combination of being inside or outside each circle. That includes the region outside every circle, which represents elements belonging to none of the sets.",
    sectionId: "2"
  },
  obj2: {
    question: "What does the rectangle represent in a Venn diagram?",
    answer: "The rectangle is the universal set U — every element under discussion. Circles inside it hold the individual sets, and the space between a circle and the rectangle edge represents that set's complement. Without the rectangle, complements cannot be drawn at all, since there would be no outer boundary for the rest of the universe to end at.",
    sectionId: "1"
  },
  obj3: {
    question: "How do you shade a Venn diagram for union, intersection, and difference?",
    answer: "Union shades both circles completely. Intersection shades only the lens where they overlap. Difference A ∖ B shades the part of A lying outside B, leaving the lens blank. Symmetric difference shades both circles but carves out the lens. Set the operation yourself on the [two-set Venn explorer](!/set-theory/visual-tools/two-sets-basic-venn) and watch the shading change.",
    sectionId: "2"
  },
  obj4: {
    question: "Why can't you draw a standard Venn diagram for four or more sets?",
    answer: "Circles stop working past three sets. A valid Venn diagram needs one region for every membership combination — 2ⁿ of them — and four circles cannot be arranged to produce all sixteen. Ellipses or more irregular curves are required instead, which is why four-set diagrams look nothing like the familiar overlapping circles.",
    sectionId: "3"
  },
  obj5: {
    question: "How do you verify De Morgan's law with a Venn diagram?",
    answer: "Shade each side separately and compare. For (A ∪ B)ᶜ, shade both circles then invert, leaving the area outside both. For Aᶜ ∩ Bᶜ, shade outside A, shade outside B, and keep only the overlap — again the area outside both. Matching shading confirms the identity. Step through it on the [two-set laws explorer](!/set-theory/visual-tools/two-sets-laws-venn). All of the set tools are listed on the [set theory visual tools](!/set-theory/visual-tools) page.",
    sectionId: "5"
  },
  obj6: {
    question: "Does union or intersection come first when there are no brackets?",
    answer: "Neither has a fixed priority: no rule about $\\cup$ and $\\cap$ is followed by all books, so the brackets are the only guide, and an expression mixing the two should always carry them. The difference is real: with $A = \\{1\\}$, $B = \\{2\\}$ and $C = \\{2, 3\\}$, $A \\cup (B \\cap C) = \\{1, 2\\}$ but $(A \\cup B) \\cap C = \\{2\\}$. On the diagram, shade the bracket first and then apply the operation outside it.",
    sectionId: "4"
  },
  obj7: {
    question: "Is a Venn diagram a proof of a set identity?",
    answer: "Not a formal one. Matching shadings are a verification: they check the identity region by region and show why it should hold. A written proof argues with elements, for example by showing each side is a subset of the other, as in [proving two sets are equal](!/set-theory/relationships). A mismatch, though, settles the question at once, since the region shaded on only one side names the elements on which the two sides disagree.",
    sectionId: "5"
  },
  obj8: {
    question: "What is the difference between a Venn diagram and an Euler diagram?",
    answer: "A Venn diagram draws every possible overlap and then shades the regions that an argument rules out; an Euler diagram draws only the overlaps the statement allows. For the statement “all A are B”, Euler puts circle A inside circle B, while Venn keeps two overlapping circles and marks the part of A outside B as empty. Euler used his circles in letters of 1761; John Venn introduced his diagrams in 1880 to check reasoning in Boole's logic.",
    sectionId: "5"
  },
  obj9: {
    question: "Can a four-set Venn diagram be rotationally symmetric?",
    answer: "No. A Venn diagram for $n$ sets that lands on itself after a $\\frac{1}{n}$ turn exists exactly when $n$ is prime. A quarter turn would have to move the regions lying inside exactly two of the four curves around in groups of $4$, but there are $\\binom{4}{2} = 6$ such regions, and $6$ is not a multiple of $4$. Three-set and five-set symmetric diagrams do exist; the familiar three-circle picture is one.",
    sectionId: "3"
  }
}
const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Venn Diagrams",
    "description": "Learn to use Venn diagrams: visualize sets, shade regions for union, intersection, and complement, and verify set identities like De Morgan's laws.",
    "url": "https://www.learnmathclass.com/set-theory/venn-diagrams",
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
      "name": "Venn Diagrams"
    },
    "teaches": [
      "What Venn diagrams represent",
      "Two-set Venn diagram regions and operations",
      "Three-set Venn diagram structure",
      "Shading regions for set expressions",
      "Verifying set identities visually"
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
        "name": "Set Theory",
        "item": "https://www.learnmathclass.com/set-theory"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Venn Diagrams",
        "item": "https://www.learnmathclass.com/set-theory/venn-diagrams"
      }
    ]
  },
}

 
  const conceptIntroFigures = {
    intersection: twoSetsVennDiagrams.intersection,
    wasteTable: ciWasteTable,
  };

  const demoUnits = {
    anatomy: demoUnitFrame({
      svg: twoSetsVennDiagrams.plain,
      caption: 'The bare anatomy',
      text: 'Two closed curves inside the rectangle U &#8212; nothing shaded yet, but every region a point could occupy is already there: inside one circle, inside both, or outside both. Bring this skeleton to life, scenario by scenario, on the',
      href: '/set-theory/visual-tools/two-sets-basic-venn',
      linkText: 'two-set Venn explorer',
    }),
    regions: demoUnitFrame({
      svg: twoSetsVennDiagrams.regions,
      caption: 'The four regions, labeled',
      text: 'Each of the four regions carries its own notation: the lens A &#8745; B, the two crescents A &#8726; B and B &#8726; A, and the outside (A &#8746; B)&#7580;. Every two-set operation shades some combination of exactly these four. Walk through all of them on the',
      href: '/set-theory/visual-tools/two-sets-basic-venn',
      linkText: 'two-set Venn explorer',
    }),
    threeSets: demoUnitFrame({
      svg: threeSetsVennDiagrams.tripleIntersection,
      caption: 'A &#8745; B &#8745; C, frozen',
      text: 'Three circles arranged so every overlap combination occurs; here the central region &#8212; elements in all three sets at once &#8212; is shaded. Explore each of the eight regions in turn on the',
      href: '/set-theory/visual-tools/three-sets-basic-venn',
      linkText: 'three-set Venn explorer',
    }),
    shading: demoUnitFrame({
      svg: threeSetsVennDiagrams.aUnionBintC,
      caption: 'A &#8746; (B &#8745; C), frozen',
      text: 'The worked example from this section, shaded inside-out: first the B &#8745; C lens, then all of A, their union combined in one picture. Play compound shadings like this one step by step on the',
      href: '/set-theory/visual-tools/three-sets-laws-venn',
      linkText: 'three-set laws explorer',
    }),
    deMorgan: demoUnitFrame({
      svg: twoSetsVennDiagrams.complementUnion,
      caption: '(A &#8746; B)&#7580;, frozen',
      text: 'De Morgan&#8217;s first law, verified by eye: the complement of the union is everything outside both circles &#8212; exactly the region A&#7580; &#8745; B&#7580; produces. Check both sides of this identity, and a dozen others, on the',
      href: '/set-theory/visual-tools/two-sets-laws-venn',
      linkText: 'two-set laws explorer',
    }),
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj6 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'leaving-out-the-outside-region', name: `Leaving out the outside region`, errorAt: 1,
        what: `The complement $A^c$ is shaded as the part of the other circle that lies outside $A$, the crescent $B \\setminus A$. The region outside both circles is left blank, although its elements are not in $A$ either.`,
        wrong: [`With $U = \\{1, 2, 3, 4, 5, 6\\}$, $A = \\{1, 2, 3\\}$ and $B = \\{3, 4\\}$,`, `The complement is given as $A^c = \\{4\\}$.`],
        right: [`With $U = \\{1, 2, 3, 4, 5, 6\\}$, $A = \\{1, 2, 3\\}$ and $B = \\{3, 4\\}$,`, `$A^c$ holds every element of $U$ that is not in $A$. That is the crescent $B \\setminus A = \\{4\\}$ together with the outside region $(A \\cup B)^c = \\{5, 6\\}$, so $A^c = \\{4, 5, 6\\}$.`],
        why: `The circles draw the eye, and the empty-looking space between them and the rectangle is not seen as a region. The complement is then read as "the other set" instead of "everything else in $U$".`,
        check: `Count the elements. $A$ and $A^c$ together make up all of $U$, so $|A| + |A^c| = |U|$. Here $3 + 3 = 6$ is right, while $3 + 1 = 4$ falls short of $6$.` },
      { id: 'leaving-out-the-centre-of-an-overlap', name: `Leaving out the centre of an overlap`, errorAt: 1,
        what: `In a three-set diagram, $A \\cap B$ is shaded as the single region "in $A$ and $B$ but not $C$". The central region also lies inside both circles $A$ and $B$, so it belongs to $A \\cap B$ as well.`,
        wrong: [`With $A = \\{1, 2, 5\\}$, $B = \\{2, 3, 5\\}$ and $C = \\{4, 5\\}$,`, `The region $A \\cap B \\cap C^c$ holds only $2$, and $A \\cap B$ is given as $\\{2\\}$.`],
        right: [`With $A = \\{1, 2, 5\\}$, $B = \\{2, 3, 5\\}$ and $C = \\{4, 5\\}$,`, `$A \\cap B$ is made of two regions, $A \\cap B \\cap C^c = \\{2\\}$ and $A \\cap B \\cap C = \\{5\\}$, so $A \\cap B = \\{2, 5\\}$.`],
        why: `Each of the eight regions is named by an exact membership pattern, and "in $A$ and $B$" sounds like a full description of $A \\cap B$. But $A \\cap B$ says nothing about $C$, so it takes both the piece outside $C$ and the piece inside it.`,
        check: `List the common elements directly. $A$ holds $1, 2, 5$ and $B$ holds $2, 3, 5$, so they share $2$ and $5$. An expression that does not mention $C$ always shades regions in pairs, one inside $C$ and one outside it.` },
      { id: 'shading-the-operations-in-the-wrong-order', name: `Shading the operations in the wrong order`, errorAt: 1,
        what: `The operation outside the brackets is carried out before the one inside them, so $A \\cup (B \\cap C)$ is shaded as $(A \\cup B) \\cap C$. The two expressions shade different regions.`,
        wrong: [`With $A = \\{1\\}$, $B = \\{2\\}$ and $C = \\{2, 3\\}$,`, `The union is formed first, $A \\cup B = \\{1, 2\\}$, and then intersected with $C$, giving $\\{2\\}$.`],
        right: [`With $A = \\{1\\}$, $B = \\{2\\}$ and $C = \\{2, 3\\}$,`, `The bracket comes first, $B \\cap C = \\{2\\}$, and then $A \\cup \\{2\\} = \\{1, 2\\}$. On the diagram, $A \\cup (B \\cap C)$ shades all four regions of circle $A$ plus the part of the $B$–$C$ lens outside $A$, five of the eight regions, while $(A \\cup B) \\cap C$ shades only three regions, all inside $C$.`],
        why: `Expressions are read from left to right, like ordinary text. There is no rule that all books follow about whether $\\cup$ or $\\cap$ goes first, so the brackets are the only guide to the order.`,
        check: `Test an element that is in $A$ but not in $C$, such as $1$ here. It belongs to $A \\cup (B \\cap C)$, because it is in $A$, but not to $(A \\cup B) \\cap C$, which lies entirely inside $C$.` },
      { id: 'keeping-the-union-under-the-complement', name: `Keeping the union under the complement`, errorAt: 1,
        what: `The complement is moved inside the brackets, but the union between the sets is kept: $(A \\cup B)^c$ is rewritten as $A^c \\cup B^c$. De Morgan's law changes the union into an intersection.`,
        wrong: [`With $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$ and $B = \\{2, 3\\}$,`, `The complements are $A^c = \\{3, 4\\}$ and $B^c = \\{1, 4\\}$, and $A^c \\cup B^c = \\{1, 3, 4\\}$ is given as $(A \\cup B)^c$.`],
        right: [`With $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$ and $B = \\{2, 3\\}$,`, `$A \\cup B = \\{1, 2, 3\\}$, so $(A \\cup B)^c = \\{4\\}$. The intersection $A^c \\cap B^c = \\{4\\}$ matches it.`],
        why: `The complement is handled like a factor spread over a sum, as in $2(a + b) = 2a + 2b$, where the operation in the middle stays the same.`,
        check: `Shade both sides. $A^c \\cup B^c$ covers three of the four regions, everything except the lens, while $(A \\cup B)^c$ covers only the region outside both circles. The set $A^c \\cup B^c$ is in fact $(A \\cap B)^c$, the other De Morgan law.` },
    ],
  };

  // Procedure rollout 2026-11-14: Shading from the inside out (obj4).
  const shadingSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$A \\cup (B \\cap C)$',
      rows: [
        { step: 'Identify the innermost operation', example: '$B \\cap C$' },
        { step: 'Shade the region for each subexpression', example: 'the overlap of circles $B$ and $C$; all of circle $A$' },
        { step: 'Combine according to the outer operation', example: 'the union: both shaded areas together' },
      ],
    },
  };

  // Procedure rollout 2026-11-14: Checking an identity with two diagrams (obj5).
  const verifyIdentitySteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(A \\cup B)^c = A^c \\cap B^c$',
      rows: [
        { step: 'Shade the left side on one diagram', stepSub: 'Shade $A \\cup B$, then take the complement', example: 'everything outside both circles' },
        { step: 'Shade the right side on another diagram', stepSub: 'Outside $A$ and also outside $B$', example: 'the region outside both circles' },
        { step: 'Compare the shaded regions', example: 'the same region: the identity holds' },
      ],
    },
  };

  return {
  props: {
    pageTheorems,
    verifyIdentitySteps,
    shadingSteps,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj3Table,
    faqQuestions,
    schemas,
    seoData: {
      title: "Venn Diagrams: Visualizing Sets and Operations | Learn Math Class",
      description: "Learn to use Venn diagrams: visualize sets, shade regions for union, intersection, and complement, and verify set identities like De Morgan's laws.",
      keywords: keyWords.join(", "),
      url: "/set-theory/venn-diagrams",
      name: "Venn Diagrams"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function VennDiagramsPage({ pageTheorems,  verifyIdentitySteps, shadingSteps, pitfallData,demoUnits, seoData, sectionsContent, introContent, obj2Table, obj3Table, faqQuestions, schemas, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Listing elements in braces already describes any set completely.`,
        content: [
          `With $U = \\{1, 2, \\dots, 8\\}$, $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5, 6\\}$, every fact about these sets is there in the lists. Nothing is missing, so a picture has to earn its place.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Every question about how the sets relate means scanning both lists again.`,
        content: [
          `To find what is in both, in either, in one only, or in neither, each of the eight elements has to be looked up in both lists — and the same lookups are repeated for the next question.`,
          ciTable('wasteTable'),
          `It is like a guest list versus a seating chart: the list says who is coming, but only the chart shows at a glance who is sitting together.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A Venn diagram draws each set as a closed curve, usually a circle, inside a rectangle that stands for the universal set; where curves overlap, the region holds the elements the sets share.`,
        footer: `Here: two overlapping circles $A$ and $B$ inside the rectangle $U$, with $3$ and $4$ in the overlap.`,
      },
      {
        id: 'kind',
        lead: `A Venn diagram is a picture of membership: where an element sits says which sets it belongs to.`,
        content: [
          `A Venn diagram represents sets as closed curves — typically circles — drawn inside a rectangle that represents the universal set $U$. The interior of each curve contains the elements of that set.`,
          `When curves overlap, the overlapping region represents elements belonging to multiple sets simultaneously. Each distinct region of the diagram corresponds to a unique combination of set memberships.`,
          <div key={'unit-anatomy'} dangerouslySetInnerHTML={{ __html: demoUnits.anatomy }} />,
          `Everything a Venn diagram will ever say is said with these ingredients — curves, overlaps, and the rectangle that bounds them.`,
        ],
      },
      {
        id: 'free',
        lead: `Once each element is placed, every one of those questions is answered by looking.`,
        content: [
          `Put $3$ and $4$ in the overlap, $1$ and $2$ in the rest of $A$, $5$ and $6$ in the rest of $B$, and $7$ and $8$ outside both circles — eight placements, done once. "In both" is the shaded lens below; "in either", "in $A$ only" and "in neither" are other regions of the same picture.`,
          `The purpose of Venn diagrams is to visualize:`,
          `- Relationships between sets (subset, disjoint, overlapping)

- Results of [operations](!/set-theory/operations) like union, intersection, and complement

- The logical structure of set expressions`,
          `Every point in the diagram belongs to a specific region, and every region represents elements with a particular membership pattern — in some sets and not in others.`,
        ],
        visual: ciSvg('intersection'),
        caption: `$A \\cap B$ shaded: the region inside both circles. The same state is on the [two-set Venn diagram tool](!/set-theory/visual-tools/two-sets-basic-venn).`,
      },
      {
        id: 'caveat',
        lead: `All of it comes from one feature — one region for each pattern of membership — and that feature has a limit.`,
        content: `Two circles make four regions and three circles make eight, one for each in-or-out pattern. With four sets, circles can no longer be drawn to give all sixteen patterns, so other curves are needed and the picture loses its ease. And a bare diagram shows which regions exist, not how many elements are in them, unless the elements or counts are written in. The section on [three-set Venn diagrams](!/set-theory/venn-diagrams#3) shows the largest case circles handle.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers two-set and three-set diagrams, shading regions, and using diagrams to check set identities.`,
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
        ]
    },

    // obj2: prose + 2-set Venn operation-shading aggregation table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-venn-diagrams-two-set-venn-matrix'}
            id="venn-diagrams-two-set-venn-matrix"
            title="Two-Set Venn Diagrams"
            source="/set-theory/venn-diagrams"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          <div key={'unit-regions'} dangerouslySetInnerHTML={{ __html: demoUnits.regions }} />,
          `Four regions, four membership patterns — once you can name each one, reading any two-set shading becomes mechanical.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to fill a two-set Venn diagram](!/set-theory/methods/venn-two-sets) →@`,
        ]
    },

    // obj3: prose + 3-set Venn 8-region aggregation table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-venn-diagrams-three-set-venn-matrix'}
            id="venn-diagrams-three-set-venn-matrix"
            title="Three-Set Venn Diagrams"
            source="/set-theory/venn-diagrams"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          <div key={'unit-three-sets'} dangerouslySetInnerHTML={{ __html: demoUnits.threeSets }} />,
          `
Ellipses and other closed curves do give Venn diagrams for four, five and more sets. The three-circle picture has a property worth noticing: turned through a third of a full turn about its centre, it lands on itself, with each circle moving into the place of the next. A diagram with this kind of turning symmetry treats all of its sets alike, and finding such diagrams for larger numbers of sets became a research question of its own.`,
          `Eight regions for three sets, sixteen for four: the doubling is exactly why circles run out of room beyond three, and why the three-set diagram is the workhorse of the genre.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to fill a three-set Venn diagram](!/set-theory/methods/venn-three-sets) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve Venn diagram survey problems](!/set-theory/methods/survey-problems) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-procedure'}
            id="shading-steps"
            title="Shading from the inside out"
            source="/set-theory/venn-diagrams"
            before={"The three steps on the first example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={shadingSteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-shading'} dangerouslySetInnerHTML={{ __html: demoUnits.shading }} />,
          `Inside-out shading is an algorithm, not an art — master it on one compound expression and every other expression follows the same three steps.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-de-morgan-union'} id="de-morgan-union" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-distributes-over-union'} id="intersection-distributes-over-union" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'obj5-procedure'}
            id="verify-identity-steps"
            title="Checking an identity with two diagrams"
            source="/set-theory/venn-diagrams"
            before={"The three steps on the first example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={verifyIdentitySteps} variant="worked" />
          </DiagramFrame>,
          <div key={'unit-de-morgan'} dangerouslySetInnerHTML={{ __html: demoUnits.deMorgan }} />,
          `A matching pair of shaded diagrams is persuasive evidence, not a proof — but it is the fastest way to see why an identity deserves one.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to prove a set identity](!/set-theory/methods/prove-set-identities) →@`,
        ]
    },
    // {
    //     id:'6',
    //     title:sectionsContent.obj6.title,
    //     link:sectionsContent.obj6.link,
    //     content:[
    //       sectionsContent.obj6.content,
    //     ]
    // },
    // {
    //     id:'7',
    //     title:sectionsContent.obj7.title,
    //     link:sectionsContent.obj7.link,
    //     content:[
    //       sectionsContent.obj7.content,
    //     ]
    // },
    // {
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
    // {
    //     id:'9',
    //     title:sectionsContent.obj9.title,
    //     link:sectionsContent.obj9.link,
    //     content:[
    //       sectionsContent.obj9.content,
    //     ]
    // },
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
        id:'pitfalls',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-mistakes'}
            id="venn-diagram-pitfalls"
            title="Common pitfalls with Venn diagrams"
            source="/set-theory/venn-diagrams"
            after={sectionsContent.obj6.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Venn Diagrams</h1>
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