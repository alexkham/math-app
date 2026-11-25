// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionRiemann from '../../../../app/components/functions/riemann/FunctionRiemann'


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
//         url: "/calculus/visual-tools/riemann-sum",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Riemann Sum</h1>
//    <br/>
//    <FunctionRiemann explanations={explanations}/>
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
// the main tool of the page is Graph Studio's Concept tool; the demos below still drive the earlier tool
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import riemannConcept from '@/app/components/graph-studio/shells/concepts/riemann.js'
import functionRiemannDiagrams from '../../../../app/components/functions/riemann/functionRiemannDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'Riemann sum',
    'Riemann sum calculator',
    'Riemann sum visualizer',
    'left Riemann sum',
    'right Riemann sum',
    'midpoint rule',
    'trapezoid rule',
    'numerical integration',
    'approximating integrals',
    'area under a curve',
    'definite integral approximation',
    'integration error',
    'convergence of Riemann sums',
    'interactive integration tool',
    'partitions n'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Riemann sum](!/calculus/definitions#riemann_sum) — an approximation of the [definite integral](!/calculus/integrals/definite#2) $\\int_a^b f(x)\\, dx$ formed by partitioning $[a, b]$ into $n$ equal strips and summing the areas of simple shapes built on each strip.

**Partition** — the division of $[a, b]$ into $n$ subintervals of equal width $\\Delta x = (b - a)/n$.

**Sample point** — the value of $x$ on each strip where the function&apos;s height is evaluated. Determined by the rule: left endpoint, right endpoint, midpoint, or both endpoints (for trapezoid).

**Left Riemann sum** — sample at the left endpoint of each strip; uses rectangles.

**Right Riemann sum** — sample at the right endpoint of each strip; uses rectangles.

**Midpoint rule** — sample at the center of each strip; uses rectangles.

**Trapezoid rule** — average the function values at the two endpoints of each strip; uses trapezoids.

**Convergence order** — the rate at which the error shrinks as $n$ grows. Left and right are $O(1/n)$; midpoint and trapezoid are $O(1/n^2)$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool opens with $f(x) = x^2$, integrating from $a = 0$ to $b = 3$ with $n = 8$ strips by the **Left** rule. You see:

• The blue curve of $f$.

• Eight amber strips, each as tall as the curve at its left edge.

• Dashed gray vertical lines at $a$ and $b$ marking the bounds.

Along the bottom of the graph, small labels give $a$, $b$ and $n$, and three amber labels give the sum $S_n$, the true integral $\\int_a^b f$ and the error. The text on the right works through the current setup and says whether the sum overshoots or undershoots.

To explore, choose **Left**, **Right**, **Midpoint** or **Trapezoid** in the tabs on the right, drag the sliders for $a$, $b$ and $n$, or pick another function in the **Function** menu at the top.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `The Four Methods`,
      content: `The four tabs above the sliders offer four ways to build the approximation. Each samples the function at a different point of each strip:

• **Left** — sample at the left endpoint. On an increasing function every rectangle sits **below** the curve; on a decreasing function every rectangle sits **above**. Convergence order $O(1/n)$.

• **Right** — sample at the right endpoint. Mirror image of left: overshoots on increasing, undershoots on decreasing. Same $O(1/n)$ order.

• **Midpoint** — sample at the center. The flat top punches **above** the curve on one half of each strip and **below** on the other, so over- and under-shoots within each strip mostly cancel. Convergence order $O(1/n^2)$.

• **Trapezoid** — connect the left and right endpoint heights with a straight line. Errors also mostly cancel, opposite in sign to midpoint. Same $O(1/n^2)$ order.

Switching tabs changes the strips, the numbers and the explanation at once; $a$, $b$ and $n$ stay as they are.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `The Function Families`,
      content: `The **Function** menu at the top lists eight functions in three groups.

**Polynomial** (closed-form [antiderivative](!/calculus/integrals/indefinite#1)):

• **Identity** $f(x) = x$ — integrates to $x^2 / 2$.

• **Quadratic** $f(x) = x^2$ — integrates to $x^3 / 3$.

• **Cubic** $f(x) = x^3$ — integrates to $x^4 / 4$.

**Transcendental** (closed-form):

• **Sine** $f(x) = \\sin x$ — antiderivative $-\\cos x$.

• **Cosine** $f(x) = \\cos x$ — antiderivative $\\sin x$.

• **Exponential** $f(x) = e^x$ — antiderivative $e^x$.

**Numerical only** (no elementary antiderivative):

• **Gaussian bump** $f(x) = e^{-x^2/2}$ — the kernel of the normal distribution.

• **Sinc** $f(x) = \\sin(x)/x$ — appears in signal processing.

A new function keeps $a$, $b$, $n$ and the rule, and moves the view to fit the curve. The true integral is always worked out numerically, to far more accuracy than the four decimals shown, so it is the same for every family whether or not a formula exists.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The a, b, and n Sliders`,
      content: `Three sliders under the tabs control the setup:

• **lower bound** $a$ and **upper bound** $b$, from $-8$ to $8$ — the endpoints of the interval. The dashed gray lines on the graph follow them. Setting $b < a$ flips the sign of the integral; everything else still works.

• **number of strips** $n$, from $1$ to $80$. As $n$ grows the strips get thinner, fill the area under the curve more tightly, and the error shrinks.

Each slider has a ▶ button that runs it back and forth by itself, and the **Speed** buttons set how fast. **Reset** puts $a$, $b$ and $n$ back to $0$, $3$ and $8$.

The most instructive experiment: fix a rule, then move $n$ from low to high and watch the error label. With the left or right rule, doubling $n$ roughly halves the error. With midpoint or trapezoid, doubling $n$ shrinks the error by about a factor of four.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Reading the Numbers on the Graph`,
      content: `Three amber labels along the bottom of the graph give the results:

• $S_n$ — the value of the Riemann sum for the current rule and $n$.

• $\\int_a^b f$ — the true value of the integral, the number the sums are closing in on.

• **error** — the signed difference $S_n - \\int_a^b f$. Positive means the sum is too high (overshoots); negative means too low (undershoots); near zero means the approximation has converged.

Beside them, white or blue labels repeat $a$, $b$ and $n$; a label turns blue once its value has moved from the start. The same three numbers, with $\\Delta x$, open the text on the right. Use them together: the sum is what you computed, the integral is what you wanted, and the error is the gap to close.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Overshoots or Undershoots`,
      content: `Under **Why the sum lands where it does**, the text on the right says in words how the sum compares with the true integral:

• **overshoots** — the sum is larger than the integral, by the amount it gives. Common for the left rule on a decreasing function, or the right rule on an increasing function.

• **undershoots** — the sum is smaller. Common for the left rule on an increasing function, or the right rule on a decreasing function.

• **is essentially exact** — the two differ by less than $0.0001$. Either the rule is exact for this function (the trapezoid rule on a linear function, for example) or $n$ is large enough that the sum has converged.

The endpoint rules (left, right) have predictable signs based on monotonicity. Midpoint and trapezoid usually err in opposite directions, which is why combining them gives Simpson&apos;s rule — a more advanced technique.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What Is a Riemann Sum`,
      content: `A **Riemann sum** approximates the area under a curve using simple geometric shapes. The procedure is:

• Split the interval $[a, b]$ into $n$ subintervals of equal width $\\Delta x = (b - a)/n$.

• On each subinterval, pick a sample point $x_i^*$ and use the function&apos;s value there as a height.

• Sum the areas of the resulting rectangles (or trapezoids):

$$S_n = \\sum_{i=1}^{n} f(x_i^*) \\cdot \\Delta x$$

The four classical rules differ only in where on each subinterval the sample point sits. As $n \\to \\infty$, the Riemann sum converges to the exact definite integral:

$$\\lim_{n \\to \\infty} S_n = \\int_a^b f(x)\\, dx$$

This [limit](!/calculus/limits#1) is in fact the definition of the integral. The Fundamental Theorem of Calculus then provides the shortcut: evaluate an antiderivative at the endpoints instead of summing rectangles.

For full theoretical coverage, see the **Riemann integral** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `Convergence and Error`,
      content: `The four rules differ not just in how they sample the curve, but in **how fast** the error shrinks as $n$ grows.

**Endpoint rules (Left and Right): error is $O(1/n)$.**

Each rectangle&apos;s flat top mismatches the curve&apos;s slope. Doubling $n$ halves the strip width and roughly halves the error. To reduce the error by a factor of $100$, you need $n$ to grow by a factor of $100$.

**Midpoint and Trapezoid: error is $O(1/n^2)$.**

Both rules sample more representatively. Midpoint takes the height at the center of each strip; trapezoid uses the linear interpolant between endpoint heights. In either case the over- and undershoots within a single strip largely cancel, so the leading-order error is in $1/n^2$ instead of $1/n$. Doubling $n$ shrinks the error by a factor of **four**. To reduce the error by $100$, $n$ only needs to grow by $10$.

The practical lesson: choose the rule before you crank up $n$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Signed Area`,
      content: `When the [integrand](!/calculus/integrals#3) dips below the x-axis, the function values become negative and the corresponding rectangles count as **negative area**. The tool draws them on the appropriate side of the axis and the Riemann sum subtracts them naturally.

This matches the standard convention for definite integrals: $\\int_a^b f(x)\\, dx$ is the **signed** area between the curve and the x-axis, counting area above the axis positively and area below negatively. A function that&apos;s symmetric about the x-axis (like $\\sin x$ over $[-\\pi, \\pi]$) has integral zero — positive and negative areas cancel.

Two other sign conventions are also handled correctly:

• If you set $b < a$, the strip width $\\Delta x = (b - a)/n$ goes negative, every term in the sum flips sign, and the result becomes $-\\int_b^a f(x)\\, dx$. This is the standard $\\int_a^b = -\\int_b^a$ identity.

• If $a = b$, every strip has zero width and the sum collapses to zero.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**[Definite integrals](!/calculus/integrals/definite)** — the limit of Riemann sums as $n \\to \\infty$. The exact area the approximations are converging to.

[Definite Integral Calculator](!/calculus/calculators/definite-integral-calculator) — the value of that limit for any function and limits, with the signed area shaded.

[Fundamental Theorem of Calculus](!/calculus/visual-tools/fundamental-theorem) — the shortcut for computing definite integrals: find an antiderivative, evaluate at the endpoints, subtract. See the **FTC visualizer**.

**Simpson&apos;s rule** — a higher-order rule that fits parabolas through groups of three points instead of rectangles or straight-line trapezoids. Convergence order $O(1/n^4)$.

**Gaussian quadrature** — an even higher-order family of numerical integration methods using carefully chosen sample points and weights. Used in production numerical libraries.

**[Improper integrals](!/calculus/integrals/improper)** — integrals over unbounded intervals or with unbounded integrands. Defined as [limits](!/calculus/visual-tools/limit) of ordinary integrals.

**[Average value of a function](!/calculus/integrals/definite#7)** — equal to $\\frac{1}{b-a} \\int_a^b f(x)\\, dx$. The mean of $f$ over the interval.

**[Visual tools for calculus](!/calculus/visual-tools)** — limits, [continuity](!/calculus/visual-tools/continuity), [derivatives](!/calculus/visual-tools/derivative), FTC, MVT, [optimization](!/calculus/visual-tools/optimization).

[Mean Value Theorem](!/calculus/visual-tools/mean-value-theorem) — its integral form says some point in the interval attains the average value the sums converge to.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Left Rule: Every Rectangle Falls Short`,
      content: `On the tool's opening setup — $f(x) = x^2$ from $a = 0$ to $b = 3$ with $n = 8$ strips, so $\\Delta x = 0.375$ — the left rule takes each rectangle's height from the left edge of its strip.

$S_8 = 7.3828$ against a true integral of $9$, an error of $-1.6172$.

Because $x^2$ is increasing across the whole interval, the left edge is the lowest point of every strip. Every rectangle sits under the curve, and the sum has to come in low.`,
      before: ``,
      after: `That undershoot is not a quirk of these numbers — it is guaranteed for any increasing function. Reverse the situation and the guarantee reverses with it: on a decreasing function the left rule overshoots by exactly the same reasoning.

The gaps between the rectangle tops and the curve are the error, laid out visually. Each one is roughly a triangle of width $\\Delta x$ and height $f'(x)\\Delta x$, so halving $\\Delta x$ quarters each gap but doubles their number — leaving the total error only halved. That is the $O(1/n)$ behaviour discussed under [convergence and error](!#convergence-and-error).`,
      link: '',
    },
    obj12: {
      title: `Right Rule: Every Rectangle Overshoots`,
      content: `Same interval, same eight strips, height taken from the right edge instead.

$S_8 = 10.7578$, an error of $+1.7578$.

On an increasing function the right edge is the highest point of each strip, so every rectangle pokes above the curve and the sum comes in high.`,
      before: ``,
      after: `The two endpoint rules bracket the answer: $7.3828 < 9 < 10.7578$. That is genuinely useful — on a monotonic function the left and right sums are a rigorous lower and upper bound, so the true value is trapped between them without any further argument.

Their average, $(7.3828 + 10.7578)/2 = 9.0703$, is precisely the [trapezoid rule](!#trapezoid-rule) result. Averaging the two one-sided errors cancels most of what each gets wrong, which is why the trapezoid rule converges an order faster than either of the rules it is built from.`,
      link: '',
    },
    obj13: {
      title: `Midpoint Rule: Errors That Cancel Inside Each Strip`,
      content: `Height sampled at the centre of each strip rather than an edge.

$S_8 = 8.9648$, an error of just $-0.0352$ — roughly fifty times smaller than either endpoint rule on the same eight strips.

Each rectangle now cuts through the curve rather than sitting under or over it: it is too low on the right half of its strip and too high on the left half, and the two halves very nearly cancel.`,
      before: ``,
      after: `That near-cancellation is what buys the extra order of accuracy. The midpoint rule is $O(1/n^2)$, so doubling the strip count cuts the error by about four rather than two.

There is a tidier way to see it. A midpoint rectangle has exactly the same area as the trapezoid formed by the tangent line at that midpoint, so the midpoint rule is really a tangent-line approximation in disguise. For a function curving one way throughout — as $x^2$ does — that tangent lies below the curve, which is why the midpoint result lands slightly under the true value.`,
      link: '',
    },
    obj14: {
      title: `Trapezoid Rule: Joining the Sample Points`,
      content: `Instead of a flat top, each strip is capped by the straight line joining $f$ at its two edges.

$S_8 = 9.0703$, an error of $+0.0703$ — about twice the midpoint error, and in the opposite direction.

The shaded shapes are visibly slanted here, which is the one method where the outline follows the curve's direction rather than stepping across it.`,
      before: ``,
      after: `The sign is predictable. A chord across a strip of an upward-curving function lies above the curve, so the trapezoid rule overshoots whenever $f'' > 0$ and undershoots whenever $f'' < 0$. The midpoint rule errs the other way for the same reason, which is why the two bracket the answer: $8.9648 < 9 < 9.0703$.

They also err in a fixed ratio — the trapezoid error runs about twice the midpoint error and opposite in sign. Combining them in the proportion that cancels both, $\\frac{2 \\cdot \\text{mid} + \\text{trap}}{3}$, gives exactly $9$ here. That combination is Simpson's rule, which is accurate to $O(1/n^4)$ in general and exact for any polynomial of degree three or less — so on $x^2$ it lands on the true value with only eight strips.`,
      link: '',
    },
    obj16: {
      title: `Zoom, Pictures and the Concepts Tab`,
      content: `The buttons at the top right zoom in and out, return to the starting view, save the graph as a picture and open the tool full screen. Zooming never changes the sum.

The switch **Strips and bounds** under the sliders hides or shows the strips and the dashed lines, leaving the curve alone.

The text on the right has two tabs.

• **Explanation** follows the current setup. It gives the rule and its formula, then $a$, $b$, $n$ and $\\Delta x$, the values of $S_n$, the true integral and the error, a short paragraph on why the rule over- or undershoots here, and the rule's convergence order. It rewrites itself whenever you change the function, the rule or a slider.

• **Concepts** does not change with the controls: what a Riemann sum is, the four rules, convergence order, signed areas, and what happens when there is no closed-form integral.

For the three numbers themselves, see [the numbers on the graph](!#the-numbers-on-the-graph).`,
      before: ``,
      after: ``,
      link: '',
    },
    obj15: {
      title: ``,
      content: ``,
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
     core's generateSVG - see app/components/functions/frozenSvg.js. All four
     states use the component's own defaults: quadratic, a = 0, b = 3, n = 8. */
  const unit = (key, caption, text) => demoUnitFrame({ svg: functionRiemannDiagrams[key], caption, text })

  const stateUnits = {
    left: unit('left', 'Left rule, frozen at n = 8',
      'Every rectangle top meets the curve at its left edge and falls away below it after that. ' +
      'The eight gaps between the tops and the curve are the -1.6172 of error, drawn to scale.'),
    right: unit('right', 'Right rule, frozen at n = 8',
      'The mirror image: each top meets the curve at its right edge, so the whole strip sits above the ' +
      'curve. The overshoot of +1.7578 is the visible excess.'),
    mid: unit('mid', 'Midpoint rule, frozen at n = 8',
      'Each rectangle now crosses the curve rather than clearing it, too high on one side of the strip ' +
      'and too low on the other. What is left over after they cancel is -0.0352.'),
    trap: unit('trap', 'Trapezoid rule, frozen at n = 8',
      'The only method whose outline slants with the curve: each cap is the chord between the two strip ' +
      'edges. On an upward-curving function the chord rides above, giving +0.0703.'),
  }


  /* ---- per-method panel notes, passed into the component (Line 1) ----
     FunctionRiemann had no explanations prop; one was added additively and
     defaults to null, so the panel is unchanged when nothing is passed. Content
     is markdown - InfoPanel renders it through processContent, so anchors use
     the normal [text](!#slug) form. */
  const note = (body, slug, label) =>
    `### Where this leads\n\n${body} See [${label}](!#${slug}) or compare [all four methods](!#the-four-methods).`

  const explanations = {
    left: note('On an increasing function every rectangle sits below the curve, so the sum is a guaranteed lower bound.', 'left-rule', 'the left rule'),
    right: note('The mirror case: every rectangle clears the curve, giving a guaranteed upper bound.', 'right-rule', 'the right rule'),
    mid: note('Sampling the centre lets the two halves of each strip cancel, which buys a whole order of accuracy.', 'midpoint-rule', 'the midpoint rule'),
    trap: note('Chords instead of flat tops - the average of the two endpoint rules, and the exact opposite error to the midpoint.', 'trapezoid-rule', 'the trapezoid rule'),
  }


  const faqQuestions = {
    obj1: {
      question: "What is a Riemann sum?",
      answer: "A Riemann sum approximates the area under a curve by dividing the interval into n equal subintervals and summing the areas of simple shapes built on each piece. The shapes are rectangles for the left, right, and midpoint rules, and trapezoids for the trapezoid rule. As n grows, the Riemann sum converges to the exact definite integral."
    },
    obj2: {
      question: "What is the difference between the left, right, midpoint, and trapezoid rules?",
      answer: "All four rules use the same partition but differ in where the function is sampled on each subinterval. The left rule samples at the left endpoint, the right rule at the right endpoint, the midpoint rule at the center. The trapezoid rule averages the function values at both endpoints, which is equivalent to using a trapezoid instead of a rectangle."
    },
    obj3: {
      question: "How does the error of a Riemann sum behave as n increases?",
      answer: "For smooth functions, the error of the left and right rules shrinks as one over n, so doubling n roughly halves the error. The midpoint and trapezoid rules shrink the error as one over n squared, so doubling n shrinks the error by a factor of four. This makes the midpoint and trapezoid rules much more efficient for the same computational effort."
    },
    obj4: {
      question: "Why does the midpoint rule converge faster than the left or right rule?",
      answer: "On each subinterval, the rectangle's flat top punches above the curve on one half of the strip and below on the other half, so the over- and under-shoots within a single strip largely cancel. The endpoint rules do not have this cancellation: the flat top is consistently on one side of the curve, leaving a much larger total error."
    },
    obj5: {
      question: "What happens when the function dips below the x-axis?",
      answer: "Function values become negative, the corresponding rectangles count as negative area, and the Riemann sum subtracts them. This matches the convention that a definite integral is signed area: area above the x-axis counts positively, area below counts negatively. A function symmetric about the x-axis over a symmetric interval has integral zero because the positive and negative parts cancel exactly."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Riemann Sum Visualizer",
      "description": "Interactive tool for approximating definite integrals with left, right, midpoint, and trapezoid Riemann sums on eight function families.",
      "url": "https://www.learnmathclass.com/calculus/visual-tools/riemann-sum",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Four classical Riemann sum rules: left, right, midpoint, and trapezoid",
        "Adjustable integration bounds a and b plus partition count n from 1 to 80",
        "Eight function families covering polynomial, transcendental, and numerical-only cases",
        "Live display of the Riemann sum, the true integral, and the signed error",
        "An explanation that says whether the sum overshoots, undershoots, or is essentially exact",
        "A play button on each slider and four speeds",
        "A Concepts tab on the four rules, convergence order and signed area"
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
      "keywords": "Riemann sum, Riemann sum calculator, Riemann sum visualizer, left Riemann sum, right Riemann sum, midpoint rule, trapezoid rule, numerical integration, approximating integrals, area under a curve, definite integral approximation, integration error, convergence of Riemann sums, interactive integration tool, partitions n"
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
          "name": "Riemann Sum Visualizer",
          "item": "https://www.learnmathclass.com/calculus/visual-tools/riemann-sum"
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
    'The **Function** menu at the top lists eight functions in three groups: **Polynomial**, **Transcendental** and **Numerical only**. A new function keeps $a$, $b$, $n$ and the rule. [Learn more about the function families](!#the-function-families)',
    'The tabs **Left**, **Right**, **Midpoint** and **Trapezoid** choose where each strip samples $f$; the strips, the numbers and the explanation change at once. [Learn more about the four methods](!#the-four-methods)',
    'The sliders set the **lower bound** $a$ and **upper bound** $b$ (from $-8$ to $8$) and the **number of strips** $n$ (from $1$ to $80$); ▶ runs a slider by itself, **Speed** sets how fast, and **Reset** restores $a = 0$, $b = 3$, $n = 8$. [Learn more about the sliders](!#the-a-b-and-n-sliders)',
    'The amber labels along the bottom of the graph give $S_n$, the true integral and the error $S_n - \\int_a^b f$. [Learn more about the numbers](!#the-numbers-on-the-graph)',
    'The text on the right says whether the sum **overshoots**, **undershoots** or **is essentially exact**. [Learn more about overshooting and undershooting](!#overshoots-or-undershoots)',
    'Its two tabs: **Explanation** works through the current setup, **Concepts** covers the four rules and convergence order. The buttons at the top zoom, save a picture and open full screen. [Learn more about the Concepts tab](!#zoom-pictures-and-the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the Riemann data). It opens on Quadratic, Left, a = 0, b = 3, n = 8. Range inputs in
     order: 0 = a, 1 = b, 2 = n. The Function menu is a <select>, set by option value.
     Every number in a callout was read off the tool. */
  const demos = {
    'the-four-methods': {
      title: 'The four methods',
      script: [
        { say: `LEFT, n = 8
Every strip is short of the curve.
S₈ = 7.3828, error −1.6172.` },
        { wait: 2600 },
        { say: `TAP Right
Each top meets the curve at its right edge.
S₈ = 10.7578, error +1.7578: overshoots.` },
        { click: { button: 'Right' } },
        { wait: 2800 },
        { say: `TAP Midpoint
Errors cancel inside each strip.
S₈ = 8.9648, error only −0.0352.` },
        { click: { button: 'Midpoint' } },
        { wait: 2800 },
        { say: `TAP Trapezoid
Slanted tops; the error flips sign:
S₈ = 9.0703, error +0.0703.` },
        { click: { button: 'Trapezoid' } },
        { wait: 2800 },
      ],
    },
    'the-function-families': {
      title: 'Other functions',
      script: [
        { say: `PICK Sine
a, b and n stay: 0 to 3, 8 strips.
True integral 1 − cos 3 ≈ 1.99.` },
        { set: 'select', value: 'sine' },
        { wait: 3000 },
        { say: `PICK Gaussian bump
No formula for its integral.
The true value, worked out numerically: 1.2499.` },
        { set: 'select', value: 'bump' },
        { wait: 3200 },
        { say: `TAP Midpoint
Already within 0.0002 of it.` },
        { click: { button: 'Midpoint' } },
        { wait: 2600 },
      ],
    },
    'the-a-b-and-n-sliders': {
      title: 'More strips, smaller error',
      script: [
        { say: `DRAG n → 16
Left rule: S₁₆ = 8.1738.
Error −0.8262, about half of before.` },
        { slide: { range: 2 }, to: 16, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG n → 32
S₃₂ = 8.5825, error −0.4175.
Halved again.` },
        { slide: { range: 2 }, to: 32, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG b → 2
The interval shrinks to [0, 2].
True integral 8/3 ≈ 2.6667.` },
        { slide: { range: 1 }, to: 2, ms: 1400 },
        { wait: 2800 },
        { say: `PRESS Reset
Back to a = 0, b = 3, n = 8.` },
        { click: { button: 'Reset' } },
        { wait: 1800 },
      ],
    },
    'zoom-pictures-and-the-concepts-tab': {
      title: 'The Concepts tab',
      script: [
        { say: `TAP Concepts
What a Riemann sum is, the four rules,
convergence order, signed areas.` },
        { click: { button: 'Concepts' } },
        { wait: 3200 },
        { say: `TAP Explanation
Back to the current setup.` },
        { click: { button: 'Explanation' } },
        { wait: 2200 },
        { say: `UNTICK Strips and bounds
Only the curve is left.` },
        { set: 'input[type="checkbox"]', value: false },
        { wait: 2200 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('calculus-riemann-sum'),
      sectionsContent,
      stateUnits,
      explanations,
      introContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Riemann Sum Calculator & Visualizer | Learn Math Class",
        description: "Approximate integrals with left, right, midpoint, and trapezoid Riemann sums. Adjust the interval and partition count to watch the error shrink in real time.",
        keywords: keyWords.join(", "),
        url: "/calculus/visual-tools/riemann-sum",
        name: "Riemann Sum Visualizer",
        hubDescription: "Approximate a definite integral with rectangles or trapezoids, then watch the error shrink as you increase the partition count. Switch between left, right, midpoint, and trapezoid rules to see why some converge as one over n and others as one over n squared.",
        category: "Integrals",
        subCategory: "",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="52" width="9.6" height="10" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><rect x="23.6" y="40.09" width="9.6" height="21.91" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><rect x="33.2" y="31.32" width="9.6" height="30.68" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><rect x="42.8" y="25.77" width="9.6" height="36.23" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><rect x="52.4" y="23.58" width="9.6" height="38.42" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><rect x="62" y="24.85" width="9.6" height="37.15" fill="#B5D4F4" fill-opacity="0.55" stroke="#185FA5" stroke-width="0.7"/><path d="M 14 52 Q 44 10 72 30" fill="none" stroke="#FAC775" stroke-width="1.8"/><line x1="10" y1="62" x2="76" y2="62" stroke="#B5D4F4" stroke-width="1"/></svg>`
      },

    }
  }
}

export default function RiemannSumVisualizer({ instructions, demos,relatedTools, seoData, sectionsContent, stateUnits, explanations, introContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={riemannConcept} height={560} />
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
    withDemo(plain('obj2', 'the-four-methods')),
    stateRow('obj11', 'left-rule', 'left'),
    stateRow('obj12', 'right-rule', 'right'),
    stateRow('obj13', 'midpoint-rule', 'mid'),
    stateRow('obj14', 'trapezoid-rule', 'trap'),
    withDemo(plain('obj3', 'the-function-families')),
    withDemo(plain('obj4', 'the-a-b-and-n-sliders')),
    plain('obj5', 'the-numbers-on-the-graph'),
    plain('obj6', 'overshoots-or-undershoots'),
    withDemo(plain('obj16', 'zoom-pictures-and-the-concepts-tab')),
    plain('obj7', 'what-is-a-riemann-sum'),
    plain('obj8', 'convergence-and-error'),
    plain('obj9', 'signed-area'),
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Riemann Sum</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={riemannConcept} height={660} />
        <ToolLinks url="/calculus/visual-tools/riemann-sum" />
      </div>
      <br/>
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
