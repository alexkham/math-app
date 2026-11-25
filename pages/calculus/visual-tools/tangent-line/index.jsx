// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionTangentLine from '../../../../app/components/calculus/visualizers/FunctionTangentLine'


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
//         url: "/calculus/visual-tools/tangent-line",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Tangent Line</h1>
//    <br/>
//    <FunctionTangentLine/>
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
import tangentCalculusConcept from '@/app/components/graph-studio/shells/concepts/tangent-calculus.js'
import functionTangentLineDiagrams from '../../../../app/components/calculus/visualizers/functionTangentLineDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'tangent line',
    'tangent line calculator',
    'tangent line equation',
    'derivative as slope',
    'find tangent line',
    'tangent line at a point',
    'point-slope form',
    'linearization',
    'tangent line visualizer',
    'slope of tangent',
    'tangent to a curve',
    'interactive tangent tool',
    'tangent line formula',
    'horizontal tangent',
    'critical points'
  ]


  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Tangent line](!/calculus/definitions#tangent_line) — The straight line that touches $f$ at the single point $P = (c, f(c))$ with the same slope as the curve at that point: slope $= f'(c)$.

**Slope of the tangent** — Equal to the [derivative](!/calculus/derivatives#1) $f'(c)$. This is the geometric meaning of the derivative.

**Point-slope form** — The standard equation: $y - f(c) = f'(c)(x - c)$, or equivalently $y = f(c) + f'(c)(x - c)$.

**Linearization** — Another name for the [tangent line equation](!/calculus/derivatives/graph-analysis#2) written as a function: $L(x) = f(c) + f'(c)(x - c)$. It is the best [linear approximation](!/calculus/derivatives/differentials#3) of $f$ near $c$.

[Critical point](!/calculus/definitions#critical_point) — A point where $f'(c) = 0$ (horizontal tangent) or where $f'$ is undefined. Candidates for local maxima and minima.

This widget uses the cubic $f(x) = \\frac{1}{3}x^3 - x$, whose derivative is $f'(x) = x^2 - 1$. Horizontal tangents sit at $x = \\pm 1$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool shows the cubic $f(x) = \\frac{1}{3}x^3 - x$, a point $P = (c, f(c))$ on it, and the amber tangent through $P$ with slope $f'(c) = c^2 - 1$. On the left is the graph, on the right the explanation with the controls under it; the label at the bottom of the graph gives $f'(c)$.

It opens at $c = -1.7$, on the rising left wing: the tangent rises to the right with slope $1.89$, and the explanation writes it as $y = 1.89\\,x + 3.275$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `One Slider, Four Situations`,
      content: `On the tab **Slope at c**, the slider **the point c** runs from $-2.4$ to $2.4$, and every situation is a position of it:

- **Rising** — on either wing, $|c| > 1$: $f'(c) > 0$, the tangent rises to the right.
- **Falling** — in the middle, $|c| < 1$: $f'(c) < 0$, it falls to the right.
- **The peak** — $c = -1$: $f'(-1) = 0$, a level tangent at the local maximum.
- **The valley** — $c = 1$: a level tangent at the local minimum.

The slider moves in steps of $0.05$, so it lands exactly on $\\pm 1$. Press ▶ to let $c$ sweep the curve by itself.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Running Through the Situations`,
      content: `Drag $c$ from left to right and the tangent tells the story of the curve: it rises less and less steeply up the left wing, turns level at the peak $c = -1$, falls through the middle — steepest at $c = 0$, where $f'(0) = -1$ — turns level again at the valley $c = 1$, and rises ever more steeply up the right wing.

At each position the explanation names the situation in words and writes the tangent line.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The Linear Approximation Tab`,
      content: `The second tab, **Linear approximation**, shows the tangent at work: near $c$ it is the best straight-line stand-in for the curve. A second slider, **step from c** $d$, picks a point $x = c + d$. There the tool marks the true value $f(c + d)$ in blue and the tangent's estimate $L(c + d) = f(c) + f'(c)\\,d$ as a hollow amber dot, joined by a short red segment — the error.

Halve $d$ and the error drops to about a quarter: at $c = 1$, the error is $0.2917$ for $d = 0.5$ and $0.0677$ for $d = 0.25$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Reading the Tangent Equation`,
      content: `Under **Now**, the explanation gives $c$, $f(c)$ and the slope $f'(c) = c^2 - 1$, then the tangent in slope-intercept form with the signs folded in — $y = 1.89\\,x + 3.275$, or $y = -0.84\\,x - 0.043$ at $c = 0.4$. When the slope is $0$, the tangent is written $y = f(c)$, a horizontal line.

On the second tab, it gives the estimate, the true value and the error at $x = c + d$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Concepts Tab`,
      content: `Above the explanation, the **Concepts** tab holds a page that does not change with the controls: the definition of the tangent line and its point-slope form, the derivative as slope, the best linear approximation, level tangents and critical points, and what all this says on $\\frac{1}{3}x^3 - x$. The switch **Tangent** under the sliders hides or shows the tangent and its marks.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What is a Tangent Line?`,
      content: `A **tangent line** to a function $f$ at $x = c$ is the unique straight line that passes through $P = (c, f(c))$ and matches the curve&apos;s direction at $P$. "Matches the direction" is made precise by the slope: the tangent has slope equal to $f'(c)$, the derivative of $f$ evaluated at $c$.

The defining equation in point-slope form is:

$y - f(c) = f'(c)(x - c)$

Or equivalently:

$y = f(c) + f'(c)(x - c)$

This is the **best linear approximation** of $f$ near $c$. Any other line through $P$ would diverge from $f$ faster as $x$ moves away from $c$, because it would have the wrong slope. The tangent shares both the value and the first derivative of $f$ at $c$.

For a deeper treatment with proofs and worked examples, see the **tangent line theory page**.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `Derivative as Slope and the Point-Slope Form`,
      content: `The derivative $f'(c)$ is **defined geometrically** as the slope of the tangent line at $c$. Algebraically, it is the [limit](!/calculus/limits#1) of secant slopes:

$f'(c) = \\lim_{h \\to 0} \\frac{f(c+h) - f(c)}{h}$

Each secant is a chord of $f$ passing through $(c, f(c))$ and a nearby point $(c+h, f(c+h))$. As $h$ shrinks toward zero, those secants rotate toward a single limiting line — the tangent at $c$. Its slope is $f'(c)$.

To **write the tangent equation**, you only need two pieces of information: a point on the line and its slope. The point is $(c, f(c))$, the slope is $f'(c)$, and point-slope form is the standard way to combine them:

$y - f(c) = f'(c)(x - c)$

The same line can also be written as the **linearization** $L(x) = f(c) + f'(c)(x - c)$ — a useful viewpoint for approximation and [Taylor series](!/calculus/derivatives/higher-order#8).`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Horizontal Tangents and Critical Points`,
      content: `When $f'(c) = 0$, the tangent line at $c$ is **horizontal**. Such a point is called a **critical point** of $f$.

Critical points are candidates for local maxima and local minima. **Fermat&apos;s theorem** guarantees the connection in the other direction: if $f$ has a [local extremum](!/calculus/derivatives/graph-analysis#5) at an interior point $c$ where $f'$ exists, then $f'(c) = 0$. So every smooth interior extremum has a horizontal tangent.

The reverse is not automatic. A horizontal tangent alone only says that the curve is momentarily flat at $c$. It might be a local maximum, a local minimum, or an [inflection point](!/calculus/derivatives/graph-analysis#8) with a flat tangent. Examples:

- $f(x) = -x^2$ has a horizontal tangent at $0$, and it is a local maximum
- $f(x) = x^2$ has a horizontal tangent at $0$, and it is a local minimum
- $f(x) = x^3$ has a horizontal tangent at $0$, but no extremum — $0$ is an inflection point with a flat tangent

To classify a critical point, examine the sign change of $f'$ across $c$ or use the [second derivative test](!/calculus/derivatives/graph-analysis#6). See the **critical points page** for the full procedure.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**[Derivative](!/calculus/derivatives)** — The fundamental operation: rate of change of $f$ at a point, defined as the [limit](!/calculus/visual-tools/limit) of secant slopes.

[Average rate of change](!/calculus/visual-tools/average-rate-of-change) — The slope of a secant line over an interval; the discrete cousin of $f'(c)$.

**[Linearization](!/calculus/derivatives/differentials#4)** — The tangent line viewed as a function $L(x) = f(c) + f'(c)(x - c)$, used for approximation.

[Tangent Line Calculator](!/calculus/calculators/tangent-line-calculator) — type a function and a point and get the equation of the tangent line.

**[Critical points](!/calculus/derivatives/graph-analysis#4)** — Where $f'(c) = 0$ or is undefined; the starting set for finding extrema.

[First derivative test](!/calculus/visual-tools/optimization) — Sign analysis of $f'$ to classify critical points as maxima, minima, or neither.

[Inflection points](!/calculus/visual-tools/inflection-points) — Points where the second derivative changes sign and the tangent crosses the curve.

**[Newton&apos;s method](!/calculus/visual-tools/newtons-method)** — Numerical root-finding algorithm that iteratively follows tangent lines back to the x-axis.

**[Taylor series](!/calculus/derivatives/higher-order#8)** — Higher-order generalization of linearization, using all [derivatives](!/calculus/visual-tools/derivative) at $c$.

[Mean Value Theorem](!/calculus/visual-tools/mean-value-theorem) — the theorem guarantees a point where the tangent line is parallel to the secant across the interval.

[Newton's Method](!/calculus/visual-tools/newtons-method) — each step follows the tangent line down to the axis and reads off the next estimate.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Positive Slope: the Tangent Rises`,
      content: `The picture below fixes $c = -1.7$, out on the left wing of the cubic. The slope there is $f'(-1.7) = (-1.7)^2 - 1 = 1.89$, a positive number, so the tangent line tilts upward as you read it left to right.

The shaded band in the picture covers the interval in question — the stretch left of the local maximum, where the curve is climbing. A tangent drawn at any $c$ inside that band leans the same way, because $f'(x) = x^2 - 1$ stays positive for every $x < -1$.`,
      before: ``,
      after: `The general statement behind the picture: **$f'(c) > 0$ means $f$ is increasing at $c$**. The tangent makes that visible, because the sign of the slope of a line is exactly the direction it travels.

Notice how far apart the tangent and the curve drift near the edges of the canvas. The agreement between them is local — they share the point $P$ and the slope at $P$, and nothing beyond that is promised. The cubic bends away; the line cannot.

Reverse the sign and you get the [negative slope](!#negative-slope) case, where the same reasoning runs downhill.`,
      link: '',
    },

    obj12: {
      title: `Negative Slope: the Tangent Falls`,
      content: `The picture below fixes $c = 0.4$, inside the middle interval between the two extrema. The slope is $f'(0.4) = 0.4^2 - 1 = -0.84$, a negative number, so the tangent line tilts downward to the right.

The shaded band here runs from $-1$ to $1$ — exactly the interval where $x^2 < 1$, and therefore where $f'(x) = x^2 - 1$ is negative. This is the descending stretch of the cubic, the run from the local maximum down to the local minimum.`,
      before: ``,
      after: `The mirror of the previous case: **$f'(c) < 0$ means $f$ is decreasing at $c$**. Nothing about the argument changes except the sign.

The two bands together account for all of the curve&apos;s direction. Outside $[-1, 1]$ the slope is positive and the curve rises; inside, the slope is negative and it falls. The boundaries between those regimes are the two points where the slope passes through zero — the [local maximum](!#local-maximum) and the [local minimum](!#local-minimum).`,
      link: '',
    },

    obj13: {
      title: `Horizontal Tangent at the Local Maximum`,
      content: `The picture below fixes $c = -1$, the left boundary between the rising and falling regions. The slope is $f'(-1) = (-1)^2 - 1 = 0$, so the tangent line is horizontal — perfectly parallel to the x-axis.

Chevron arrows appear along the curve on both sides of $c$. To the left they point uphill, to the right they point downhill. That flip from positive to negative slope across $c$ is the signature of a local maximum, and the flat tangent sits exactly at the turning point.`,
      before: ``,
      after: `The direction that always holds is **Fermat&apos;s theorem**: if $f$ has a local extremum at an interior point $c$ and $f'(c)$ exists, then $f'(c) = 0$. A smooth peak forces a horizontal tangent.

The converse fails, which is why the panel calls the flat tangent necessary but not sufficient. A horizontal tangent only says the curve is momentarily flat; $f(x) = x^3$ has one at the origin and no extremum there at all. What certifies the maximum is the sign change of $f'$ — positive before $c$, negative after — and that is precisely what the chevrons draw. The same test applied in the other order classifies the [local minimum](!#local-minimum), and the full procedure is set out under [horizontal tangents and critical points](!#horizontal-tangents-and-critical-points).`,
      link: '',
    },

    obj14: {
      title: `Horizontal Tangent at the Local Minimum`,
      content: `The picture below fixes $c = 1$, the right boundary of the descending interval. Again $f'(1) = 1^2 - 1 = 0$, so the tangent is horizontal.

The chevrons run the other way this time: downhill on the left of $c$, uphill on the right. The slope changes from negative to positive, which is the signature of a local minimum.`,
      before: ``,
      after: `Both extrema of this cubic are found the same way: solve $f'(c) = 0$, which for $f'(x) = x^2 - 1$ gives $c = \\pm 1$. Those two values are the complete set of critical points, and the slider lands on each of them exactly.

Comparing the two flat tangents side by side is the fastest way to see that zero slope by itself carries no verdict. The tangent at $c = -1$ and the tangent at $c = 1$ are both horizontal lines; only the behavior of $f'$ around them tells the peak from the valley.`,
      link: '',
    },

    // obj15 left for future expansion
    // obj15: { title: ``, content: ``, before: ``, after: ``, link: '' },

  }


  /* ---- frozen-state demonstration units (Line 1) ---- */
  const stateUnits = {
    idle: demoUnitFrame({
      svg: functionTangentLineDiagrams.idle,
      caption: 'Free drag, frozen at c = -0.5',
      text: 'No scenario is running - this is the widget at its default point of tangency. ' +
        'P sits at (-0.5, 0.46) and the slope readout gives f&prime;(-0.5) = -0.75, so the tangent already ' +
        'leans downhill. Drag c anywhere and this same picture redraws with a new slope.',
    }),
    pos: demoUnitFrame({
      svg: functionTangentLineDiagrams.pos,
      caption: 'Positive slope, frozen at c = -1.7',
      text: 'The tangent through P = (-1.7, 0.06) carries slope 1.89. Curve and line both climb to the ' +
        'right, and inside the shaded band every other tangent would climb as well.',
    }),
    neg: demoUnitFrame({
      svg: functionTangentLineDiagrams.neg,
      caption: 'Negative slope, frozen at c = 0.4',
      text: 'The tangent through P = (0.4, -0.38) carries slope -0.84. The band spans (-1, 1), the whole ' +
        'interval on which the cubic descends from its peak to its valley.',
    }),
    max: demoUnitFrame({
      svg: functionTangentLineDiagrams.max,
      caption: 'Local maximum, frozen at c = -1',
      text: 'Slope 0: the tangent is a horizontal line through P = (-1, 0.67), the peak of the curve. ' +
        'The chevrons point uphill on the left and downhill on the right - the sign change that confirms a maximum.',
    }),
    min: demoUnitFrame({
      svg: functionTangentLineDiagrams.min,
      caption: 'Local minimum, frozen at c = 1',
      text: 'Slope 0 again, this time through P = (1, -0.67) at the bottom of the valley. The chevrons ' +
        'run downhill then uphill - the reversed sign change that confirms a minimum.',
    }),
  }


  /* ---- panel explanations, hoisted out of the component (Line 1) ----
     Shape and styling follow FunctionTangentLine's own override contract:
     meaning.{idle|pos|neg|max|min}.{badge|title|text|notePill|note}, raw HTML
     (the component renders these through dangerouslySetInnerHTML, so anchors
     are written as <a href="#slug"> rather than markdown), {c} and {m} are
     substituted with live values, and var(--sc*) picks up the scenario theme.
     Anything omitted here keeps the component's built-in default. */
  const STR = (s) => `<strong style="color:var(--scDeep)">${s}</strong>`
  const MORE = (slug, label) =>
    ` <a href="#${slug}" style="color:var(--scDeep);font-weight:600">Learn more about ${label}</a>` +
    ` &middot; <a href="#the-four-scenarios" style="color:var(--scDeep);font-weight:600">the four scenarios</a>`

  const explanations = {
    meaning: {
      idle: {
        note: `The derivative at a point IS the slope of the tangent there &mdash; that&apos;s the geometric meaning of f&prime;(c).` +
          MORE('one-slider-four-situations', 'dragging c freely'),
      },
      pos: {
        note: `On this f, the wings (|x| &gt; 1) have ${STR('f&prime;(x) = x² − 1 &gt; 0')} &mdash; ` +
          `the curve is strictly increasing, and every tangent has positive slope.` +
          MORE('positive-slope', 'positive slope'),
      },
      neg: {
        note: `On the middle interval (−1, 1), ${STR('f&prime;(x) = x² − 1 &lt; 0')}. ` +
          `The curve falls steadily from the local max down to the local min, and every tangent there has negative slope.` +
          MORE('negative-slope', 'negative slope'),
      },
      max: {
        note: `A horizontal tangent alone doesn&apos;t prove a maximum &mdash; it only says the curve is momentarily flat. ` +
          `The ${STR('sign change of f&prime;')} (positive → negative) is what confirms the maximum.` +
          MORE('local-maximum', 'the horizontal tangent at a maximum'),
      },
      min: {
        note: `Zero slope is necessary but not sufficient. The ${STR('sign change of f&prime;')} ` +
          `(negative → positive) is what confirms a minimum.` +
          MORE('local-minimum', 'the horizontal tangent at a minimum'),
      },
    },
  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "What is a tangent line?",
      answer: "A tangent line to a function f at the point where x equals c is the unique line that passes through the point P with coordinates (c, f(c)) and has slope f-prime of c. It touches the curve at P and matches the curve's direction there, giving the best straight-line approximation of f near c."
    },
    obj2: {
      question: "How do you find the equation of a tangent line?",
      answer: "Compute f(c) for the y-coordinate of the point of tangency. Then compute the derivative f-prime of c for the slope. Plug both into point-slope form: y minus f(c) equals f-prime of c times the quantity x minus c. Rearrange to slope-intercept form if needed."
    },
    obj3: {
      question: "What is the slope of the tangent line at a point?",
      answer: "The slope of the tangent line at x equals c is exactly f-prime of c, the derivative of f evaluated at c. This is the geometric meaning of the derivative: the rate of change of f at the single point c, equal to the slope of the line that best fits the curve there."
    },
    obj4: {
      question: "What does a horizontal tangent line mean?",
      answer: "A horizontal tangent line means the slope is zero, which means f-prime of c equals zero. The point c is then called a critical point. It is a candidate for a local maximum, a local minimum, or an inflection point with a flat tangent. The first or second derivative test classifies which one."
    },
    obj5: {
      question: "How is the tangent line related to the derivative?",
      answer: "The derivative f-prime of c is defined as the limit of the slopes of secant lines as the second point slides into c. Geometrically, the secant lines rotate toward a single limiting line — that line is the tangent, and its slope is f-prime of c. So the derivative literally is the slope of the tangent."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Tangent Line Visualizer at a Point",
      "description": "Drag c on f(x) = (1/3)x^3 - x to see the tangent line and equation y = f(c) + f'(c)(x - c). Positive, negative, max, and min slopes animate step by step.",
      "url": "https://www.learnmathclass.com/calculus/visual-tools/tangent-line",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "A point c on the cubic f(x) = (1/3)x^3 - x with its tangent line",
        "Rising, falling, and the level tangents at the peak and the valley, named at every position",
        "The tangent equation with the signs tidied, or y = f(c) for a level tangent",
        "A linear-approximation tab comparing the tangent estimate with the true value a step away",
        "A label for the slope f prime of c on the graph",
        "A Concepts tab on the derivative as slope, linear approximation and critical points"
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
      "keywords": keyWords.join(", ")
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
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/calculus/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Tangent Line",
          "item": "https://www.learnmathclass.com/calculus/visual-tools/tangent-line"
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
    'On the tab **Slope at c**, drag **the point c** along the curve; the amber tangent follows, with slope $f\'(c) = c^2 - 1$. [Learn more about the four situations](!#one-slider-four-situations)',
    'The explanation names the situation — rising, falling, level at the peak or the valley — and writes the tangent line. [Learn more about the equation](!#reading-the-tangent-equation)',
    'On the tab **Linear approximation**, step a distance $d$ from $c$ and compare the tangent\'s estimate with the true value. [Learn more about the approximation](!#the-linear-approximation-tab)',
    'The **Concepts** tab holds the theory. [Learn more about the Concepts tab](!#the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the calculus tangent data). It opens on tab Slope at c, c = −1.7. Range inputs:
     tab Slope at c = 0 c; tab Linear approximation = 0 d, 1 c. */
  const demos = {
    'getting-started': {
      title: 'Slope at c',
      script: [
        { say: `c = −1.7
The tangent rises to the right:
y = 1.89x + 3.275.` },
        { wait: 2800 },
        { say: `DRAG c → 0.4
It falls to the right: slope −0.84.` },
        { slide: { range: 0 }, to: 0.4, ms: 1500 },
        { wait: 2600 },
      ],
    },
    'running-through-the-situations': {
      title: 'The peak and the valley',
      script: [
        { say: `DRAG c → −1
A level tangent, y = 0.667:
the local maximum.` },
        { slide: { range: 0 }, to: -1, ms: 1500 },
        { wait: 2800 },
        { say: `DRAG c → 1
Level again, y = −0.667:
the local minimum.` },
        { slide: { range: 0 }, to: 1, ms: 1800 },
        { wait: 2800 },
      ],
    },
    'reading-the-tangent-equation': {
      title: 'Linear approximation',
      script: [
        { say: `TAP Linear approximation
At c = −1.7, step d = 0.5:
the estimate against the true value.` },
        { click: { button: 'Linear' } },
        { wait: 2800 },
        { say: `DRAG d → 0.25
Half the step, about a quarter of the error:
the tangent hugs the curve near c.` },
        { slide: { range: 0 }, to: 0.25, ms: 1400 },
        { wait: 3000 },
      ],
    },
  }

   return {
      props:{
      instructions,
      demos,
      relatedTools: getRelatedTools('calculus-tangent-line'),
         sectionsContent,
         stateUnits,
         explanations,
         introContent,
         faqQuestions,
         schemas,
         seoData: {
           title: "Tangent Line Visualizer & Equation | Learn Math Class",
           description: "Drag c on f(x) = (1/3)x^3 - x to see the tangent line and equation y = f(c) + f'(c)(x - c). Positive, negative, max, and min slopes animate step by step.",
           keywords: keyWords.join(", "),
           url: "/calculus/visual-tools/tangent-line",
           name: "Tangent Line Visualizer at a Point",
           hubDescription: "Drag point c along the cubic f(x) = (1/3)x^3 - x to see the tangent line drawn through P = (c, f(c)) with slope f'(c). Slide c to see positive slopes, negative slopes and the level tangents at the peak and the valley, and compare the tangent with the curve as a linear approximation.",
           category: "Calculus",
           subCategory: "Derivatives",
           svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="62" x2="76" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="26.96" x2="40" y2="62" stroke="#B5D4F4" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 16 56 Q 43 14 70 14" fill="none" stroke="#85B7EB" stroke-width="1.8"/><line x1="26" y1="39.06" x2="56" y2="13.14" stroke="#FAC775" stroke-width="1.8"/><circle cx="40" cy="26.96" r="3.2" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><text x="40" y="71" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">a</text></svg>`
         }
       }
    }
   }

export default function TangentLineVisualizer({ instructions, demos,relatedTools, seoData, sectionsContent, stateUnits, explanations, introContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={tangentCalculusConcept} height={560} />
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

  const genericSections=[
    plain('obj0', 'key-terms'),
    withDemo(plain('obj1', 'getting-started')),
    stateRow('obj2', 'one-slider-four-situations', 'idle'),
    withDemo(plain('obj3', 'running-through-the-situations')),
    stateRow('obj11', 'positive-slope', 'pos'),
    stateRow('obj12', 'negative-slope', 'neg'),
    stateRow('obj13', 'local-maximum', 'max'),
    stateRow('obj14', 'local-minimum', 'min'),
    plain('obj4', 'the-linear-approximation-tab'),
    withDemo(plain('obj5', 'reading-the-tangent-equation')),
    plain('obj6', 'the-concepts-tab'),
    plain('obj7', 'what-is-a-tangent-line'),
    plain('obj8', 'derivative-as-slope'),
    plain('obj9', 'horizontal-tangents-and-critical-points'),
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
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.webApplication)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.breadcrumb)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.faq)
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'-30px'}}>Tangent Line</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
   <br/>
   <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
     <ConceptShell concept={tangentCalculusConcept} height={660} />
     <ToolLinks url="/calculus/visual-tools/tangent-line" />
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
          //  "#f2f2f2"
          textColor="#06357a"
        /> */}
   <br/>
    {/* <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   /> */}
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