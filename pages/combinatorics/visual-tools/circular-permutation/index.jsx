// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import Head from 'next/head'
// // import '@/pages/pages.css'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import CircularPermutation from '../../../../app/components/combinatorics/new-visualizers/scenes/CircularPermutations'


// // export async function getStaticProps(){

// //   const keyWords=['','','','','']

// //   // •

// // //   \u2022 First item
// // // \u2022 Second item

  
// // // <hr style="border-width:1px;"></hr>

// // // <hr style="color:blue;" />

// // // <hr style="border-color:#3498db; border-width:1px;" />



// // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
// //         //     {processContent(sectionsContent.normal.notation)}
// //         // </div>,


// // //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// // //     {processContent(sectionsContent.normal.parameters)}
// // // </div>,
        
// // //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// // //                   {processContent(sectionsContent.obj4.content)}
// // //                   </div>,


// // //  <div key={'dist'} style={{
// // //                     textAlign: 'center',
// // //                     transform: 'scale(0.98)',
// // //                     transformOrigin: 'center',
// // //                     marginTop:'50px',
// // //                     marginLeft:'-150px'
// // //                   }} dangerouslySetInnerHTML={{ 
// // //                     __html:   sectionContent.distributions.svg,
// // //                   }} />

// //     const sectionsContent={

// //     obj0:{
// //       title:`Key Terms`,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
  
// //     },
// //     obj1:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
  
// //     },
// //     obj2:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
  
// //     obj3:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj4:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj5:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj6:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj7:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj8:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj9:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj10:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj11:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj12:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     },
// //     obj13:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },
// //     obj14:{
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
// //       link:'',
  
// //     },


// //     obj15:{
  
// //       title:``,
// //       content:``,
// //       before:``,
// //       after:``,
// //       link:'',
  
// //     }
  
// //   }


// //   const introContent = {
// //   id: "intro",
// //   title: "",
// //   content: ``
// // }




// //    return {
// //       props:{
// //          sectionsContent,
// //          introContent,
// //           seoData: {
// //         title: "Title | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/combinatorics/visual-tools/circular-permutation",
// //          name: "name"
// //       },
        
// //        }
// //     }
// //    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {

    
// //   const genericSections=[
// //     {
// //         id:'0',
// //         title:sectionsContent.obj0.title,
// //         link:sectionsContent.obj0.link,
// //         content:[
// //           sectionsContent.obj0.content,
// //         ]
// //     },
// //     {
// //         id:'1',
// //         title:sectionsContent.obj1.title,
// //         link:sectionsContent.obj1.link,
// //         content:[
// //           sectionsContent.obj1.content,
// //         ]
// //     },
// //     {
// //         id:'2',
// //         title:sectionsContent.obj2.title,
// //         link:sectionsContent.obj2.link,
// //         content:[
// //           sectionsContent.obj2.content,
// //         ]
// //     },
// //     {
// //         id:'3',
// //         title:sectionsContent.obj3.title,
// //         link:sectionsContent.obj3.link,
// //         content:[
// //           sectionsContent.obj3.content,
// //         ]
// //     },
// //     {
// //         id:'4',
// //         title:sectionsContent.obj4.title,
// //         link:sectionsContent.obj4.link,
// //         content:[
// //           sectionsContent.obj4.content,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //         ]
// //     },
// //     {
// //         id:'6',
// //         title:sectionsContent.obj6.title,
// //         link:sectionsContent.obj6.link,
// //         content:[
// //           sectionsContent.obj6.content,
// //         ]
// //     },
// //     {
// //         id:'7',
// //         title:sectionsContent.obj7.title,
// //         link:sectionsContent.obj7.link,
// //         content:[
// //           sectionsContent.obj7.content,
// //         ]
// //     },
// //     {
// //         id:'8',
// //         title:sectionsContent.obj8.title,
// //         link:sectionsContent.obj8.link,
// //         content:[
// //           sectionsContent.obj8.content,
// //         ]
// //     },
// //     {
// //         id:'9',
// //         title:sectionsContent.obj9.title,
// //         link:sectionsContent.obj9.link,
// //         content:[
// //           sectionsContent.obj9.content,
// //         ]
// //     },
// //     {
// //         id:'10',
// //         title:sectionsContent.obj10.title,
// //         link:sectionsContent.obj10.link,
// //         content:[
// //           sectionsContent.obj10.content,
// //         ]
// //     },
// //     {
// //         id:'11',
// //         title:sectionsContent.obj11.title,
// //         link:sectionsContent.obj11.link,
// //         content:[
// //           sectionsContent.obj11.content,
// //         ]
// //     },
// //     {
// //         id:'12',
// //         title:sectionsContent.obj12.title,
// //         link:sectionsContent.obj12.link,
// //         content:[
// //           sectionsContent.obj12.content,
// //         ]
// //     },
// //     {
// //         id:'13',
// //         title:sectionsContent.obj13.title,
// //         link:sectionsContent.obj13.link,
// //         content:[
// //           sectionsContent.obj13.content,
// //         ]
// //     },
// //     {
// //         id:'14',
// //         title:sectionsContent.obj14.title,
// //         link:sectionsContent.obj14.link,
// //         content:[
// //           sectionsContent.obj14.content,
// //         ]
// //     },
// //     {
// //         id:'15',
// //         title:sectionsContent.obj15.title,
// //         link:sectionsContent.obj15.link,
// //         content:[
// //           sectionsContent.obj15.content,
// //         ]
// //     },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
    
// // ]

// //   return (
// //    <>
// //    <Head>
// //   <title>{seoData.title}</title>
// //   <meta name="description" content={seoData.description} />
// //   <meta name="keywords" content={seoData.keywords} />
// //   <meta name="viewport" content="width=device-width, initial-scale=1" />
// //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
// //   <meta property="og:title" content={seoData.title} />
// //   <meta property="og:description" content={seoData.description} />
// //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// //   <meta property="og:type" content="article" />
// //   <meta property="og:site_name" content="Learn Math Class" />
  
// //   <meta name="twitter:card" content="summary" />
// //   <meta name="twitter:title" content={seoData.title} />
// //   <meta name="twitter:description" content={seoData.description} />
  
// //   <meta name="robots" content="index, follow" />
  
// //   <script 
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{ 
// //       __html: JSON.stringify({
// //         "@context": "https://schema.org",
// //         "@type": "WebPage",
// //         "name": seoData.name,
// //         "description": seoData.description,
// //         "keywords": seoData.keywords,
// //         "url": `https://www.learnmathclass.com${seoData.url}`,
// //         "dateModified": new Date().toISOString(),
// //         "inLanguage": "en-US",
// //         "mainEntity": {
// //           "@type": "Article",
// //           "name": seoData.name,
// //           "dateModified": new Date().toISOString(),
// //           "author": {
// //             "@type": "Organization",
// //             "name": "Learn Math Class"
// //           }
// //         }
// //       })
// //     }}
// //   />
// // </Head>
// //    {/* <GenericNavbar/> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //    <br/>
// //     <OperaSidebar 
// //            side='right'
// //            // topOffset='65px' 
// //            sidebarWidth='45px'
// //            panelWidth='200px'
// //            iconColor='white'
// //            panelBackgroundColor='#f2f2f2'
// //          /> 
// //    <Breadcrumb/>
// //    <br/>
// //    <br/>
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Circular Permutations</h1>
// //    <br/>
// //    <CircularPermutation/>
// //    <br/>
// //    {/* <SectionTableOfContents sections={genericSections}
// //     showSecondaryNav={true}
// //          secondaryNavMode="siblings"  // or "children"
// //          secondaryNavTitle="More in this Section"
   
// //    /> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //     {/* <IntroSection 
// //           id={introContent.id}
// //           title={introContent.title}
// //           content={introContent.content}
// //            backgroundColor='#f9fafb'
// //           //  "#f2f2f2"
// //           textColor="#06357a"
// //         /> */}
// //    <br/>
// //     {/* <KeyTermsCard
// //      id="0"
// //      title={sectionsContent.obj0.title}
// //      content={sectionsContent.obj0.content}
// //      after={sectionsContent.obj0.after}
// //      variant="light"
// //    /> */}
// //    <br/>
// //    {/* <Sections sections={genericSections}/> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //    {/* <ScrollUpButton/> */}
// //    </>
// //   )
// // }



// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import CircularPermutation from '../../../../app/components/combinatorics/new-visualizers/scenes/CircularPermutations'


// export async function getStaticProps(){

//   const keyWords = [
//     'circular permutation',
//     'circular permutation formula',
//     'circular permutation calculator',
//     'circular permutation visualizer',
//     '(n-1)! formula',
//     'arranging people around a table',
//     'round table seating problem',
//     'rotational symmetry permutation',
//     'circular arrangement counting',
//     'permutation around a circle',
//     'circular permutation examples',
//     'cyclic permutation',
//     'circular arrangement formula',
//     'combinatorics circular permutation',
//     'interactive permutation tool'
//   ]

//   const sectionsContent = {

//     obj0: {
//       title: `Key Terms`,
//       content: `**Circular permutation** — an arrangement of $n$ distinct items around a circle where arrangements that differ only by rotation are considered identical.

// **Anchor** — the item fixed at a reference position to break the rotational symmetry. Once anchored, the other items are arranged relative to it.

// **Rotational symmetry** — the property that rotating a circular arrangement by any number of positions produces an arrangement that should be counted as the same one.

// **(n-1)! formula** — the count of distinct circular permutations of $n$ distinct items, equal to $n!$ divided by the $n$ rotations of each arrangement.

// **Linear permutation** — for comparison: an arrangement of $n$ items in a line, counted by $n!$. The circular case factors out the $n$ rotations, giving $n!/n = (n - 1)!$.

// **Reference position** — the slot on the circle where the anchor is placed. In this tool, the top of the build ring.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj1: {
//       title: `Getting Started`,
//       content: `The tool opens with $n = 3$ items ready to build. The scene is split into three areas:

// • A **source row** at the top showing the available items.

// • A **build ring** in the middle with $n$ slots arranged around a circle. The top slot is labeled **FIXED** and already holds the anchor.

// • A **completed** grid below, where every finished circular arrangement is recorded as a mini circle card.

// To run it:

// • Press **▶ Play** to build all $(n - 1)!$ arrangements automatically.

// • Press **Step ▶** to advance one ball at a time.

// • Press **◀** to step backward through the animation.

// • Adjust the **Speed** slider to control how fast play advances.

// The badge in the top right shows the formula $(n - 1)!$ for the current $n$ and the running count $k / (n - 1)!$ so progress against the total is always visible.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj2: {
//       title: `The Anchor`,
//       content: `The tool&apos;s central pedagogical move is the **anchor**: the first item is fixed at the top slot of the build ring throughout every arrangement. This is what makes the count $(n - 1)!$ instead of $n!$.

// Without anchoring, every circular arrangement would be counted $n$ times — once for each rotation that brings a different item to the top. Anchoring eliminates that redundancy: by pinning one item, only one representative of each rotation class ever appears.

// The visual shows this directly:

// • The top slot has a **solid** border and a **FIXED** label above it.

// • The other slots have **dashed** borders and are numbered $\\#2, \\#3, \\dots, \\#n$ clockwise around the ring.

// • Only the dashed slots get filled by the animation. The anchor never moves.

// • In the source row, the anchor item stays dimmed throughout — it&apos;s out of play because it&apos;s already placed.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj3: {
//       title: `Adjusting n`,
//       content: `The **n** stepper in the control bar sets the number of items. The visual layout supports:

// • **n = 3** — produces $(3 - 1)! = 2$ arrangements. The minimum interesting case: with one anchor, only two items vary.

// • **n = 4** — produces $(4 - 1)! = 6$ arrangements. Three items rotate around the anchor.

// • **n = 5** — produces $(5 - 1)! = 24$ arrangements. Mini cards shrink to fit a $6$-column grid.

// Changing $n$ resets the build state: the build ring repopulates with new slots, the source row updates, the completed grid empties, and the formula in the top-right corner refreshes.

// The counts grow quickly — by $n = 5$ you&apos;re already at $24$ distinct circular arrangements, which is why the visual caps there. For larger $n$, use a calculator: $(6 - 1)! = 120$, $(7 - 1)! = 720$, $(10 - 1)! = 362{,}880$.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj4: {
//       title: `The Build Ring`,
//       content: `The build ring is the live workspace where one arrangement at a time is constructed:

// • The **top slot** (slot $\\#1$) is the anchor. Always filled with the first item, never modified.

// • The **other slots** are numbered $\\#2$ through $\\#n$ going clockwise. They fill in order as the animation runs.

// • When a ball is in flight from the source row to a slot, a **dotted guide line** traces the path in the ball&apos;s own color, so you can track which item is moving where.

// • In the source row above, an item that&apos;s already been placed in the current arrangement (or is the anchor) is **dimmed**. Only available items appear in full opacity.

// • When all slots are filled, a **flash ring** briefly pulses around the build area. The completed arrangement is then copied to the grid below and the ring resets for the next one.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj5: {
//       title: `Transport Controls`,
//       content: `The control bar offers four transport buttons plus a speed slider:

// • **◀** (Step back) — walks the animation one step backward. Useful for re-examining an arrangement or pausing mid-build.

// • **Step ▶** (Step forward) — advances one ball into one slot. Stop after each step to read off the partial arrangement.

// • **▶ Play / ⏸ Pause** — runs the animation continuously until all $(n - 1)!$ arrangements are built, then auto-pauses.

// • **↺ Reset** — clears the completed grid and starts over from the first arrangement.

// The **Speed** slider controls how fast play advances. At higher speeds the fly and land timings shrink proportionally; at slower speeds you can clearly see each ball travel from source to its assigned slot and watch the dotted guide line in detail.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj6: {
//       title: `Mode Switch`,
//       content: `The **Mode** switch at the start of the control bar toggles how items are rendered:

// • **Balls mode** (default) — items appear as colored circles. Better for seeing positional structure at a glance and for tracking which item went where in the completed grid.

// • **Letters mode** — items appear with letter labels. Better for reading off the actual sequence in each arrangement and matching it to algebraic notation like $(A, B, C, D)$.

// The encoding is consistent across the source row, the build ring, the flying ball, and every mini card in the completed grid. The anchor keeps its identity across modes — it&apos;s always the first item, always at the top of every ring.

// The narration panel on the right also adapts to the current mode, so prose references match the visual.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj7: {
//       title: `The Completed Grid`,
//       content: `Below the build ring, the **completed** section catalogs every arrangement the tool has produced. Each entry is a mini circle card showing:

// • The anchor at the top of its own small ring.

// • The other $n - 1$ items in their assigned positions for that arrangement.

// The grid layout adapts to $n$:

// • **n = 3**: $2$ cards in $2$ columns.

// • **n = 4**: $6$ cards in $3$ columns.

// • **n = 5**: $24$ cards in $6$ columns.

// Card size shrinks as the count grows so the whole catalog fits within the scene. A counter above the grid shows the running tally $k / (n - 1)!$. When all arrangements complete, the counter reaches the total and the animation auto-pauses, leaving every distinct circular permutation visible side by side.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj8: {
//       title: `What Is a Circular Permutation`,
//       content: `A **circular permutation** is an arrangement of $n$ distinct items around a circle, with the convention that two arrangements are the same if one is a rotation of the other. The count of distinct circular permutations is:

// $$P_{\\text{circ}}(n) = (n - 1)!$$

// The classic setting is a round table with $n$ guests. If you labeled the seats $1$ through $n$ and counted arrangements, you would get $n!$ — but a round table doesn&apos;t have labeled seats. Spinning the table doesn&apos;t change who is next to whom, which is the only structural information a circular arrangement carries.

// The formula applies to any cyclic arrangement where positions matter only relative to each other: people around a campfire, keys on a circular keyring, beads on a closed loop, or steps in a periodic schedule.

// For deeper coverage, see the **circular permutation** section on the permutations theory page.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj9: {
//       title: `Why (n-1)! Instead of n!`,
//       content: `Two equivalent derivations of $(n - 1)!$.

// **By symmetry.** Start with all $n!$ linear arrangements. Wrap each one into a circle by joining the ends. Every distinct circular arrangement corresponds to exactly $n$ different linear ones — you can read the same circle starting from any of the $n$ positions. So divide:

// $$\\frac{n!}{n} = (n - 1)!$$

// **By anchoring.** Fix one item at a reference position. The remaining $n - 1$ items occupy the other $n - 1$ positions, in any order. That&apos;s a linear permutation of $n - 1$ items, which is $(n - 1)!$. No double counting, because the anchor uniquely identifies each rotation class.

// The tool uses the anchoring approach because it produces unique arrangements directly. You never have to build $n!$ candidates and then collapse $n$-fold redundancy — every arrangement on screen is already a distinct circular permutation.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj10: {
//       title: `Related Concepts`,
//       content: `**Full permutation** — the linear case, $n!$ arrangements. The circular formula divides out the $n$ rotations of each linear one.

// **Permutation with identical items** — when some of the $n$ items are indistinguishable. Reduces the count by the factorial of each repeat group&apos;s size.

// **Partial permutation without repetition** — pick and arrange only $r$ items from a set of $n$. Formula $\\frac{n!}{(n - r)!}$.

// **Combinations** — selecting items where order doesn&apos;t matter. The companion concept to permutations.

// **Necklace and bracelet counting** — generalizations where reflections (flips) are also factored out alongside rotations. The bracelet count for $n \\ge 3$ is $(n - 1)!/2$.

// **Cyclic groups** — the algebraic structure behind rotational symmetry. The group of rotations of a circle with $n$ marked positions is $\\mathbb{Z}/n\\mathbb{Z}$.

// **Combinatorics calculator** — to compute $(n - 1)!$ for arbitrary $n$ values beyond the visual cap, see the **circular permutation calculator**.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj11: {
//       title: ``,
//       content: ``,
//       before: ``,
//       after: ``,
//       link: '',
//     },
//     obj12: {
//       title: ``,
//       content: ``,
//       before: ``,
//       after: ``,
//       link: '',
//     },
//     obj13: {
//       title: ``,
//       content: ``,
//       before: ``,
//       after: ``,
//       link: '',
//     },
//     obj14: {
//       title: ``,
//       content: ``,
//       before: ``,
//       after: ``,
//       link: '',
//     },
//     obj15: {
//       title: ``,
//       content: ``,
//       before: ``,
//       after: ``,
//       link: '',
//     }

//   }


//   const introContent = {
//     id: "intro",
//     title: "",
//     content: ``
//   }


//   const faqQuestions = {
//     obj1: {
//       question: "What is a circular permutation?",
//       answer: "A circular permutation is an arrangement of n distinct items around a circle, where two arrangements are considered identical if one is a rotation of the other. The classic example is seating guests around a round table: only the relative positions matter, not where the table starts."
//     },
//     obj2: {
//       question: "Why is the formula (n-1)! instead of n!?",
//       answer: "Every circular arrangement of n items corresponds to n different linear arrangements, because you can read the same circle starting from any of the n positions. To avoid counting each circular arrangement n times, divide n! by n, which gives (n minus 1) factorial. Equivalently, fix one item at a reference position and arrange the remaining n minus 1 items linearly."
//     },
//     obj3: {
//       question: "How do you arrange people around a round table?",
//       answer: "Fix one person at any seat to anchor the arrangement. The remaining n minus 1 people can be seated in the other n minus 1 seats in any order. The total number of distinct arrangements is (n minus 1) factorial. For 5 guests that gives 24 arrangements; for 6 guests, 120; for 10 guests, 362880."
//     },
//     obj4: {
//       question: "What is the difference between a circular and a linear permutation?",
//       answer: "A linear permutation arranges items in a row, so the starting position matters and the count is n factorial. A circular permutation arranges items around a circle, where rotations of the same arrangement are considered identical, so the count is (n minus 1) factorial. The factor of n captures exactly the n rotations of a single circular arrangement."
//     },
//     obj5: {
//       question: "When should I use a circular permutation?",
//       answer: "Whenever items are arranged in a cycle and absolute position does not matter, only relative position. Common cases include seating around a round table, arranging keys on a circular keyring, organizing periodic patterns, and any scheduling problem where the sequence loops back to its start. If the cycle also has a meaningful direction reversal (like a bracelet you can flip), divide further by 2."
//     }
//   }


//   const schemas = {
//     webApplication: {
//       "@context": "https://schema.org",
//       "@type": "WebApplication",
//       "name": "Circular Permutation Calculator",
//       "description": "Interactive tool that builds every distinct circular permutation of n items by anchoring one item and rotating the rest, illustrating the (n-1)! formula.",
//       "url": "https://www.learnmathclass.com/combinatorics/visual-tools/circular-permutation",
//       "applicationCategory": "EducationalApplication",
//       "operatingSystem": "Any",
//       "offers": {
//         "@type": "Offer",
//         "price": "0",
//         "priceCurrency": "USD"
//       },
//       "featureList": [
//         "Build every distinct circular permutation step by step with an animated build ring",
//         "Anchor visual that fixes one item at the top to factor out rotational symmetry",
//         "Adjustable n from 3 to 5 with the formula (n-1)! updating live in the header",
//         "Four transport buttons for step back, step forward, play, and reset, plus a speed slider",
//         "Mode switch between colored balls and letter labels",
//         "Completed grid that catalogs every arrangement as a mini circular card",
//         "Source row highlighting which item is in flight and which are already placed"
//       ],
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString(),
//       "inLanguage": "en-US",
//       "isAccessibleForFree": true,
//       "learningResourceType": "Interactive Tool",
//       "educationalLevel": "High School, College",
//       "keywords": "circular permutation, circular permutation formula, circular permutation calculator, circular permutation visualizer, (n-1)! formula, arranging people around a table, round table seating problem, rotational symmetry permutation, circular arrangement counting, permutation around a circle, circular permutation examples, cyclic permutation, circular arrangement formula, combinatorics circular permutation, interactive permutation tool"
//     },

//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         {
//           "@type": "ListItem",
//           "position": 1,
//           "name": "Home",
//           "item": "https://www.learnmathclass.com"
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Combinatorics",
//           "item": "https://www.learnmathclass.com/combinatorics"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Circular Permutation Calculator",
//           "item": "https://www.learnmathclass.com/combinatorics/visual-tools/circular-permutation"
//         }
//       ]
//     },

//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": faqQuestions[key].answer
//         }
//       }))
//     }
//   }


//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Circular Permutation Calculator: (n-1)! | Learn Math Class",
//         description: "Calculate circular permutations with the (n-1)! formula. Watch one item anchor at the top while the rest cycle through every distinct arrangement.",
//         keywords: keyWords.join(", "),
//         url: "/combinatorics/visual-tools/circular-permutation",
//         name: "Circular Permutation Calculator",
//         hubDescription: "Watch (n-1)! circular permutations build one by one — one item anchored at the top breaks the rotational symmetry while the remaining items cycle through every distinct seating around the circle. Adjust n and step through the build animation.",
//         category: "Permutations",
//         subCategory: ""
//       },

//     }
//   }
// }

// export default function CircularPermutationCalculator({seoData, sectionsContent, introContent, faqQuestions, schemas}) {


//   const genericSections = [
//     {
//       id: '0',
//       title: sectionsContent.obj0.title,
//       link: sectionsContent.obj0.link,
//       content: [
//         sectionsContent.obj0.content,
//       ]
//     },
//     {
//       id: '1',
//       title: sectionsContent.obj1.title,
//       link: sectionsContent.obj1.link,
//       content: [
//         sectionsContent.obj1.content,
//       ]
//     },
//     {
//       id: '2',
//       title: sectionsContent.obj2.title,
//       link: sectionsContent.obj2.link,
//       content: [
//         sectionsContent.obj2.content,
//       ]
//     },
//     {
//       id: '3',
//       title: sectionsContent.obj3.title,
//       link: sectionsContent.obj3.link,
//       content: [
//         sectionsContent.obj3.content,
//       ]
//     },
//     {
//       id: '4',
//       title: sectionsContent.obj4.title,
//       link: sectionsContent.obj4.link,
//       content: [
//         sectionsContent.obj4.content,
//       ]
//     },
//     {
//       id: '5',
//       title: sectionsContent.obj5.title,
//       link: sectionsContent.obj5.link,
//       content: [
//         sectionsContent.obj5.content,
//       ]
//     },
//     {
//       id: '6',
//       title: sectionsContent.obj6.title,
//       link: sectionsContent.obj6.link,
//       content: [
//         sectionsContent.obj6.content,
//       ]
//     },
//     {
//       id: '7',
//       title: sectionsContent.obj7.title,
//       link: sectionsContent.obj7.link,
//       content: [
//         sectionsContent.obj7.content,
//       ]
//     },
//     {
//       id: '8',
//       title: sectionsContent.obj8.title,
//       link: sectionsContent.obj8.link,
//       content: [
//         sectionsContent.obj8.content,
//       ]
//     },
//     {
//       id: '9',
//       title: sectionsContent.obj9.title,
//       link: sectionsContent.obj9.link,
//       content: [
//         sectionsContent.obj9.content,
//       ]
//     },
//     {
//       id: '10',
//       title: sectionsContent.obj10.title,
//       link: sectionsContent.obj10.link,
//       content: [
//         sectionsContent.obj10.content,
//       ]
//     },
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

//   ]

//   return (
//     <>
//       <Head>
//         <title>{seoData.title}</title>
//         <meta name="description" content={seoData.description} />
//         <meta name="keywords" content={seoData.keywords} />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

//         <meta property="og:title" content={seoData.title} />
//         <meta property="og:description" content={seoData.description} />
//         <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
//         <meta property="og:type" content="article" />
//         <meta property="og:site_name" content="Learn Math Class" />

//         <meta name="twitter:card" content="summary" />
//         <meta name="twitter:title" content={seoData.title} />
//         <meta name="twitter:description" content={seoData.description} />

//         <meta name="robots" content="index, follow" />

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
//         />

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
//         />

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
//         />
//       </Head>
//       {/* <GenericNavbar/> */}
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <OperaSidebar
//         side='right'
//         // topOffset='65px'
//         sidebarWidth='45px'
//         panelWidth='200px'
//         iconColor='white'
//         panelBackgroundColor='#f2f2f2'
//       />
//       <Breadcrumb/>
//       <br/>
//       <br/>
//       <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Circular Permutations</h1>
//       <br/>
//       <CircularPermutation/>
//       <br/>
//       <SectionTableOfContents sections={genericSections}
//         showSecondaryNav={true}
//         secondaryNavMode="siblings"
//         secondaryNavTitle="More in this Section"
//       />
//       <br/>
//       <br/>
//       <br/>
//       {/* <IntroSection
//         id={introContent.id}
//         title={introContent.title}
//         content={introContent.content}
//         backgroundColor='#f9fafb'
//         textColor="#06357a"
//       /> */}
//       <br/>
//       <KeyTermsCard
//         id="0"
//         title={sectionsContent.obj0.title}
//         content={sectionsContent.obj0.content}
//         after={sectionsContent.obj0.after}
//         variant="light"
//       />
//       <br/>
//       <Sections sections={genericSections}/>
//       <br/>
//       <br/>
//       <br/>
//       {/* <ScrollUpButton/> */}
//     </>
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
import CircularPermutation from '../../../../app/components/combinatorics/new-visualizers/scenes/CircularPermutations'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import circularPermutationsDiagrams from '@/app/components/combinatorics/new-visualizers/scenes/circularPermutationsDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('combinatorics', ['circular-permutations-short'])

  const keyWords = [
    'circular permutation',
    'circular permutation formula',
    'circular permutation visualizer',
    'visualize circular permutations',
    '(n-1)! formula',
    'arranging people around a table',
    'round table seating problem',
    'rotational symmetry permutation',
    'circular arrangement counting',
    'permutation around a circle',
    'circular permutation examples',
    'cyclic permutation',
    'circular arrangement formula',
    'combinatorics circular permutation',
    'interactive permutation tool'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Circular permutation](!/combinatorics/definitions#circular_permutation) — an arrangement of $n$ distinct items around a circle where arrangements that differ only by rotation are considered identical.

**Anchor** — the item [fixed at a reference position](!#the-anchor) to break the rotational symmetry. Once anchored, the other items are arranged relative to it.

[Rotational symmetry](!/combinatorics/definitions#circular_permutation) — the property that rotating a circular arrangement by any number of positions produces an arrangement that should be counted as the same one.

[(n-1)! formula](!/combinatorics/inclusion-exclusion#3) — the count of distinct [circular permutations](!/combinatorics/permutations#circular) of $n$ distinct items, equal to $n!$ [divided by the n rotations](!#why-n-1-instead-of-n) of each arrangement.

[Linear permutation](!/combinatorics/definitions#full_permutation) — for comparison: an arrangement of $n$ items in a line, counted by $n!$. The circular case factors out the $n$ rotations, giving $n!/n = (n - 1)!$.

**Reference position** — the slot on the circle where the anchor is placed. In this tool, the top of the build ring.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool opens with $n = 3$ items ready to build. The scene is split into three areas:

• A **source row** at the top showing the available items.

• A [build ring](!#the-build-ring) in the middle with $n$ slots arranged around a circle. The top slot is labeled **FIXED** and already holds the [anchor](!#the-anchor).

• A [completed grid](!#the-completed-grid) below, where every finished circular arrangement is recorded as a mini circle card.

To run it:

• Press **▶ Play** to build all $(n - 1)!$ arrangements automatically.

• Press **Step ▶** to advance one ball at a time.

• Press **◀** to step backward through the animation.

• Adjust the **Speed** slider to control how fast play advances.

The badge in the top right shows the formula $(n - 1)!$ for the current $n$ and the running count $k / (n - 1)!$ so progress against the total is always visible.`,
      before: ``,
      after: `The frozen frame above is the opening position, and it already contains the scenario's one big idea: before anything runs, the anchor is **in place**. Red sits at the top of the ring, dimmed in the source row, holding the reference position no arrangement will ever move it from.

Only two dashed slots remain — so even at rest, the frame announces the count: two free positions, $2! = 2$ circular arrangements. The circle's symmetry has been spent before the first ball flies.`,
      link: '',
    },

    obj2: {
      title: `The Anchor`,
      content: `The tool's central pedagogical move is the **anchor**: the first item is fixed at the top slot of the build ring throughout every arrangement. This is what makes the count [(n − 1)! instead of n!](!#why-n-1-instead-of-n).

Without anchoring, every circular arrangement would be counted $n$ times — once for each rotation that brings a different item to the top. Anchoring eliminates that redundancy: by pinning one item, only one representative of each rotation class ever appears.

The visual shows this directly:

• The top slot has a **solid** border and a **FIXED** label above it.

• The other slots have **dashed** borders and are numbered $\\#2, \\#3, \\dots, \\#n$ clockwise around the ring.

• Only the dashed slots get filled by the animation. The anchor never moves.

• In the source row, the anchor item stays dimmed throughout — it's out of play because it's already placed.`,
      before: ``,
      after: `The frozen frame above is the complete $n = 3$ run, and it is the anchor argument at its most checkable: two cards, both crowned by the same red ball, differing only in whether Blue sits clockwise-next or Green does. Try to draw a third circular arrangement of three items — every attempt is one of these two, rotated.

Had the tool not anchored, it would have produced $3! = 6$ rings — this pair plus four rotated duplicates. The anchor is not a restriction on the mathematics; it is a **choice of representative** for each rotation class, made once and enforced visually.`,
      link: '',
    },

    obj3: {
      title: `Adjusting n`,
      content: `The **n** stepper in the control bar sets the number of items. The visual layout supports:

• **n = 3** — produces $(3 - 1)! = 2$ arrangements. The minimum interesting case: with one anchor, only two items vary.

• **n = 4** — produces $(4 - 1)! = 6$ arrangements. Three items rotate around the anchor.

• **n = 5** — produces $(5 - 1)! = 24$ arrangements. Mini cards shrink to fit a $6$-column grid.

Changing $n$ resets the build state: the build ring repopulates with new slots, the source row updates, the completed grid empties, and the formula in the top-right corner refreshes.

The counts grow quickly — by $n = 5$ you're already at $24$ distinct circular arrangements, which is why the visual caps there. For larger $n$, use a calculator: $(6 - 1)! = 120$, $(7 - 1)! = 720$, $(10 - 1)! = 362{,}880$.`,
      before: ``,
      after: `The frozen frame above is the middle setting completed: $n = 4$, six ring cards in two rows of three. Six is a familiar number here — it is $3!$, the linear permutations of the three unanchored items, which is exactly what the circular count reduces to once the anchor is pinned.

Comparing the three settings is the quickest way to feel the formula: 2, 6, 24 — the factorial sequence, shifted down by one. A circular table of $n$ guests always has exactly as many seatings as a straight bench of $n - 1$.`,
      link: '',
    },

    obj4: {
      title: `The Build Ring`,
      content: `The build ring is the live workspace where one arrangement at a time is constructed:

• The **top slot** (slot $\\#1$) is the anchor. Always filled with the first item, never modified.

• The **other slots** are numbered $\\#2$ through $\\#n$ going clockwise. They fill in order as the animation runs.

• When a ball is in flight from the source row to a slot, a **dotted guide line** traces the path in the ball's own color, so you can track which item is moving where.

• In the source row above, an item that's already been placed in the current arrangement (or is the anchor) is **dimmed**. Only available items appear in full opacity.

• When all slots are filled, a **flash ring** briefly pulses around the build area. The completed arrangement is then copied to [the grid below](!#the-completed-grid) and the ring resets for the next one.`,
      before: ``,
      after: `The frozen frame above catches the second arrangement mid-build: Green has landed in slot #2, Blue is riding its dotted guide toward #3, and the [anchor](!#the-anchor) watches from the top, untouched as always.

Note what the ring's geometry does to the build: unlike the straight build areas of the other permutation tools, the slots here have no left or right — only clockwise-from-the-anchor. Position is meaningful purely as **relation to the fixed point**, which is the circular idea in miniature.`,
      link: '',
    },

    obj5: {
      title: `Transport Controls`,
      content: `The control bar offers four transport buttons plus a speed slider:

• **◀** (Step back) — walks the animation one step backward. Useful for re-examining an arrangement or pausing mid-build.

• **Step ▶** (Step forward) — advances one ball into [one slot of the ring](!#the-build-ring). Stop after each step to read off the partial arrangement.

• **▶ Play / ⏸ Pause** — runs the animation continuously until all $(n - 1)!$ arrangements are built, then auto-pauses.

• **↺ Reset** — clears the completed grid and starts over from the first arrangement.

The **Speed** slider controls how fast play advances. At higher speeds the fly and land timings shrink proportionally; at slower speeds you can clearly see each ball travel from source to its assigned slot and watch the dotted guide line in detail.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Mode Switch`,
      content: `The **Mode** switch at the start of the control bar toggles how items are rendered:

• **Balls mode** (default) — items appear as colored circles. Better for seeing positional structure at a glance and for tracking which item went where in the completed grid.

• **Letters mode** — items appear with letter labels. Better for reading off the actual sequence in each arrangement and matching it to algebraic notation like $(A, B, C, D)$.

The encoding is consistent across the source row, the build ring, the flying ball, and every mini card in [the completed grid](!#the-completed-grid). The anchor keeps its identity across modes — it's always the first item, always at the top of every ring.

The narration panel on the right also adapts to the current mode, so prose references match the visual.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `The Completed Grid`,
      content: `Below the build ring, the **completed** section catalogs every arrangement the tool has produced. Each entry is a mini circle card showing:

• The anchor at the top of its own small ring.

• The other $n - 1$ items in their assigned positions for that arrangement.

The grid layout adapts to $n$:

• **n = 3**: $2$ cards in $2$ columns.

• **n = 4**: $6$ cards in $3$ columns.

• **n = 5**: $24$ cards in $6$ columns.

Card size shrinks as the count grows so the whole catalog fits within the scene. A counter above the grid shows the running tally $k / (n - 1)!$. When all arrangements complete, the counter reaches the total and the animation auto-pauses, leaving every distinct circular permutation visible side by side.`,
      before: ``,
      after: `The frozen frame above is the full catalog at the tool's largest setting: $n = 5$, twenty-four ring cards in a six-column grid, every one crowned by the same anchor. This is the complete answer to "how many ways can five people sit at a round table" — drawn, not just computed.

Scan any column of cards and the uniqueness argument runs itself: no two rings agree, because with the anchor fixed, agreement anywhere would force agreement everywhere. Twenty-four is also $4!$ — the [linear permutations](!#related-concepts) of the four free guests, which is all a round table really asks for.`,
      link: '',
    },

    obj8: {
      title: `What Is a Circular Permutation`,
      content: `A **circular permutation** is an arrangement of $n$ distinct items around a circle, with the convention that two arrangements are the same if one is a rotation of the other. The count of distinct circular permutations is:

$$P_{\\text{circ}}(n) = (n - 1)!$$

The classic setting is a round table with $n$ guests. If you labeled the seats $1$ through $n$ and counted arrangements, you would get $n!$ — but a round table doesn't have labeled seats. Spinning the table doesn't change who is next to whom, which is the only structural information a circular arrangement carries.

The formula applies to any cyclic arrangement where positions matter only relative to each other: people around a campfire, keys on a circular keyring, beads on a closed loop, or steps in a periodic schedule.

On this page the idea runs live: from the [opening position](!#getting-started) the [build ring](!#the-build-ring) fills its free slots around [the anchor](!#the-anchor), [changing n](!#adjusting-n) rescales the count along the shifted [factorial](!/combinatorics/permutations) sequence 2, 6, 24, and the [completed grid](!#the-completed-grid) ends up holding one card per rotation class.

For deeper coverage, see the **circular permutation** section on the permutations theory page.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Why (n-1)! Instead of n!`,
      content: `Two equivalent derivations of $(n - 1)!$.

**By symmetry.** Start with all $n!$ linear arrangements. Wrap each one into a circle by joining the ends. Every distinct circular arrangement corresponds to exactly $n$ different linear ones — you can read the same circle starting from any of the $n$ positions. So divide:

$$\\frac{n!}{n} = (n - 1)!$$

**By anchoring.** Fix one item at a reference position. The remaining $n - 1$ items occupy the other $n - 1$ positions, in any order. That's a linear [permutation](!/combinatorics/permutations) of $n - 1$ items, which is $(n - 1)!$. No [double counting](!/combinatorics/counting-principles#4), because [the anchor](!#the-anchor) uniquely identifies each rotation class.

The tool uses the anchoring approach because it produces unique arrangements directly. You never have to build $n!$ candidates and then collapse $n$-fold redundancy — every arrangement on screen is already a distinct circular permutation, as the [completed grid](!#the-completed-grid) shows card by card.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `[Full permutation](!/combinatorics/visual-tools/full-permutation) — the linear case, $n!$ arrangements. The circular formula [divides out the n rotations](!#why-n-1-instead-of-n) of each linear one.

[Permutation with identical items](!/combinatorics/visual-tools/permutation-with-identical) — when some of the $n$ items are indistinguishable. Reduces the count by the factorial of each repeat group's size.

[Partial permutation without repetition](!/combinatorics/visual-tools/partial-permutation) — pick and arrange only $r$ items from a set of $n$. Formula $\\frac{n!}{(n - r)!}$.

[Combinations](!/combinatorics/visual-tools/combination) — selecting items where order doesn't matter. The companion concept to permutations.

**Necklace and bracelet counting** — generalizations where reflections (flips) are also factored out alongside rotations. The bracelet count for $n \\ge 3$ is $(n - 1)!/2$.

**Cyclic groups** — the algebraic structure behind rotational symmetry. The group of rotations of a circle with $n$ marked positions is $\\mathbb{Z}/n\\mathbb{Z}$.

**[Combinatorics calculator](!/combinatorics/calculator#circular-permutation)** — to compute $(n - 1)!$ for arbitrary $n$ values beyond the visual cap, see the **circular permutation calculator**.

[How to count circular arrangements](!/combinatorics/methods/circular-permutations) — the method by hand, step by step: fix one item and arrange the rest.

[Permutation with repetition](!/combinatorics/visual-tools/permutation-with-repetition) — reusing items around a circle breaks the rotation argument, because rotations of a repeated pattern can coincide.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
      link: '',
    },
    obj12: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
      link: '',
    },
    obj13: {
      title: ``,
      content: ``,
      before: ``,
      after: ``,
      link: '',
    },
    obj14: {
      title: ``,
      content: ``,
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


  const faqQuestions = {
    obj1: {
      question: "What is a circular permutation?",
      answer: "A circular permutation is an arrangement of n distinct items around a circle, where two arrangements are considered identical if one is a rotation of the other. The classic example is seating guests around a round table: only the relative positions matter, not where the table starts."
    },
    obj2: {
      question: "Why is the formula (n-1)! instead of n!?",
      answer: "Every circular arrangement of n items corresponds to n different linear arrangements, because you can read the same circle starting from any of the n positions. To avoid counting each circular arrangement n times, divide n! by n, which gives (n minus 1) factorial. Equivalently, fix one item at a reference position and arrange the remaining n minus 1 items linearly."
    },
    obj3: {
      question: "How do you arrange people around a round table?",
      answer: "Fix one person at any seat to anchor the arrangement. The remaining n minus 1 people can be seated in the other n minus 1 seats in any order. The total number of distinct arrangements is (n minus 1) factorial. For 5 guests that gives 24 arrangements; for 6 guests, 120; for 10 guests, 362880."
    },
    obj4: {
      question: "What is the difference between a circular and a linear permutation?",
      answer: "A linear permutation arranges items in a row, so the starting position matters and the count is n factorial. A circular permutation arranges items around a circle, where rotations of the same arrangement are considered identical, so the count is (n minus 1) factorial. The factor of n captures exactly the n rotations of a single circular arrangement."
    },
    obj5: {
      question: "When should I use a circular permutation?",
      answer: "Whenever items are arranged in a cycle and absolute position does not matter, only relative position. Common cases include seating around a round table, arranging keys on a circular keyring, organizing periodic patterns, and any scheduling problem where the sequence loops back to its start. If the cycle also has a meaningful direction reversal (like a bracelet you can flip), divide further by 2."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Circular Permutation Visualizer",
      "description": "Visualize every distinct circular permutation of n items by anchoring one at the top while the rest cycle through every arrangement. Illustrates the (n-1)! formula step by step.",
      "url": "https://www.learnmathclass.com/combinatorics/visual-tools/circular-permutation",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Build every distinct circular permutation step by step with an animated build ring",
        "Anchor visual that fixes one item at the top to factor out rotational symmetry",
        "Adjustable n from 3 to 5 with the formula (n-1)! updating live in the header",
        "Four transport buttons for step back, step forward, play, and reset, plus a speed slider",
        "Mode switch between colored balls and letter labels",
        "Completed grid that catalogs every arrangement as a mini circular card",
        "Source row highlighting which item is in flight and which are already placed"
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
      "keywords": "circular permutation, circular permutation formula, circular permutation visualizer, visualize circular permutations, (n-1)! formula, arranging people around a table, round table seating problem, rotational symmetry permutation, circular arrangement counting, permutation around a circle, circular permutation examples, cyclic permutation, circular arrangement formula, combinatorics circular permutation, interactive permutation tool"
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
          "name": "Circular Permutation Visualizer",
          "item": "https://www.learnmathclass.com/combinatorics/visual-tools/circular-permutation"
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


  // Frozen-state framed units (Line 1): the tool's phases + the three enumerations.
  const d = circularPermutationsDiagrams;
  const u = (key, caption, text) => demoUnitFrame({ svg: d[key], caption, text });
  const stateUnits = {
    idle: u('idle', 'n = 3, idle, frozen',
      'The anchor is already seated: Red at the top of the ring, dimmed in the source, with two dashed slots waiting — the symmetry spent before the first move.'),
    building: u('building', 'n = 3 mid-build, frozen',
      'The second arrangement under way: Green landed in slot #2, Blue riding its dotted guide to #3, and the FIXED anchor untouched at the top.'),
    n3: u('n3', 'n = 3 complete, frozen',
      'Two ring cards, both crowned by the same red anchor, differing only in which neighbor sits clockwise — the whole of (3−1)! = 2.'),
    n4: u('n4', 'n = 4 complete, frozen',
      'Six ring cards in two rows: (4−1)! = 3! — a round table of four holds exactly as many seatings as a straight bench of three.'),
    n5: u('n5', 'n = 5 complete, frozen',
      'The full catalog: twenty-four ring cards in six columns, one per rotation class — every way five guests can circle a table.'),
  };

  // Per-state panel explanations (Line 1). Rendered under the right panel's
  // step row through processContent — same-page !# anchors work.
  const explanations = {
    idle: `The anchor sits at the top before anything runs — the circle's rotational freedom is already spent, and only the dashed slots carry choice. [Learn more about getting started](!#getting-started) · [What is a circular permutation](!#what-is-a-circular-permutation)`,
    building: `One arrangement is being built around the fixed point: positions here mean nothing but clockwise-distance from the anchor. [Learn more about the build ring](!#the-build-ring) · [What is a circular permutation](!#what-is-a-circular-permutation)`,
    n3: `Both arrangements share the anchored top and differ only in one swap — try to draw a third and you will only rotate one of these. [Learn more about the anchor](!#the-anchor) · [What is a circular permutation](!#what-is-a-circular-permutation)`,
    n4: `Six seatings for four guests: (4−1)! = 3!, the linear permutations of the three unanchored items — the shifted factorial in action. [Learn more about adjusting n](!#adjusting-n) · [What is a circular permutation](!#what-is-a-circular-permutation)`,
    n5: `Twenty-four cards, one per rotation class: the complete answer to the round-table question, with no duplicate ever produced. [Learn more about the completed grid](!#the-completed-grid) · [What is a circular permutation](!#what-is-a-circular-permutation)`,
  };

  const instructions = [
    'The **Mode** switch at the left of the control bar toggles between **● Balls** (numbered coloured balls) and **A Letters** (letter labels). [Learn more about the mode switch](!#mode-switch)',
    'The **n** stepper sets the number of items from 3 to 5; changing it resets the build and updates $(n-1)!$ in the header. [Learn more about adjusting n](!#adjusting-n)',
    '**Step ▶** moves one ball into the next slot, **◀ Back** undoes one step, **▶ Play** builds every arrangement, **↺ Reset** clears the grid, and the **Speed** slider (0.3 to 3) sets the pace. [Learn more about the transport controls](!#transport-controls)',
    'The two lines at the top right of the scene show $(n-1)!$ with its total and the status: **Arrangements** $k$ of the total, or **Complete**. [Learn more about getting started](!#getting-started)',
    'Red ball 1 is the **anchor**: it sits in the solid **FIXED** slot at the top of the ring in every arrangement and stays dimmed in the source row. [Learn more about the anchor](!#the-anchor)',
    'The other slots of the **build ring** are numbered clockwise from $\\#2$; each ball flies in along a dotted guide line, and a flash ring marks a full ring. [Learn more about the build ring](!#the-build-ring)',
    'Finished arrangements are added under **COMPLETED** as small ring cards, each with the anchor on top, counted as $k / (n-1)!$. [Learn more about the completed grid](!#the-completed-grid)',
    'The **right panel** shows the **Anchor** row with its progress and explains why fixing one item divides $n!$ by $n$. [Learn more about why the count is (n − 1)!](!#why-n-1-instead-of-n)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real CircularPermutation tool
     (opens at n = 3, balls mode, idle; Red is FIXED at the top of the ring).
     Step ▶ starts a ball flight (rAF + timer): every Step click is followed by an
     until on "no ball in flight", so instant replay lands on the same state.
     Play runs to "Complete · t / t" (until). n is only changed while the grid
     is empty (the tool crashes when n changes with completed cards). */
  const LANDED = 'svg.vt-scene-svg:not(:has(g[style*="translate"]))'
  const demos = {
    'the-build-ring': {
      title: 'One ring, slot by slot',
      script: [
        { say: `TAP Step ▶
Blue ball 2 flies into slot #2.
Red 1 already FIXED at the top.` },
        { click: { button: 'Step ▶', exact: true } },
        { until: LANDED },
        { wait: 2600 },
        { say: `TAP Step ▶
Green ball 3 → slot #3.
Ring full: 1, 2, 3 clockwise.` },
        { click: { button: 'Step ▶', exact: true } },
        { until: LANDED },
        { wait: 2600 },
        { say: `TAP Step ▶
Flash ring around the build area.
Arrangements: 1 / 2.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2600 },
        { say: `TAP Step ▶
First ring card recorded.
COMPLETED 1 / 2. Anchor stays put.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2600 },
        { say: `TAP Step ▶
Green 3 → slot #2 this time.
Second arrangement: the swap.` },
        { click: { button: 'Step ▶', exact: true } },
        { until: LANDED },
        { wait: 2800 },
      ],
    },
    'adjusting-n': {
      title: 'n = 4: six rings',
      script: [
        { say: `TAP +
n = 4. Slots #2, #3, #4 around the anchor.
Header: (4−1)! = 6.` },
        { click: { button: '+', exact: true } },
        { wait: 2600 },
        { say: `SLIDE Speed → 3
Fastest setting.
Flights take a third of the time.` },
        { slide: { range: 0 }, to: 3, ms: 1200 },
        { wait: 2000 },
        { say: `TAP ▶ Play
Complete · 6 / 6.
Six ring cards, each crowned by Red.` },
        { click: { button: '▶ Play', exact: true } },
        { until: { text: 'Complete · 6 / 6' }, ms: 20000 },
        { wait: 2800 },
        { say: `TAP the Mode switch
Letters: A at the top of every card.
B, C, D in the other three seats.` },
        { click: '.vt-switch' },
        { wait: 2800 },
        { say: `TAP ↺ Reset
Grid cleared. n = 4 kept.
Press Play or Step to begin.` },
        { click: { button: '↺ Reset', exact: true } },
        { wait: 2600 },
      ],
    },
    'transport-controls': {
      title: 'Slow speed, Back, n = 5',
      script: [
        { say: `SLIDE Speed → 0.3
Slowest setting.
Each flight is easy to follow.` },
        { slide: { range: 0 }, to: 0.3, ms: 1200 },
        { wait: 2000 },
        { say: `TAP Step ▶
Blue ball 2 drifts into slot #2
along its dotted guide line.` },
        { click: { button: 'Step ▶', exact: true } },
        { until: LANDED },
        { wait: 2400 },
        { say: `TAP ◀ Back
Ball 2 leaves slot #2.
Only the FIXED anchor remains.` },
        { click: { button: '◀ Back', exact: true } },
        { wait: 2600 },
        { say: `TAP +
n = 4. Header: (4−1)! = 6.` },
        { click: { button: '+', exact: true } },
        { wait: 2200 },
        { say: `TAP +
n = 5. (5−1)! = 24.
+ greys out: 5 is the maximum.` },
        { click: { button: '+', exact: true } },
        { wait: 2800 },
      ],
    },
  }

  return {
    props: {
      pageVideos,
      instructions,
      demos,
      relatedTools: getRelatedTools('circular-permutation'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      stateUnits,
      explanations,
      seoData: {
        title: "Circular Permutation Visualizer: (n-1)! | Learn Math Class",
        description: "Visualize circular permutations with the (n-1)! formula. Watch one item anchor at the top while the rest cycle through every distinct circular arrangement.",
        keywords: keyWords.join(", "),
        url: "/combinatorics/visual-tools/circular-permutation",
        name: "Circular Permutation Visualizer",
        hubDescription: "Watch (n-1)! circular permutations build one by one — one item anchored at the top breaks the rotational symmetry while the remaining items cycle through every distinct seating around the circle. Adjust n and step through the build animation.",
        category: "Permutations",
        subCategory: "",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="42" r="22" fill="none" stroke="#B5D4F4" stroke-width="0.9" stroke-dasharray="3,2"/><circle cx="40" cy="20" r="9.5" fill="none" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5"/><circle cx="60.93" cy="35.20" r="7" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="52.93" cy="59.80" r="7" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="27.07" cy="59.80" r="7" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="19.07" cy="35.20" r="7" fill="#85B7EB" stroke="#0C447C" stroke-width="1"/><circle cx="40" cy="20" r="7" fill="#FAC775" stroke="#854F0B" stroke-width="1.4"/><text x="40" y="45" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">(n&#8722;1)!</text></svg>`
      },

    }
  }
}

export default function CircularPermutationVisualizer({ pageVideos, instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, stateUnits, explanations}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <CircularPermutation explanations={explanations}/>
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

  // Landing block for the circular permutation post (app/api/db/post-landings/combinatorics.landings.json).
  const circularPermutationsWidget = (
    <MediaWidget
      key={'circular-permutations'}
      id="circular-permutations"
      layout="compact"
      title="Why a circle gives (n − 1)!"
      media={pageVideos['circular-permutations-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'Every second seat', content: 'Three women and three men sit at a round table, and no two women sit side by side. Seat the women first, in every second chair: in a circle that is $(3 - 1)! = 2$ ways. Now the table is no longer symmetric, because the free chairs are different: each one is between two particular women. So the men have $3! = 6$ ways, not $2$. In all there are $2 \\cdot 6 = 12$ ways.' },
        { style: 'try', content: 'Five friends sit at a round table at random. What is the chance that Ann and Ben sit side by side?', answer: '$\\frac{1}{2}$. Glue Ann and Ben into one person. Now there are $4$ people in a circle, $(4 - 1)! = 6$ ways, and the two can sit as Ann-Ben or Ben-Ann, so $12$ ways. That is half of all $(5 - 1)! = 24$. Another way to see it: two of the four chairs left are next to Ann.' },
      ]}
      links={{ related: [
        { url: '#the-anchor', label: 'Why one item stays in place', kicker: 'On this page' },
        { url: '/combinatorics/permutations#circular', label: 'Circular permutations', kicker: 'Lesson' },
      ] }}
    />
  )
  const withWidget = (section, widget) => ({ ...section, content: [widget, ...section.content] })

  const genericSections = [
    plain('obj0', 'key-terms'),
    stateRow('obj1', 'getting-started', 'idle'),
    stateRow('obj2', 'the-anchor', 'n3'),
    withDemo(stateRow('obj3', 'adjusting-n', 'n4')),
    withDemo(stateRow('obj4', 'the-build-ring', 'building')),
    withDemo(plain('obj5', 'transport-controls')),
    plain('obj6', 'mode-switch'),
    stateRow('obj7', 'the-completed-grid', 'n5'),
    plain('obj8', 'what-is-a-circular-permutation'),
    withWidget(plain('obj9', 'why-n-1-instead-of-n'), circularPermutationsWidget),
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Circular Permutations</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
      <br/>
      <CircularPermutation explanations={explanations}/>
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