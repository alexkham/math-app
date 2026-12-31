// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionConcavity from '../../../../app/components/calculus/visualizers/FunctionConcavity'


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
//         url: "/calculus/visual-tools/inflection-points",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Inflection Points</h1>
//    <br/>
//    <FunctionConcavity explanations={explanations}/>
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
import concavityConcept from '@/app/components/graph-studio/shells/concepts/concavity.js'
import functionConcavityDiagrams from '../../../../app/components/calculus/visualizers/functionConcavityDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'inflection points',
    'concavity calculus',
    'inflection point calculator',
    'concave up concave down',
    'second derivative test',
    "f'' inflection point",
    'concavity visualizer',
    'find inflection points',
    'inflection point graph',
    'interactive concavity tool',
    'second derivative concavity',
    'concavity test',
    'inflection point sign change',
    'visualize inflection points',
    'concavity graphing tool'
  ]


  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Concavity](!/calculus/definitions#concavity) — How a curve bends. A curve is concave up if it cups upward like a smile; concave down if it caps downward like a frown.

[Second derivative](!/calculus/derivatives/higher-order#2) — The [derivative](!/calculus/derivatives#1) of $f'$. Its sign measures [concavity](!/calculus/derivatives/graph-analysis#7): positive means concave up, negative means concave down.

[Inflection point](!/calculus/definitions#inflection_point) — A point where concavity changes — the sign of $f''$ flips as $x$ passes through the point.

[Tangent line](!/calculus/visual-tools/tangent-line) — The line through $P = (c, f(c))$ with slope $f'(c)$. For concave-up curves the tangent lies below the curve nearby; for concave-down, above.

**Concavity gap** — The region between the curve and the [tangent line](!/calculus/derivatives/graph-analysis#2) at $P$. Its width and direction visualize how strongly the curve bends.

This widget uses the cubic $f(x) = \\frac{1}{3}x^3 - x$, whose second derivative is $f''(x) = 2x$. The single [inflection point](!/calculus/derivatives/graph-analysis#8) sits exactly at $x = 0$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool has three parts. Across the top runs a bar with the **Function** menu and the buttons for zooming, the starting view, saving a picture and full screen. On the left is the graph. On the right is the explanation, with the controls under it.

The graph shows the function in blue, a point $P = (c, f(c))$ with its tangent in navy, and the **gap** between the curve and the tangent shaded on both sides of $c$: blue where the curve lies above the tangent, amber where it lies below. The label at the bottom gives $f''(c)$.

The tool opens with $f(x) = \\frac{1}{3}x^3 - x$ at $c = -0.5$: $f''(c) = -1 < 0$, the curve bends down, and the tangent lies above it.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `One Slider, Every Case`,
      content: `There is a single slider, **the point c**, from $-2.5$ to $2.5$. Every case is a position of it: on $\\frac{1}{3}x^3 - x$, $c = 1.3$ is concave up, $c = -1.3$ concave down, and $c = 0$ the inflection point. Press ▶ to let $c$ sweep the curve by itself and watch the gap change colour as it crosses $0$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Choosing a Function`,
      content: `The **Function** menu lists four functions, each with its exact second derivative:

- **⅓x³ − x** — concave down for $x < 0$, up for $x > 0$, inflection at the origin; $f''(\\pm 1) = \\pm 2$ also confirms the maximum at $-1$ and the minimum at $1$.
- **x⁴** — $f''(0) = 0$, but $f''$ is never negative: no inflection point. The standard counterexample.
- **sin x** — inflection points at every multiple of $\\pi$.
- **e^(−x²)** — two inflection points, at $\\pm\\frac{1}{\\sqrt{2}} \\approx \\pm 0.707$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Sliding c Across the Curve`,
      content: `As you drag $c$, the tangent rolls along the curve and the shading follows. Three things to watch:

1. **The colour of the gap** — all blue means concave up, all amber concave down.
2. **The label $f''(c)$** — positive, negative, or zero.
3. **The tangent at an inflection point** — it crosses the curve, and the gap is blue on one side and amber on the other.

Because the slider moves in steps of $0.05$, it cannot land exactly on $0.707$; the tool still calls it an inflection point when $f''$ changes sign within $0.05$ of $c$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Reading the Concavity Gap`,
      content: `The shading between the curve and the tangent line is the **concavity gap**, drawn over a stretch of $0.8$ on each side of $c$ as thin strips:

- **Blue** strips — the curve is above the tangent there: it bends up, away from the line.
- **Amber** strips — the curve is below the tangent: it bends down.

Near a point that is concave up, every strip is blue; concave down, every strip is amber. At an inflection point the colours split at $c$: the curve crosses its own tangent. The width of the gap grows with $|f''(c)|$ — a sharper bend pulls the curve away from the line faster.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Explanation and the Concepts Tab`,
      content: `Under **For this function**, the explanation gives $f''(c)$ and the verdict: **concave up**, **concave down**, **inflection point**, or — for $x^4$ at $0$ — "$f''(c) = 0$ but its sign does not change, so no inflection point".

The switch **f″** draws the second derivative as a dashed gray curve, so you can see its sign under every point; **Tangent and gap** hides the tangent and the shading. The **Concepts** tab holds the theory: the definition of concavity, the second-derivative tests for concavity and for extrema, and why $f''(c) = 0$ is necessary but not sufficient.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What is Concavity?`,
      content: `A function $f$ is **concave up** on an interval when its graph lies above every one of its tangent lines drawn from points in that interval. Visually, the curve cups upward like a smile, and the slope $f'$ is increasing as $x$ increases.

A function is **concave down** when the graph lies below all its tangent lines on the interval. The curve caps downward like a frown, and the slope $f'$ is decreasing as $x$ increases.

The connection to the second derivative is direct: if $f$ is twice differentiable, then $f''(x) > 0$ on an interval is equivalent to $f$ being concave up there, and $f''(x) < 0$ is equivalent to concave down. The sign of $f''$ determines concavity.

For a deeper treatment with proofs and worked examples, see the **concavity theory page**.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `The Second Derivative Test`,
      content: `The second derivative is the rate of change of the slope. Its sign tells us how the slope is itself changing, which is concavity.

**For concavity:** On any interval where $f''$ is strictly positive, $f$ is concave up; where $f''$ is strictly negative, $f$ is concave down. The boundary case $f''(x) = 0$ is where concavity can potentially change.

**For local extrema:** At a critical point $c$ where $f'(c) = 0$, the sign of $f''(c)$ classifies the critical point. Positive $f''(c)$ gives a local minimum (the curve cups up around $c$). Negative $f''(c)$ gives a local maximum (the curve caps down). When $f''(c) = 0$, the second derivative test is inconclusive and another method such as the [first derivative test](!/calculus/derivatives/graph-analysis#5) is needed.

On this widget&apos;s example $f(x) = \\frac{1}{3}x^3 - x$, the [critical points](!/calculus/derivatives/graph-analysis#4) are at $x = \\pm 1$: $f''(-1) = -2$ marks a local maximum, $f''(1) = 2$ marks a local minimum.

See the **first derivative test page** for an alternative classification method.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Inflection Points: Necessary vs Sufficient`,
      content: `An inflection point is a point on the graph where concavity changes. The standard procedure to find them has two steps, and the second step is what most students skip.

**Necessary condition** — At an inflection point $c$, either $f''(c) = 0$ or $f''(c)$ does not exist. So the candidates are exactly the zeros of $f''$ and the points where $f''$ is undefined.

**Sufficient condition** — The sign of $f''$ must actually change across $c$. If $f''$ is negative on the left and positive on the right (or vice versa), $c$ is an inflection point. If the sign stays the same on both sides, it is not.

The classic counterexample is $f(x) = x^4$. Here $f''(x) = 12x^2$, so $f''(0) = 0$ — the necessary condition holds. But $f''(x) \\geq 0$ for every $x$, so the sign never changes. There is no inflection point at $x = 0$; the curve is concave up everywhere.

This is exactly why the tool checks the sign of the second derivative on both sides of $c$, and why its gap shading changes colour only at a true inflection point.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**Step-by-step methods by hand:** [how to sketch a curve using derivatives](!/calculus/derivatives/techniques/curve-sketching) and [how to find where a function is increasing or decreasing](!/calculus/derivatives/techniques/increasing-decreasing-intervals).

**[Concavity](!/calculus/derivatives/graph-analysis#7)** — General theory of how curves bend, with worked examples across multiple function families.

[Second derivative](!/calculus/visual-tools/derivative) — Definition, computation rules, and geometric interpretation as the rate of change of slope.

**[Critical points](!/calculus/derivatives/graph-analysis#4)** — Points where $f'(x) = 0$ or is undefined; the starting set for finding maxima, minima, and inflection candidates.

[First derivative test](!/calculus/visual-tools/optimization) — Sign analysis of $f'$ for classifying critical points as maxima, minima, or neither.

**[Local extrema](!/functions/properties#9)** — Local maxima and minima, the second derivative test, and the relationship to concavity.

**[Curve sketching](!/calculus/derivatives/graph-analysis#9)** — Combining intervals of increase/decrease, concavity, [asymptotes](!/calculus/limits/infinity#3), and intercepts to draw an accurate graph of any function.

**[Optimization problems](!/calculus/derivatives/graph-analysis#10)** — Real-world applications where finding extrema and inflection points reveals optimal solutions.

[Average Rate of Change](!/calculus/visual-tools/average-rate-of-change) — concavity is exactly what makes the average rate over an interval differ from the instantaneous rate at its midpoint.

[Mean Value Theorem](!/calculus/visual-tools/mean-value-theorem) — applying the theorem to $f'$ is what proves the sign of $f''$ controls concavity.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Concave Up: the Slope Is Increasing`,
      content: `The picture below fixes $c = 1.3$ and shades the window from $0.3$ to $2.3$. There $f''(1.3) = 2(1.3) = 2.6$, comfortably positive, and the tangent at $P$ runs underneath the curve on both sides.

The second derivative is the derivative of the slope, so reading $f'' > 0$ as "the slope is increasing" is the most useful translation. Sample $f'(x) = x^2 - 1$ across the shaded window and the slopes climb steadily:

$f'(0.5) = -0.75$, $f'(1) = 0$, $f'(1.3) = 0.69$, $f'(2) = 3$

A curve whose slope keeps rising has no choice but to cup upward.`,
      before: ``,
      after: `Worth separating two words that are easy to run together: **increasing** describes $f$, **concave up** describes $f'$. They are independent. Between $x = 0$ and $x = 1$ this curve is still falling — $f' < 0$ there — and yet it is already concave up, because the slope is on its way from $-1$ toward $0$. Falling, but falling less steeply each moment.

That is also why the shaded gap never closes on either side of $P$. The tangent has one fixed slope; the curve's slope keeps growing past it, so the curve pulls away above the line in both directions.`,
      link: '',
    },

    obj12: {
      title: `Concave Down: the Slope Is Decreasing`,
      content: `The picture below fixes $c = -1.3$ and shades the window from $-2.3$ to $-0.3$. There $f''(-1.3) = -2.6 < 0$, and the tangent at $P$ now lies above the curve on both sides.

The same reading applies with the sign reversed: $f'' < 0$ means the slope is decreasing. Across the shaded window $f'(x) = x^2 - 1$ falls the whole way:

$f'(-2) = 3$, $f'(-1.3) = 0.69$, $f'(-1) = 0$, $f'(-0.5) = -0.75$

The slope starts steeply positive, passes through zero at the peak, and keeps dropping into negative territory.`,
      before: ``,
      after: `Notice which point sits inside this region: $x = -1$, the local maximum. That is the [second derivative test](!#the-second-derivative-test) in one picture — $f'(-1) = 0$ makes it a critical point, and $f''(-1) = -2 < 0$ makes it a maximum, because a critical point in concave-down territory can only be a peak.

For this cubic the split is clean and total: every $x < 0$ is concave down, every $x > 0$ is concave up, since $f''(x) = 2x$ carries the sign of $x$ itself.`,
      link: '',
    },

    obj13: {
      title: `The Inflection Point at c = 0`,
      content: `The picture below fixes $c = 0$, the single place where $f''(x) = 2x$ vanishes. Solving $2x = 0$ gives $x = 0$ and nothing else, so this cubic has exactly one inflection point.

Two things happen there at once, and both matter. The second derivative equals zero, and its sign **flips** — negative for every $x < 0$, positive for every $x > 0$. The picture shows the consequence: the tangent at $P$ crosses the curve instead of resting on one side of it, and the shading changes color as it passes $c$.`,
      before: ``,
      after: `The zero on its own proves nothing, which is the point of the "necessary vs sufficient" distinction covered [further down](!#necessary-vs-sufficient). For $f(x) = x^4$ the second derivative $12x^2$ is zero at the origin but never negative, so the concavity never changes and there is no inflection there.

One more detail this picture makes visible: the tangent at $c = 0$ is **not** horizontal. Here $f'(0) = -1$, a distinctly slanted line. An inflection point has nothing to do with a critical point — the first derivative is free to be anything. The two coincide only in the special case of a saddle, like $f(x) = x^3$ at the origin.`,
      link: '',
    },

    // obj14–obj15 left for future expansion
    // obj14: { title: ``, content: ``, before: ``, after: ``, link: '' },
    // obj15: { title: ``, content: ``, before: ``, after: ``, link: '' },

  }


  /* ---- frozen-state demonstration units (Line 1) ---- */
  const stateUnits = {
    idle: demoUnitFrame({
      svg: functionConcavityDiagrams.idle,
      caption: 'Free drag, frozen at c = -0.5',
      text: 'No scenario running - the widget at its default point. f&Prime;(-0.5) = -1, so the badge reads ' +
        'negative and the tangent already sits above the curve. Drag c across zero and the gap flips colour.',
    }),
    up: demoUnitFrame({
      svg: functionConcavityDiagrams.up,
      caption: 'Concave up, frozen at c = 1.3',
      text: 'f&Prime;(1.3) = 2.6 > 0. The tangent through P runs below the curve, and the blue gap widens ' +
        'in both directions as the curve pulls away above the line.',
    }),
    down: demoUnitFrame({
      svg: functionConcavityDiagrams.down,
      caption: 'Concave down, frozen at c = -1.3',
      text: 'f&Prime;(-1.3) = -2.6 < 0. The mirror image: the tangent lies above the curve and the red gap ' +
        'opens downward. The local maximum at x = -1 sits inside this same region.',
    }),
    infl: demoUnitFrame({
      svg: functionConcavityDiagrams.infl,
      caption: 'Inflection, frozen at c = 0',
      text: 'f&Prime;(0) = 0 and the sign flips across c. The tangent crosses the curve rather than staying ' +
        'on one side, and the gap is red to the left of c, blue to the right - the concavity change made visible.',
    }),
  }


  /* ---- panel explanations, hoisted out of the component (Line 1) ----
     Shape follows FunctionConcavity's own override contract:
     meaning.{idle|up|down|infl}.{badge|title|text|notePill|note}, raw HTML
     (the component renders these through dangerouslySetInnerHTML, so anchors
     are written as <a href="#slug"> rather than markdown), {c} and {d2} are
     substituted with live values, and var(--sc*) picks up the scenario theme.
     Anything omitted here keeps the component's built-in default. */
  const STR = (s) => `<strong style="color:var(--scDeep)">${s}</strong>`
  const CODE = (s) => `<code style="font-family:'SF Mono',ui-monospace,Menlo,Monaco,Consolas,monospace;background:#eff6ff;padding:1px 5px;border-radius:3px;color:#1e3a8a">${s}</code>`
  const MORE = (slug, label) =>
    ` <a href="#${slug}" style="color:var(--scDeep);font-weight:600">Learn more about ${label}</a>` +
    ` &middot; <a href="#the-three-scenarios" style="color:var(--scDeep);font-weight:600">the three scenarios</a>`

  const explanations = {
    meaning: {
      idle: {
        note: `f&Prime;(c) measures how the slope is changing. Positive: slope is increasing → curve bends up. ` +
          `Negative: slope decreasing → curve bends down. Zero with a sign flip: inflection.` +
          MORE('one-slider-every-case', 'dragging c freely'),
      },
      up: {
        note: `Concave up ⇔ f&prime; is ${STR('increasing')} on the interval ⇔ ${STR('f&Prime;(x) &gt; 0')}. ` +
          `A curve whose slope keeps rising must curl upward.` +
          MORE('concave-up', 'concave up'),
      },
      down: {
        note: `Concave down ⇔ f&prime; is ${STR('decreasing')} on the interval ⇔ ${STR('f&Prime;(x) &lt; 0')}. ` +
          `A curve whose slope keeps falling must curl downward.` +
          MORE('concave-down', 'concave down'),
      },
      infl: {
        note: `f&Prime;(c) = 0 by itself is not enough — the sign must ${STR('change')}. ` +
          `E.g., ${CODE('f(x) = x⁴')} has f&Prime;(0) = 0 but f&Prime;(x) ≥ 0 everywhere — no inflection at 0.` +
          MORE('inflection-point', 'the inflection point'),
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
      question: "What is an inflection point?",
      answer: "An inflection point is a point on a curve where the concavity changes — the graph switches from concave up to concave down or vice versa. Equivalently, the sign of the second derivative f-double-prime flips as x passes through the point."
    },
    obj2: {
      question: "How do you find inflection points using the second derivative?",
      answer: "First find where f-double-prime of x equals zero or is undefined. Each such x is a candidate inflection point. Then check the sign of f-double-prime on either side: if the sign actually changes, that x is an inflection point. If the sign stays the same, it is not."
    },
    obj3: {
      question: "What is the difference between concave up and concave down?",
      answer: "A curve is concave up on an interval when its graph lies above every tangent line drawn from points in that interval; equivalently, the second derivative is positive there. Concave down means the graph lies below its tangents, with a negative second derivative."
    },
    obj4: {
      question: "Does f-double-prime(c) = 0 always mean there is an inflection point?",
      answer: "No. The condition f-double-prime of c equals zero is necessary but not sufficient. The standard counterexample is f of x equals x to the fourth: f-double-prime of zero equals zero, yet f-double-prime is greater than or equal to zero for all x, so concavity never changes and there is no inflection at the origin."
    },
    obj5: {
      question: "How is concavity related to local maxima and minima?",
      answer: "At a critical point where f-prime of c equals zero, the sign of f-double-prime of c classifies the extremum. If f-double-prime of c is positive, the curve cups upward and c is a local minimum. If f-double-prime of c is negative, the curve caps downward and c is a local maximum. If f-double-prime of c equals zero, the second derivative test is inconclusive."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Inflection Points and Concavity Visualizer",
      "description": "Drag c along f(x) = (1/3)x^3 - x to see how f''(c) decides concavity. The tangent and the shaded gap show concave up, concave down and inflection points, with theory.",
      "url": "https://www.learnmathclass.com/calculus/visual-tools/inflection-points",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "A point c on the curve with its tangent and a label for the second derivative at c",
        "Colour-coded concavity gap between the curve and the tangent, splitting in two at inflection points",
        "Four functions: a cubic, x^4, sine and a bell curve, each with its exact second derivative",
        "A verdict at every position: concave up, concave down, inflection point, or a zero second derivative without one",
        "The second derivative drawn on demand",
        "A Concepts tab with the definition of concavity, the second-derivative tests, and the necessary-but-not-sufficient condition"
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
          "name": "Inflection Points",
          "item": "https://www.learnmathclass.com/calculus/visual-tools/inflection-points"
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
    'Pick a function in the **Function** menu at the top: the cubic, $x^4$, $\\sin x$ or $e^{-x^2}$. [Learn more about the functions](!#choosing-a-function)',
    'Drag **the point c**; the navy tangent rolls along the curve and the label gives $f\'\'(c)$. [Learn more about sliding c](!#sliding-c-across-the-curve)',
    'The gap between curve and tangent is blue where the curve bends up and amber where it bends down; at an inflection point it changes colour at $c$. [Learn more about the gap](!#reading-the-concavity-gap)',
    'The explanation gives the verdict; the switch **f″** draws the second derivative, and the **Concepts** tab holds the theory. [Learn more about the explanation](!#the-explanation-and-the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the concavity data). It opens on ⅓x³ − x at c = −0.5. One slider, c (range 0).
     The Function menu is a <select>, set by option value. */
  const demos = {
    'getting-started': {
      title: 'Up, down and the inflection',
      script: [
        { say: `c = −0.5: f″(c) = −1 < 0
Concave down: the amber gap,
the tangent above the curve.` },
        { wait: 3000 },
        { say: `DRAG c → 1.3
f″(1.3) = 2.6 > 0: concave up,
the gap turns blue.` },
        { slide: { range: 0 }, to: 1.3, ms: 1500 },
        { wait: 2800 },
        { say: `DRAG c → 0
f″(0) = 0 and its sign flips:
an inflection point. The tangent crosses.` },
        { slide: { range: 0 }, to: 0, ms: 1500 },
        { wait: 3000 },
      ],
    },
    'choosing-a-function': {
      title: 'x⁴ and the bell curve',
      script: [
        { say: `PICK x⁴, c = 0
f″(0) = 0 but f″ never goes negative:
no inflection point.` },
        { set: 'select', value: 'quartic' },
        { slide: { range: 0 }, to: 0, ms: 600 },
        { wait: 3200 },
        { say: `PICK e^(−x²), DRAG c → 0.7
f″ changes sign right here:
an inflection point at about 0.707.` },
        { set: 'select', value: 'bell' },
        { slide: { range: 0 }, to: 0.7, ms: 1500 },
        { wait: 3200 },
      ],
    },
    'the-explanation-and-the-concepts-tab': {
      title: 'f″ and the Concepts tab',
      script: [
        { say: `TICK f″
The second derivative, dashed gray:
negative left of 0, positive right of it.` },
        { set: { css: 'input[type="checkbox"]', nth: 0 }, value: true },
        { wait: 3000 },
        { say: `TAP Concepts
Definition, the two second-derivative tests,
necessary versus sufficient.` },
        { click: { button: 'Concepts' } },
        { wait: 3000 },
      ],
    },
  }

   return {
      props:{
      instructions,
      demos,
      relatedTools: getRelatedTools('calculus-inflection-points'),
         sectionsContent,
         stateUnits,
         explanations,
         introContent,
         faqQuestions,
         schemas,
         seoData: {
           title: "Inflection Points & Concavity Visualizer | Learn Math Class",
           description: "Drag c along f(x) = (1/3)x^3 - x to see how f''(c) decides concavity. The tangent and the shaded gap show concave up, concave down and inflection points, with theory.",
           keywords: keyWords.join(", "),
           url: "/calculus/visual-tools/inflection-points",
           name: "Inflection Points and Concavity Visualizer",
           hubDescription: "Drag point c along the cubic f(x) = (1/3)x^3 - x to see how the sign of f''(c) decides whether the curve is concave up, concave down, or inflecting. Slide c along four functions and watch the shaded gap between curve and tangent change colour, with a verdict at every point.",
           category: "Calculus",
           subCategory: "Derivatives",
           svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="66" x2="76" y2="66" stroke="#B5D4F4" stroke-width="0.9"/><line x1="42" y1="37" x2="42" y2="66" stroke="#B5D4F4" stroke-width="0.9" stroke-dasharray="2.5,2"/><path d="M 14 58 Q 30 58 42 37 Q 54 16 70 16" fill="none" stroke="#85B7EB" stroke-width="1.8"/><path d="M 22 47 Q 26 41 30 47" fill="none" stroke="#ED93B1" stroke-width="1.4"/><path d="M 52 27 Q 56 33 60 27" fill="none" stroke="#C0DD97" stroke-width="1.4"/><circle cx="42" cy="37" r="3.4" fill="#FAC775" stroke="#854F0B" stroke-width="1.3"/><text x="42" y="75" font-family="Georgia,serif" font-size="7.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">f&#8243; = 0</text></svg>`
         }
       }
    }
   }

export default function InflectionPointsVisualizer({ instructions, demos,relatedTools, seoData, sectionsContent, stateUnits, explanations, introContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={concavityConcept} height={560} />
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
    stateRow('obj2', 'one-slider-every-case', 'idle'),
    withDemo(plain('obj3', 'choosing-a-function')),
    stateRow('obj11', 'concave-up', 'up'),
    stateRow('obj12', 'concave-down', 'down'),
    stateRow('obj13', 'inflection-point', 'infl'),
    plain('obj4', 'sliding-c-across-the-curve'),
    plain('obj5', 'reading-the-concavity-gap'),
    withDemo(plain('obj6', 'the-explanation-and-the-concepts-tab')),
    plain('obj7', 'what-is-concavity'),
    plain('obj8', 'the-second-derivative-test'),
    plain('obj9', 'necessary-vs-sufficient'),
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'-30px'}}>Inflection Points</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
   <br/>
   <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
     <ConceptShell concept={concavityConcept} height={660} />
     <ToolLinks url="/calculus/visual-tools/inflection-points" />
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