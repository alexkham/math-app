// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import FunctionPiecewise from '../../../../app/components/functions/piecewise/FunctionPiecewise'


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
//         url: "/functions/visual-tools/piecewise",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Piecewise Functions Builder</h1>
//    <br/>
//    <FunctionPiecewise/>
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
import Link from 'next/link'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// Canonical per-preset explanations live in getStaticProps below (SSR/SEO-visible);
// the component renders them as the info panel's "Preset" tab.
// the main tool of the page, and of its demos, is Graph Studio's Concept tool
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import piecewiseConcept from '@/app/components/graph-studio/shells/concepts/piecewise.js'
import piecewiseDiagrams from '../../../../app/components/functions/piecewise/functionPiecewiseDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Build a piecewise function from two formulas and a break point. Move the break, lift one piece, choose open or closed endpoints, and watch the tool decide what happens at the seam: a continuous join, a jump, or a removable hole, with the value at the break shown.",
}


export async function getStaticProps(){

  const keyWords = [
    'piecewise function',
    'piecewise function builder',
    'piecewise function visualizer',
    'piecewise function grapher',
    'piecewise function calculator',
    'absolute value piecewise',
    'step function piecewise',
    'piecewise continuity',
    'jump discontinuity',
    'removable discontinuity',
    'piecewise domain',
    'open closed endpoints',
    'well-defined function',
    'interactive piecewise tool',
    'piecewise function examples'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Piecewise function](!/functions/definitions#piecewise_function) — a single function defined by several formulas, each applied on its own interval of the [domain](!/functions/domain#1).

**Piece** — one formula together with the interval on which it acts. Each piece is an ordinary formula (linear, quadratic, $|x|$, $\\sqrt{x}$, $1/x$, $\\sin x$, $\\cos x$, $e^x$, and so on) restricted to $[a, b]$.

**Endpoint kind** — each interval boundary is either **closed** (the endpoint belongs to that piece, drawn as a filled dot) or **open** (the endpoint does not belong to that piece, drawn as an empty circle).

**Well-defined** — every $x$ in the domain is covered by exactly one piece. No overlaps (two pieces claiming the same $x$) and no gaps (some $x$ with no piece).

**Boundary** — a value of $x$ where one piece ends and another begins. The behavior at a boundary is classified as continuous, removable, or jump.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool glues two formulas together at a **break point** $x = k$: the left piece $L(x)$ for $x < k$ and the right piece $R(x) + c$ beyond it. Across the top runs a bar with the **Pieces** menu and the buttons for zooming, the starting view, saving a picture and full screen; the graph is on the left, the explanation and the controls on the right.

It opens with the absolute value: $-x$ on the left, $x$ on the right, glued at $k = 0$. The two ends meet, so the explanation says **continuous** — a curve without a break, though with a corner.

At the break, a dashed vertical line marks $x = k$, a **filled dot** marks the value $f(k)$ and a **hollow dot** marks where the other piece stops just short of it.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Choosing the Pieces`,
      content: `The **Pieces** menu loads six pairs of formulas:

• **Absolute value** — $-x$ and $x$: they meet, with a corner.
• **Step** — $0$ and $1$: the Heaviside step, a jump of $1$.
• **Sign** — $-1$ and $1$, with $\\operatorname{sgn}(0) = 0$ set on the second tab.
• **Removable hole** — the same line on both sides, for punching a hole on the second tab.
• **Jump** — $x + 1$ and $x - 1$: a jump of $2$ at every break.
• **Parabola and line** — $x^2$ and $2x - 1$: they meet only at $x = 1$, and there they have the same slope, so the join is smooth.

A new pair keeps the slider values.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Moving the Break and Lifting a Piece`,
      content: `On the first tab, **Glue the pieces**, two sliders set up the seam:

• **break point** $k$ — where the left piece hands over to the right one. Move it along the axis and the explanation updates the one-sided values $\\lim_{x \\to k^-} f(x) = L(k)$ and $f(k) = R(k) + c$.
• **lift of the right piece** $c$ — moves the right piece up or down. When there is a jump, the explanation says exactly how much $c$ must change to close it.

For the parabola and line, sliding $k$ to $1$ makes the pieces meet; for the jump, lifting the right piece by $c = 2$ does.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Open vs Closed Endpoints`,
      content: `At a break exactly one piece should **own** the point $x = k$, so that $f(k)$ has one value:

• On the first tab the right piece owns it: its end is a **filled** dot, while the left piece stops just short with a **hollow** dot. That is the definition $L(x)$ for $x < k$, $R(x) + c$ for $x \\geq k$.
• On the second tab neither piece owns it — both ends are hollow — and the value $f(k) = v$ is set on its own, shown as a navy filled dot.

When the two ends meet, the hollow and filled dots sit on top of each other and the curve has no break.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The Verdict`,
      content: `Under **For the current setup** the explanation gives the values at the break and a verdict:

• **Continuous** — both one-sided limits and the value agree.
• **Jump** — the one-sided limits differ, so $\\lim_{x \\to k} f(x)$ does not exist; the size of the jump is given.
• **Removable** (second tab) — the limits agree but $f(k) = v$ is different: a hole with a stray dot.

These are the three outcomes at a seam described in [continuity at a boundary](!#continuity-at-a-boundary).`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Value at the Break`,
      content: `The second tab, **Value at the break**, separates the value at $x = k$ from both pieces. Its slider **value at the break** $v$ places $f(k)$ anywhere on the dashed line.

With the removable-hole pair, the two pieces meet, so any $v$ off the line punches a hole and leaves a stray dot: a **removable** discontinuity, fixed by setting $v$ back to the limit. With the sign pair, the pieces never meet at $0$, so no value of $v$ helps — that is a **jump**, and $v = 0$ simply gives $\\operatorname{sgn}(0) = 0$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj17: {
      title: `Zoom, Pictures and the Concepts Tab`,
      content: `The buttons at the top right zoom in and out, return to the starting view, save the graph as a picture and open the tool full screen. ▶ beside a slider runs it by itself, **Speed** sets how fast, and **Reset** puts back the sliders of the current tab. The switch **Break point and ends** hides or shows the dashed line and the dots.

Above the explanation, the **Concepts** tab holds a page that does not change with the controls: what makes a piecewise function a function, continuity at a break, and why continuous is not the same as smooth.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What Is a Piecewise Function`,
      content: `A piecewise function is one function written as several formulas, each applied on a different part of the domain. It&apos;s a single object — $f(x)$ — that just happens to be described by a different rule depending on where $x$ lies.

The standard notation collects the cases in a brace:

$$f(x) = \\begin{cases} f_1(x) & \\text{if } x \\in I_1 \\\\ f_2(x) & \\text{if } x \\in I_2 \\\\ \\vdots \\end{cases}$$

For this to define a function, the intervals $I_1, I_2, \\dots$ must **partition** the intended domain — every $x$ in the domain belongs to exactly one $I_k$. That&apos;s the well-definedness condition the tool checks.

For a deeper treatment of piecewise function theory, see the **piecewise functions** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `Continuity at a Boundary`,
      content: `Even when the pieces tile the domain correctly, the function may not be continuous at the seams. At an interior boundary $x = k$ between piece A (ending at $k$) and piece B (starting at $k$):

• $f(k^{-}) = f(k^{+}) = f(k)$ — **continuous**. The left limit, right limit, and value all match. The graph passes through the seam without a break.

• $f(k^{-}) = f(k^{+}) \\ne f(k)$ — **removable discontinuity**. The two-sided limit exists; only the assigned value at $k$ is off. Redefining $f(k)$ to the common limit removes the discontinuity.

• $f(k^{-}) \\ne f(k^{+})$ — **jump discontinuity**. The two one-sided limits are different. No single value at $k$ can repair it.

For the full theory of limits and continuity, see the **continuity** page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Common Piecewise Patterns`,
      content: `Several standard functions are defined piecewise even when their name suggests a single formula. The pairs in this tool's menu, and a few more, walk through the canonical examples:

• [Absolute value](!#the-absolute-value-preset) $|x|$ — two linear pieces meeting at the origin, $-x$ on the left and $x$ on the right. Continuous everywhere, not differentiable at $0$.

• [Heaviside step](!#the-heaviside-step) — constant $0$ (or $-1$) on the left of $0$ and constant $1$ on the right. The simplest [jump discontinuity](!#the-jump-discontinuity), used as a building block in signal analysis.

• [Sign function](!#the-sign-function) — $-1$, $0$, $+1$ on three pieces, with the middle piece being a single-point closed interval at the origin.

• [Sawtooth](!#the-sawtooth) — linear pieces that reset at fixed intervals, producing a series of jumps.

• [Removable hole](!#the-removable-hole) — two pieces that agree on the limit at the seam but assign different values, isolating the removable case.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**Step-by-step method by hand:** [how to evaluate and graph a piecewise function](!/functions/methods/piecewise-functions).

**[Functions](!/functions/basics)** — the general theory of functions, [domain](!/functions/visual-tools/domain), [range](!/functions/visual-tools/range), and notation. The foundation behind piecewise definitions.

**[Continuity](!/calculus/limits/continuity)** — the formal definition of continuous functions and the classification of discontinuities (jump, removable, essential).

**[Limits](!/calculus/limits)** — one-sided and two-sided limits, the machinery used to classify boundary behavior on piecewise functions.

**[Domain and range](!/functions/piecewise#5)** — how the domain of a piecewise function is the union of the individual piece domains.

**[Absolute value function](!/functions/families#12)** — a canonical piecewise example, with its own page covering algebraic properties and graphing.

**[Step functions](!/functions/families#13)** — piecewise constants used to model on/off behavior, indicator functions, and quantized signals.

**[Visual tools for functions](!/functions/visual-tools)** — other interactive visualizers covering [composition](!/functions/visual-tools/composition), [transformations](!/functions/visual-tools/transformations), inverses, and graphing.

[Function Reflections](!/functions/visual-tools/reflections) — reflecting a piecewise function reflects every branch and swaps which side of a boundary each piece occupies.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `The Absolute Value Preset`,
      content: `The gallery's opening preset builds $|x|$ from two linear pieces: $-x$ on $[-5, 0)$ and $x$ on $[0, 5]$ — the standard first example of a piecewise definition. The lesson on [absolute value](!/algebra/absolute-value) derives the two pieces.`,
      before: ``,
      after: `The seam at $x = 0$ is where the [verdict](!#the-verdict) earns its keep: the left piece approaches $0$, the right piece starts at $0$, and the value belongs to the right piece — left limit, right limit, and value all agree, so the verdict is **continuous**. A filled dot swallows the open circle at the joint.

The result is a function smoother in definition than in geometry: perfectly continuous, yet with a corner where the slope snaps from $-1$ to $+1$. Continuity and differentiability part ways exactly here.

Rebuilding a familiar function from pieces is the preset's real lesson: many "single" functions are piecewise underneath.`,
      link: '',
    },
    obj12: {
      title: `The Heaviside Step`,
      content: `The Heaviside preset is the minimal jump: $-1$ on $[-5, 0)$, then $1$ on $[0, 5]$ — one boundary, two constant pieces, and no way to bridge them.`,
      before: ``,
      after: `At $x = 0$ the left limit is $-1$, the right limit (and value) is $1$: a **jump discontinuity**, flagged by the verdict with both one-sided limits spelled out. The open circle at $(0, -1)$ against the filled dot at $(0, 1)$ is the whole story in two markers.

No repair is possible — redefining the value at one point cannot close a gap between two different limits. Contrast the [removable hole](!#the-removable-hole), where a one-point fix genuinely works.

The step function is the atom of switching: signal processing, control theory, and probability all build on it.`,
      link: '',
    },
    obj13: {
      title: `The Sign Function`,
      content: `The sign preset needs three pieces, one of them extreme: $-1$ on $[-5, 0)$, the single point $\\{0\\}$ mapped to $0$, and $1$ on $(0, 5]$.`,
      before: ``,
      after: `The middle piece is a **degenerate closed interval** — one point of domain, drawn as a lone filled dot at the origin between two open circles. The builder accepts it because a single-point interval $[0, 0]$ with both ends closed is a perfectly legal piece.

The verdict is a double jump: left limit $-1$, right limit $1$, value $0$ — three different numbers meeting at one $x$. Neither one-sided limit matches the value, so this is a jump, not a removable point.

The [Heaviside step](!#the-heaviside-step) is sign's two-piece sibling; sign adds the honest middle value that makes the function odd.`,
      link: '',
    },
    obj14: {
      title: `The Sawtooth`,
      content: `The sawtooth chains three parallel lines — $x + 2$, $x$, $x - 2$ — each resetting where the previous one leaves off, producing the repeating ramp of signal generators.`,
      before: ``,
      after: `Every seam is the same event: the outgoing piece climbs to an open circle, the incoming piece restarts $2$ lower with a filled dot. Two jump discontinuities in one window, each a seam of its own.

All three pieces share slope $1$ — the discontinuity is entirely in the values, not the direction. A sawtooth is a linear function that keeps getting interrupted.

Periodic resets like this are how oscilloscopes sweep and how modular arithmetic looks when graphed — the fractional-part function $x - \\lfloor x \\rfloor$ is an infinite sawtooth.`,
      link: '',
    },
    obj15: {
      title: `The Removable Hole`,
      content: `The hole preset splits the line $y = x$ at $x = 1$ into $[-5, 1)$ and $(1, 5]$ — both pieces open at the seam, so the point $x = 1$ belongs to no piece at all.`,
      before: ``,
      after: `Both one-sided limits equal $1$; only the value is missing. The seam is a **gap** — the function is simply undefined there — and the picture shows the cleanest possible puncture: one open circle on an otherwise unbroken line.

The fix is one click: close either endpoint and the hole fills, the verdict flipping to continuous. That repairability is what "removable" means — and precisely what the [jump](!#the-jump-discontinuity) lacks, where no single value can reconcile two different limits.

Removable singularities are the piecewise picture of the rational-function situation $\\frac{(x-1)(x+2)}{x-1}$: identical to a simpler function everywhere except one missing point.`,
      link: '',
    },
    obj16: {
      title: `The Jump Discontinuity`,
      content: `The jump preset runs $x + 1$ into $x - 1$ at $x = 0$: two parallel lines offset by $2$, meeting at a seam they cannot share.`,
      before: ``,
      after: `Left limit $1$, right limit $-1$, value $-1$: the verdict reads **well-defined, with jumps** — every input has exactly one output, so this is a legitimate function; it just is not continuous. Well-definedness and continuity are separate certificates, and this preset holds one without the other.

The jump height ($2$ here) is the gap between the one-sided limits — the size of the jump the [verdict](!#the-verdict) states.

Together with the [hole](!#the-removable-hole), this preset completes the discontinuity taxonomy the tool can produce: value missing (gap), value wrong (removable), limits disagreeing (jump).`,
      link: '',
    }

  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "What is a piecewise function?",
      answer: "A piecewise function is a single function defined by several different formulas, each applied on its own interval of the domain. The function behaves according to one rule for some values of x and according to a different rule for other values, with all the rules combined into one object."
    },
    obj2: {
      question: "How do you make a piecewise function well-defined?",
      answer: "Every value of x in the intended domain must be covered by exactly one piece. That means the intervals cannot overlap (no x claimed by two pieces) and cannot leave gaps (no x left uncovered). Open and closed endpoints at the boundaries decide which piece owns each shared point."
    },
    obj3: {
      question: "What is the difference between a jump and a removable discontinuity?",
      answer: "A jump discontinuity happens when the left limit and the right limit at a boundary are different numbers, so no value at that point can repair the break. A removable discontinuity happens when the two one-sided limits agree but the function is assigned a different value at the boundary, so reassigning that single value would make the function continuous."
    },
    obj4: {
      question: "How do open and closed endpoints work in piecewise functions?",
      answer: "A closed endpoint, written with a square bracket and drawn as a filled dot, means the piece owns that x value. An open endpoint, written with a parenthesis and drawn as an empty circle, means the piece does not own that x value. At every shared boundary between two pieces, exactly one side should be closed and the other open."
    },
    obj5: {
      question: "When are piecewise functions used in practice?",
      answer: "Piecewise functions appear in tax brackets, shipping fees, step functions in signal processing, absolute value, the sign function, ceiling and floor functions, and many physical models where behavior changes across a threshold. They are the standard way to describe any system whose rule depends on the regime it is operating in."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Piecewise Function Builder",
      "description": "Interactive tool for building and visualizing piecewise functions with adjustable intervals, open and closed endpoints, and real-time continuity analysis.",
      "url": "https://www.learnmathclass.com/functions/visual-tools/piecewise",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Two formulas glued at a break point, with six preset pairs: absolute value, step, sign, removable hole, jump, parabola and line",
        "A break-point slider and a lift for the right piece, with the change of lift that closes a jump",
        "Filled and hollow dots showing which piece owns the break point",
        "A second tab that sets the value at the break on its own",
        "A verdict at the break: continuous, jump with its size, or removable",
        "A Concepts tab on well-defined piecewise functions, continuity at a break, and smoothness"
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
      "keywords": "piecewise function, piecewise function builder, piecewise function visualizer, piecewise function grapher, piecewise function calculator, absolute value piecewise, step function piecewise, piecewise continuity, jump discontinuity, removable discontinuity, piecewise domain, open closed endpoints, well-defined function, interactive piecewise tool, piecewise function examples"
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
          "name": "Functions",
          "item": "https://www.learnmathclass.com/functions"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Piecewise Function Builder",
          "item": "https://www.learnmathclass.com/functions/visual-tools/piecewise"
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


  // Framed illustration units for the per-preset sections (Line 1 v5): frozen
  // builder state + attached picture-reading panel, no link (own page).
  const stateUnits = {
    absvalue: demoUnitFrame({ svg: piecewiseDiagrams.absvalue, caption: 'Absolute value, frozen',
      text: 'Two linear pieces meeting at the origin, the filled dot swallowing the open circle: left limit, right limit, and value agree.' }),
    heaviside: demoUnitFrame({ svg: piecewiseDiagrams.heaviside, caption: 'Heaviside step, frozen',
      text: 'One boundary, two constants: the open circle at (0, &#8722;1) against the filled dot at (0, 1) is the minimal jump.' }),
    sign: demoUnitFrame({ svg: piecewiseDiagrams.sign, caption: 'Sign function, frozen',
      text: 'Three pieces including a single-point interval: the lone filled dot at the origin between two open circles.' }),
    sawtooth: demoUnitFrame({ svg: piecewiseDiagrams.sawtooth, caption: 'Sawtooth, frozen',
      text: 'Three parallel ramps, each restarting two units lower &#8212; two identical jump events in one window.' }),
    hole: demoUnitFrame({ svg: piecewiseDiagrams.hole, caption: 'Removable hole, frozen',
      text: 'An unbroken line except for one open circle at x = 1: both limits agree, only the value is missing.' }),
    jump: demoUnitFrame({ svg: piecewiseDiagrams.jump, caption: 'Jump discontinuity, frozen',
      text: 'Two parallel lines offset by 2: the gap between the one-sided limits is the jump height itself.' }),
  };

  // Canonical per-preset explanations for the info panel's Preset tab
  // (SSR/SEO-visible; the component has no built-in per-preset texts).
  const explanations = {
    absvalue:
      '**Absolute value** — two linear pieces, $-x$ then $x$, meeting continuously at the origin: a corner, but no break.\n\n' +
      '[Learn more about this preset](!#the-absolute-value-preset) · [All patterns](!#common-piecewise-patterns)',
    heaviside:
      '**Heaviside step** — the minimal jump: constant $-1$, then constant $1$, with no way to bridge the boundary.\n\n' +
      '[Learn more about this preset](!#the-heaviside-step) · [All patterns](!#common-piecewise-patterns)',
    sign:
      '**Sign function** — three pieces including a legal single-point interval $[0,0]$: left limit $-1$, value $0$, right limit $1$.\n\n' +
      '[Learn more about this preset](!#the-sign-function) · [All patterns](!#common-piecewise-patterns)',
    sawtooth:
      '**Sawtooth** — parallel ramps resetting at fixed seams: all the discontinuity is in the values, none in the slope.\n\n' +
      '[Learn more about this preset](!#the-sawtooth) · [All patterns](!#common-piecewise-patterns)',
    hole:
      '**Removable hole** — both one-sided limits agree at $x = 1$; only the value is missing. One closed endpoint repairs it.\n\n' +
      '[Learn more about this preset](!#the-removable-hole) · [All patterns](!#common-piecewise-patterns)',
    jump:
      '**Jump discontinuity** — a well-defined function that is not continuous: the limits disagree by exactly the jump height.\n\n' +
      '[Learn more about this preset](!#the-jump-discontinuity) · [All patterns](!#common-piecewise-patterns)',
  };

  const instructions = [
    'Pick a pair of formulas in the **Pieces** menu at the top: absolute value, step, sign, a removable hole, a jump, or a parabola and a line. [Learn more about the pieces](!#choosing-the-pieces)',
    'On **Glue the pieces**, move the **break point** $k$ and **lift** the right piece by $c$; the explanation says whether the ends meet. [Learn more about moving the break](!#moving-the-break-and-lifting-a-piece)',
    'A filled dot owns the break point, a hollow dot stops just short of it. [Learn more about open and closed ends](!#open-vs-closed-endpoints)',
    'The verdict reads **continuous**, **jump** (with its size), or on the second tab **removable**. [Learn more about the verdict](!#the-verdict)',
    'On **Value at the break**, the slider $v$ sets $f(k)$ on its own. [Learn more about the value at the break](!#the-value-at-the-break)',
    '▶ runs a slider by itself and **Reset** puts back the sliders of the tab; the **Concepts** tab explains piecewise functions in general. [Learn more about zoom and the Concepts tab](!#zoom-pictures-and-the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the piecewise data). It opens on Absolute value, tab Glue the pieces, k = 0.
     Range inputs: tab Glue = 0 k, 1 c; tab Value at the break = 0 k, 1 v, 2 c.
     The Pieces menu is a <select>, set by option value. */
  const demos = {
    'getting-started': {
      title: 'Getting started',
      script: [
        { say: `−x on the left, x on the right
They meet at k = 0: continuous,
with a corner.` },
        { wait: 2800 },
        { say: `DRAG the break point → 1
Left end −1, right end 1:
a jump of 2.` },
        { slide: { range: 0 }, to: 1, ms: 1500 },
        { wait: 2800 },
      ],
    },
    'choosing-the-pieces': {
      title: 'Choosing the pieces',
      script: [
        { say: `PICK Step
0 on the left, 1 on the right:
a jump of 1.` },
        { set: 'select', value: 'step' },
        { wait: 2800 },
        { say: `PICK Parabola and line
x² and 2x − 1 meet only at x = 1.` },
        { set: 'select', value: 'smooth' },
        { wait: 2600 },
        { say: `DRAG the break point → 1
They meet, and with the same slope:
a smooth join.` },
        { slide: { range: 0 }, to: 1, ms: 1500 },
        { wait: 2800 },
      ],
    },
    'moving-the-break-and-lifting-a-piece': {
      title: 'Closing a jump',
      script: [
        { say: `PICK Jump
x + 1 and x − 1: a jump of 2.` },
        { set: 'select', value: 'jump' },
        { wait: 2600 },
        { say: `DRAG the lift c → 2
The right piece rises by 2
and the ends meet: continuous.` },
        { slide: { range: 1 }, to: 2, ms: 1600 },
        { wait: 2800 },
      ],
    },
    'open-vs-closed-endpoints': {
      title: 'A removable hole',
      script: [
        { say: `PICK Removable hole
TAP Value at the break
The same line on both sides; f(k) set apart.` },
        { set: 'select', value: 'hole' },
        { click: { button: 'Value at' } },
        { wait: 2800 },
        { say: `DRAG v → 2
The point jumps off the line:
a hole and a stray dot — removable.` },
        { slide: { range: 1 }, to: 2, ms: 1500 },
        { wait: 2800 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('functions-piecewise'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      explanations,
      stateUnits,
      seoData: {
        title: "Piecewise Function Maker and Grapher | Learn Math Class",
        description: "Piecewise function maker and grapher: build a piecewise function from ready pieces (absolute value, step, sign, hole or jump), move the break point, and see the graph and whether it stays continuous.",
        keywords: keyWords.join(", "),
        url: "/functions/visual-tools/piecewise",
        name: "Piecewise Function Builder",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="60" x2="74" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="10" x2="12" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><line x1="14" y1="50" x2="30" y2="38" stroke="#85B7EB" stroke-width="2"/><line x1="30" y1="26" x2="48" y2="26" stroke="#FAC775" stroke-width="2"/><path d="M 48 44 Q 58 52 70 30" fill="none" stroke="#97C459" stroke-width="2"/><circle cx="14" cy="50" r="2.6" fill="#85B7EB" stroke="#0C447C" stroke-width="1.1"/><circle cx="30" cy="38" r="2.6" fill="none" stroke="#0C447C" stroke-width="1.4"/><circle cx="30" cy="26" r="2.6" fill="#FAC775" stroke="#854F0B" stroke-width="1.1"/><circle cx="48" cy="26" r="2.6" fill="#FAC775" stroke="#854F0B" stroke-width="1.1"/><circle cx="48" cy="44" r="2.6" fill="none" stroke="#27500A" stroke-width="1.4"/></svg>`,
        hubDescription: "Glue two formulas together at a break point, move the break and lift one piece, and watch the tool decide at the seam: continuous, a jump, or a removable hole."
      },

    }
  }
}

export default function PiecewiseFunctionBuilder({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={piecewiseConcept} height={560} />
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })



  const unit = (key) => <div key={'u-' + key} dangerouslySetInnerHTML={{ __html: stateUnits[key] }} />;

  const genericSections = [
    { id:'key-terms', title:sectionsContent.obj0.title, link:sectionsContent.obj0.link, content:[sectionsContent.obj0.content] },
    { id:'getting-started', title:sectionsContent.obj1.title, link:sectionsContent.obj1.link, content:[demo('getting-started'), sectionsContent.obj1.content] },
    { id:'choosing-the-pieces', title:sectionsContent.obj2.title, link:sectionsContent.obj2.link, content:[demo('choosing-the-pieces'), sectionsContent.obj2.content] },
    { id:'moving-the-break-and-lifting-a-piece', title:sectionsContent.obj3.title, link:sectionsContent.obj3.link, content:[demo('moving-the-break-and-lifting-a-piece'), sectionsContent.obj3.content] },
    { id:'open-vs-closed-endpoints', title:sectionsContent.obj4.title, link:sectionsContent.obj4.link, content:[demo('open-vs-closed-endpoints'), sectionsContent.obj4.content] },
    { id:'the-verdict', title:sectionsContent.obj5.title, link:sectionsContent.obj5.link, content:[sectionsContent.obj5.content] },
    { id:'the-value-at-the-break', title:sectionsContent.obj6.title, link:sectionsContent.obj6.link, content:[sectionsContent.obj6.content] },
    { id:'zoom-pictures-and-the-concepts-tab', title:sectionsContent.obj17.title, link:sectionsContent.obj17.link, content:[sectionsContent.obj17.content] },
    { id:'what-is-a-piecewise-function', title:sectionsContent.obj7.title, link:sectionsContent.obj7.link, content:[sectionsContent.obj7.content] },
    { id:'continuity-at-a-boundary', title:sectionsContent.obj8.title, link:sectionsContent.obj8.link, content:[sectionsContent.obj8.content] },
    { id:'common-piecewise-patterns', title:sectionsContent.obj9.title, link:sectionsContent.obj9.link, content:[sectionsContent.obj9.content] },
    { id:'the-absolute-value-preset', title:sectionsContent.obj11.title, link:sectionsContent.obj11.link, content:[sectionsContent.obj11.content, unit('absvalue'), sectionsContent.obj11.after] },
    { id:'the-heaviside-step', title:sectionsContent.obj12.title, link:sectionsContent.obj12.link, content:[sectionsContent.obj12.content, unit('heaviside'), sectionsContent.obj12.after] },
    { id:'the-sign-function', title:sectionsContent.obj13.title, link:sectionsContent.obj13.link, content:[sectionsContent.obj13.content, unit('sign'), sectionsContent.obj13.after] },
    { id:'the-sawtooth', title:sectionsContent.obj14.title, link:sectionsContent.obj14.link, content:[sectionsContent.obj14.content, unit('sawtooth'), sectionsContent.obj14.after] },
    { id:'the-removable-hole', title:sectionsContent.obj15.title, link:sectionsContent.obj15.link, content:[sectionsContent.obj15.content, unit('hole'), sectionsContent.obj15.after] },
    { id:'the-jump-discontinuity', title:sectionsContent.obj16.title, link:sectionsContent.obj16.link, content:[sectionsContent.obj16.content, unit('jump'), sectionsContent.obj16.after] },
    { id:'related-concepts', title:sectionsContent.obj10.title, link:sectionsContent.obj10.link, content:[sectionsContent.obj10.content] },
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Piecewise Function Maker and Grapher</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <p style={{textAlign:'center',margin:'14px auto 0',fontSize:'16px',color:'#1e293b'}}>
     Want to type your own formulas? Open the <Link href="/functions/calculators/piecewise-function-calculator" style={{color:'#2563EB',fontWeight:600}}>piecewise function calculator and grapher</Link>.
   </p>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={piecewiseConcept} height={660} />
        <ToolLinks url="/functions/visual-tools/piecewise" />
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