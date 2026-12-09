// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){
// const keyWords = [
//   'logarithms',
//   'logarithm definition',
//   'log base',
//   'common logarithm',
//   'natural logarithm',
//   'logarithm rules',
//   'logarithmic equations',
//   'logarithm properties',
//   'inverse of exponentiation',
//   'log and exponential relationship',
//   'change of base formula',
//   'logarithmic functions',
//   'logarithmic inequalities',
//   'graphing logarithms'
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

//       obj0: {
//   title: `Key Terms`,
//   content: `
// ## Core Vocabulary
 
// - [Logarithm](!/algebra/definitions#logarithm) — the exponent to which a base must be raised to produce a given number
// - [Base (of a Logarithm)](!/algebra/definitions#base_(of_a_logarithm)) — the number $a$ in $\\log_a(b)$; must be positive and not equal to $1$
// - [Argument (of a Logarithm)](!/algebra/definitions#argument_(of_a_logarithm)) — the number $b$ in $\\log_a(b)$; must be positive
 
// ## Special Bases
 
// - [Common Logarithm](!/algebra/definitions#common_logarithm) — base $10$, written $\\log(x)$
// - [Natural Logarithm](!/algebra/definitions#natural_logarithm) — base $e$, written $\\ln(x)$
// - [Euler's Number (e)](!/algebra/definitions#euler's_number_(e)) — the irrational constant $e \\approx 2.71828$
 
// ## Rules
 
// - [Product Rule (Logarithms)](!/algebra/definitions#product_rule_(logarithms)) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
// - [Quotient Rule (Logarithms)](!/algebra/definitions#quotient_rule_(logarithms)) — $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$
// - [Power Rule (Logarithms)](!/algebra/definitions#power_rule_(logarithms)) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
// - [Change of Base Formula](!/algebra/definitions#change_of_base_formula) — $\\log_a(x) = \\log_b(x) / \\log_b(a)$
 
// ## Properties and Behavior
 
// - [Monotonicity](!/algebra/definitions#monotonicity) — increasing for $a > 1$, decreasing for $0 < a < 1$
// - [One-to-One Property](!/algebra/definitions#one-to-one_property) — if $\\log_a(x) = \\log_a(y)$ then $x = y$
// - [Logarithmic Function](!/algebra/definitions#logarithmic_function) — domain $(0, \\infty)$, range $(-\\infty, \\infty)$, vertical asymptote at $x = 0$
// - [Logarithmic Equation](!/algebra/definitions#logarithmic_equation) — an equation where the variable appears inside a logarithm
// - [Logarithmic Inequality](!/algebra/definitions#logarithmic_inequality) — inequality direction depends on the base

// ## Formulas Used on This Page

// - [Logarithm of the Base](!/algebra/formulas#logarithm_of_the_base) — $\\log_a(a) = 1$
// - [Logarithm of One](!/algebra/formulas#logarithm_of_one) — $\\log_a(1) = 0$
// - [Logarithm of an Exponential](!/algebra/formulas#logarithm_of_an_exponential) — $\\log_a(a^x) = x$
// - [Exponential of a Logarithm](!/algebra/formulas#exponential_of_a_logarithm) — $a^{\\log_a(x)} = x$

// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },

//    obj1: {
//   title: `What is a Logarithm?`,
//   content: `A logarithm answers the question: to what power must a base be raised to produce a given number? The expression $\\log_a(b)$ asks for the exponent that satisfies $a^{?} = b$.

// The notation $\\log_a(b) = c$ is read as "log base $a$ of $b$ equals $c$." This statement is equivalent to the exponential form $a^c = b$. The two expressions encode identical information — one solved for the exponent, the other presenting the complete power relationship.

// Consider $\\log_2(8) = 3$. This asks: what power of $2$ gives $8$? Since $2^3 = 8$, the answer is $3$. Similarly, $\\log_{10}(1000) = 3$ because $10^3 = 1000$, and $\\log_5(25) = 2$ because $5^2 = 25$.

// The base sits as a subscript, the argument sits inside parentheses, and the output is the exponent. Every logarithm can be rewritten as an exponential equation, and every exponential equation can be rewritten using logarithms. This duality is the foundation of all logarithmic work — converting between forms is often the first step in solving problems.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//    obj2: {
//   title: `Restrictions on Base and Argument`,
//   content: `Not every combination of base and argument produces a valid logarithm. Two restrictions apply.

// The base $a$ must satisfy $a > 0$ and $a \\neq 1$. A negative base would produce complex or undefined values for most exponents — $(-2)^{1/2}$ is not a real number. A base of zero fails because $0^c = 0$ for positive $c$, meaning no exponent could produce any result other than zero. A base of one fails because $1^c = 1$ for all $c$, meaning every number would need the same logarithm, which is incoherent. Bases between zero and one are valid and produce decreasing logarithmic functions.

// The argument $b$ must satisfy $b > 0$. No real exponent applied to a positive base can produce zero or a negative number. Since $a^c$ is always positive when $a > 0$, logarithms of zero or negative numbers do not exist in the real number system. Attempting to compute $\\log_2(-4)$ or $\\log_3(0)$ has no solution.

// These restrictions are not arbitrary conventions — they emerge directly from the behavior of exponential functions. The [properties](!/algebra/logarithms/properties) of logarithms and the shape of their [graphs](!/algebra/logarithms/graphs) all follow from these fundamental constraints.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//    obj3: {
//   title: `Key Logarithmic Values`,
//   content: `Two values hold for every valid base and appear constantly in calculations.

// The first: $\\log_a(1) = 0$ for any base $a$. This follows immediately from the exponential form. Since $a^0 = 1$ for every positive $a \\neq 1$, the exponent that produces $1$ is always zero. The point $(1, 0)$ lies on every logarithmic graph.

// The second: $\\log_a(a) = 1$ for any base $a$. Since $a^1 = a$, raising the base to the first power returns the base itself. The exponent that produces the base is always one. The point $(a, 1)$ lies on every logarithmic graph.

// These values serve as anchors. When sketching [graphs](!/algebra/logarithms/graphs), they provide two guaranteed points. When checking calculations, they offer quick verification — if a formula gives $\\log_3(1) \\neq 0$, something has gone wrong.

// Additional values follow patterns. For base $10$: $\\log_{10}(10) = 1$, $\\log_{10}(100) = 2$, $\\log_{10}(1000) = 3$, and so on — each multiplication by $10$ increases the logarithm by $1$. For base $2$: $\\log_2(2) = 1$, $\\log_2(4) = 2$, $\\log_2(8) = 3$, $\\log_2(16) = 4$. Recognizing powers of the base makes mental calculation possible.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//    obj4: {
//   title: `Inverse Identities`,
//   content: `Logarithms and exponentials undo each other. Two identities express this relationship and arise whenever the operations are composed.

// The first identity: $\\log_a(a^x) = x$. Taking the logarithm of an exponential with the same base extracts the exponent. The expression $\\log_2(2^5) = 5$ without calculation — the logarithm simply returns what the exponent was. This works because logarithm asks "what power of $a$ gives $a^x$?" and the answer is obviously $x$.

// The second identity: $a^{\\log_a(x)} = x$. Raising the base to a logarithmic power returns the original argument. The expression $3^{\\log_3(7)} = 7$ without calculation — the exponential returns what the argument was. This works because $\\log_a(x)$ is precisely the power that produces $x$ when applied to base $a$.

// These identities are not tricks to memorize but logical necessities. If $f(x) = a^x$ and $g(x) = \\log_a(x)$, then $f$ and $g$ are inverse functions: $f(g(x)) = x$ and $g(f(x)) = x$. Each operation reverses the other.

// In practice, these identities simplify expressions and solve [equations](!/algebra/logarithms/equations). Recognizing when an expression contains a logarithm and exponential with matching bases allows immediate simplification.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//    obj5: {
//   title: `Common and Natural Logarithms`,
//   content: `Two bases appear so frequently that they receive special notation.

// The common logarithm uses base $10$ and is written $\\log(x)$ without a subscript, or sometimes $\\log_{10}(x)$ for clarity. Base $10$ aligns with the decimal system, making common logarithms natural for expressing orders of magnitude, pH calculations, and decibel scales.

// The natural logarithm uses base $e \\approx 2.71828$ and is written $\\ln(x)$. The number $e$ emerges from calculus — it is the unique base for which the derivative of $a^x$ equals $a^x$ itself. Natural logarithms dominate theoretical mathematics, physics, and any context involving continuous growth or decay.

// Both notations are shorthand. The statement $\\log(100) = 2$ means $\\log_{10}(100) = 2$. The statement $\\ln(e^3) = 3$ means $\\log_e(e^3) = 3$. Converting between bases uses a formula covered in [logarithm rules](!/algebra/logarithms/rules).`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Common and Natural Logs](!/algebra/logarithms/common-natural) →@`,
//   link: '/algebra/logarithms/common-natural',
// },
//    obj6: {
//   title: `Properties of Logarithms`,
//   content: `Logarithmic functions possess structural characteristics that determine their behavior across the entire domain.

// The domain of $\\log_a(x)$ is all positive real numbers — only positive arguments are permitted. The range is all real numbers — logarithms can produce any output, positive or negative. As $x$ approaches zero from the right, the logarithm decreases without bound. As $x$ increases without bound, the logarithm also increases, but slowly.

// Monotonicity depends on the base. When $a > 1$, the function is strictly increasing: larger inputs produce larger outputs. When $0 < a < 1$, the function is strictly decreasing: larger inputs produce smaller outputs. This property is critical when solving [inequalities](!/algebra/logarithms/inequalities).

// The one-to-one property follows from monotonicity: if $\\log_a(x) = \\log_a(y)$, then $x = y$. No two distinct inputs can produce the same output. This property justifies a key technique in solving [equations](!/algebra/logarithms/equations) — when both sides of an equation are logarithms with the same base, the arguments must be equal.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Properties of Logarithms](!/algebra/logarithms/properties) →@`,
//   link: '/algebra/logarithms/properties',
// },
//    obj7: {
//   title: `Logarithm Rules`,
//   content: `The rules of logarithms transform how arguments combine under the logarithm function. Each rule corresponds to an exponent law, inverted.

// The product rule: $\\log_a(xy) = \\log_a(x) + \\log_a(y)$. Logarithms convert multiplication into addition. This follows from $a^m \\cdot a^n = a^{m+n}$ — if the exponents add when bases multiply, then logarithms of products split into sums.

// The quotient rule: $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$. Division becomes subtraction. The power rule: $\\log_a(x^n) = n \\cdot \\log_a(x)$. Exponents come down as coefficients.

// These rules allow expanding complex logarithms into simpler pieces and condensing sums of logarithms into single expressions. Both skills appear constantly when solving [equations](!/algebra/logarithms/equations). The change of base formula converts logarithms from one base to another, enabling calculator computation for any base.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithm Rules](!/algebra/logarithms/rules) →@`,
//   link: '/algebra/logarithms/rules',
// },
//    obj8: {
//   title: `Logarithmic Equations`,
//   content: `Equations involving logarithms appear in two main forms: those where the logarithm equals a constant, and those where logarithms appear on both sides.

// An equation like $\\log_2(x) = 5$ converts directly to exponential form: $x = 2^5 = 32$. The logarithm definition provides the solution method. An equation like $\\log_3(x - 1) = \\log_3(7)$ uses the one-to-one property: since the logarithms are equal and have the same base, the arguments must match, giving $x - 1 = 7$ and $x = 8$.

// More complex equations require the [rules](!/algebra/logarithms/rules) to combine or separate logarithms before these techniques apply. Every solution must be checked against domain restrictions — the argument of every logarithm must be positive. Extraneous solutions that violate these restrictions must be rejected.

// Logarithms also solve exponential equations when matching bases fails. An equation like $3^x = 7$ has no integer solution, but taking logarithms of both sides and applying the power rule yields $x = \\log(7)/\\log(3)$.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithmic Equations](!/algebra/logarithms/equations) →@`,
//   link: '/algebra/logarithms/equations',
// },
//   obj9: {
//   title: `Logarithmic Inequalities`,
//   content: `Solving logarithmic inequalities follows the same algebraic steps as equations, with one critical addition: the base determines whether the inequality direction is preserved or reversed.

// When the base satisfies $a > 1$, the logarithm is increasing. Larger arguments produce larger outputs, so inequality direction is preserved. If $\\log_2(x) > 3$, then $x > 2^3 = 8$.

// When the base satisfies $0 < a < 1$, the logarithm is decreasing. Larger arguments produce smaller outputs, so inequality direction reverses. If $\\log_{1/2}(x) > 3$, then $x < (1/2)^3 = 1/8$.

// Domain restrictions apply throughout. Every argument must remain positive, and this constraint intersects with the algebraic solution. The [properties](!/algebra/logarithms/properties) page covers monotonicity in detail; the [graphs](!/algebra/logarithms/graphs) page shows why direction reversal occurs visually.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithmic Inequalities](!/algebra/logarithms/inequalities) →@`,
//   link: '/algebra/logarithms/inequalities',
// },
//    obj10: {
//   title: `Graphing Logarithmic Functions`,
//   content: `The graph of $y = \\log_a(x)$ has a distinctive shape determined by the [properties](!/algebra/logarithms/properties) of the function.

// Every logarithmic graph passes through $(1, 0)$ because $\\log_a(1) = 0$ for all bases. Every graph also passes through $(a, 1)$ because $\\log_a(a) = 1$. A vertical asymptote exists at $x = 0$ — the graph approaches the $y$-axis but never touches it, plunging toward $-\\infty$ as $x$ approaches zero from the right.

// The base controls the overall direction. For $a > 1$, the graph rises from left to right. For $0 < a < 1$, the graph falls. Larger bases (when greater than one) produce flatter curves; the function grows more slowly.

// Transformations shift, stretch, and reflect the basic shape. Horizontal shifts move the asymptote. Vertical shifts raise or lower the curve. Reflections flip across axes. Writing equations from transformed graphs requires identifying the new asymptote location and key points.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Graphing Logarithmic Functions](!/algebra/logarithms/graphs) →@`,
//   link: '/algebra/logarithms/graphs',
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

// const introContent = {
//   title: `The Inverse of Exponentiation`,
//   content: `Exponentiation answers the question: given a base and an exponent, what is the result? Logarithms reverse this process, answering: given a base and a result, what exponent produced it? This inverse relationship makes logarithms essential wherever exponential growth or decay appears — compound interest, radioactive decay, sound intensity, earthquake magnitude, and countless other phenomena.

// The expression $\\log_a(b) = c$ states that $a^c = b$. The logarithm extracts the exponent. Once this connection is clear, logarithms transform from mysterious notation into a natural extension of the exponential ideas already familiar from earlier algebra.`,
// };


// const faqQuestions = {
//   obj1: {
//     question: "What is a logarithm?",
//     answer: "A logarithm answers the question: to what power must a base be raised to produce a given number? The expression log base a of b equals c means a raised to the power c equals b. Logarithms extract exponents from exponential relationships.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "Why must the argument of a logarithm be positive?",
//     answer: "A positive base raised to any real exponent always produces a positive result. Since no real exponent can make a positive base yield zero or a negative number, logarithms of zero or negative arguments have no real solution.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the difference between common and natural logarithms?",
//     answer: "Common logarithms use base 10 and are written log(x). Natural logarithms use base e (approximately 2.71828) and are written ln(x). Base 10 aligns with the decimal system, while base e arises naturally in calculus and continuous growth models.",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "How are logarithms and exponentials related?",
//     answer: "They are inverse operations. The identity log_a(a^x) = x shows logarithms undo exponentiation, and a^(log_a(x)) = x shows exponentiation undoes logarithms. Each operation reverses the other when the bases match.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What are the basic logarithm rules?",
//     answer: "The product rule converts log(xy) into log(x) + log(y). The quotient rule converts log(x/y) into log(x) - log(y). The power rule converts log(x^n) into n times log(x). Each rule corresponds to an exponent law applied in reverse.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Logarithms",
//     "description": "Learn logarithms from definition to application: base and argument rules, inverse identities, common and natural logs, properties, rules, equations, and graphs.",
//     "url": "https://www.learnmathclass.com/algebra/logarithms",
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
//       "name": "Logarithms"
//     },
//     "teaches": [
//       "Logarithm definition and exponential-logarithmic conversion",
//       "Base and argument restrictions",
//       "Key values and inverse identities",
//       "Common and natural logarithms",
//       "Logarithm rules: product, quotient, power, change of base",
//       "Logarithmic equations, inequalities, and graphs"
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
//         "name": "Algebra",
//         "item": "https://www.learnmathclass.com/algebra"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Logarithms",
//         "item": "https://www.learnmathclass.com/algebra/logarithms"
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

//    return {
//   props: {
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Logarithms: Definition, Rules & Properties | Learn Math Class",
//       description: "Learn logarithms from definition to application: base and argument rules, inverse identities, common and natural logs, properties, rules, equations, and graphs.",
//       keywords: keyWords.join(", "),
//       url: "/algebra/logarithms",
//       name: "Logarithms"
//     },
//   }
// }
//    }

// export default function LogarithmsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {   
    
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
//  <Head>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Logarithms</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="children"  // or "children"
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
//     <KeyTermsCard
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
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import powersTableDiagrams from '@/app/components/visualizations/algebra/powers/powersTableDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The logarithm answers the question: to what power must the base be raised? The page goes from the definition and the restrictions on base and argument to key values, the inverse identities, common and natural logs, properties, rules, logarithmic equations and inequalities, and graphs.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="24" font-family="Georgia,serif" font-size="12" fill="#042C53" text-anchor="middle" font-style="italic">log&#8322; 8 = 3</text><text x="40" y="42" font-family="Georgia,serif" font-size="10" fill="#185FA5" text-anchor="middle" font-style="italic">&#8660;  2&#179; = 8</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">the exponent you need</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Restrictions on Base and Argument"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Forbidden case","features":[{"id":"c1","name":"Why it fails","type":"text"},{"id":"c2","name":"Example of breakdown","type":"text"}],"items":[{"id":"r1","name":"Base a < 0","values":{"c1":"most non-integer exponents produce complex or undefined values","c2":"(−2)^(1⁄2) is not a real number"}},{"id":"r2","name":"Base a = 0","values":{"c1":"0ᶜ = 0 for every c > 0; no exponent yields any other output","c2":"log₀(5) has no solution"}},{"id":"r3","name":"Base a = 1","values":{"c1":"1ᶜ = 1 for every c; one logarithm would have to represent every number","c2":"log₁(7) is incoherent"}},{"id":"r4","name":"Argument b ≤ 0","values":{"c1":"aᶜ is positive when a > 0; cannot equal zero or a negative number","c2":"log₂(−4), log₃(0) undefined"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Logarithms"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Topic","features":[{"id":"c1","name":"Central idea","type":"text"},{"id":"c2","name":"Reference","type":"text"}],"items":[{"id":"r1","name":"Definition","values":{"c1":"logₐ(b) = c is equivalent to aᶜ = b","c2":"this page"}},{"id":"r2","name":"Base & argument","values":{"c1":"require a > 0, a ≠ 1, and b > 0","c2":"this page"}},{"id":"r3","name":"Key values","values":{"c1":"logₐ(1) = 0 and logₐ(a) = 1 for every valid base","c2":"this page"}},{"id":"r4","name":"Inverse identities","values":{"c1":"logₐ(aˣ) = x and a^(logₐ(x)) = x — log and exp undo each other","c2":"this page"}},{"id":"r5","name":"Common & natural logs","values":{"c1":"log(x) is base 10; ln(x) is base e ≈ 2.71828","c2":"[Common and Natural Logs](!/algebra/logarithms/common-natural)"}},{"id":"r6","name":"Properties","values":{"c1":"domain (0, ∞), range ℝ, monotonicity set by base, one-to-one","c2":"[Properties of Logarithms](!/algebra/logarithms/properties)"}},{"id":"r7","name":"Rules","values":{"c1":"product, quotient, power, change of base — each inverts an exponent law","c2":"[Logarithm Rules](!/algebra/logarithms/rules)"}},{"id":"r8","name":"Equations","values":{"c1":"convert to exponential form or apply the one-to-one property; check domain","c2":"[Logarithmic Equations](!/algebra/logarithms/equations)"}},{"id":"r9","name":"Inequalities","values":{"c1":"direction is preserved when a > 1, reversed when 0 < a < 1","c2":"[Logarithmic Inequalities](!/algebra/logarithms/inequalities)"}},{"id":"r10","name":"Graphs","values":{"c1":"passes through (1, 0) and (a, 1); vertical asymptote at x = 0","c2":"[Graphing Logarithmic Functions](!/algebra/logarithms/graphs)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Logarithm Rules"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Rule","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Worked example","type":"text"}],"items":[{"id":"r1","name":"Product","values":{"c1":"logₐ(x·y) = logₐ(x) + logₐ(y)","c2":"log₂(8·4) = log₂(8) + log₂(4) = 3 + 2 = 5"}},{"id":"r2","name":"Quotient","values":{"c1":"logₐ(x⁄y) = logₐ(x) − logₐ(y)","c2":"log₃(81⁄9) = log₃(81) − log₃(9) = 4 − 2 = 2"}},{"id":"r3","name":"Power","values":{"c1":"logₐ(xⁿ) = n · logₐ(x)","c2":"log₂(8³) = 3 · log₂(8) = 3 · 3 = 9"}},{"id":"r4","name":"Change of base","values":{"c1":"logₐ(x) = log_b(x) ⁄ log_b(a), any valid base b","c2":"log₂(7) = log(7) ⁄ log(2) ≈ 0.845 ⁄ 0.301 ≈ 2.807"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Properties of Logarithms"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Behavior","features":[{"id":"c1","name":"Base a > 1","type":"text"},{"id":"c2","name":"Base 0 < a < 1","type":"text"}],"items":[{"id":"r1","name":"Monotonicity","values":{"c1":"strictly increasing","c2":"strictly decreasing"}},{"id":"r2","name":"As x → 0⁺","values":{"c1":"logₐ(x) → −∞","c2":"logₐ(x) → +∞"}},{"id":"r3","name":"As x → ∞","values":{"c1":"logₐ(x) → +∞","c2":"logₐ(x) → −∞"}},{"id":"r4","name":"Inequality direction (when applying logₐ)","values":{"c1":"preserved","c2":"reversed"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Evaluate a logarithm", href: "/algebra/methods/evaluate-logarithms", desc: "Ask \"which exponent?\", use the key values, or change the base for a calculator.", level: "composite", here: "#3" },
      { skill: "Solve a logarithmic equation", href: "/algebra/methods/logarithmic-equations", desc: "Condense to one log, convert to exponential form or equate arguments, then check the domain.", level: "composite", here: "#8" },
      { skill: "Solve a logarithmic inequality", href: "/algebra/methods/logarithmic-inequalities", desc: "Remove the logs keeping or flipping the direction by the base, then intersect with the domain.", level: "composite", here: "#9" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Expand and condense logarithms", href: "/algebra/methods/expand-condense-logarithms", desc: "Break one log into a sum of simple logs, or fold a sum back into one log.", level: "composite" },
      { skill: "Solve an exponential equation with logarithms", href: "/algebra/methods/exponential-equations-logarithms", desc: "Isolate the power, take a log of both sides, bring the exponent down, solve.", level: "composite" },
      { skill: "Solve an exponential inequality", href: "/algebra/methods/exponential-inequalities", desc: "Match bases and compare exponents; flip the sign when the base is between 0 and 1.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
    ] },
    { title: "Inequality methods", items: [
      { skill: "Solve a linear inequality", href: "/algebra/inequalities/methods/linear-inequalities", desc: "Solve like an equation, but flip the sign when multiplying or dividing by a negative.", level: "composite" },
      { skill: "Solve a quadratic inequality", href: "/algebra/inequalities/methods/quadratic-inequalities", desc: "Find the roots, then read the sign from the parabola or a sign chart.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/logarithms')
const keyWords = [
  'logarithms',
  'logarithm definition',
  'log base',
  'common logarithm',
  'natural logarithm',
  'logarithm rules',
  'logarithmic equations',
  'logarithm properties',
  'inverse of exponentiation',
  'log and exponential relationship',
  'change of base formula',
  'logarithmic functions',
  'logarithmic inequalities',
  'graphing logarithms'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation (reference): why each restriction exists
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Forbidden case</th>
      <th style="${tableHeaders.aggregation}">Why it fails</th>
      <th style="${tableHeaders.aggregation}">Example of breakdown</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Base a &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">most non-integer exponents produce complex or undefined values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−2)^(1⁄2) is not a real number</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Base a = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0ᶜ = 0 for every c &gt; 0; no exponent yields any other output</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₀(5) has no solution</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Base a = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1ᶜ = 1 for every c; one logarithm would have to represent every number</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₁(7) is incoherent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Argument b ≤ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">aᶜ is positive when a &gt; 0; cannot equal zero or a negative number</td>
      <td style="padding: 12px 15px; color: #34495e;">log₂(−4), log₃(0) undefined</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — comparison: a > 1 vs 0 < a < 1 behavior
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Behavior</th>
      <th style="${tableHeaders.comparison} text-align: center;">Base a &gt; 1</th>
      <th style="${tableHeaders.comparison} text-align: center;">Base 0 &lt; a &lt; 1</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">strictly increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">strictly decreasing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">As x → 0⁺</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">logₐ(x) → −∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">logₐ(x) → +∞</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">As x → ∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">logₐ(x) → +∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">logₐ(x) → −∞</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Inequality direction (when applying logₐ)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">preserved</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">reversed</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — aggregation (reference with examples): the four logarithm rules
  const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Rule</th>
      <th style="${tableHeaders.aggregation}">Formula</th>
      <th style="${tableHeaders.aggregation}">Worked example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x·y) = logₐ(x) + logₐ(y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₂(8·4) = log₂(8) + log₂(4) = 3 + 2 = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quotient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(x⁄y) = logₐ(x) − logₐ(y)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₃(81⁄9) = log₃(81) − log₃(9) = 4 − 2 = 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(xⁿ) = n · logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log₂(8³) = 3 · log₂(8) = 3 · 3 = 9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Change of base</td>
      <td style="padding: 12px 15px; color: #34495e;">logₐ(x) = log_b(x) ⁄ log_b(a), any valid base b</td>
      <td style="padding: 12px 15px; color: #34495e;">log₂(7) = log(7) ⁄ log(2) ≈ 0.845 ⁄ 0.301 ≈ 2.807</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: subtopic index for the page
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Topic</th>
      <th style="${tableHeaders.summary}">Central idea</th>
      <th style="${tableHeaders.summary}">Reference</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(b) = c is equivalent to aᶜ = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this page</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Base &amp; argument</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">require a &gt; 0, a ≠ 1, and b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this page</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(1) = 0 and logₐ(a) = 1 for every valid base</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this page</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse identities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(aˣ) = x and a^(logₐ(x)) = x — log and exp undo each other</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">this page</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Common &amp; natural logs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">log(x) is base 10; ln(x) is base e ≈ 2.71828</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/logarithms/common-natural" style="${linkStyle}">Common and Natural Logs</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Properties</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">domain (0, ∞), range ℝ, monotonicity set by base, one-to-one</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/logarithms/properties" style="${linkStyle}">Properties of Logarithms</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rules</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product, quotient, power, change of base — each inverts an exponent law</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/logarithms/rules" style="${linkStyle}">Logarithm Rules</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">convert to exponential form or apply the one-to-one property; check domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/logarithms/equations" style="${linkStyle}">Logarithmic Equations</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inequalities</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direction is preserved when a &gt; 1, reversed when 0 &lt; a &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/logarithms/inequalities" style="${linkStyle}">Logarithmic Inequalities</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Graphs</td>
      <td style="padding: 12px 15px; color: #34495e;">passes through (1, 0) and (a, 1); vertical asymptote at x = 0</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/algebra/logarithms/graphs" style="${linkStyle}">Graphing Logarithmic Functions</a></td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "What is a Logarithm?") — template H,
    // open question. Running instance: 2 to what power gives 10? Old obj1 text
    // is kept in sectionsContent.obj1, unused; its paragraphs, pitfall aside
    // and the powers-table demo frame with its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciNarrowTable = ciTableOpen(['exponent tried', '2 to that power', 'compared with 10']) +
      ciRow(['3', '8', 'too small']) +
      ciRow(['4', '16', 'too big'], { shade: true }) +
      ciRow(['3.5', '11.31', 'too big']) +
      ciRow(['3.3', '9.85', 'too small'], { shade: true }) +
      ciRow(['3.32', '9.987', 'too small']) +
      ciRow(['3.322', '10.0005', 'just over'], { shade: true, last: true, color: '#2563EB', cols: [1] }) +
      '</tbody></table>'

    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
## Core Vocabulary
 
- [Logarithm](!/algebra/definitions#logarithm) — the exponent to which a base must be raised to produce a given number
- [Base (of a Logarithm)](!/algebra/definitions#base_(of_a_logarithm)) — the number $a$ in $\\log_a(b)$; must be positive and not equal to $1$
- [Argument (of a Logarithm)](!/algebra/definitions#argument_(of_a_logarithm)) — the number $b$ in $\\log_a(b)$; must be positive
 
## Special Bases
 
- [Common Logarithm](!/algebra/definitions#common_logarithm) — base $10$, written $\\log(x)$
- [Natural Logarithm](!/algebra/definitions#natural_logarithm) — base $e$, written $\\ln(x)$
- [Euler's Number (e)](!/algebra/definitions#euler's_number_(e)) — the irrational constant $e \\approx 2.71828$
 
## Rules
 
- [Product Rule (Logarithms)](!/algebra/definitions#product_rule_(logarithms)) — $\\log_a(xy) = \\log_a(x) + \\log_a(y)$
- [Quotient Rule (Logarithms)](!/algebra/definitions#quotient_rule_(logarithms)) — $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$
- [Power Rule (Logarithms)](!/algebra/definitions#power_rule_(logarithms)) — $\\log_a(x^n) = n \\cdot \\log_a(x)$
- [Change of Base Formula](!/algebra/definitions#change_of_base_formula) — $\\log_a(x) = \\log_b(x) / \\log_b(a)$
 
## Properties and Behavior
 
- [Monotonicity](!/algebra/definitions#monotonicity) — increasing for $a > 1$, decreasing for $0 < a < 1$
- [One-to-One Property](!/algebra/definitions#one-to-one_property) — if $\\log_a(x) = \\log_a(y)$ then $x = y$
- [Logarithmic Function](!/algebra/definitions#logarithmic_function) — domain $(0, \\infty)$, range $(-\\infty, \\infty)$, vertical asymptote at $x = 0$
- [Logarithmic Equation](!/algebra/definitions#logarithmic_equation) — an equation where the variable appears inside a logarithm
- [Logarithmic Inequality](!/algebra/definitions#logarithmic_inequality) — inequality direction depends on the base

## Formulas Used on This Page

- [Logarithm of the Base](!/algebra/formulas#logarithm_of_the_base) — $\\log_a(a) = 1$
- [Logarithm of One](!/algebra/formulas#logarithm_of_one) — $\\log_a(1) = 0$
- [Logarithm of an Exponential](!/algebra/formulas#logarithm_of_an_exponential) — $\\log_a(a^x) = x$
- [Exponential of a Logarithm](!/algebra/formulas#exponential_of_a_logarithm) — $a^{\\log_a(x)} = x$

`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
  link: '',
},

   obj1: {
  title: `What is a Logarithm?`,
  content: `A logarithm answers the question: to what power must a base be raised to produce a given number? The expression $\\log_a(b)$ asks for the exponent that satisfies $a^{?} = b$.

The notation $\\log_a(b) = c$ is read as "log base $a$ of $b$ equals $c$." This statement is equivalent to the exponential form $a^c = b$. The two expressions encode identical information — one solved for the exponent, the other presenting the complete power relationship.

Consider $\\log_2(8) = 3$. This asks: what power of $2$ gives $8$? Since $2^3 = 8$, the answer is $3$. Similarly, $\\log_{10}(1000) = 3$ because $10^3 = 1000$, and $\\log_5(25) = 2$ because $5^2 = 25$.

@academic[pitfall,aside:true,width:35%:Swapping base and exponent
Rewriting $\\log_2(8) = 3$ as $3^2 = 8$ puts the answer in the base, and $3^2 = 9$, not $8$. The base stays the base: $2^3 = 8$.
[Read more](!#pitfall-swapping-base-and-exponent)]@

The base sits as a subscript, the argument sits inside parentheses, and the output is the exponent. Every logarithm can be rewritten as an exponential equation, and every exponential equation can be rewritten using logarithms. This duality is the foundation of all logarithmic work — converting between forms is often the first step in solving problems.`,
  before: ``,
  after: ``,
  link: '',
},
   obj2: {
  title: `Restrictions on Base and Argument`,
  content: `Not every combination of base and argument produces a valid logarithm. Two restrictions apply.

The base $a$ must satisfy $a > 0$ and $a \\neq 1$. A negative base would produce complex or undefined values for most exponents — $(-2)^{1/2}$ is not a real number. A base of zero fails because $0^c = 0$ for positive $c$, meaning no exponent could produce any result other than zero. A base of one fails because $1^c = 1$ for all $c$, meaning every number would need the same logarithm, which is incoherent. Bases between zero and one are valid and produce decreasing logarithmic functions.

The argument $b$ must satisfy $b > 0$.

`,
  contentAfterRule1: `

Attempting to compute $\\log_2(-4)$ or $\\log_3(0)$ has no solution.

These restrictions are not arbitrary conventions — they emerge directly from the behavior of exponential functions. The [properties](!/algebra/logarithms/properties) of logarithms and the shape of their [graphs](!/algebra/logarithms/graphs) all follow from these fundamental constraints.`,
  before: ``,
  after: ``,
  link: '',
},
   obj3: {
  title: `Key Logarithmic Values`,
  content: `Two values hold for every valid base and appear constantly in calculations.

The first: $\\log_a(1) = 0$ for any base $a$. This follows immediately from the exponential form. Since $a^0 = 1$ for every positive $a \\neq 1$, the exponent that produces $1$ is always zero. The point $(1, 0)$ lies on every logarithmic graph.

The second: $\\log_a(a) = 1$ for any base $a$. Since $a^1 = a$, raising the base to the first power returns the base itself. The exponent that produces the base is always one. The point $(a, 1)$ lies on every logarithmic graph.

These values serve as anchors. When sketching [graphs](!/algebra/logarithms/graphs), they provide two guaranteed points. When checking calculations, they offer quick verification — if a formula gives $\\log_3(1) \\neq 0$, something has gone wrong.

Additional values follow patterns. For base $10$: $\\log_{10}(10) = 1$, $\\log_{10}(100) = 2$, $\\log_{10}(1000) = 3$, and so on — each multiplication by $10$ increases the logarithm by $1$. For base $2$: $\\log_2(2) = 1$, $\\log_2(4) = 2$, $\\log_2(8) = 3$, $\\log_2(16) = 4$. Recognizing powers of the base makes mental calculation possible.`,
  before: ``,
  after: ``,
  link: '',
},
   obj4: {
  title: `Inverse Identities`,
  content: `Logarithms and exponentials undo each other. Two identities express this relationship and arise whenever the operations are composed.

The first identity: $\\log_a(a^x) = x$. Taking the logarithm of an exponential with the same base extracts the exponent. The expression $\\log_2(2^5)$ equals $5$ without calculation — the logarithm simply returns what the exponent was. This works because logarithm asks "what power of $a$ gives $a^x$?" and the answer is obviously $x$.

The second identity: $a^{\\log_a(x)} = x$. Raising the base to a logarithmic power returns the original argument. The expression $3^{\\log_3(7)}$ equals $7$ without calculation — the exponential returns what the argument was. This works because $\\log_a(x)$ is precisely the power that produces $x$ when applied to base $a$.

These identities are not tricks to memorize but logical necessities. If $f(x) = a^x$ and $g(x) = \\log_a(x)$, then $f$ and $g$ are inverse functions: $f(g(x)) = x$ and $g(f(x)) = x$. Each operation reverses the other.

In practice, these identities simplify expressions and solve [equations](!/algebra/logarithms/equations). Recognizing when an expression contains a logarithm and exponential with matching bases allows immediate simplification.`,
  before: ``,
  after: ``,
  link: '',
},
   obj5: {
  title: `Common and Natural Logarithms`,
  content: `Two bases appear so frequently that they receive special notation.

The common logarithm uses base $10$ and is written $\\log(x)$ without a subscript, or sometimes $\\log_{10}(x)$ for clarity. Base $10$ aligns with the decimal system, making common logarithms natural for expressing orders of magnitude, pH calculations, and decibel scales.

The natural logarithm uses base $e \\approx 2.71828$ and is written $\\ln(x)$.

`,
  contentAfterRule3: `

Natural logarithms dominate theoretical mathematics, physics, and any context involving continuous growth or decay.

Both notations are shorthand. The statement $\\log(100) = 2$ means $\\log_{10}(100) = 2$. The statement $\\ln(e^3) = 3$ means $\\log_e(e^3) = 3$. Converting between bases uses a formula covered in [logarithm rules](!/algebra/logarithms/rules).

To evaluate log, ln or a logarithm in any other base directly, use the [log calculator](!/calculators/log-calculator).`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Common and Natural Logs](!/algebra/logarithms/common-natural) →@`,
  link: '/algebra/logarithms/common-natural',
},
   obj6: {
  title: `Properties of Logarithms`,
  content: `Logarithmic functions possess structural characteristics that determine their behavior across the entire domain.


The domain of $\\log_a(x)$ is all positive real numbers — only positive arguments are permitted. The range is all real numbers — logarithms can produce any output, positive or negative. For a base $a > 1$, as $x$ approaches zero from the right, the logarithm decreases without bound, and as $x$ increases without bound, the logarithm also increases, but slowly. For $0 < a < 1$ both directions reverse.

Monotonicity depends on the base.

`,
  contentAfterRule2: `

This property is critical when solving [inequalities](!/algebra/logarithms/inequalities).

The one-to-one property follows from monotonicity: if $\\log_a(x) = \\log_a(y)$, then $x = y$. No two distinct inputs can produce the same output. This property justifies a key technique in solving [equations](!/algebra/logarithms/equations) — when both sides of an equation are logarithms with the same base, the arguments must be equal.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Properties of Logarithms](!/algebra/logarithms/properties) →@`,
  link: '/algebra/logarithms/properties',
},
   obj7: {
  title: `Logarithm Rules`,
  content: `The rules of logarithms transform how arguments combine under the logarithm function. Each rule corresponds to an exponent law, inverted.

The product rule: $\\log_a(xy) = \\log_a(x) + \\log_a(y)$. Logarithms convert multiplication into addition. This follows from $a^m \\cdot a^n = a^{m+n}$ — if the exponents add when bases multiply, then logarithms of products split into sums.

The quotient rule: $\\log_a(x/y) = \\log_a(x) - \\log_a(y)$. Division becomes subtraction. The power rule: $\\log_a(x^n) = n \\cdot \\log_a(x)$. Exponents come down as coefficients.

@academic[pitfall,aside:true,width:35%:Splitting the logarithm of a sum
Writing $\\log_2(4 + 4)$ as $\\log_2(4) + \\log_2(4) = 4$ treats a sum like a product. The true value is $\\log_2(8) = 3$.
[Read more](!#pitfall-splitting-the-logarithm-of-a-sum)]@

These rules allow expanding complex logarithms into simpler pieces and condensing sums of logarithms into single expressions. Both skills appear constantly when solving [equations](!/algebra/logarithms/equations). The change of base formula converts logarithms from one base to another, enabling calculator computation for any base.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithm Rules](!/algebra/logarithms/rules) →@`,
  link: '/algebra/logarithms/rules',
},
   obj8: {
  title: `Logarithmic Equations`,
  content: `Equations involving logarithms appear in two main forms: those where the logarithm equals a constant, and those where logarithms appear on both sides.

An equation like $\\log_2(x) = 5$ converts directly to exponential form: $x = 2^5 = 32$. The logarithm definition provides the solution method. An equation like $\\log_3(x - 1) = \\log_3(7)$ uses the one-to-one property: since the logarithms are equal and have the same base, the arguments must match, giving $x - 1 = 7$ and $x = 8$.

@academic[pitfall,aside:true,width:35%:Rejecting a negative solution
Rejecting $x = -1$ in $\\log_2(x + 5) = 2$ because it is negative throws away the only solution. The condition is on the argument: $-1 + 5 = 4 > 0$ and $\\log_2(4) = 2$, so $x = -1$ is valid.
[Read more](!#pitfall-rejecting-a-negative-solution)]@

More complex equations require the [rules](!/algebra/logarithms/rules) to combine or separate logarithms before these techniques apply. Every solution must be checked against domain restrictions — the argument of every logarithm must be positive. Extraneous solutions that violate these restrictions must be rejected. The [logarithmic equation solver](!/algebra/calculators/equations/logarithmic) works through both forms step by step and rejects answers outside the domain.

Logarithms also solve exponential equations when matching bases fails. An equation like $3^x = 7$ has no integer solution, but taking logarithms of both sides and applying the power rule yields $x = \\log(7)/\\log(3)$.

@academic[pitfall,aside:true,width:35%:Reading a ratio of logs as a log of a ratio
Turning $\\frac{\\log(7)}{\\log(3)}$ into $\\log\\left(\\frac{7}{3}\\right) \\approx 0.368$ applies the quotient rule where it does not hold. The two logs are divided as numbers: $x \\approx \\frac{0.845}{0.477} \\approx 1.771$.
[Read more](!#pitfall-reading-a-ratio-of-logs-as-a-log-of-a-ratio)]@

The answer $x = \\log(7)/\\log(3)$ is a ratio of two separate logarithms, one in the numerator and one in the denominator. A calculator evaluates each of them on its own, $\\log(7) \\approx 0.845$ and $\\log(3) \\approx 0.477$, and only then are the two values divided. A quick estimate shows what size of answer to expect: $3^1 = 3$ and $3^2 = 9$ lie on either side of $7$, so $x$ must fall between $1$ and $2$. Substituting the result back into $3^x$ should return a value close to $7$.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithmic Equations](!/algebra/logarithms/equations) →@`,
  link: '/algebra/logarithms/equations',
},
  obj9: {
  title: `Logarithmic Inequalities`,
  content: `Solving logarithmic inequalities follows the same algebraic steps as equations, with one critical addition: the base determines whether the inequality direction is preserved or reversed.

When the base satisfies $a > 1$, the logarithm is increasing. Larger arguments produce larger outputs, so inequality direction is preserved. If $\\log_2(x) > 3$, then $x > 2^3 = 8$.

When the base satisfies $0 < a < 1$, the logarithm is decreasing. Larger arguments produce smaller outputs, so inequality direction reverses. If $\\log_{1/2}(x) > 3$, then $x < (1/2)^3 = 1/8$.

Domain restrictions apply throughout. Every argument must remain positive, and this constraint intersects with the algebraic solution. The [properties](!/algebra/logarithms/properties) page covers monotonicity in detail; the [graphs](!/algebra/logarithms/graphs) page shows why direction reversal occurs visually.

The [logarithmic inequality solver](!/algebra/calculators/inequalities/logarithmic) applies the base rule and the domain check step by step.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Logarithmic Inequalities](!/algebra/logarithms/inequalities) →@`,
  link: '/algebra/logarithms/inequalities',
},
   obj10: {
  title: `Graphing Logarithmic Functions`,
  content: `The graph of $y = \\log_a(x)$ has a distinctive shape determined by the [properties](!/algebra/logarithms/properties) of the function.

Every logarithmic graph passes through $(1, 0)$ because $\\log_a(1) = 0$ for all bases. Every graph also passes through $(a, 1)$ because $\\log_a(a) = 1$. A vertical asymptote exists at $x = 0$ — the graph approaches the $y$-axis but never touches it, plunging toward $-\\infty$ as $x$ approaches zero from the right when $a > 1$ (and rising toward $+\\infty$ when $0 < a < 1$).

The base controls the overall direction. For $a > 1$, the graph rises from left to right. For $0 < a < 1$, the graph falls. Larger bases (when greater than one) produce flatter curves; the function grows more slowly.

Transformations shift, stretch, and reflect the basic shape. Horizontal shifts move the asymptote. Vertical shifts raise or lower the curve. Reflections flip across axes. Writing equations from transformed graphs requires identifying the new asymptote location and key points.`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Graphing Logarithmic Functions](!/algebra/logarithms/graphs) →@`,
  link: '/algebra/logarithms/graphs',
},
    obj11:{
      title:`Summary of Logarithms`,
      content:`This page introduces the foundational ideas of logarithms and points to the deeper coverage in each subtopic. The table below collects every subtopic in one place — its central idea and the page where it receives full treatment — useful as a study reference and as navigation when arriving at a related topic from elsewhere on the site.`,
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
  
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes cause most wrong answers in early work with logarithms. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Two of the four slips misread what a logarithm is: the exponential form puts the numbers in the wrong places, or a negative value of $x$ is taken for a negative argument. The other two use rules that do not exist, one splitting the logarithm of a sum and one turning a ratio of logarithms into the logarithm of a ratio. Converting back to exponential form, $\\log_a(x) = y$ exactly when $a^y = x$, checks every one of them.`,
      link:'',
    }

  }

const introContent = {
  title: `The Inverse of Exponentiation`,
  content: `Exponentiation answers the question: given a base and an exponent, what is the result? Logarithms reverse this process, answering: given a base and a result, what exponent produced it? This inverse relationship makes logarithms essential wherever exponential growth or decay appears — compound interest, radioactive decay, sound intensity, earthquake magnitude, and countless other phenomena.

The expression $\\log_a(b) = c$ states that $a^c = b$. The logarithm extracts the exponent. Once this connection is clear, logarithms transform from mysterious notation into a natural extension of the exponential ideas already familiar from earlier algebra.`,
};




const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Logarithms",
    "description": "Learn logarithms from definition to application: base and argument rules, inverse identities, common and natural logs, properties, rules, equations, and graphs.",
    "url": "https://www.learnmathclass.com/algebra/logarithms",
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
      "name": "Logarithms"
    },
    "teaches": [
      "Logarithm definition and exponential-logarithmic conversion",
      "Base and argument restrictions",
      "Key values and inverse identities",
      "Common and natural logarithms",
      "Logarithm rules: product, quotient, power, change of base",
      "Logarithmic equations, inequalities, and graphs"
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
        "name": "Algebra",
        "item": "https://www.learnmathclass.com/algebra"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Logarithms",
        "item": "https://www.learnmathclass.com/algebra/logarithms"
      }
    ]
  }
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpLogAnchors = { kind: 'pieces', svgTitle: 'log base 2, e and 10 all pass through (1, 0) and through (a, 1)', xRange: [0, 11], yRange: [-3, 4],
    pieces: [
      { fn: (x) => Math.log2(x), from: 0.02, to: 11, ends: [null, null], color: 'f', label: { text: 'log₂ x', x: 10.5, y: Math.log2(10.5), pos: 'n' } },
      { fn: (x) => Math.log(x), from: 0.02, to: 11, ends: [null, null], color: 'g', label: { text: 'ln x', x: 10.5, y: Math.log(10.5), pos: 'n' } },
      { fn: (x) => Math.log10(x), from: 0.002, to: 11, ends: [null, null], color: 'r', label: { text: 'log₁₀ x', x: 10.5, y: Math.log10(10.5), pos: 'n' } },
    ],
    points: [{ x: 1, y: 0 }, { x: 2, y: 1 }, { x: Math.E, y: 1 }, { x: 10, y: 1 }],
    notes: [{ x: 0.3, y: 3.6, text: 'each passes through (a, 1)', pos: 'e' },
      { x: 0.3, y: 3.05, text: 'and every one passes through (1, 0)', pos: 'e' }],
    caption: 'log_a(1) = 0 and log_a(a) = 1 for every base' };
  const fpLogMirror = { kind: 'pieces', svgTitle: '2^x and log base 2 of x are reflections in y = x', xRange: [-2, 7], yRange: [-1.5, 5.37],
    pieces: [
      { fn: (x) => x, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[-1.5, 5.3]] },
      { fn: (x) => 2 ** x, from: -2, to: 7, ends: [null, null], color: 'f', label: { text: 'y = 2ˣ', x: 1.6, y: 2 ** 1.6, pos: 'w' } },
      { fn: (x) => Math.log2(x), from: 0.36, to: 7, ends: [null, null], color: 'g', label: { text: 'y = log₂ x', x: 6, y: Math.log2(6), pos: 's' } },
    ],
    points: [{ x: 2, y: 4, label: '(2, 4)', pos: 'nw' }, { x: 4, y: 2, label: '(4, 2)', pos: 'se' }],
    notes: [{ x: 4.7, y: 4.7, text: 'y = x', pos: 'e', color: 'g' }],
    caption: 'log₂(2ˣ) = x: (2, 4) on 2ˣ becomes (4, 2) on log₂ x' };

  const conceptIntroFigures = {
    narrowTable: ciNarrowTable,
  };

  const demoUnits = {
    table: demoUnitFrame({
      svg: powersTableDiagrams['b2-default'],
      caption: 'Powers of 2: read the table backwards for log&#8322;',
      text: 'The table lists 2&#8304;, 2&#185;, 2&#178;, &#8230; with their values 1, 2, 4, 8, &#8230;; a logarithm reads it in the other direction, from value to exponent: log&#8322; 8 = 3 because 8 sits in the row of 2&#179;. Every logarithm question is a lookup in the right base&#8217;s table. Change the base and read off its logarithms on the',
      href: '/algebra/visual-tools/powers-table',
      linkText: 'powers table',
    }),
    anchors: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogAnchors),
      caption: 'Two points every logarithm shares',
      text: 'log&#8322; x, ln x and log&#8321;&#8320; x drawn together. All three cross the axis at x = 1, because a&#8304; = 1 for every base, so log_a(1) = 0. Each also reaches height 1 exactly at its own base, (2, 1), (e, 1) and (10, 1), because a&#185; = a. The larger the base, the further right that second anchor sits and the flatter the curve.',
    }),
    mirror: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogMirror),
      caption: 'The logarithm undoes the exponential',
      text: '2&#739; and log&#8322; x are mirror images in the dashed line y = x. The point (2, 4) on 2&#739; says 2&#178; = 4; its mirror (4, 2) on log&#8322; x says log&#8322;(4) = 2. Following one graph and then the other returns to the start, which is what the identities log_a(a&#739;) = x and a^(log_a x) = x state in symbols.',
    }),
  };

  const logInequalityCases = {
    prefaceTitle: 'The one extra check',
    preface: 'Logarithmic inequalities are solved with the same algebraic steps as equations, with one critical addition: the base decides whether the inequality direction is kept or reversed.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Domain restrictions apply in both cases: every argument must stay positive, and that constraint intersects with the algebraic solution.',
    parent: {
      kicker: 'Logarithmic inequality',
      formula: '$\\log_a(x) > c$',
      splitBy: 'the base $a$',
    },
    cases: [
      {
        id: 'increasing', condition: '$a > 1$',
        count: { n: '↑' },
        headline: 'Direction preserved',
        desc: 'the logarithm is increasing: larger arguments produce larger outputs',
        example: '$\\log_2(x) > 3 \\Rightarrow x > 2^3 = 8$',
      },
      {
        id: 'decreasing', condition: '$0 < a < 1$',
        count: { n: '↓' },
        headline: 'Direction reversed',
        desc: 'the logarithm is decreasing: larger arguments produce smaller outputs',
        example: '$\\log_{1/2}(x) > 3 \\Rightarrow x < (1/2)^3 = 1/8$',
      },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Overview-only
  // questions: the 2-to-what-power-gives-10 table and the swapped-base pitfall
  // (both under "What is a Logarithm?"), the base-1 and base-0 rows of the
  // restrictions table, the two points every graph shares (Key Values figure)
  // and the thirty-questions fact box under Properties.
  const faqQuestions = {
    obj1: {
      question: "What is $\\log_2(10)$?",
      answer: "About $3.3219$. No whole power of $2$ gives $10$: $2^3 = 8$ is too small and $2^4 = 16$ too big, so the answer lies between $3$ and $4$. Trying exponents in between narrows it down: $2^{3.3} \\approx 9.85$, $2^{3.32} \\approx 9.987$, $2^{3.322} \\approx 10.0005$. On a calculator, the change of base formula gives it directly: $\\log_2(10) = \\frac{\\log(10)}{\\log(2)} = \\frac{1}{0.30103} \\approx 3.3219$.",
      sectionId: "1"
    },
    obj2: {
      question: "Is $\\log_2(8) = 3$ the same as $3^2 = 8$?",
      answer: "No. The base of the logarithm stays the base of the power, and the value of the logarithm becomes the exponent: $\\log_2(8) = 3$ means $2^3 = 8$. Writing $3^2 = 8$ puts the answer in the base, and the check fails at once, since $3^2 = 9$. Read $\\log_a(b) = c$ as the question what power of $a$ gives $b$, and the answer $c$ always lands in the exponent.",
      sectionId: "1"
    },
    obj3: {
      question: "Why can't a logarithm have base $1$?",
      answer: "Because every power of $1$ is $1$. The logarithm $\\log_1(7)$ would ask for an exponent with $1^c = 7$, and none exists, while $\\log_1(1)$ would accept every exponent at once, so no single value can be the answer. Base $0$ fails the same way, since $0^c = 0$ for every positive $c$. Bases between $0$ and $1$, such as $\\frac{1}{2}$, are allowed and give decreasing logarithms.",
      sectionId: "2"
    },
    obj4: {
      question: "Do all logarithm graphs pass through the same point?",
      answer: "Yes, through $(1, 0)$, because $a^0 = 1$ for every valid base, so $\\log_a(1) = 0$. Each graph also passes through $(a, 1)$, because $a^1 = a$, but that point is different for every base: $(2, 1)$ for $\\log_2(x)$, $(e, 1)$ for $\\ln(x)$ and $(10, 1)$ for $\\log(x)$. The larger the base, the further right that second point sits and the flatter the curve.",
      sectionId: "3"
    },
    obj5: {
      question: "How many yes-or-no questions does it take to find a number among a billion?",
      answer: "At most $30$. Each answer halves the possibilities that remain, so the number of questions is the number of halvings that bring a billion down to one, which is $\\log_2(10^9) \\approx 29.9$. Since $2^{30} = 1{,}073{,}741{,}824$ is just over a billion, $30$ halvings always suffice. The slow growth of the logarithm is the point: a thousand times more possibilities need only about $10$ more questions.",
      sectionId: "6"
    }
  }

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'swapping-base-and-exponent', name: `Swapping base and exponent`, errorAt: 1,
        what: `A logarithm is rewritten in exponential form, but the three numbers land in the wrong places: the value of the logarithm becomes the base of the power instead of its exponent.`,
        wrong: [`$$\\log_2(8) = 3$$`, `$$\\implies 3^2 = 8$$`],
        right: [`$$\\log_2(8) = 3$$`, `The base of the logarithm is the base of the power, the value of the logarithm is the exponent, and the argument is the result.`, `$$\\iff 2^3 = 8$$`],
        why: `Both forms use the same three numbers, and the small subscript base is easy to read as just another number to place.`,
        check: `Work out the power that was written. $3^2 = 9$, which is not $8$, while $2^3 = 8$ is true.` },
      { id: 'splitting-the-logarithm-of-a-sum', name: `Splitting the logarithm of a sum`, errorAt: 1,
        what: `The product rule is applied to a sum, as if the logarithm could be distributed over addition.`,
        wrong: [`$$\\log_2(4 + 4)$$`, `$$= \\log_2(4) + \\log_2(4) = 2 + 2 = 4$$`],
        right: [`$$\\log_2(4 + 4)$$`, `Add first, then take the logarithm.
$$= \\log_2(8) = 3$$`, `No rule splits the logarithm of a sum. The product rule needs a product: $\\log_2(4 \\cdot 4) = \\log_2(16) = 4 = \\log_2(4) + \\log_2(4)$.`],
        why: `The product rule looks like the distributive law, and the habit of distributing over a sum carries over to the logarithm.`,
        check: `Try the simplest numbers. $\\log_{10}(1 + 1) = \\log_{10}(2) \\approx 0.301$, but $\\log_{10}(1) + \\log_{10}(1) = 0$.` },
      { id: 'rejecting-a-negative-solution', name: `Rejecting a negative solution`, errorAt: 3,
        what: `The domain check is applied to the variable instead of to the arguments, so a negative value of $x$ is thrown out even though every argument is positive.`,
        wrong: [`$$\\log_2(x + 5) = 2$$`, `$$\\implies x + 5 = 2^2 = 4$$`, `$$\\implies x = -1$$`, `And $x = -1$ is rejected because it is negative, leaving no solution.`],
        right: [`$$\\log_2(x + 5) = 2$$`, `$$\\implies x + 5 = 2^2 = 4$$`, `$$\\implies x = -1$$`, `The domain is $x + 5 > 0$, that is $x > -5$. The value $x = -1$ satisfies it, and $\\log_2(-1 + 5) = \\log_2(4) = 2$. The solution is $x = -1$.`],
        why: `The rule "logarithms of negative numbers do not exist" gets shortened to "negative numbers are not allowed", and the condition moves from the argument to $x$.`,
        check: `Substitute the candidate into each argument and look at the sign of the argument, not the sign of $x$.` },
      { id: 'reading-a-ratio-of-logs-as-a-log-of-a-ratio', name: `Reading a ratio of logs as a log of a ratio`, errorAt: 2,
        what: `After solving an exponential equation with logarithms, the answer is a quotient of two logarithms, and the quotient rule is applied to it backwards.`,
        wrong: [`$$3^x = 7$$`, `$$\\implies x = \\frac{\\log(7)}{\\log(3)}$$`, `$$= \\log(7) - \\log(3) = \\log\\left(\\frac{7}{3}\\right) \\approx 0.368$$`],
        right: [`$$3^x = 7$$`, `$$\\implies x = \\frac{\\log(7)}{\\log(3)}$$`, `The two logarithms are evaluated separately and then divided.
$$\\approx \\frac{0.845}{0.477} \\approx 1.771$$`],
        why: `The quotient rule $\\log\\left(\\frac{x}{y}\\right) = \\log(x) - \\log(y)$ also has a fraction and logarithms in it, and the two forms look alike at a glance. The rule is about the logarithm of a quotient, not a quotient of logarithms.`,
        check: `Raise $3$ to the answer. $3^{0.368} \\approx 1.50$, far from $7$, while $3^{1.771} \\approx 7.00$.` },
    ],
  };

   return {
  props: {
    pageTheorems,
    pitfallData,
    faqQuestions,
    logInequalityCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj6Table,
    obj7Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Logarithms: Definition, Rules & Properties | Learn Math Class",
      description: "Learn logarithms from definition to application: base and argument rules, inverse identities, common and natural logs, properties, rules, equations, and graphs.",
      keywords: keyWords.join(", "),
      url: "/algebra/logarithms",
      name: "Logarithms"
    },
  }
}
   }

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function LogarithmsPage({ pageTheorems,  pitfallData,faqQuestions, logInequalityCases,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj6Table,
  obj7Table,
  summaryTable,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `2 to what power gives 10?`,
        content: [
          `Questions like this come up whenever something doubles: how many doublings turn 1 into 10? For 8 the answer is easy, $2^3 = 8$, and for 16 it is $4$. For 10 nothing obvious comes to mind.`,
        ],
      },
      {
        id: 'deadend',
        kind: 'instance',
        tone: 'break',
        lead: `The table of powers of 2 has no row for 10: it jumps from 8 straight to 16.`,
        content: [
          <div key={'unit-table'} dangerouslySetInnerHTML={{ __html: demoUnits.table }} />,
          `Values between the rows are what make logarithms more than a lookup, and the rest of the page is about them.`,
        ],
      },
      {
        id: 'approach',
        lead: `Close in on the answer: try exponents between 3 and 4 and watch 2 to that power approach 10.`,
        content: [
          `Each try says whether the exponent is too small or too big, so the gap keeps shrinking — the way a guessing game of "higher, lower" homes in on a number.`,
          ciTable('narrowTable'),
          `The exponent settles near $3.3219$: a definite number, even though no row of the table shows it.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [logarithm](!/algebra/definitions#logarithm) $\\log_a(b)$ is the exponent $c$ for which $a^c = b$: the power the base must be raised to in order to produce the number.`,
        formula: [
          `A logarithm answers the question: to what power must a base be raised to produce a given number? The expression $\\log_a(b)$ asks for the exponent that satisfies $a^{?} = b$.`,
          `The notation $\\log_a(b) = c$ is read as "log base $a$ of $b$ equals $c$." This statement is equivalent to the exponential form $a^c = b$. The two expressions encode identical information — one solved for the exponent, the other presenting the complete power relationship.`,
        ],
        footer: `So $\\log_2(10) \\approx 3.3219$, because $2^{3.3219} \\approx 10$ — and $\\log_2(8) = 3$ exactly.`,
      },
      {
        id: 'kind',
        lead: `A logarithm is a number — an exponent — and it is read back as a power.`,
        content: [
          `Consider $\\log_2(8) = 3$. This asks: what power of $2$ gives $8$? Since $2^3 = 8$, the answer is $3$. Similarly, $\\log_{10}(1000) = 3$ because $10^3 = 1000$, and $\\log_5(25) = 2$ because $5^2 = 25$.`,
          `@academic[pitfall,aside:true,width:35%:Swapping base and exponent
Rewriting $\\log_2(8) = 3$ as $3^2 = 8$ puts the answer in the base, and $3^2 = 9$, not $8$. The base stays the base: $2^3 = 8$.
[Read more](!#pitfall-swapping-base-and-exponent)]@`,
          `The base sits as a subscript, the argument sits inside parentheses, and the output is the exponent. Every logarithm can be rewritten as an exponential equation, and every exponential equation can be rewritten using logarithms. This duality is the foundation of all logarithmic work — converting between forms is often the first step in solving problems.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The table is persuasive, not a proof that the exponent exists.`,
        content: `Six tries suggest a value near $3.3219$; that such a number really exists, and only one, comes from $2^x$ growing steadily with no gaps or repeats. That also explains the limits on what a logarithm accepts: with a positive base other than $1$, only positive numbers can be reached, as the section on [restrictions on base and argument](!/algebra/logarithms#2) shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the restrictions on base and argument, key values, inverse identities, common and natural logarithms, and the properties and rules of logarithms.`,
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
          <Theorem key={'thm-logarithm-domain-range'} id="logarithm-domain-range" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-logarithms-restrictions-base-argument-matrix'}
            id="logarithms-restrictions-base-argument-matrix"
            title="Restrictions on Base and Argument"
            source="/algebra/logarithms"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-anchors'} dangerouslySetInnerHTML={{ __html: demoUnits.anchors }} />,
          `Sketching any logarithm can start from these two guaranteed points.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate a logarithm](!/algebra/methods/evaluate-logarithms) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-mirror'} dangerouslySetInnerHTML={{ __html: demoUnits.mirror }} />,
          `Every pair of mirror points across y = x is one instance of the two inverse identities.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-derivative-exp'} id="derivative-exp" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-logarithm-monotonic'} id="logarithm-monotonic" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          <DiagramFrame
            key={'feature-matrix-logarithms-properties-logarithms-matrix'}
            id="logarithms-properties-logarithms-matrix"
            title="Properties of Logarithms"
            source="/algebra/logarithms"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-logarithms-logarithm-rules-matrix'}
            id="logarithms-logarithm-rules-matrix"
            title="Logarithm Rules"
            source="/algebra/logarithms"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Logarithms move every operation one level down: products become sums, quotients differences, and powers multiples.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a logarithmic equation](!/algebra/methods/logarithmic-equations) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-diagram'}
            id="logarithmic-inequality-base-cases"
            title="Logarithmic inequalities: the base decides the direction"
            source="/algebra/logarithms"
          >
            <CaseSplit data={logInequalityCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a logarithmic inequality](!/algebra/methods/logarithmic-inequalities) →@`,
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
          <DiagramFrame
            key={'feature-matrix-logarithms-summary-logarithms-matrix'}
            id="logarithms-summary-logarithms-matrix"
            title="Summary of Logarithms"
            source="/algebra/logarithms"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
            id="logarithm-pitfalls"
            title="Common pitfalls with logarithms"
            source="/algebra/logarithms"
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
        title:`Logarithms FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Logarithms</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="children"  // or "children"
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