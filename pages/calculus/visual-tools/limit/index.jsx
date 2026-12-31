// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionLimit from '../../../../app/components/functions/limit/FunctionLimit'


// export async function getStaticProps(){

//   const keyWords=['','','','','']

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

//     obj0:{
//       title:`Key Terms`,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj1:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
  
//     },
//     obj2:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
  
//     obj3:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj5:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj6:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj7:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     },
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
//   title: "",
//   content: ``
// }




//    return {
//       props:{
//          sectionsContent,
//          introContent,
//           seoData: {
//         title: "Title | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/calculus/visual-tools/limit",
//          name: "name"
//       },
        
//        }
//     }
//    }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {

    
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
//     {
//         id:'14',
//         title:sectionsContent.obj14.title,
//         link:sectionsContent.obj14.link,
//         content:[
//           sectionsContent.obj14.content,
//         ]
//     },
//     {
//         id:'15',
//         title:sectionsContent.obj15.title,
//         link:sectionsContent.obj15.link,
//         content:[
//           sectionsContent.obj15.content,
//         ]
//     },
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
//   <meta name="viewport" content="width=device-width, initial-scale=1" />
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
//       __html: JSON.stringify({
//         "@context": "https://schema.org",
//         "@type": "WebPage",
//         "name": seoData.name,
//         "description": seoData.description,
//         "keywords": seoData.keywords,
//         "url": `https://www.learnmathclass.com${seoData.url}`,
//         "dateModified": new Date().toISOString(),
//         "inLanguage": "en-US",
//         "mainEntity": {
//           "@type": "Article",
//           "name": seoData.name,
//           "dateModified": new Date().toISOString(),
//           "author": {
//             "@type": "Organization",
//             "name": "Learn Math Class"
//           }
//         }
//       })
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Limit</h1>
//    <br/>
//    <FunctionLimit explanations={explanations}/>
//    <br/>
//    {/* <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "children"
//          secondaryNavTitle="More in this Section"
   
//    /> */}
//    <br/>
//    <br/>
//    <br/>
//     {/* <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         /> */}
//    <br/>
//     {/* <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    /> */}
//    <br/>
//    {/* <Sections sections={genericSections}/> */}
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// the main tool of the page, and of its demos, is Graph Studio's Concept tool
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import limitConcept from '@/app/components/graph-studio/shells/concepts/limit.js'
import functionLimitDiagrams from '../../../../app/components/functions/limit/functionLimitDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'limit',
    'limit of a function',
    'limit visualizer',
    'limit calculator',
    'one-sided limits',
    'left limit',
    'right limit',
    'two-sided limit',
    'limit does not exist',
    'removable discontinuity',
    'jump discontinuity',
    'infinite limit',
    'oscillating limit',
    'epsilon approach',
    'interactive limit tool'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Limit at a point](!/calculus/limits#3) — the value $f(x)$ approaches as $x$ approaches $c$, written $\\lim_{x \\to c} f(x)$. The limit is about the **approach**, not the value $f(c)$ itself.

[Left limit](!/calculus/limits/one-sided#1) — $L^{-} = \\lim_{x \\to c^{-}} f(x)$. The value approached from values smaller than $c$.

[Right limit](!/calculus/limits/one-sided#2) — $L^{+} = \\lim_{x \\to c^{+}} f(x)$. The value approached from values larger than $c$.

[Two-sided limit](!/calculus/limits#3) — exists exactly when $L^{-}$ and $L^{+}$ are both finite and equal. The common value is the limit.

**DNE** — abbreviation for **does not exist**. Used for [limits](!/calculus/limits#1) when the [one-sided limits](!/calculus/limits/one-sided#1) disagree, one is infinite, or the function oscillates.

[Removable discontinuity](!/calculus/limits/continuity#5) — the two-sided limit exists but $f(c)$ is either undefined or different from the limit. Patching $f(c)$ would restore [continuity](!/calculus/limits/continuity#2).

[Vertical asymptote](!/calculus/limits/infinity#8) — a value of $c$ where at least one one-sided limit is $+\\infty$ or $-\\infty$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool has three parts. Across the top runs a bar with the **Function** menu and the buttons for zooming, the starting view, saving a picture and full screen. On the left is the graph. On the right is the explanation, with the controls under it.

The graph shows the function in blue and a dashed vertical line at the point $x = c$ being studied. Two amber dots are the **probes** at $c - \\varepsilon$ and $c + \\varepsilon$; light blue dashed lines mark the one-sided limits $L^-$ and $L^+$ when they are finite, with hollow dots at $(c, L^\\pm)$, and a navy dot marks $f(c)$ when it exists.

The tool opens with the quadratic $x^2$ at $c = 1$: everything agrees, and the verdict is **continuous**. Pick another function to meet the other cases.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `The Discontinuity Zoo`,
      content: `The **Function** menu holds seven functions, one for each behaviour at a point:

**Continuous:** the quadratic $x^2$ at $c = 1$ — the control case.

**Removable:** the hole $\\dfrac{x^2 - 1}{x - 1}$ at $c = 1$ — both sides approach $2$, but $f(1)$ is not defined.

**Jump:** the step $x$ for $x < 0$, $x + 1$ for $x \\geq 0$ — the sides approach $0$ and $1$.

**Infinite:** $\\dfrac{1}{x^2}$ (both sides to $+\\infty$) and $\\dfrac{1}{x}$ (opposite signs) at $c = 0$.

**Oscillating:** $\\sin(1/x)$ at $0$ — no one-sided limit at all.

**One-sided:** $\\sqrt{x}$ at $0$ — only the right side exists.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `The Epsilon Slider`,
      content: `The slider $d$ sets the distance of the probes from $c$ as $\\varepsilon = 10^d$: from $10^{0.3} \\approx 2$ down to $10^{-3} = 0.001$. A power of ten makes very small distances easy to reach — each step left on the slider shrinks $\\varepsilon$ by the same factor.

As you drag $d$ down, the two amber probes close in on $x = c$ from both sides, and their heights $f(c - \\varepsilon)$ and $f(c + \\varepsilon)$ head for $L^-$ and $L^+$. That is what a limit means: getting as close as you like. Press ▶ to let $d$ run by itself.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The Numbers on the Graph`,
      content: `Three amber labels along the bottom of the graph give the current numbers:

• $\\varepsilon$ — the distance of the probes from $c$.
• $f(c - \\varepsilon)$ — the height of the left probe.
• $f(c + \\varepsilon)$ — the height of the right probe.

For the hole at $\\varepsilon = 0.01$ they read $1.99$ and $2.01$, closing in on $2$ from both sides; for $1/x$ they read $-100$ and $100$, running off in opposite directions. Where the function is not defined — the left of $\\sqrt{x}$ — the label shows a dash.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The One-Sided Limits`,
      content: `Under **For this function**, the explanation states the exact one-sided limits and the value at $c$:

• $L^-$ — the limit from the left, a number, $+\\infty$, $-\\infty$, or "does not exist".
• $L^+$ — the limit from the right, likewise.
• $f(c)$ — the value at the point, or "not defined".

These are the targets the probes head for. On the graph, a finite $L^-$ or $L^+$ is a light blue dashed line with a hollow dot at $x = c$; $f(c)$, when it exists, is the filled navy dot.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Verdict`,
      content: `Below the one-sided limits, the **verdict** names what happens at $c$:

• **Continuous** — $L^- = L^+ = f(c)$.
• **Removable** — the limit exists, but $f(c)$ is missing or different; defining it would fill the hole.
• **Jump** — $L^-$ and $L^+$ are finite but differ: no two-sided limit.
• **Infinite** — a side goes to $\\pm\\infty$: a vertical asymptote.
• **Oscillating** — no one-sided limit, because the function never settles.
• **One-sided** — only one side exists.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `The Switch and Zoom`,
      content: `The switch **Limits and probes** under the slider hides or shows the dashed lines, the probes and the dots, leaving the curve alone.

The buttons at the top right zoom in and out, return to the starting view, save the graph as a picture and open the tool full screen. Zooming in around $c$ while shrinking $\\varepsilon$ is the clearest way to watch the probes close in.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `What Is a Limit`,
      content: `The **limit** of a function $f$ as $x$ approaches $c$ is the single value (if any) that $f(x)$ gets arbitrarily close to as $x$ gets sufficiently close to $c$. Written:

$$\\lim_{x \\to c} f(x) = L$$

The crucial point is that the limit is about the **approach**, not the destination. The actual value $f(c)$ — if it exists — is irrelevant to the limit. The limit asks only what value $f(x)$ is heading toward as $x$ closes in on $c$.

Formally (the $\\varepsilon$–$\\delta$ definition): for every $\\varepsilon > 0$ there exists a $\\delta > 0$ such that $|f(x) - L| < \\varepsilon$ whenever $0 < |x - c| < \\delta$. This formalizes "arbitrarily close" and "sufficiently close" with two tolerances chained together.

For the full theoretical treatment, see the **limits** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `One-Sided vs Two-Sided`,
      content: `Approaching $c$ from values smaller than $c$ gives the **left limit** $L^{-} = \\lim_{x \\to c^{-}} f(x)$. From values larger than $c$ gives the **right limit** $L^{+} = \\lim_{x \\to c^{+}} f(x)$.

The **two-sided limit** exists if and only if both one-sided limits exist, are finite, and are equal:

$$\\lim_{x \\to c} f(x) = L \\iff L^{-} = L^{+} = L$$

So the two-sided limit fails to exist in three ways:

• $L^{-}$ and $L^{+}$ are both finite but unequal — a **jump**.

• At least one of $L^{-}$, $L^{+}$ is infinite — an **infinite** limit.

• At least one of $L^{-}$, $L^{+}$ fails to exist at all — an **oscillating** or **one-sided** case.

The tool&apos;s discontinuity zoo demonstrates each of these failure modes alongside the success case.

For deeper coverage of one-sided limits, see the **one-sided limits** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**Step-by-step methods by hand:** [how to evaluate one-sided limits](!/calculus/limits/methods/one-sided-limits), [how to find and remove a removable discontinuity](!/calculus/limits/methods/removable-discontinuities), [how to find vertical asymptotes](!/calculus/limits/methods/vertical-asymptotes) and [how to check whether a function is continuous at a point](!/calculus/limits/methods/continuity-check).

**[Continuity](!/calculus/limits/continuity)** — a function is continuous at $c$ exactly when the limit at $c$ exists, $f(c)$ is defined, and they agree. The limit is one of the three conditions in the continuity definition. See the [continuity checker](!/calculus/visual-tools/continuity).

**[Limit laws](!/calculus/limits/rules)** — the algebraic rules for combining limits: limits of sums, products, quotients, compositions. Most limit computations reduce to applying the laws and evaluating at the point.

**[Limits at infinity](!/calculus/limits/infinity#2)** — the behavior of $f(x)$ as $x \\to \\pm\\infty$. Determines horizontal asymptotes.

**[Indeterminate forms](!/calculus/limits/evaluating#3)** — limits where direct substitution gives $0/0$, $\\infty/\\infty$, $0 \\cdot \\infty$, or $\\infty - \\infty$. Resolved by algebraic manipulation or **L&apos;Hôpital&apos;s rule**.

**[Squeeze theorem](!/calculus/limits/rules#14)** — if $g(x) \\le f(x) \\le h(x)$ near $c$ and $\\lim g = \\lim h = L$, then $\\lim f = L$. Useful for oscillating functions trapped between bounds.

[Derivatives](!/calculus/visual-tools/derivative) — defined as a limit of secant slopes. See the **derivative visualizer**.

**[Definite integrals](!/calculus/integrals/definite)** — defined as limits of [Riemann sums](!/calculus/integrals/definite#1). See the [Riemann sum visualizer](!/calculus/visual-tools/riemann-sum).

[Average Rate of Change](!/calculus/visual-tools/average-rate-of-change) — shrinking the interval turns the average rate into a limit, which is how the [derivative](!/calculus/derivatives#1) is defined.

[Fundamental Theorem of Calculus](!/calculus/visual-tools/fundamental-theorem) — the definite integral is itself a limit, of Riemann sums rather than of secant slopes.

[Mean Value Theorem](!/calculus/visual-tools/mean-value-theorem) — the theorem is stated for a derivative, and every derivative is a limit.

[Optimization](!/calculus/visual-tools/optimization) — limits at infinity decide whether a function has a global extremum or merely a local one.

[Tangent Line at a Point](!/calculus/visual-tools/tangent-line) — the [tangent line](!/calculus/derivatives/graph-analysis#2) is the limiting position of secant lines through the point.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Quadratic: the Control Case`,
      content: `$f(x) = x^2$ centered at $c = 1$ is the family with nothing wrong with it, and it is here to give the other six something to be compared against.

At $\\varepsilon = 0.5$ the tool samples $f(0.5) = 0.25$ on the left and $f(1.5) = 2.25$ on the right. Both one-sided limits are $1$, $f(1) = 1$, and the single $L$ line passes straight through the curve.`,
      before: ``,
      after: `Shrink $\\varepsilon$ and the two sampled values close in on $1$ from either side. That is the definition being enacted: the limit is the number the function values approach, and here they approach it from both directions at once.

Because $f(c)$ also equals that number, this family is continuous at $c$ as well. Limit and continuity coincide in the easy case — the six families that follow are exactly the ways they can come apart.`,
      link: '',
    },
    obj12: {
      title: `Hole: the Limit Exists Without the Value`,
      content: `$f(x) = \\frac{x^2 - 1}{x - 1}$ at $c = 1$. The expression cancels to $x + 1$ everywhere except at $x = 1$, where it reads $\\frac{0}{0}$ and is undefined.

At $\\varepsilon = 0.5$: $f(0.5) = 1.5$, $f(1.5) = 2.5$. Both one-sided limits are $2$, and the $L$ line is drawn at that height — but no $f(c)$ marker appears on it, because there is no value there.`,
      before: ``,
      after: `This family makes the sharpest point in the whole tool: **the limit does not care what happens at $c$**. Its definition only involves $x$ near $c$ with $x \\neq c$, so the missing value is irrelevant to it. The limit is $2$ regardless.

That is why the verdict says removable: the limit exists, but continuity fails. Filling the hole with $f(1) = 2$ would repair continuity without changing the limit at all.`,
      link: '',
    },
    obj13: {
      title: `Step: One-Sided Limits That Disagree`,
      content: `A piecewise function — $f(x) = x$ below zero, $f(x) = x + 1$ from zero up — centered at $c = 0$.

At $\\varepsilon = 0.5$: $f(-0.5) = -0.5$ approaching from the left, $f(0.5) = 1.5$ from the right. The two $L$ lines sit at $0$ and $1$, and shrinking $\\varepsilon$ drives the samples toward those two different numbers.`,
      before: ``,
      after: `Both one-sided limits exist here, which is what separates a jump from the wilder failures below. What fails is the requirement that they agree: $\\lim_{x \\to 0} f(x)$ exists only when $L^- = L^+$, and $0 \\neq 1$.

The gap $L^+ - L^- = 1$ is the jump's size, and it is a fixed property of the two pieces. No choice of $f(0)$ can close it, which is what makes a jump irreparable while a hole is not.`,
      link: '',
    },
    obj14: {
      title: `1/x²: Both Sides Blow Up the Same Way`,
      content: `$f(x) = 1/x^2$ at $c = 0$ has a vertical asymptote, and the function grows without bound on both sides.

At $\\varepsilon = 0.5$: $f(-0.5) = 4$ and $f(0.5) = 4$ — equal, and both already large. Halve $\\varepsilon$ and both become $16$; halve again and they are $64$. No $L$ lines are drawn at all, because there is no finite height to draw them at.`,
      before: ``,
      after: `The tool records this as $L^- = L^+ = +\\infty$, and that notation deserves care. It describes how the limit fails, not a value it takes. In the strict sense the limit does not exist, because "exists" means converging to a real number.

Some texts write $\\lim_{x \\to 0} 1/x^2 = +\\infty$ as shorthand for exactly this behaviour, which is a legitimate convention as long as everyone understands it is a statement about unbounded growth. See [one-sided vs two-sided](!#one-sided-vs-two-sided) for how the same distinction plays out with finite values.`,
      link: '',
    },
    obj15: {
      title: `1/x: Infinite in Opposite Directions`,
      content: `$f(x) = 1/x$ at $c = 0$ also has an asymptote, but the two sides run opposite ways.

At $\\varepsilon = 0.5$: $f(-0.5) = -2$ and $f(0.5) = 2$. Shrink $\\varepsilon$ and the left sample dives toward $-\\infty$ while the right climbs toward $+\\infty$.`,
      before: ``,
      after: `Compare this with $1/x^2$ directly. There, both sides agreed on their manner of failure; here they do not even do that. The tool reports $L^- = -\\infty$ and $L^+ = +\\infty$, which is a jump and an infinity at once.

The practical consequence shows up in improper integrals and in graphing: the curve leaves the frame downward on one side and upward on the other, so the asymptote separates two branches that share no common value or common direction.`,
      link: '',
    },
    obj16: {
      title: `sin(1/x): Oscillation With No Limit at All`,
      content: `$f(x) = \\sin(1/x)$ at $c = 0$ is the family where neither one-sided limit exists — and not because the function grows too large. It stays neatly inside $[-1, 1]$ the whole time.

At $\\varepsilon = 0.5$ the samples read $f(-0.5) = -0.91$ and $f(0.5) = 0.91$. Those numbers are honest but useless: pick a slightly different $\\varepsilon$ and they will be entirely different, because as $x \\to 0$ the argument $1/x$ runs off to infinity and the sine cycles faster and faster.`,
      before: ``,
      after: `This is the cleanest demonstration that "bounded" is not "convergent". Between any two points, however close to zero, the function still completes infinitely many full oscillations, taking every value in $[-1, 1]$ along the way. There is no single number the values settle toward.

It also shows why sampling alone can never establish a limit. Two sample points always produce two numbers; whether those numbers mean anything depends on the function, and here they do not. The tool reports $L^-$ and $L^+$ as DNE rather than picking a value from the noise.`,
      link: '',
    },
    obj17: {
      title: `Square Root: a Limit From One Side Only`,
      content: `$f(x) = \\sqrt{x}$ at $c = 0$ is defined only for $x \\geq 0$, so the left half of the graph is simply empty.

At $\\varepsilon = 0.5$ the right sample reads $f(0.5) = 0.71$, and the left sample cannot be taken at all — $f(-0.5)$ is undefined. The tool reports $L^+ = 0$ and $L^-$ as DNE.`,
      before: ``,
      after: `The two-sided limit therefore does not exist, but the reason is different in kind from the previous families. Nothing misbehaves; there is simply no left side to approach from.

That is why one-sided limits are worth having as their own notion. $\\lim_{x \\to 0^+} \\sqrt{x} = 0$ is a perfectly good statement, and it is exactly what justifies calling $\\sqrt{x}$ continuous on $[0, \\infty)$ — continuity at an endpoint is defined using the one-sided limit, because that is the only one available.`,
      link: '',
    },
    obj18: {
      title: `The Concepts Tab`,
      content: `Above the explanation, the **Concepts** tab holds a page that does not change with the controls:

• one-sided and two-sided limits, and when the two-sided limit exists;
• the four kinds of discontinuity — removable, jump, infinite, oscillating;
• why $f(c)$ does not decide the limit.

Switch back to **Explanation** for the current function.`,
      before: ``,
      after: ``,
      link: '',
    }
  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }



  /* ---- frozen-state demonstration units (Line 1) ----
     SVGs come from the tool's own scene description, serialised through the
     core's generateSVG - see app/components/functions/frozenSvg.js. Every state
     is frozen at the component's initialEps = 0.5. */
  const unit = (key, caption, text) => demoUnitFrame({ svg: functionLimitDiagrams[key], caption, text })

  const stateUnits = {
    continuous: unit('continuous', 'Quadratic, frozen at c = 1, &epsilon; = 0.5',
      'One L line at height 1, with the f(c) marker sitting on it and the two approach markers straddling ' +
      'c at 0.25 and 2.25. Everything agrees - this is the case with nothing to diagnose.'),
    removable: unit('removable', 'Hole, frozen at c = 1, &epsilon; = 0.5',
      'The L line is drawn at 2 and the approach markers close in on it from 1.5 and 2.5, but the line ' +
      'carries no f(c) marker: the value at c is missing while the limit is not.'),
    jump: unit('jump', 'Step, frozen at c = 0, &epsilon; = 0.5',
      'Two L lines, at 0 and at 1, with an open endpoint below and a closed one above. The approach ' +
      'markers at -0.5 and 1.5 are heading for different heights.'),
    'infinite-pos': unit('infinite-pos', '1/x&sup2;, frozen at c = 0, &epsilon; = 0.5',
      'No L lines at all - there is no finite height to draw one at. Both approach markers read 4 and ' +
      'climb together as &epsilon; shrinks.'),
    'infinite-jump': unit('infinite-jump', '1/x, frozen at c = 0, &epsilon; = 0.5',
      'The same missing L lines, but the two branches leave the frame in opposite directions. The approach ' +
      'markers read -2 and +2 and separate further with every reduction of &epsilon;.'),
    oscillating: unit('oscillating', 'sin(1/x), frozen at c = 0, &epsilon; = 0.5',
      'The curve stays inside [-1, 1] yet packs more and more oscillations toward c. The two approach ' +
      'markers read -0.91 and 0.91 here, and would read something quite different at any other &epsilon;.'),
    onesided: unit('onesided', 'Square root, frozen at c = 0, &epsilon; = 0.5',
      'Nothing is drawn left of c, so only one approach marker exists, at 0.71. The closed endpoint at ' +
      'the origin is where the right-hand limit lands.'),
  }


  /* ---- per-family panel notes, passed into the component (Line 1) ----
     FunctionLimit had no explanations prop; one was added additively and
     defaults to null, so the panel is unchanged when nothing is passed. Content
     is markdown - InfoPanel renders it through processContent, so anchors use
     the normal [text](!#slug) form. */
  const note = (body, slug, label) =>
    `### Where this leads\n\n${body} See [${label}](!#${slug}) or compare [the whole zoo](!#the-discontinuity-zoo).`

  const explanations = {
    continuous: note('Limit and value agree, so this family is continuous at c as well.', 'the-control-case', 'the control case'),
    removable: note('The limit exists even though f(c) does not - the definition never looks at c itself.', 'the-hole', 'the hole'),
    jump: note('Both one-sided limits exist but disagree, and no value at c can reconcile them.', 'the-step', 'the step'),
    'infinite-pos': note('Both sides grow without bound in the same direction, so no finite limit exists.', 'blowing-up-both-ways', 'the 1/x squared case'),
    'infinite-jump': note('The two sides run to opposite infinities - a jump and an asymptote at once.', 'infinite-in-opposite-directions', 'the 1/x case'),
    oscillating: note('Bounded but never settling: infinitely many oscillations before reaching c.', 'oscillation-without-a-limit', 'the oscillating case'),
    onesided: note('Only one side exists to approach from, which is what one-sided limits are for.', 'a-limit-from-one-side', 'the square root case'),
  }


  const faqQuestions = {
    obj1: {
      question: "What is a limit?",
      answer: "The limit of a function f as x approaches c is the value that f of x gets arbitrarily close to as x gets sufficiently close to c. The limit is about the approach, not about the actual value of the function at c. The function value at c can be anything, undefined, or even different from the limit, without changing what the limit is."
    },
    obj2: {
      question: "What is the difference between a one-sided and a two-sided limit?",
      answer: "A one-sided limit approaches c from only one direction, either from below or from above, written L minus or L plus. The two-sided limit requires that both one-sided limits exist, are finite, and are equal. When the one-sided limits disagree or one of them fails to exist, the two-sided limit does not exist."
    },
    obj3: {
      question: "When does a limit not exist?",
      answer: "A two-sided limit fails to exist in three main ways: when the left and right limits are finite but different (a jump), when at least one of them is plus or minus infinity (an infinite limit, typically a vertical asymptote), and when the function oscillates infinitely fast near the point so that no value is approached, as with sine of one over x near zero."
    },
    obj4: {
      question: "What is a removable discontinuity?",
      answer: "A removable discontinuity is a point where the two-sided limit exists cleanly, but the function value at that point is either undefined or set to something different from the limit. The discontinuity can be removed by simply redefining the function value at that single point to equal the limit, making the function continuous there."
    },
    obj5: {
      question: "How does this tool help understand limits?",
      answer: "The tool pairs the geometric picture of the function curve with the analytic values of the left and right limits. Sliding epsilon shows numerically that f of x approaches the limit values as x approaches c, which is exactly the formal definition. The seven function families cover every canonical limit behavior in a first calculus course, from continuous to oscillating."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Limit Explorer",
      "description": "Interactive tool for exploring one-sided and two-sided limits across continuous, removable, jump, infinite, oscillating, and one-sided cases.",
      "url": "https://www.learnmathclass.com/calculus/visual-tools/limit",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Seven functions covering every standard behaviour at a point: continuous, removable, jump, infinite, oscillating, one-sided",
        "An epsilon slider on a power-of-ten scale, with probes at c minus epsilon and c plus epsilon",
        "Labels giving epsilon and both probe values",
        "Light blue lines and hollow dots for the one-sided limits, a filled dot for f(c)",
        "The exact one-sided limits and a verdict for each function",
        "A Concepts tab on one-sided limits and the kinds of discontinuity"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": "limit, limit of a function, limit visualizer, limit calculator, one-sided limits, left limit, right limit, two-sided limit, limit does not exist, removable discontinuity, jump discontinuity, infinite limit, oscillating limit, epsilon approach, interactive limit tool"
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
          "name": "Calculus",
          "item": "https://www.learnmathclass.com/calculus"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Limit Explorer",
          "item": "https://www.learnmathclass.com/calculus/visual-tools/limit"
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faqQuestions[key].answer
        }
      }))
    }
  }


  const instructions = [
    'Pick a function in the **Function** menu at the top: continuous, a hole, a jump, two infinite cases, an oscillation, a one-sided function. [Learn more about the seven functions](!#the-discontinuity-zoo)',
    'Drag the slider $d$ down to shrink the distance $\\varepsilon = 10^d$; the two amber probes close in on $c$. [Learn more about the epsilon slider](!#the-epsilon-slider)',
    'The labels on the graph give $\\varepsilon$, $f(c - \\varepsilon)$ and $f(c + \\varepsilon)$. [Learn more about the numbers](!#the-numbers-on-the-graph)',
    'The explanation states $L^-$, $L^+$ and $f(c)$, and the verdict at $c$. [Learn more about the one-sided limits](!#the-one-sided-limits) · [the verdict](!#the-verdict)',
    'The switch hides the limit lines and probes; the **Concepts** tab explains limits in general. [Learn more about the Concepts tab](!#the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the limit data). It opens on the Quadratic at c = 1, d = −0.3 (ε ≈ 0.5).
     One slider, d (range 0). The Function menu is a <select>, set by option value. */
  const demos = {
    'the-discontinuity-zoo': {
      title: 'Picking a function',
      script: [
        { say: `PICK Hole
(x² − 1)/(x − 1): both sides head for 2,
but f(1) is not defined. Removable.` },
        { set: 'select', value: 'hole' },
        { wait: 3000 },
        { say: `PICK Step
Left side → 0, right side → 1:
a jump.` },
        { set: 'select', value: 'jump' },
        { wait: 2800 },
        { say: `PICK 1/x
−∞ on the left, +∞ on the right.` },
        { set: 'select', value: 'reciprocal' },
        { wait: 2800 },
      ],
    },
    'the-epsilon-slider': {
      title: 'Shrinking ε',
      script: [
        { say: `PICK Hole
ε ≈ 0.5: the probes read 1.5 and 2.5.` },
        { set: 'select', value: 'hole' },
        { wait: 2600 },
        { say: `DRAG d → −2
ε = 0.01: the probes read 1.99 and 2.01,
closing in on 2.` },
        { slide: { range: 0 }, to: -2, ms: 1800 },
        { wait: 2800 },
      ],
    },
    'the-one-sided-limits': {
      title: 'Limits and verdict',
      script: [
        { say: `PICK sin(1/x), DRAG d → −1
The probes land anywhere between −1 and 1:
neither one-sided limit exists.` },
        { set: 'select', value: 'oscillating' },
        { slide: { range: 0 }, to: -1, ms: 1400 },
        { wait: 3200 },
        { say: `PICK Square root
Nothing on the left; on the right
the limit is 0 = f(0). One-sided.` },
        { set: 'select', value: 'one-sided' },
        { wait: 3000 },
      ],
    },
    'the-switch-and-zoom': {
      title: 'The switch and the Concepts tab',
      script: [
        { say: `UNTICK Limits and probes
Only the curve is left.` },
        { set: 'input[type="checkbox"]', value: false },
        { wait: 2200 },
        { say: `TAP Concepts
One-sided limits, the kinds of discontinuity,
and why f(c) does not decide the limit.` },
        { click: { button: 'Concepts' } },
        { wait: 3000 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('calculus-limit'),
      sectionsContent,
      stateUnits,
      explanations,
      introContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Limit Explorer - Interactive Visualizer | Learn Math Class",
        description: "Explore one-sided and two-sided limits with a live epsilon slider. Watch L-minus and L-plus approach across continuous, jump, infinite, and oscillating cases.",
        keywords: keyWords.join(", "),
        url: "/calculus/visual-tools/limit",
        name: "Limit Explorer",
        hubDescription: "Watch left and right limits race toward each other as epsilon shrinks. Switch between seven canonical cases — continuous, hole, jump, infinite asymptote, oscillating, and one-sided — and read the verdict for both the limit and the continuity at c.",
        category: "Limits and Continuity",
        subCategory: "",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="60" x2="76" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="8" x2="14" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="27" x2="44" y2="27" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><line x1="44" y1="27" x2="44" y2="60" stroke="#C0DD97" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 18 54 Q 29.44 38.16 40.88 29.29" fill="none" stroke="#85B7EB" stroke-width="1.8"/><path d="M 47.12 24.97 Q 58.56 18 70 18" fill="none" stroke="#85B7EB" stroke-width="1.8"/><circle cx="44" cy="27" r="3.2" fill="none" stroke="#FAC775" stroke-width="1.7"/><text x="9" y="29" font-family="Georgia,serif" font-size="7.5" fill="#C0DD97" text-anchor="middle" font-style="italic">L</text><text x="44" y="70" font-family="Georgia,serif" font-size="7.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">a</text></svg>`
      },

    }
  }
}

export default function LimitExplorer({ instructions, demos,relatedTools, seoData, sectionsContent, stateUnits, explanations, introContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={limitConcept} height={560} />
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  const plain = (obj, id) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [ sectionsContent[obj].content ],
  })

  const stateRow = (obj, id, unitKey) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [
      sectionsContent[obj].content,
      <div key={`u-${unitKey}`} dangerouslySetInnerHTML={{ __html: stateUnits[unitKey] }} />,
      sectionsContent[obj].after,
    ],
  })

  const genericSections = [
    plain('obj0', 'key-terms'),
    plain('obj1', 'getting-started'),
    withDemo(plain('obj2', 'the-discontinuity-zoo')),
    stateRow('obj11', 'the-control-case', 'continuous'),
    stateRow('obj12', 'the-hole', 'removable'),
    stateRow('obj13', 'the-step', 'jump'),
    stateRow('obj14', 'blowing-up-both-ways', 'infinite-pos'),
    stateRow('obj15', 'infinite-in-opposite-directions', 'infinite-jump'),
    stateRow('obj16', 'oscillation-without-a-limit', 'oscillating'),
    stateRow('obj17', 'a-limit-from-one-side', 'onesided'),
    withDemo(plain('obj3', 'the-epsilon-slider')),
    plain('obj4', 'the-numbers-on-the-graph'),
    withDemo(plain('obj5', 'the-one-sided-limits')),
    plain('obj6', 'the-verdict'),
    withDemo(plain('obj7', 'the-switch-and-zoom')),
    plain('obj18', 'the-concepts-tab'),
    plain('obj8', 'what-is-a-limit'),
    plain('obj9', 'one-sided-vs-two-sided'),
    plain('obj10', 'related-concepts'),
  ]



  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Limit Explorer - Interactive Visualizer</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={limitConcept} height={660} />
        <ToolLinks url="/calculus/visual-tools/limit" />
      </div>
      <SectionTableOfContents sections={genericSections}
        showSecondaryNav={true}
        secondaryNavMode="siblings"
        secondaryNavTitle="More in this Section"
      />
      <br/>
      <br/>
      <br/>
      {/* <IntroSection
        id={introContent.id}
        title={introContent.title}
        content={introContent.content}
        backgroundColor='#f9fafb'
        textColor="#06357a"
      /> */}
      <br/>
      <KeyTermsCard
        id="0"
        title={sectionsContent.obj0.title}
        content={sectionsContent.obj0.content}
        after={sectionsContent.obj0.after}
        variant="light"
      />
      <br/>
      <RelatedTools tools={relatedTools}/>
      <Sections sections={genericSections}/>
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  )
}