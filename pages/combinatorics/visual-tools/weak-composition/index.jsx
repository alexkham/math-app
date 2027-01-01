// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import WeakComposition from '../../../../app/components/combinatorics/new-visualizers/scenes/WeakComposition'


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
//         url: "/combinatorics/visual-tools/weak-composition",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Weak Composition</h1>
//    <br/>
//    <WeakComposition/>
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
import WeakComposition from '../../../../app/components/combinatorics/new-visualizers/scenes/WeakComposition'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import weakCompositionDiagrams from '@/app/components/combinatorics/new-visualizers/scenes/weakCompositionDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('combinatorics', ['weak-composition-short'])

  const keyWords = [
    'weak composition',
    'weak composition visualizer',
    'stars and bars',
    'stars and bars formula',
    'C(n+k-1, k-1) formula',
    'distributing identical items',
    'n identical items k bins',
    'compositions with empty parts',
    'non-negative integer solutions',
    'x1 + x2 + ... + xk = n',
    'multiset coefficient',
    'weak composition formula',
    'combinatorics stars and bars',
    'balls into bins identical',
    'how many ways to distribute candy'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Weak composition](!/combinatorics/definitions#weak_composition) — a distribution of $n$ [identical items](!/combinatorics/visual-tools/permutation-with-identical) into $k$ distinct bins where bins may be empty. Equivalently, the number of non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$. The count is $\\binom{n + k - 1}{k - 1}$.

**Stars and bars** — the visual encoding of this problem. Draw $n$ stars in a row and insert $k - 1$ bars among them to split them into $k$ groups. The count of arrangements is $\\binom{n + k - 1}{k - 1}$ because there are $n + k - 1$ total symbols and we choose $k - 1$ positions for the bars.

**Bin** — the run of cells between two adjacent bars in the strip, or before the first bar, or after the last. The number of items in bin $i$ is $x_i$.

**Strip** — the row of $n + k - 1$ cells where items (stars) and bars are placed. Each cell either holds one item or one bar.

**Composition tuple $(x_1, x_2, \\dots, x_k)$** — the encoded outcome: $x_i$ is the count of items in bin $i$, with $x_1 + x_2 + \\dots + x_k = n$ and each $x_i \\geq 0$.

[group](!/combinatorics/combinations#partition) — the family of [weak compositions](!/combinatorics/combinations#weak) with the same first-bin count. The completed section groups results by $x_1$; group sizes vary as $\\binom{n - j + k - 2}{k - 2}$ for $x_1 = j$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool opens with $n = 4$ identical items and $k = 3$ bins. The scene splits into three areas:

• A **holding row** at the top labeled *BARS TO PLACE (k − 1 = K)* showing the $k - 1$ bars waiting to be inserted.

• A **strip** in the middle labeled *STRIP (n + k − 1 = N+K-1 cells)* — a row of $n + k - 1$ cells, numbered $1$ to $n + k - 1$ above. The $n$ items (identical, rendered as red balls or letter A) are pre-placed in the cells from the start. The animation moves the bars from the holding row into specific cell positions.

• A **completed** section below, where every finished composition is filed under the row matching its $x_1$ value.

To run the visualization:

• Press **▶ Play** to auto-build all $\\binom{n + k - 1}{k - 1}$ weak compositions.

• Press **Step ▶** to drop one bar at a time.

• Press **◀** to step backward.

• Adjust the **Speed** slider.

The header shows the formula $C(n + k - 1, k - 1) = \\text{total}$ alongside a live status line like *$x_1 = j$: $k$ / size*.`,
      before: ``,
      after: `The frozen frame above is the opening position, and it reverses this section's usual casting: the **items** sit still — four identical red balls already in the strip — while the **bars** wait in the holding row above. The moving parts of a weak composition are the dividers, not the things being divided.

That inversion is the whole stars-and-bars insight in staging form: identical items carry no information, so all the choice lives in where the separators go. The bracket labels below the strip wait as question marks until the [bars land](!#the-strip-and-bars).`,
      link: '',
    },

    obj2: {
      title: `The Strip and Bars`,
      content: `The strip is where the stars-and-bars encoding plays out:

• **Numbered cells** $1$ through $n + k - 1$ across the top. The current cell where a bar lands highlights to mark its position.

• **Pre-placed items** (red balls or the letter A) sit in cells that aren't currently bar positions. Items are identical — same color, same size — because the scenario treats them as indistinguishable.

• **Bins are highlighted with alternating color bands** that cover only the cells inside each bin (not the bar cells). Bin 1 might be blue-tinted, bin 2 amber, bin 3 blue again, and so on.

• **Bars** arrive from the holding row above with a dotted guide line tracing the trajectory.

• **Brackets below the strip** mark each bin with a label $x_i = j$. Brackets are progressive: each label shows $?$ until the relevant bar lands, then it reveals the actual value.

• **Empty bins** appear as dashed mini-rectangles in the bracket row, indicating that no cells lie between adjacent bars.

When all $k - 1$ bars are placed, a **flash ring** pulses around the strip and the composition is filed in the [completed grid below](!#grouping-by-first-bin-count).`,
      before: ``,
      after: `The frozen frame above catches the second composition mid-build: the first bar has landed at cell 1, pinning $x_1 = 0$ — an empty first bin, marked by the dashed mini-rectangle in the bracket row — while the second bar rides its guide toward cell 3. The readout has hardened to $(0, 1, ?)$.

Watch what each landing **decides**: a bar fixes the bin to its left, forever. That left-to-right hardening is why the tool can group results by $x_1$ the moment the first bar lands — the [stars-and-bars encoding](!#the-stars-and-bars-argument) reads off prefix by prefix.`,
      link: '',
    },

    obj3: {
      title: `Adjusting n and k`,
      content: `Two steppers in the control bar control the size:

• **n** sets the number of identical items. Range $3$ to $5$.

• **k** sets the number of distinct bins. Range $2$ to $4$.

Common [combinations](!/combinatorics/combinations#combinations):

• $n = 3, k = 2$: $\\binom{4}{1} = 4$ compositions — [one bar, four doors](!#the-stars-and-bars-argument).

• $n = 3, k = 3$: $\\binom{5}{2} = 10$ compositions.

• $n = 4, k = 3$: $\\binom{6}{2} = 15$ compositions — the [default configuration](!#grouping-by-first-bin-count).

• $n = 4, k = 4$: $\\binom{7}{3} = 35$ compositions.

• $n = 5, k = 3$: $\\binom{7}{2} = 21$ compositions.

• $n = 5, k = 4$: $\\binom{8}{3} = 56$ compositions — the [largest run on this page](!#three-bars-fifty-six-ways).

Reducing $n$ does not constrain $k$ in this scenario, since even $n = 0$ gives valid weak compositions (all $x_i = 0$). Changing either value resets the build, refreshes the formula in the header, and rebuilds the completed section into a new set of $x_1$-rows.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Grouping by First-Bin Count`,
      content: `The completed section organizes weak compositions by $x_1$ — the count of items in the first bin. There are $n + 1$ rows total (one for each value $x_1 = 0, 1, 2, \\dots, n$), and group sizes vary.

When $x_1 = j$, the remaining $n - j$ items must be distributed among the remaining $k - 1$ bins, also as a weak composition:

$$\\text{group size at } x_1 = j = \\binom{n - j + k - 2}{k - 2}$$

For example with $n = 4, k = 3$:

• $x_1 = 0$: distribute 4 items into 2 bins. $\\binom{5}{1} = 5$ compositions.

• $x_1 = 1$: distribute 3 items into 2 bins. $\\binom{4}{1} = 4$ compositions.

• $x_1 = 2$: distribute 2 items into 2 bins. $\\binom{3}{1} = 3$ compositions.

• $x_1 = 3$: distribute 1 item into 2 bins. $\\binom{2}{1} = 2$ compositions.

• $x_1 = 4$: distribute 0 items into 2 bins. $\\binom{1}{1} = 1$ composition.

Total: $5 + 4 + 3 + 2 + 1 = 15 = \\binom{6}{2}$. The decomposition is a visual proof of the [hockey-stick identity](!#related-concepts) $\\sum_{j=0}^{n} \\binom{n - j + k - 2}{k - 2} = \\binom{n + k - 1}{k - 1}$.`,
      before: ``,
      after: `The frozen frame above is that decomposition completed: fifteen strip cards in five rows of $5, 4, 3, 2, 1$ — a perfect countdown, because each extra item claimed by the first bin removes exactly one option from the leftover problem.

The triangular row profile is this scenario's fingerprint, as distinctive as the combination tool's staircase or the distribution tool's flat rows. One glance at how a completed grid's rows shrink tells you which counting regime produced it.`,
      link: '',
    },

    obj5: {
      title: `Transport Controls`,
      content: `The control bar offers four transport buttons plus a speed slider:

• **◀** (Step back) — walks the animation one step backward.

• **Step ▶** (Step forward) — drops one bar into [its cell](!#the-strip-and-bars). Stop after each step to read the partial composition; cells without bars yet show $?$ in their brackets.

• **▶ Play / ⏸ Pause** — runs continuously until all $\\binom{n + k - 1}{k - 1}$ weak compositions are built, then auto-pauses.

• **↺ Reset** — clears the completed section and starts over.

The **Speed** slider controls how fast play advances. At slower speeds you can clearly see each bar travel from the holding row into its cell and watch the bin brackets update from $?$ to the actual count.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Mode Switch`,
      content: `The **Mode** switch at the start of the control bar toggles how identical items are rendered:

• **Balls mode** (default) — items appear as red circles. All circles are identical because the items themselves are indistinguishable. Best for the classical stars-and-bars look.

• **Letters mode** — items appear as the letter A. Same identicality applies — every item shows the same letter in the same color. Best when reading compositions algebraically and emphasizing that the items are interchangeable.

The encoding is consistent across the strip, the mini cards in the completed grid, and the [right-panel narration](!#right-panel-and-progress). Bars are unaffected — they always render as the same accent-colored vertical bars regardless of mode.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `Right Panel and Progress`,
      content: `The right panel narrates the build as it unfolds, anchored by the header *Weak compositions (stars and bars)* with the full formula across multiple lines and a reminder that this counts non-negative integer solutions to $x_1 + x_2 + \\dots + x_k = n$.

A **StepRow** is added for each [x₁-group](!#grouping-by-first-bin-count) as soon as a composition in that group starts or completes. Each StepRow shows:

• The **first bin count** as a label — *First bin: $x_1 = j$*.

• A **progress counter** $k / \\binom{n - j + k - 2}{k - 2}$ tracking how many compositions in this group have completed.

• A short **narration** of the structure: *When the first bin holds $j$ items ($x_1 = j$), the remaining $n - j$ items are split among the other $k - 1$ bins, giving $\\binom{n - j + k - 2}{k - 2}$ outcomes.* Edge cases get tailored phrasing: $x_1 = 0$ uses **the first bin is empty**; $x_1 = n$ uses **all items go to the first bin** with the others empty.

When all groups complete, every StepRow shows **done** with a checkmark, and the counter reaches *total / total*.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `What Is a Weak Composition`,
      content: `A **weak composition** of $n$ into $k$ parts is an ordered tuple $(x_1, x_2, \\dots, x_k)$ of **non-negative** integers summing to $n$:

$$x_1 + x_2 + \\dots + x_k = n, \\quad x_i \\geq 0$$

The word **weak** distinguishes this from a **strong** composition, which requires every $x_i \\geq 1$. Weak compositions allow zero parts, so the first bin (or any bin) is permitted to be empty.

The count of weak compositions is:

$$\\binom{n + k - 1}{k - 1} = \\binom{n + k - 1}{n}$$

Examples:

• Distributing $10$ identical candies among $3$ children (some children may get none): $\\binom{12}{2} = 66$ ways.

• Number of non-negative integer solutions to $a + b + c + d = 7$: $\\binom{10}{3} = 120$.

• Choosing $5$ scoops of ice cream from $6$ flavors with repetition allowed (a flavor may be skipped): $\\binom{10}{5} = 252$ choices.

• Distributing $n$ identical items into $k$ labeled boxes with no capacity limit: the canonical setup.

On this page the idea runs live: from the [opening strip](!#getting-started), bars drop into [numbered cells](!#the-strip-and-bars) to carve the bins, results group into the [triangular x₁ rows](!#grouping-by-first-bin-count), and the [n and k steppers](!#adjusting-n-and-k) scale the count from four compositions up to [fifty-six](!#three-bars-fifty-six-ways).

For deeper coverage of weak compositions and their connections, see the **weak composition** section on the combinations theory page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `The Stars-and-Bars Argument`,
      content: `The classical proof maps weak compositions to a simple selection problem.

**Encode each composition as a row of symbols.** Write $x_1$ stars, then a bar, then $x_2$ stars, then a bar, and so on through $x_k$ stars. The total is $n$ stars plus $k - 1$ bars, giving $n + k - 1$ symbols in a row.

**Every weak composition is determined by where the bars sit.** The bars partition the row into $k$ groups; the $i$th group has $x_i$ stars. Different bar placements give different compositions, and every composition comes from a unique bar placement (including bars adjacent to each other, which encode $x_i = 0$).

**Count the bar placements.** We're choosing $k - 1$ positions out of $n + k - 1$ total to be bars (the rest are stars). The count is the [binomial coefficient](!/combinatorics/binomial-coefficient):

$$\\binom{n + k - 1}{k - 1}$$

This is the visual setup the tool implements. Each completed strip has $n$ items in fixed (canonical) positions and $k - 1$ bars in specific cells; the cells without bars hold the items, and the brackets below convert the bar positions back into the tuple $(x_1, \\dots, x_k)$.

The dual reading $\\binom{n + k - 1}{n}$ — choose the $n$ star positions instead of the bars — gives the same count by [complementary counting](!/combinatorics/counting-principles#3).`,
      before: ``,
      after: `The frozen frame above shows the argument at its barest: $k = 2$ bins means a single bar, and the five completed cards are simply the five cells that one bar can occupy among $n + 1 = 5$. "Choose the bar positions" stops being a metaphor — you can point at each choice.

With one bar the binomial collapses to $\\binom{5}{1} = 5$, and the composition tuple is just $(j, n - j)$ — the bar's cell number decides everything. Every richer configuration is this picture with [more bars to seat](!#three-bars-fifty-six-ways).`,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `[Strong composition](!/combinatorics/visual-tools/strong-composition) — the same setup but every bin must hold at least one item. Formula $\\binom{n - 1}{k - 1}$. Smaller than the weak count because zero parts are forbidden.

[Simple combination](!/combinatorics/visual-tools/combination) — the no-repetition unordered selection. $\\binom{n}{r}$. Weak compositions can be seen as combinations [with repetition](!/combinatorics/visual-tools/permutation-with-repetition) allowed: choosing $n$ items from $k$ types with reuse equals weak compositions of $n$ into $k$ parts.

**Combination with repetition** — exactly the weak composition count $\\binom{n + k - 1}{n}$ under a different name and framing.

[Distribution into cells](!/combinatorics/visual-tools/distribution) — distributes $n$ **distinct** items (not identical) into $k$ labeled cells. Formula $k^n$, much larger than the weak composition count because items can be distinguished.

[Partition into groups](!/combinatorics/visual-tools/partition) — distributes $n$ distinct items into $k$ labeled boxes of fixed sizes. [Multinomial coefficient](!/combinatorics/binomial-coefficient#4) $n! / (n_1! \\cdots n_k!)$.

**Multiset coefficient** — the doubled-parenthesis notation $\\left(\\!\\!\\binom{k}{n}\\!\\!\\right)$ for the weak composition count, emphasizing that the outcome is a size-$n$ multiset over a $k$-element ground set.

**[Hockey-stick identity](!/combinatorics/visual-tools/pascal-triangle#mode-2-hockey-stick)** — the [grouping by x₁](!#grouping-by-first-bin-count) proves $\\sum_{j=0}^{n} \\binom{n - j + k - 2}{k - 2} = \\binom{n + k - 1}{k - 1}$.

**[Combinatorics calculator](!/combinatorics/calculator#weak-composition)** — to compute $\\binom{n + k - 1}{k - 1}$ for any $n$ and $k$, see the **weak composition calculator**.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Three Bars, Fifty-Six Ways`,
      content: `The tool's largest setting: $n = 5$ items, $k = 4$ bins, so three bars land among $5 + 4 - 1 = 8$ cells — $\\binom{8}{3} = 56$ weak compositions.

Fifty-six cards spread across six $x_1$-rows of sizes $21, 15, 10, 6, 3, 1$ — the triangular numbers, marching down as the first bin absorbs more items. Each row is itself a complete run of the smaller problem "distribute the remainder into three bins."

At this scale the strip encoding shows its efficiency: every one of the 56 outcomes is a distinct picture of eight cells, yet the whole enumeration is just *choose 3 cells from 8* — a selection the combination tool could count without drawing a single strip.`,
      before: ``,
      after: `The row sizes deserve their name: $21, 15, 10, 6, 3, 1$ are consecutive triangular numbers, because each is itself a sum of the next row of counts — the hockey-stick identity stacked twice. Weak-composition counts are Pascal's triangle read along diagonals, and this grid is that diagonal drawn as cards.

Fifty-six is also where the identical-items assumption pays its dividend: the same five items distributed as **distinct** objects into four cells would give $4^5 = 1024$ outcomes. Forgetting who's who collapses a thousand cases into fifty-six — see [related concepts](!#related-concepts) for that comparison.`,
      link: '',
    },
    obj12: { title: ``, content: ``, before: ``, after: ``, link: '' },
    obj13: { title: ``, content: ``, before: ``, after: ``, link: '' },
    obj14: { title: ``, content: ``, before: ``, after: ``, link: '' },
    obj15: { title: ``, content: ``, before: ``, after: ``, link: '' },
    obj16: {
      title: `Composition and Bar-Position Readouts`,
      content: `Under the strip, two readouts restate the current build in both encodings, joined by **⇔**:

• **composition: ( … )** — the bin counts $(x_1, x_2, \\dots, x_k)$, zeros allowed.

• **bar positions: { … }** — the numbers of the cells that hold a bar.

Both start as question marks — $(?, ?, ?)$ and $\\{?, ?\\}$ for the default $n = 4$, $k = 3$ — and fill in as bars land. In the first build, one **Step ▶** puts a bar in cell 1: $(0, ?, ?) \\Leftrightarrow \\{1, ?\\}$, an empty first bin. The second bar lands in cell 2: $(0, 0, 4) \\Leftrightarrow \\{1, 2\\}$ — two bars side by side leave the second bin empty too, and the last bin takes all four items. The brackets under the strip show the same values.

Below the readouts, a **formula card** spells out the count for the current $n$ and $k$: **Choose k − 1 = 2 bar positions out of n + k − 1 = 6 cells**, followed by $C(6, 2) = 6!/(2! \\cdot 4!) = 720/(2 \\cdot 24) = 15$. The card changes only with the [n and k steppers](!#adjusting-n-and-k); the readouts change with every bar.

The two-way arrow is the [stars-and-bars argument](!#the-stars-and-bars-argument) in one line: each set of $k - 1$ bar cells gives exactly one composition, and each composition gives back exactly one set of cells.`,
      before: ``,
      after: ``,
      link: '',
    },

  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "What is a weak composition?",
      answer: "A weak composition of n into k parts is an ordered tuple of non-negative integers that sum to n. Equivalently, it is a way to distribute n identical items into k distinct bins where some bins may be empty. The number of weak compositions is the binomial coefficient n plus k minus 1 choose k minus 1."
    },
    obj2: {
      question: "What is the stars and bars formula?",
      answer: "Stars and bars counts weak compositions of n into k parts by representing each composition as a row of n stars separated by k minus 1 bars. The total number of symbols is n plus k minus 1, and choosing k minus 1 positions for the bars uniquely determines the composition. The count is therefore the binomial coefficient n plus k minus 1 choose k minus 1."
    },
    obj3: {
      question: "What is the difference between weak and strong composition?",
      answer: "A weak composition allows zero parts, meaning some bins may receive no items. A strong composition requires every bin to receive at least one item. Weak compositions are counted by n plus k minus 1 choose k minus 1; strong compositions by n minus 1 choose k minus 1."
    },
    obj4: {
      question: "How many ways are there to distribute 10 candies among 3 kids?",
      answer: "If the candies are identical and the children are distinct, with kids allowed to receive zero candies, the count is the weak composition of 10 into 3 parts, which equals 12 choose 2, or 66 ways."
    },
    obj5: {
      question: "When should I use the weak composition formula?",
      answer: "Whenever a problem distributes identical objects into distinguishable bins with no minimum-per-bin constraint. Common cases include splitting identical resources among labeled recipients, counting non-negative integer solutions to linear equations, choosing a multiset of a given size from a fixed set of types, and any scenario where the items being distributed are interchangeable but the destinations are not."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Weak Composition Visualizer",
      "description": "Visualize weak compositions of n identical items into k distinct bins using the stars-and-bars argument, with the formula C(n+k-1, k-1) updating live as bars land in the strip.",
      "url": "https://www.learnmathclass.com/combinatorics/visual-tools/weak-composition",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Build every C(n+k-1, k-1) weak composition step by step with the stars-and-bars strip",
        "Numbered cells 1 to n+k-1 and alternating bin bands that highlight only the cell extents of each bin",
        "Progressive bracket labels showing x1 = ?, x2 = ?, ... that reveal the bin counts as bars land",
        "Twin readouts under the strip: the composition tuple (x1, x2, ..., xk) and the bar-positions set",
        "Independent steppers for n (3 to 5) and k (2 to 4) with the formula updating live in the header",
        "Completed compositions grouped by first-bin count x1 with per-group sizes that prove the hockey-stick identity",
        "Four transport buttons for step back, step forward, play, and reset, plus a speed slider and a balls / letters mode switch"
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
      "keywords": "weak composition, weak composition visualizer, stars and bars, stars and bars formula, C(n+k-1, k-1) formula, distributing identical items, n identical items k bins, compositions with empty parts, non-negative integer solutions, x1 + x2 + ... + xk = n, multiset coefficient, weak composition formula, combinatorics stars and bars, balls into bins identical, how many ways to distribute candy"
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
          "name": "Combinatorics",
          "item": "https://www.learnmathclass.com/combinatorics"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/combinatorics/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Weak Composition Visualizer",
          "item": "https://www.learnmathclass.com/combinatorics/visual-tools/weak-composition"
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


  // Frozen-state framed units (Line 1): phases + notable (n, k) configurations.
  const d = weakCompositionDiagrams;
  const u = (key, caption, text) => demoUnitFrame({ svg: d[key], caption, text });
  const stateUnits = {
    idle: u('idle', '(n, k) = (4, 3), idle, frozen',
      'Four identical balls already seated in the strip; two bars waiting above. The items sit still — all the choice belongs to the dividers.'),
    building: u('building', '(4, 3) mid-build, frozen',
      'The first bar landed at cell 1, sealing an empty first bin (x₁ = 0); the second rides its guide toward cell 3. The readout reads (0, 1, ?).'),
    default43: u('default43', 'C(6, 2) complete, frozen',
      'Fifteen strips in rows of 5, 4, 3, 2, 1 — a perfect countdown, one option lost for each item the first bin claims.'),
    twoBins: u('twoBins', 'C(5, 1) complete, frozen',
      'One bar, five cells, five cards: with two bins, "choose the bar positions" stops being a metaphor and becomes pointable.'),
    big54: u('big54', 'C(8, 3) complete, frozen',
      'Three bars among eight cells: 56 compositions in triangular rows of 21, 15, 10, 6, 3, 1 — Pascal’s diagonal drawn as cards.'),
  };

  // Per-state panel explanations (Line 1). Rendered under the right panel's
  // step rows through processContent — same-page !# anchors work.
  const explanations = {
    idle: `The items are identical, so they carry no information — the bars do. Placing k − 1 dividers among n + k − 1 cells is the whole problem. [Learn more about getting started](!#getting-started) · [Adjusting n and k](!#adjusting-n-and-k)`,
    building: `Each landing bar seals the bin to its left forever — the composition hardens left to right, question mark by question mark. [Learn more about the strip](!#the-strip-and-bars) · [Adjusting n and k](!#adjusting-n-and-k)`,
    default43: `All C(6, 2) = 15 compositions are in, in rows of 5, 4, 3, 2, 1 by the first bin's count — the hockey-stick identity as a countdown. [Learn more about the grouping](!#grouping-by-first-bin-count) · [Adjusting n and k](!#adjusting-n-and-k)`,
    twoBins: `With one bar the argument is at its purest: five cells, choose one, five compositions — and the tuple is just (j, n − j). [Learn more about stars and bars](!#the-stars-and-bars-argument) · [Adjusting n and k](!#adjusting-n-and-k)`,
    big54: `Three bars among eight cells give C(8, 3) = 56 — where the same five items as distinct objects would give 4⁵ = 1024. [Learn more about the largest run](!#three-bars-fifty-six-ways) · [Adjusting n and k](!#adjusting-n-and-k)`,
  };

  const instructions = [
    'The **● Balls / A Letters** switch at the left of the control bar draws every item as the same red ball or the same letter A; the bars look the same in both modes. [Learn more about the mode switch](!#mode-switch)',
    'The **n** stepper sets the number of identical items (3 to 5) and the **k** stepper the number of bins (2 to 4); each change clears the build and updates $C(n + k - 1, k - 1)$ at the top right of the scene. [Learn more about adjusting n and k](!#adjusting-n-and-k)',
    '**Step ▶** drops one bar into its cell, **◀ Back** undoes one step, **▶ Play** builds every composition and stops at the end, **↺ Reset** clears the completed section, and **Speed** sets how fast the bars fly. [Learn more about the transport controls](!#transport-controls)',
    'The top right of the scene shows the count $C(n + k - 1, k - 1)$ and a status line such as **x₁ = 0: 0 / 5**. [Learn more about getting started](!#getting-started)',
    'The strip has $n + k - 1$ numbered cells; bars land in cells, coloured bands mark the bins, and the brackets below read $x_1, x_2, \\dots$ as soon as the bars fix them, with a dashed mark for an empty bin. [Learn more about the strip and bars](!#the-strip-and-bars)',
    'Under the strip, **composition: ( … ) ⇔ bar positions: { … }** shows the same build in both encodings, and the formula card writes out the full count. [Learn more about the composition and bar-position readouts](!#composition-and-bar-position-readouts)',
    'The **COMPLETED** section files each strip in the row of its first-bin count $x_1$, from $x_1 = 0$ up, with the count of finished compositions at its right. [Learn more about grouping by first-bin count](!#grouping-by-first-bin-count)',
    'The right panel adds one row per value of $x_1$, with a counter such as **0 / 5** and the formula for that row; a ✓ marks each finished row. [Learn more about the right panel](!#right-panel-and-progress)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real WeakComposition tool
     (opens on n = 4, k = 3, balls mode, speed 1). Stepper buttons: '−' / '+' exact,
     nth 0 = n, nth 1 = k. The mode switch is the .vt-switch div. Step ▶ flies a bar:
     untilLanded holds (also in replay) until the dotted guide line is gone;
     untilDone holds until ▶ Play is disabled (enumeration finished). */
  const untilLanded = { until: 'svg.vt-scene-svg:not(:has(line[stroke-dasharray="5 4"]))', ms: 4000 }
  const untilDone = { until: 'button.vt-btn-primary:disabled', ms: 20000 }
  const stepBtn = { button: 'Step ▶', exact: true }
  const demos = {
    'adjusting-n-and-k': {
      title: 'Changing n and k',
      script: [
        { say: `TAP n +
n = 5. Strip of 7 cells.
C(7, 2) = 21.` },
        { click: { button: '+', exact: true, nth: 0 } },
        { wait: 2400 },
        { say: `TAP k +
k = 4. Three bars, 8 cells.
C(8, 3) = 56. Largest run.` },
        { click: { button: '+', exact: true, nth: 1 } },
        { wait: 2600 },
        { say: `TAP n −
n = 4. Seven cells.
C(7, 3) = 35.` },
        { click: { button: '−', exact: true, nth: 0 } },
        { wait: 2400 },
        { say: `TAP n −
n = 3, k = 4. More bins than items: allowed.
C(6, 3) = 20.` },
        { click: { button: '−', exact: true, nth: 0 } },
        { wait: 2800 },
        { say: `TAP k −
k = 3. Two bars, 5 cells.
C(5, 2) = 10.` },
        { click: { button: '−', exact: true, nth: 1 } },
        { wait: 2400 },
      ],
    },
    'grouping-by-first-bin-count': {
      title: 'Rows by first-bin count',
      script: [
        { say: `TAP k −
k = 2. One bar, 5 cells.
C(5, 1) = 5.` },
        { click: { button: '−', exact: true, nth: 1 } },
        { wait: 2200 },
        { say: `SLIDE Speed → 3, TAP ▶ Play
All 5 built. Rows x₁ = 0 to 4.
One strip per row.` },
        { slide: { range: 0 }, to: 3, ms: 900 },
        { click: { button: '▶ Play', exact: true } },
        untilDone,
        { wait: 2600 },
        { say: `TAP k +
k = 3. C(6, 2) = 15.
Completed section cleared.` },
        { click: { button: '+', exact: true, nth: 1 } },
        { wait: 2200 },
        { say: `TAP ▶ Play
All 15 built. Rows x₁ = 0 to 4:
5, 4, 3, 2, 1 strips.` },
        { click: { button: '▶ Play', exact: true } },
        untilDone,
        { wait: 3000 },
      ],
    },
    'transport-controls': {
      title: 'Step, file, back',
      script: [
        { say: `TAP Step ▶
Bar 1 drops into cell 1.
(0, ?, ?) ⇔ {1, ?}. x₁ = 0: 0 / 5.` },
        { click: stepBtn },
        untilLanded,
        { wait: 2600 },
        { say: `TAP Step ▶
Bar 2 drops into cell 2.
(0, 0, 4) ⇔ {1, 2}. Two empty bins.` },
        { click: stepBtn },
        untilLanded,
        { wait: 2600 },
        { say: `TAP Step ▶
Both bars placed. Ring flashes.
Status: x₁ = 0: 1 / 5.` },
        { click: stepBtn },
        { wait: 2400 },
        { say: `TAP Step ▶
Strip filed in row x₁ = 0.
COMPLETED 1 / 15. Cells empty again.` },
        { click: stepBtn },
        { wait: 2600 },
        { say: `TAP ◀ Back
Strip returns.
COMPLETED 0 / 15.` },
        { click: { button: '◀ Back', exact: true } },
        { wait: 2400 },
      ],
    },
    'mode-switch': {
      title: 'Balls and letters',
      script: [
        { say: `TAP the mode switch
Every item becomes the letter A.
Identical items, identical labels.` },
        { click: '.vt-switch' },
        { wait: 2400 },
        { say: `TAP Step ▶ ×2
Bars into cells 1 and 2: (0, 0, 4).
Bars look the same in both modes.` },
        { click: stepBtn },
        untilLanded,
        { click: stepBtn, ms: 200 },
        untilLanded,
        { wait: 2600 },
        { say: `TAP Step ▶ ×2
Strip filed in row x₁ = 0.
COMPLETED 1 / 15.` },
        { click: stepBtn },
        { click: stepBtn, ms: 200 },
        { wait: 2400 },
        { say: `TAP the mode switch
Back to balls.
Filed strip redrawn with red balls.` },
        { click: '.vt-switch' },
        { wait: 2400 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      pageVideos,
      relatedTools: getRelatedTools('weak-composition'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      stateUnits,
      explanations,
      seoData: {
        title: "Weak Composition: Stars and Bars Formula | Learn Math Class",
        description: "Visualize weak compositions of n identical items into k bins via stars and bars. Choose k−1 bar positions among n+k−1 cells to count C(n+k−1, k−1) outcomes.",
        keywords: keyWords.join(", "),
        url: "/combinatorics/visual-tools/weak-composition",
        name: "Weak Composition Visualizer",
        hubDescription: "Drop k−1 bars into a strip of n+k−1 cells to split n identical items into k bins — empty bins allowed. The stars-and-bars encoding makes C(n+k−1, k−1) visible directly, with live bin brackets, a composition tuple readout, and bar-position readout updating as the bars land.",
        category: "Combinations",
        subCategory: "",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="16" font-family="Georgia,serif" font-size="7.5" fill="#E6F1FB" text-anchor="middle" font-style="italic">C(n+k&#8722;1, k&#8722;1)</text><rect x="5" y="30" width="10" height="16" fill="#ffffff" fill-opacity="0.12" stroke="#B5D4F4" stroke-width="0.9"/><rect x="15" y="30" width="10" height="16" fill="#ffffff" fill-opacity="0.12" stroke="#B5D4F4" stroke-width="0.9"/><rect x="25" y="30" width="10" height="16" fill="#FAC775" fill-opacity="0.3" stroke="#B5D4F4" stroke-width="0.9"/><rect x="35" y="30" width="10" height="16" fill="#FAC775" fill-opacity="0.3" stroke="#B5D4F4" stroke-width="0.9"/><rect x="45" y="30" width="10" height="16" fill="#ffffff" fill-opacity="0.12" stroke="#B5D4F4" stroke-width="0.9"/><rect x="55" y="30" width="10" height="16" fill="#ffffff" fill-opacity="0.12" stroke="#B5D4F4" stroke-width="0.9"/><rect x="65" y="30" width="10" height="16" fill="#ffffff" fill-opacity="0.12" stroke="#B5D4F4" stroke-width="0.9"/><circle cx="10" cy="38" r="3.5" fill="#B5D4F4" stroke="#185FA5" stroke-width="0.9"/><circle cx="20" cy="38" r="3.5" fill="#B5D4F4" stroke="#185FA5" stroke-width="0.9"/><circle cx="50" cy="38" r="3.5" fill="#B5D4F4" stroke="#185FA5" stroke-width="0.9"/><circle cx="60" cy="38" r="3.5" fill="#B5D4F4" stroke="#185FA5" stroke-width="0.9"/><circle cx="70" cy="38" r="3.5" fill="#B5D4F4" stroke="#185FA5" stroke-width="0.9"/><line x1="30" y1="32" x2="30" y2="44" stroke="#FAC775" stroke-width="2.6" stroke-linecap="round"/><line x1="40" y1="32" x2="40" y2="44" stroke="#FAC775" stroke-width="2.6" stroke-linecap="round"/><path d="M5 50 L5 55 L25 55 L25 50" fill="none" stroke="#97C459" stroke-width="1.2"/><path d="M33 50 L33 55 L37 55 L37 50" fill="none" stroke="#EF9F27" stroke-width="1.2"/><path d="M45 50 L45 55 L75 55 L75 50" fill="none" stroke="#97C459" stroke-width="1.2"/><text x="15" y="68" font-family="Georgia,serif" font-size="8" fill="#C0DD97" text-anchor="middle">2</text><text x="35" y="68" font-family="Georgia,serif" font-size="8" fill="#FAC775" text-anchor="middle">0</text><text x="60" y="68" font-family="Georgia,serif" font-size="8" fill="#C0DD97" text-anchor="middle">3</text></svg>`
      },

    }
  }
}

export default function WeakCompositionVisualizer({ pageVideos, instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, stateUnits, explanations}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <WeakComposition explanations={explanations}/>
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  // Helper rows: plain section / per-state section carrying its frozen unit
  // as [content, unit, after]. (Slug ids replace the former numeric ids.)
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

  // Landing block for the weak composition post (app/api/db/post-landings/combinatorics.landings.json).
  const weakCompositionWidget = (
    <MediaWidget
      key={'weak-composition'}
      id="weak-composition"
      layout="compact"
      title="When a group may be empty"
      media={pageVideos['weak-composition-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'When you do not have to use everything', content: 'You have $4$ equal candies and $2$ children. You can give out all of them, some of them or none. In how many ways can you do it? Add a third group: the candies that stay in the bag. Now all $4$ candies are shared among $3$ groups, and any group may be empty: $\\binom{6}{2} = 15$ ways. In the tool above, set $n = 4$ and $k = 3$, and read $x_3$ as the bag.' },
        { style: 'try', content: 'How many whole numbers from $0$ to $999$ have digits that add up to $5$?', answer: '$21$. Write each number with three digits, like $005$ or $140$. You split $5$ among $3$ places, and a place may be $0$: $\\binom{7}{2} = 21$. For the sum $10$ this no longer works: the split $10 + 0 + 0$ is not a number, because a digit is at most $9$.' },
      ]}
      links={{ related: [
        { url: '#the-strip-and-bars', label: 'Watch the bars drop into the strip', kicker: 'On this page' },
        { url: '/combinatorics/visual-tools/strong-composition', label: 'When every part needs at least one', kicker: 'Tool' },
      ] }}
    />
  )
  const withWidget = (section, widget) => ({ ...section, content: [widget, ...section.content] })

  const genericSections = [
    plain('obj0', 'key-terms'),
    stateRow('obj1', 'getting-started', 'idle'),
    stateRow('obj2', 'the-strip-and-bars', 'building'),
    plain('obj16', 'composition-and-bar-position-readouts'),
    withDemo(plain('obj3', 'adjusting-n-and-k')),
    withDemo(stateRow('obj4', 'grouping-by-first-bin-count', 'default43')),
    stateRow('obj11', 'three-bars-fifty-six-ways', 'big54'),
    withDemo(plain('obj5', 'transport-controls')),
    withDemo(plain('obj6', 'mode-switch')),
    plain('obj7', 'right-panel-and-progress'),
    plain('obj8', 'what-is-a-weak-composition'),
    withWidget(stateRow('obj9', 'the-stars-and-bars-argument', 'twoBins'), weakCompositionWidget),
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Weak Composition</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
      <br/>
      <WeakComposition explanations={explanations}/>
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