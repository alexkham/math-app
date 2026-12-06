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

//   const keyWords = [
//   "modular arithmetic",
//   "modular addition",
//   "modular subtraction",
//   "modular multiplication",
//   "modular exponentiation",
//   "mod arithmetic operations",
//   "clock arithmetic",
//   "last digit problems",
//   "power cycles modulo",
//   "congruence arithmetic",
//   "day of week calculation",
//   "divisibility rules modular",
//   "reduce before operate",
//   "modular division inverse",
//   "wrap around arithmetic"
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

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Congruence](!/arithmetic/definitions#congruence) — the equivalence relation that makes modular operations valid
// - [Modulus](!/arithmetic/definitions#modulus) — the fixed divisor defining the arithmetic system
// - [Remainder](!/arithmetic/definitions#remainder) — every operation reduces results back to the remainder set
// - [Residue Class](!/arithmetic/definitions#residue_class) — modular arithmetic operates on classes, not individual integers`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
//   link: '',
// },

//     obj1: {
//   title: `Operating Within a Modulus`,
//   content: `Standard arithmetic works on the full number line — results can grow without bound. Modular arithmetic restricts the playing field. Every number is reduced to one of $n$ possible remainders, and every operation stays within that set.

// Add $9 + 7$ in ordinary arithmetic and the answer is $16$. Add $9 + 7$ modulo $10$ and the answer is $6$ — the sum wraps past $9$ and cycles back. The number $16$ and the number $6$ are different on the number line, but they are the same in the world of $\\bmod 10$.

// The mental model is a clock with $n$ hours. On a $10$-hour clock, moving $7$ steps forward from $9$ lands on $6$, not $16$. On a $12$-hour clock, $10 + 5 = 3$, not $15$. The numbers wrap around whenever they reach the modulus.

// This wrap-around is not an approximation or a shortcut — it is a self-contained arithmetic system with its own rules, and those rules are precise enough to produce exact answers to problems that would be impractical to solve on the full number line.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj2: {
//   title: `The Core Principle`,
//   content: `The power of modular arithmetic comes from one fact: reducing numbers before, during, or after an operation all produce the same final remainder.

// This means large numbers can be replaced by their remainders at any stage of a calculation without affecting the outcome. The formal statement: if $a \\equiv a' \\pmod{n}$ and $b \\equiv b' \\pmod{n}$, then:

// $$a + b \\equiv a' + b' \\pmod{n}$$

// $$a - b \\equiv a' - b' \\pmod{n}$$

// $$a \\cdot b \\equiv a' \\cdot b' \\pmod{n}$$

// In words: replacing any number with a congruent one does not change the remainder of the result. The product $89 \\times 76$ modulo $9$ does not require computing $6{,}764$ first — replacing $89$ with $8$ and $76$ with $4$ gives $32$, and $32 \\bmod 9 = 5$. The answer is the same either way.

// This principle is what makes modular arithmetic practical. Without it, every computation would require handling the full-size numbers and reducing only at the end.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj3: {
//   title: `Addition`,
//   content: `Modular addition reduces each operand, adds the results, and reduces once more if the sum reaches or exceeds $n$:

// $$(a + b) \\bmod n = ((a \\bmod n) + (b \\bmod n)) \\bmod n$$

// For $(47 + 38) \\bmod 10$: reduce $47$ to $7$ and $38$ to $8$. Add: $7 + 8 = 15$. Reduce: $15 \\bmod 10 = 5$.

// For $(123 + 456) \\bmod 7$: reduce $123$ to $4$ and $456$ to $1$. Add: $4 + 1 = 5$. Since $5 < 7$, no further reduction is needed.

// The final reduction is necessary because the sum of two remainders can reach as high as $2(n - 1)$. For $\\bmod 10$, the largest possible intermediate sum is $9 + 9 = 18$, which still needs one more reduction. But it can never reach $2n$, so a single reduction always suffices.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj4: {
//   title: `Subtraction`,
//   content: `Modular subtraction follows the same reduce-operate-reduce pattern, with one wrinkle: the intermediate result may be negative.

// $$(a - b) \\bmod n = ((a \\bmod n) - (b \\bmod n)) \\bmod n$$

// For $(23 - 47) \\bmod 10$: reduce $23$ to $3$ and $47$ to $7$. Subtract: $3 - 7 = -4$. The result is negative, so add $n$: $-4 + 10 = 6$.

// The alternative is to compute the full subtraction first: $23 - 47 = -24$, then $-24 \\bmod 10 = 6$ (using the floored convention). Either route gives $6$.

// The negative intermediate result is not an error — it reflects a position on the number cycle that has wrapped past zero in the backward direction. Adding $n$ translates it to its equivalent position in $\\{0, 1, \\ldots, n-1\\}$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj5: {
//   title: `Multiplication`,
//   content: `Modular multiplication reduces each factor, multiplies the remainders, and reduces the product:

// $$(a \\cdot b) \\bmod n = ((a \\bmod n) \\cdot (b \\bmod n)) \\bmod n$$

// For $(23 \\cdot 17) \\bmod 5$: reduce $23$ to $3$ and $17$ to $2$. Multiply: $3 \\cdot 2 = 6$. Reduce: $6 \\bmod 5 = 1$.

// For $(89 \\cdot 76) \\bmod 9$: reduce $89$ to $8$ and $76$ to $4$. Multiply: $8 \\cdot 4 = 32$. Reduce: $32 \\bmod 9 = 5$.

// The savings are dramatic for large numbers. The product $89 \\times 76 = 6{,}764$ is never needed — the same answer emerges from the product $8 \\times 4 = 32$, a computation simple enough to do mentally.

// The principle chains through multiple factors. For $(13 \\cdot 17 \\cdot 19) \\bmod 5$: reduce to $3 \\cdot 2 \\cdot 4 = 24$, then $24 \\bmod 5 = 4$. Reduce at every step to keep the numbers small.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     // obj6:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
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


//     obj6: {
//   title: `Powers`,
//   content: `Computing $a^k \\bmod n$ by first calculating $a^k$ and then reducing is impractical — the intermediate number grows exponentially. Instead, reduce after every multiplication.

// For $7^4 \\bmod 10$, build the [power](!/algebra/powers) step by step:

// $7^1 \\bmod 10 = 7$

// $7^2 = 7 \\cdot 7 = 49 \\to 49 \\bmod 10 = 9$

// $7^3 = 9 \\cdot 7 = 63 \\to 63 \\bmod 10 = 3$

// $7^4 = 3 \\cdot 7 = 21 \\to 21 \\bmod 10 = 1$

// The answer is $1$. The largest intermediate number was $63$ — far smaller than $7^4 = 2{,}401$.

// For $3^{10} \\bmod 7$:

// $3^1 = 3$, $3^2 = 9 \\to 2$, $3^3 = 6$, $3^4 = 18 \\to 4$, $3^5 = 12 \\to 5$, $3^6 = 15 \\to 1$.

// At $3^6$, the remainder returns to $1$. From here: $3^{10} = 3^6 \\cdot 3^4 \\equiv 1 \\cdot 4 = 4 \\pmod{7}$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj7: {
//   title: `Detecting Cycles in Powers`,
//   content: `Because $\\bmod n$ confines remainders to a finite set, the sequence of remainders $a^1, a^2, a^3, \\ldots \\bmod n$ must eventually repeat. Once a remainder reappears, the entire pattern cycles from that point forward.

// Powers of $2 \\bmod 7$ produce the sequence: $2, 4, 1, 2, 4, 1, 2, 4, 1, \\ldots$ The cycle $\\{2, 4, 1\\}$ has length $3$ and repeats indefinitely.

// To compute $2^{100} \\bmod 7$, divide the exponent by the cycle length: $100 = 3 \\cdot 33 + 1$. The remainder is $1$, so $2^{100}$ lands at the same position as $2^1$ in the cycle. The answer is $2$.

// Powers of $3 \\bmod 10$ cycle through $\\{3, 9, 7, 1\\}$ with length $4$. For $3^{75} \\bmod 10$: $75 = 4 \\cdot 18 + 3$, so $3^{75}$ matches $3^3 = 7$. The answer is $7$.

// The cycle always begins once the remainder $1$ appears (assuming it does), because $a^k \\equiv 1$ implies $a^{k+j} \\equiv a^j$ for any $j$ — the sequence restarts.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj8: {
//   title: `Why Division Is Different`,
//   content: `Addition, subtraction, and multiplication all pass through $\\bmod n$ cleanly. Division does not.

// Consider $12 \\div 4 = 3$. Working modulo $5$: $12 \\bmod 5 = 2$ and $4 \\bmod 5 = 4$. Dividing the remainders gives $\\frac{2}{4} = 0.5$ — not an integer, and certainly not $3 \\bmod 5 = 3$.

// The problem is that division undoes multiplication, but modular reduction discards information that division needs to recover. The product $4 \\cdot 3 = 12$ reduces to $2 \\bmod 5$, and knowing only $2$ and $4$ is not enough to reconstruct $3$ through ordinary division.

// Modular division requires a different tool: the modular inverse. The inverse of $b$ modulo $n$ is a number $b^{-1}$ such that $b \\cdot b^{-1} \\equiv 1 \\pmod{n}$. Dividing by $b$ then means multiplying by $b^{-1}$. Not every number has an inverse for every modulus — the theory belongs to number theory and is not covered here.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj9: {
//   title: `Last Digit Problems`,
//   content: `The last digit of any number is that number $\\bmod 10$. Finding the last digit of a large [power](!/algebra/powers) reduces to modular exponentiation with $n = 10$.

// Find the last digit of $7^{100}$. The powers of $7 \\bmod 10$ cycle: $7, 9, 3, 1, 7, 9, 3, 1, \\ldots$ with period $4$.

// Divide the exponent by the cycle length: $100 = 4 \\cdot 25 + 0$. A remainder of $0$ means the exponent aligns with the end of a full cycle — the position of $7^4$, whose last digit is $1$.

// Find the last digit of $3^{75}$. The powers of $3 \\bmod 10$ cycle: $3, 9, 7, 1$ with period $4$. Divide: $75 = 4 \\cdot 18 + 3$. The remainder $3$ points to the third position in the cycle: $7$.

// The method works for any base. Identify the cycle of last digits, find the exponent's position within that cycle, and read off the answer — no need to compute the full power.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


// obj10: {
//   title: `Clock Problems`,
//   content: `Time wraps around, making clock questions natural applications of modular arithmetic.

// A $12$-hour clock operates $\\bmod 12$. If it is $10{:}00$ now, what time will it be in $50$ hours? Compute $(10 + 50) \\bmod 12 = 60 \\bmod 12 = 0$. On a $12$-hour clock, a remainder of $0$ corresponds to $12{:}00$.

// A $24$-hour clock operates $\\bmod 24$. If it is $21{:}00$ (9 PM), what time will it be in $100$ hours? Compute $(21 + 100) \\bmod 24 = 121 \\bmod 24$. Divide: $121 = 24 \\cdot 5 + 1$. The answer is $1{:}00$ — one o'clock in the morning.

// The same logic handles backward calculations. If it is $3{:}00$ now, what time was it $20$ hours ago? Compute $(3 - 20) \\bmod 12 = -17 \\bmod 12$. Adding $24$ (two full cycles): $-17 + 24 = 7$. It was $7{:}00$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj11:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj12:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },
//     // obj13:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
//     //   link:'',
  
//     // },


//     obj11: {
//   title: `Day of Week Problems`,
//   content: `Days of the week cycle with period $7$, making them a $\\bmod 7$ system. Assign numbers: Sunday $= 0$, Monday $= 1$, Tuesday $= 2$, Wednesday $= 3$, Thursday $= 4$, Friday $= 5$, Saturday $= 6$.

// Today is Wednesday (day $3$). What day is it in $100$ days? Compute $(3 + 100) \\bmod 7 = 103 \\bmod 7$. Divide: $103 = 7 \\cdot 14 + 5$. Day $5$ is Friday.

// January $1$ is a Monday (day $1$). What day is March $15$? Count the days: $31$ (remaining in January) $+ 28$ (February) $+ 14$ (first $14$ days of March) $= 73$ days later. Compute $(1 + 73) \\bmod 7 = 74 \\bmod 7$. Divide: $74 = 7 \\cdot 10 + 4$. Day $4$ is Thursday.

// Larger spans work identically. What day is it $1{,}000$ days from a Tuesday (day $2$)? Compute $(2 + 1000) \\bmod 7 = 1002 \\bmod 7$. Divide: $1002 = 7 \\cdot 143 + 1$. Day $1$ is Monday.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj12: {
//   title: `Why Divisibility Rules Work`,
//   content: `The familiar [divisibility rules](!/arithmetic/divisibility/rules) are modular arithmetic in disguise. Each rule exploits a congruence property of $10$ — the base of our number system.

// The digit-sum rule for $9$ works because $10 \\equiv 1 \\pmod{9}$. Every [power](!/algebra/powers) of $10$ is congruent to $1$: $10^0 = 1$, $10^1 \\equiv 1$, $10^2 \\equiv 1$, and so on. A digit $d$ in the $k$th place contributes $d \\cdot 10^k \\equiv d \\cdot 1 = d \\pmod{9}$. The place value drops away, and only the digit itself matters. So the entire number is congruent to the sum of its digits modulo $9$.

// The rule for $3$ follows identically: $10 \\equiv 1 \\pmod{3}$, so the digit sum also determines divisibility by $3$.

// The alternating-sum rule for $11$ works because $10 \\equiv -1 \\pmod{11}$. Powers of $10$ alternate: $10^0 = 1$, $10^1 \\equiv -1$, $10^2 \\equiv 1$, $10^3 \\equiv -1$. Each digit's contribution alternates in sign depending on its position, producing the alternating sum.

// Every shortcut in the [divisibility rules](!/arithmetic/divisibility/rules) page traces back to a congruence property of $10$ modulo the divisor in question. Modular arithmetic is the engine; the rules are the user-facing controls.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// obj13: {
//   title: `Worked Examples`,
//   content: `Compute $(137 \\cdot 249) \\bmod 7$. Reduce: $137 \\bmod 7 = 4$ and $249 \\bmod 7 = 4$. Multiply: $4 \\cdot 4 = 16$. Reduce: $16 \\bmod 7 = 2$.

// Find the last two digits of $7^{50}$ (that is, $7^{50} \\bmod 100$). Compute powers step by step: $7^1 = 7$, $7^2 = 49$, $7^4 = 49^2 = 2401 \\to 1 \\bmod 100$. Since $7^4 \\equiv 1 \\pmod{100}$, and $50 = 4 \\cdot 12 + 2$, we get $7^{50} \\equiv 7^2 = 49 \\pmod{100}$. The last two digits are $49$.

// A meeting happens every $8$ days. Another happens every $12$ days. Both occur today. When do they next coincide? The answer is the LCM of $8$ and $12$, which is $24$ — but modular thinking frames it as: find the smallest $d > 0$ such that $d \\equiv 0 \\pmod{8}$ and $d \\equiv 0 \\pmod{12}$.

// Verify that $8{,}361$ is divisible by $9$. Digit sum: $8 + 3 + 6 + 1 = 18$, then $1 + 8 = 9$. Since $9 \\equiv 0 \\pmod 9$, the number is divisible by $9$. Confirm: $8361 = 9 \\cdot 929$.

// Simplify $(2^{50} + 3^{50}) \\bmod 5$. Powers of $2 \\bmod 5$ cycle $\\{2, 4, 3, 1\\}$ with period $4$. Since $50 = 4 \\cdot 12 + 2$, $2^{50} \\equiv 4 \\pmod{5}$. Powers of $3 \\bmod 5$ cycle $\\{3, 4, 2, 1\\}$ with period $4$. Since $50 = 4 \\cdot 12 + 2$, $3^{50} \\equiv 4 \\pmod{5}$. Sum: $4 + 4 = 8 \\to 8 \\bmod 5 = 3$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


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
//   title: "Arithmetic That Wraps Around",
//   content: `[Computing a remainder](!/arithmetic/modulo#51) answers a single question about a single number. Modular arithmetic goes further — it builds a complete system where addition, subtraction, multiplication, and exponentiation all operate within the confines of a fixed modulus. Numbers exceeding the range cycle back, and the arithmetic never leaves the set $\\{0, 1, 2, \\ldots, n-1\\}$.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is modular arithmetic?",
//     answer: "Modular arithmetic is a system where numbers wrap around after reaching a modulus n. All operations stay within the set {0, 1, 2, ..., n-1}. Like a 12-hour clock where 10 + 5 = 3 (not 15), numbers cycle back when they exceed the modulus."
//   },
//   obj2: {
//     question: "What is the core principle of modular arithmetic?",
//     answer: "Reducing numbers before, during, or after an operation produces the same final remainder. This means large numbers can be replaced by their remainders at any stage without affecting the outcome, making calculations with huge numbers practical."
//   },
//   obj3: {
//     question: "How do you add numbers in modular arithmetic?",
//     answer: "Reduce each operand mod n, add the results, then reduce again if the sum reaches or exceeds n. For (47 + 38) mod 10: reduce to 7 + 8 = 15, then 15 mod 10 = 5. The final reduction handles sums that exceed the modulus."
//   },
//   obj4: {
//     question: "How do you subtract in modular arithmetic?",
//     answer: "Reduce each operand, subtract, and if the result is negative, add n. For (23 - 47) mod 10: reduce to 3 - 7 = -4, then add 10 to get 6. The negative result represents wrapping backward past zero on the number cycle."
//   },
//   obj5: {
//     question: "How do you multiply in modular arithmetic?",
//     answer: "Reduce each factor mod n, multiply the remainders, then reduce the product. For (89 × 76) mod 9: reduce to 8 × 4 = 32, then 32 mod 9 = 5. This avoids computing the full product 6,764."
//   },
//   obj6: {
//     question: "How do you compute large powers modulo n?",
//     answer: "Reduce after every multiplication instead of computing the full power first. For 7⁴ mod 10: compute 7² = 49 → 9, then 9 × 7 = 63 → 3, then 3 × 7 = 21 → 1. The largest intermediate is 63, not 2,401."
//   },
//   obj7: {
//     question: "What are power cycles in modular arithmetic?",
//     answer: "Powers of any base mod n eventually repeat in a cycle. For 2^k mod 7, the cycle is {2, 4, 1} with period 3. To find 2¹⁰⁰ mod 7: divide 100 by 3 to get remainder 1, so 2¹⁰⁰ ≡ 2¹ = 2 (mod 7)."
//   },
//   obj8: {
//     question: "Why doesn't division work normally in modular arithmetic?",
//     answer: "Modular reduction discards information that division needs. Dividing remainders directly gives wrong answers. Instead, division requires the modular inverse: to divide by b, multiply by b⁻¹ where b·b⁻¹ ≡ 1 (mod n). Not every number has an inverse for every modulus."
//   },
//   obj9: {
//     question: "How do you find the last digit of a large power?",
//     answer: "The last digit is the number mod 10. Find the cycle of powers mod 10, then locate the exponent's position in that cycle. For 7¹⁰⁰: powers of 7 cycle {7,9,3,1} with period 4. Since 100 mod 4 = 0, the answer is 1 (position of 7⁴)."
//   },
//   obj10: {
//     question: "How do you solve clock problems with modular arithmetic?",
//     answer: "A 12-hour clock uses mod 12; a 24-hour clock uses mod 24. Add hours to current time and reduce. For 50 hours after 10:00: (10 + 50) mod 12 = 60 mod 12 = 0, which is 12:00. For backward calculations, subtract and add n if negative."
//   },
//   obj11: {
//     question: "How do you calculate day of the week using modulo?",
//     answer: "Days cycle mod 7. Assign Sunday = 0 through Saturday = 6. Add the number of days to the current day number and reduce mod 7. For 100 days after Wednesday (day 3): (3 + 100) mod 7 = 103 mod 7 = 5 = Friday."
//   },
//   obj12: {
//     question: "Why do divisibility rules work?",
//     answer: "Divisibility rules exploit congruence properties of 10. For divisibility by 9: since 10 ≡ 1 (mod 9), each digit contributes its face value regardless of position, making the digit sum determine divisibility. For 11: since 10 ≡ -1 (mod 11), positions alternate in sign."
//   },
//   obj13: {
//     question: "How do you find the last two digits of a power?",
//     answer: "The last two digits are the number mod 100. Find when the powers cycle mod 100. For 7⁵⁰ mod 100: since 7⁴ = 2401 ≡ 1 (mod 100), and 50 = 4×12 + 2, we get 7⁵⁰ ≡ 7² = 49 (mod 100). The last two digits are 49."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Modular Arithmetic",
//     "description": "Master modular arithmetic: addition, subtraction, multiplication, and exponentiation mod n. Solve last digit problems, clock calculations, and day of week questions with power cycles.",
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
//       "name": "Modular Arithmetic"
//     },
//     "teaches": [
//       "Modular addition, subtraction, and multiplication",
//       "The reduce-operate-reduce principle",
//       "Modular exponentiation with step-by-step reduction",
//       "Detecting and using power cycles",
//       "Solving last digit and last two digit problems",
//       "Clock and day of week calculations",
//       "Why divisibility rules work modularly"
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
//         "name": "Modular Arithmetic",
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
//       title: "Modular Arithmetic: Operations, Power Cycles & Applications | Learn Math Class",
//       description: "Master modular arithmetic: addition, subtraction, multiplication, and exponentiation mod n. Solve last digit problems, clock calculations, and day of week questions with power cycles.",
//       keywords: keyWords.join(", "),
//       url: "/arithmetic/modulo",
//       name: "Modular Arithmetic"
//     },
//   }
// }
//    }



// export default function OperationsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {
    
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
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//         ]
//     },
//     {
//         id:'12',
//         title:sectionsContent.obj12.title,
//         link:sectionsContent.obj12.link,
//         content:[
//           sectionsContent.obj12.content,
//         ]
//     },
//     {
//         id:'13',
//         title:sectionsContent.obj13.title,
//         link:sectionsContent.obj13.link,
//         content:[
//           sectionsContent.obj13.content,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo Operations</h1>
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



// tables-optimized: v4 | 2026-05-25 | 3 tables (obj7 aggregation, obj9 aggregation, obj14 summary capstone)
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
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import NumberLine from '@/app/components/page-components/rules/pictures/NumberLine'
import ModClock from '@/app/components/page-components/rules/pictures/ModClock'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Detecting Cycles in Powers"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Base a","features":[{"id":"c1","name":"Modulus n","type":"text"},{"id":"c2","name":"Cycle of aᵏ mod n (k = 1, 2, 3, …)","type":"text"},{"id":"c3","name":"Period","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"7","c2":"{2, 4, 1}","c3":"3"}},{"id":"r2","name":"3","values":{"c1":"7","c2":"{3, 2, 6, 4, 5, 1}","c3":"6"}},{"id":"r3","name":"2","values":{"c1":"5","c2":"{2, 4, 3, 1}","c3":"4"}},{"id":"r4","name":"3","values":{"c1":"5","c2":"{3, 4, 2, 1}","c3":"4"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Last Digit Problems"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Base last digit d","features":[{"id":"c1","name":"Cycle of dᵏ mod 10 (k = 1, 2, 3, …)","type":"text"},{"id":"c2","name":"Period","type":"text"}],"items":[{"id":"r1","name":"0","values":{"c1":"{0}","c2":"1"}},{"id":"r2","name":"1","values":{"c1":"{1}","c2":"1"}},{"id":"r3","name":"2","values":{"c1":"{2, 4, 8, 6}","c2":"4"}},{"id":"r4","name":"3","values":{"c1":"{3, 9, 7, 1}","c2":"4"}},{"id":"r5","name":"4","values":{"c1":"{4, 6}","c2":"2"}},{"id":"r6","name":"5","values":{"c1":"{5}","c2":"1"}},{"id":"r7","name":"6","values":{"c1":"{6}","c2":"1"}},{"id":"r8","name":"7","values":{"c1":"{7, 9, 3, 1}","c2":"4"}},{"id":"r9","name":"8","values":{"c1":"{8, 4, 2, 6}","c2":"4"}},{"id":"r10","name":"9","values":{"c1":"{9, 1}","c2":"2"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Do modular arithmetic", href: "/arithmetic/methods/modular-arithmetic", desc: "Find the remainder of a sum, product or power: reduce each number mod $n$ first, operate on the remainders, reduce again; use cycles for powers.", level: "composite", here: "#2" },
    ] },
    { title: "More arithmetic methods", items: [
      { skill: "Find the modulo of a negative number", href: "/arithmetic/methods/modulo-negative-numbers", desc: "Round the quotient down, not toward zero, so the remainder lands in $0, \\ldots, n - 1$: $(-38) \\bmod 7 = 4$ because $-38 = 7 \\cdot (-6) + 4$.", level: "composite" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/arithmetic/modulo/operations')

  const keyWords = [
  "modular arithmetic",
  "modular addition",
  "modular subtraction",
  "modular multiplication",
  "modular exponentiation",
  "mod arithmetic operations",
  "clock arithmetic",
  "last digit problems",
  "power cycles modulo",
  "congruence arithmetic",
  "day of week calculation",
  "divisibility rules modular",
  "reduce before operate",
  "modular division inverse",
  "wrap around arithmetic"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj7 — aggregation: power cycle examples across (base, modulus) pairs
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Base a</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Modulus n</th>
      <th style="${tableHeaders.aggregation}">Cycle of a<sup>k</sup> mod n &nbsp;(k = 1, 2, 3, …)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Period</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{2, 4, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3, 2, 6, 4, 5, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{2, 4, 3, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">{3, 4, 2, 1}</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">4</td>
    </tr>
  </tbody>
</table>
`

// obj9 — aggregation: last-digit cycles for every base 0–9
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Base last digit d</th>
      <th style="${tableHeaders.aggregation}">Cycle of d<sup>k</sup> mod 10 &nbsp;(k = 1, 2, 3, …)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Period</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{0}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{2, 4, 8, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3, 9, 7, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{4, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{5}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{7, 9, 3, 1}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{8, 4, 2, 6}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">9</td>
      <td style="padding: 12px 15px; color: #34495e;">{9, 1}</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">2</td>
    </tr>
  </tbody>
</table>
`

// obj14 — summary capstone: operations master reference
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 98%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Procedure</th>
      <th style="${tableHeaders.summary}">Compact formula</th>
      <th style="${tableHeaders.summary}">Worked example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduce each operand, add, reduce once more if the sum ≥ n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b) mod n = ((a mod n) + (b mod n)) mod n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(47 + 38) mod 10: &nbsp;7 + 8 = 15 → 15 mod 10 = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduce each operand, subtract; if the result is negative, add n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a − b) mod n = ((a mod n) − (b mod n)) mod n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(23 − 47) mod 10: &nbsp;3 − 7 = −4 → −4 + 10 = 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduce each factor, multiply, reduce the product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a · b) mod n = ((a mod n) · (b mod n)) mod n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(89 · 76) mod 9: &nbsp;8 · 4 = 32 → 32 mod 9 = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Exponentiation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">build the power one multiplication at a time, reducing after each step; detect the cycle once a remainder repeats</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>k</sup> mod n via repeated (· a) mod n; for large k, use exponent mod period</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">7<sup>4</sup> mod 10: &nbsp;7 → 9 → 3 → 1 &nbsp;(intermediates stay under 100)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
      <td style="padding: 12px 15px; color: #34495e;">does <em>not</em> pass through mod n directly; multiply by the modular inverse instead</td>
      <td style="padding: 12px 15px; color: #34495e;">a / b ≡ a · b<sup>−1</sup> (mod n), &nbsp;where b · b<sup>−1</sup> ≡ 1 (mod n)</td>
      <td style="padding: 12px 15px; color: #34495e;">the inverse b<sup>−1</sup> may not exist — depends on gcd(b, n); full treatment lies in number theory</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "Operating Within a Modulus") —
    // template E, widening. Running instance: four operations done ordinarily,
    // mod 10 and mod 12. Old obj1 text is kept in sectionsContent.obj1,
    // unused; its four passages and the within demo frame with its line are
    // carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciWrapTable = ciTableOpen(['operation', 'ordinary answer', 'mod 10', 'mod 12 (a clock)']) +
      ciRow(['9 + 7', '16', '6', '4']) +
      ciRow(['10 + 5', '15', '5', '3'], { shade: true }) +
      ciRow(['7 · 8', '56', '6', '8']) +
      ciRow(['3 − 8', '−5', '5', '7'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Congruence](!/arithmetic/definitions#congruence) — the equivalence relation that makes modular operations valid
- [Modulus](!/arithmetic/definitions#modulus) — the fixed divisor defining the arithmetic system
- [Remainder](!/arithmetic/definitions#remainder) — every operation reduces results back to the remainder set
- [Residue Class](!/arithmetic/definitions#residue_class) — modular arithmetic operates on classes, not individual integers`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},

    obj1: {
  title: `Operating Within a Modulus`,
  content: `Standard arithmetic works on the full number line — results can grow without bound. Modular arithmetic restricts the playing field. Every number is reduced to one of $n$ possible remainders, and every operation stays within that set.

Add $9 + 7$ in ordinary arithmetic and the answer is $16$. Add $9 + 7$ modulo $10$ and the answer is $6$ — the sum wraps past $9$ and cycles back. The number $16$ and the number $6$ are different on the number line, but they are the same in the world of $\\bmod 10$.

The mental model is a clock with $n$ hours. On a $10$-hour clock, moving $7$ steps forward from $9$ lands on $6$, not $16$. On a $12$-hour clock, $10 + 5 = 3$, not $15$. The numbers wrap around whenever they reach the modulus.

This wrap-around is not an approximation or a shortcut — it is a self-contained arithmetic system with its own rules, and those rules are precise enough to produce exact answers to problems that would be impractical to solve on the full number line.`,
  before: ``,
  after: ``,
  link: '',
},


obj2: {
  title: `The Core Principle`,
  content: `The power of modular arithmetic comes from one fact: reducing numbers before, during, or after an operation all produce the same final remainder.

This means large numbers can be replaced by their remainders at any stage of a calculation without affecting the outcome. The formal statement, in the [congruence notation](!/arithmetic/modulo#5) of the parent page: if $a \\equiv a' \\pmod{n}$ and $b \\equiv b' \\pmod{n}$, then:`,
  contentAfterRule1: `
In words: replacing any number with a congruent one does not change the remainder of the result. The product $89 \\times 76$ modulo $9$ does not require computing $6{,}764$ first — replacing $89$ with $8$ and $76$ with $4$ gives $32$, and $32 \\bmod 9 = 5$. The answer is the same either way.`,
  contentAfterRule1AfterRule2: `
This principle is what makes modular arithmetic practical. Without it, every computation would require handling the full-size numbers and reducing only at the end.`,
  before: ``,
  after: ``,
  link: '',
},


obj3: {
  title: `Addition`,
  content: `Modular addition reduces each operand, adds the results, and reduces once more if the sum reaches or exceeds $n$:

@academic[formula_callout:Addition
$$(a + b) \\bmod n = ((a \\bmod n) + (b \\bmod n)) \\bmod n$$]@

@academic[example:Example
For $(47 + 38) \\bmod 10$: reduce $47$ to $7$ and $38$ to $8$. Add: $7 + 8 = 15$. Reduce: $15 \\bmod 10 = 5$.]@

@academic[example:Example
For $(123 + 456) \\bmod 7$: reduce $123$ to $4$ and $456$ to $1$. Add: $4 + 1 = 5$. Since $5 < 7$, no further reduction is needed.]@

The final reduction is necessary because the sum of two remainders can reach as high as $2(n - 1)$. For $\\bmod 10$, the largest possible intermediate sum is $9 + 9 = 18$, which still needs one more reduction. But it can never reach $2n$, so a single reduction always suffices.`,
  before: ``,
  after: ``,
  link: '',
},


obj4: {
  title: `Subtraction`,
  content: `Modular subtraction follows the same reduce-operate-reduce pattern, with one wrinkle: the intermediate result may be negative.

@academic[formula_callout:Subtraction
$$(a - b) \\bmod n = ((a \\bmod n) - (b \\bmod n)) \\bmod n$$]@

@academic[example:Example
For $(23 - 47) \\bmod 10$: reduce $23$ to $3$ and $47$ to $7$. Subtract: $3 - 7 = -4$. The result is negative, so add $n$: $-4 + 10 = 6$.

The alternative is to compute the full subtraction first: $23 - 47 = -24$, then $-24 \\bmod 10 = 6$ (using the floored convention). Either route gives $6$.]@

@academic[pitfall,aside:true,width:35%:Ignoring the minus sign
Reducing $-24$ as if it were $24$ gives $-24 \\bmod 10 = 4$, yet $-24 - 4 = -28$ is not a multiple of $10$. Going down to $-30$ gives $-24 = 10 \\cdot (-3) + 6$, so the result is $6$.
[Read more](!#pitfall-ignoring-the-minus-sign)]@

The negative intermediate result is not an error — it reflects a position on the number cycle that has wrapped past zero in the backward direction. Adding $n$ translates it to its equivalent position in $\\{0, 1, \\ldots, n-1\\}$.`,
  before: ``,
  after: ``,
  link: '',
},


obj5: {
  title: `Multiplication`,
  content: `Modular multiplication reduces each factor, multiplies the remainders, and reduces the product:

@academic[formula_callout:Multiplication
$$(a \\cdot b) \\bmod n = ((a \\bmod n) \\cdot (b \\bmod n)) \\bmod n$$]@

@academic[example:Example
For $(23 \\cdot 17) \\bmod 5$: reduce $23$ to $3$ and $17$ to $2$. Multiply: $3 \\cdot 2 = 6$. Reduce: $6 \\bmod 5 = 1$.]@

@academic[example:Example
For $(89 \\cdot 76) \\bmod 9$: reduce $89$ to $8$ and $76$ to $4$. Multiply: $8 \\cdot 4 = 32$. Reduce: $32 \\bmod 9 = 5$.]@

The savings are dramatic for large numbers. The product $89 \\times 76 = 6{,}764$ is never needed — the same answer emerges from the product $8 \\times 4 = 32$, a computation simple enough to do mentally.

The principle chains through multiple factors. For $(13 \\cdot 17 \\cdot 19) \\bmod 5$: reduce to $3 \\cdot 2 \\cdot 4 = 24$, then $24 \\bmod 5 = 4$. Reduce at every step to keep the numbers small.`,
  before: ``,
  after: ``,
  link: '',
},

    obj6: {
  title: `Powers`,
  content: `Computing $a^k \\bmod n$ by first calculating $a^k$ and then reducing is impractical — the intermediate number grows exponentially. Instead, reduce after every multiplication.

@academic[example:Example
For $7^4 \\bmod 10$, build the [power](!/algebra/powers) step by step:

$7^1 \\bmod 10 = 7$

$7^2 = 7 \\cdot 7 = 49 \\to 49 \\bmod 10 = 9$

$7^3 = 9 \\cdot 7 = 63 \\to 63 \\bmod 10 = 3$

$7^4 = 3 \\cdot 7 = 21 \\to 21 \\bmod 10 = 1$

The answer is $1$.]@

The largest intermediate number was $63$ — far smaller than $7^4 = 2{,}401$.


The same power can be reached faster by squaring. Squaring $7$ gives $7^2 = 49 \\to 9$, and squaring again gives $7^4 = 9^2 = 81 \\to 1$: two multiplications instead of three. Each squaring doubles the exponent, so $a^{1024}$ takes only ten squarings, and any other power is a product of these squares, chosen by the binary digits of the exponent.

@academic[example:Example
For $3^{10} \\bmod 7$:

$3^1 = 3$, $3^2 = 9 \\to 2$, $3^3 = 6$, $3^4 = 18 \\to 4$, $3^5 = 12 \\to 5$, $3^6 = 15 \\to 1$.

At $3^6$, the remainder returns to $1$. From here: $3^{10} = 3^6 \\cdot 3^4 \\equiv 1 \\cdot 4 = 4 \\pmod{7}$.]@`,
  before: ``,
  after: ``,
  link: '',
},

obj7: {
  title: `Detecting Cycles in Powers`,
  content: ``,
  contentAfterRule3: `

Once a remainder reappears, the entire pattern cycles from that point forward.

Powers of $2 \\bmod 7$ produce the sequence: $2, 4, 1, 2, 4, 1, 2, 4, 1, \\ldots$ The cycle $\\{2, 4, 1\\}$ has length $3$ and repeats indefinitely.

@academic[example:Example
To compute $2^{100} \\bmod 7$, divide the exponent by the cycle length: $100 = 3 \\cdot 33 + 1$. The remainder is $1$, so $2^{100}$ lands at the same position as $2^1$ in the cycle. The answer is $2$.]@

@academic[pitfall,aside:true,width:35%:Reducing the exponent by the modulus
Reducing the exponent of $2^{100}$ modulo $7$ gives $100 \\bmod 7 = 2$ and $2^2 = 4$. The powers repeat every $3$ steps, not every $7$: $100 \\bmod 3 = 1$, so $2^{100} \\bmod 7 = 2$.
[Read more](!#pitfall-reducing-the-exponent-by-the-modulus)]@

@academic[example:Example
Powers of $3 \\bmod 10$ cycle through $\\{3, 9, 7, 1\\}$ with length $4$. For $3^{75} \\bmod 10$: $75 = 4 \\cdot 18 + 3$, so $3^{75}$ matches $3^3 = 7$. The answer is $7$.]@

The cycle always closes once the remainder $1$ appears (assuming it does), because $a^k \\equiv 1$ implies $a^{k+j} \\equiv a^j$ for any $j$ — the sequence restarts.`,
  before: ``,
  after: ``,
  link: '',
},

obj8: {
  title: `Why Division Is Different`,
  content: `Addition, subtraction, and multiplication all pass through $\\bmod n$ cleanly. Division does not.

Consider $12 \\div 4 = 3$. Working modulo $5$: $12 \\bmod 5 = 2$ and $4 \\bmod 5 = 4$. Dividing the remainders gives $\\frac{2}{4} = 0.5$ — not an integer, and certainly not $3 \\bmod 5 = 3$.

The problem is that division undoes multiplication, but modular reduction discards information that division needs to recover. The product $4 \\cdot 3 = 12$ reduces to $2 \\bmod 5$, and knowing only $2$ and $4$ is not enough to reconstruct $3$ through ordinary division.

Modular division requires a different tool: the modular inverse. The inverse of $b$ modulo $n$ is a number $b^{-1}$ such that $b \\cdot b^{-1} \\equiv 1 \\pmod{n}$. Dividing by $b$ then means multiplying by $b^{-1}$. Not every number has an inverse for every modulus — the theory belongs to number theory and is not covered here.`,
  before: ``,
  after: ``,
  link: '',
},


obj9: {
  title: `Last Digit Problems`,
  content: `@academic[fact,id:last-digit-is-remainder-mod-10:The last digit is the remainder mod 10
Reading off the last digit looks like a matter of writing, not of arithmetic. It is a remainder: a whole number $a \\geq 0$ is $10q + d$, where $d$ is its last digit and $0 \\leq d \\leq 9$, so $d = a \\bmod 10$.
---
builton: Remainder | /arithmetic/definitions#remainder
builton: Modulus | /arithmetic/definitions#modulus
summary: For $a \\geq 0$, the last digit of $a$ is $a \\bmod 10$.
===
Finding the last digit of a large [power](!/algebra/powers) reduces to modular exponentiation with $n = 10$.]@

@academic[example:Example
Find the last digit of $7^{100}$. The powers of $7 \\bmod 10$ cycle: $7, 9, 3, 1, 7, 9, 3, 1, \\ldots$ with period $4$.

Divide the exponent by the cycle length: $100 = 4 \\cdot 25 + 0$. A remainder of $0$ means the exponent aligns with the end of a full cycle — the position of $7^4$, whose last digit is $1$.]@

@academic[pitfall,aside:true,width:35%:Reading remainder 0 as the first place
Reading the remainder $0$ in $20 = 4 \\cdot 5 + 0$ as the first place of the cycle $2, 4, 8, 6$ gives $2$ as the last digit of $2^{20}$. A remainder of $0$ points to the last place, so the last digit is $6$.
[Read more](!#pitfall-reading-remainder-0-as-the-first-place)]@

@academic[example:Example
Find the last digit of $3^{75}$. The powers of $3 \\bmod 10$ cycle: $3, 9, 7, 1$ with period $4$. Divide: $75 = 4 \\cdot 18 + 3$. The remainder $3$ points to the third position in the cycle: $7$.]@

The method works for any base. Identify the cycle of last digits, find the exponent's position within that cycle, and read off the answer — no need to compute the full power.`,
  before: ``,
  after: ``,
  link: '',
},


obj10: {
  title: `Clock Problems`,
  content: `Time wraps around, making clock questions natural applications of modular arithmetic.

A $12$-hour clock operates $\\bmod 12$. If it is $10{:}00$ now, what time will it be in $50$ hours? Compute $(10 + 50) \\bmod 12 = 60 \\bmod 12 = 0$. On a $12$-hour clock, a remainder of $0$ corresponds to $12{:}00$.

A $24$-hour clock operates $\\bmod 24$. If it is $21{:}00$ (9 PM), what time will it be in $100$ hours? Compute $(21 + 100) \\bmod 24 = 121 \\bmod 24$. Divide: $121 = 24 \\cdot 5 + 1$. The answer is $1{:}00$ — one o'clock in the morning.

The same logic handles backward calculations. If it is $3{:}00$ now, what time was it $20$ hours ago? Compute $(3 - 20) \\bmod 12 = -17 \\bmod 12$. Adding $24$ (two full cycles): $-17 + 24 = 7$. It was $7{:}00$.`,
  before: ``,
  after: ``,
  link: '',
},

    obj11: {
  title: `Day of Week Problems`,
  content: `Days of the week cycle with period $7$, making them a $\\bmod 7$ system. Assign numbers: Sunday $= 0$, Monday $= 1$, Tuesday $= 2$, Wednesday $= 3$, Thursday $= 4$, Friday $= 5$, Saturday $= 6$.

@academic[example:Example
Today is Wednesday (day $3$). What day is it in $100$ days? Compute $(3 + 100) \\bmod 7 = 103 \\bmod 7$. Divide: $103 = 7 \\cdot 14 + 5$. Day $5$ is Friday.]@

@academic[example:Example
January $1$ is a Monday (day $1$). What day is March $15$? Count the days: $31$ (remaining in January) $+ 28$ (February) $+ 14$ (first $14$ days of March) $= 73$ days later. Compute $(1 + 73) \\bmod 7 = 74 \\bmod 7$. Divide: $74 = 7 \\cdot 10 + 4$. Day $4$ is Thursday.]@

@academic[pitfall,aside:true,width:35%:Counting the days off by one
Counting $31 - 1 = 30$ days for the rest of January gives $72$ days and $(1 + 72) \\bmod 7 = 3$, a Wednesday. January 1 to February 1 is $31$ days, so the count is $73$ and March 15 is a Thursday.
[Read more](!#pitfall-counting-the-days-off-by-one)]@

In date problems the reduction modulo $7$ is the easy step; the work lies in the day count. The number added to the starting day is the number of days that pass between the two dates, and it is built from the month lengths before any reduction is done.

Larger spans work identically.

@academic[example:Example
What day is it $1{,}000$ days from a Tuesday (day $2$)? Compute $(2 + 1000) \\bmod 7 = 1002 \\bmod 7$. Divide: $1002 = 7 \\cdot 143 + 1$. Day $1$ is Monday.]@`,
  before: ``,
  after: ``,
  link: '',
},

obj12: {
  title: `Why Divisibility Rules Work`,
  content: `The familiar [divisibility rules](!/arithmetic/divisibility/rules) are modular arithmetic in disguise. Each rule exploits a congruence property of $10$ — the base of our number system.


The digit-sum rule for $9$ works because $10 \\equiv 1 \\pmod{9}$. Every [power](!/algebra/powers) of $10$ is congruent to $1$: $10^0 = 1$, $10^1 \\equiv 1$, $10^2 \\equiv 1$, and so on. A digit $d$ in the $k$th place contributes $d \\cdot 10^k \\equiv d \\cdot 1 = d \\pmod{9}$. The place value drops away, and only the digit itself matters. So the entire number is congruent to the sum of its digits modulo $9$.`,
  afterProof: `The rule for $3$ follows identically: $10 \\equiv 1 \\pmod{3}$, so the digit sum also determines divisibility by $3$.

The alternating-sum rule for $11$ works because $10 \\equiv -1 \\pmod{11}$. Powers of $10$ alternate: $10^0 = 1$, $10^1 \\equiv -1$, $10^2 \\equiv 1$, $10^3 \\equiv -1$. Each digit's contribution alternates in sign depending on its position, producing the alternating sum.

Every shortcut in the [divisibility rules](!/arithmetic/divisibility/rules) page traces back to a congruence property of $10$ modulo the divisor in question. Modular arithmetic is the engine; the rules are the user-facing controls.`,
  before: ``,
  after: ``,
  link: '',
},

obj13: {
  title: `Worked Examples`,
  content: `Compute $(137 \\cdot 249) \\bmod 7$. Reduce: $137 \\bmod 7 = 4$ and $249 \\bmod 7 = 4$. Multiply: $4 \\cdot 4 = 16$. Reduce: $16 \\bmod 7 = 2$.

Find the last two digits of $7^{50}$ (that is, $7^{50} \\bmod 100$). Compute powers step by step: $7^1 = 7$, $7^2 = 49$, $7^4 = 49^2 = 2401 \\to 1 \\bmod 100$. Since $7^4 \\equiv 1 \\pmod{100}$, and $50 = 4 \\cdot 12 + 2$, we get $7^{50} \\equiv 7^2 = 49 \\pmod{100}$. The last two digits are $49$.

A meeting happens every $8$ days. Another happens every $12$ days. Both occur today. When do they next coincide? The answer is the LCM of $8$ and $12$, which is $24$ — but modular thinking frames it as: find the smallest $d > 0$ such that $d \\equiv 0 \\pmod{8}$ and $d \\equiv 0 \\pmod{12}$.

Verify that $8{,}361$ is divisible by $9$. Digit sum: $8 + 3 + 6 + 1 = 18$, then $1 + 8 = 9$. Since $9 \\equiv 0 \\pmod 9$, the number is divisible by $9$. Confirm: $8361 = 9 \\cdot 929$.

Simplify $(2^{50} + 3^{50}) \\bmod 5$. Powers of $2 \\bmod 5$ cycle $\\{2, 4, 3, 1\\}$ with period $4$. Since $50 = 4 \\cdot 12 + 2$, $2^{50} \\equiv 4 \\pmod{5}$. Powers of $3 \\bmod 5$ cycle $\\{3, 4, 2, 1\\}$ with period $4$. Since $50 = 4 \\cdot 12 + 2$, $3^{50} \\equiv 4 \\pmod{5}$. Sum: $4 + 4 = 8 \\to 8 \\bmod 5 = 3$.

To check modular results with your own numbers, use the [modulo calculator](!/calculators/modulo-calculator).`,
  before: ``,
  after: ``,
  link: '',
},


    obj14:{
      title:`Summary: The Operations Toolkit`,
      content:`Every problem on this page, from combining remainders to last digits, clock positions, days of the week and divisibility rules, draws on the same five operations. This summary gives one row to each: the operation with its procedure and a link to its section, the compact formula, and a worked example.

Addition, subtraction and multiplication share one pattern: reduce the inputs, combine them, and reduce the result, with a negative difference moved back into range by adding the modulus. Powers are built one multiplication at a time and shortened by their cycle. Division gets a row of its own because it does not pass through the modulus and needs an inverse instead.`,
      formulaSheetAfter: `Reduce early and reduce often: for sums, differences, products and powers this keeps every number small without changing the answer. Division is the one exception, so a quotient of remainders calls for an inverse, not for ordinary division.`,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },

    obj16:{
      title:`Common Pitfalls`,
      content:`Five mistakes account for many of the wrong answers in modular arithmetic. Four are marked where they happen in the sections above; dividing the remainders is the one the division section already shows. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip reduces the wrong thing. A negative number takes the multiple of $n$ at or below it, an exponent is reduced by the length of the cycle of powers and not by the modulus, division is done before reducing or through an inverse, a remainder of $0$ stands for the last place of a cycle, and a count of days measures the distance between dates, so January 1 to February 1 is $31$ days. Trying a small case worked out in full, or multiplying back, catches each slip.`,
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
  title: "Arithmetic That Wraps Around",
  content: `[Computing a remainder](!/arithmetic/modulo#51) answers a single question about a single number. Modular arithmetic goes further — it builds a complete system where addition, subtraction, multiplication, and exponentiation all operate within the confines of a fixed modulus. Numbers exceeding the range cycle back, and the arithmetic never leaves the set $\\{0, 1, 2, \\ldots, n-1\\}$.`
}

// FAQ pass: cut ten case-A questions — this page's h2s are unusually
// well-targeted (The Core Principle, Addition, Subtraction, Multiplication,
// Detecting Cycles in Powers, Why Division Is Different, Last Digit Problems,
// Clock Problems, Day of Week Problems, and Why Divisibility Rules Work
// verbatim). Kept three whose queries have no matching heading.
// FAQ pass 2026-10-31: kept the three questions. Added nonzero numbers whose
// product is 0 (one line in the opening section, Operating Within a
// Modulus), reducing the exponent by n (pitfall under Detecting Cycles in
// Powers) and 600-digit RSA exponents (fact box and squaring paragraph under
// Powers).
const faqQuestions = {
  obj1: {
    question: "What is modular arithmetic?",
    answer: "Modular arithmetic is a system where numbers wrap around after reaching a modulus n. All operations stay within the set {0, 1, 2, ..., n-1}. Like a 12-hour clock where 10 + 5 = 3 (not 15), numbers cycle back when they exceed the modulus. Addition, subtraction, multiplication, and exponentiation all work inside this system; only division behaves differently.",
    sectionId: "1"
  },
  obj2: {
    question: "How do you compute large powers modulo n?",
    answer: "Reduce after every multiplication instead of computing the full power first. For 7⁴ mod 10: compute 7² = 49 → 9, then 9 × 7 = 63 → 3, then 3 × 7 = 21 → 1. The largest intermediate is 63, not 2,401. For genuinely huge exponents, use the repeating cycle of powers instead of multiplying step by step.",
    sectionId: "6"
  },
  obj3: {
    question: "How do you find the last two digits of a power?",
    answer: "The last two digits are the number mod 100. Find when the powers cycle mod 100. For 7⁵⁰ mod 100: since 7⁴ = 2401 ≡ 1 (mod 100), and 50 = 4×12 + 2, we get 7⁵⁰ ≡ 7² = 49 (mod 100). The last two digits are 49.",
    sectionId: "13"
  },
  obj4: {
    question: "Can two nonzero numbers multiply to zero in modular arithmetic?",
    answer: "Yes, when the modulus is not prime. Modulo $10$, $2 \\cdot 5 = 10 \\equiv 0$ although neither factor is $0$, and modulo $12$, $3 \\cdot 4 \\equiv 0$. This is why division does not carry over: $2 \\cdot 5 \\equiv 2 \\cdot 0 \\pmod{10}$, yet cancelling the $2$ would give $5 \\equiv 0$, which is false. Modulo a prime it never happens, because a prime cannot divide a product without dividing one of its factors.",
    sectionId: "1"
  },
  obj5: {
    question: "Can you reduce the exponent modulo n?",
    answer: "No, the exponent is reduced by the length of the cycle of powers, not by $n$. The exponent counts multiplications, and that count repeats with the cycle. For $2^{100} \\bmod 7$ the powers run $2, 4, 1$ and repeat, so the cycle length is $3$, and $100 = 3 \\cdot 33 + 1$ gives $2^{100} \\equiv 2$. Reducing by $7$ instead gives $2^2 = 4$, which is wrong. A quick test: $2^7 = 128 \\equiv 2$, not $2^0 = 1$.",
    sectionId: "7"
  },
  obj6: {
    question: "How can a computer raise a number to a 600-digit power?",
    answer: "By squaring and reducing after every step. Each squaring doubles the exponent, so ten squarings reach $a^{1024}$, and any exponent is built from such squares by its binary digits. A $600$-digit exponent has about $2{,}000$ binary digits, so RSA encryption computes $c^d \\bmod n$ in fewer than $4{,}100$ multiplications, each result reduced below $n$. Written out in full, $c^d$ would have more digits than there are atoms in the universe.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Modular Arithmetic",
    "description": "Master modular arithmetic: addition, subtraction, multiplication, and exponentiation mod n. Solve last digit problems, clock calculations, and day of week questions with power cycles.",
    "url": "https://www.learnmathclass.com/arithmetic/modulo/operations",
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
      "name": "Modular Arithmetic"
    },
    "teaches": [
      "Modular addition, subtraction, and multiplication",
      "The reduce-operate-reduce principle",
      "Modular exponentiation with step-by-step reduction",
      "Detecting and using power cycles",
      "Solving last digit and last two digit problems",
      "Clock and day of week calculations",
      "Why divisibility rules work modularly",
      "Master operations toolkit reference"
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
        "name": "Modular Arithmetic",
        "item": "https://www.learnmathclass.com/arithmetic/modulo/operations"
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
  const fpPowCycle = { kind: 'pieces', svgTitle: 'Powers of 2 mod 7 for k = 1 to 9: 2, 4, 1 repeating with cycle length 3', xRange: [0, 10], yRange: [0, 6.5], xStep: 1, yStep: 1, xLetter: 'k', yLetter: '2ᵏ mod 7',
    pieces: mdPow,
    notes: [{ x: 1.2, y: 6.1, text: '2, 4, 1, 2, 4, 1, 2, 4, 1, …', pos: 'e' }, { x: 1.2, y: 5.4, text: 'amber: each new cycle starts', pos: 'e', color: 'r' }, { x: 1.2, y: 4.7, text: '2¹⁰⁰: 100 = 3 · 33 + 1, so 2', pos: 'e', color: 'f' }],
    caption: 'Finitely many remainders force the powers to cycle' };
  const conceptIntroFigures = {
    wrapTable: ciWrapTable,
  };

  const demoUnits = {
    within: demoUnitFrame({
      svg: modPieWheelDiagrams.idle,
      caption: 'The playing field mod 6: slots 0 to 5',
      text: 'Every number, however large, is reduced to one of the six slots on the wheel, and every operation is carried out slot by slot: adding 4 to a number moves its slot four places round, and the result never leaves the wheel. That is the finite arithmetic this page builds. Watch sums and products stay on the wheel on the',
      href: '/arithmetic/visual-tools/modular-wheel',
      linkText: 'modular arithmetic wheel',
    }),
    powCycle: demoUnitFrame({
      svg: renderFunctionPlotV4(fpPowCycle),
      caption: 'The powers of 2 modulo 7 repeat',
      text: 'Each dot is 2&#7503; mod 7 for k = 1 to 9. The values run 2, 4, 1 and then start over, because 2&#179; = 8 &#8801; 1 (mod 7) and multiplying by 2 again returns to 2. The amber dots mark where each new cycle begins, at k = 1, 4, 7. Any exponent can be reduced by the cycle length 3: 100 = 3 &#183; 33 + 1, so 2&#185;&#8304;&#8304; mod 7 equals 2&#185; mod 7 = 2.',
    }),
  };

  // MistakeFix batch 8, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'ignoring-the-minus-sign', name: `Ignoring the minus sign`, errorAt: 0,
        what: `A negative number is reduced by its size alone, as if $-24$ and $24$ had the same remainder. The sign is dropped, or put back in front of the remainder of the positive number.`,
        wrong: [`$24 = 10 \\cdot 2 + 4$, so $-24 \\bmod 10 = 4$.`],
        right: [`The remainder $r$ must satisfy $-24 = 10q + r$ with $0 \\leq r < 10$. The multiple of $10$ at or below $-24$ is $-30$, so $-24 = 10 \\cdot (-3) + 6$ and $-24 \\bmod 10 = 6$. The route through remainders agrees: $3 - 7 = -4$ and $-4 + 10 = 6$.`],
        why: `For positive numbers the remainder is what is left after taking away multiples of $n$, and that habit is carried over to negative numbers, where the step goes down to the next multiple, away from zero.`,
        check: `The number minus the result must be a multiple of $n$. $-24 - 6 = -30$ passes; $-24 - 4 = -28$ fails.` },
      { id: 'reducing-the-exponent-by-the-modulus', name: `Reducing the exponent by the modulus`, errorAt: 1,
        what: `The base of a power may be replaced by its remainder, and the same move is made on the exponent: it is reduced modulo $n$ instead of modulo the length of the cycle of powers.`,
        wrong: [`For $2^{100} \\bmod 7$, $100 = 7 \\cdot 14 + 2$,`, `So $2^{100} \\equiv 2^2 = 4 \\pmod{7}$.`],
        right: [`For $2^{100} \\bmod 7$, $100 = 7 \\cdot 14 + 2$,`, `The powers of $2$ modulo $7$ run $2, 4, 1$ and repeat, so the cycle length is $3$. Since $100 = 3 \\cdot 33 + 1$, $2^{100} \\equiv 2^1 = 2 \\pmod{7}$.`],
        why: `The core principle allows any number in a sum or a product to be replaced by its remainder, and the exponent looks like one more such number. But the exponent counts multiplications, and the count repeats with the cycle, not with $n$.`,
        check: `Try a small exponent that can be worked out in full. $2^7 = 128 = 7 \\cdot 18 + 2$, so $2^7 \\bmod 7 = 2$, while reducing the exponent $7$ modulo $7$ would give $2^0 = 1$.` },
      { id: 'dividing-the-remainders', name: `Dividing the remainders`, errorAt: 1,
        what: `A quotient is reduced by reducing the dividend and the divisor first and then dividing, as is done for sums, differences and products.`,
        wrong: [`For $(12 \\div 4) \\bmod 5$, $12 \\bmod 5 = 2$ and $4 \\bmod 5 = 4$,`, `So the answer is $\\frac{2}{4} = 0.5$.`],
        right: [`For $(12 \\div 4) \\bmod 5$, $12 \\bmod 5 = 2$ and $4 \\bmod 5 = 4$,`, `Divide before reducing, $12 \\div 4 = 3$ and $3 \\bmod 5 = 3$. Working only with remainders, dividing by $4$ means multiplying by the inverse of $4$: $4 \\cdot 4 = 16 \\equiv 1 \\pmod{5}$, so the inverse is $4$ and $2 \\cdot 4 = 8 \\equiv 3 \\pmod{5}$.`],
        why: `Addition, subtraction and multiplication all allow reducing first, so division is expected to work the same way.`,
        check: `Multiply back. The answer times the divisor must be congruent to the dividend: $3 \\cdot 4 = 12 \\equiv 2 \\pmod{5}$. A result like $0.5$ is not a remainder at all.` },
      { id: 'reading-remainder-0-as-the-first-place', name: `Reading remainder 0 as the first place`, errorAt: 1,
        what: `In a last-digit problem the exponent is divided by the cycle length, and a remainder of $0$ is matched with the first entry of the cycle, or with the power $a^0 = 1$.`,
        wrong: [`The last digits of the powers of $2$ cycle $2, 4, 8, 6$.`, `For $2^{20}$, $20 = 4 \\cdot 5 + 0$, and the remainder $0$ is read as the first place, giving $2$.`],
        right: [`The last digits of the powers of $2$ cycle $2, 4, 8, 6$.`, `A remainder of $0$ means the exponent is a whole number of cycles, so $2^{20}$ sits in the same place as $2^4 = 16$, the last place of the cycle. The last digit is $6$, and indeed $2^{20} = 1{,}048{,}576$.`],
        why: `The remainders $1$, $2$ and $3$ match the first, second and third places directly, and $0$ matches no place number, so it is attached to the start.`,
        check: `Replace a remainder of $0$ by the cycle length. The exponent $20$ then behaves like the exponent $4$, and $2^4 = 16$ ends in $6$.` },
      { id: 'counting-the-days-off-by-one', name: `Counting the days off by one`, errorAt: 0,
        what: `When the number of days between two dates is built from month lengths, one end of the span is left out or counted twice.`,
        wrong: [`January 1 is already used, so $31 - 1 = 30$ days remain in January. With $28$ for February and $14$ for March, the count is $30 + 28 + 14 = 72$, and $(1 + 72) \\bmod 7 = 3$, a Wednesday.`],
        right: [`From January 1 to February 1 is $31$ days, to March 1 another $28$, and to March 15 another $14$, so $31 + 28 + 14 = 73$. Then $(1 + 73) \\bmod 7 = 74 \\bmod 7 = 4$, a Thursday.`],
        why: `The days left in January are counted without January 1, and the days in March are counted without March 15, so the two ends of the span are handled by different rules and one day goes missing.`,
        check: `Test the count on a short span. From January 1 to January 8 is $8 - 1 = 7$ days, and January 8 falls on the same weekday as January 1.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Operation', kind: 'name' },
      { key: 'formula', label: 'Compact formula', kind: 'formula' },
      { key: 'example', label: 'Worked example', kind: 'example' },
    ],
    rows: [
      { name: 'Addition', formula: '$(a + b) \\bmod n = ((a \\bmod n) + (b \\bmod n)) \\bmod n$', example: '$(47 + 38) \\bmod 10$: $7 + 8 = 15 \\to 15 \\bmod 10 = 5$',
        sub: 'Reduce each operand, add, and reduce once more if the sum is $n$ or more, as [addition](!#3) shows.' },
      { name: 'Subtraction', formula: '$(a - b) \\bmod n = ((a \\bmod n) - (b \\bmod n)) \\bmod n$', example: '$(23 - 47) \\bmod 10$: $3 - 7 = -4 \\to -4 + 10 = 6$',
        sub: 'Reduce each operand and subtract; if the result is negative, add $n$, as [subtraction](!#4) shows.' },
      { name: 'Multiplication', formula: '$(a \\cdot b) \\bmod n = ((a \\bmod n) \\cdot (b \\bmod n)) \\bmod n$', example: '$(89 \\cdot 76) \\bmod 9$: $8 \\cdot 4 = 32 \\to 32 \\bmod 9 = 5$',
        sub: 'Reduce each factor, multiply, and reduce the product, as [multiplication](!#5) shows.' },
      { name: 'Exponentiation', formula: '$a^k \\bmod n$ via repeated $(\\cdot \\, a) \\bmod n$; for large $k$, use the exponent mod the period', example: '$7^4 \\bmod 10$: $7 \\to 9 \\to 3 \\to 1$ (intermediates stay under $100$)',
        sub: 'Build the power one multiplication at a time, reducing after each step, and detect the cycle once a remainder repeats, as [powers](!#6) shows.' },
      { name: 'Division', formula: '$a / b \\equiv a \\cdot b^{-1} \\pmod{n}$, where $b \\cdot b^{-1} \\equiv 1 \\pmod{n}$', example: 'the inverse $b^{-1}$ may not exist; it depends on $\\gcd(b, n)$, and the full treatment lies in number theory',
        sub: 'Division does not pass through $\\bmod n$ directly, so it multiplies by the modular inverse instead, as [why division is different](!#8) explains.' },
    ],
  };

  // ProofSteps 2026-11-08: "Why the digit-sum rule for 9 works" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'A number is congruent to the sum of its digits modulo $9$' },
    steps: [
      { math: '$10 \\equiv 1 \\pmod{9}$', tag: 'base', why: 'The fact the digit-sum rule for $9$ rests on' },
      { math: '$10^0 = 1$, $10^1 \\equiv 1$, $10^2 \\equiv 1$, and so on', tag: 'powers', why: 'Every power of $10$ is congruent to $1$' },
      { math: '$d \\cdot 10^k \\equiv d \\cdot 1$', tag: 'one digit', why: 'A digit $d$ in the $k$th place, with its place value' },
      { math: '$= d \\pmod{9}$', tag: 'key step', key: true, why: 'The place value drops away, and only the digit itself matters' },
    ],
    conclusion: { text: 'The entire number is congruent to the sum of its digits modulo $9$' },
  };

  const modAddSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(47 + 38) \\bmod 10$',
      rows: [
        { step: 'Reduce each operand', example: '$47 \\to 7$ and $38 \\to 8$' },
        { step: 'Add the results', example: '$7 + 8 = 15$' },
        { step: 'Reduce once more if the sum reaches or exceeds $n$', example: '$15 \\bmod 10 = 5$' },
      ],
    },
  };

  const modSubtractSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(23 - 47) \\bmod 10$',
      rows: [
        { step: 'Reduce each operand', example: '$23 \\to 3$ and $47 \\to 7$' },
        { step: 'Subtract the results', example: '$3 - 7 = -4$' },
        { step: 'If the result is negative, add $n$', example: '$-4 + 10 = 6$' },
      ],
    },
  };

  const modMultiplySteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(89 \\cdot 76) \\bmod 9$',
      rows: [
        { step: 'Reduce each factor', example: '$89 \\to 8$ and $76 \\to 4$' },
        { step: 'Multiply the remainders', example: '$8 \\cdot 4 = 32$' },
        { step: 'Reduce the product', example: '$32 \\bmod 9 = 5$' },
      ],
    },
  };

  const modPowerSteps = {
    loop: {
      label: 'Power modulo $n$',
      repeat: 'until the exponent is $k$',
      steps: [
        { text: 'Start with $a \\bmod n$' },
        { text: 'Multiply the current remainder by $a$', repeat: true },
        { text: 'Reduce the product modulo $n$', repeat: true },
        { text: 'Repeat until the exponent reaches $k$', repeat: true, test: true },
        { text: 'The last remainder is $a^k \\bmod n$', output: true },
      ],
    },
    run: {
      label: '$7^4 \\bmod 10$',
      vars: [
        { key: 'e', label: 'exponent' },
        { key: 'p', label: 'product' },
        { key: 'r', label: 'remainder' },
      ],
      start: { e: '$1$', r: '$7$' },
      startNote: '$7^1 \\bmod 10 = 7$.',
      passes: [
        {
          steps: [
            { set: { e: '$2$', p: '$49$' }, note: '$7^2 = 7 \\cdot 7 = 49$.' },
            { set: { r: '$9$' }, note: '$49 \\bmod 10 = 9$.' },
            { note: 'The exponent is $2$, not $4$, so multiply again.' },
          ],
          row: ['$7^2$', '$7 \\cdot 7 = 49$', '$9$'],
        },
        {
          steps: [
            { set: { e: '$3$', p: '$63$' }, note: '$7^3$: multiply the remainder, $9 \\cdot 7 = 63$.' },
            { set: { r: '$3$' }, note: '$63 \\bmod 10 = 3$.' },
            { note: 'The exponent is $3$, not $4$, so multiply again.' },
          ],
          row: ['$7^3$', '$9 \\cdot 7 = 63$', '$3$'],
        },
        {
          steps: [
            { set: { e: '$4$', p: '$21$' }, note: '$7^4$: multiply the remainder, $3 \\cdot 7 = 21$.' },
            { set: { r: '$1$' }, note: '$21 \\bmod 10 = 1$.' },
            { note: 'The exponent has reached $4$, so stop.' },
          ],
          row: ['$7^4$', '$3 \\cdot 7 = 21$', '$1$'],
        },
      ],
      tableLabel: 'One row per multiplication',
      columns: ['Power', 'Multiply', 'Remainder'],
      eqCol: 1,
      result: '$7^4 \\bmod 10 = 1$',
      resultNote: 'The largest number along the way was $63$, far smaller than $7^4 = 2{,}401$.',
    },
  };

return {
  props:{
    pageTheorems,
    modPowerSteps,
    modMultiplySteps,
    modSubtractSteps,
    modAddSteps,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj7Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Modular Arithmetic: Operations, Power Cycles & Applications | Learn Math Class",
      description: "Master modular arithmetic: addition, subtraction, multiplication, and exponentiation mod n. Solve last digit problems, clock calculations, and day of week questions with power cycles.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/modulo/operations",
      name: "Modular Arithmetic"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps, ModClock, NumberLine }

export default function OperationsPage({ pageTheorems, modPowerSteps, modMultiplySteps, modSubtractSteps, modAddSteps, proofStepsData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj7Table, obj9Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Ordinary arithmetic runs along an endless number line: 9 + 7 = 16, and results can grow without limit.`,
        content: [
          `A clock does not work that way. Its hand wraps round after $12$, so $5$ hours after $10$ o'clock it is $3$ o'clock, not $15$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Keeping only the remainder after dividing by n turns each answer into one of n slots.`,
        content: [
          ciTable('wrapTable'),
          `Each entry in the last two columns is the remainder of the ordinary answer: $16 = 10 + 6$, $56 = 12 \\cdot 4 + 8$, and $-5 = 10 \\cdot (-1) + 5$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `**Modular arithmetic** with modulus $n$ works only with the [remainders](!/arithmetic/definitions#remainder) $0, 1, \\dots, n - 1$: every sum, difference and product is replaced by its remainder on division by $n$.`,
        formula: [
          `Standard arithmetic works on the full number line — results can grow without bound. Modular arithmetic restricts the playing field. Every number is reduced to one of $n$ possible remainders, and every operation stays within that set.`,
        ],
        footer: `So $9 + 7 \\equiv 6 \\pmod{10}$ and $7 \\cdot 8 \\equiv 6 \\pmod{10}$, while on a $12$-hour clock $10 + 5 \\equiv 3$.`,
      },
      {
        id: 'kind',
        lead: `It is an arithmetic of its own, on a finite set of numbers.`,
        content: [
          `Add $9 + 7$ in ordinary arithmetic and the answer is $16$. Add $9 + 7$ modulo $10$ and the answer is $6$ — the sum wraps past $9$ and cycles back. The number $16$ and the number $6$ are different on the number line, but they are the same in the world of $\\bmod 10$.`,
          `The mental model is a clock with $n$ hours. On a $10$-hour clock, moving $7$ steps forward from $9$ lands on $6$, not $16$. On a $12$-hour clock, $10 + 5 = 3$, not $15$. The numbers wrap around whenever they reach the modulus.`,
          `This wrap-around is not an approximation or a shortcut — it is a self-contained arithmetic system with its own rules, and those rules are precise enough to produce exact answers to problems that would be impractical to solve on the full number line.`,
          <Theorem key={'thm-closure-mod-n'} id="closure-mod-n" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-within'} dangerouslySetInnerHTML={{ __html: demoUnits.within }} />,
          `The core principle in the next section is why reducing early and reducing late give the same slot.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost for addition, subtraction and multiplication: reducing early gives the same answer as reducing at the end.`,
        content: [
          `For $89 \\cdot 76 \\bmod 9$, replacing $89$ by $8$ and $76$ by $4$ gives $32$, which leaves $5$; the full product $6{,}764$ leaves $5$ too. Why this always works is set out in [the core principle](!/arithmetic/modulo/operations#2).`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is lost: division does not carry over so simply.`,
        content: `Modulo $10$, $2 \\cdot 5 \\equiv 0$ although neither factor is $0$, so dividing by $2$ cannot always be undone. The details are in [why division is different](!/arithmetic/modulo/operations#8).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the core principle, addition, subtraction, multiplication and powers, cycles in powers, division, and last-digit, clock and day-of-week problems.`,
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
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-congruence-respects-operations'} id="congruence-respects-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-congruence-respects-subtraction'} id="congruence-respects-subtraction" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <Theorem key={'thm-remainder-of-sum-and-product'} id="remainder-of-sum-and-product" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1AfterRule2,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to do modular arithmetic](!/arithmetic/methods/modular-arithmetic) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame key={'obj3-procedure'} id="modular-addition-steps" title="Reduce, add, reduce"
            source="/arithmetic/modulo/operations" related={false}
            before={"The first example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={modAddSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame key={'obj4-procedure'} id="modular-subtraction-steps" title="Reduce, subtract, add n"
            source="/arithmetic/modulo/operations" related={false}
            before={"The example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={modSubtractSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame key={'obj5-procedure'} id="modular-multiplication-steps" title="Reduce, multiply, reduce"
            source="/arithmetic/modulo/operations" related={false}
            before={"The second example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={modMultiplySteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame key={'obj6-procedure'} id="modular-power-steps" title="Reducing after every multiplication"
            source="/arithmetic/modulo/operations" related={false}
            before={"The first example of this section, one multiplication at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={modPowerSteps} variant="loop" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-power-remainders-cycle'} id="power-remainders-cycle" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
          <DiagramFrame
            key={'feature-matrix-operations-detecting-cycles-powers-matrix'}
            id="operations-detecting-cycles-powers-matrix"
            title="Detecting Cycles in Powers"
            source="/arithmetic/modulo/operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-powCycle'} dangerouslySetInnerHTML={{ __html: demoUnits.powCycle }} />,
            `A power of 2 is never a multiple of 7, so only 6 remainders are possible, and a repeat must come within the first 7 powers.`,
          `@academic[punchline:Powers modulo $n$ always fall into a cycle, so even a huge exponent matters only through its place in that cycle.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          `@academic[punchline:Remainders can be added, subtracted and multiplied freely, but never divided directly: dividing by $b$ means multiplying by an inverse of $b$.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-operations-last-digit-problems-matrix'}
            id="operations-last-digit-problems-matrix"
            title="Last Digit Problems"
            source="/arithmetic/modulo/operations"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'proof-steps-digit-sum-rule-9-proof'}
            id="digit-sum-rule-9-proof"
            title="Why the digit-sum rule for 9 works"
            source="/arithmetic/modulo/operations"
            related={false}
            before={"The argument for $9$ as a chain of congruences, each with its reason."}
            after={"The last line is the decisive one: once every power of $10$ counts as $1$, the place value of each digit drops away."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj12.afterProof,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrame
            key={'formula-summary'}
            id="modular-operations-formula-summary"
            title="Modular operations"
            source="/arithmetic/modulo/operations"
            related={false}
            after={sectionsContent.obj14.formulaSheetAfter}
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
            id="modular-arithmetic-pitfalls"
            title="Common pitfalls in modular arithmetic"
            source="/arithmetic/modulo/operations"
            after={sectionsContent.obj16.after}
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
        title:`Modular Arithmetic FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Modulo Operations</h1>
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