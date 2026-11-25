// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
// import React from 'react'
// import '../../../../pages/pages.css'
// import Head from 'next/head'
// import PolarRectangularConverter from '../../../../app/components/calculators/complex-numbers/PolarRectangularConverter'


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
//         title: "Polar-Rectangular Converter | Learn Math Class",
//         description: "Metadescription",
//         keywords: keyWords.join(", "),
//         url: "/complex-numbers/visual-tools/polar-rectangular",
//          name: "name"
//       },
        
//        }
//     }
//    }

// export default function PageTemplate({seoData,sectionsContent , introContent}) {

    
//   const genericSections=[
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Polar-Rectangular Converter</h1>
//    <br/>
//    <PolarRectangularConverter/>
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
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import PolarRectangularConverter from '../../../../app/components/calculators/complex-numbers/PolarRectangularConverter'
import SiblingsNav from '../../../../app/components/SiblingsNav'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import polarRectangularDiagrams from '../../../../app/components/calculators/complex-numbers/polarRectangularDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'

export async function getStaticProps(){

  const keyWords = [
    "polar to rectangular converter",
    "rectangular to polar converter",
    "complex number converter",
    "polar form complex numbers",
    "rectangular form complex numbers",
    "a+bi to polar form",
    "modulus and argument calculator",
    "complex number polar rectangular",
    "convert complex number forms",
    "complex plane converter",
    "r theta to a+bi",
    "complex number modulus calculator",
    "argument of complex number",
    "polar rectangular interactive",
    "complex number form conversion"
  ]

    const sectionsContent={

    obj1:{
      title:`Getting Started — Drag, Type, or Pick a Preset`,
      content:`There are three ways to set a [complex number](!/complex-numbers/algebraic-form#1) in this converter. Drag the blue point anywhere on the [complex plane](!/complex-numbers/geometric-representation#1) and both the rectangular and polar panels update instantly. Type values directly into the $a$ and $b$ fields (rectangular) or the $r$ and $\\theta$ fields (polar) — the other form recalculates automatically. Or click one of six preset buttons below the plane: $3 + 2i$, $-4 + 3i$, $5i$, $-6$, $5 - 5i$, and $-3 - 4i$.

Each preset places the point in a different region of the complex plane, producing a distinct triangle configuration, and each has a dedicated section below with the tool frozen on it: [3 + 2i](!#quadrant-i-baseline-3-2i), [−4 + 3i](!#quadrant-ii-4-3i), [5i](!#on-the-imaginary-axis-5i), [−6](!#on-the-negative-real-axis-6), [5 − 5i](!#equal-component-states-and-special-angles), and [−3 − 4i](!#quadrant-iii-3-4i). The **Random** button generates an arbitrary point within the $\\pm 10$ range. All inputs are clamped to $\\pm 10$ — if you type a value outside this range, a warning message appears briefly and the value snaps to the nearest limit.`,
      before:``,
      after:``,
      link:'',
    },
    obj2:{
      title:`Points in All Four Quadrants`,
      content:`Each quadrant of the complex plane produces a different triangle orientation and a different sign combination for the rectangular components.

**Quadrant I** ($a > 0$, $b > 0$): click $3 + 2i$. The green horizontal leg points right, the red vertical leg points up, and the angle $\\theta$ is positive between $0°$ and $90°$. Both the [real and imaginary parts](!/complex-numbers/algebraic-form#21) are positive — this is the [baseline configuration](!#quadrant-i-baseline-3-2i).

**Quadrant II** ($a < 0$, $b > 0$): click $-4 + 3i$. The green leg extends left of the imaginary axis while the red leg still points up. The angle is [between 90° and 180°](!#quadrant-ii-4-3i).

**Quadrant III** ($a < 0$, $b < 0$): click $-3 - 4i$. Both legs point in negative directions — the triangle sits below and to the left of the origin. The angle is [negative, between −90° and −180°](!#quadrant-iii-3-4i).

**Quadrant IV** ($a > 0$, $b < 0$): click $5 - 5i$. The green leg points right while the red leg drops below the real axis. The angle is negative, between $0°$ and $-90°$ — this preset is also the [equal-component special case](!#equal-component-states-and-special-angles).

Each configuration is a unique visual snapshot showing how the signs of $a$ and $b$ determine the quadrant and how $\\theta$ changes accordingly.`,
      before:``,
      after:``,
      link:'',
    },

    obj3:{
      title:`Degenerate Cases — Points on the Axes`,
      content:`When the point lies exactly on an axis, one component is zero and the triangle collapses into a line segment.

Click [5i](!#on-the-imaginary-axis-5i) to place the point on the positive imaginary axis. Here $a = 0$ and $b = 5$, so the green horizontal leg vanishes entirely. Only the red vertical segment remains. The modulus equals the [imaginary part](!/complex-numbers/algebraic-form#22) ($r = 5$) and the angle is exactly $90°$. There is no right-angle marker because there is no triangle — just a vertical line from the origin.

Click [−6](!#on-the-negative-real-axis-6) to place the point on the negative real axis. Now $b = 0$, the red vertical leg disappears, and only the green horizontal segment remains. The modulus is $6$ and the angle is $180°$.

These axis-aligned states also demonstrate how the atan2 function handles special cases: $\\text{atan2}(0, -6) = 180°$ and $\\text{atan2}(5, 0) = 90°$. Dragging the point along an axis lets you watch the triangle appear and disappear as the perpendicular component passes through zero.`,
      before:``,
      after:``,
      link:'',
    },

    obj4:{
      title:`Equal-Component States and Special Angles`,
      content:`Click $5 - 5i$ to see a point where $|a| = |b|$. The right triangle becomes isosceles — both legs have the same length, and the angle is exactly $-45°$ (or equivalently $-\\frac{\\pi}{4}$ radians). The [modulus](!/complex-numbers/absolute-value#1) is $r = \\sqrt{25 + 25} = \\sqrt{50} \\approx 7.07$.

This is one of the cleanest illustrations of a $45°$ reference angle. Try typing $a = 5$, $b = 5$ to get the mirror image in Quadrant I at $\\theta = 45°$.

Other special angles are easy to produce. Setting $a = 5$, $b = 5\\sqrt{3} \\approx 8.66$ gives $\\theta = 60°$. Setting $a = 5\\sqrt{3} \\approx 8.66$, $b = 5$ gives $\\theta = 30°$. Each of these reference-angle triangles has a distinctive shape — tall and narrow for $60°$, wide and flat for $30°$, and perfectly balanced for $45°$.

The dashed modulus circle also changes radius with each configuration, giving a visual sense of how the same modulus can map to different $a$ and $b$ combinations at different angles.`,
      before:``,
      after:`The frozen isosceles frame makes the equal-legs claim checkable at a glance: both side labels read $5$, the right-angle marker sits at the corner, and the orange arc stops at exactly one-eighth of a turn below the axis. In radians the polar panel reports the symbolic $-\\frac{\\pi}{4}$ rather than a decimal — one of the special values the [polar form panel](!#using-the-polar-form-panel) recognizes.

Equal components are the boundary between "wide" and "tall" triangles: the moment $|b|$ overtakes $|a|$, the reference angle passes $45°$. Watching the triangle cross that boundary as you drag is the fastest way to build intuition for which of the [quadrant configurations](!#points-in-all-four-quadrants) you are in.`,
      link:'',
    },

    obj5:{
      title:`Using the Rectangular Form Panel`,
      content:`The **Rectangular Form** section on the right shows the formula $z = a + bi$ and provides two input fields for $a$ (real part) and $b$ (imaginary part). Both accept values from $-10$ to $10$ in steps of $0.1$.

Type a value into either field and the entire visualization updates: the point moves on the plane, the triangle redraws, and the polar panel recalculates $r$ and $\\theta$. Below the inputs, the result line displays the complex number in standard notation — for example, $3 + 2i$ or $-4 - 3i$.

The rectangular form is most natural for [addition and subtraction](!/complex-numbers/visual-tools/addition-subtraction). If you want to add two complex numbers, you simply add their real parts and their imaginary parts separately. This panel makes it easy to set precise integer or decimal coordinates and see how they translate into polar terms.

If you enter a value outside the $\\pm 10$ range, a red warning message appears: "Values are limited to ±10. Input was clamped." The message fades after a few seconds and the value is adjusted to the nearest boundary.`,
      before:``,
      after:``,
      link:'',
    },

    obj6:{
      title:`Using the Polar Form Panel`,
      content:`The **Polar Form** section displays $z = re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$ and provides input fields for $r$ (modulus, from $0$ to about $14.14$) and $\\theta$ (argument, in degrees from $-180°$ to $180°$).

Type a new $r$ value and the point moves outward or inward along the current angle direction. The dashed circle on the plane resizes to match. Type a new $\\theta$ and the point rotates around the origin at the current distance. Both rectangular inputs update automatically.

The result line shows $r$ and $\\theta$ in both degrees and radians. When the angle matches a well-known fraction of $\\pi$ — such as $30°$, $45°$, $60°$, $90°$, or $180°$ — the radian display uses the symbolic form (e.g., $\\frac{\\pi}{4}$) instead of a decimal approximation.

The polar form is most natural for multiplication, division, and powers. Multiplying two complex numbers in polar form means multiplying their moduli and adding their [arguments](!/complex-numbers/trigonometric-form#3). This panel lets you experiment with different $r$ and $\\theta$ combinations and see the corresponding rectangular result.`,
      before:``,
      after:``,
      link:'',
    },

    obj7:{
      title:`Live Conversion Formulas`,
      content:`The **Conversion Formulas** panel shows both directions of conversion with the current values substituted in, step by step.

**Rectangular → Polar** displays two lines:

$r = \\sqrt{a^2 + b^2}$ — the Pythagorean theorem applied to the right triangle. The panel substitutes the current $a$ and $b$, computes $a^2 + b^2$, and shows the final $r$ value.

$\\theta = \\text{atan2}(b, a)$ — the two-argument arctangent that correctly handles all four quadrants. The result appears in degrees.

**Polar → Rectangular** displays two lines:

$a = r\\cos\\theta$ — the horizontal projection. The panel substitutes the current $r$ and $\\theta$ and shows the computed $a$.

$b = r\\sin\\theta$ — the vertical projection. Same substitution, showing the computed $b$.

As you drag the point or change any input, every number in this panel updates in real time. This makes it a live worked example — you can see the formulas at work for any configuration, not just textbook values.`,
      before:``,
      after:``,
      link:'',
    },

    obj8:{
      title:`Rectangular to Polar Conversion`,
      content:`Converting from rectangular form $z = a + bi$ to polar form $z = re^{i\\theta}$ requires two calculations.

The **modulus** $r$ is the distance from the origin to the point $(a, b)$:

$$r = |z| = \\sqrt{a^2 + b^2}$$

The **argument** $\\theta$ is the angle measured counterclockwise from the positive real axis:

$$\\theta = \\text{atan2}(b, a)$$

The atan2 function is essential because the ordinary arctangent $\\tan^{-1}(b/a)$ only returns values in $(-90°, 90°)$ and cannot distinguish between Quadrants I and III or between Quadrants II and IV. The atan2 function uses the signs of both $a$ and $b$ to place $\\theta$ in the correct quadrant, returning values in $(-180°, 180°]$.

For example, $z = -3 - 4i$ gives $r = \\sqrt{9 + 16} = 5$ and $\\theta = \\text{atan2}(-4, -3) \\approx -126.87°$. The negative angle indicates the point is below the real axis in Quadrant III.`,
      before:``,
      after:``,
      link:'',
    },

    obj9:{
      title:`Polar to Rectangular Conversion`,
      content:`Converting from polar form $z = re^{i\\theta}$ back to rectangular form $z = a + bi$ uses basic trigonometry.

$$a = r\\cos\\theta \\qquad b = r\\sin\\theta$$

The cosine projection gives the real part (horizontal component) and the sine projection gives the imaginary part (vertical component). These are exactly the legs of the right triangle shown in the visualization.

For example, given $r = 5$ and $\\theta = 53.13°$: $a = 5\\cos(53.13°) \\approx 3$ and $b = 5\\sin(53.13°) \\approx 4$, so $z = 3 + 4i$.

This conversion is a direct application of **Euler's formula**: $re^{i\\theta} = r(\\cos\\theta + i\\sin\\theta) = r\\cos\\theta + ir\\sin\\theta = a + bi$.

In the explorer, try setting $r = 5$ and gradually changing $\\theta$ from $0°$ to $360°$. The point traces a circle of radius 5, and the rectangular components oscillate as $a = 5\\cos\\theta$ and $b = 5\\sin\\theta$ — producing cosine and sine waves as functions of the angle.`,
      before:``,
      after:``,
      link:'',
    },

    obj10:{
      title:`When to Use Each Form`,
      content:`Rectangular and polar form are two representations of the same complex number. Choosing the right form simplifies the operation you need to perform.

**Use rectangular form** ($a + bi$) for addition and subtraction. To add $z_1 + z_2$, simply add the real parts and the imaginary parts: $(a_1 + a_2) + (b_1 + b_2)i$. This is straightforward because addition works component-wise.

**Use polar form** ($re^{i\\theta}$) for multiplication, division, and powers. To multiply $z_1 \\cdot z_2$, multiply the moduli and add the arguments: $r_1 r_2 \\cdot e^{i(\\theta_1 + \\theta_2)}$. To divide, divide moduli and subtract arguments. To raise to a power, use **De Moivre's theorem**: $(re^{i\\theta})^n = r^n e^{in\\theta}$.

This converter lets you work in whichever form is convenient and instantly see the other. Enter an addition problem in rectangular form, read off the result, then switch to polar form for a follow-up multiplication — all without manual conversion.`,
      before:``,
      after:``,
      link:'',
    },

//     obj11:{
//       title:`Related Concepts and Tools`,
//       content:`Polar-rectangular conversion connects to many areas of complex number mathematics. Explore these related pages for deeper coverage.

// **Euler's Formula Explorer** — interactive visualization of $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, the identity that bridges polar and exponential notation.

// **Complex Number Explorer** — a general-purpose tool for plotting, adding, multiplying, and exploring complex numbers on the plane.

// **Complex Numbers** — foundational theory covering the imaginary unit $i$, rectangular form, and algebraic operations.

// **Powers of i Calculator** — compute $i^n$ for any integer using the mod 4 cycle, closely related to rotation on the unit circle.

// **De Moivre's Theorem** — extends polar-form exponentiation to arbitrary powers: $(r(\\cos\\theta + i\\sin\\theta))^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta))$.

// **Trigonometric Identities** — the cosine and sine functions used in conversion are deeply connected to angle-sum, double-angle, and other trig identities.`,
//       before:``,
//       after:``,
//       link:'',
//     },

obj11:{
  title:`Related Concepts and Tools`,
  content:`Polar and rectangular are two languages for the same point. The tools below each connect to one or both of those languages.

[Euler's Formula Explorer](!/complex-numbers/visual-tools/euler-formula) — the theoretical backbone of polar form. Euler's identity $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ is precisely why polar form is written $re^{i\\theta}$ — drag $\\theta$ along the unit circle and watch the rectangular components $\\cos\\theta$ and $\\sin\\theta$ emerge directly.

[Multiplication Visualizer](!/complex-numbers/visual-tools/multiplication) — the main reason polar form exists. In rectangular form, multiplying two complex numbers requires expanding brackets; in polar form it reduces to multiplying moduli and adding angles. Use this tool after converting to polar to see why.

[Division Visualizer](!/complex-numbers/visual-tools/division) — the inverse of multiplication: moduli divide and angles subtract. Again, polar form makes this geometric and immediate in a way rectangular form cannot.

[De Moivre's Theorem Visualizer](!/complex-numbers/visual-tools/demoivre-visualizer) — takes polar form one step further. $(re^{i\\theta})^n = r^n e^{in\\theta}$ raises the modulus to a power and multiplies the angle — a direct consequence of the polar representation you see in this converter.

[Complex Number Explorer](!/complex-numbers/visual-tools/complex-explorer) — a general-purpose tool for plotting and manipulating complex numbers. Useful for verifying that a polar conversion lands where you expect on the plane.

[Complex Conjugate Explorer](!/complex-numbers/visual-tools/complex-conjugate) — conjugation is the cleanest thing polar form does: same $r$, negated $\\theta$.

[Distance & Midpoint Tool](!/complex-numbers/visual-tools/distance-midpoint) — distance is the modulus of a difference, so converting to polar form reads it off directly as $r$.

[Powers of i Calculator](!/complex-numbers/visual-tools/i-powers) — $i$ is the point $r = 1$, $\\theta = 90°$, which is why its powers march around the circle in quarter turns.`,
  before:``,
  after:``,
  link:'',
},

    obj12:{
      title:`On the Imaginary Axis: 5i`,
      content:`The preset $5i$ is pure imaginary: $a = 0$, and the whole number lives on the vertical axis.`,
      before:``,
      after:`With no horizontal component, the conversion becomes trivial in one direction and instructive in the other: $r = \\sqrt{0^2 + 5^2} = 5$ and $\\theta = \\text{atan2}(5, 0) = 90°$ exactly. Going back, $a = 5\\cos(90°) = 0$ — the cosine of a right angle is what keeps the point pinned to the axis, as the [polar-to-rectangular formulas](!#polar-to-rectangular-conversion) spell out.

Notice that $5i$ shares its dashed modulus circle with two other presets: $-4+3i$ and $-3-4i$ all have $r = 5$. Load the three in turn and only the orange arc moves — one circle, three angles, three different numbers. That is polar form's whole message: $r$ and $\\theta$ are independent coordinates.

The mirror case on the horizontal axis is [−6](!#on-the-negative-real-axis-6), where the sine rather than the cosine does the vanishing.`,
      link:'',
    },

    obj13:{
      title:`On the Negative Real Axis: −6`,
      content:`The preset $-6$ is an ordinary negative real number — and polar form has an opinion about the minus sign: the modulus refuses to carry it.`,
      before:``,
      after:`Polar form always keeps $r \\geq 0$, so the negativity moves into the angle: $-6 = 6 \\cdot e^{i \\cdot 180°}$. The frozen frame shows the consequence — the orange arc sweeps a full half-turn from the positive axis to reach a point that rectangular form describes with a single sign.

This is also the boundary case of the argument convention. The tool reports angles in $(-180°, 180°]$, and $\\text{atan2}(0, -6) = 180°$ sits exactly on the seam — a hair above the axis would read $+179.9°$, a hair below $-179.9°$. The [rectangular-to-polar section](!#rectangular-to-polar-conversion) explains why atan2, not plain arctangent, handles this correctly.

Together with [5i](!#on-the-imaginary-axis-5i), this preset completes the pair of [axis degeneracies](!#degenerate-cases-points-on-the-axes): one where the triangle loses its base, one where it loses its height.`,
      link:'',
    },

    obj14:{
      title:`Quadrant I Baseline: 3 + 2i`,
      content:`The preset $3 + 2i$ is the converter's opening state: a right triangle with nothing negative in it, and every element of the display visible at once.`,
      before:``,
      after:`Both conversions can be read straight off the frozen frame. Rightward: $r = \\sqrt{3^2 + 2^2} = \\sqrt{13} \\approx 3.61$ and $\\theta = \\text{atan2}(2, 3) \\approx 33.7°$. Leftward: $3.61 \\cos(33.7°) \\approx 3$ and $3.61 \\sin(33.7°) \\approx 2$ — the round trip closes, as the [live conversion formulas](!#live-conversion-formulas) panel confirms on every drag.

Because all signs are positive, this is the one quadrant where naive $\\tan^{-1}(b/a)$ and atan2 agree — no correction needed. Every complication this page discusses starts when the point leaves this quadrant, beginning with [−4 + 3i](!#quadrant-ii-4-3i) next door.`,
      link:'',
    },

    obj15:{
      title:`Quadrant II: −4 + 3i`,
      content:`The preset $-4 + 3i$ crosses the imaginary axis: the real part turns negative, the triangle flips left, and the angle passes $90°$.`,
      before:``,
      after:`The modulus is a clean $5$ — the $3$–$4$–$5$ triangle mirrored into the second quadrant — and the argument is $\\theta = \\text{atan2}(3, -4) \\approx 143.1°$, which is $180° - 36.9°$: the reference angle measured back from the negative real axis.

This preset is the standard trap for the naive formula: $\\tan^{-1}(3/-4) \\approx -36.9°$, a fourth-quadrant answer for a second-quadrant point. The signs of $a$ and $b$ individually — not just their ratio — decide the quadrant, which is exactly the case for atan2 made in [rectangular to polar conversion](!#rectangular-to-polar-conversion).

Its double mirror is [−3 − 4i](!#quadrant-iii-3-4i): same digits, same modulus, opposite corner of the plane.`,
      link:'',
    },

    obj16:{
      title:`Quadrant III: −3 − 4i`,
      content:`The preset $-3 - 4i$ has both components negative — the quadrant where the sign convention for angles matters most.`,
      before:``,
      after:`The tool reports $\\theta = \\text{atan2}(-4, -3) \\approx -126.9°$, a **negative** angle measured clockwise from the positive real axis. The same direction could be written $+233.1°$; the converter's $(-180°, 180°]$ convention always picks the representative closer to zero, so points below the real axis always read negative — compare [Quadrant IV's](!#equal-component-states-and-special-angles) $-45°$.

Once again $r = 5$: this is the third preset on the radius-5 circle, with [−4 + 3i](!#quadrant-ii-4-3i) and [5i](!#on-the-imaginary-axis-5i). The frozen frame shows the triangle fully inverted — legs pointing left and down, the right-angle marker tucked into the corner at $(-3, 0)$ — yet built from the same two lengths as its Quadrant II mirror.`,
      link:'',
    },

    obj17:{
      title:`The Key Ideas Panel`,
      content:`The **Key Ideas** panel is the last box in the right column, under **Conversion Formulas**. It is a reading surface: only its links respond to a click.

**Four standing notes:**

- Navy dot: rectangular form $a + bi$ gives the horizontal and vertical components of the point.
- Blue dot: polar form $(r, \\theta)$ gives the same point as a distance from the origin and an angle from the positive real axis.
- Teal dot: the right triangle is the bridge between the two, with hypotenuse $r$, adjacent side $a = r\\cos\\theta$ and opposite side $b = r\\sin\\theta$.
- Orange dot: rectangular form suits addition and subtraction, polar form suits multiplication, division and powers, as in [when to use each form](!#when-to-use-each-form).

**A fifth note for the presets:**

When the point sits exactly on one of the six preset values ($3 + 2i$, $-4 + 3i$, $-3 - 4i$, $5 - 5i$, $5i$, $-6$), a fifth note appears at the bottom of the panel. It says what that position shows and ends with two links: one to the section for that preset further down this page and one to the [four quadrants](!#points-in-all-four-quadrants) or the [axis cases](!#degenerate-cases-points-on-the-axes).

The note appears whether the value came from a preset button, typed values or a drag, and it disappears as soon as the point moves off the preset. Values that match no preset, including most **Random** results, show only the four standing notes.`,
      before:``,
      after:``,
      link:'',
    },

  }


  const introContent = {
  id: "intro",
  title: "",
  content: ``
}

  const faqQuestions = {
    obj1: {
      question: "How do you convert rectangular form to polar form?",
      answer: "Compute the modulus r = √(a² + b²) using the Pythagorean theorem, then find the argument θ = atan2(b, a) to get the correct quadrant. The result is z = r·e^(iθ)."
    },
    obj2: {
      question: "How do you convert polar form to rectangular form?",
      answer: "Use the projections a = r cos θ for the real part and b = r sin θ for the imaginary part. The result is z = a + bi. This follows directly from Euler's formula."
    },
    obj3: {
      question: "What is the difference between rectangular and polar form?",
      answer: "Rectangular form z = a + bi describes a complex number by horizontal and vertical components. Polar form z = r·e^(iθ) describes the same number by distance from the origin (modulus r) and angle from the real axis (argument θ). They are equivalent representations."
    },
    obj4: {
      question: "Why use atan2 instead of arctan for the argument?",
      answer: "The ordinary arctan(b/a) only returns angles between −90° and 90° and fails when a = 0. The atan2(b, a) function uses the signs of both components to return the correct angle in all four quadrants, covering the full range from −180° to 180°."
    },
    obj5: {
      question: "When should I use polar form vs rectangular form?",
      answer: "Use rectangular form for addition and subtraction since these work component-wise. Use polar form for multiplication, division, and powers since moduli multiply and arguments add, making these operations much simpler."
    }
  }

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Polar-Rectangular Complex Number Converter",
      "description": "Interactive converter between rectangular (a+bi) and polar (r, θ) forms of complex numbers. Drag points, type values, and see live conversion formulas on the complex plane.",
      "url": "https://www.learnmathclass.com/complex-numbers/visual-tools/polar-rectangular",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Draggable point on the complex plane with live rectangular and polar readout",
        "Editable rectangular form inputs (a and b) with instant polar conversion",
        "Editable polar form inputs (r and θ) with instant rectangular conversion",
        "Live conversion formula panel showing step-by-step substitution both directions",
        "Color-coded right triangle with modulus, real, and imaginary components",
        "Six preset complex numbers plus a random generator",
        "Dashed modulus circle and orange angle arc visualization"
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
          "name": "Complex Numbers",
          "item": "https://www.learnmathclass.com/complex-numbers"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/complex-numbers/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Polar-Rectangular Converter",
          "item": "https://www.learnmathclass.com/complex-numbers/visual-tools/polar-rectangular"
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


  // Framed illustration units for the per-state sections (Line 1 v5): frozen
  // plane + attached picture-reading panel, one frame, no link (own page).
  const stateUnits = {
    qi: demoUnitFrame({ svg: polarRectangularDiagrams.qi, caption: 'z = 3 + 2i, frozen',
      text: 'The bridge triangle in its home orientation: teal leg a = 3, red leg b = 2, navy hypotenuse r = 3.61, and the orange &#952; arc opening 33.7° from the positive real axis.' }),
    qii: demoUnitFrame({ svg: polarRectangularDiagrams.qii, caption: 'z = &#8722;4 + 3i, frozen',
      text: 'The teal leg runs left and the &#952; arc sweeps past the imaginary axis to 143.1°, with r = 5 — the 3-4-5 triangle mirrored into the second quadrant.' }),
    qiii: demoUnitFrame({ svg: polarRectangularDiagrams.qiii, caption: 'z = &#8722;3 &#8722; 4i, frozen',
      text: 'Both legs point into negative territory and the arc sweeps clockwise to &#8722;126.9°: the same 3-4-5 triangle upside down, with r still 5.' }),
    qiv: demoUnitFrame({ svg: polarRectangularDiagrams.qiv, caption: 'z = 5 &#8722; 5i, frozen',
      text: 'An isosceles right triangle hanging below the axis: equal legs of 5, &#952; = &#8722;45° exactly, and the dashed modulus circle out at r = 5&#8730;2 &#8776; 7.07.' }),
    posImaginary: demoUnitFrame({ svg: polarRectangularDiagrams.posImaginary, caption: 'z = 5i, frozen',
      text: 'The triangle has collapsed to a single red vertical segment: a = 0, r = b = 5, &#952; = 90°. The dashed circle and quarter arc survive; the right-angle marker has nothing left to mark.' }),
    negReal: demoUnitFrame({ svg: polarRectangularDiagrams.negReal, caption: 'z = &#8722;6, frozen',
      text: 'A flat teal segment pointing left: b = 0, r = 6, and the orange arc sweeps a full half-turn to &#952; = 180° — the atan2 boundary case.' }),
  };

  // Per-state additions for the tool's Key Ideas panel, keyed by the preset
  // the current point matches (see PolarRectangularConverter).
  const explanations = {
    qi: 'The baseline triangle: legs 3 and 2, hypotenuse √13, every sign positive. [Learn more about Quadrant I](!#quadrant-i-baseline-3-2i) · [All four quadrants](!#points-in-all-four-quadrants)',
    qii: 'A negative real part pushes θ past 90° — atan2, not plain arctangent, keeps the quadrant straight. [Learn more about Quadrant II](!#quadrant-ii-4-3i) · [All four quadrants](!#points-in-all-four-quadrants)',
    qiii: 'Both parts negative: θ reads −126.9°, and r stays 5 regardless of signs. [Learn more about Quadrant III](!#quadrant-iii-3-4i) · [All four quadrants](!#points-in-all-four-quadrants)',
    qiv: 'Equal legs make the isosceles −45° triangle with r = 5√2. [Learn more about equal components](!#equal-component-states-and-special-angles) · [All four quadrants](!#points-in-all-four-quadrants)',
    posImaginary: 'On the imaginary axis the triangle collapses: r = b = 5 and θ = 90° exactly. [Learn more about 5i](!#on-the-imaginary-axis-5i) · [All axis cases](!#degenerate-cases-points-on-the-axes)',
    negReal: 'The 180° edge case: polar form keeps r positive and moves the minus sign into the angle. [Learn more about −6](!#on-the-negative-real-axis-6) · [All axis cases](!#degenerate-cases-points-on-the-axes)',
  };

  const instructions = [
    'Drag the point $z$ anywhere on the plane, or tap **Random** for an arbitrary point; every value stays within $\\pm 10$. [Learn more about getting started](!#getting-started-drag-type-or-pick-a-preset)',
    'The plane draws the right triangle from the origin: teal leg $a$, red leg $b$, hypotenuse $r$, the orange arc for $\\theta$ and the dashed modulus circle; the presets **3 + 2i**, **−4 + 3i** and **−3 − 4i** place it in different quadrants. [Learn more about the four quadrants](!#points-in-all-four-quadrants)',
    'The **5 − 5i** preset gives equal legs and an angle of exactly $-45°$. [Learn more about equal components](!#equal-component-states-and-special-angles)',
    'The **5i** and **−6** presets put the point on an axis, and the triangle collapses to a single leg. [Learn more about the axis cases](!#degenerate-cases-points-on-the-axes)',
    'The **Rectangular Form** panel takes $a$ and $b$; out-of-range entries are clamped to $\\pm 10$ with a short warning. [Learn more about the rectangular form panel](!#using-the-rectangular-form-panel)',
    'The **Polar Form** panel takes $r$ and $\\theta$ in degrees and reports the angle in degrees and radians. [Learn more about the polar form panel](!#using-the-polar-form-panel)',
    'The **Conversion Formulas** panel substitutes the current values into $r = \\sqrt{a^2 + b^2}$, $\\theta = \\text{atan2}(b, a)$, $a = r\\cos\\theta$ and $b = r\\sin\\theta$. [Learn more about the live formulas](!#live-conversion-formulas)',
    'The **Key Ideas** panel keeps four standing notes and adds a fifth when the point sits on a preset value. [Learn more about the Key Ideas panel](!#the-key-ideas-panel)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real PolarRectangularConverter
     (opens on z = 3 + 2i). Inputs: input[type=number] nth 0 = a, 1 = b (clamped to ±10),
     2 = r, 3 = θ in degrees. Presets by exact label. The point is circle.drag-point; it follows
     pointer moves only after a live pointerdown, so the drag is always the last step. */
  const demos = {
    'getting-started-drag-type-or-pick-a-preset': {
      title: 'Type, clamp, drag',
      script: [
        { say: `TYPE b = −5
z = 3 − 5i. Below the axis.
θ = −59.04°. r = 5.83.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 1 }, value: -5 },
        { wait: 2400 },
        { say: `TYPE a = 12
Limit ±10: a = 10.
z = 10 − 5i. r = 11.18.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 0 }, value: 12 },
        { wait: 2600 },
        { say: `TYPE b = 0
z = 10 on the real axis.
θ = 0°. Triangle flat.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 1 }, value: 0 },
        { wait: 2400 },
        { say: `DRAG the point straight up
a stays 10. b grows.
θ opens above 0°. Triangle back.`, at: 'tl' },
        { drag: 'circle.drag-point', dx: 0, dy: -100, ms: 1600 },
        { wait: 2600 },
      ],
    },
    'points-in-all-four-quadrants': {
      title: 'Six presets',
      script: [
        { say: `TAP −4 + 3i
Quadrant II. θ = 143.13°.
r = 5.`, at: 'tl' },
        { click: { button: '−4 + 3i', exact: true } },
        { wait: 2400 },
        { say: `TAP −3 − 4i
Quadrant III. θ = −126.87°.
Same r = 5.`, at: 'tl' },
        { click: { button: '−3 − 4i', exact: true } },
        { wait: 2400 },
        { say: `TAP 5 − 5i
Quadrant IV. Equal legs.
θ = −45° = −π/4 rad. r = 7.07.`, at: 'tl' },
        { click: { button: '5 − 5i', exact: true } },
        { wait: 2600 },
        { say: `TAP 5i
Imaginary axis. a = 0.
r = 5. θ = 90° = π/2 rad.`, at: 'tl' },
        { click: { button: '5i', exact: true } },
        { wait: 2400 },
        { say: `TAP −6
Negative real axis. b = 0.
r = 6. θ = 180° = π rad.`, at: 'tl' },
        { click: { button: '−6', exact: true } },
        { wait: 2600 },
      ],
    },
    'using-the-rectangular-form-panel': {
      title: 'Type a and b, read the formulas',
      script: [
        { say: `TYPE a = 4
z = 4 + 2i.
r = √(16 + 4) = 4.47. θ = 26.57°.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 0 }, value: 4 },
        { wait: 2600 },
        { say: `TYPE b = 3
z = 4 + 3i.
r = √(16 + 9) = 5. θ = 36.87°.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 1 }, value: 3 },
        { wait: 2600 },
        { say: `TYPE a = −4
z = −4 + 3i. Quadrant II.
atan2(3, −4) = 143.13°.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 0 }, value: -4 },
        { wait: 2600 },
        { say: `TYPE b = −3
z = −4 − 3i. Quadrant III.
θ = −143.13°. r still 5.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 1 }, value: -3 },
        { wait: 2600 },
        { say: `TYPE a = 0
z = −3i. On the axis.
θ = −90° = −π/2 rad.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 0 }, value: 0 },
        { wait: 2600 },
      ],
    },
    'using-the-polar-form-panel': {
      title: 'Type r and θ',
      script: [
        { say: `TYPE θ = 0
Point turns onto the real axis.
z = 3.60. Distance kept.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 3 }, value: 0 },
        { wait: 2400 },
        { say: `TYPE r = 8
Point slides out along 0°.
z = 8. Circle grows.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 2 }, value: 8 },
        { wait: 2400 },
        { say: `TYPE θ = 90
Quarter turn: z = 8i.
θ = 90° = π/2 rad.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 3 }, value: 90 },
        { wait: 2400 },
        { say: `TYPE θ = 180
Half turn: z = −8.
θ = π rad. r stays 8.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 3 }, value: 180 },
        { wait: 2400 },
        { say: `TYPE r = 3
Slides inward, same direction.
z = −3. θ still 180°.`, at: 'tl' },
        { set: { css: 'input[type="number"]', nth: 2 }, value: 3 },
        { wait: 2600 },
      ],
    },
  }

   return {
      props:{
      instructions,
      demos,
      relatedTools: getRelatedTools('polar-rectangular'),
         sectionsContent,
         introContent,
         faqQuestions,
         schemas,
         explanations,
         stateUnits,
          seoData: {
        title: "Polar-Rectangular Converter | Learn Math Class",
        description: "Convert complex numbers between rectangular (a+bi) and polar (r, θ) forms. Drag points on the complex plane, see live formulas, and explore all four quadrants.",
        keywords: keyWords.join(", "),
        url: "/complex-numbers/visual-tools/polar-rectangular",
        hubDescription: "Convert between rectangular form a + bi and polar form r·eⁱᶿ interactively. Drag a point on the Argand plane to see modulus, argument, and live conversion formulas update in real time, with the right triangle bridging both representations.",
        category: "Plane & Representation",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="48" x2="74" y2="48" stroke="#B5D4F4" stroke-width="0.9"/><line x1="34" y1="12" x2="34" y2="60" stroke="#B5D4F4" stroke-width="0.9"/><line x1="34" y1="48" x2="58" y2="48" stroke="#85B7EB" stroke-width="1.2" stroke-dasharray="2.5,2"/><line x1="58" y1="48" x2="58" y2="24" stroke="#97C459" stroke-width="1.2" stroke-dasharray="2.5,2"/><line x1="34" y1="48" x2="58" y2="24" stroke="#FAC775" stroke-width="1.9"/><path d="M 44 48 A 10 10 0 0 0 41.07 40.93" fill="none" stroke="#FAC775" stroke-width="1.2"/><circle cx="58" cy="24" r="3" fill="#FAC775" stroke="#854F0B" stroke-width="1.2"/><text x="46" y="34" font-family="Georgia,serif" font-size="6.5" fill="#FAC775" text-anchor="middle" font-style="italic">r</text><text x="45" y="45" font-family="Georgia,serif" font-size="5.5" fill="#FAC775" text-anchor="middle" font-style="italic">&#952;</text><rect x="3" y="63" width="32" height="13" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><text x="19" y="72" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">a + bi</text><rect x="45" y="63" width="32" height="13" rx="3" fill="#FAC775" stroke="#854F0B" stroke-width="1"/><text x="61" y="72" font-family="Georgia,serif" font-size="7" fill="#412402" text-anchor="middle" font-style="italic">r, &#952;</text><path d="M 37 67 L 43 67 M 41.5 65.5 L 43 67 L 41.5 68.5" fill="none" stroke="#E6F1FB" stroke-width="0.9"/><path d="M 43 72 L 37 72 M 38.5 70.5 L 37 72 L 38.5 73.5" fill="none" stroke="#E6F1FB" stroke-width="0.9"/></svg>`,
         name: "Polar-Rectangular Complex Number Converter"
      },
        
       }
    }
   }

export default function PageTemplate({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <PolarRectangularConverter explanations={explanations}/>
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


    
  const genericSections=[
    {
        id:'getting-started-drag-type-or-pick-a-preset',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          demo('getting-started-drag-type-or-pick-a-preset'),
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'points-in-all-four-quadrants',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          demo('points-in-all-four-quadrants'),
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'quadrant-i-baseline-3-2i',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <div key='u-qi' dangerouslySetInnerHTML={{ __html: stateUnits.qi }} />,
          sectionsContent.obj14.after,
        ]
    },
    {
        id:'quadrant-ii-4-3i',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <div key='u-qii' dangerouslySetInnerHTML={{ __html: stateUnits.qii }} />,
          sectionsContent.obj15.after,
        ]
    },
    {
        id:'quadrant-iii-3-4i',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <div key='u-qiii' dangerouslySetInnerHTML={{ __html: stateUnits.qiii }} />,
          sectionsContent.obj16.after,
        ]
    },
    {
        id:'equal-component-states-and-special-angles',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key='u-qiv' dangerouslySetInnerHTML={{ __html: stateUnits.qiv }} />,
          sectionsContent.obj4.after,
        ]
    },
    {
        id:'degenerate-cases-points-on-the-axes',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'on-the-imaginary-axis-5i',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <div key='u-posImaginary' dangerouslySetInnerHTML={{ __html: stateUnits.posImaginary }} />,
          sectionsContent.obj12.after,
        ]
    },
    {
        id:'on-the-negative-real-axis-6',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key='u-negReal' dangerouslySetInnerHTML={{ __html: stateUnits.negReal }} />,
          sectionsContent.obj13.after,
        ]
    },
    {
        id:'using-the-rectangular-form-panel',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          demo('using-the-rectangular-form-panel'),
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'using-the-polar-form-panel',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          demo('using-the-polar-form-panel'),
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'live-conversion-formulas',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'the-key-ideas-panel',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
        ]
    },
    {
        id:'rectangular-to-polar-conversion',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'polar-to-rectangular-conversion',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'when-to-use-each-form',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'related-concepts-and-tools',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Polar-Rectangular Converter</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
   <br/>
   <SiblingsNav maxWidth='100%'>
   <PolarRectangularConverter explanations={explanations}/>
   </SiblingsNav>
   <br/>
   <ToolLinks url={seoData.url} style={{ maxWidth: 1180, margin: '14px auto 24px' }} />
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   />
   <br/>
   <br/>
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