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
// const keyWords = [
//   "equivalent fractions",
//   "what are equivalent fractions",
//   "simplify fractions",
//   "simplest form",
//   "reduce fractions",
//   "lowest terms",
//   "common denominator",
//   "least common denominator",
//   "cross multiplication fractions",
//   "how to find equivalent fractions",
//   "equivalent fractions examples",
//   "simplifying fractions",
//   "fraction equivalence",
//   "same value fractions",
//   "GCF fractions"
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
// - [Equivalent Fractions](!/arithmetic/definitions#equivalent_fractions) — the central concept on this page
// - [Fraction](!/arithmetic/definitions#fraction) — the object whose equivalence is being examined
// - [Common Denominator](!/arithmetic/definitions#common_denominator) — built by rewriting fractions as equivalent forms with shared denominators
// - [Greatest Common Divisor](!/arithmetic/definitions#greatest_common_divisor) — used to reduce a fraction to simplest form`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
//   link: '',
// },
//     obj1: {
//     title: `What Are Equivalent Fractions`,
//     content: `Two fractions are equivalent when they represent the same portion of a whole. The fractions $\\frac{2}{3}$ and $\\frac{4}{6}$ are equivalent because both describe the same quantity, just divided into different numbers of pieces.

// Visually, equivalent fractions cover identical areas. A rectangle split into 3 equal parts with 2 shaded looks different from one split into 6 parts with 4 shaded, but the shaded region is the same size in both cases.

// Every fraction belongs to an infinite family of equivalent fractions. The fraction $\\frac{1}{2}$ is equivalent to $\\frac{2}{4}$, $\\frac{3}{6}$, $\\frac{4}{8}$, $\\frac{5}{10}$, and infinitely many others. All members of this family occupy the same point on the number line.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Creating Equivalent Fractions`,
//     content: `Multiplying both the numerator and denominator by the same nonzero number produces an equivalent fraction. Starting with $\\frac{3}{5}$ and multiplying both parts by 2 gives $\\frac{6}{10}$. Multiplying by 3 gives $\\frac{9}{15}$. All three fractions are equivalent.

// This process works because multiplying by $\\frac{n}{n}$ is the same as multiplying by 1, which does not change a value. The equation $\\frac{3}{5} \\times \\frac{2}{2} = \\frac{6}{10}$ shows that the transformation preserves quantity.

// Creating equivalent fractions with a specific denominator is essential for [adding and subtracting fractions](!/arithmetic/fractions/adding-subtracting). To rewrite $\\frac{2}{3}$ with denominator 12, determine what multiplies 3 to get 12. Since $3 \\times 4 = 12$, multiply both parts by 4: $\\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `Simplifying Fractions`,
//     content: `Simplifying a fraction means dividing both numerator and denominator by a common factor. The fraction $\\frac{12}{18}$ simplifies to $\\frac{6}{9}$ by dividing both parts by 2, and further to $\\frac{2}{3}$ by dividing by 3.

// The most efficient approach uses the [greatest common factor](!/arithmetic/divisibility/gcd). For $\\frac{12}{18}$, the GCF of 12 and 18 is 6. Dividing both parts by 6 in one step gives $\\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$.

// Simplifying does not change the fraction's value. It produces the same quantity written with smaller numbers, making further calculations easier and results cleaner.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Simplest Form`,
//     content: `A fraction is in simplest form when its numerator and denominator share no common factor other than 1. The fraction $\\frac{2}{3}$ is in simplest form because 2 and 3 have no common divisors except 1. The fraction $\\frac{4}{6}$ is not in simplest form because both 4 and 6 are divisible by 2.

// To verify simplest form, check whether any integer greater than 1 divides both parts evenly. If none exists, the fraction is fully simplified. Alternatively, compute the GCF; if it equals 1, the fraction is in simplest form.

// Simplest form is also called lowest terms or reduced form. Final answers are typically expected in this form unless a specific denominator is required.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Testing for Equivalence`,
//     content: `The cross-multiplication test determines whether two fractions are equivalent. For fractions $\\frac{a}{b}$ and $\\frac{c}{d}$, compute the cross products $a \\times d$ and $b \\times c$. If the products are equal, the fractions are equivalent.

// Testing $\\frac{3}{4}$ and $\\frac{9}{12}$: compute $3 \\times 12 = 36$ and $4 \\times 9 = 36$. The products match, confirming equivalence.

// Testing $\\frac{2}{5}$ and $\\frac{3}{7}$: compute $2 \\times 7 = 14$ and $5 \\times 3 = 15$. The products differ, so the fractions are not equivalent.

// Cross-multiplication also extends to [comparing fractions](!/arithmetic/fractions/comparing). When the cross products are unequal, the larger product indicates the larger fraction.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Equivalent Fractions on the Number Line`,
//     content: `Equivalent fractions mark the same location on the number line. The point representing $\\frac{1}{2}$ is identical to the point representing $\\frac{2}{4}$, $\\frac{3}{6}$, or $\\frac{50}{100}$. Different labels, same position.

// This perspective reinforces that equivalence is about value, not appearance. A fraction's position on the number line depends only on how much of the interval from 0 to 1 it covers, not on how finely that interval is subdivided.

// The density of equivalent fractions is unlimited. Between any two distinct points on the number line, infinitely many fractions exist, and each of those fractions has infinitely many equivalent forms.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Common Denominators`,
//     content: `Finding a common denominator means rewriting two or more fractions as equivalent fractions that share the same denominator. This process is necessary for [adding and subtracting fractions](!/arithmetic/fractions/adding-subtracting) with different denominators.

// Any common multiple of the denominators can serve as a common denominator. For $\\frac{1}{3}$ and $\\frac{1}{4}$, the denominators 3 and 4 share multiples 12, 24, 36, and so on. Using 12: $\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$.

// The [least common multiple](!/arithmetic/divisibility/lcm) produces the least common denominator (LCD). Using the LCD keeps numbers as small as possible. For denominators 6 and 8, the LCM is 24, so 24 is the LCD. Larger common denominators like 48 also work but result in bigger numbers that require simplification afterward.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//     obj8:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj9:{
//       title:``,
//       content:``,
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


//   const introContent = {
//   id: "intro",
//   title: "Same Value, Different Form",
//   content: `Equivalent fractions are different representations of the same value. The fractions $\\frac{1}{2}$, $\\frac{2}{4}$, and $\\frac{3}{6}$ all describe identical quantities despite having different numerators and denominators. Understanding equivalence is fundamental to comparing fractions, finding common denominators, and simplifying results.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What are equivalent fractions?",
//     answer: "Equivalent fractions represent the same value using different numerators and denominators. For example, 1/2, 2/4, and 3/6 are all equivalent — they describe the same quantity and occupy the same point on the number line.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you find equivalent fractions?",
//     answer: "Multiply both the numerator and denominator by the same nonzero number. For example, 3/5 × 2/2 = 6/10. Since multiplying by n/n equals multiplying by 1, the value stays the same while the form changes.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you simplify a fraction?",
//     answer: "Divide both the numerator and denominator by a common factor. For fastest results, divide by the greatest common factor (GCF). Example: 12/18 ÷ 6/6 = 2/3, since the GCF of 12 and 18 is 6.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What does simplest form mean?",
//     answer: "A fraction is in simplest form (or lowest terms) when the numerator and denominator share no common factor other than 1. The fraction 2/3 is in simplest form; 4/6 is not because both are divisible by 2.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How do you check if two fractions are equivalent?",
//     answer: "Use cross-multiplication: for a/b and c/d, compute a × d and b × c. If the products are equal, the fractions are equivalent. Example: 3/4 and 9/12 — since 3 × 12 = 36 and 4 × 9 = 36, they're equivalent.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the least common denominator?",
//     answer: "The least common denominator (LCD) is the smallest number that both denominators divide into evenly — it's the least common multiple (LCM) of the denominators. For 1/3 and 1/4, the LCD is 12.",
//     sectionId: "7"
//   },
//   obj7: {
//     question: "Why do we need common denominators?",
//     answer: "Adding and subtracting fractions requires common denominators so the pieces being combined are the same size. You can't directly add thirds and fourths — first convert both to twelfths.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "How do you rewrite a fraction with a specific denominator?",
//     answer: "Determine what number multiplies the original denominator to get the target. Multiply both numerator and denominator by that number. Example: 2/3 with denominator 12 — since 3 × 4 = 12, compute 2 × 4 / 3 × 4 = 8/12.",
//     sectionId: "2"
//   },
//   obj9: {
//     question: "What is the GCF method for simplifying fractions?",
//     answer: "Find the greatest common factor of the numerator and denominator, then divide both by it. This reduces the fraction to simplest form in one step. For 24/36, the GCF is 12, so 24/36 = 2/3.",
//     sectionId: "3"
//   },
//   obj10: {
//     question: "Do equivalent fractions occupy the same point on a number line?",
//     answer: "Yes. All equivalent fractions mark exactly the same location. The point for 1/2 is identical to 2/4, 3/6, or 50/100. Different labels, same position — equivalence is about value, not appearance.",
//     sectionId: "6"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Equivalent Fractions",
//     "description": "Learn equivalent fractions: how to create them, simplify to lowest terms, test for equivalence with cross-multiplication, and find common denominators for operations.",
//     "url": "https://www.learnmathclass.com/arithmetic/fractions/equivalent",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "Elementary, Middle School",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Equivalent Fractions"
//     },
//     "teaches": [
//       "Definition of equivalent fractions",
//       "Creating equivalent fractions by multiplication",
//       "Simplifying fractions using GCF",
//       "Identifying simplest form",
//       "Cross-multiplication test for equivalence",
//       "Equivalent fractions on the number line",
//       "Finding common denominators and LCD"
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
//         "name": "Fractions",
//         "item": "https://www.learnmathclass.com/arithmetic/fractions"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Equivalent Fractions",
//         "item": "https://www.learnmathclass.com/arithmetic/fractions/equivalent"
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
//   props: {
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Equivalent Fractions: Simplify & Find Common Denominators | Learn Math Class",
//       description: "Learn equivalent fractions: how to create them, simplify to lowest terms, test for equivalence with cross-multiplication, and find common denominators for operations.",
//       keywords: keyWords.join(", "),
//       url: "/arithmetic/fractions/equivalent",
//       name: "Equivalent Fractions"
//     },
//   }
// }
//    }

// export default function EquivalentFractionsPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {
    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Equivalent Fractions</h1>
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
//        <KeyTermsCard
//               id="0"
//               title={sectionsContent.obj0.title}
//               content={sectionsContent.obj0.content}
//               after={sectionsContent.obj0.after}
//               variant="light"
//             />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-26 | 2 tables (obj3 aggregation, obj8 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import TestSelector from '@/app/components/infographics/linear-algebra/TestSelector'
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
import renderFractionBar from '@/app/utils/illustrations/arithmetic/fractions/fractionBar'
import euclideanVisualizerDiagrams from '@/app/components/arithmetic/visualizers/euclideanVisualizerDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'

// FeatureMatrix 2026-11-14: replaces the table capstoneTable ("Equivalent Fractions at a Glance"); converted from the table's own cells.
const fm_capstoneTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Concept","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Equivalence definition","values":{"c1":"two fractions are equivalent when they represent the same value","c2":"1⁄2 = 2⁄4 = 3⁄6"}},{"id":"r2","name":"Scaling rule","values":{"c1":"multiplying both parts by the same nonzero number produces an equivalent fraction","c2":"3⁄5 × 2⁄2 = 6⁄10"}},{"id":"r3","name":"Why scaling preserves value","values":{"c1":"n⁄n = 1 for any nonzero n, so multiplying by it does not change the quantity","c2":"×(2⁄2) is just ×1"}},{"id":"r4","name":"Rewrite with target denominator","values":{"c1":"find what multiplies the original denominator to reach the target, scale both parts by it","c2":"2⁄3 → twelfths: ×4 → 8⁄12"}},{"id":"r5","name":"Simplest form","values":{"c1":"numerator and denominator share no factor other than 1 (equivalently, GCF = 1); also called lowest terms or reduced form","c2":"2⁄3 is simplest; 4⁄6 is not"}},{"id":"r6","name":"Cross-multiplication test","values":{"c1":"a⁄b = c⁄d if and only if a × d = b × c","c2":"3⁄4 vs 9⁄12: 3·12 = 36 = 4·9 ✓"}},{"id":"r7","name":"Cross-mult for [comparing](!/arithmetic/fractions/comparing)","values":{"c1":"when products differ, the larger product corresponds to the larger fraction","c2":"2⁄5 vs 3⁄7: 14 < 15 → 3⁄7 > 2⁄5"}},{"id":"r8","name":"Same point on number line","values":{"c1":"all members of an equivalence class mark the same location","c2":"1⁄2, 2⁄4, 50⁄100 all coincide"}},{"id":"r9","name":"LCD via [LCM](!/arithmetic/divisibility/lcm)","values":{"c1":"the least common denominator is the LCM of the denominators","c2":"denoms 6 and 8 → LCD = 24"}},{"id":"r10","name":"Any common multiple works","values":{"c1":"non-LCD common denominators are valid but produce larger numbers needing more simplification","c2":"48 works for denoms 6 and 8, but 24 is cleaner"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Simplifying Fractions"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Method","features":[{"id":"c1","name":"Procedure","type":"text"},{"id":"c2","name":"Example","type":"text"},{"id":"c3","name":"Best when","type":"text"}],"items":[{"id":"r1","name":"Iterative division","values":{"c1":"divide both parts by any shared factor, then repeat until none remain","c2":"12⁄18 ÷ 2⁄2 = 6⁄9 ÷ 3⁄3 = 2⁄3","c3":"small obvious factors are easier to spot than the GCF"}},{"id":"r2","name":"[GCF](!/arithmetic/divisibility/gcd) in one step","values":{"c1":"compute the GCF of numerator and denominator, divide both by it","c2":"12⁄18: GCF = 6 → 2⁄3","c3":"the GCF is known or easy to compute"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Simplify fractions", href: "/arithmetic/methods/simplify-fractions", desc: "Reduce a fraction to lowest terms: divide the numerator and the denominator by their GCD, as in $\\frac{84}{126} = \\frac{2}{3}$.", level: "composite", here: "#3" },
    ] },
    { title: "More arithmetic methods", items: [
      { skill: "Find the GCD by prime factorization", href: "/arithmetic/methods/gcd-prime-factorization", desc: "Factor both numbers into primes and keep the shared primes with the smaller exponent: $\\gcd(72, 120) = 2^3 \\cdot 3 = 24$.", level: "composite" },
      { skill: "Find the GCD with the Euclidean algorithm", href: "/arithmetic/methods/gcd-euclidean-algorithm", desc: "Replace the pair $(a, b)$ by $(b, a \\bmod b)$ until the remainder is $0$; the last nonzero remainder is the GCD. No factoring needed.", level: "composite" },
      { skill: "Multiply fractions", href: "/arithmetic/methods/multiply-fractions", desc: "Multiply numerators together and denominators together, $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}$, cancelling common factors first.", level: "composite" },
    ] },
  ],
  hub: { href: "/arithmetic/methods", label: "All arithmetic methods" },
};

export async function getStaticProps(){
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('arithmetic', ['equivalent-fractions-short'])

const keyWords = [
  "equivalent fractions",
  "what are equivalent fractions",
  "simplify fractions",
  "simplest form",
  "reduce fractions",
  "lowest terms",
  "common denominator",
  "least common denominator",
  "cross multiplication fractions",
  "how to find equivalent fractions",
  "equivalent fractions examples",
  "simplifying fractions",
  "fraction equivalence",
  "same value fractions",
  "GCF fractions"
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

  // obj3 — aggregation: two simplification methods side by side
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Method</th>
      <th style="${tableHeaders.aggregation}">Procedure</th>
      <th style="${tableHeaders.aggregation}">Example</th>
      <th style="${tableHeaders.aggregation}">Best when</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Iterative division</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide both parts by any shared factor, then repeat until none remain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">12⁄18 ÷ 2⁄2 = 6⁄9 ÷ 3⁄3 = 2⁄3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">small obvious factors are easier to spot than the GCF</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/arithmetic/divisibility/gcd" style="${linkStyle}">GCF</a> in one step</td>
      <td style="padding: 12px 15px; color: #34495e;">compute the GCF of numerator and denominator, divide both by it</td>
      <td style="padding: 12px 15px; color: #34495e;">12⁄18: GCF = 6 → 2⁄3</td>
      <td style="padding: 12px 15px; color: #34495e;">the GCF is known or easy to compute</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary capstone: methods, identities, and facts across the page
  const capstoneTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Concept</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equivalence definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two fractions are equivalent when they represent the same value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1⁄2 = 2⁄4 = 3⁄6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scaling rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplying both parts by the same nonzero number produces an equivalent fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3⁄5 × 2⁄2 = 6⁄10</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Why scaling preserves value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n⁄n = 1 for any nonzero n, so multiplying by it does not change the quantity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">×(2⁄2) is just ×1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rewrite with target denominator</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">find what multiplies the original denominator to reach the target, scale both parts by it</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁄3 → twelfths: ×4 → 8⁄12</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Simplest form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">numerator and denominator share no factor other than 1 (equivalently, GCF = 1); also called lowest terms or reduced form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁄3 is simplest; 4⁄6 is not</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cross-multiplication test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a⁄b = c⁄d if and only if a × d = b × c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3⁄4 vs 9⁄12: 3·12 = 36 = 4·9 ✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cross-mult for <a href="/arithmetic/fractions/comparing" style="${linkStyle}">comparing</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when products differ, the larger product corresponds to the larger fraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2⁄5 vs 3⁄7: 14 &lt; 15 → 3⁄7 &gt; 2⁄5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Same point on number line</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all members of an equivalence class mark the same location</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1⁄2, 2⁄4, 50⁄100 all coincide</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">LCD via <a href="/arithmetic/divisibility/lcm" style="${linkStyle}">LCM</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the least common denominator is the LCM of the denominators</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">denoms 6 and 8 → LCD = 24</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Any common multiple works</td>
      <td style="padding: 12px 15px; color: #34495e;">non-LCD common denominators are valid but produce larger numbers needing more simplification</td>
      <td style="padding: 12px 15px; color: #34495e;">48 works for denoms 6 and 8, but 24 is cleaner</td>
    </tr>
  </tbody>
</table>
`


    // Concept introduction (section 1, "What Are Equivalent Fractions") —
    // template F, two descriptions shown to agree. Running instance: 2/3, 4/6
    // and 8/12. Old obj1 text is kept in sectionsContent.obj1, unused; its
    // three paragraphs and the equivBars demo frame with its line are carried
    // in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciBothTable = ciTableOpen(['fraction', 'shaded part of one bar', 'by arithmetic: numerator ÷ denominator']) +
      ciRow(['2/3', '2 of 3 equal pieces', '0.666…']) +
      ciRow(['4/6', '4 of 6 equal pieces', '0.666…'], { shade: true }) +
      ciRow(['8/12', '8 of 12 equal pieces', '0.666…'], { color: '#2563EB', cols: [2] }) +
      ciRow(['3/4', '3 of 4 equal pieces', '0.75 — a different amount'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
- [Equivalent Fractions](!/arithmetic/definitions#equivalent_fractions) — the central concept on this page
- [Fraction](!/arithmetic/definitions#fraction) — the object whose equivalence is being examined
- [Common Denominator](!/arithmetic/definitions#common_denominator) — built by rewriting fractions as equivalent forms with shared denominators
- [Greatest Common Divisor](!/arithmetic/definitions#greatest_common_divisor) — used to reduce a fraction to simplest form`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Arithmetic Definitions](!/arithmetic/definitions) →@`,
  link: '',
},
    obj1: {
    title: `What Are Equivalent Fractions`,
    content: `Two fractions are equivalent when they represent the same portion of a whole. The fractions $\\frac{2}{3}$ and $\\frac{4}{6}$ are equivalent because both describe the same quantity, just divided into different numbers of pieces.

Visually, equivalent fractions cover identical areas. A rectangle split into 3 equal parts with 2 shaded looks different from one split into 6 parts with 4 shaded, but the shaded region is the same size in both cases.

Every fraction belongs to an infinite family of equivalent fractions. The fraction $\\frac{1}{2}$ is equivalent to $\\frac{2}{4}$, $\\frac{3}{6}$, $\\frac{4}{8}$, $\\frac{5}{10}$, and infinitely many others. All members of this family occupy the same point on the number line.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Creating Equivalent Fractions`,
    content: `@academic[rule_plain:Multiplying both the numerator and denominator by the same nonzero number produces an equivalent fraction.]@

Starting with $\\frac{3}{5}$ and multiplying both parts by 2 gives $\\frac{6}{10}$. Multiplying by 3 gives $\\frac{9}{15}$. All three fractions are equivalent.

@academic[pitfall,aside:true,width:35%:Adding the same number
Adding $2$ to both parts of $\\frac{3}{5}$ gives $\\frac{5}{7}$, a larger value: $\\frac{5}{7} \\approx 0.71$, while $\\frac{3}{5} = 0.6$. Multiplying both parts by $2$ keeps the value: $\\frac{6}{10}$.
[Read more](!#pitfall-adding-the-same-number)]@

This process works because multiplying by $\\frac{n}{n}$ is the same as multiplying by 1, which does not change a value. The equation $\\frac{3}{5} \\times \\frac{2}{2} = \\frac{6}{10}$ shows that the transformation preserves quantity.

Creating equivalent fractions with a specific denominator is essential for [adding and subtracting fractions](!/arithmetic/fractions/adding-subtracting). To rewrite $\\frac{2}{3}$ with denominator 12, determine what multiplies 3 to get 12. Since $3 \\times 4 = 12$, multiply both parts by 4: $\\frac{2 \\times 4}{3 \\times 4} = \\frac{8}{12}$.


Not every target denominator can be reached. For a fraction in simplest form, the new denominator must be a multiple of the old one, so $\\frac{1}{3}$ cannot be rewritten over $10$, $100$ or $1000$: no power of $10$ is a multiple of $3$. The same holds for $\\frac{1}{7}$, and for every fraction in simplest form whose denominator has a prime factor other than $2$ and $5$. Simplifying first matters: $\\frac{3}{6}$ can be rewritten over $10$, because it equals $\\frac{1}{2} = \\frac{5}{10}$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Simplifying Fractions`,
    content: `Simplifying a fraction means dividing both numerator and denominator by a common factor. The fraction $\\frac{12}{18}$ simplifies to $\\frac{6}{9}$ by dividing both parts by 2, and further to $\\frac{2}{3}$ by dividing by 3.


The most efficient approach uses the [greatest common factor](!/arithmetic/divisibility/gcd).

@academic[example:Example
For $\\frac{12}{18}$, the GCF of 12 and 18 is 6. Dividing both parts by 6 in one step gives $\\frac{12 \\div 6}{18 \\div 6} = \\frac{2}{3}$.]@

Simplifying does not change the fraction's value. It produces the same quantity written with smaller numbers, making further calculations easier and results cleaner.

The [fraction calculator](!/calculators/fraction-calculator) reduces every result to simplest form, so you can use it to check your own simplification.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Simplest Form`,
    content: `A fraction is in simplest form when its numerator and denominator share no common factor other than 1. The fraction $\\frac{2}{3}$ is in simplest form because 2 and 3 have no common divisors except 1. The fraction $\\frac{4}{6}$ is not in simplest form because both 4 and 6 are divisible by 2.

@academic[pitfall,aside:true,width:35%:Stopping before simplest form
Dividing $\\frac{12}{18}$ by $2$ and stopping at $\\frac{6}{9}$ leaves the common factor $3$. One more division gives $\\frac{2}{3}$, where the GCF of $2$ and $3$ is $1$.
[Read more](!#pitfall-stopping-before-simplest-form)]@

To verify simplest form, check whether any integer greater than 1 divides both parts evenly. If none exists, the fraction is fully simplified. Alternatively, compute the GCF; if it equals 1, the fraction is in simplest form.

Simplest form is also called lowest terms or reduced form. Final answers are typically expected in this form unless a specific denominator is required.

Every fraction in a family of equivalent fractions reduces to the same simplest form: $\\frac{4}{6}$, $\\frac{6}{9}$ and $\\frac{12}{18}$ all reduce to $\\frac{2}{3}$. This makes simplest form the standard name of the value, and two fractions are equivalent exactly when they reduce to the same simplest form.

@academic[punchline:Every family of equivalent fractions has exactly one member in simplest form, the one whose parts have GCF 1.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Testing for Equivalence`,
    content: `The cross-multiplication test determines whether two fractions are equivalent. For fractions $\\frac{a}{b}$ and $\\frac{c}{d}$, compute the cross products $a \\times d$ and $b \\times c$. If the products are equal, the fractions are equivalent.

@academic[example:Example
Testing $\\frac{3}{4}$ and $\\frac{9}{12}$: compute $3 \\times 12 = 36$ and $4 \\times 9 = 36$. The products match, confirming equivalence.]@

@academic[example:Example
Testing $\\frac{2}{5}$ and $\\frac{3}{7}$: compute $2 \\times 7 = 14$ and $5 \\times 3 = 15$. The products differ, so the fractions are not equivalent.]@

@academic[pitfall,aside:true,width:35%:Pairing a product with the wrong fraction
Crediting $15 = 5 \\times 3$ to $\\frac{2}{5}$ because it contains the $5$ makes $\\frac{2}{5}$ look larger than $\\frac{3}{7}$. Each product goes with the fraction whose numerator it uses: $14$ with $\\frac{2}{5}$, $15$ with $\\frac{3}{7}$, so $\\frac{3}{7}$ is larger.
[Read more](!#pitfall-pairing-a-product-with-the-wrong-fraction)]@

Cross-multiplication also extends to [comparing fractions](!/arithmetic/fractions/comparing). When the cross products are unequal, the larger product indicates the larger fraction.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Equivalent Fractions on the Number Line`,
    content: `Equivalent fractions mark the same location on the number line. The point representing $\\frac{1}{2}$ is identical to the point representing $\\frac{2}{4}$, $\\frac{3}{6}$, or $\\frac{50}{100}$. Different labels, same position.

This perspective reinforces that equivalence is about value, not appearance. A fraction's position on the number line depends only on how much of the interval from 0 to 1 it covers, not on how finely that interval is subdivided.

The density of equivalent fractions is unlimited. Between any two distinct points on the number line, infinitely many fractions exist, and each of those fractions has infinitely many equivalent forms.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Common Denominators`,
    content: `Finding a common denominator means rewriting two or more fractions as equivalent fractions that share the same denominator. This process is necessary for [adding and subtracting fractions](!/arithmetic/fractions/adding-subtracting) with different denominators.

Any common multiple of the denominators can serve as a common denominator.

@academic[example:Example
For $\\frac{1}{3}$ and $\\frac{1}{4}$, the denominators 3 and 4 share multiples 12, 24, 36, and so on. Using 12: $\\frac{1}{3} = \\frac{4}{12}$ and $\\frac{1}{4} = \\frac{3}{12}$.]@

@academic[pitfall,aside:true,width:35%:Changing only the denominator
Writing $\\frac{1}{3}$ as $\\frac{1}{12}$ changes the value: $\\frac{1}{12}$ is only a quarter of $\\frac{1}{3}$. The numerator takes the same factor $4$: $\\frac{1}{3} = \\frac{4}{12}$.
[Read more](!#pitfall-changing-only-the-denominator)]@

The [least common multiple](!/arithmetic/divisibility/lcm) produces the least common denominator (LCD). Using the LCD keeps numbers as small as possible. For denominators 6 and 8, the LCM is 24, so 24 is the LCD. Larger common denominators like 48 also work but result in bigger numbers that require simplification afterward.`,
    before: ``,
    after: ``,
    link: '',
  },

    obj8:{
      title:`Equivalent Fractions at a Glance`,
      content:`The page covered what equivalence means, how to create equivalent fractions, how to simplify to lowest terms, how to test equivalence with cross-multiplication, and how to build common denominators. The table below distills the methods and identities worth keeping at hand.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:``,
      content:``,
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


    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes cause many of the wrong answers when fractions are rewritten, simplified or compared. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip changes the value of a fraction while seeming only to rewrite it. Equivalent fractions multiply or divide the numerator and the denominator by the same number and never add to them, simplifying goes on until the GCF is $1$, each cross product belongs to the fraction whose numerator it uses, and a new denominator needs a matching new numerator. Cross-multiplying the old fraction with the new one, or finding the GCF of the result, catches every slip.`,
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
  title: "Same Value, Different Form",
  content: `Equivalent fractions are different representations of the same value. The fractions $\\frac{1}{2}$, $\\frac{2}{4}$, and $\\frac{3}{6}$ all describe identical quantities despite having different numerators and denominators. Understanding equivalence is fundamental to comparing fractions, finding common denominators, and simplifying results.`
}

// FAQ pass: cut six case-A questions (equivalent fractions, creating them,
// simplifying, simplest form, testing for equivalence, number line — each has
// its own h2 with a defining first line), the GCF-method question (owned by
// /arithmetic/divisibility/gcd, which already answers "How is GCD used to
// simplify fractions?") and the why-common-denominators question (owned by
// /arithmetic/fractions/adding-subtracting). Kept the specific-denominator
// rewrite, reframed the LCD question to the choice people actually face
// (the lcm page owns the plain LCD definition), and invented the n/n question.
// FAQ pass 2026-10-31: rewrote obj1 — "Do you have to use the least common
// denominator?" repeated the question on /algebra/equations/rational; it now
// asks whether multiplying the denominators is enough, keeping the
// any-common-multiple point (6 and 8: 48 against the LCD 24). Rewrote obj2's
// last sentence, which said no rewrite exists when the target is not a
// multiple of the original denominator; the page shows 3/6 over 10 works once
// simplified. Kept obj3. Added 1/3 over powers of ten (last paragraph and the
// run-of-nines fact under "Creating Equivalent Fractions"), adding the same
// number to both parts (the first pitfall) and the 16/64 digit cancelling
// (fact box under "Simplifying Fractions").
const faqQuestions = {
  obj1: {
    question: "Can you just multiply the denominators to get a common denominator?",
    answer: "Yes, the product of the denominators is always a common denominator, but not always the least one. For $\\frac{1}{3}$ and $\\frac{1}{4}$ the product $12$ is also the least common denominator. For denominators $6$ and $8$ the product is $48$, while the LCD, their [least common multiple](!/arithmetic/divisibility/lcm), is $24$. The larger choice still gives the right answer, only with bigger numbers that need simplifying afterward.",
    sectionId: "7"
  },
  obj2: {
    question: "How do you rewrite a fraction with a specific denominator?",
    answer: "Work out what the original denominator must be multiplied by to reach the target, then apply that same factor to the numerator. To write $\\frac{2}{3}$ with denominator $12$: since $3 \\times 4 = 12$, multiply both parts by $4$, giving $\\frac{8}{12}$. If the target is not a multiple of the denominator, simplify first: $\\frac{3}{6}$ cannot be scaled to tenths, but it equals $\\frac{1}{2} = \\frac{5}{10}$. If even the simplest form's denominator does not divide the target, no rewrite exists.",
    sectionId: "2"
  },
  obj3: {
    question: "Why can you multiply the numerator and denominator by the same number?",
    answer: "Because doing so multiplies the fraction by 1. Multiplying 3/5 by 2/2 gives 6/10, and 2/2 equals 1, so the value cannot change — only the way it is written. The same reasoning runs backward when simplifying: dividing both parts by a common factor divides by a disguised 1. Multiplying the two parts by different numbers does change the value.",
    sectionId: "2"
  },
  obj4: {
    question: "Why can't 1/3 be written with a denominator of 10 or 100?",
    answer: "Because a fraction in simplest form can only be rewritten over a multiple of its own denominator, and no power of $10$ is a multiple of $3$: powers of $10$ have only the prime factors $2$ and $5$. The same holds for $\\frac{1}{7}$ and any simplest-form fraction whose denominator has another prime factor. When the denominator has no factor $2$ or $5$ at all, a run of nines works instead: $\\frac{1}{7} = \\frac{142857}{999999}$.",
    sectionId: "2"
  },
  obj5: {
    question: "Does adding the same number to the top and bottom give an equivalent fraction?",
    answer: "No, apart from a fraction equal to $1$, adding changes the value; multiplying or dividing both parts is what keeps it. Adding $2$ to both parts of $\\frac{3}{5}$ gives $\\frac{5}{7} \\approx 0.71$, while $\\frac{3}{5} = 0.6$: both parts grow by the same amount, but not in the same proportion. Cross-multiplying confirms it, since $3 \\times 7 = 21$ and $5 \\times 5 = 25$ differ. Subtracting the same number from both parts fails the same way.",
    sectionId: "pitfalls"
  },
  obj6: {
    question: "Why does cancelling the 6s in $\\frac{16}{64}$ give the right answer?",
    answer: "By luck. Striking out a digit that appears in both parts is not a valid step; only a common factor can be divided out. In $\\frac{16}{64}$ the real common factor is $16$, and $\\frac{1}{4}$ happens to match. The move usually fails: crossing out the 2s in $\\frac{12}{24}$ leaves $\\frac{1}{4}$, but $\\frac{12}{24} = \\frac{1}{2}$. Among two-digit fractions below $1$, apart from pairs like $\\frac{30}{60}$, only $\\frac{16}{64}$, $\\frac{19}{95}$, $\\frac{26}{65}$ and $\\frac{49}{98}$ survive it.",
    sectionId: "3"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Equivalent Fractions",
    "description": "Learn equivalent fractions: how to create them, simplify to lowest terms, test for equivalence with cross-multiplication, and find common denominators for operations.",
    "url": "https://www.learnmathclass.com/arithmetic/fractions/equivalent",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "Elementary, Middle School",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Equivalent Fractions"
    },
    "teaches": [
      "Definition of equivalent fractions",
      "Creating equivalent fractions by multiplication",
      "Simplifying fractions using GCF",
      "Identifying simplest form",
      "Cross-multiplication test for equivalence",
      "Equivalent fractions on the number line",
      "Finding common denominators and LCD"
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
        "name": "Fractions",
        "item": "https://www.learnmathclass.com/arithmetic/fractions"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Equivalent Fractions",
        "item": "https://www.learnmathclass.com/arithmetic/fractions/equivalent"
      }
    ]
  }
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const eqTrack = (n, y, c) => [{ fn: () => y, from: 0, to: 1, ends: [null, null], color: 'g' }].concat(Array.from({ length: n + 1 }, (_, k) => ({ fn: () => y, from: k / n, to: k / n, ends: [k / n === 0.5 ? 'closed' : 'open', k / n === 0.5 ? 'closed' : 'open'], color: k / n === 0.5 ? c : 'g' })));
  const fbEquivBars = { kind: 'bars', svgTitle: '2/3, 4/6 and 8/12 shade the same length of equal wholes', rows: [{ n: 3, k: 2, label: '2/3', partLabels: true }, { n: 6, k: 4, label: '4/6', color: 'r', partLabels: true }, { n: 12, k: 8, label: '8/12', color: 'g' }],
    notes: [{ text: 'each row cuts the parts of the row above in half' }, { text: 'the shaded length never changes: 2/3 = 4/6 = 8/12' }], caption: 'Finer cuts, the same amount' };
  const fpEquivLine = { kind: 'pieces', svgTitle: 'Three number lines from 0 to 1 cut into halves, quarters and sixths: 1/2, 2/4 and 3/6 sit at the same point', xRange: [-0.08, 1.1], yRange: [0.3, 3.8], xStep: 0.5, yStep: 10, xLetter: ' ', yLetter: ' ',
    pieces: [].concat(eqTrack(2, 3, 'f'), eqTrack(4, 2, 'r'), eqTrack(6, 1, 'f')),
    vlines: [{ x: 0.5, label: '' }],
    notes: [{ x: 0.5, y: 3, text: '1/2', pos: 'ne', color: 'f' }, { x: 0.5, y: 2, text: '2/4', pos: 'ne', color: 'r' }, { x: 0.5, y: 1, text: '3/6', pos: 'ne', color: 'f' }, { x: 1.02, y: 3, text: 'halves', pos: 'e' }, { x: 1.02, y: 2, text: 'quarters', pos: 'e' }, { x: 1.02, y: 1, text: 'sixths', pos: 'e' }],
    caption: 'Different labels, one point' };
  const fbCommonDen = { kind: 'bars', svgTitle: '1/3 = 4/12 and 1/4 = 3/12: both rewritten in twelfths', labelWidth: 78, rows: [{ n: 3, k: 1, label: '1/3', partLabels: true }, { n: 12, k: 4, label: '= 4/12' }, { n: 4, k: 1, label: '1/4', color: 'r', partLabels: true }, { n: 12, k: 3, label: '= 3/12', color: 'r' }],
    notes: [{ text: '12 is a multiple of both 3 and 4, so both fit into twelfths' }, { text: 'now the parts have the same size and can be compared or added' }], caption: 'A common denominator: one part size for both' };
  const conceptIntroFigures = {
    bothTable: ciBothTable,
  };

  const demoUnits = {
    simplify: demoUnitFrame({
      svg: euclideanVisualizerDiagrams.classic,
      caption: 'gcd(252, 105) = 21: the factor that reduces 105/252 to 5/12',
      text: 'Simplifying a fraction means dividing numerator and denominator by their greatest common divisor, and the algorithm finds it without factoring: 252 = 105 &#183; 2 + 42, 105 = 42 &#183; 2 + 21, 42 = 21 &#183; 2, so the gcd is 21 and 105/252 = 5/12 in one step. Find the reducing factor for any fraction on the',
      href: '/arithmetic/visual-tools/euclidean-algorithm',
      linkText: 'Euclidean algorithm visualizer',
    }),
    equivBars: demoUnitFrame({
      svg: renderFractionBar(fbEquivBars),
      caption: 'Same amount, finer cuts',
      text: 'Three bars of the same length. The first is cut into thirds with 2 shaded. Cutting every third in half gives sixths, and the same shaded length is now 4 sixths; cutting again gives 8 twelfths. The shading never moves, so 2/3 = 4/6 = 8/12: multiplying numerator and denominator by the same number only cuts the same amount more finely.',
    }),
    equivLine: demoUnitFrame({
      svg: renderFunctionPlotV4(fpEquivLine),
      caption: 'Equivalent fractions share one point',
      text: 'The interval from 0 to 1 is marked in halves, quarters and sixths. On each line the filled point is half-way: 1/2, 2/4 and 3/6. The dashed line shows that all three are the same point; only the spacing of the marks around it differs.',
    }),
    commonDen: demoUnitFrame({
      svg: renderFractionBar(fbCommonDen),
      caption: 'Rewriting 1/3 and 1/4 in twelfths',
      text: '1/3 and 1/4 use parts of different sizes, so they cannot be compared or added part by part. Twelve is a multiple of both 3 and 4: one third is exactly 4 twelfths and one quarter is exactly 3 twelfths. Rewritten as 4/12 and 3/12, both fractions count parts of the same size.',
    }),
  };

  // MistakeFix batch 8, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-the-same-number', name: `Adding the same number`, errorAt: 0,
        what: `To build an equivalent fraction, the same number is added to the numerator and the denominator instead of multiplying them by it. Subtracting the same number from both parts is the same mistake run backward.`,
        wrong: [`$\\frac{3}{5} = \\frac{3 + 2}{5 + 2} = \\frac{5}{7}$.`],
        right: [`$\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10}$. Multiplying by $\\frac{2}{2}$ is multiplying by $1$, so the value stays $0.6$.`],
        why: `The rule is remembered as "do the same thing to the top and the bottom", and adding feels like doing the same thing. Adding changes both parts by the same amount, but not in the same proportion, so the value moves.`,
        check: `Cross-multiply. For $\\frac{3}{5}$ and $\\frac{5}{7}$, $3 \\times 7 = 21$ and $5 \\times 5 = 25$ differ, so they are not equivalent. For $\\frac{3}{5}$ and $\\frac{6}{10}$, $3 \\times 10 = 30$ and $5 \\times 6 = 30$ match.` },
      { id: 'stopping-before-simplest-form', name: `Stopping before simplest form`, errorAt: 0,
        what: `When simplifying step by step, one common factor is divided out and the result is taken as final, although the new numerator and denominator still share a factor.`,
        wrong: [`$\\frac{12}{18} = \\frac{12 \\div 2}{18 \\div 2} = \\frac{6}{9}$, and the work stops there.`],
        right: [`$6$ and $9$ still share the factor $3$, so $\\frac{6}{9} = \\frac{6 \\div 3}{9 \\div 3} = \\frac{2}{3}$. Dividing by the GCF $6$ at once gives the same $\\frac{2}{3}$ in one step.`],
        why: `The first factor spotted, often $2$, is divided out, the new numbers look small, and the final check is skipped.`,
        check: `Find the GCF of the final numerator and denominator. For $\\frac{6}{9}$ it is $3$, so the fraction is not finished; for $\\frac{2}{3}$ it is $1$.` },
      { id: 'pairing-a-product-with-the-wrong-fraction', name: `Pairing a product with the wrong fraction`, errorAt: 1,
        what: `When cross products are used to compare two fractions, each product is credited to the fraction whose denominator it contains, and the comparison comes out reversed.`,
        wrong: [`For $\\frac{2}{5}$ and $\\frac{3}{7}$,`, `The product $5 \\times 3 = 15$ contains the $5$ of $\\frac{2}{5}$, so the larger product $15$ is taken to mean that $\\frac{2}{5}$ is larger.`],
        right: [`For $\\frac{2}{5}$ and $\\frac{3}{7}$,`, `Each product belongs to the fraction whose numerator it uses. $2 \\times 7 = 14$ goes with $\\frac{2}{5}$ and $5 \\times 3 = 15$ goes with $\\frac{3}{7}$. Since $14 < 15$, $\\frac{2}{5} < \\frac{3}{7}$.`],
        why: `Every cross product mixes one number from each fraction, so both fractions appear in it, and the crossing lines of the method do not show which way to read the result.`,
        check: `The cross products are the numerators over the common denominator $5 \\times 7 = 35$: $\\frac{2}{5} = \\frac{14}{35}$ and $\\frac{3}{7} = \\frac{15}{35}$. In decimals, $\\frac{2}{5} = 0.4$ and $\\frac{3}{7} \\approx 0.43$.` },
      { id: 'changing-only-the-denominator', name: `Changing only the denominator`, errorAt: 0,
        what: `When fractions are rewritten over a common denominator, the new denominator is written in, but the numerator is left as it was.`,
        wrong: [`With the common denominator $12$, $\\frac{1}{3}$ becomes $\\frac{1}{12}$ and $\\frac{1}{4}$ becomes $\\frac{1}{12}$, so the two fractions now look equal.`],
        right: [`$3 \\times 4 = 12$, so the numerator of $\\frac{1}{3}$ is also multiplied by $4$: $\\frac{1}{3} = \\frac{4}{12}$. And $4 \\times 3 = 12$, so $\\frac{1}{4} = \\frac{3}{12}$.`],
        why: `The goal of the step is the common denominator, so attention goes to the bottom of the fraction. Changing only the denominator cuts the whole into smaller parts but keeps the same number of them, so the amount shrinks.`,
        check: `Cross-multiply the old and new fraction. For $\\frac{1}{3}$ and $\\frac{1}{12}$, $1 \\times 12 = 12$ and $3 \\times 1 = 3$ differ; for $\\frac{1}{3}$ and $\\frac{4}{12}$, $1 \\times 12 = 12$ and $3 \\times 4 = 12$ match.` },
    ],
  };

  // TestSelector 2026-11-14: Which equivalence test to use (obj5).
  const equivalenceTestSelector = {
    question: 'Which test shows that two fractions are equivalent?',
    intro: 'Look at the two fractions first. If that settles nothing, follow the branch that matches them.',
    shortcutsLabel: 'Check first',
    shortcuts: [
      { when: 'One fraction is the other with numerator and denominator multiplied by the same number', then: 'Equivalent. Stop.' },
    ],
    branches: [
      { condition: 'Both fractions are easy to reduce',
        test: {
          name: 'Simplest form',
          doThis: 'Reduce each fraction until its numerator and denominator share no factor but $1$.',
          why: 'Every family of equivalent fractions has exactly one member in simplest form.',
          needs: 'The common factors, or the GCF',
          verdict: 'Equivalent exactly when both reduce to the same fraction.',
          limit: 'Stopping early gives a wrong answer: $\\frac{6}{9}$ still has the common factor $3$.',
        } },
      { condition: 'Any other pair $\\frac{a}{b}$ and $\\frac{c}{d}$',
        test: {
          name: 'Cross-multiplication',
          doThis: 'Compute the cross products $a \\times d$ and $b \\times c$.',
          needs: 'Two multiplications',
          verdict: 'Equivalent exactly when the two products are equal.',
          limit: 'When the products differ, each one belongs to the fraction whose numerator it uses.',
        } },
    ],
  };

return {
  props: {
    pageVideos,
    equivalenceTestSelector,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    capstoneTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Equivalent Fractions: Simplify & Find Common Denominators | Learn Math Class",
      description: "Learn equivalent fractions: how to create them, simplify to lowest terms, test for equivalence with cross-multiplication, and find common denominators for operations.",
      keywords: keyWords.join(", "),
      url: "/arithmetic/fractions/equivalent",
      name: "Equivalent Fractions"
    },
  }
}
   }

export default function EquivalentFractionsPage({ pageVideos, equivalenceTestSelector, pitfallData,seoData, sectionsContent, introContent, obj3Table, capstoneTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to compare fractions: draw them and see how much is shaded.`,
        content: [
          `Visually, equivalent fractions cover identical areas. A rectangle split into 3 equal parts with 2 shaded looks different from one split into 6 parts with 4 shaded, but the shaded region is the same size in both cases. Enter 2/3 and then 4/6 to [see equivalent fractions in the fraction visualizer](!/visual-tools/fractions-visualizer).`,
          <div key={'unit-equivBars'} dangerouslySetInnerHTML={{ __html: demoUnits.equivBars }} />,
          `Every fraction has infinitely many such rows: 16/24, 32/48, and so on.`,
        ],
      },
      {
        id: 'second',
        lead: `Another way: divide the numerator by the denominator and compare the numbers.`,
        content: [
          `$\\frac{2}{3}$ is $2 \\div 3 = 0.666\\ldots$ and $\\frac{4}{6}$ is $4 \\div 6 = 0.666\\ldots$ — no drawing needed, just arithmetic.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The picture and the arithmetic give the same verdict on every pair.`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: cutting every piece into k smaller pieces multiplies both counts by k, and k ÷ k changes nothing.`,
        content: [
          `Halving each third makes sixths: twice as many pieces in the bar, and twice as many shaded, so $\\frac{2}{3}$ becomes $\\frac{2 \\cdot 2}{3 \\cdot 2} = \\frac{4}{6}$. The shaded length never moved, and in the division the factor $2$ cancels: $\\frac{4}{6} = \\frac{2 \\cdot 2}{3 \\cdot 2}$, the same quotient as $\\frac{2}{3}$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Two fractions are [equivalent](!/arithmetic/definitions#equivalent_fractions) when they represent the same amount: the same shaded part of a whole, the same value as a number.`,
        formula: [
          `Two fractions are equivalent when they represent the same portion of a whole. The fractions $\\frac{2}{3}$ and $\\frac{4}{6}$ are equivalent because both describe the same quantity, just divided into different numbers of pieces.`,
        ],
        footer: `So $\\frac{2}{3}$, $\\frac{4}{6}$ and $\\frac{8}{12}$ are equivalent; $\\frac{3}{4}$ is not one of them.`,
      },
      {
        id: 'kind',
        lead: `Equivalent fractions are different names for one number — a whole family of them.`,
        content: [
          `Every fraction belongs to an infinite family of equivalent fractions. The fraction $\\frac{1}{2}$ is equivalent to $\\frac{2}{4}$, $\\frac{3}{6}$, $\\frac{4}{8}$, $\\frac{5}{10}$, and infinitely many others. All members of this family occupy the same point on the number line.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to use: pictures to see why, arithmetic to check.`,
        content: `Bars make equivalence obvious for small denominators; for fractions like $\\frac{35}{49}$ and $\\frac{45}{63}$ arithmetic is faster, and the section on [testing for equivalence](!/arithmetic/fractions/equivalent#5) gives a check that needs no decimals at all.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers creating equivalent fractions, simplifying to simplest form, testing for equivalence, equivalent fractions on the number line, and common denominators.`,
      },
    ],
  }

  // Landing block for the "equivalent fractions" post (app/api/db/post-landings/arithmetic.landings.json).
  const equivalentFractionsWidget = (
    <MediaWidget
      key={'equivalent-fractions'}
      id="equivalent-fractions"
      layout="compact"
      title="Why is 1/2 = 2/4 = 3/6? The video"
      media={pageVideos['equivalent-fractions-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'The factor can be a fraction too', content: 'No whole number turns $4$ into $6$. Still, $\\frac{4}{6}$ and $\\frac{6}{9}$ are equivalent: multiply the top and the bottom of $\\frac{4}{6}$ by $1.5$. You can also go through the simplest form: both fractions simplify to $\\frac{2}{3}$.' },
        { style: 'try', content: 'In one class, $10$ of $15$ students play a sport. In another class, $14$ of $21$ do. In which class does a larger part of the students play?', answer: 'In neither. $\\frac{10}{15} = \\frac{2}{3}$ and $\\frac{14}{21} = \\frac{2}{3}$. The second class has more players, but the part is the same.' },
      ]}
      links={{ related: [
        { url: '#5', label: 'How to test two fractions', kicker: 'On this page' },
        { url: '/visual-tools/fractions-visualizer', label: 'See a fraction in the visualizer', kicker: 'Tool' },
      ] }}
    />
  )

  // Landing block for the "simplifying fractions" post (app/api/db/post-landings/arithmetic.landings.json).
  // No video yet: when the Short is on YouTube, add 'simplifying-fractions-short' to
  // arithmetic.videos.json and to the getVideos list above.
  const simplifyingFractionsWidget = (
    <MediaWidget
      key={'simplifying-fractions'}
      id="simplifying-fractions"
      layout="compact"
      title="Cannot see a common factor? Subtract"
      media={pageVideos['simplifying-fractions-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'The difference shows where to look', content: 'Can $\\frac{91}{119}$ be simplified? Subtract: $119 - 91 = 28$. If a whole number divides both parts, it also divides their difference. The only primes that divide $28$ are $2$ and $7$, so you need to test only these two. $2$ fails, because $91$ is odd. $7$ works: $\\frac{91}{119} = \\frac{13}{17}$.' },
        { style: 'note', title: 'When the difference is 1', content: 'The fraction is already in simplest form, because no whole number greater than $1$ divides $1$. So you know at once that $\\frac{2026}{2027}$ cannot be simplified.' },
        { style: 'try', content: 'Simplify $\\frac{221}{247}$.', answer: 'The difference is $26 = 2 \\times 13$, so test only $2$ and $13$. Both parts are odd, so $2$ fails. $13$ works: $221 = 13 \\times 17$ and $247 = 13 \\times 19$. The answer is $\\frac{17}{19}$.' },
      ]}
      links={{ related: [
        { url: '/arithmetic/visual-tools/euclidean-algorithm', label: 'Find the greatest common factor in the tool', kicker: 'Tool' },
        { url: '/arithmetic/methods/simplify-fractions', label: 'How to simplify fractions', kicker: 'Method' },
      ] }}
    />
  )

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
          equivalentFractionsWidget,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          simplifyingFractionsWidget,
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-equivalent-simplifying-fractions-matrix'}
            id="equivalent-simplifying-fractions-matrix"
            title="Simplifying Fractions"
            source="/arithmetic/fractions/equivalent"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
                  <div key={'unit-simplify'} dangerouslySetInnerHTML={{ __html: demoUnits.simplify }} />,
          `Dividing by the greatest common factor at once is what reaching simplest form in a single step means.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to simplify fractions](!/arithmetic/methods/simplify-fractions) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-test-selector'}
            id="equivalence-test-selector"
            title="Which equivalence test to use"
            source="/arithmetic/fractions/equivalent"
            before={"The tests of this page in one place: a check by inspection first, then the test that fits the two fractions."}
          >
            <div style={{ overflowX: 'auto' }}>
              <TestSelector data={equivalenceTestSelector} theme="navy" variant="tree" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-equivLine'} dangerouslySetInnerHTML={{ __html: demoUnits.equivLine }} />,
          `Simplifying a fraction never moves its point; it only relabels it.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-commonDen'} dangerouslySetInnerHTML={{ __html: demoUnits.commonDen }} />,
          `In twelfths, 4/12 > 3/12 shows at once that 1/3 > 1/4.`,
          `@academic[punchline:A common denominator turns fractions into counts of same-sized parts, and the LCD keeps those counts smallest.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-equivalent-equivalent-fractions-at-glance-matrix'}
            id="equivalent-equivalent-fractions-at-glance-matrix"
            title="Equivalent Fractions at a Glance"
            source="/arithmetic/fractions/equivalent"
            related={false}
          >
            <FeatureMatrix data={fm_capstoneTable} />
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
            id="equivalent-fractions-pitfalls"
            title="Common pitfalls with equivalent fractions"
            source="/arithmetic/fractions/equivalent"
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
        title:`Equivalent Fractions FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Equivalent Fractions</h1>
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