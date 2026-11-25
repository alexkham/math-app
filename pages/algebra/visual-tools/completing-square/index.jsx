// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import CompletingTheSquare from '../../../../app/components/algebra/visualizers/equations/CompleteTheSquare'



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
//         url: "/algebra/visual-tools/completing-square",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Completing the Square</h1>
//    <br/>
//    <CompletingTheSquare/>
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
import CompletingTheSquare from '../../../../app/components/algebra/visualizers/equations/CompleteTheSquare'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import completeTheSquareDiagrams from '../../../../app/components/algebra/visualizers/equations/completeTheSquareDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'


export async function getStaticProps(){

  const keyWords = [
    'completing the square',
    'completing the square calculator',
    'complete the square',
    'complete the square calculator',
    'vertex form calculator',
    'quadratic to vertex form',
    'completing the square method',
    'completing the square step by step',
    'visual completing the square',
    '(b/2)^2 formula',
    'quadratic vertex form',
    'completing the square examples',
    'solve quadratic by completing the square',
    'geometric completing the square',
    'perfect square trinomial calculator'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Completing the square](!/algebra/equations/quadratic#3) — a technique for rewriting a quadratic expression $ax^2 + bx + c$ as $a(x - h)^2 + k$, a [perfect square](!/algebra/roots/simplifying) plus a constant. Used to derive the vertex form, solve quadratics, and prove the [quadratic formula](!/algebra/equations/quadratic#4).

[Vertex form](!/algebra/equations/quadratic#8) — the rewriting $y = a(x - h)^2 + k$ of a quadratic, in which the vertex of the parabola sits at the point $(h, k)$.

[Perfect square trinomial](!/algebra/definitions#perfect_square_trinomial) — a trinomial of the form $x^2 + 2px + p^2$ that factors as $(x + p)^2$. [Completing the square](!/algebra/equations/quadratic#3) produces exactly this pattern inside the parentheses.

[The  rule](!/algebra/equations/quadratic#3) — for the monic case $x^2 + bx + c$, the constant needed to complete the square is $(b/2)^2$. Geometrically, this is the area of the corner that turns the two half-strips into a full square.

[Vertex](!/algebra/equations/quadratic#8) — the [turning point](!/algebra/polynomials/graphing#4) of a parabola: $(h, k)$ in vertex form. The minimum (if $a > 0$) or maximum (if $a < 0$) point of the quadratic.

[Discriminant connection](!/algebra/equations/quadratic#5) — the constant adjustment after completing the square is $c - b^2/(4a)$, which leads directly to the quadratic formula and the [discriminant](!/algebra/equations/quadratic) $b^2 - 4ac$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool opens with $x^2 + 6x + 5 = 0$ loaded as a default. You see:

• A **coefficient row** at the top with three number inputs labeled $ax^2 + bx + c = 0$.

• A row of **preset quadratics** below the inputs for quick exploration.

• A **geometric picture** that animates a square being built piece by piece.

• A **step-by-step solution** panel on the right with every step rendered at once; the current step is highlighted, the others are faded.

To explore:

• Edit any of the three [coefficient](!/algebra/equations) inputs to change the quadratic.

• Click a preset button to load a curated example.

• Press **Next** or the auto-play button to advance through the stages.

• Click any step on the right panel to jump the diagram back to that stage.

The final box at the bottom of the right panel always shows the resulting vertex form and the coordinates of the vertex.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Entering Coefficients`,
      content: `The blue input row at the top is where you set the quadratic. Three editable fields for $a$, $b$, and $c$ in the [standard form](!/algebra/equations) $ax^2 + bx + c = 0$:

• **$a$** — the [leading coefficient](!/algebra/polynomials#2). Defaults to $1$. The tool handles any nonzero value, including negative numbers and decimals. If $a \\neq 1$, an extra step appears that factors $a$ out of the $x^2$ and $x$ terms.

• **$b$** — the linear coefficient. This is the value that gets halved to find the side of the strips. The geometric diagram splits the $bx$ rectangle into two equal strips of size $x \\times b/2$.

• **$c$** — the constant. This is the value placed into the bottom-right corner of the partial square. Whether the corner is exactly filled, partially filled (gap), or overflowed (excess) depends on how $c$ compares to $(b/2)^2$.

Edits update the diagram and the step list immediately. There is no apply button.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Presets`,
      content: `Five preset buttons below the input row load curated quadratics chosen to show different cases of the completing-the-square procedure:

• **$x^2 + 6x + 5$** — [the default quadratic](!#the-default-quadratic). Monic, positive $b$, the constant is less than $(b/2)^2 = 9$, so the diagram shows a gap.

• **$2x^2 + 8x + 3$** — non-monic, with [a leading coefficient of two](!#a-leading-coefficient-of-two). Triggers the extra step that factors out $2$ from the $x$ terms.

• **$x^2 - 4x + 1$** — [the negative middle term](!#the-negative-middle-term). The half-strips are oriented the same way; the sign appears in the final $(x - 2)^2$ form.

• **$x^2 + 5x + 2$** — [the fractional half](!#the-fractional-half), $b/2 = 2.5$. Demonstrates that the method works for non-integer halves.

• **$3x^2 + 12x + 7$** — non-monic, with [a leading coefficient of three](!#a-leading-coefficient-of-three). Combines [factoring](!/algebra/polynomials/factoring) and a non-trivial gap.

Click any preset to load it; the inputs, diagram, and step list all refresh.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The Geometric Diagram`,
      content: `The left-side **Geometric Picture** card animates the construction stage by stage. Each stage shows a different state of the square-in-progress:

• [Start](!#the-starting-equation) — three separate pieces appear side by side: a blue $x^2$ square, an orange $bx$ rectangle, and a green or red constant block for $c$.

• [Factor out a](!#factoring-out-the-leading-coefficient) (only when $a \\neq 1$) — a text card noting that the rest of the work happens on the monic part; the $a$ is restored at the end.

• [Place the x² square](!#placing-the-x-square) — the blue square is positioned alone with both sides labeled $x$.

• [Split the bx rectangle](!#splitting-the-bx-rectangle) — the orange rectangle is divided into two equal strips of width $b/2$ and length $x$, one placed to the right of the square and one below.

• [Drop c into the corner](!#the-constant-in-the-corner) — the green block lands in the bottom-right corner where the two strips meet. A leader line points to a label noting that the corner needs $(b/2) \\times (b/2) = (b/2)^2$ to be complete.

• [The gap or excess](!#the-gap-in-the-corner) — if $c < (b/2)^2$, a pulsing red block highlights the missing area equal to $(b/2)^2 - c$. If $c > (b/2)^2$, an overflow note appears instead.

• [Complete the square](!#reading-off-the-vertex-form) — the full $(x + b/2) \\times (x + b/2)$ square is shown with dimension bars on the outside and the final vertex-form [equation](!/algebra/equations) below, ready for [the solving step](!#solving-for-x).`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The Step-by-Step Panel`,
      content: `The right pane lists every step of the solution at once. Each step has:

• A **number** in a blue circle on the left.

• A **title** like **Split the bx rectangle** or **Vertex form**.

• A short **explanation** of what is happening at this stage and why.

• A boxed **math line** showing the algebraic form of the expression at this stage.

The **current** step is fully visible with a thicker blue accent stripe; the other steps are faded and slightly blurred so the focus stays on what is happening now. The right pane auto-scrolls to keep the current step centered.

Clicking any step jumps both the diagram and the panel back to that stage. This makes it easy to scrub through the procedure: load a preset, click around the steps, study the geometric meaning of each algebraic move.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Animation Controls`,
      content: `Below the diagram, a strip of controls drives the animation:

• **← Back** — go to the previous step. Disabled at the first step.

• **Next →** — advance one step. Becomes **Done &check;** at the last step.

• **▶ Play / ⏸ Pause** — auto-advance through every step. The autoplay interval is about 2.4 seconds per step. Hitting Play after Done restarts from step 1.

• **↺ Restart** — reset to step 1 without losing the current quadratic.

• **Progress pips** — one tick per step. The current pip is highlighted blue and stretched wider; completed pips are lighter blue. Click any pip to jump directly to that step.

The controls don&apos;t affect the coefficients — only which step is being shown. Changing the coefficients automatically resets to step 1 and stops any autoplay.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `The Vertex Form Box`,
      content: `At the bottom of the right pane, a blue gradient box always displays the final vertex form for the current quadratic:

$$y = a(x - h)^2 + k$$

with the vertex coordinates $(h, k)$ shown in yellow accent text below. This box is faded until you reach the last step, then it activates at full opacity to mark completion.

What the numbers mean for the original parabola:

• **$h$** is the $x$-coordinate of the vertex: the value of $x$ where the parabola turns around.

• **$k$** is the $y$-coordinate of the vertex: the minimum value of the quadratic if $a > 0$, the maximum if $a < 0$.

• **$a$** controls the width and direction: positive $a$ opens upward, negative $a$ opens downward, larger $|a|$ makes a narrower parabola.

For solving the equation $ax^2 + bx + c = 0$, set the vertex form to zero and isolate $x$, which gives $x = h \\pm \\sqrt{-k/a}$ when $-k/a \\geq 0$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `What Is Completing the Square`,
      content: `**Completing the square** is a technique for rewriting a quadratic expression so it contains an explicit perfect square. The general transformation is:

$$ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}$$

The geometric intuition the tool visualizes: think of $x^2$ as a square with side $x$, and $bx$ as a rectangle with sides $x$ and $b$. Cut the rectangle into two equal strips of width $b/2$, place one to the right of the square and one below. The figure is almost a larger square of side $x + b/2$ — it&apos;s missing one small corner of area $(b/2)^2$. Adding and subtracting $(b/2)^2$ completes the picture.

Completing the square is the foundation of the **quadratic formula**: applying the procedure to the general $ax^2 + bx + c = 0$ produces $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ in a few algebraic steps.

For deeper coverage, see the **completing the square** section in the quadratics theory pages.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `The (b/2)^2 Step`,
      content: `The central trick of the method is adding $(b/2)^2$ to complete the square inside the parentheses. Why this specific number?

Compare $x^2 + bx + ?$ to the expansion $(x + p)^2 = x^2 + 2px + p^2$. Matching the linear terms: $2p = b$, so $p = b/2$. Matching the constant: the constant must be $p^2 = (b/2)^2$.

So $(b/2)^2$ is the unique value that makes the [trinomial](!/algebra/polynomials#2) a perfect square. If the original expression has a different constant $c$, you account for the gap or excess:

$$x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 + \\left(c - \\frac{b^2}{4}\\right)$$

For the general $ax^2 + bx + c$, first factor $a$ out of the $x^2$ and $x$ terms to get a monic expression inside parentheses, complete the square there, then redistribute. The constant adjustment becomes $c - b^2/(4a)$, which is exactly the $y$-coordinate of the parabola&apos;s vertex.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**[Quadratic formula](!/algebra/equations/quadratic#4)** — derived directly by completing the square on the general $ax^2 + bx + c = 0$. Gives the roots $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.

**[Discriminant](!/algebra/equations/quadratic#5)** — the expression $b^2 - 4ac$ that appears under the square root in the quadratic formula. Determines whether the roots are real and distinct, repeated, or complex.

**Vertex form** — the rewriting $y = a(x - h)^2 + k$ that completing the square produces. Makes the vertex and axis of symmetry immediately readable.

**[Standard form](!/algebra/equations/quadratic#1)** — the alternative $y = ax^2 + bx + c$. Useful for identifying [intercepts](!/algebra/polynomials#2) and applying the quadratic formula, less convenient for graphing the vertex.

**Factored form** — $y = a(x - r_1)(x - r_2)$, where $r_1$ and $r_2$ are the roots. Useful when the quadratic factors over the rationals; not always available.

**[Parabola](!/algebra/polynomials/graphing#8)** — the graph of a quadratic. The vertex form makes its shape, vertex, and orientation directly visible.

**[Algebra calculator](!/algebra/calculators)** — for symbolic completion of the square on more complex expressions, see the dedicated **completing the square calculator** in the algebra calculators section.

[Equation Visual Explorer](!/algebra/visual-tools/equation) — solve $ax^2 + bx + c = n$ on a sign chart, the same roots the completed square hands you.

[Inequality Visual Explorer](!/algebra/visual-tools/inequality) — where a quadratic is positive or negative, read straight off its vertex form.

[Polynomial Multiplication Visualizer](!/algebra/visual-tools/polynomial-multiplication) — expand $(x + h)^2$ back into standard form on the multiplication grid.`,
      before: ``,
      after: ``,
      link: '',
    },

    // ---- Line 1 per-state sections: the step sequence (frozen on x² + 6x + 5) ----

    obj11: {
      title: `The Starting Equation`,
      content: `Step one lays the raw material side by side: the blue $x^2$ square, the orange $6x$ rectangle, and the green constant $5$ — three algebraic terms drawn as three areas, not yet arranged into anything.`,
      before: ``,
      after: `The frame establishes the tool's central translation: **terms are areas**. $x^2$ is literally a square of side $x$, $6x$ a rectangle with sides $6$ and $x$, and the constant a block of fixed area. Everything the procedure does from here is rearrangement — no area is ever created or destroyed, which is why the algebra stays honest.

The color code set here persists through every later frame: blue for the square, orange for anything built from the $x$-term, green for the constant, and — later — red for what is missing. Follow the colors and the algebra follows.`,
      link: '',
    },

    obj12: {
      title: `Factoring Out the Leading Coefficient`,
      content: `A step that only exists when $a \\neq 1$ — frozen here from the preset $2x^2 + 8x + 3$. The card announces the move to the monic part $x^2 + 4x$, with the factor of $2$ set aside.`,
      before: ``,
      after: `The geometric construction needs a plain $x^2$ square to build on, so a non-monic quadratic is first divided down: $2x^2 + 8x$ becomes $2(x^2 + 4x)$, and the picture works inside the parentheses. The factor waits outside and is restored in the final step — which is why this frame is deliberately text-only, a bookkeeping interlude between two geometric acts.

Note what changed and what did not: the working middle coefficient is now $b/a = 4$, so all later half-splitting uses $2$, not $4$ — the halving happens **after** the factoring. Skipping this order is the classic non-monic error, and the tool structurally prevents it.`,
      link: '',
    },

    obj13: {
      title: `Placing the x² Square`,
      content: `The construction begins: a single blue square, sides labeled $x$, area $x^2$. Nothing else on the canvas.`,
      before: ``,
      after: `Starting from the square alone makes the goal visible by its absence: the finished figure will be a **larger** square, and everything that follows is about growing this one symmetrically. The two labeled sides matter — both must grow by the same amount for the result to stay square.

This is also where the geometric method quietly commits to $x > 0$ pictures: lengths are drawn positive. The algebra it encodes has no such restriction — a point the negative-$b$ preset returns to.`,
      link: '',
    },

    obj14: {
      title: `Splitting the bx Rectangle`,
      content: `The $6x$ rectangle is cut into two equal strips of size $3 \\times x$, one laid along the square's right edge, one along its bottom. The figure is now an L-shape — a square with two arms.`,
      before: ``,
      after: `The split **in half** is the step where completing the square actually happens, conceptually: only an even division lets the two strips extend the square symmetrically in both directions. Any other cut would produce a rectangle, not a near-square. Half of $6$ is $3$, and that $3$ is the number that will appear inside the parentheses of $(x+3)^2$.

Algebraically the frame reads $x^2 + 2 \\cdot 3x$ — the rewriting of $6x$ as twice $3x$ that seems pointless on paper and is self-evident in the picture: two identical orange strips.`,
      link: '',
    },

    obj15: {
      title: `The Constant in the Corner`,
      content: `The dashed outline marks what the L-shape is missing: a $3 \\times 3$ corner. The green constant $5$ is dropped into it — and visibly fails to fill it, since the corner needs area $9$.`,
      before: ``,
      after: `This is the frame where the question of the whole method crystallizes: *does the constant complete the square?* The leader line does the arithmetic in place — the corner needs $(b/2)^2 = 9$ — while the green block supplies only $5$. The mismatch is no failure; measuring it is precisely the next step.

The three possible answers (too little, too much, exactly right) are the three characters a quadratic can have here, and the presets cover them. For the default, the answer is "too little by 4" — see [the gap step](!#the-gap-in-the-corner).`,
      link: '',
    },

    obj16: {
      title: `The Gap in the Corner`,
      content: `The red block makes the shortfall explicit: the corner needs $9$, the constant gives $5$, and the missing area — the **gap** — is $4$. The near-square is complete except for this red rectangle.`,
      before: ``,
      after: `The gap is the number the whole procedure was built to find: the original expression equals the completed square **minus the gap**, $x^2 + 6x + 5 = (x+3)^2 - 4$. In the live tool this block pulses; frozen here, it simply sits where the missing area is, labeled with its value.

Its sign carries the geometry of the parabola: a positive gap means the vertex lies below the $x$-axis by exactly that amount (for monic quadratics, $k = -\\text{gap}$), which is why the equation $(x+3)^2 = 4$ will have two real solutions. The overflow case — constant larger than the corner — flips every one of those statements.`,
      link: '',
    },

    obj17: {
      title: `Reading Off the Vertex Form`,
      content: `The finished figure: a full square of side $x + 3$, dimension bars along both edges, the corner filled, and the equation below — $(x + 3)^2 - 4 = 0$.`,
      before: ``,
      after: `The dimension bars are the payoff of the whole construction: the big square's side is readable as $x + 3$ directly from the picture, so its area is $(x+3)^2$ with no expansion needed. Subtract the red gap and the vertex form is simply **what the figure says**.

From here the vertex coordinates fall out: $h = -3$ (the sign flips because the form is $(x - h)^2$) and $k = -4$. The tool's blue vertex box activates at this step with exactly those numbers — geometry and formula agreeing in public.`,
      link: '',
    },

    obj18: {
      title: `Solving for x`,
      content: `The final step keeps the completed-square picture and turns it into [roots](!/algebra/roots): move the $4$ across, take [square roots](!/algebra/roots), and $x = -3 \\pm 2$ — the solutions $-1$ and $-5$.`,
      before: ``,
      after: `The solving step is deliberately anticlimactic — the hard work was geometric, and what remains is two lines of algebra on the vertex form: $(x+3)^2 = 4$, so $x + 3 = \\pm 2$. The $\\pm$ is where the parabola's symmetry re-enters: two points at equal distance from the axis $x = -3$.

The same two lines run in general as $x = h \\pm \\sqrt{-k/a}$, and the sign of $-k/a$ decides everything: positive gives two roots, zero one repeated root, negative a complex pair — the tool prints the $i$ explicitly in that case. Completing the square doesn't just solve the equation; run on the general coefficients, it **derives the quadratic formula**, which is the deepest fact on this page.`,
      link: '',
    },

    // ---- Line 1 per-state sections: the presets (frozen at the gap stage) ----

    obj19: {
      title: `The Default Quadratic`,
      content: `$x^2 + 6x + 5$, frozen at its gap frame: strips of width $3$, a corner needing $9$, a constant of $5$, and a red gap of $4$.`,
      before: ``,
      after: `The default is chosen to be maximally legible: monic, everything integer, and a gap that is a perfect square, so the roots come out whole ($-1$ and $-5$). It is the configuration every step section on this page freezes, which makes it the reference thread — read the [step sequence](!#the-geometric-diagram) with these numbers in mind and every frame belongs to one continuous story.

As a factoring cross-check: $x^2 + 6x + 5 = (x+1)(x+5)$, confirming the roots the square-completion finds. When both methods are available, they must agree — a useful habit of verification the tool makes cheap.`,
      link: '',
    },

    obj20: {
      title: `A Leading Coefficient of Two`,
      content: `$2x^2 + 8x + 3$, frozen at the gap stage of its monic part $x^2 + 4x + 1.5$: strips of width $2$, a corner needing $4$, and a gap of $2.5$.`,
      before: ``,
      after: `The non-monic preset shows the division rippling through every number: the working middle term is $8/2 = 4$, the half is $2$, and the constant becomes the fraction $1.5$ — integer inputs do not guarantee integer geometry once $a$ is factored out.

The finish restores the factor: $2(x + 2)^2 - 5$, so the vertex is $(-2, -5)$ and the gap seen in the frame gets scaled by $a$ on the way back. That final multiplication is the step most often forgotten in hand calculations; the tool performs it as its own titled move — see [the factoring step](!#factoring-out-the-leading-coefficient) for the opening half of the same bracket.`,
      link: '',
    },

    obj21: {
      title: `The Negative Middle Term`,
      content: `$x^2 - 4x + 1$, frozen at its gap frame: half of $-4$ is $-2$, the strips carry the label $-2x$, the corner needs $4$, and the gap is $3$.`,
      before: ``,
      after: `Geometry draws lengths positive, so the strips look the same as ever — the negative sign lives in the labels and re-emerges in the algebra as $(x - 2)^2$. The picture is best read as an honest diagram of the **magnitudes** with the signs tracked symbolically, which is exactly how the tool renders it.

The result $(x-2)^2 - 3 = 0$ gives $x = 2 \\pm \\sqrt{3}$ — the preset where the roots go irrational, a reminder that clean inputs promise nothing about outputs. The vertex $(2, -3)$ sits to the **right** of the axis: negative $b$ pushes the parabola's turning point in the positive direction.`,
      link: '',
    },

    obj22: {
      title: `The Fractional Half`,
      content: `$x^2 + 5x + 2$, frozen at its gap frame: an odd middle coefficient makes the half $2.5$, the corner $6.25$, and the gap $4.25$.`,
      before: ``,
      after: `The odd-$b$ preset retires a common suspicion — that the halving trick only works when $b$ is even. The geometry does not care: strips of width $2.5$ extend the square exactly as well as integer ones, and the corner is simply $2.5^2 = 6.25$.

The completed form $(x + 2.5)^2 - 4.25$ produces the roots $-2.5 \\pm \\sqrt{4.25}$. Fractions are precisely why completing the square is taught as a general method rather than a factoring shortcut: $x^2 + 5x + 2$ has no rational factorization, yet the procedure never notices.`,
      link: '',
    },

    obj23: {
      title: `A Leading Coefficient of Three`,
      content: `$3x^2 + 12x + 7$, frozen at the gap stage of its monic part $x^2 + 4x + 7/3$: strips of width $2$, a corner of $4$, and a gap of $5/3$ — drawn as its decimal $1.6667$.`,
      before: ``,
      after: `The last preset compounds both complications: factoring out $3$ **and** a fractional constant $7/3$. The frame's proportions tell the story at a glance — the green block fills most of the corner, leaving a thin red sliver, the smallest gap of the five presets.

Restoring the factor gives $3(x + 2)^2 - 5$, vertex $(-2, -5)$ — coincidentally the same vertex as [the coefficient-two preset](!#a-leading-coefficient-of-two), reached by an entirely different quadratic. Two parabolas sharing a vertex but not a width: a closing illustration that $a$ alone controls the opening, while completing the square finds the turning point.`,
      link: '',
    },

  }


  // Frozen-state framed units (Line 1): the 8 construction steps plus the 5
  // presets. Built here, passed via props, rendered as content-array items.
  const d = completeTheSquareDiagrams;
  const u = (key, caption, text) => demoUnitFrame({ svg: d[key], caption, text });
  const stateUnits = {
    'step-start': u('step-start', 'Step 1: starting equation, frozen',
      'Three terms as three areas: the x&#178; square, the 6x rectangle, the constant block. Nothing arranged yet &#8212; the raw material.'),
    'step-factor': u('step-factor', 'Factor-out step (2x&#178; + 8x + 3), frozen',
      'The non-monic interlude: work moves to the monic part x&#178; + 4x, with the factor of 2 waiting outside until the end.'),
    'step-square': u('step-square', 'Step 2: the x&#178; square, frozen',
      'The construction site: one blue square, both sides labeled x. Everything that follows grows it symmetrically.'),
    'step-split': u('step-split', 'Step 3: splitting 6x, frozen',
      'Two equal 3&#215;x strips, right and below: the halving that makes the figure a near-square instead of a rectangle.'),
    'step-corner': u('step-corner', 'Step 4: the constant in the corner, frozen',
      'The dashed corner needs 3 &#215; 3 = 9; the green 5 sits inside and visibly falls short. The mismatch is the next step&#8217;s subject.'),
    'step-gap': u('step-gap', 'Step 5: the gap, frozen',
      'The red block measures the shortfall: gap = 9 &#8722; 5 = 4. The expression is exactly 4 less than a perfect square.'),
    'step-vertex': u('step-vertex', 'Step 6: vertex form, frozen',
      'Dimension bars read the side as x + 3, so the figure IS (x+3)&#178; &#8722; 4 &#8212; the vertex form as a picture.'),
    'step-solve': u('step-solve', 'Step 7: solving, frozen',
      'The completed square turned into roots: (x+3)&#178; = 4, so x = &#8722;3 &#177; 2 &#8212; the parabola&#8217;s symmetry made algebraic.'),
    'ps-basic': u('ps-basic', 'x&#178; + 6x + 5, frozen at the gap',
      'The reference preset: all integers, gap 4 a perfect square, roots &#8722;1 and &#8722;5 whole. Maximum legibility.'),
    'ps-factored': u('ps-factored', '2x&#178; + 8x + 3, frozen at the gap',
      'The factor of 2 ripples through: working middle term 4, half 2, and a fractional constant 1.5 in the corner.'),
    'ps-negative-b': u('ps-negative-b', 'x&#178; &#8722; 4x + 1, frozen at the gap',
      'Negative b lives in the labels (&#8722;2x strips), not the geometry &#8212; and resurfaces as (x &#8722; 2)&#178; in the result.'),
    'ps-odd-b': u('ps-odd-b', 'x&#178; + 5x + 2, frozen at the gap',
      'The odd middle coefficient: strips of width 2.5, corner 6.25 &#8212; the halving trick indifferent to fractions.'),
    'ps-triple': u('ps-triple', '3x&#178; + 12x + 7, frozen at the gap',
      'Both complications at once: factor 3 out, constant 7/3 in &#8212; leaving the thinnest red sliver of the five presets.'),
  };

  // Per-state panel explanations (Line 1). Rendered under the tool's diagram
  // caption through processContent — $math$ and same-page !# anchors work.
  // The step entry and the preset entry can both be active.
  const explanations = {
    'step-start': `Terms are areas: $x^2$ a square, $bx$ a rectangle, $c$ a block — and the whole method is rearrangement without loss. [Learn more about the starting equation](!#the-starting-equation) · [All steps](!#the-geometric-diagram)`,
    'step-factor': `The construction needs a monic square, so $a$ is factored out first and restored at the end — halving happens after dividing. [Learn more about the factor-out step](!#factoring-out-the-leading-coefficient) · [All steps](!#the-geometric-diagram)`,
    'step-square': `One blue square, sides $x$: the goal is to grow it into a larger square symmetrically. [Learn more about placing the square](!#placing-the-x-square) · [All steps](!#the-geometric-diagram)`,
    'step-split': `Cutting $bx$ in half is where the square gets completed conceptually — only an even split extends both sides equally. [Learn more about the split](!#splitting-the-bx-rectangle) · [All steps](!#the-geometric-diagram)`,
    'step-corner': `The corner needs $(b/2)^2$; the constant may fall short, overflow, or fit exactly — measuring that is the whole point. [Learn more about the corner](!#the-constant-in-the-corner) · [All steps](!#the-geometric-diagram)`,
    'step-gap': `The red gap is the number the method computes: the expression equals the completed square minus the gap. [Learn more about the gap](!#the-gap-in-the-corner) · [All steps](!#the-geometric-diagram)`,
    'step-vertex': `The dimension bars read the side as $x + b/2$, so the vertex form is what the figure literally says. [Learn more about the vertex form](!#reading-off-the-vertex-form) · [All steps](!#the-geometric-diagram)`,
    'step-solve': `Two lines of algebra on the vertex form give $x = h \\pm \\sqrt{-k/a}$ — run on general coefficients, this derives the quadratic formula. [Learn more about solving](!#solving-for-x) · [All steps](!#the-geometric-diagram)`,
    'ps-basic': `The all-integer reference: gap $4$, roots $-1$ and $-5$, factoring cross-check available. [Learn more about the default quadratic](!#the-default-quadratic) · [All presets](!#presets)`,
    'ps-factored': `Factoring out $2$ makes the working constant fractional — and the final step must remember to multiply back. [Learn more about this preset](!#a-leading-coefficient-of-two) · [All presets](!#presets)`,
    'ps-negative-b': `The sign lives in the labels, not the lengths — and the roots go irrational: $2 \\pm \\sqrt{3}$. [Learn more about the negative middle term](!#the-negative-middle-term) · [All presets](!#presets)`,
    'ps-odd-b': `Half of $5$ is $2.5$, and the geometry never notices — the method is general, not a factoring shortcut. [Learn more about the fractional half](!#the-fractional-half) · [All presets](!#presets)`,
    'ps-triple': `Factor $3$ and a constant of $7/3$: the thinnest gap of the presets, and the same vertex as the coefficient-two case. [Learn more about this preset](!#a-leading-coefficient-of-three) · [All presets](!#presets)`,
  };

  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "What does completing the square mean?",
      answer: "Completing the square is a technique that rewrites a quadratic expression in the form ax squared plus bx plus c as a perfect square plus a constant: a times (x minus h) squared plus k. The resulting expression is in vertex form, which makes the vertex of the parabola at the point (h, k) immediately readable, and which can be used to solve the quadratic equation directly."
    },
    obj2: {
      question: "What is the formula for completing the square?",
      answer: "For a monic quadratic x squared plus bx plus c, add and subtract (b divided by 2) squared. This produces (x plus b over 2) squared plus c minus (b squared over 4). For a non-monic quadratic with leading coefficient a not equal to 1, first factor a out of the x squared and x terms, complete the square inside the parentheses, then redistribute. The constant adjustment is c minus b squared over 4 a."
    },
    obj3: {
      question: "How do you complete the square when the leading coefficient is not 1?",
      answer: "Factor the leading coefficient a out of the x squared and x terms first, leaving the constant outside. This produces a times (x squared plus (b over a) times x) plus c. Inside the parentheses you now have a monic expression, so apply the standard (half of the coefficient of x) squared rule. After completing the square inside, distribute the factor a back through and combine constants."
    },
    obj4: {
      question: "How does completing the square give the vertex form of a parabola?",
      answer: "Completing the square turns ax squared plus bx plus c into a times (x minus h) squared plus k, where h equals minus b over 2 a and k equals c minus b squared over 4 a. This is exactly the vertex form. The point (h, k) is the vertex of the parabola: a minimum when a is positive, a maximum when a is negative. The axis of symmetry is the vertical line x equals h."
    },
    obj5: {
      question: "When should I use completing the square instead of the quadratic formula?",
      answer: "Use completing the square when you need the vertex form for graphing, when you want to find the maximum or minimum of a quadratic, or when you are deriving the quadratic formula itself. Use the quadratic formula when you only need the roots and the coefficients are unwieldy. Both methods always work; completing the square gives more structural information, the quadratic formula is faster for just numerical roots."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Completing the Square Calculator",
      "description": "Interactive tool that completes the square on any quadratic ax^2 + bx + c with a step-by-step animation, geometric construction, and live vertex form output.",
      "url": "https://www.learnmathclass.com/algebra/visual-tools/completing-square",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Three coefficient inputs for a, b, and c in the standard form ax^2 + bx + c = 0",
        "Five preset quadratics covering monic, non-monic, fractional, and negative coefficient cases",
        "Animated geometric construction that builds the perfect square piece by piece",
        "Step-by-step solution panel with every step rendered and the current one highlighted",
        "Animation controls including step forward, step back, autoplay, restart, and clickable progress pips",
        "Live vertex form output with the vertex coordinates highlighted",
        "Click-to-jump navigation that lets you scrub between stages of the construction"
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
      "keywords": "completing the square, completing the square calculator, complete the square, complete the square calculator, vertex form calculator, quadratic to vertex form, completing the square method, completing the square step by step, visual completing the square, (b/2)^2 formula, quadratic vertex form, completing the square examples, solve quadratic by completing the square, geometric completing the square, perfect square trinomial calculator"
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
          "name": "Completing the Square Calculator",
          "item": "https://www.learnmathclass.com/algebra/visual-tools/completing-square"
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
    'Type $a$, $b$ and $c$ into the three boxes of $ax^2 + bx + c = 0$; the diagram and the step list update at once and return to step 1. [Learn more about entering coefficients](!#entering-coefficients)',
    'Tap a preset under **Try a preset** to load one of five quadratics, from the default $x^2 + 6x + 5$ to $3x^2 + 12x + 7$. [Learn more about the presets](!#presets)',
    'Watch the **Geometric Picture**: the $x^2$ square, the $bx$ strips and the constant block are rearranged stage by stage, and a red block marks the gap in the corner. [Learn more about the geometric diagram](!#the-geometric-diagram)',
    'Press **Next →** and **← Back** to move one step, **▶ Play** to advance automatically, **↺ Restart** to return to step 1, or tap a progress pip to jump. [Learn more about the animation controls](!#animation-controls)',
    'Tap any card in **Step-by-step solution** to jump the diagram to that step; the current card is highlighted and the others fade. [Learn more about the step-by-step panel](!#the-step-by-step-panel)',
    'Read the **Vertex form** box at the bottom of the step list: $y = a(x - h)^2 + k$ with the vertex $(h, k)$, at full strength on the last step. [Learn more about the vertex form box](!#the-vertex-form-box)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real CompletingTheSquare tool
     (opens on x² + 6x + 5, step 1). Number inputs in DOM order: 0 = a, 1 = b, 2 = c.
     Presets by label; animation buttons '← Back', 'Next →', '▶ Play', '↺ Restart';
     step cards '.cts-step' (nth = step - 1). Any coefficient change
     resets to step 1. ▶ Play is timed and not driven. The left card (height 100vh − 40px) scrolls
     internally and its animation row sits below the fold, which the player cannot scroll to,
     so Back / Next / Restart / pips are not driven. */
  const demos = {
    'entering-coefficients': {
      title: 'Typing a, b and c',
      script: [
        { say: `TYPE c → 9
x² + 6x + 9: corner exactly fills.
Vertex form y = (x + 3)² + 0.` },
        { set: { css: 'input[type="number"]', nth: 2 }, value: '9' },
        { wait: 2800 },
        { say: `TYPE c → 12
Constant overflows the 3 × 3 corner.
Excess of 3: y = (x + 3)² + 3.` },
        { set: { css: 'input[type="number"]', nth: 2 }, value: '12' },
        { wait: 2800 },
        { say: `TYPE b → 4
Half of 4 is 2. Corner 2 × 2 = 4.
Excess of 8: y = (x + 2)² + 8.` },
        { set: { css: 'input[type="number"]', nth: 1 }, value: '4' },
        { wait: 2800 },
        { say: `TYPE a → 2
New step 2: Factor out 2.
y = 2(x + 1)² + 10.` },
        { set: { css: 'input[type="number"]', nth: 0 }, value: '2' },
        { wait: 2800 },
      ],
    },
    'presets': {
      title: 'Five presets',
      script: [
        { say: `TAP 2x² + 8x + 3
Extra step 2: Factor out 2.
y = 2(x + 2)² − 5.` },
        { click: { button: '2x² + 8x + 3', exact: true } },
        { wait: 2800 },
        { say: `TAP x² − 4x + 1
Half of −4 is −2.
Sign shows in y = (x − 2)² − 3.` },
        { click: { button: 'x² − 4x + 1', exact: true } },
        { wait: 2800 },
        { say: `TAP x² + 5x + 2
Half of 5 is 2.5. Corner 6.25.
Gap of 4.25.` },
        { click: { button: 'x² + 5x + 2', exact: true } },
        { wait: 2800 },
        { say: `TAP 3x² + 12x + 7
Factor out 3. Gap of 1.6667.
Vertex (−2, −5), same as 2x² + 8x + 3.` },
        { click: { button: '3x² + 12x + 7', exact: true } },
        { wait: 3000 },
        { say: `TAP x² + 6x + 5
Default back. Gap of 4.
y = (x + 3)² − 4.` },
        { click: { button: 'x² + 6x + 5', exact: true } },
        { wait: 2600 },
      ],
    },
    'the-step-by-step-panel': {
      title: 'Jumping from the step list',
      script: [
        { say: `TAP step 3 card
Split the 6x rectangle.
Two strips x × 3, right and below.`, at: 'bl' },
        { click: { css: '.cts-step', nth: 2 } },
        { wait: 2800 },
        { say: `TAP step 5 card
Gap of 4: red block in the corner.
9 − 5 = 4.`, at: 'bl' },
        { click: { css: '.cts-step', nth: 4 } },
        { wait: 2800 },
        { say: `TAP step 7 card
Solve for x: −1 or −5.
Vertex form box lights up.`, at: 'bl' },
        { click: { css: '.cts-step', nth: 6 } },
        { wait: 2800 },
        { say: `TAP step 4 card
Constant 5 into the corner.
Vertex form box fades.`, at: 'bl' },
        { click: { css: '.cts-step', nth: 3 } },
        { wait: 2600 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('algebra-completing-square'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      stateUnits,
      explanations,
      seoData: {
        title: "Completing the Square Calculator | Learn Math Class",
        description: "Complete the square for any quadratic ax^2 + bx + c. Watch the geometric square build step by step, then read off the vertex form and the solutions for x.",
        keywords: keyWords.join(", "),
        url: "/algebra/visual-tools/completing-square",
        name: "Completing the Square Calculator",
        hubDescription: "Enter any quadratic ax^2 + bx + c and watch the geometric square build piece by piece — the x^2 block, two (b/2)·x strips, and the corner that completes the square. Click through the steps or hit play to see the vertex form derived visually.",
        category: "Equations",
        subCategory: "Quadratic",
        svg:`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" fill="none">
  <!-- x² block (top-left, large square) -->
  <rect x="20" y="20" width="120" height="120" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>
  <text x="80" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-style="italic" font-weight="700" fill="#1e3a5f">x²</text>

  <!-- (b/2)x strip (top-right) -->
  <rect x="140" y="20" width="40" height="120" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
  <text x="160" y="86" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-style="italic" font-weight="600" fill="#1e3a5f">
    <tspan>b</tspan>
    <tspan font-size="11" dy="-5">⁄</tspan>
    <tspan font-size="11" dy="5">2</tspan>
    <tspan dx="1">·x</tspan>
  </text>

  <!-- (b/2)x strip (bottom-left) -->
  <rect x="20" y="140" width="120" height="40" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
  <text x="80" y="166" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-style="italic" font-weight="600" fill="#1e3a5f">
    <tspan>b</tspan>
    <tspan font-size="11" dy="-5">⁄</tspan>
    <tspan font-size="11" dy="5">2</tspan>
    <tspan dx="1">·x</tspan>
  </text>

  <!-- (b/2)² corner block (bottom-right, completing the square) -->
  <rect x="140" y="140" width="40" height="40" fill="#d1fae5" stroke="#059669" stroke-width="2.5"/>
  <text x="160" y="166" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#065f46">
    <tspan>(</tspan>
    <tspan font-style="italic">b</tspan>
    <tspan font-size="11" dy="-5">⁄</tspan>
    <tspan font-size="11" dy="5">2</tspan>
    <tspan dx="1">)²</tspan>
  </text>
</svg>`
      },

    }
  }
}

export default function CompletingTheSquareCalculator({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, stateUnits, explanations}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <CompletingTheSquare explanations={explanations}/>
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  // Helper rows: plain section / per-state section carrying its frozen unit
  // as [content, unit, after].
  const plain = (obj, id) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [sectionsContent[obj].content]
  })
  const stateRow = (obj, id, unitKey) => ({
    id,
    title: sectionsContent[obj].title,
    link: sectionsContent[obj].link,
    content: [
      sectionsContent[obj].content,
      <div key={`u-${unitKey}`} dangerouslySetInnerHTML={{ __html: stateUnits[unitKey] }} />,
      sectionsContent[obj].after,
    ]
  })

  const genericSections = [
    plain('obj0', 'key-terms'),
    plain('obj1', 'getting-started'),
    withDemo(plain('obj2', 'entering-coefficients')),

    withDemo(plain('obj3', 'presets')),
    stateRow('obj19', 'the-default-quadratic', 'ps-basic'),
    stateRow('obj20', 'a-leading-coefficient-of-two', 'ps-factored'),
    stateRow('obj21', 'the-negative-middle-term', 'ps-negative-b'),
    stateRow('obj22', 'the-fractional-half', 'ps-odd-b'),
    stateRow('obj23', 'a-leading-coefficient-of-three', 'ps-triple'),

    plain('obj4', 'the-geometric-diagram'),
    stateRow('obj11', 'the-starting-equation', 'step-start'),
    stateRow('obj12', 'factoring-out-the-leading-coefficient', 'step-factor'),
    stateRow('obj13', 'placing-the-x-square', 'step-square'),
    stateRow('obj14', 'splitting-the-bx-rectangle', 'step-split'),
    stateRow('obj15', 'the-constant-in-the-corner', 'step-corner'),
    stateRow('obj16', 'the-gap-in-the-corner', 'step-gap'),
    stateRow('obj17', 'reading-off-the-vertex-form', 'step-vertex'),
    stateRow('obj18', 'solving-for-x', 'step-solve'),

    withDemo(plain('obj5', 'the-step-by-step-panel')),
    plain('obj6', 'animation-controls'),
    plain('obj7', 'the-vertex-form-box'),
    plain('obj8', 'what-is-completing-the-square'),
    plain('obj9', 'the-b-2-squared-step'),
    plain('obj10', 'related-concepts'),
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Completing the Square</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
      <br/>
      <CompletingTheSquare explanations={explanations}/>
      <ToolLinks url="/algebra/visual-tools/completing-square" style={{ maxWidth: 1180, margin: '14px auto' }} />
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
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