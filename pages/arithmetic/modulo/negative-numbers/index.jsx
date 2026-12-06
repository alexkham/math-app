// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../../pages/pages.css';
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//  const keyWords = [
//   "modulo negative numbers",
//   "negative modulo result",
//   "truncated division",
//   "floored division",
//   "negative remainder",
//   "mod negative dividend",
//   "modulo convention",
//   "python vs javascript modulo",
//   "convert negative remainder",
//   "floor division modulo",
//   "truncate toward zero",
//   "negative mod positive",
//   "modulo sign behavior",
//   "remainder negative number",
//   "modulo programming languages"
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

//     const sectionsContent={

//    obj0: {
//   title: `Key Terms`,
//   content: `
// - [Remainder](!/arithmetic/definitions#remainder) — the central issue here: its sign depends on the division convention
// - [Congruence](!/arithmetic/definitions#congruence) — both conventions produce values in the same congruence class
// - [Modulus](!/arithmetic/definitions#modulus) — the divisor whose sign convention is also discussed
// - [Residue Class](!/arithmetic/definitions#residue_class) — the two conventions select different representatives from the same class`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `The Problem`,
//   content: `What is $(-7) \\bmod 3$?

// For positive dividends the answer would be immediate. But $-7$ is not a positive number, and "the remainder when $-7$ is divided by $3$" depends on what "remainder" means when the dividend is negative.

// One answer is $-1$. Another is $2$. Both satisfy the division equation $a = n \\cdot q + r$ — they simply use different values of the quotient $q$, which forces different values of the remainder $r$.

// This is not a mathematical ambiguity in the sense that either answer is wrong. It is a definitional fork: two conventions exist, each internally consistent, each producing valid results. The trouble begins when the two are mixed — a formula derived under one convention, implemented in a language that uses the other.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj2: {
//   title: `Two Conventions`,
//   content: `Both conventions start from the same equation:

// $$a = n \\cdot q + r$$

// They agree that $a$ and $n$ are given and that $q$ and $r$ must be determined. They disagree on how to choose $q$ — and that single choice determines everything.

// Truncated division rounds the quotient toward zero. The remainder inherits the sign of the dividend, and can be negative.

// Floored division rounds the quotient toward $-\\infty$. The remainder is always non-negative, confined to $\\{0, 1, 2, \\ldots, n-1\\}$.

// For positive dividends, both conventions round the same direction and produce identical results. The split only appears when $a$ is negative — when "toward zero" and "toward $-\\infty$" point in different directions.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj3: {
//   title: `Truncated Division (Round Toward Zero)`,
//   content: `Under truncated division, the quotient is obtained by dividing and discarding the fractional part — rounding toward zero. The remainder takes whatever sign is needed to satisfy $a = n \\cdot q + r$.

// For $(-7) \\bmod 3$: divide $-7 \\div 3 = -2.33\\ldots$. Truncate toward zero to get $q = -2$. Compute the remainder: $r = -7 - (3 \\times -2) = -7 + 6 = -1$. The result is $-1$.

// For $(-23) \\bmod 5$: divide $-23 \\div 5 = -4.6$. Truncate to $q = -4$. Remainder: $r = -23 - (5 \\times -4) = -23 + 20 = -3$. The result is $-3$.

// The remainder under this convention shares the sign of the dividend. A negative dividend always produces a non-positive remainder ($r \\leq 0$). This behavior matches how hardware division works on most processors, which is why many compiled languages adopt it.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj4: {
//   title: `Floored Division (Round Toward $-\\infty$)`,
//   content: `Under floored division, the quotient is rounded down — toward negative infinity, not toward zero. This guarantees a non-negative remainder.

// For $(-7) \\bmod 3$: divide $-7 \\div 3 = -2.33\\ldots$. Floor to $q = -3$. Compute the remainder: $r = -7 - (3 \\times -3) = -7 + 9 = 2$. The result is $2$.

// For $(-23) \\bmod 5$: divide $-23 \\div 5 = -4.6$. Floor to $q = -5$. Remainder: $r = -23 - (5 \\times -5) = -23 + 25 = 2$. The result is $2$.

// The remainder under this convention always falls in $\\{0, 1, 2, \\ldots, n-1\\}$, regardless of the dividend's sign. This is the convention preferred in mathematical texts, because it keeps remainders in the same canonical set used to define congruence classes.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj5: {
//   title: `Which Convention Is Correct?`,
//   content: `Both are correct. They are different definitions, not different attempts at the same definition.

// Mathematics typically prefers floored division. Remainders stay in $\\{0, 1, \\ldots, n-1\\}$, congruence classes have a single canonical representative per class, and theoretical arguments are cleaner when remainders are non-negative.

// Computing typically prefers truncated division. It maps directly to hardware division instructions, requires no sign adjustment, and runs faster. When performance matters and negative inputs are rare or handled separately, the truncated convention is pragmatic.

// The choice has no effect on congruence. Under both conventions, $-7$ and $2$ are congruent modulo $3$: their difference is $9 = 3 \\times 3$, a multiple of the modulus. The conventions disagree on which representative to return, not on the underlying mathematical relationship.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// // obj6: {
// //   title: `Programming Languages`,
// //   content: `Different languages make different choices, and assuming consistency across them is a common source of bugs.

// // C, C++, Java, JavaScript, C#, and Go all use truncated division for their $\\%$ operator. In these languages, $(-7) \\% \\; 3$ returns $-1$.

// // Python and Ruby use floored division. In Python, $(-7) \\% \\; 3$ returns $2$.

// // Some languages provide both. Python's $\\%$ operator uses floored division, but $\\texttt{math.fmod()}$ uses truncated. JavaScript's $\\%$ uses truncated, with no built-in floored alternative.

// // The practical consequence: an algorithm tested in Python that relies on non-negative remainders will silently produce wrong results when ported to JavaScript or Java without adjustment. The logic is correct in both versions — the definitions are not.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
//     // obj7:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj8:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj9:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj10:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj11:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },


//     obj7: {
//   title: `Converting Between Conventions`,
//   content: `A truncated remainder that comes out negative can be converted to its floored equivalent by adding the modulus.

// If truncated division gives $(-7) \\bmod 3 = -1$, add $3$: $-1 + 3 = 2$. That is the floored result.

// If truncated division gives $(-23) \\bmod 5 = -3$, add $5$: $-3 + 5 = 2$. That is the floored result.

// The addition is only needed when the remainder is negative. For positive dividends, both conventions agree and no conversion is required.

// A universal formula handles both cases automatically:

// $$\\text{floored remainder} = ((a \\% \\; n) + n) \\% \\; n$$

// This works in any language regardless of which convention its $\\%$ operator uses. If the initial remainder is already non-negative, adding $n$ and reducing again leaves it unchanged. If it is negative, the addition shifts it into the correct range.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj8: {
//   title: `Congruence Perspective`,
//   content: `The two conventions produce different numbers, but those numbers represent the same congruence class. From the perspective of [congruence](!/arithmetic/modulo), there is no disagreement.

// The values $-1$ and $2$ are both valid answers to $(-7) \\bmod 3$ because $-1 \\equiv 2 \\pmod{3}$. Their difference is $3$, a multiple of the modulus.

// Every congruence class modulo $n$ contains infinitely many integers: $\\ldots, -7, -4, -1, 2, 5, 8, 11, \\ldots$ all belong to the same class modulo $3$. The truncated convention picks $-1$ as the representative; the floored convention picks $2$. Both are members of the same family.

// When working with congruences rather than computing specific remainders, the distinction between conventions dissolves entirely. The statement $-7 \\equiv 2 \\pmod{3}$ is true regardless of which convention is in play.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj9: {
//   title: `Negative Divisor`,
//   content: `The discussion so far has assumed a positive modulus $n > 0$. When the divisor is negative, behavior varies even more unpredictably across definitions and languages.

// Mathematical convention typically requires $n > 0$ and does not define modulo for negative divisors. The remainder is always taken with respect to a positive modulus.

// Programming languages that allow negative divisors produce results that vary by language, by convention, and sometimes by version. C and Java allow them but offer few guarantees about the sign of the result. Python handles them consistently under floored division but the behavior is unintuitive.

// The safest practice is to avoid negative divisors entirely. Use the absolute value of the modulus and handle any sign logic separately. This eliminates an entire category of edge cases and makes the code's intent explicit.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj10: {
//   title: `Common Pitfalls`,
//   content: `The most frequent mistake is assuming that $\\%$ behaves the same in every language. Code written in Python, where $(-7) \\% \\; 3 = 2$, will not produce the same result in Java, where $(-7) \\% \\; 3 = -1$. Porting algorithms without accounting for this discrepancy introduces subtle errors that pass positive-input tests but fail on negative inputs.

// Array indexing is a common casualty. Accessing an array at position $(-1) \\% \\; n$ is intended to wrap around to the last element — and it does in Python, where the result is $n - 1$. In C or JavaScript, the result is $-1$, which is an invalid index.

// Forgetting to test negative inputs is the root cause. Modular code that works perfectly for positive numbers may silently break for negative ones. Any function that computes remainders should be tested with negative dividends explicitly.

// Mixing conventions within a single computation — reducing one value under floored division and another under truncated — produces results that belong to no consistent system. Pick one convention and apply it uniformly.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj11: {
//   title: `Worked Examples`,
//   content: `Compute $(-10) \\bmod 4$ under both conventions. Truncated: $-10 \\div 4 = -2.5$, truncate to $-2$, remainder $-10 - (4 \\times -2) = -10 + 8 = -2$. Floored: floor to $-3$, remainder $-10 - (4 \\times -3) = -10 + 12 = 2$.

// Compute $(-1) \\bmod 7$ under both conventions. Truncated: $-1 \\div 7 = -0.14\\ldots$, truncate to $0$, remainder $-1 - (7 \\times 0) = -1$. Floored: floor to $-1$, remainder $-1 - (7 \\times -1) = -1 + 7 = 6$.

// Convert: if a language returns $(-15) \\% \\; 6 = -3$, the non-negative equivalent is $-3 + 6 = 3$.

// Determine what Python returns for $(-23) \\% \\; 5$. Python uses floored division, so: floor $-23 \\div 5 = -4.6$ to $-5$, remainder $-23 + 25 = 2$. Python returns $2$.

// Determine what JavaScript returns for the same expression. JavaScript uses truncated division: truncate $-4.6$ to $-4$, remainder $-23 + 20 = -3$. JavaScript returns $-3$.

// Ensure non-negative results in JavaScript: $((-23 \\% \\; 5) + 5) \\% \\; 5 = (-3 + 5) \\% \\; 5 = 2 \\% \\; 5 = 2$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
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
//   title: "When the Dividend Goes Below Zero",
//   content: `[Modulo](!/arithmetic/modulo) with positive numbers is unambiguous — divide, take what's left over. But the moment the dividend turns negative, the operation splits into two competing definitions that produce different answers to the same question. The mathematics is consistent either way; the confusion arises from the fact that different contexts — and different programming languages — choose different sides.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is (-7) mod 3?",
//     answer: "It depends on the convention. Under truncated division (C, Java, JavaScript), the answer is -1. Under floored division (Python, mathematics), the answer is 2. Both are valid — they represent the same congruence class but use different representative values."
//   },
//   obj2: {
//     question: "What is truncated division?",
//     answer: "Truncated division rounds the quotient toward zero. For (-7) ÷ 3 = -2.33, truncate to -2, giving remainder -7 - (3 × -2) = -1. The remainder inherits the sign of the dividend, so negative dividends produce non-positive remainders."
//   },
//   obj3: {
//     question: "What is floored division?",
//     answer: "Floored division rounds the quotient toward negative infinity. For (-7) ÷ 3 = -2.33, floor to -3, giving remainder -7 - (3 × -3) = 2. The remainder is always non-negative, staying in {0, 1, ..., n-1} regardless of the dividend's sign."
//   },
//   obj4: {
//     question: "Which modulo convention is correct?",
//     answer: "Both are correct — they are different definitions, not errors. Mathematics prefers floored division for cleaner theory. Computing often uses truncated division because it maps to hardware instructions. The choice doesn't affect congruence relationships."
//   },
//   obj5: {
//     question: "Why does Python give different modulo results than JavaScript?",
//     answer: "Python uses floored division: (-7) % 3 = 2. JavaScript uses truncated division: (-7) % 3 = -1. The algorithms produce different remainders for negative dividends. Code ported between languages must account for this difference."
//   },
//   obj6: {
//     question: "How do you convert a negative remainder to a positive one?",
//     answer: "Add the modulus. If truncated division gives (-7) mod 3 = -1, add 3 to get 2. The universal formula ((a % n) + n) % n works in any language — if the remainder is already non-negative, the formula leaves it unchanged."
//   },
//   obj7: {
//     question: "Are -1 and 2 the same modulo 3?",
//     answer: "Yes. Both -1 and 2 belong to the same congruence class modulo 3 because their difference (3) is divisible by 3. The conventions disagree on which representative to return, not on the underlying mathematical relationship."
//   },
//   obj8: {
//     question: "What happens with a negative divisor in modulo?",
//     answer: "Behavior varies unpredictably across languages. Mathematical convention typically requires the modulus to be positive. The safest practice is to use the absolute value of the modulus and handle sign logic separately."
//   },
//   obj9: {
//     question: "Why does array indexing fail with negative modulo?",
//     answer: "In Python, (-1) % n = n-1, correctly wrapping to the last element. In C or JavaScript, (-1) % n = -1, an invalid index. Code expecting wrap-around behavior must use ((index % n) + n) % n to guarantee non-negative results."
//   },
//   obj10: {
//     question: "How do you ensure non-negative remainders in JavaScript?",
//     answer: "Use the formula ((a % n) + n) % n. For (-23 % 5) in JavaScript: -3, then (-3 + 5) % 5 = 2. This works universally regardless of which convention the language uses, converting any negative remainder to its positive equivalent."
//   },
//   obj11: {
//     question: "What is (-1) mod 7 under each convention?",
//     answer: "Truncated: -1 ÷ 7 = -0.14, truncate to 0, remainder = -1 - (7 × 0) = -1. Floored: floor to -1, remainder = -1 - (7 × -1) = -1 + 7 = 6. The truncated result is -1; the floored result is 6."
//   },
//   obj12: {
//     question: "What is the most common mistake with negative modulo?",
//     answer: "Assuming the % operator behaves identically in every language. Code written in Python (floored) will produce different results in Java or JavaScript (truncated) for negative inputs. Always test with negative dividends explicitly."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Modulo of Negative Numbers",
//     "description": "Understand modulo with negative dividends: truncated vs floored division, why Python and JavaScript differ, converting negative remainders, and avoiding common pitfalls.",
//     "url": "https://www.learnmathclass.com/arithmetic/modulo/negative-numbers",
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
//       "name": "Negative Number Modulo"
//     },
//     "teaches": [
//       "Truncated division: round toward zero",
//       "Floored division: round toward negative infinity",
//       "Why different languages produce different results",
//       "Converting negative remainders to positive",
//       "Congruence perspective on conventions",
//       "Handling negative divisors safely",
//       "Common pitfalls with negative modulo"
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
//         "name": "Arithmetic",
//         "item": "https://www.learnmathclass.com/arithmetic"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Modulo",
//         "item": "https://www.learnmathclass.com/arithmetic/modulo"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Negative Numbers",
//         "item": "https://www.learnmathclass.com/arithmetic/modulo/negative-numbers"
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




// return {
//   props:{
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Modulo of Negative Numbers: Truncated vs Floored Division | Learn Math Class",
//       description: "Understand modulo with negative dividends: truncated vs floored division, why Python and JavaScript differ, converting negative remainders, and avoiding common pitfalls.",
//       keywords: keyWords.join(", "),
//       url: "/arithmetic/modulo/negative-numbers",
//       name: "Modulo of Negative Numbers"
//     },
//   }
// }
//    }


// export default function NegativeNumbersPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {
    
//   const genericSections=[
//      {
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
//     // {
//     //     id:'6',
//     //     title:sectionsContent.obj6.title,
//     //     link:sectionsContent.obj6.link,
//     //     content:[
//     //       sectionsContent.obj6.content,
//     //     ]
//     // },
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
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo of Negative Numbers</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//      showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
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
//                  id="0"
//                  title={sectionsContent.obj0.title}
//                  content={sectionsContent.obj0.content}
//                  after={sectionsContent.obj0.after}
//                  variant="light"
//                />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-25 | 3 tables (obj4 comparison, obj11 aggregation, obj12 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css';
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import modPieWheelDiagrams from '@/app/components/arithmetic/visualizers/modPieWheelDiagrams'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Floored Division (Round Toward -\infty)"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Truncated division","type":"text"},{"id":"c2","name":"Floored division","type":"text"}],"items":[{"id":"r1","name":"Quotient rounded toward…","values":{"c1":"zero (discard fractional part)","c2":"negative infinity (floor function ⌊·⌋)"}},{"id":"r2","name":"Sign of remainder for a < 0","values":{"c1":"shares the sign of a (r ≤ 0)","c2":"always non-negative (r ≥ 0)"}},{"id":"r3","name":"Remainder range","values":{"c1":"depends on sign of a: r ∈ (−n, n)","c2":"always r ∈ {0, 1, …, n − 1}"}},{"id":"r4","name":"Worked example: (−7) ÷ 3","values":{"c1":"q = −2, r = −1","c2":"q = −3, r = 2"}},{"id":"r5","name":"Typical context","values":{"c1":"computing — matches hardware DIV instructions, faster, no sign adjustment needed","c2":"mathematics — canonical representative of every congruence class"}}]};
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Decision Guide for Negative Modulo"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Situation","features":[{"id":"c1","name":"What to do","type":"text"},{"id":"c2","name":"Example or note","type":"text"}],"items":[{"id":"r1","name":"Need the canonical mathematical remainder (in {0, …, n − 1})","values":{"c1":"apply ((a % n) + n) % n — works in any language regardless of the native convention","c2":"JavaScript: (−7) % 3 = −1 → ((−1) + 3) % 3 = 2"}},{"id":"r2","name":"Working with congruence relations only","values":{"c1":"either convention is fine — the two results differ by a multiple of n and represent the same class","c2":"−7 ≡ −1 ≡ 2 (mod 3)"}},{"id":"r3","name":"Code may run in multiple languages","values":{"c1":"apply ((a % n) + n) % n uniformly — the universal idiom is convention-agnostic","c2":"avoids Python-vs-JavaScript divergence on negative inputs"}},{"id":"r4","name":"Indexing into an array with wrap-around","values":{"c1":"force non-negative with ((i % n) + n) % n — never trust raw % for this","c2":"(−1) % n returns n − 1 in Python (OK) but −1 in JavaScript (invalid index)"}},{"id":"r5","name":"Negative divisor (n < 0)","values":{"c1":"avoid — replace n with |n| and handle any sign logic explicitly","c2":"behavior is unpredictable across languages and conventions"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Worked Examples"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Expression","features":[{"id":"c1","name":"Truncated result","type":"text"},{"id":"c2","name":"Floored result","type":"text"}],"items":[{"id":"r1","name":"(−7) mod 3","values":{"c1":"−1","c2":"2"}},{"id":"r2","name":"(−10) mod 4","values":{"c1":"−2","c2":"2"}},{"id":"r3","name":"(−1) mod 7","values":{"c1":"−1","c2":"6"}},{"id":"r4","name":"(−15) mod 6","values":{"c1":"−3","c2":"3"}},{"id":"r5","name":"(−23) mod 5","values":{"c1":"−3","c2":"2"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the modulo of a negative number", href: "/arithmetic/methods/modulo-negative-numbers", desc: "Round the quotient down, not toward zero, so the remainder lands in $0, \\ldots, n - 1$: $(-38) \\bmod 7 = 4$ because $-38 = 7 \\cdot (-6) + 4$.", level: "composite", here: "#12" },
    ] },
    { title: "More arithmetic methods", items: [
      { skill: "Do modular arithmetic", href: "/arithmetic/methods/modular-arithmetic", desc: "Find the remainder of a sum, product or power: reduce each number mod $n$ first, operate on the remainders, reduce again; use cycles for powers.", level: "composite" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/modulo/negative-numbers')

 const keyWords = [
  "modulo negative numbers",
  "negative modulo result",
  "truncated division",
  "floored division",
  "negative remainder",
  "mod negative dividend",
  "modulo convention",
  "python vs javascript modulo",
  "convert negative remainder",
  "floor division modulo",
  "truncate toward zero",
  "negative mod positive",
  "modulo sign behavior",
  "remainder negative number",
  "modulo programming languages"
]

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj4 — comparison: truncated vs floored division side-by-side
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Truncated division</th>
      <th style="${tableHeaders.comparison}">Floored division</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient rounded toward…</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zero &nbsp;(discard fractional part)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negative infinity &nbsp;(floor function ⌊·⌋)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sign of remainder for a &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shares the sign of a &nbsp;(r ≤ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always non-negative &nbsp;(r ≥ 0)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Remainder range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">depends on sign of a: r ∈ (−n, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always r ∈ {0, 1, …, n − 1}</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Worked example: (−7) ÷ 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">q = −2, &nbsp;r = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">q = −3, &nbsp;r = 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical context</td>
      <td style="padding: 12px 15px; color: #34495e;">computing — matches hardware DIV instructions, faster, no sign adjustment needed</td>
      <td style="padding: 12px 15px; color: #34495e;">mathematics — canonical representative of every congruence class</td>
    </tr>
  </tbody>
</table>
`

// obj11 — aggregation: worked-examples results matrix
const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Expression</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Truncated result</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Floored result</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(−7) mod 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(−10) mod 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(−1) mod 7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(−15) mod 6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(−23) mod 5</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">2</td>
    </tr>
  </tbody>
</table>
`

// obj12 — summary capstone: practical decision matrix
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Situation</th>
      <th style="${tableHeaders.summary}">What to do</th>
      <th style="${tableHeaders.summary}">Example or note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Need the canonical mathematical remainder (in {0, …, n − 1})</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply ((a % n) + n) % n &nbsp;— works in any language regardless of the native convention</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">JavaScript: (−7) % 3 = −1 &nbsp;→ &nbsp;((−1) + 3) % 3 = 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Working with congruence relations only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">either convention is fine — the two results differ by a multiple of n and represent the same class</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−7 ≡ −1 ≡ 2 (mod 3)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Code may run in multiple languages</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply ((a % n) + n) % n uniformly — the universal idiom is convention-agnostic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">avoids Python-vs-JavaScript divergence on negative inputs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Indexing into an array with wrap-around</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">force non-negative with ((i % n) + n) % n &nbsp;— never trust raw % for this</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−1) % n returns n − 1 in Python (OK) but −1 in JavaScript (invalid index)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Negative divisor (n &lt; 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">avoid — replace n with |n| and handle any sign logic explicitly</td>
      <td style="padding: 12px 15px; color: #34495e;">behavior is unpredictable across languages and conventions</td>
    </tr>
  </tbody>
</table>
`

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Remainder](!/arithmetic/definitions#remainder) — the central issue here: its sign depends on the division convention
- [Congruence](!/arithmetic/definitions#congruence) — both conventions produce values in the same congruence class
- [Modulus](!/arithmetic/definitions#modulus) — the divisor whose sign convention is also discussed
- [Residue Class](!/arithmetic/definitions#residue_class) — the two conventions select different representatives from the same class`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},

    obj1: {
  title: `The Problem`,
  content: `What is $(-7) \\bmod 3$?

For positive dividends the answer would be immediate. But $-7$ is not a positive number, and "the remainder when $-7$ is divided by $3$" depends on what "remainder" means when the dividend is negative.

One answer is $-1$. Another is $2$. Both satisfy the division equation $a = n \\cdot q + r$ — they simply use different values of the quotient $q$, which forces different values of the remainder $r$.

@academic[pitfall,aside:true,width:35%:Ignoring the minus sign
Dropping the sign gives $(-7) \\bmod 3 = 7 \\bmod 3 = 1$, but $1$ fails the division equation: $-7 - 1 = -8$ is not a multiple of $3$. The answer is $-1$ or $2$.
[Read more](!#pitfall-ignoring-the-minus-sign)]@

This is not a mathematical ambiguity in the sense that either answer is wrong. It is a definitional fork: two conventions exist, each internally consistent, each producing valid results. The trouble begins when the two are mixed — a formula derived under one convention, implemented in a language that uses the other.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Two Conventions`,
  content: `Both conventions start from the same equation:

@academic[formula_callout:Two Conventions
$$a = n \\cdot q + r$$]@

They agree that $a$ and $n$ are given and that $q$ and $r$ must be determined. They disagree on how to choose $q$ — and that single choice determines everything.

Truncated division rounds the quotient toward zero. The remainder inherits the sign of the dividend, and can be negative.

Floored division rounds the quotient toward $-\\infty$. The remainder is always non-negative, confined to $\\{0, 1, 2, \\ldots, n-1\\}$.

For positive dividends, both conventions round the same direction and produce identical results. The split only appears when $a$ is negative — when "toward zero" and "toward $-\\infty$" point in different directions.`,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Truncated Division (Round Toward Zero)`,
  content: `
Under truncated division, the quotient is obtained by dividing and discarding the fractional part — rounding toward zero. The remainder takes whatever sign is needed to satisfy $a = n \\cdot q + r$.

@academic[example:Example
For $(-7) \\bmod 3$: divide $-7 \\div 3 = -2.33\\ldots$. Truncate toward zero to get $q = -2$. Compute the remainder: $r = -7 - (3 \\times -2) = -7 + 6 = -1$. The result is $-1$.]@

@academic[example:Example
For $(-23) \\bmod 5$: divide $-23 \\div 5 = -4.6$. Truncate to $q = -4$. Remainder: $r = -23 - (5 \\times -4) = -23 + 20 = -3$. The result is $-3$.]@

The remainder under this convention shares the sign of the dividend. A negative dividend always produces a non-positive remainder ($r \\leq 0$). This behavior matches how hardware division works on most processors, which is why many compiled languages adopt it.`,
  before: ``,
  after: ``,
  link: '',
},


obj4: {
  title: `Floored Division (Round Toward $-\\infty$)`,
  content: `Under floored division, the quotient is rounded down — toward negative infinity, not toward zero. This guarantees a non-negative remainder. Rounding down is the floor function, explained on the [integer and fractional part](!/arithmetic/integer-part) page.

@academic[example:Example
For $(-7) \\bmod 3$: divide $-7 \\div 3 = -2.33\\ldots$. Floor to $q = -3$. Compute the remainder: $r = -7 - (3 \\times -3) = -7 + 9 = 2$. The result is $2$.]@

@academic[example:Example
For $(-23) \\bmod 5$: divide $-23 \\div 5 = -4.6$. Floor to $q = -5$. Remainder: $r = -23 - (5 \\times -5) = -23 + 25 = 2$. The result is $2$.]@

@academic[pitfall,aside:true,width:35%:Flooring toward zero
Taking the floor of $-3.4$ as $-3$ in $(-17) \\bmod 5$ gives $r = -17 + 15 = -2$, a negative remainder. The floor is $-4$, the next integer down: $r = -17 + 20 = 3$.
[Read more](!#pitfall-flooring-toward-zero)]@

The remainder under this convention always falls in $\\{0, 1, 2, \\ldots, n-1\\}$, regardless of the dividend's sign. This is the convention preferred in mathematical texts, because it keeps remainders in the same canonical set used to define congruence classes.`,
  before: ``,
  after: ``,
  link: '',
},


obj5: {
  title: `Which Convention Is Correct?`,
  content: `Both are correct. They are different definitions, not different attempts at the same definition.


Mathematics typically prefers floored division. Remainders stay in $\\{0, 1, \\ldots, n-1\\}$, congruence classes have a single canonical representative per class, and theoretical arguments are cleaner when remainders are non-negative.

Computing typically prefers truncated division. It maps directly to hardware division instructions, requires no sign adjustment, and runs faster. When performance matters and negative inputs are rare or handled separately, the truncated convention is pragmatic.

The choice has no effect on congruence. Under both conventions, $-7$ and $2$ are congruent modulo $3$: their difference is $9 = 3 \\times 3$, a multiple of the modulus. The conventions disagree on which representative to return, not on the underlying mathematical relationship.`,
  before: ``,
  after: ``,
  link: '',
},

    obj7: {
  title: `Converting Between Conventions`,
  content: `A truncated remainder that comes out negative can be converted to its floored equivalent by adding the modulus.

If truncated division gives $(-7) \\bmod 3 = -1$, add $3$: $-1 + 3 = 2$. That is the floored result.

If truncated division gives $(-23) \\bmod 5 = -3$, add $5$: $-3 + 5 = 2$. That is the floored result.

The addition is only needed when the remainder is negative. For positive dividends, both conventions agree and no conversion is required.

A universal formula handles both cases automatically:

@academic[formula_callout:Converting Between Conventions
$$\\text{floored remainder} = ((a \\% \\; n) + n) \\% \\; n$$]@

@academic[pitfall,aside:true,width:35%:Dropping the final reduction
Writing $(a \\% \\; n) + n$ without the outer $\\% \\; n$ breaks non-negative remainders: for $a = 7$, $n = 3$ it gives $1 + 3 = 4$, outside $\\{0, 1, 2\\}$. The full formula gives $4 \\% \\; 3 = 1$.
[Read more](!#pitfall-dropping-the-final-reduction)]@

This works in any language regardless of which convention its $\\%$ operator uses. If the initial remainder is already non-negative, adding $n$ and reducing again leaves it unchanged. If it is negative, the addition shifts it into the correct range.`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Congruence Perspective`,
  content: `When the dividend is negative and the division is not exact, the two conventions produce different numbers, but those numbers represent the same congruence class. From the perspective of [congruence](!/arithmetic/modulo), there is no disagreement.

The values $-1$ and $2$ are both valid answers to $(-7) \\bmod 3$ because $-1 \\equiv 2 \\pmod{3}$. Their difference is $3$, a multiple of the modulus.

Every congruence class modulo $n$ contains infinitely many integers: $\\ldots, -7, -4, -1, 2, 5, 8, 11, \\ldots$ all belong to the same class modulo $3$. The truncated convention picks $-1$ as the representative; the floored convention picks $2$. Both are members of the same family.

When working with congruences rather than computing specific remainders, the distinction between conventions dissolves entirely. The statement $-7 \\equiv 2 \\pmod{3}$ is true regardless of which convention is in play.`,
  before: ``,
  after: ``,
  link: '',
},


obj9: {
  title: `Negative Divisor`,
  content: `The discussion so far has assumed a positive modulus $n > 0$. When the divisor is negative, behavior varies even more unpredictably across definitions and languages.

Mathematical convention typically requires $n > 0$ and does not define modulo for negative divisors. The remainder is always taken with respect to a positive modulus.

Programming languages that allow negative divisors produce results that vary by language, by convention, and sometimes by version. C (since C99) and Java allow them and define the result by truncating the quotient, so the remainder takes the sign of the dividend. Python handles them consistently under floored division but the behavior is unintuitive.

The safest practice is to avoid negative divisors entirely. Use the absolute value of the modulus and handle any sign logic separately. This eliminates an entire category of edge cases and makes the code's intent explicit.`,
  before: ``,
  after: ``,
  link: '',
},


obj10: {
  title: `Common Pitfalls`,
  content: `The most frequent mistake is assuming that $\\%$ behaves the same in every language. Code written in Python, where $(-7) \\% \\; 3 = 2$, will not produce the same result in Java, where $(-7) \\% \\; 3 = -1$. Porting algorithms without accounting for this discrepancy introduces subtle errors that pass positive-input tests but fail on negative inputs.

Array indexing is a common casualty. Accessing an array at position $(-1) \\% \\; n$ is intended to wrap around to the last element — and it does in Python, where the result is $n - 1$. In C or JavaScript, the result is $-1$, which is an invalid index.

Forgetting to test negative inputs is the root cause. Modular code that works perfectly for positive numbers may silently break for negative ones. Any function that computes remainders should be tested with negative dividends explicitly.

Mixing conventions within a single computation — reducing one value under floored division and another under truncated — produces results that belong to no consistent system. Pick one convention and apply it uniformly.`,
  before: ``,
  after: `Each slip forgets that the division equation must hold for the negative number itself. The minus sign changes the quotient, a floored quotient rounds $-3.4$ down to $-4$, and the adjustment $(a \\% \\; n) + n$ needs one more $\\% \\; n$ to land in range. Subtracting the answer from the dividend and checking for a multiple of $n$, or checking that the result lies in $\\{0, 1, \\ldots, n-1\\}$, catches each slip.`,
  link: '',
},


obj11: {
  title: `Worked Examples`,
  content: `Compute $(-10) \\bmod 4$ under both conventions. Truncated: $-10 \\div 4 = -2.5$, truncate to $-2$, remainder $-10 - (4 \\times -2) = -10 + 8 = -2$. Floored: floor to $-3$, remainder $-10 - (4 \\times -3) = -10 + 12 = 2$.

Compute $(-1) \\bmod 7$ under both conventions. Truncated: $-1 \\div 7 = -0.14\\ldots$, truncate to $0$, remainder $-1 - (7 \\times 0) = -1$. Floored: floor to $-1$, remainder $-1 - (7 \\times -1) = -1 + 7 = 6$.

Convert: if a language returns $(-15) \\% \\; 6 = -3$, the non-negative equivalent is $-3 + 6 = 3$.

Determine what Python returns for $(-23) \\% \\; 5$. Python uses floored division, so: floor $-23 \\div 5 = -4.6$ to $-5$, remainder $-23 + 25 = 2$. Python returns $2$.

Determine what JavaScript returns for the same expression. JavaScript uses truncated division: truncate $-4.6$ to $-4$, remainder $-23 + 20 = -3$. JavaScript returns $-3$.

Ensure non-negative results in JavaScript: $((-23 \\% \\; 5) + 5) \\% \\; 5 = (-3 + 5) \\% \\; 5 = 2 \\% \\; 5 = 2$.

To try these cases with your own numbers, use the [modulo calculator](!/calculators/modulo-calculator).`,
  before: ``,
  after: ``,
  link: '',
},
    obj12:{
      title:`Summary: A Decision Guide for Negative Modulo`,
      content:`The two conventions, the conversion formula, the congruence perspective, the pitfalls — these reduce to a small set of practical decisions a reader actually faces when writing or reading code with negative inputs. The table below collects those situations and the matching action, with a concrete example or note for each.`,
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
  
    }
  
  }


  const introContent = {
  id: "intro",
  title: "When the Dividend Goes Below Zero",
  content: `[Modulo](!/arithmetic/modulo) with positive numbers is unambiguous — divide, take what's left over. But the moment the dividend turns negative, the operation splits into two competing definitions that produce different answers to the same question. The mathematics is consistent either way; the confusion arises from the fact that different contexts — and different programming languages — choose different sides.`
}

// FAQ pass: cut truncated/floored/which-is-correct/negative-divisor (case A —
// their h2s answer them near-verbatim), "(-1) mod 7" (duplicates the (-7) mod 3
// question's shape), "-1 and 2 same class" (no demand), and the JS-non-negative
// and most-common-mistake questions (duplicates of kept answers). Kept the four
// distinct programmer queries, two of them extended.
// FAQ pass 2026-10-31: kept the four questions. Added why Python floors
// (fact box under Which Convention Is Correct?), why old C compilers
// disagreed (fact box under Truncated Division) and dropping the minus sign
// (pitfall under The Problem).
const faqQuestions = {
  obj1: {
    question: "What is (-7) mod 3?",
    answer: "It depends on the convention. Truncated division (C, Java, JavaScript) rounds the quotient toward zero: -7 = 3 × (-2) - 1, so the answer is -1. Floored division (Python, and standard mathematics) rounds toward negative infinity: -7 = 3 × (-3) + 2, so the answer is 2. Both are valid — they name the same congruence class by different representatives.",
    sectionId: "1"
  },
  obj2: {
    question: "Why does Python give different modulo results than JavaScript?",
    answer: "Python uses floored division, so (-7) % 3 = 2; JavaScript uses truncated division, so (-7) % 3 = -1. The two conventions agree for positive operands and split only for negative ones. C and Java side with JavaScript; standard mathematical usage sides with Python. Code ported between languages must be tested with negative dividends explicitly.",
    sectionId: "2"
  },
  obj3: {
    question: "How do you convert a negative remainder to a positive one?",
    answer: "Add the modulus. If truncated division gives (-7) mod 3 = -1, add 3 to get 2. The universal formula ((a % n) + n) % n works in any language: the inner operation produces a remainder somewhere in (-n, n), adding n lifts it above zero, and the final reduction brings values that were already non-negative back into range unchanged.",
    sectionId: "7"
  },
  obj4: {
    question: "Why does array indexing fail with negative modulo?",
    answer: "Wrapping backward through a circular buffer relies on the remainder staying non-negative. In Python, (-1) % n = n-1, which correctly lands on the last element. In C, Java, or JavaScript, (-1) % n = -1 — an invalid index that throws or reads out of bounds. Code that steps backward must use ((index % n) + n) % n to guarantee a valid position.",
    sectionId: "10"
  },
  obj5: {
    question: "Why did Python choose floored modulo?",
    answer: "Because of clocks. Python's creator wanted $t \\bmod 86{,}400$ to give the time of day for a moment $t$ seconds after the start of 1970, including moments before it. At $t = -1$, floored division gives $86{,}399$, which is 23:59:59 on the last day of 1969, while truncation gives $-1$, which is no time of day at all. A floored remainder always lands in $\\{0, 1, \\ldots, n - 1\\}$, a valid position in the cycle.",
    sectionId: "5"
  },
  obj6: {
    question: "Why did old C compilers disagree about (-7) % 3?",
    answer: "Because the C standard left the choice open until 1999. Before C99, when an operand was negative, each compiler could decide whether integer division rounded toward zero or down, so $(-7) \\% \\; 3$ could legally print $-1$ on one machine and $2$ on another. C99 settled on truncation, the rule Fortran already followed, so modern C always gives $-1$.",
    sectionId: "3"
  },
  obj7: {
    question: "Can you drop the minus sign and take 7 mod 3 instead?",
    answer: "No. Dropping the sign gives $7 \\bmod 3 = 1$, but $-7 - 1 = -8$ is not a multiple of $3$, so $1$ fails the division equation under both conventions. The answers are $-1$ (truncated) and $2$ (floored). The sign can only be carried in front under truncation, which rounds both $\\frac{7}{3}$ and $-\\frac{7}{3}$ toward zero: there $(-7) \\% \\; 3 = -(7 \\% \\; 3) = -1$, not $+1$.",
    sectionId: "1"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Modulo of Negative Numbers",
    "description": "Understand modulo with negative dividends: truncated vs floored division, why Python and JavaScript differ, converting negative remainders, and avoiding common pitfalls.",
    "url": "https://www.learnmathclass.com/arithmetic/modulo/negative-numbers",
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
      "name": "Negative Number Modulo"
    },
    "teaches": [
      "Truncated division: round toward zero",
      "Floored division: round toward negative infinity",
      "Why different languages produce different results",
      "Converting negative remainders to positive",
      "Congruence perspective on conventions",
      "Handling negative divisors safely",
      "Common pitfalls with negative modulo",
      "Decision guide for negative-input modulo"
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
        "name": "Arithmetic",
        "item": "https://www.learnmathclass.com/arithmetic"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Modulo",
        "item": "https://www.learnmathclass.com/arithmetic/modulo"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Negative Numbers",
        "item": "https://www.learnmathclass.com/arithmetic/modulo/negative-numbers"
      }
    ]
  }
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mdDot = (x, y, c, k) => ({ fn: () => y, from: x, to: x, ends: [k || 'closed', k || 'closed'], color: c });
  const mdPow = Array.from({ length: 9 }, (_, i) => mdDot(i + 1, [2, 4, 1][i % 3], i % 3 === 0 ? 'r' : 'f'));
  const fpNegConventions = { kind: 'pieces', svgTitle: 'Number line with multiples of 3: for -7, truncation stops at -6 and leaves -1; flooring goes down to -9 and leaves 2', xRange: [-12.5, 1.5], yRange: [-1.6, 1.6], xStep: 3, yStep: 5, xLetter: ' ', yLetter: ' ',
    pieces: [].concat([-12, -9, -6, -3, 0].map((m) => mdDot(m, 0, 'g', 'open')), [mdDot(-7, 0, 'r')],
      [{ fn: () => 0.7, from: -7, to: -6, ends: ['closed', 'closed'], color: 'f', label: { text: 'truncated: q = −2, r = −1', x: -6.5, y: 0.7, pos: 'n' } },
       { fn: () => -0.7, from: -9, to: -7, ends: ['closed', 'closed'], color: 'r', label: { text: 'floored: q = −3, r = 2', x: -8, y: -0.7, pos: 's' } }]),
    notes: [{ x: -12.3, y: 1.45, text: '(−7) mod 3, circles: multiples of 3', pos: 'e' }, { x: -7, y: 0, text: '−7', pos: 'sw', color: 'r' }],
    caption: 'Toward zero gives −1; toward −∞ gives 2' };
  const demoUnits = {
    class: demoUnitFrame({
      svg: modPieWheelDiagrams.classDetail,
      caption: 'One class, many representatives',
      text: 'Every number in a slot is congruent to every other: &#8722;1 and 2 occupy the same slot mod 3 just as 3, 9 and 15 share a slot mod 6 here, so the two conventions&#8217; answers, &#8722;1 and 2, are two names for one class. The wheel does not care which representative you write. Step backwards through negative numbers on the',
      href: '/arithmetic/visual-tools/modular-wheel',
      linkText: 'modular arithmetic wheel',
    }),
    negConventions: demoUnitFrame({
      svg: renderFunctionPlotV4(fpNegConventions),
      caption: 'Two ways to divide −7 by 3',
      text: 'The circles mark the multiples of 3 and the amber dot is &#8722;7. Truncated division rounds &#8722;7 &#247; 3 = &#8722;2.33 toward zero, to q = &#8722;2, and uses the multiple &#8722;6 to the right of &#8722;7: the remainder is &#8722;7 &#8722; (&#8722;6) = &#8722;1. Floored division rounds down, to q = &#8722;3, and uses the multiple &#8722;9 to the left: the remainder is &#8722;7 &#8722; (&#8722;9) = 2. Both satisfy &#8722;7 = 3q + r.',
    }),
  };

  // MistakeFix batch 8, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'ignoring-the-minus-sign', name: `Ignoring the minus sign`, errorAt: 0,
        what: `The minus sign of the dividend is set aside, the remainder of the positive number is computed, and that remainder is given as the answer for the negative one.`,
        wrong: [`$7 = 3 \\cdot 2 + 1$, so $(-7) \\bmod 3 = 1$.`],
        right: [`The division equation must hold for $-7$ itself. Truncated: $-7 = 3 \\cdot (-2) + (-1)$, so the remainder is $-1$. Floored: $-7 = 3 \\cdot (-3) + 2$, so the remainder is $2$. Neither convention gives $1$.`],
        why: `In multiplication and division the size of a number and its sign can be handled separately, and that habit is carried over to remainders, where it does not work.`,
        check: `Subtract the answer from the dividend; the difference must be a multiple of $n$. $-7 - 1 = -8$ is not a multiple of $3$, while $-7 - (-1) = -6$ and $-7 - 2 = -9$ are.` },
      { id: 'flooring-toward-zero', name: `Flooring toward zero`, errorAt: 0,
        what: `Under floored division, the quotient of a negative division is rounded to the neighbouring integer toward zero, as truncation does, instead of down.`,
        wrong: [`$-17 \\div 5 = -3.4$, floored to $-3$, so $r = -17 - (5 \\times -3) = -17 + 15 = -2$.`],
        right: [`The floor of $-3.4$ is $-4$, the greatest integer less than or equal to $-3.4$. Then $r = -17 - (5 \\times -4) = -17 + 20 = 3$, and indeed $-17 = 5 \\cdot (-4) + 3$.`],
        why: `For positive numbers, flooring and dropping the decimal part give the same integer, so the floor is remembered as "drop the decimals". For a negative number, dropping the decimals moves up, toward zero.`,
        check: `A floored remainder must lie in $\\{0, 1, \\ldots, n-1\\}$. A negative result such as $-2$ means the quotient was rounded the wrong way.` },
      { id: 'dropping-the-final-reduction', name: `Dropping the final reduction`, errorAt: 0,
        what: `The conversion formula is shortened to $(a \\% \\; n) + n$. The added $n$ lifts a negative remainder into range, but it also lifts a remainder that was already non-negative out of range.`,
        wrong: [`For $n = 3$, $(7 \\% \\; 3) + 3 = 1 + 3 = 4$, and $((-9) \\% \\; 3) + 3 = 0 + 3 = 3$.`],
        right: [`$((7 \\% \\; 3) + 3) \\% \\; 3 = 4 \\% \\; 3 = 1$, and $(((-9) \\% \\; 3) + 3) \\% \\; 3 = 3 \\% \\; 3 = 0$.`],
        why: `The formula is written to repair negative remainders and is tried only on inputs such as $-7$, where $(-1) + 3 = 2$ is already correct.`,
        check: `Test a positive dividend and an exact multiple as well. Every result must lie in $\\{0, 1, \\ldots, n-1\\}$; for $n = 3$, neither $4$ nor $3$ does.` },
    ],
  };

  // SpecialCases 2026-11-09: "When the conversion changes the remainder" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'Formula', text: '$\\text{floored remainder} = ((a \\% \\; n) + n) \\% \\; n$' },
    cases: [
      { when: 'Negative remainder', tag: 'add n', tone: 'warn', rule: 'add the modulus to get the floored result', examples: '$-1 + 3 = 2$ for $(-7) \\bmod 3$, $-3 + 5 = 2$ for $(-23) \\bmod 5$',
        why: 'The addition shifts it into the correct range.',
        more: 'A truncated remainder that comes out negative is converted to its floored equivalent by adding the modulus.' },
      { when: 'Non-negative remainder', tag: 'unchanged', rule: 'no conversion is required', examples: 'for positive dividends, both conventions agree',
        why: 'Adding $n$ and reducing again leaves it unchanged.',
        more: 'The addition is only needed when the remainder is negative, so the formula works in any language regardless of which convention its $\\%$ operator uses.' },
    ],
  };

  const truncatedSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(-7) \\bmod 3$',
      rows: [
        { step: 'Divide', example: '$-7 \\div 3 = -2.33\\ldots$' },
        { step: 'Discard the fractional part to get the quotient', stepSub: 'Rounding toward zero', example: '$q = -2$' },
        { step: 'Compute the remainder $r = a - n \\cdot q$', example: '$r = -7 - (3 \\times -2) = -7 + 6 = -1$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    truncatedSteps,
    specialCasesData,
    pitfallData,
    demoUnits,
    sectionsContent,
    introContent,
    obj4Table,
    obj11Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Modulo of Negative Numbers: Truncated vs Floored Division | Learn Math Class",
      description: "Understand modulo with negative dividends: truncated vs floored division, why Python and JavaScript differ, converting negative remainders, and avoiding common pitfalls.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/modulo/negative-numbers",
      name: "Modulo of Negative Numbers"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function NegativeNumbersPage({ pageTheorems, truncatedSteps, specialCasesData, pitfallData,seoData, sectionsContent, introContent, obj4Table, obj11Table, summaryTable, faqQuestions, schemas, demoUnits}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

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
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
                  <div key={'unit-negConventions'} dangerouslySetInnerHTML={{ __html: demoUnits.negConventions }} />,
          `When the division is not exact, the two remainders differ by exactly n: here 2 − (−1) = 3.`,
          `@academic[punchline:Every convention solves the same equation $a = n \\cdot q + r$; only the rounding of the quotient differs, and the remainder follows from it.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame key={'obj3-procedure'} id="truncated-division-steps" title="Truncated division on one number"
            source="/arithmetic/modulo/negative-numbers" related={false}
            before={"The first example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={truncatedSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-integer-division-with-remainder'} id="integer-division-with-remainder" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-negative-numbers-floored-division-round-matrix'}
            id="negative-numbers-floored-division-round-matrix"
            title="Floored Division (Round Toward -\\infty)"
            source="/arithmetic/modulo/negative-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-truncated-floored-congruent'} id="truncated-floored-congruent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'special-cases-modulo-convention-conversion-edge-cases'}
            id="modulo-convention-conversion-edge-cases"
            title="When the conversion changes the remainder"
            source="/arithmetic/modulo/negative-numbers"
            related={false}
            before={"The universal formula read for the two signs a truncated remainder can have, one per row. Click a row for what the formula does there."}
            after={"Only the sign of the truncated remainder matters: a negative one is shifted up by $n$, a non-negative one passes through unchanged."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          `@academic[punchline:Whatever convention a language follows, $((a \\% \\; n) + n) \\% \\; n$ always returns the remainder in $\\{0, 1, \\ldots, n-1\\}$.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
                  <div key={'unit-class'} dangerouslySetInnerHTML={{ __html: demoUnits.class }} />,
          `Choosing a convention is choosing which member of the class to report, nothing more.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="negative-modulo-pitfalls"
            title="Common pitfalls with negative remainders"
            source="/arithmetic/modulo/negative-numbers"
            after={sectionsContent.obj10.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-negative-numbers-worked-examples-matrix'}
            id="negative-numbers-worked-examples-matrix"
            title="Worked Examples"
            source="/arithmetic/modulo/negative-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-negative-numbers-summary-decision-guide-matrix'}
            id="negative-numbers-summary-decision-guide-matrix"
            title="Summary: A Decision Guide for Negative Modulo"
            source="/arithmetic/modulo/negative-numbers"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the modulo of a negative number](!/arithmetic/methods/modulo-negative-numbers) →@`,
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
        title:`Negative Modulo FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo of Negative Numbers</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
     showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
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