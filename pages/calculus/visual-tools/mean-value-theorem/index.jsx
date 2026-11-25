// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionMVT from '../../../../app/components/functions/mvt/FunctionMVT'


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
//         url: "/calculus/visual-tools/mean-value-theorem",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Mean Value Theorem</h1>
//    <br/>
//    <FunctionMVT explanations={explanations}/>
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
import mvtConcept from '@/app/components/graph-studio/shells/concepts/mvt.js'
import functionMVTDiagrams from '../../../../app/components/functions/mvt/functionMVTDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'mean value theorem',
    'MVT',
    'mean value theorem calculator',
    'mean value theorem visualizer',
    'Rolles theorem',
    'secant slope',
    'average rate of change',
    'instantaneous rate of change',
    'tangent parallel to secant',
    'f prime equals secant slope',
    'MVT applications',
    'mean value theorem examples',
    'interactive MVT tool',
    'derivative theorem',
    'calculus theorems'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Mean Value Theorem (MVT)](!/calculus/derivatives/rules#8) — if $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists at least one $c \\in (a, b)$ where $f'(c) = (f(b) - f(a)) / (b - a)$.

[Secant line](!/calculus/derivatives#1) — the straight line through the two interval endpoints $(a, f(a))$ and $(b, f(b))$. Its slope is the [average rate of change](!/calculus/derivatives#1) of $f$ on $[a, b]$.

[Tangent line at c](!/calculus/visual-tools/tangent-line) — the straight line touching the curve at $(c, f(c))$ with slope $f'(c)$. The MVT guarantees at least one such tangent is parallel to the secant.

[Average rate of change](!/calculus/definitions#average_rate_of_change) — $(f(b) - f(a)) / (b - a)$, the change in output divided by the change in input on the interval.

[Instantaneous rate of change](!/calculus/definitions#instantaneous_rate_of_change) — $f'(c)$, the rate of change at a single point.

**Rolle&apos;s theorem** — the special case of the MVT when $f(a) = f(b)$. The secant is horizontal, so the MVT promises an interior $c$ with $f'(c) = 0$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool has three parts. Across the top runs a bar with the **Function** menu and the buttons for zooming, the starting view, saving a picture and full screen. On the left is the graph. On the right is the explanation, with the controls under it.

The graph shows the function in blue, dashed gray lines at the ends $a$ and $b$, and the **secant** in navy through $(a, f(a))$ and $(b, f(b))$. Every point $c$ between them where the curve's slope equals the secant's is marked with an amber dot, and the dashed amber tangent there runs parallel to the secant.

The tool opens with $f(x) = x^3$ on $[-1, 2]$: the secant slope is $3$, and one point $c$ has $f'(c) = 3$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `The Function Families`,
      content: `The **Function** menu lists six smooth functions — continuous and differentiable everywhere, so the theorem always applies:

• **Identity** — a line: every $c$ works.
• **Quadratic** — $c$ is always the midpoint $\\frac{a + b}{2}$.
• **Cubic** — on $[-2, 2]$ there are two points, $c = \\pm\\frac{2}{\\sqrt{3}} \\approx \\pm 1.155$.
• **Sine** and **Cosine** — over a wide interval several points appear; cosine on $[-3, 3]$ shows Rolle's theorem.
• **Exponential** — always exactly one point, $c = \\ln\\frac{e^b - e^a}{b - a}$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `The a and b Sliders`,
      content: `The sliders **left end** $a$ and **right end** $b$ set the interval, each from $-5$ to $5$. As you move them, the secant turns, its slope changes, and the points $c$ appear, move and disappear: the tool finds every one between $a$ and $b$ at each move.

Set $a$ and $b$ to the same value and there is no secant; the explanation asks you to pull them apart. Press ▶ beside a slider to let it run by itself.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Reading the Secant Slope`,
      content: `The amber label at the bottom of the graph gives the **secant slope**, $\\dfrac{f(b) - f(a)}{b - a}$, the average rate of change over $[a, b]$.

The explanation writes the same fraction with the actual numbers, and then says how many points $c$ in the interval have $f'(c)$ equal to it: one, several (the theorem promises at least one), or every point when the function is a straight line.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The Points c`,
      content: `Each point $c$ is an amber dot on the curve labelled **c**, with a dashed amber tangent through it parallel to the navy secant. Parallel lines have equal slopes, so the picture is the theorem: $f'(c) = \\dfrac{f(b) - f(a)}{b - a}$.

The points are found without solving an equation: the interval is cut into 400 pieces and each piece where $f'(x)$ minus the secant slope changes sign holds one. When $f(a) = f(b)$, the secant is level and the explanation names **Rolle's theorem**: the tangent at each $c$ is horizontal.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Switch and Zoom`,
      content: `The switch **Secant and tangents** under the sliders hides or shows the secant, the points $c$ and their tangents, leaving the curve and the end lines.

The buttons at the top right zoom in and out, return to the starting view, save the graph as a picture and open the tool full screen.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj17: {
      title: `The Concepts Tab`,
      content: `Above the explanation, the **Concepts** tab holds a page that does not change with the controls:

• the statement of the Mean Value Theorem and its hypotheses;
• the speedometer picture of what it says;
• why differentiability matters;
• Rolle's theorem, and what the theorem is used for.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What Is the MVT`,
      content: `The **Mean Value Theorem** is one of the central results of [differential](!/calculus/derivatives/differentials#2) calculus. It connects the global behavior of a function (its average rate of change over an interval) with its local behavior (its instantaneous rate of change at a single point).

**Statement.** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists at least one point $c$ in $(a, b)$ such that

$$f'(c) = \\frac{f(b) - f(a)}{b - a}.$$

The right side is the slope of the secant line from $(a, f(a))$ to $(b, f(b))$. The left side is the slope of the curve at $c$. The theorem says these two slopes match at some interior point — equivalently, the tangent at $c$ is parallel to the secant.

For the full proof and an extended theoretical treatment, see the **mean value theorem** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `The Speedometer Intuition`,
      content: `The simplest way to internalize the MVT is the driving metaphor.

You drive $100$ kilometers in exactly one hour. Your **average speed** is $100$ km/h. The MVT says that at some instant during the trip, your speedometer read **exactly** $100$ km/h. You cannot average $100$ km/h without hitting $100$ km/h at some moment.

Mapping back: position is $f$, time is $x$, the interval is $[a, b] = [\\text{start}, \\text{end}]$, average speed is the secant slope, and instantaneous speed is $f'(c)$. The MVT guarantees there is a $c$ in the trip where instantaneous speed equals average speed.

This is the reason the theorem deserves the word "value" — at some interior point the rate of change **takes on the value** of the average rate of change. The intuition extends to any quantity that changes over a smooth interval.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Rolle's Theorem`,
      content: `**Rolle&apos;s theorem** is the special case of the MVT when the function&apos;s values at the endpoints are equal.

**Statement.** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then there exists $c \\in (a, b)$ with $f'(c) = 0$.

The secant slope is zero whenever $f(a) = f(b)$, so the MVT immediately gives $f'(c) = 0$ — a horizontal tangent somewhere inside. To see this in the tool, pick the Quadratic family and set $a = -1$, $b = 1$. Both endpoints give $f = 1$, the secant is horizontal, and the tangent at $c = 0$ is horizontal too.

Rolle&apos;s theorem is the geometric kernel of the MVT, and historically came first. It is also the workhorse behind most existence proofs in calculus: if a function has the same value at two points, its derivative must vanish somewhere between them.

For deeper coverage, see the **Rolle&apos;s theorem** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `[Derivatives](!/calculus/visual-tools/derivative) — the slope of the tangent at $c$. The MVT relates this local quantity to a global quantity (the [secant slope](!/calculus/visual-tools/average-rate-of-change)). See the **derivative visualizer**.

**[Rolle&apos;s theorem](!/calculus/derivatives/rules#9)** — the special case of the MVT when the endpoint values agree.

**Cauchy mean value theorem** — a generalization to two functions simultaneously. Used to prove L&apos;Hôpital&apos;s rule.

**[L&apos;Hôpital&apos;s rule](!/calculus/derivatives/rules#10)** — for indeterminate [limits](!/calculus/visual-tools/limit) of the form $0/0$ or $\\infty/\\infty$. A direct application of the Cauchy MVT.

**[Increasing and decreasing functions](!/calculus/derivatives/graph-analysis#3)** — the MVT proves that $f' > 0$ on an interval implies $f$ is strictly increasing there. One of the most useful consequences.

**Constant function theorem** — if $f' = 0$ everywhere on an interval, then $f$ is constant. Comes directly from the MVT.

**[Antiderivatives](!/calculus/integrals/indefinite#1)** — two [antiderivatives](!/calculus/integrals/indefinite#1) of the same function differ by a constant. Proved by the constant function theorem above.

**[Visual tools for calculus](!/calculus/visual-tools)** — [limits](!/calculus/limits#1), [continuity](!/calculus/visual-tools/continuity), derivatives, FTC, [Riemann sums](!/calculus/visual-tools/riemann-sum).

**[Optimization](!/calculus/visual-tools/optimization)** — the proof runs through Rolle's theorem, which locates an interior [critical point](!/calculus/visual-tools/optimization) exactly as optimization does.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Identity: Every Point Is a c`,
      content: `$f(x) = x$ on $[-2, 2]$. The endpoints are $(-2, -2)$ and $(2, 2)$, so the secant slope is

$m = \\frac{2 - (-2)}{2 - (-2)} = 1$

and $f'(x) = 1$ everywhere. The theorem asks for a point where $f'(c) = m$, and here **every** point in the interval qualifies.`,
      before: ``,
      after: `The MVT promises at least one $c$, never exactly one, and this family is the reason that wording matters. The tool's solver reports several hundred solutions on this interval — one per sample step — because there is genuinely no place where the condition fails.

Geometrically the secant, the curve and every tangent are the same line, which is why the picture looks so bare. A straight function has nothing to deviate from its own average rate, so the "somewhere the instantaneous rate equals the average rate" guarantee is satisfied trivially and everywhere at once.`,
      link: '',
    },
    obj12: {
      title: `Quadratic: Rolle's Theorem in Disguise`,
      content: `$f(x) = x^2$ on $[-2, 2]$. Because the parabola is symmetric about the origin, the two endpoint heights are equal — $f(-2) = f(2) = 4$ — so the secant is horizontal:

$m = \\frac{4 - 4}{2 - (-2)} = 0$

Solving $f'(c) = 2c = 0$ gives the single solution $c = 0$.`,
      before: ``,
      after: `Equal endpoint values is exactly the hypothesis of [Rolle's theorem](!#rolles-theorem), which is the special case of the MVT where $f(a) = f(b)$ and the conclusion becomes $f'(c) = 0$. This family is the MVT and Rolle's theorem being the same statement.

The location of $c$ is not a coincidence either. For any interval $[a, b]$ on a parabola, the mean value point is the midpoint $\\frac{a+b}{2}$ — a property of quadratics specifically, not something the theorem promises in general. Drag the endpoints and watch $c$ track the middle.`,
      link: '',
    },
    obj13: {
      title: `Cubic: Two Solutions at Once`,
      content: `$f(x) = x^3$ on $[-2, 2]$ runs from $-8$ to $8$, so

$m = \\frac{8 - (-8)}{4} = 4$

Solving $f'(c) = 3c^2 = 4$ gives $c = \\pm\\frac{2}{\\sqrt{3}} \\approx \\pm 1.1547$ — two solutions, both inside the interval, and the tool draws a tangent at each.`,
      before: ``,
      after: `Two parallel tangents, one on either side of the origin, both matching the secant's slope of 4. This is the clearest demonstration that the theorem's "at least one" is not merely cautious phrasing.

Between the two solutions the curve is shallower than the secant — at the origin the tangent is flat — and outside them it is steeper. The mean rate of 4 gets attained on the way down to that flat spot and again on the way back up.`,
      link: '',
    },
    obj14: {
      title: `Sine: a Full Period With a Flat Secant`,
      content: `$f(x) = \\sin(x)$ on $[0, 2\\pi]$ starts and ends at zero, so the secant is horizontal again:

$m = \\frac{0 - 0}{2\\pi} = 0$

Solving $\\cos(c) = 0$ on $(0, 2\\pi)$ gives $c = \\frac{\\pi}{2} \\approx 1.5708$ and $c = \\frac{3\\pi}{2} \\approx 4.7124$ — the peak and the trough.`,
      before: ``,
      after: `Another Rolle's-theorem configuration, and the two solutions are precisely the turning points of the wave. That is what a horizontal tangent means for a sine: nothing else on a full period has zero slope.

The lesson worth carrying is about the net-versus-total distinction. The function travels up to 1, down to $-1$ and back, yet its average rate of change over the interval is exactly zero, because average rate only ever compares the endpoints. All that motion cancels in the numerator.`,
      link: '',
    },
    obj15: {
      title: `Cosine: a Secant That Is Not Flat`,
      content: `$f(x) = \\cos(x)$ on $[0, \\pi]$ falls from $1$ to $-1$, so this time the secant genuinely slopes:

$m = \\frac{-1 - 1}{\\pi} = -\\frac{2}{\\pi} \\approx -0.6366$

Solving $-\\sin(c) = -\\frac{2}{\\pi}$ gives two solutions, $c \\approx 0.6901$ and $c \\approx 2.4515$, placed symmetrically about $\\frac{\\pi}{2}$.`,
      before: ``,
      after: `This is the first family where the tangents are visibly tilted rather than horizontal, which makes the actual claim of the theorem easier to see: three parallel lines, one secant and two tangents, all at slope $-0.64$.

The symmetry of the two solutions about the midpoint reflects the symmetry of $\\sin$ about $\\frac{\\pi}{2}$ on this interval. The cosine descends fastest at the middle and more gently at both ends, so the average steepness is achieved once on the way in and once on the way out.`,
      link: '',
    },
    obj16: {
      title: `Exponential: Where the Average Rate Is Attained`,
      content: `$f(x) = e^x$ on $[0, 1]$ climbs from $1$ to $e$, so

$m = \\frac{e - 1}{1} \\approx 1.7183$

Since $f' = f$, solving $e^c = e - 1$ gives $c = \\ln(e - 1) \\approx 0.5413$ — a single solution, slightly right of the midpoint.`,
      before: ``,
      after: `That offset is the interesting part. For the parabola the mean value point sat exactly at the midpoint; here it does not, and it never will. Because $e^x$ is convex, the function spends more of the interval below its average slope and less above it, which pushes the crossing point past the middle.

The value $\\ln(e - 1)$ also has a neat reading: it is the point where the height of the curve equals the average rate of change across the whole interval — a coincidence available only to a function that is its own derivative.`,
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
     core's generateSVG - see app/components/functions/frozenSvg.js. Each state
     uses that family's own defaultInterval and the c values the tool's solver
     returns for it. */
  const unit = (key, caption, text) => demoUnitFrame({ svg: functionMVTDiagrams[key], caption, text })

  const stateUnits = {
    identity: unit('identity', 'Identity on [-2, 2], frozen',
      'Secant, curve and tangents all coincide, because f&prime; is 1 everywhere and the secant slope is ' +
      'also 1. The solver returns hundreds of valid c values here; the frozen picture keeps four of them, ' +
      'which looks identical since every tangent is the same line.'),
    quadratic: unit('quadratic', 'Quadratic on [-2, 2], frozen',
      'Equal endpoint heights make the secant horizontal, so the single tangent at c = 0 is horizontal too. ' +
      'This is the Rolle configuration.'),
    cubic: unit('cubic', 'Cubic on [-2, 2], frozen',
      'Three parallel lines at slope 4: the secant, plus tangents at c = -1.1547 and c = +1.1547. ' +
      'Two solutions, both drawn.'),
    sine: unit('sine', 'Sine on [0, 2&pi;], frozen',
      'A full period returns to its starting height, so the secant is flat and the two tangents sit at the ' +
      'crest and the trough - c = &pi;/2 and c = 3&pi;/2.'),
    cosine: unit('cosine', 'Cosine on [0, &pi;], frozen',
      'The first family with a genuinely tilted secant, at slope -0.6366. The two tangents are parallel to ' +
      'it, placed symmetrically about the midpoint.'),
    exponential: unit('exponential', 'Exponential on [0, 1], frozen',
      'One tangent, at c = 0.5413, matching the secant slope e - 1 = 1.7183. Note it sits right of the ' +
      'interval midpoint rather than on it.'),
  }


  /* ---- per-family panel notes, passed into the component (Line 1) ----
     FunctionMVT had no explanations prop; one was added additively and defaults
     to null, so the panel is unchanged when nothing is passed. Content is
     markdown - InfoPanel renders it through processContent, so anchors use the
     normal [text](!#slug) form. */
  const note = (body, slug, label) =>
    `### Where this leads\n\n${body} See [${label}](!#${slug}) or compare [all six families](!#the-function-families).`

  const explanations = {
    identity: note('A constant derivative means every point of the interval satisfies the theorem at once.', 'every-point-is-a-c', 'the identity family'),
    quadratic: note('Equal endpoint values make this the Rolle case, with c at the midpoint.', 'rolles-theorem-in-disguise', 'the quadratic family'),
    cubic: note('Two values of c satisfy the condition here, which is why the theorem says at least one.', 'two-solutions-at-once', 'the cubic family'),
    sine: note('A full period has a flat secant, and the two solutions are the crest and the trough.', 'a-full-period', 'the sine family'),
    cosine: note('A tilted secant with two parallel tangents - the theorem in its least degenerate form.', 'a-secant-that-is-not-flat', 'the cosine family'),
    exponential: note('One solution, and it sits right of the midpoint because the exponential is convex.', 'where-the-average-rate-is-attained', 'the exponential family'),
  }


  const faqQuestions = {
    obj1: {
      question: "What is the Mean Value Theorem?",
      answer: "The Mean Value Theorem says that if a function f is continuous on a closed interval from a to b and differentiable on the open interval inside, then there is at least one point c strictly between a and b where the derivative f prime of c equals the average rate of change of f on the interval. Geometrically, the tangent to the curve at c is parallel to the secant line connecting the two endpoints."
    },
    obj2: {
      question: "What are the hypotheses required for the MVT to apply?",
      answer: "Two conditions: f must be continuous on the closed interval from a to b, and f must be differentiable on the open interior of that interval. Continuity at the endpoints is required, but differentiability is only required strictly between them. Functions with sharp corners or vertical tangents can fail differentiability and dodge the conclusion of the theorem."
    },
    obj3: {
      question: "How is the MVT related to Rolle's theorem?",
      answer: "Rolle's theorem is the special case of the MVT where the function has the same value at both endpoints. The secant slope is then zero, so the MVT guarantees a point c in the interior with derivative zero, meaning a horizontal tangent. Rolle's theorem is historically the first form, and the general MVT is proved from it."
    },
    obj4: {
      question: "Can there be more than one c that satisfies the MVT?",
      answer: "Yes. The theorem only guarantees at least one such c, but a function can have several. For a quadratic on any symmetric interval there is exactly one c at the midpoint. For a cubic on a symmetric interval around its inflection point there are two. For trigonometric functions on a wide enough interval there can be several. The tool finds every c numerically and draws each tangent."
    },
    obj5: {
      question: "Why is the MVT important?",
      answer: "The MVT links the average rate of change of a function over an interval to its instantaneous rate of change at some interior point. It is the engine behind many key results in calculus, including the proof that a function with positive derivative is strictly increasing, the proof that two antiderivatives differ only by a constant, and the proof of L'Hopital's rule for indeterminate limits."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Mean Value Theorem Visualizer",
      "description": "Interactive tool that finds every interior point c where the tangent on f is parallel to the secant from a to b, demonstrating the Mean Value Theorem on six function families.",
      "url": "https://www.learnmathclass.com/calculus/visual-tools/mean-value-theorem",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Plot a smooth function with a secant from a to b and a tangent at every interior c that satisfies the theorem",
        "Set the interval ends a and b with independent sliders",
        "Every interior solution of f prime of c equals the secant slope found and marked",
        "Six functions covering polynomial and transcendental smooth functions",
        "The secant slope worked out with the actual numbers, and the count of points c",
        "Rolle's theorem named when f(a) equals f(b)"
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
      "keywords": "mean value theorem, MVT, mean value theorem calculator, mean value theorem visualizer, Rolles theorem, secant slope, average rate of change, instantaneous rate of change, tangent parallel to secant, f prime equals secant slope, MVT applications, mean value theorem examples, interactive MVT tool, derivative theorem, calculus theorems"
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
          "name": "Mean Value Theorem Visualizer",
          "item": "https://www.learnmathclass.com/calculus/visual-tools/mean-value-theorem"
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
    'Pick a function in the **Function** menu at the top; all six are smooth, so the theorem applies. [Learn more about the functions](!#the-function-families)',
    'Move the **left end** $a$ and **right end** $b$; the navy secant joins $(a, f(a))$ and $(b, f(b))$. [Learn more about the sliders](!#the-a-and-b-sliders)',
    'The label gives the secant slope; the explanation works it out and counts the points $c$. [Learn more about the secant slope](!#reading-the-secant-slope)',
    'Every $c$ with $f\'(c)$ equal to the secant slope is an amber dot with a tangent parallel to the secant. [Learn more about the points c](!#the-points-c)',
    'The switch hides the secant and tangents; the **Concepts** tab explains the theorem in general. [Learn more about the Concepts tab](!#the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the MVT data). It opens on the Cubic, a = −1, b = 2. Range inputs: 0 = a, 1 = b.
     The Function menu is a <select>, set by option value. */
  const demos = {
    'the-function-families': {
      title: 'Functions and their c values',
      script: [
        { say: `x³ on [−1, 2]
Secant slope 3; one point c has f′(c) = 3.` },
        { wait: 2800 },
        { say: `PICK Quadratic
For a parabola, c is always
the midpoint of [a, b].` },
        { set: 'select', value: 'quadratic' },
        { wait: 2800 },
        { say: `PICK Identity
A line: every c works.` },
        { set: 'select', value: 'identity' },
        { wait: 2400 },
      ],
    },
    'the-a-and-b-sliders': {
      title: 'Interval a and b',
      script: [
        { say: `DRAG a → −2
x³ on [−2, 2]: secant slope 4,
and now two points c, at ±1.155.` },
        { slide: { range: 0 }, to: -2, ms: 1500 },
        { wait: 3000 },
      ],
    },
    'the-switch-and-zoom': {
      title: "Rolle's theorem",
      script: [
        { say: `PICK Cosine, a → −3, b → 3
f(a) = f(b): the secant is level.
Rolle's theorem: a level tangent at c = 0.` },
        { set: 'select', value: 'cosine' },
        { slide: { range: 0 }, to: -3, ms: 1200 },
        { slide: { range: 1 }, to: 3, ms: 1200 },
        { wait: 3200 },
        { say: `UNTICK Secant and tangents
Only the curve and the ends are left.` },
        { set: 'input[type="checkbox"]', value: false },
        { wait: 2200 },
      ],
    },
    'the-concepts-tab': {
      title: 'The Concepts tab',
      script: [
        { say: `TAP Concepts
The theorem, the speedometer,
and Rolle's theorem.` },
        { click: { button: 'Concepts' } },
        { wait: 3000 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('calculus-mean-value-theorem'),
      sectionsContent,
      stateUnits,
      explanations,
      introContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Mean Value Theorem Visualizer | Learn Math Class",
        description: "Visualize the Mean Value Theorem. Set any interval [a, b] and watch the tool find every interior point c where the tangent is parallel to the secant.",
        keywords: keyWords.join(", "),
        url: "/calculus/visual-tools/mean-value-theorem",
        name: "Mean Value Theorem Visualizer",
        hubDescription: "Draw a secant between any two points on a smooth curve and the tool finds every interior c where the tangent has matching slope — the parallel-tangent guarantee at the heart of the Mean Value Theorem. Six function families illustrate the single-c, multi-c, and exact-midpoint cases.",
        category: "Derivatives",
        subCategory: "",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="62" x2="76" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="8" x2="12" y2="64" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 16 56 Q 43 14 70 14" fill="none" stroke="#85B7EB" stroke-width="1.8"/><line x1="20" y1="50" x2="64" y2="14.52" stroke="#FAC775" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="30" y1="34.96" x2="56" y2="14.01" stroke="#97C459" stroke-width="1.8"/><circle cx="20" cy="50" r="2.6" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="64" cy="14.52" r="2.6" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><circle cx="42" cy="25.29" r="3.2" fill="#97C459" stroke="#27500A" stroke-width="1.2"/><text x="42" y="72" font-family="Georgia,serif" font-size="8" fill="#C0DD97" text-anchor="middle" font-style="italic">c</text><text x="68" y="42" font-family="Georgia,serif" font-size="10" fill="#C0DD97" text-anchor="middle">&#8741;</text></svg>`
      },

    }
  }
}

export default function MeanValueTheoremVisualizer({ instructions, demos,relatedTools, seoData, sectionsContent, stateUnits, explanations, introContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={mvtConcept} height={560} />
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
    withDemo(plain('obj2', 'the-function-families')),
    stateRow('obj11', 'every-point-is-a-c', 'identity'),
    stateRow('obj12', 'rolles-theorem-in-disguise', 'quadratic'),
    stateRow('obj13', 'two-solutions-at-once', 'cubic'),
    stateRow('obj14', 'a-full-period', 'sine'),
    stateRow('obj15', 'a-secant-that-is-not-flat', 'cosine'),
    stateRow('obj16', 'where-the-average-rate-is-attained', 'exponential'),
    withDemo(plain('obj3', 'the-a-and-b-sliders')),
    plain('obj4', 'reading-the-secant-slope'),
    plain('obj5', 'the-points-c'),
    withDemo(plain('obj6', 'the-switch-and-zoom')),
    withDemo(plain('obj17', 'the-concepts-tab')),
    plain('obj7', 'what-is-the-mvt'),
    plain('obj8', 'the-speedometer-intuition'),
    plain('obj9', 'rolles-theorem'),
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Mean Value Theorem Visualizer</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={mvtConcept} height={660} />
        <ToolLinks url="/calculus/visual-tools/mean-value-theorem" />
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