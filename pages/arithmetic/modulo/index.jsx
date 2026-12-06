// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//  const keyWords = [
//   "modulo operation",
//   "modulo definition",
//   "remainder division",
//   "a mod n",
//   "congruence modulo n",
//   "modular arithmetic",
//   "mod operator",
//   "remainder operator",
//   "clock arithmetic",
//   "congruence classes",
//   "modulo divisibility",
//   "what is modulo",
//   "how modulo works",
//   "mod notation",
//   "equivalence modulo"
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
// - [Modulus](!/arithmetic/definitions#modulus) — the fixed positive integer that defines the wrap-around point
// - [Remainder](!/arithmetic/definitions#remainder) — what is left after dividing by the modulus
// - [Congruence](!/arithmetic/definitions#congruence) — two integers sharing the same remainder modulo $m$
// - [Residue Class](!/arithmetic/definitions#residue_class) — the set of all integers sharing a given remainder`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
//   link: '',
// },
 

//     obj1: {
//   title: `What is Modulo?`,
//   content: `The modulo operation takes two integers and returns the remainder of their division. Given integers $a$ and $n$ (with $n > 0$), "$a \\bmod n$" answers one question: what is left over when $a$ is divided by $n$?

// The answer comes from the division equation that connects any integer $a$ to a divisor $n$:

// $$a = n \\cdot q + r, \\qquad 0 \\leq r < n$$

// The integer $q$ is the quotient — how many complete copies of $n$ fit inside $a$. The integer $r$ is the remainder — what remains after those copies are removed. Modulo gives $r$.

// The expression $17 \\bmod 5 = 2$ because $17 = 5 \\cdot 3 + 2$. Three complete groups of $5$ account for $15$, leaving $2$.

// The expression $23 \\bmod 7 = 2$ because $23 = 7 \\cdot 3 + 2$. Three complete groups of $7$ account for $21$, leaving $2$.

// The expression $12 \\bmod 4 = 0$ because $12 = 4 \\cdot 3 + 0$. The division is exact — nothing remains.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj2: {
//   title: `Notation`,
//   content: `Mathematical notation writes the operation as $a \\bmod n$. The expression is read "a modulo n" or simply "a mod n."

// Most programming languages use the percent symbol instead: $a \\% \\; n$. In C, Java, Python, JavaScript, and nearly every other language, the $\\%$ operator computes remainders. The syntax differs from the mathematical form, but the underlying operation is the same.

// One notational subtlety deserves attention early. The expression $a \\bmod n$ denotes an operation that produces a number — a remainder. The expression $a \\equiv b \\pmod{n}$, which appears later on this page, denotes a relationship between two numbers. The first is a computation; the second is a statement. Both use "mod," but they play different grammatical roles.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj3: {
//   title: `Modulo and Divisibility`,
//   content: `Modulo and [divisibility](!/arithmetic/divisibility) are two sides of the same coin. Divisibility asks whether one integer divides another exactly. Modulo computes the evidence.

// When $a \\bmod n = 0$, the remainder vanishes — $n$ divides $a$ with nothing left over. In divisibility notation, $n \\mid a$. The statement $24 \\bmod 6 = 0$ and the statement $6 \\mid 24$ express identical facts in different languages.

// When $a \\bmod n \\neq 0$, the remainder is positive — $n$ does not divide $a$ exactly. The statement $25 \\bmod 6 = 1$ tells us $6 \\nmid 25$, and it tells us by how much the division misses.

// Divisibility is the concept — the yes-or-no question of whether one number fits evenly into another. Modulo is the computational tool — it answers the question and, when the answer is no, quantifies the shortfall.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj4: {
//   title: `The Range of Remainders`,
//   content: `For a fixed divisor $n$, the remainder $a \\bmod n$ is always one of the values $\\{0, 1, 2, \\ldots, n-1\\}$. There are exactly $n$ possibilities, and no remainder can reach $n$ itself — if it did, another complete copy of $n$ could be extracted.

// When $n = 2$, every integer produces a remainder of $0$ or $1$. This is the basis of even and odd: even numbers give $0$, odd numbers give $1$.

// When $n = 10$, every integer produces a remainder between $0$ and $9$. That remainder is the last digit of the number — $347 \\bmod 10 = 7$, read directly from the ones place.

// When $n = 7$, every integer maps to one of seven remainders: $\\{0, 1, 2, 3, 4, 5, 6\\}$. No matter how large the dividend grows — thousands, millions, billions — the remainder when divided by $7$ never escapes this set.

// The modulo operation compresses the entire number line into a finite set of $n$ values, repeating in cycles. Every integer lands somewhere in $\\{0, 1, \\ldots, n-1\\}$, and infinitely many integers share each landing spot.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj51: {
//   title: `How to Compute a Remainder`,
//   content: `To find $a \\bmod n$, divide $a$ by $n$, discard the fractional part of the quotient, multiply back, and subtract. The gap between the original number and the nearest multiple of $n$ below it is the remainder.

// For $47 \\bmod 5$: divide $47 \\div 5 = 9.4$. The integer part is $9$. Multiply back: $9 \\times 5 = 45$. Subtract: $47 - 45 = 2$. The remainder is $2$.

// For $123 \\bmod 7$: divide $123 \\div 7 = 17.57\\ldots$. The integer part is $17$. Multiply back: $17 \\times 7 = 119$. Subtract: $123 - 119 = 4$. The remainder is $4$.

// The procedure has a compact formula using the floor function $\\lfloor x \\rfloor$, which gives the greatest integer less than or equal to $x$:

// $$a \\bmod n = a - n \\cdot \\left\\lfloor \\frac{a}{n} \\right\\rfloor$$

// This captures the three-step process in a single expression: divide, truncate to an integer, subtract the product.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj61: {
//   title: `Edge Cases`,
//   content: `Three cases deserve attention before the operation is applied routinely.

// When $a < n$, the divisor exceeds the dividend and fits zero times. The entire value of $a$ is the remainder: $3 \\bmod 10 = 3$, $0 \\bmod 5 = 0$, $6 \\bmod 7 = 6$. If $0 \\leq a < n$, then $a \\bmod n = a$ — the number already lies within the remainder set and needs no reduction.

// When $n = 1$, every integer is a multiple of $1$, so the remainder is always $0$. The expression $a \\bmod 1 = 0$ for any integer $a$. The remainder set $\\{0, 1, \\ldots, n-1\\}$ collapses to $\\{0\\}$.

// When $n = 0$, the operation is undefined. Division by zero has no meaning, and "the remainder when dividing by zero" inherits that meaninglessness. No quotient $q$ satisfies $a = 0 \\cdot q + r$, because $0 \\cdot q = 0$ regardless of $q$. In programming, attempting $a \\% \\; 0$ raises a runtime error.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj71: {
//   title: `Negative Dividends`,
//   content: `Everything above assumes $a$ is non-negative. When the dividend is negative, the meaning of "remainder" splits — two conventions exist, each producing a different answer to the same question.

// The expression $(-7) \\bmod 3$ equals $-1$ under one convention and $2$ under another. Both satisfy the division equation $a = n \\cdot q + r$; they differ in how the quotient $q$ is rounded, which forces different values of $r$.

// The distinction matters in practice because different programming languages adopt different conventions — code that works correctly in Python may produce different results in Java or JavaScript for the same negative input.

// The full treatment — both conventions, their rationale, language-specific behavior, and conversion between them — is on the [negative numbers](!/arithmetic/modulo/negative-numbers) page.`,
//   before: ``,
//   after: ``,
//   link: '/arithmetic/modulo/negative-numbers',
// },

// obj5: {
//   title: `Congruence`,
//   content: `When two integers share the same remainder under division by $n$, they are called congruent modulo $n$. The notation is:

// $$a \\equiv b \\pmod{n}$$

// This reads "a is congruent to b modulo n" and means $a \\bmod n = b \\bmod n$ — both numbers land on the same remainder.

// The expression $17 \\equiv 5 \\pmod{12}$ holds because $17 \\bmod 12 = 5$ and $5 \\bmod 12 = 5$. Both leave a remainder of $5$ when divided by $12$.

// The expression $23 \\equiv 2 \\pmod{7}$ holds because $23 \\bmod 7 = 2$ and $2 \\bmod 7 = 2$. Both leave a remainder of $2$.

// An equivalent way to test congruence: $a \\equiv b \\pmod{n}$ if and only if $n \\mid (a - b)$ — their difference is divisible by $n$. For the first example, $17 - 5 = 12$, and $12 \\mid 12$. For the second, $23 - 2 = 21$, and $7 \\mid 21$.

// Congruence is not a new operation. It is a way of saying "same remainder" — a relationship between two numbers with respect to a shared divisor.`,
//   before: ``,
//   after: ``,
//   link: '',
// },




//     obj6: {
//   title: `Properties of Congruence`,
//   content: `Congruence modulo $n$ behaves like equality in several important ways. Three properties establish it as an equivalence relation — a formal notion of "sameness" within the modular world.

// Reflexive: every integer is congruent to itself. $a \\equiv a \\pmod{n}$ for any $a$ and $n$, because $a - a = 0$ and $n \\mid 0$.

// Symmetric: if $a \\equiv b \\pmod{n}$, then $b \\equiv a \\pmod{n}$. If $n$ divides $a - b$, it also divides $b - a$.

// Transitive: if $a \\equiv b \\pmod{n}$ and $b \\equiv c \\pmod{n}$, then $a \\equiv c \\pmod{n}$. If $n$ divides both $a - b$ and $b - c$, it divides their sum $(a - b) + (b - c) = a - c$.

// These properties mean congruence partitions the integers into groups — called congruence classes — where every integer in a group shares the same remainder. For $n = 3$, the integers split into three classes: those with remainder $0$ (multiples of $3$), those with remainder $1$, and those with remainder $2$. Every integer belongs to exactly one class.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj7: {
//   title: `The Clock Analogy`,
//   content: `A $12$-hour clock is modular arithmetic made physical. After $12$ o'clock comes $1$ o'clock, not $13$ — the numbers wrap around.

// The time $15{:}00$ on a $24$-hour clock translates to $3{:}00$ on a $12$-hour clock: $15 \\bmod 12 = 3$. The time $27$ hours from midnight is $3{:}00$ AM: $27 \\bmod 12 = 3$. Different numbers, same position on the dial.

// Days of the week follow the same pattern with $n = 7$. Starting from Sunday ($0$), day $10$ of a sequence falls on the same weekday as day $3$: $10 \\bmod 7 = 3$, which is Wednesday. Day $17$ is also Wednesday. Day $24$ is Wednesday again. The cycle repeats every $7$ days.

// The general principle: any system that cycles with period $n$ is governed by modular arithmetic. Months cycle with period $12$. Musical notes (in Western chromatic tuning) cycle with period $12$. Degree measurements on a compass cycle with period $360$. In each case, modulo captures the wrap-around — reducing an unbounded count to a position within a fixed cycle.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj8: {
//   title: `Why Modulo Matters`,
//   content: `At its simplest, modulo tests [divisibility](!/arithmetic/divisibility) — check whether the remainder is zero. But the operation reaches far beyond that single question.

// Pattern recognition depends on modulo. The last digit of any number is that number $\\bmod 10$. The last two digits are the number $\\bmod 100$. Identifying whether a number is even or odd is a $\\bmod 2$ test. These are modular observations embedded so deeply in everyday arithmetic that they rarely get named as such.

// Many [divisibility rules](!/arithmetic/divisibility/rules) are modular arguments in compact form. The rule that a number is divisible by $9$ if its digit sum is divisible by $9$ rests on the fact that $10 \\equiv 1 \\pmod{9}$. The rule for $11$ uses $10 \\equiv -1 \\pmod{11}$. Modulo provides the machinery; the rules are shortcuts derived from it.

// In computer science, modulo controls array indexing, hash functions, and cyclic data structures. In cryptography, modular arithmetic underpins the algorithms that secure digital communication. The humble remainder, extracted from a simple division, turns out to be one of the most widely used tools in all of mathematics.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// // obj9: {
// //   title: `Section Roadmap`,
// //   content: `The pages that follow develop modulo from a basic operation into a working arithmetic system.

// // [Computing Remainders](!/arithmetic/modulo/computing-remainders) covers the mechanics — how to find $a \\bmod n$ efficiently, what happens with [negative numbers](!/arithmetic/modulo/negative-numbers), and the shortcuts that avoid full division for common moduli.

// // [Modular Arithmetic](!/arithmetic/modulo/operations) builds on the operation to create a self-contained system. Addition, subtraction, multiplication, and exponentiation all have modular versions that allow computation with remainders directly — without ever recovering the original numbers. These tools solve problems involving last digits, cyclic patterns, and large powers that would be impractical to compute outright.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },

// obj9: {
//   title: `Section Roadmap`,
//   content: `The pages that follow develop modulo in two directions.

// [Modular Arithmetic](!/arithmetic/modulo/operations) builds a self-contained system where addition, subtraction, multiplication, and exponentiation all operate within the confines of a fixed modulus. These tools solve problems involving last digits, cyclic patterns, and large [powers](!/algebra/powers) that would be impractical to compute outright.

// [Negative Numbers](!/arithmetic/modulo/negative-numbers) addresses the convention split that arises when the dividend is negative — two valid definitions, different answers, and different behavior across programming languages.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj10: {
//   title: `Related Sections`,
//   content: `Modulo connects to several areas of arithmetic that approach the same ideas from different angles.

// [Divisibility](!/arithmetic/divisibility) is the concept that modulo tests. The statement $a \\bmod n = 0$ is the computational form of $n \\mid a$. Every divisibility question is, at its core, a modulo question.

// [Divisibility rules](!/arithmetic/divisibility/rules) are modular arguments packaged as mental shortcuts. The digit-sum test for $9$, the last-digit test for $5$, the alternating-sum test for $11$ — each one exploits a congruence property of $10$ raised to successive [powers](!/algebra/powers).

// The [GCD](!/arithmetic/divisibility/gcd) — greatest common divisor — relies on modulo through the Euclidean algorithm, which repeatedly applies the modulo operation to reduce a pair of numbers until the remainder reaches zero. The last nonzero remainder is the GCD.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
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
//   title: "The Mathematics of Remainders",
//   content: `Division does not always come out even. When $17$ is divided by $5$, the result is $3$ with $2$ left over. That leftover — the remainder — is not a loose end to discard. It carries information about the relationship between the two numbers, and an entire branch of arithmetic is built around extracting and using it.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the modulo operation?",
//     answer: "The modulo operation returns the remainder when one integer is divided by another. For a mod n, it answers: what is left over when a is divided by n? For example, 17 mod 5 = 2 because 17 = 5×3 + 2, leaving a remainder of 2."
//   },
//   obj2: {
//     question: "What is the difference between mod and % operators?",
//     answer: "Mathematical notation writes a mod n, while most programming languages use a % n. Both compute remainders, but they may differ for negative numbers depending on the language. The underlying operation is the same for positive integers."
//   },
//   obj3: {
//     question: "What is the range of possible remainders for a mod n?",
//     answer: "For any divisor n, the remainder is always one of the values {0, 1, 2, ..., n-1}. There are exactly n possibilities. The remainder can never equal n — if it did, another complete copy of n could be extracted."
//   },
//   obj4: {
//     question: "What does congruent modulo n mean?",
//     answer: "Two integers a and b are congruent modulo n (written a ≡ b (mod n)) when they have the same remainder upon division by n. Equivalently, n divides their difference (a - b). For example, 17 ≡ 5 (mod 12) because both leave remainder 5."
//   },
//   obj5: {
//     question: "How is modulo related to divisibility?",
//     answer: "When a mod n = 0, the remainder is zero, meaning n divides a exactly. The statement a mod n = 0 is the computational form of n | a (n divides a). Every divisibility question is essentially a modulo question."
//   },
//   obj6: {
//     question: "What are the properties of congruence?",
//     answer: "Congruence is an equivalence relation with three properties: Reflexive (a ≡ a), Symmetric (if a ≡ b then b ≡ a), and Transitive (if a ≡ b and b ≡ c then a ≡ c). These properties partition integers into congruence classes sharing the same remainder."
//   },
//   obj7: {
//     question: "How does the clock analogy explain modulo?",
//     answer: "A 12-hour clock is modular arithmetic: after 12 comes 1, not 13. The time 15:00 on a 24-hour clock is 3:00 on a 12-hour clock (15 mod 12 = 3). Days of the week work similarly with mod 7. Any cyclic system uses modular arithmetic."
//   },
//   obj8: {
//     question: "How do you test if a number is even or odd using modulo?",
//     answer: "A number is even if n mod 2 = 0, and odd if n mod 2 = 1. This is a mod 2 test. Similarly, n mod 10 gives the last digit of any number, and n mod 100 gives the last two digits."
//   },
//   obj9: {
//     question: "What is a congruence class?",
//     answer: "A congruence class modulo n is the set of all integers sharing the same remainder when divided by n. For n = 3, integers partition into three classes: multiples of 3 (remainder 0), those with remainder 1, and those with remainder 2. Every integer belongs to exactly one class."
//   },
//   obj10: {
//     question: "Why is modulo important in computer science?",
//     answer: "Modulo controls array indexing, hash functions, and cyclic data structures. In cryptography, modular arithmetic underpins encryption algorithms like RSA. The remainder operation is fundamental to secure digital communication and efficient data storage."
//   },
//   obj11: {
//     question: "How do divisibility rules relate to modulo?",
//     answer: "Divisibility rules are modular arguments in compact form. The digit-sum test for 9 uses the fact that 10 ≡ 1 (mod 9). The test for 11 uses 10 ≡ -1 (mod 11). Each rule exploits a congruence property of powers of 10."
//   },
//   obj12: {
//     question: "What is the difference between a mod n and a ≡ b (mod n)?",
//     answer: "a mod n is an operation that produces a number (the remainder). a ≡ b (mod n) is a relationship stating that a and b have the same remainder when divided by n. The first computes a value; the second asserts equality of remainders."
//   },
//   obj13: {
//     question: "How does the Euclidean algorithm use modulo?",
//     answer: "The Euclidean algorithm for finding the GCD repeatedly applies modulo to reduce a pair of numbers until the remainder reaches zero. Each step replaces the larger number with the remainder. The last nonzero remainder is the GCD."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Modulo Operation",
//     "description": "Master the modulo operation: definition, notation, congruence, divisibility connection, clock arithmetic analogy. Learn how remainders partition integers into congruence classes.",
//     "url": "https://www.learnmathclass.com/arithmetic/modulo",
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
//       "name": "Modulo Operation"
//     },
//     "teaches": [
//       "Definition of modulo as remainder after division",
//       "Mathematical and programming notation",
//       "Connection between modulo and divisibility",
//       "Range of remainders for a given divisor",
//       "Congruence and its properties",
//       "Clock arithmetic analogy",
//       "Applications in divisibility testing and computing"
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
//       title: "Modulo: Remainders, Congruence & Clock Arithmetic | Learn Math Class",
//       description: "Master the modulo operation: definition, notation, congruence, divisibility connection, clock arithmetic analogy. Learn how remainders partition integers into congruence classes.",
//       keywords: keyWords.join(", "),
//       url: "/arithmetic/modulo",
//       name: "Modulo Operation"
//     },
//   }
// }
//    }




// export default function ModuloPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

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
//      {
//         id:'51',
//         title:sectionsContent.obj51.title,
//         link:sectionsContent.obj51.link,
//         content:[
//           sectionsContent.obj51.content,
//         ]
//     },
//      {
//         id:'61',
//         title:sectionsContent.obj61.title,
//         link:sectionsContent.obj61.link,
//         content:[
//           sectionsContent.obj61.content,
//         ]
//     },
//      {
//         id:'71',
//         title:sectionsContent.obj71.title,
//         link:sectionsContent.obj71.link,
//         content:[
//           sectionsContent.obj71.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//      showSecondaryNav={true}
//          secondaryNavMode="children"  // or "siblings"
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



// tables-optimized: v4 | 2026-05-25 | 4 tables (obj1 aggregation, obj4 aggregation, obj7 aggregation, obj11 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import { renderMultiplesLine } from '@/app/utils/illustrations/arithmetic/divisibility/multiplesLine'
import modPieWheelDiagrams from '@/app/components/arithmetic/visualizers/modPieWheelDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_moduloRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Modulo","sub":"the remainder of a division"},"groups":[{"name":"What modulo tests","items":[{"name":"Divisibility","href":"/arithmetic/divisibility","why":"$a \\bmod n = 0$ is the computational form of $n \\mid a$"}]},{"name":"Built on modulo","items":[{"name":"Divisibility rules","href":"/arithmetic/divisibility/rules","why":"modular arguments packaged as mental shortcuts"},{"name":"GCD","href":"/arithmetic/divisibility/gcd","why":"the Euclidean algorithm applies modulo repeatedly"},{"name":"Powers","href":"/algebra/powers","why":"the rules use congruence properties of powers of $10$"}]}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import arithmeticNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/arithmetic'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Map of the Modulo Subtree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Topic","features":[{"id":"c1","name":"What you'll find there","type":"text"},{"id":"c2","name":"Page","type":"text"}],"items":[{"id":"r1","name":"Modular arithmetic operations","values":{"c1":"addition, subtraction, multiplication, and exponentiation performed entirely within a fixed modulus — including last-digit problems and large-power computations","c2":"[/modulo/operations](!/arithmetic/modulo/operations)"}},{"id":"r2","name":"Negative numbers in modulo","values":{"c1":"the two conventions for handling negative dividends, the rounding choices that distinguish them, and how programming languages differ","c2":"[/modulo/negative-numbers](!/arithmetic/modulo/negative-numbers)"}},{"id":"r3","name":"Divisibility","values":{"c1":"the concept that modulo computes — the statement a mod n = 0 is the operational form of n ∣ a","c2":"[/arithmetic/divisibility](!/arithmetic/divisibility)"}},{"id":"r4","name":"Divisibility rules","values":{"c1":"digit-based shortcuts derived from how 10 behaves under modular arithmetic — each rule is a modular identity in compact form","c2":"[/divisibility/rules](!/arithmetic/divisibility/rules)"}},{"id":"r5","name":"GCD & Euclidean algorithm","values":{"c1":"the algorithm finds gcd(a, b) by repeatedly applying the modulo operation until the remainder reaches zero","c2":"[/divisibility/gcd](!/arithmetic/divisibility/gcd)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("The Clock Analogy"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Cyclic system","features":[{"id":"c1","name":"Cycle period (modulus)","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"12-hour clock","values":{"c1":"12","c2":"15:00 on a 24-hour clock → 15 mod 12 = 3 → 3 o'clock"}},{"id":"r2","name":"24-hour clock","values":{"c1":"24","c2":"hour 27 from midnight → 27 mod 24 = 3 → 3:00 AM"}},{"id":"r3","name":"Days of the week","values":{"c1":"7","c2":"starting Sunday (0), day 10 of a sequence → 10 mod 7 = 3 → Wednesday"}},{"id":"r4","name":"Months of the year","values":{"c1":"12","c2":"14 months from January (0) → 14 mod 12 = 2 → March"}},{"id":"r5","name":"Chromatic musical notes","values":{"c1":"12","c2":"each octave repeats the 12-tone pattern; transposing by 12 semitones returns to the same note"}},{"id":"r6","name":"Compass bearings (degrees)","values":{"c1":"360","c2":"a bearing of 720° → 720 mod 360 = 0° → due north (two full turns)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("The Range of Remainders"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Modulus n","features":[{"id":"c1","name":"Remainder set {0, 1, …, n−1}","type":"text"},{"id":"c2","name":"Natural interpretation","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"{0, 1}","c2":"parity — 0 for even, 1 for odd"}},{"id":"r2","name":"7","values":{"c1":"{0, 1, 2, 3, 4, 5, 6}","c2":"day-of-week index from a starting reference day"}},{"id":"r3","name":"10","values":{"c1":"{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}","c2":"the last digit of the decimal representation of the number"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("What is Modulo?"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"a","features":[{"id":"c1","name":"n","type":"text"},{"id":"c2","name":"q (quotient)","type":"text"},{"id":"c3","name":"r = a mod n","type":"text"},{"id":"c4","name":"Identity check (a = n · q + r)","type":"text"}],"items":[{"id":"r1","name":"17","values":{"c1":"5","c2":"3","c3":"2","c4":"17 = 5 · 3 + 2 ✓"}},{"id":"r2","name":"23","values":{"c1":"7","c2":"3","c3":"2","c4":"23 = 7 · 3 + 2 ✓"}},{"id":"r3","name":"12","values":{"c1":"4","c2":"3","c3":"0","c4":"12 = 4 · 3 + 0 ✓ (exact division)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Arithmetic methods", items: [
      { skill: "Do modular arithmetic", href: "/arithmetic/methods/modular-arithmetic", desc: "Find the remainder of a sum, product or power: reduce each number mod $n$ first, operate on the remainders, reduce again; use cycles for powers.", level: "composite" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite" },
      { skill: "Find the modulo of a negative number", href: "/arithmetic/methods/modulo-negative-numbers", desc: "Round the quotient down, not toward zero, so the remainder lands in $0, \\ldots, n - 1$: $(-38) \\bmod 7 = 4$ because $-38 = 7 \\cdot (-6) + 4$.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/modulo')

 const keyWords = [
  "modulo operation",
  "modulo definition",
  "remainder division",
  "a mod n",
  "congruence modulo n",
  "modular arithmetic",
  "mod operator",
  "remainder operator",
  "clock arithmetic",
  "congruence classes",
  "modulo divisibility",
  "what is modulo",
  "how modulo works",
  "mod notation",
  "equivalence modulo"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj1 — aggregation: division-equation worked examples
const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">n</th>
      <th style="${tableHeaders.aggregation} text-align: center;">q &nbsp;(quotient)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">r = a mod n</th>
      <th style="${tableHeaders.aggregation}">Identity check &nbsp;(a = n · q + r)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">17</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">17 = 5 · 3 + 2 ✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">23</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">23 = 7 · 3 + 2 ✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">12</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; color: #34495e;">12 = 4 · 3 + 0 ✓ &nbsp;(exact division)</td>
    </tr>
  </tbody>
</table>
`

// obj4 — aggregation: remainder ranges by modulus
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Modulus n</th>
      <th style="${tableHeaders.aggregation}">Remainder set {0, 1, …, n−1}</th>
      <th style="${tableHeaders.aggregation}">Natural interpretation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">parity — 0 for even, 1 for odd</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0, 1, 2, 3, 4, 5, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">day-of-week index from a starting reference day</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">10</td>
      <td style="padding: 12px 15px; color: #34495e;">{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}</td>
      <td style="padding: 12px 15px; color: #34495e;">the last digit of the decimal representation of the number</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation: cyclic systems modeled by modulo
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Cyclic system</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Cycle period (modulus)</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">12-hour clock</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">15:00 on a 24-hour clock → 15 mod 12 = 3 → 3 o&apos;clock</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">24-hour clock</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">24</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hour 27 from midnight → 27 mod 24 = 3 → 3:00 AM</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Days of the week</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">starting Sunday (0), day 10 of a sequence → 10 mod 7 = 3 → Wednesday</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Months of the year</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">14 months from January (0) → 14 mod 12 = 2 → March</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Chromatic musical notes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each octave repeats the 12-tone pattern; transposing by 12 semitones returns to the same note</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Compass bearings (degrees)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">360</td>
      <td style="padding: 12px 15px; color: #34495e;">a bearing of 720° → 720 mod 360 = 0° → due north (two full turns)</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: subtree navigation map
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Topic</th>
      <th style="${tableHeaders.summary}">What you&apos;ll find there</th>
      <th style="${tableHeaders.summary}">Page</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modular arithmetic operations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">addition, subtraction, multiplication, and exponentiation performed entirely within a fixed modulus — including last-digit problems and large-power computations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/modulo/operations" style="${linkStyle}">/modulo/operations</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative numbers in modulo</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the two conventions for handling negative dividends, the rounding choices that distinguish them, and how programming languages differ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/modulo/negative-numbers" style="${linkStyle}">/modulo/negative-numbers</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the concept that modulo computes — the statement a mod n = 0 is the operational form of n ∣ a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility" style="${linkStyle}">/arithmetic/divisibility</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Divisibility rules</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">digit-based shortcuts derived from how 10 behaves under modular arithmetic — each rule is a modular identity in compact form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/arithmetic/divisibility/rules" style="${linkStyle}">/divisibility/rules</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">GCD &amp; Euclidean algorithm</td>
      <td style="padding: 12px 15px; color: #34495e;">the algorithm finds gcd(a, b) by repeatedly applying the modulo operation until the remainder reaches zero</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/arithmetic/divisibility/gcd" style="${linkStyle}">/divisibility/gcd</a></td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "What is Modulo?") — template A,
    // definition last. Running instance: 9 o'clock plus 17 hours, 26 mod 12 = 2.
    // Old obj1 text is kept in sectionsContent.obj1, unused; its formula box,
    // six passages, the obj1Table and the wrap demo frame with its line are
    // carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciClockTable = ciTableOpen(['hours counted from 12 o\'clock', 'full turns of 12', 'hours left over', 'the clock shows']) +
      ciRow(['26', '2', '2', '2 o\'clock'], { color: '#2563EB', cols: [2, 3] }) +
      ciRow(['15', '1', '3', '3 o\'clock'], { shade: true }) +
      ciRow(['30', '2', '6', '6 o\'clock']) +
      ciRow(['36', '3', '0', '12 o\'clock'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Modulus](!/arithmetic/definitions#modulus) — the fixed positive integer that defines the wrap-around point
- [Remainder](!/arithmetic/definitions#remainder) — what is left after dividing by the modulus
- [Congruence](!/arithmetic/definitions#congruence) — two integers sharing the same remainder modulo $m$
- [Residue Class](!/arithmetic/definitions#residue_class) — the set of all integers sharing a given remainder`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},
 

    obj1: {
  title: `What is Modulo?`,
  content: `The modulo operation takes two integers and returns the remainder of their division. Given integers $a$ and $n$ (with $n > 0$), "$a \\bmod n$" answers one question: what is left over when $a$ is divided by $n$?

The answer comes from the division equation that connects any integer $a$ to a divisor $n$:

@academic[formula_callout:What is Modulo?
$$a = n \\cdot q + r, \\qquad 0 \\leq r < n$$]@

The integer $q$ is the quotient — how many complete copies of $n$ fit inside $a$. The integer $r$ is the remainder — what remains after those copies are removed. Modulo gives $r$.

The expression $17 \\bmod 5 = 2$ because $17 = 5 \\cdot 3 + 2$. Three complete groups of $5$ account for $15$, leaving $2$.

The expression $23 \\bmod 7 = 2$ because $23 = 7 \\cdot 3 + 2$. Three complete groups of $7$ account for $21$, leaving $2$.

The expression $12 \\bmod 4 = 0$ because $12 = 4 \\cdot 3 + 0$. The division is exact — nothing remains.`,
  before: ``,
  after: ``,
  link: '',
},

notation: {
  title: `Modulo Notation`,
  lead: `One word, three costumes: the infix operator that computes, the percent sign machines prefer, and the triple-bar statement that merely claims. Telling the computation from the claim is the page's founding distinction. Both LaTeX spellings — @[\\bmod]@ and @[\\pmod]@ — are catalogued among the [arithmetic symbols](!/math-symbols/arithmetic); see the [LaTeX reference](!/latex).`,
  inherited: `The divides bar behind every exact-division statement is owned by [divisibility notation](!/arithmetic/divisibility#2); the negative-dividend convention split lives on [its own page](!/arithmetic/modulo/negative-numbers).`,
  entries: [
    {
      id: 'bmod-operator',
      tex: `$a \\bmod n$`,
      read: `a mod n; a modulo n`,
      means: `The infix operator that computes: $17 \\bmod 5 = 2$ — a number out, every time, drawn from $\\{0, 1, \\ldots, n-1\\}$ as **The Range of Remainders** below fixes. **What is Modulo?** above grounds it in the division equation $a = nq + r$.`,
      cases: `Zero remainder is the divisibility bridge — $a \\bmod n = 0$ exactly when $n \\mid a$, the two-dialect fact of **Modulo and Divisibility** below.`,
      confusedWith: `The other spoken "mod". [Complex numbers](!/complex-numbers/absolute-value#notation) read $|z|$ aloud as "mod z" — modulus as magnitude, no remainder anywhere; the shared syllable is an accident of Latin.`,
    },
    {
      id: 'percent-operator',
      tex: `$a \\ \\% \\ n$`,
      read: `a percent n — the remainder operator in code`,
      means: `The machine spelling: C, Java, Python, JavaScript and nearly every language compute remainders with @[%]@ — same operation, different glyph. The mathematical page and the program disagree only in costume.`,
      cases: `Languages disagree on negative dividends — @[(-7) % 3]@ returns $-1$ in some, $2$ in others; the [negative numbers page](!/arithmetic/modulo/negative-numbers) maps the two conventions and the universal repair idiom.`,
      confusedWith: `A percentage. The glyph's day job is per-hundred — $50\\%$ of something — and its remainder career exists only between two operands in code; $a \\% n$ never means a fraction of $n$.`,
    },
    {
      id: 'congruence-statement',
      tex: `$a \\equiv b \\pmod{n}$`,
      read: `a is congruent to b modulo n`,
      means: `The statement, not the computation: the triple bar claims $a$ and $b$ leave the same remainder — true or false, no number produced. The parenthesized modulus trails the whole claim; **Congruence** below develops the relation in full.`,
      cases: `The grammar split is the working skill: $a \\bmod n$ appears inside computations, $\\equiv \\pmod{n}$ inside proofs and rules — the modular identities behind [divisibility rules](!/arithmetic/divisibility/rules) are all written in the second dialect.`,
      confusedWith: `The identity triple-bar. Elsewhere $\\equiv$ means "identically equal" — $f(x) \\equiv 0$ holding for every $x$ — with no modulus in sight; the trailing $\\pmod{n}$ is what selects the congruence reading.`,
    },
  ],
  symbolsHref: `/math-symbols/arithmetic`,
  symbolsLabel: `All arithmetic symbols`,
  parentHref: `/arithmetic`,
  parentLabel: `Arithmetic`,
},

obj3: {
  title: `Modulo and Divisibility`,
  content: `Modulo and [divisibility](!/arithmetic/divisibility) are two sides of the same coin. Divisibility asks whether one integer divides another exactly. Modulo computes the evidence.

`,
  contentAfterRule1: `

In divisibility notation, $n \\mid a$. The statement $24 \\bmod 6 = 0$ and the statement $6 \\mid 24$ express identical facts in different languages.

When $a \\bmod n \\neq 0$, the remainder is positive — $n$ does not divide $a$ exactly. The statement $25 \\bmod 6 = 1$ tells us $6 \\nmid 25$, and it tells us by how much the division misses.

Divisibility is the concept — the yes-or-no question of whether one number fits evenly into another. Modulo is the computational tool — it answers the question and, when the answer is no, quantifies the shortfall.`,
  before: ``,
  after: ``,
  link: '',
},

obj4: {
  title: `The Range of Remainders`,
  content: ``,
  contentAfterRule2: `

There are exactly $n$ possibilities, and no remainder can reach $n$ itself — if it did, another complete copy of $n$ could be extracted.

When $n = 2$, every integer produces a remainder of $0$ or $1$. This is the basis of even and odd: even numbers give $0$, odd numbers give $1$.

When $n = 10$, every integer produces a remainder between $0$ and $9$. For a non-negative number, that remainder is its last digit — $347 \\bmod 10 = 7$, read directly from the ones place.


When $n = 11$, the possible remainders run from $0$ to $10$: eleven values, one more than there are decimal digits. Every one of them except the last fits in a single digit place, but a remainder of $10$ needs two. A one-character code built on division by $11$ has to borrow an extra symbol for that case.

When $n = 7$, every integer maps to one of seven remainders: $\\{0, 1, 2, 3, 4, 5, 6\\}$. No matter how large the dividend grows — thousands, millions, billions — the remainder when divided by $7$ never escapes this set.

The modulo operation compresses the entire number line into a finite set of $n$ values, repeating in cycles. Every integer lands somewhere in $\\{0, 1, \\ldots, n-1\\}$, and infinitely many integers share each landing spot.`,
  before: ``,
  after: ``,
  link: '',
},

obj51: {
  title: `How to Compute a Remainder`,
  content: `To find $a \\bmod n$, divide $a$ by $n$, discard the fractional part of the quotient, multiply back, and subtract. The gap between the original number and the nearest multiple of $n$ at or below it is the remainder.

@academic[example:Example
For $47 \\bmod 5$: divide $47 \\div 5 = 9.4$. The integer part is $9$. Multiply back: $9 \\times 5 = 45$. Subtract: $47 - 45 = 2$. The remainder is $2$.]@

@academic[example:Example
For $123 \\bmod 7$: divide $123 \\div 7 = 17.57\\ldots$. The integer part is $17$. Multiply back: $17 \\times 7 = 119$. Subtract: $123 - 119 = 4$. The remainder is $4$.]@

@academic[pitfall,aside:true,width:35%:Reading the decimal part as the remainder
Taking the $4$ in $47 \\div 5 = 9.4$ as the remainder gives $47 \\bmod 5 = 4$. The $0.4$ is a fraction of $5$, not a count of units: $0.4 \\cdot 5 = 2$, so $47 \\bmod 5 = 2$.
[Read more](!#pitfall-reading-the-decimal-part-as-the-remainder)]@

The decimal quotient is only a step on the way to the answer. Its integer part counts the complete copies of $n$ inside $a$, and multiplying back turns that count into the largest multiple of $n$ that fits. Only the subtraction measures the leftover in whole units, and that whole-number leftover is what modulo returns.

The procedure has a compact formula using the floor function $\\lfloor x \\rfloor$, which gives the greatest integer less than or equal to $x$:

@academic[formula_callout:How to Compute a Remainder
$$a \\bmod n = a - n \\cdot \\left\\lfloor \\frac{a}{n} \\right\\rfloor$$]@

This captures the three-step process in a single expression: divide, truncate to an integer, subtract the product.

The floor function, and why it differs from dropping the decimals when the quotient is negative, is covered on the [integer and fractional part](!/arithmetic/integer-part) page.

To get the remainder for any pair of numbers instantly, use the [modulo calculator](!/calculators/modulo-calculator).`,
  before: ``,
  after: ``,
  link: '',
},

obj61: {
  title: `Edge Cases`,
  content: `Three cases deserve attention before the operation is applied routinely.

When $0 \\leq a < n$, the divisor exceeds the dividend and fits zero times. The entire value of $a$ is the remainder: $3 \\bmod 10 = 3$, $0 \\bmod 5 = 0$, $6 \\bmod 7 = 6$. If $0 \\leq a < n$, then $a \\bmod n = a$ — the number already lies within the remainder set and needs no reduction.

@academic[pitfall,aside:true,width:35%:Giving the quotient instead of the remainder
Answering $3 \\bmod 10 = 0$, because $10$ fits into $3$ zero times, reports the quotient. Modulo asks for what is left over, and all of $3$ is left: $3 \\bmod 10 = 3$.
[Read more](!#pitfall-giving-the-quotient-instead-of-the-remainder)]@

Here the division equation takes the form $a = n \\cdot 0 + a$. The quotient is $0$ because no complete copy of $n$ fits, and nothing is taken away from $a$ before the remainder is read. The two parts of the equation say different things: the quotient that $n$ is too large to fit even once, the remainder how much of $a$ is left over.

When $n = 1$, every integer is a multiple of $1$, so the remainder is always $0$. The expression $a \\bmod 1 = 0$ for any integer $a$. The remainder set $\\{0, 1, \\ldots, n-1\\}$ collapses to $\\{0\\}$.

When $n = 0$, the operation is undefined. Division by zero has no meaning, and "the remainder when dividing by zero" inherits that meaninglessness. Every $q$ satisfies $a = 0 \\cdot q + r$ with $r = a$, because $0 \\cdot q = 0$ regardless of $q$, so the quotient is not unique, and no remainder can satisfy $0 \\leq r < 0$. In programming, $a \\% \\; 0$ has no valid result: Python raises an error, C leaves the behavior undefined, and JavaScript returns $\\texttt{NaN}$.`,
  before: ``,
  after: ``,
  link: '',
},

obj71: {
  title: `Negative Dividends`,
  content: `Everything above assumes $a$ is non-negative. When the dividend is negative, the meaning of "remainder" splits — two conventions exist, each producing a different answer to the same question.

The expression $(-7) \\bmod 3$ equals $-1$ under one convention and $2$ under another. Both satisfy the division equation $a = n \\cdot q + r$; they differ in how the quotient $q$ is rounded, which forces different values of $r$.

The distinction matters in practice because different programming languages adopt different conventions — code that works correctly in Python may produce different results in Java or JavaScript for the same negative input.

The full treatment — both conventions, their rationale, language-specific behavior, and conversion between them — is on the [negative numbers](!/arithmetic/modulo/negative-numbers) page.`,
  before: ``,
  after: ``,
  link: '/arithmetic/modulo/negative-numbers',
},

obj5: {
  title: `Congruence`,
  content: `When two integers share the same remainder under division by $n$, they are called congruent modulo $n$. The notation is:

@academic[formula_callout:Congruence
$$a \\equiv b \\pmod{n}$$]@

This reads "a is congruent to b modulo n" and means $a \\bmod n = b \\bmod n$ — both numbers land on the same remainder.

The expression $17 \\equiv 5 \\pmod{12}$ holds because $17 \\bmod 12 = 5$ and $5 \\bmod 12 = 5$. Both leave a remainder of $5$ when divided by $12$.

The expression $23 \\equiv 2 \\pmod{7}$ holds because $23 \\bmod 7 = 2$ and $2 \\bmod 7 = 2$. Both leave a remainder of $2$.

@academic[pitfall,aside:true,width:35%:Confusing mod with congruence
Writing $17 \\bmod 5 = 7$ because $17 \\equiv 7 \\pmod{5}$ treats the relation as the operation. The value of $17 \\bmod 5$ is one number in $\\{0, 1, 2, 3, 4\\}$: $17 \\bmod 5 = 2$, while $17 \\equiv 7 \\pmod{5}$ is a true statement.
[Read more](!#pitfall-confusing-mod-with-congruence)]@

An equivalent way to test congruence: $a \\equiv b \\pmod{n}$ if and only if $n \\mid (a - b)$ — their difference is divisible by $n$. For the first example, $17 - 5 = 12$, and $12 \\mid 12$. For the second, $23 - 2 = 21$, and $7 \\mid 21$.`,
  contentAfterRule3: `
Congruence is not a new operation. It is a way of saying "same remainder" — a relationship between two numbers with respect to a shared divisor.`,
  before: ``,
  after: ``,
  link: '',
},




    obj6: {
  title: `Properties of Congruence`,
  content: `Congruence modulo $n$ behaves like equality in several important ways. Three properties establish it as an equivalence relation — a formal notion of "sameness" within the modular world.

Reflexive: every integer is congruent to itself. $a \\equiv a \\pmod{n}$ for any $a$ and $n$, because $a - a = 0$ and $n \\mid 0$.

Symmetric: if $a \\equiv b \\pmod{n}$, then $b \\equiv a \\pmod{n}$. If $n$ divides $a - b$, it also divides $b - a$.

Transitive: if $a \\equiv b \\pmod{n}$ and $b \\equiv c \\pmod{n}$, then $a \\equiv c \\pmod{n}$. If $n$ divides both $a - b$ and $b - c$, it divides their sum $(a - b) + (b - c) = a - c$.

These properties mean congruence partitions the integers into groups — called congruence classes — where every integer in a group shares the same remainder. For $n = 3$, the integers split into three classes: those with remainder $0$ (multiples of $3$), those with remainder $1$, and those with remainder $2$. Every integer belongs to exactly one class.`,
  before: ``,
  after: ``,
  link: '',
},

obj7: {
  title: `The Clock Analogy`,
  content: `A $12$-hour clock is modular arithmetic made physical. After $12$ o'clock comes $1$ o'clock, not $13$ — the numbers wrap around.

@academic[pitfall,aside:true,width:35%:Writing the modulus instead of 0
Reading the dial gives $24 \\bmod 12 = 12$, since the hand points at $12$. A remainder is always less than $12$: $24 = 12 \\cdot 2 + 0$, so $24 \\bmod 12 = 0$, the position the dial labels $12$.
[Read more](!#pitfall-writing-the-modulus-instead-of-0)]@

The time $15{:}00$ on a $24$-hour clock translates to $3{:}00$ on a $12$-hour clock: $15 \\bmod 12 = 3$. The time $27$ hours from midnight is $3{:}00$ AM: $27 \\bmod 12 = 3$. Different numbers, same position on the dial.`,
  contentAfterRule4: `
Days of the week follow the same pattern with $n = 7$. Starting from Sunday ($0$), day $10$ of a sequence falls on the same weekday as day $3$: $10 \\bmod 7 = 3$, which is Wednesday. Day $17$ is also Wednesday. Day $24$ is Wednesday again. The cycle repeats every $7$ days.


The calendar runs the same count on a larger scale. The weekday of a date moves forward by $365 \\bmod 7 = 1$ from one year to the next, and by $2$ after a leap day. Leap years follow a rule that only repeats after $400$ years: every fourth year, except century years not divisible by $400$. Whether the weekdays themselves repeat after that comes down to one remainder, the number of days in $400$ years taken mod $7$.

The general principle: any system that cycles with period $n$ is governed by modular arithmetic. Months cycle with period $12$. Musical notes (in Western chromatic tuning) cycle with period $12$. Degree measurements on a compass cycle with period $360$. In each case, modulo captures the wrap-around — reducing an unbounded count to a position within a fixed cycle.`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Why Modulo Matters`,
  content: `At its simplest, modulo tests [divisibility](!/arithmetic/divisibility) — check whether the remainder is zero. But the operation reaches far beyond that single question.

Pattern recognition depends on modulo. The last digit of any number is that number $\\bmod 10$. The last two digits are the number $\\bmod 100$. Identifying whether a number is even or odd is a $\\bmod 2$ test. These are modular observations embedded so deeply in everyday arithmetic that they rarely get named as such.

Many [divisibility rules](!/arithmetic/divisibility/rules) are modular arguments in compact form. The rule that a number is divisible by $9$ if its digit sum is divisible by $9$ rests on the fact that $10 \\equiv 1 \\pmod{9}$. The rule for $11$ uses $10 \\equiv -1 \\pmod{11}$. Modulo provides the machinery; the rules are shortcuts derived from it.

In computer science, modulo controls array indexing, hash functions, and cyclic data structures. In cryptography, modular arithmetic underpins the algorithms that secure digital communication. The humble remainder, extracted from a simple division, turns out to be one of the most widely used tools in all of mathematics.`,
  before: ``,
  after: ``,
  link: '',
},


obj9: {
  title: `Section Roadmap`,
  content: `The pages that follow develop modulo in two directions.

[Modular Arithmetic](!/arithmetic/modulo/operations) builds a self-contained system where addition, subtraction, multiplication, and exponentiation all operate within the confines of a fixed modulus. These tools solve problems involving last digits, cyclic patterns, and large [powers](!/algebra/powers) that would be impractical to compute outright.

[Negative Numbers](!/arithmetic/modulo/negative-numbers) addresses the convention split that arises when the dividend is negative — two valid definitions, different answers, and different behavior across programming languages.`,
  before: ``,
  after: ``,
  link: '',
},


obj10: {
  title: `Related Sections`,
  content: `Modulo connects to several areas of arithmetic that approach the same ideas from different angles.

[Divisibility](!/arithmetic/divisibility) is the concept that modulo tests. The statement $a \\bmod n = 0$ is the computational form of $n \\mid a$. Every divisibility question is, at its core, a modulo question.

[Divisibility rules](!/arithmetic/divisibility/rules) are modular arguments packaged as mental shortcuts. The digit-sum test for $9$, the last-digit test for $5$, the alternating-sum test for $11$ — each one exploits a congruence property of $10$ raised to successive [powers](!/algebra/powers).

The [GCD](!/arithmetic/divisibility/gcd) — greatest common divisor — relies on modulo through the Euclidean algorithm, which repeatedly applies the modulo operation to reduce a pair of numbers until the remainder reaches zero. The last nonzero remainder is the GCD.`,
  before: ``,
  after: ``,
  link: '',
},
    obj11:{
      title:`Summary: A Map of the Modulo Subtree`,
      content:`This page has surveyed modulo from definition through congruence to its role across arithmetic. The remaining detail — the full operation laws for modular addition, multiplication, and exponentiation, and the convention split that governs negative dividends — lives on dedicated child pages. The table below collects those pages plus the closely linked siblings in /arithmetic/divisibility, with a one-line indication of what each covers.`,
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
      content: `This summary collects the formulas of the page in nine rows. Each row names a formula with a line on what it says and a link to its section, states it, and gives a short example from the page.

The first five rows are about the operation: the division equation that defines the remainder, the link to exact divisibility, the range the remainder stays in, the formula that computes it with the floor, and the edge cases of a small dividend and a divisor of one. The last four are about congruence: its meaning, the test through the difference, and the three properties that make it behave like equality.`,
      before: ``,
      after: `Keep the operation and the relation apart: a mod n is one number between zero and n minus one, while a congruence is a statement that is true or false. The remainder formula computes the first, and the difference test checks the second.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes account for many wrong remainders. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip reads the remainder from the wrong place. It is what is left after the largest multiple of $n$ is taken away: not the decimal digits of the quotient, not the quotient, and never $n$ or more, so $a \\bmod n$ always lies in $\\{0, 1, \\ldots, n-1\\}$. Putting the answer back into $a = nq + r$ catches each slip.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "The Mathematics of Remainders",
  content: `Division does not always come out even. When $17$ is divided by $5$, the result is $3$ with $2$ left over. That leftover — the remainder — is not a loose end to discard. It carries information about the relationship between the two numbers, and an entire branch of arithmetic is built around extracting and using it.`
}

// FAQ pass: cut seven case-A questions whose own h2s answer them (what is
// modulo, range of remainders, congruence, its properties, clock analogy,
// modulo-and-divisibility, why modulo matters), the divisibility-rules
// question (owned by /arithmetic/divisibility/rules) and the Euclidean
// algorithm question (owned by /arithmetic/divisibility/gcd). Kept four
// buried-content questions, three of them extended.
// FAQ pass 2026-10-31: kept the four questions; the even/odd answer now says
// "non-negative" for the last-digit claim and points to The Range of
// Remainders (section 4), where parity and last digits are. Added mod 0 (one
// paragraph under Edge Cases), the ISBN X (fact box under The Range of
// Remainders), 24 mod 12 (pitfall under The Clock Analogy) and Friday the
// 13th (fact box under The Clock Analogy).
const faqQuestions = {
  obj1: {
    question: "What is the difference between mod and % operators?",
    answer: "Mathematical notation writes a mod n; most programming languages write a % n. For positive integers the two agree completely. For negative operands they can disagree: -7 % 3 gives 2 in Python but -1 in C and JavaScript, because languages differ over whether the result follows the divisor's sign. The details are covered in [modulo with negative numbers](!/arithmetic/modulo/negative-numbers).",
    sectionId: "2"
  },
  obj2: {
    question: "How do you test if a number is even or odd using modulo?",
    answer: "A number is even if n mod 2 = 0, and odd if n mod 2 = 1 — evenness is exact divisibility by 2, so the remainder decides. Similarly, for a non-negative number n mod 10 gives the last digit, and n mod 100 gives the last two digits.",
    sectionId: "4"
  },
  obj3: {
    question: "What is a congruence class?",
    answer: "A congruence class (also called a residue class) modulo n is the set of all integers sharing the same remainder when divided by n. For n = 3, the integers partition into three classes: multiples of 3 (remainder 0), those with remainder 1, and those with remainder 2. Every integer belongs to exactly one class.",
    sectionId: "5"
  },
  obj4: {
    question: "What is the difference between a mod n and a ≡ b (mod n)?",
    answer: "a mod n is an operation that produces a number: the remainder. a ≡ b (mod n) is a relationship stating that a and b leave the same remainder when divided by n. The first computes a value, the second asserts a fact — 17 mod 5 = 2 is a computation, while 17 ≡ 2 (mod 5) is a true statement about two numbers.",
    sectionId: "2"
  },
  obj5: {
    question: "What is a number mod 0?",
    answer: "It is undefined. Division by zero has no meaning, and the division equation cannot pin down a remainder either: $a = 0 \\cdot q + a$ holds for every $q$, so the quotient is not unique, and no remainder can satisfy $0 \\leq r < 0$. In code, Python and Java stop with an error, and JavaScript returns NaN. The smallest allowed modulus is $1$, and $a \\bmod 1 = 0$ for every integer $a$.",
    sectionId: "61"
  },
  obj6: {
    question: "Why do some ISBNs end in X?",
    answer: "Because the check character can need the value $10$. A 10-digit ISBN is valid when $10d_1 + 9d_2 + \\ldots + 1 \\cdot d_{10}$ is divisible by $11$, so the last character is whichever value from $0$ to $10$ makes that happen. A single digit place holds only $0$ to $9$, so $10$ is written X. Because $11$ is prime, any single wrong digit, and any swap of two different digits, breaks the check.",
    sectionId: "4"
  },
  obj7: {
    question: "Is 24 mod 12 equal to 12 or 0?",
    answer: "It is $0$. Since $24 = 12 \\cdot 2 + 0$, nothing is left after two full turns, and a remainder modulo $12$ must lie in $\\{0, 1, \\ldots, 11\\}$, so $12$ is never a possible answer. The dial shows 12 at that position only because everyday clocks have no 0; in modulo arithmetic the top of the dial is the remainder $0$, and $36 \\bmod 12 = 0$ as well.",
    sectionId: "7"
  },
  obj8: {
    question: "Does the 13th of the month fall on a Friday more often than on other days?",
    answer: "Yes, slightly. The Gregorian calendar repeats every $400$ years: $146{,}097$ days, exactly $20{,}871$ weeks, so the weekday pattern comes back unchanged forever. The cycle holds $4800$ thirteenths, which is not a multiple of $7$, so the weekdays cannot share them equally. The count is Friday $688$, Sunday and Wednesday $687$, Monday and Tuesday $685$, Thursday and Saturday $684$.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Modulo Operation",
    "description": "Master the modulo operation: definition, notation, congruence, divisibility connection, clock arithmetic analogy. Learn how remainders partition integers into congruence classes.",
    "url": "https://www.learnmathclass.com/arithmetic/modulo",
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
      "name": "Modulo Operation"
    },
    "teaches": [
      "Definition of modulo as remainder after division",
      "Mathematical and programming notation",
      "Connection between modulo and divisibility",
      "Range of remainders for a given divisor",
      "Congruence and its properties",
      "Clock arithmetic analogy",
      "Applications in divisibility testing and computing",
      "Subtree navigation map"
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
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const prStyle = { primary: '#06357A', secondary: '#2563EB', result: '#FDE7C8', resultStroke: '#B45309', fill: '#FDE7C8', stroke: '#B45309', text: '#1E3A5F', textMuted: '#64748B', neutral: '#64748B', border: '#5A7299', negation: '#C0392B' };
  const mlMod47 = { kind: 'single-track', range: [0, 50], step: 5, target: 47, mode: 'remainder', style: prStyle, info: { lines: [
    { kind: 'formula', text: '47 = 5 · 9 + 2' }, { kind: 'separator' },
    { kind: 'note', text: '47 ÷ 5 = 9.4, keep 9' }, { kind: 'note', text: '9 jumps of 5 reach 45' }, { kind: 'formula', text: '47 mod 5 = 2', role: 'result' }] } };
  const conceptIntroFigures = {
    clockTable: ciClockTable,
  };

  const demoUnits = {
    wrap: demoUnitFrame({
      svg: modPieWheelDiagrams.running,
      caption: 'Counting round a wheel of 6: the remainder is the slot you land on',
      text: 'The integers 1, 2, 3, &#8230; are placed one after another round a wheel with six slots, so 6 lands back on slot 0, 7 on slot 1, and every number lands on the slot equal to its remainder on division by 6. That slot is a mod 6. Count round the wheel for any modulus on the',
      href: '/arithmetic/visual-tools/modular-wheel',
      linkText: 'modular arithmetic wheel',
    }),
    range: demoUnitFrame({
      svg: modPieWheelDiagrams.summary,
      caption: 'Six slots, six possible remainders: 0 to 5',
      text: 'The wheel has exactly six slots and every integer lands in one of them, so there are exactly six possible remainders mod 6, from 0 to 5, and none can equal 6 itself: that would be slot 0 again. The slots are the complete set of residues. Change the modulus and count the slots on the',
      href: '/arithmetic/visual-tools/modular-wheel',
      linkText: 'modular arithmetic wheel',
    }),
    congruence: demoUnitFrame({
      svg: modPieWheelDiagrams.classDetail,
      caption: 'One slot holds 3, 9, 15, &#8230;: a congruence class',
      text: 'Every number that lands in the same slot shares the same remainder, and those numbers are congruent modulo 6: the slot is the congruence class, and 3 &#8801; 9 &#8801; 15 (mod 6) is the statement that they sit together. Congruence is equality of slots. Highlight a class and read its members on the',
      href: '/arithmetic/visual-tools/modular-wheel',
      linkText: 'modular arithmetic wheel',
    }),
    mod47: demoUnitFrame({
      svg: renderMultiplesLine(mlMod47),
      caption: 'Finding 47 mod 5 on a number line',
      text: 'Jumps of 5 from 0 land on 5, 10, 15, &#8230;, 45. A tenth jump would reach 50, past 47, so only 9 jumps fit: that is the integer part of 47 &#247; 5 = 9.4. The nearest multiple of 5 at or below 47 is 9 &#183; 5 = 45, and the gap from 45 to 47 is the remainder: 47 mod 5 = 2.',
    }),
  };

  const moduloDivisibilityCases = {
    prefaceTitle: 'Two sides of the same coin',
    preface: 'Divisibility asks whether one integer divides another exactly. Modulo computes the evidence: the remainder answers the question.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Divisibility is the yes-or-no question; modulo is the tool that answers it and, when the answer is no, quantifies the shortfall.',
    parent: {
      kicker: 'Modulo and divisibility',
      formula: '$a \\bmod n$',
      splitBy: 'whether the remainder is $0$',
    },
    cases: [
      {
        id: 'divides', condition: '$a \\bmod n = 0$',
        count: { n: '✓' },
        headline: '$n$ divides $a$',
        desc: 'the remainder vanishes: $n$ divides $a$ with nothing left over',
        formula: '$n \\mid a$',
        example: '$24 \\bmod 6 = 0$, so $6 \\mid 24$',
      },
      {
        id: 'not-divides', condition: '$a \\bmod n \\neq 0$',
        count: { n: '✗' },
        headline: '$n$ does not divide $a$',
        desc: 'the remainder is positive and tells by how much the division misses',
        formula: '$n \\nmid a$',
        example: '$25 \\bmod 6 = 1$, so $6 \\nmid 25$',
      },
    ],
  };

  // MistakeFix batch 8, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-the-decimal-part-as-the-remainder', name: `Reading the decimal part as the remainder`, errorAt: 0,
        what: `A calculator divides $47$ by $5$ and shows $9.4$. The digits after the decimal point are read off as the remainder, as if $9.4$ meant "$9$ remainder $4$".`,
        wrong: [`$47 \\div 5 = 9.4$, so $47 \\bmod 5 = 4$.`],
        right: [`Keep the integer part $9$, multiply back, $9 \\times 5 = 45$, and subtract, $47 - 45 = 2$. So $47 \\bmod 5 = 2$, and indeed $47 = 5 \\cdot 9 + 2$.`],
        why: `"$9$ remainder $4$" and $9.4$ look alike, and the decimal point is read as a separator between quotient and remainder. The decimal part is a fraction of the divisor: $0.4$ of $5$ is $2$.`,
        check: `Put the answer into the division equation. $5 \\cdot 9 + 4 = 49$, not $47$, so $4$ cannot be the remainder; $5 \\cdot 9 + 2 = 47$ confirms $2$.` },
      { id: 'giving-the-quotient-instead-of-the-remainder', name: `Giving the quotient instead of the remainder`, errorAt: 0,
        what: `When the dividend is smaller than the divisor, the divisor fits zero times, and that $0$ is given as the answer. The $0$ is the quotient; modulo asks for the remainder.`,
        wrong: [`$10$ goes into $3$ zero times, so $3 \\bmod 10 = 0$.`],
        right: [`$3 = 10 \\cdot 0 + 3$ with $0 \\leq 3 < 10$, so the quotient is $0$ and the remainder is $3$. So $3 \\bmod 10 = 3$.`],
        why: `The first number found in a division is how many times the divisor fits, and "zero times" feels like the end of the work.`,
        check: `A remainder of $0$ means that $n$ divides $a$. Since $10 \\nmid 3$, the answer cannot be $0$. More generally, if $0 \\leq a < n$, then $a \\bmod n = a$.` },
      { id: 'confusing-mod-with-congruence', name: `Confusing mod with congruence`, errorAt: 0,
        what: `Any number congruent to $a$ modulo $n$ is given as the value of $a \\bmod n$. The congruence $a \\equiv b \\pmod{n}$ holds for many values of $b$, but the operation $a \\bmod n$ returns exactly one number.`,
        wrong: [`$17 - 7 = 10$ is divisible by $5$, so $17 \\equiv 7 \\pmod{5}$, and therefore $17 \\bmod 5 = 7$.`],
        right: [`$17 = 5 \\cdot 3 + 2$ with $0 \\leq 2 < 5$, so $17 \\bmod 5 = 2$. The congruence $17 \\equiv 7 \\pmod{5}$ is also true, because $7 \\bmod 5 = 2$ as well: both numbers land on the remainder $2$.`],
        why: `Both use the word "mod", and $17 \\equiv 7 \\pmod{5}$ read aloud sounds almost like "$17$ mod $5$ is $7$".`,
        check: `The value of $a \\bmod n$ must lie in $\\{0, 1, \\ldots, n-1\\}$. For $n = 5$ that set is $\\{0, 1, 2, 3, 4\\}$, and $7$ is not in it.` },
      { id: 'writing-the-modulus-instead-of-0', name: `Writing the modulus instead of 0`, errorAt: 0,
        what: `A clock face has $12$ at the top, so a count that lands exactly on the top of the dial is given as $12$. In modulo arithmetic that position is the remainder $0$.`,
        wrong: [`At hour $24$ the hour hand points at $12$, so $24 \\bmod 12 = 12$.`],
        right: [`$24 = 12 \\cdot 2 + 0$, so $24 \\bmod 12 = 0$. The remainder set for $n = 12$ is $\\{0, 1, \\ldots, 11\\}$, and the dial's $12$ stands in for $0$.`],
        why: `Everyday clocks never show $0$, and the label on the dial is taken as the remainder.`,
        check: `A remainder is always less than the modulus. An answer equal to $n$ means one more complete copy of $n$ can still be taken away.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'example', label: 'Example', kind: 'example' },
    ],
    rows: [
      { name: 'Division equation', formula: '$a = n \\cdot q + r, \\qquad 0 \\leq r < n$', example: '$17 = 5 \\cdot 3 + 2$, so $17 \\bmod 5 = 2$',
        sub: 'Modulo returns the remainder $r$ of this equation, as [what modulo is](!#1) explains.' },
      { name: 'Modulo and divisibility', formula: '$a \\bmod n = 0$ exactly when $n \\mid a$', example: '$24 \\bmod 6 = 0$ and $6 \\mid 24$',
        sub: 'A zero remainder means exact division, and a nonzero one says by how much the division misses ([modulo and divisibility](!#3)).' },
      { name: 'Range of remainders', formula: '$a \\bmod n$ is one of $0, 1, 2, \\ldots, n - 1$', example: '$347 \\bmod 10 = 7$',
        sub: 'Exactly $n$ possible values, never $n$ itself, as [the range of remainders](!#4) shows.' },
      { name: 'Computing a remainder', formula: '$\\displaystyle a \\bmod n = a - n \\cdot \\left\\lfloor \\frac{a}{n} \\right\\rfloor$', example: '$47 \\bmod 5 = 47 - 5 \\cdot 9 = 2$',
        sub: 'Divide, keep the integer part, multiply back and subtract, the steps of [how to compute a remainder](!#51).' },
      { name: 'Edge cases', formula: '$a \\bmod n = a$ for $0 \\leq a < n$, and $a \\bmod 1 = 0$', example: '$3 \\bmod 10 = 3$',
        sub: 'A number already below $n$ needs no reduction, while $a \\bmod 0$ is undefined, as [the edge cases](!#61) explain.' },
      { name: 'Congruence', formula: '$a \\equiv b \\pmod{n}$ means $a \\bmod n = b \\bmod n$', example: '$17 \\equiv 5 \\pmod{12}$',
        sub: 'Two numbers with the same remainder; [congruence](!#5) is a statement about them, not an operation.' },
      { name: 'Difference test', formula: '$a \\equiv b \\pmod{n}$ exactly when $n \\mid (a - b)$', example: '$23 - 2 = 21$ and $7 \\mid 21$, so $23 \\equiv 2 \\pmod{7}$',
        sub: 'An equivalent way to test a congruence through the difference, also from [congruence](!#5).' },
      { name: 'Reflexive and symmetric', formula: '$a \\equiv a$, and $a \\equiv b$ gives $b \\equiv a \\pmod{n}$', example: '$17 \\equiv 5$ and $5 \\equiv 17 \\pmod{12}$',
        sub: 'Congruence behaves like equality: $a - a = 0$ is divisible by $n$, and so is $b - a$ when $a - b$ is, as [the properties of congruence](!#6) show.' },
      { name: 'Transitive', formula: '$a \\equiv b$ and $b \\equiv c$ give $a \\equiv c \\pmod{n}$', example: 'modulo $3$: three classes, with remainders $0$, $1$ and $2$',
        sub: 'With the other two properties it splits the integers into congruence classes, as [the properties of congruence](!#6) explain.' },
    ],
  };

  // SpecialCases 2026-11-08: "Where the modulo rule changes" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$a = n \\cdot q + r, \\quad 0 \\leq r < n$', say: '$a \\bmod n = r$' },
    cases: [
      { when: '$0 \\leq a < n$', tag: 'no reduction', rule: '$a \\bmod n = a$', examples: '$3 \\bmod 10 = 3$, $0 \\bmod 5 = 0$, $6 \\bmod 7 = 6$',
        why: 'The divisor fits zero times: $a = n \\cdot 0 + a$.',
        more: 'The quotient says $n$ is too large to fit even once; the remainder says how much of $a$ is left over.' },
      { when: '$n = 1$', tag: 'always 0', rule: '$a \\bmod 1 = 0$', examples: 'for any integer $a$',
        why: 'Every integer is a multiple of $1$.',
        more: 'The remainder set $\\{0, 1, \\ldots, n-1\\}$ collapses to $\\{0\\}$.' },
      { when: '$n = 0$', tag: 'undefined', tone: 'stop', rule: '$a \\bmod 0$ is undefined', examples: 'in programming, $a \\% \\; 0$ has no valid result',
        why: 'Division by zero has no meaning.',
        more: 'Every $q$ satisfies $a = 0 \\cdot q + r$ with $r = a$, so the quotient is not unique, and no remainder can satisfy $0 \\leq r < 0$.' },
    ],
  };

  // Procedure rollout 2026-11-14: Computing a remainder, step by step (obj51).
  const remainderSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$47 \\bmod 5$',
      rows: [
        { step: 'Divide $a$ by $n$', example: '$47 \\div 5 = 9.4$' },
        { step: 'Keep the integer part of the quotient', example: '$9$' },
        { step: 'Multiply back by $n$', stepSub: 'The largest multiple of $n$ that fits', example: '$9 \\times 5 = 45$' },
        { step: 'Subtract from $a$', stepSub: 'The leftover is the remainder', example: '$47 - 45 = 2$' },
      ],
    },
  };

return {
  props:{
    pageTheorems,
    remainderSteps,
    specialCasesData,
    formulaSummaryData,
    pitfallData,
    moduloDivisibilityCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj1Table,
    obj4Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Modulo: Remainders, Congruence & Clock Arithmetic | Learn Math Class",
      description: "Master the modulo operation: definition, notation, congruence, divisibility connection, clock arithmetic analogy. Learn how remainders partition integers into congruence classes.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/modulo",
      name: "Modulo Operation"
    },
  }
}
   }




const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function ModuloPage({ pageTheorems, remainderSteps, specialCasesData, formulaSummaryData, pitfallData,moduloDivisibilityCases, seoData, sectionsContent, introContent, obj1Table, obj4Table, obj7Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `It is 9 o'clock. What time will it be in 17 hours?`,
        content: [
          `Counting on goes past 12 and starts again. From 12 o'clock that is $9 + 17 = 26$ hours, which is two full turns of the clock and then $2$ hours more: 2 o'clock. The full turns do not matter — only what is left over after them.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Every count of hours lands on the clock at what is left after removing full turns of 12.`,
        content: [
          ciTable('clockTable'),
          `The clock remembers only the leftover. A count that is an exact number of turns, like $36$, lands back on 12 — a leftover of $0$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Removing whole groups and keeping the leftover is division with remainder.`,
        content: [
          `The answer comes from the division equation that connects any integer $a$ to a divisor $n$:`,
          <Theorem key={'thm-integer-division-with-remainder'} id="integer-division-with-remainder" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `The integer $q$ is the quotient — how many complete copies of $n$ fit inside $a$. The integer $r$ is the remainder — what remains after those copies are removed. Modulo gives $r$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `For integers $a$ and $n > 0$, $a \\bmod n$ is the [remainder](!/arithmetic/definitions#remainder) left when $a$ is divided by $n$: the $r$ in $a = n \\cdot q + r$ with $0 \\leq r < n$.`,
        formula: [
          `The modulo operation takes two integers and returns the remainder of their division. Given integers $a$ and $n$ (with $n > 0$), "$a \\bmod n$" answers one question: what is left over when $a$ is divided by $n$?`,
        ],
        footer: `So $26 \\bmod 12 = 2$, and 9 o'clock plus 17 hours is 2 o'clock.`,
      },
      {
        id: 'kind',
        lead: `Modulo is an operation, like + or ×: two numbers in, one number out.`,
        content: [
          `The expression $17 \\bmod 5 = 2$ because $17 = 5 \\cdot 3 + 2$. Three complete groups of $5$ account for $15$, leaving $2$.`,
          `The expression $23 \\bmod 7 = 2$ because $23 = 7 \\cdot 3 + 2$. Three complete groups of $7$ account for $21$, leaving $2$.`,
          `The expression $12 \\bmod 4 = 0$ because $12 = 4 \\cdot 3 + 0$. The division is exact — nothing remains.`,
          <DiagramFrame
            key={'feature-matrix-modulo-what-is-modulo-matrix'}
            id="modulo-what-is-modulo-matrix"
            title="What is Modulo?"
            source="/arithmetic/modulo"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
          <div key={'unit-wrap'} dangerouslySetInnerHTML={{ __html: demoUnits.wrap }} />,
          `Modulo is the arithmetic of the slot, not of the number.`,
        ],
      },
      {
        id: 'caveat',
        lead: `For positive numbers the answer is always between 0 and n − 1; for negative numbers two conventions give different answers.`,
        content: `$(-7) \\bmod 3$ comes out as $-1$ under one convention and $2$ under the other, and programming languages disagree about which to use. The difference is explained in [negative dividends](!/arithmetic/modulo#71).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, modulo and divisibility, the range of remainders, computing a remainder, edge cases, negative dividends, congruence and its properties, the clock analogy, and why modulo matters.`,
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
    {
        id:'2',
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
            sheet={arithmeticNotationSheet}
            current={'/arithmetic/modulo'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-remainder-zero-iff-divides'} id="remainder-zero-iff-divides" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <DiagramFrame
            key={'obj3-diagram'}
            id="modulo-divisibility-cases"
            title="Modulo and divisibility: is the remainder zero?"
            source="/arithmetic/modulo"
          >
            <CaseSplit data={moduloDivisibilityCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-remainder-range'} id="remainder-range" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <DiagramFrame
            key={'feature-matrix-modulo-range-remainders-matrix'}
            id="modulo-range-remainders-matrix"
            title="The Range of Remainders"
            source="/arithmetic/modulo"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
                  <div key={'unit-range'} dangerouslySetInnerHTML={{ __html: demoUnits.range }} />,
          `Whatever the size of a, its remainder is one of these few values.`,
        ]
    },
     {
        id:'51',
        title:sectionsContent.obj51.title,
        link:sectionsContent.obj51.link,
        content:[
          sectionsContent.obj51.content,
          <DiagramFrame
            key={'obj51-procedure'}
            id="compute-remainder-steps"
            title="Computing a remainder, step by step"
            source="/arithmetic/modulo"
            before={"The four moves on the first example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={remainderSteps} variant="worked" />
          </DiagramFrame>,
                  <div key={'unit-mod47'} dangerouslySetInnerHTML={{ __html: demoUnits.mod47 }} />,
          `The remainder is always the gap to the last multiple at or below a, so it stays between 0 and 4.`,
        ]
    },
     {
        id:'61',
        title:sectionsContent.obj61.title,
        link:sectionsContent.obj61.link,
        content:[
          sectionsContent.obj61.content,
          <DiagramFrame
            key={'special-cases-modulo-edge-cases'}
            id="modulo-edge-cases"
            title="Where the modulo rule changes"
            source="/arithmetic/modulo"
            related={false}
            before={"One row per edge case of $a \\bmod n$. Click a row for the reason behind it."}
            after={"Each row is the division equation $a = n \\cdot q + r$ read at an extreme value of $a$ or $n$."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
        ]
    },
     {
        id:'71',
        title:sectionsContent.obj71.title,
        link:sectionsContent.obj71.link,
        content:[
          sectionsContent.obj71.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-congruence-difference-test'} id="congruence-difference-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
                  <div key={'unit-congruence'} dangerouslySetInnerHTML={{ __html: demoUnits.congruence }} />,
          `The properties in the next section are the rules of working with slots instead of numbers.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-congruence-equivalence'} id="congruence-equivalence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[punchline:Congruence mod $n$ behaves like equality and sorts every integer into exactly one of $n$ remainder classes.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-adding-multiple-keeps-remainder'} id="adding-multiple-keeps-remainder" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <DiagramFrame
            key={'feature-matrix-modulo-clock-analogy-matrix'}
            id="modulo-clock-analogy-matrix"
            title="The Clock Analogy"
            source="/arithmetic/modulo"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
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
            id="modulo-formula-summary"
            title="Modulo formulas"
            source="/arithmetic/modulo"
            related={false}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
            id="modulo-pitfalls"
            title="Common pitfalls with remainders"
            source="/arithmetic/modulo"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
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
            key={'concept-map-modulo-related-sections'}
            id="modulo-related-sections"
            title="Related Sections"
            source="/arithmetic/modulo"
            related={false}
          >
            <ConceptMap data={cm_moduloRelated} variant="hub" />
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
            key={'feature-matrix-modulo-summary-map-modulo-subtree-matrix'}
            id="modulo-summary-map-modulo-subtree-matrix"
            title="Summary: A Map of the Modulo Subtree"
            source="/arithmetic/modulo"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
        title:`Modulo FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
     showSecondaryNav={true}
         secondaryNavMode="children"  // or "siblings"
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