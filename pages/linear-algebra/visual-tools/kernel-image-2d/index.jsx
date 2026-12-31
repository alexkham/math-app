// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import KernelImage from '../../../../app/components/linear-algebra copy/r2-visualizers/kernel-image/KernelImage'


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
//         url: "/linear-algebra/visual-tools/kernel-image-2d",
//          name: "name"
//       },
        
//        }
//     }
//    }

// export default function PageTemplate({seoData,sectionsContent , introContent, relatedTools }) {

    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'-50px'}}>Kernel and Image</h1>
//    <br/>
//    <div style={{transform:'scale(0.9)'}}>
//    <KernelImage/>
//    </div>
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
import KernelImage from '../../../../app/components/linear-algebra copy/r2-visualizers/kernel-image/KernelImage'
import { SCENARIOS as KI_SCENARIOS } from '../../../../app/components/linear-algebra copy/r2-visualizers/kernel-image/KernelImage'
import kernelImageDiagrams, { groupOf } from '../../../../app/components/linear-algebra copy/r2-visualizers/kernel-image/kernelImageDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords=[
    'kernel and image',
    'kernel of a matrix',
    'image of a matrix',
    'null space',
    'column space',
    'rank of matrix',
    'nullity',
    'rank-nullity theorem',
    'kernel image visualizer',
    'linear transformation visualizer',
    '2D linear map',
    'interactive kernel image',
    'matrix kernel calculator',
    'matrix image calculator',
    'linear algebra kernel'
  ]


    const sectionsContent={

    obj0:{
      title:`Key Terms`,
      content:`[Kernel (Null Space)](!/linear-algebra/definitions#null_space) &mdash; The set of all [vectors](!/linear-algebra/definitions#vector) $v$ in the domain such that $Av = 0$. The directions the [matrix](!/linear-algebra/definitions#matrix) collapses to the origin.

[Image (Column Space)](!/linear-algebra/definitions#image) &mdash; The set of all outputs $Av$ as $v$ ranges over the domain. The reachable region in the codomain, equal to the [span](!/linear-algebra/definitions#span) of the columns of $A$.

[Rank](!/linear-algebra/definitions#rank) &mdash; The [dimension](!/linear-algebra/definitions#dimension) of the image. For a $2 \\times 2$ matrix, rank is 0, 1, or 2.

[Nullity](!/linear-algebra/definitions#nullity) &mdash; The dimension of the kernel. For a $2 \\times 2$ matrix, nullity is 0, 1, or 2.

[Rank-Nullity Theorem](!/linear-algebra/definitions#rank_nullity_theorem) &mdash; For any $2 \\times 2$ matrix $A$, $\\dim(\\ker A) + \\dim(\\text{im } A) = 2$. What gets collapsed plus what gets reached always equals the input dimension.

[Nilpotent](!/linear-algebra/definitions#nilpotent_matrix) &mdash; A matrix with $A^2 = 0$. In rank-1 cases the kernel and image are the same line.`,
      before:``,
      after:``,
      link:'',
    },
    obj1:{
      title:`Getting Started &mdash; Dual Canvas Layout`,
      content:`The visualizer has two side-by-side canvases. The left is the domain (input space); the right is the codomain (output space). The [matrix](!/linear-algebra/matrix#1) $A$ lives between them in the center column.

&bull; **Left canvas** &mdash; drag the orange handle to place vector $v$. A red dashed line marks the kernel of $A$.
&bull; **Right canvas** &mdash; shows $Av$ in cyan. A green line marks the image of $A$.
&bull; **Center** &mdash; the four-cell matrix $A$, an explanation of the current preset, a properties card with [rank](!/linear-algebra/matrix/rank#1) and [determinant](!/linear-algebra/determinants#1), and a sweep playback panel.

The fundamental relationship: every vector you place on the left has a counterpart on the right computed by $Av$. The kernel is the set of inputs that get sent to the origin; the image is the set of all reachable outputs.

For exact step-by-step results on your own input, use the [null space](https://calculatematrix.com/matrix-calculators/nullspace) and [column space](https://calculatematrix.com/matrix-calculators/column-space) calculators on CalculateMatrix.`,
      before:``,
      after:``,
      link:'',
    },
    obj2:{
      title:`Dragging v and Spotting the Kernel`,
      content:`Click and drag anywhere on the left canvas to set the position of $v$. The right canvas updates instantly.

&bull; **Drag $v$ onto the red dashed line** (when rank is 1) &mdash; $Av$ collapses to the origin and a red dashed ring appears in the codomain. The properties card flips "v in ker A?" to "yes &mdash; collapses".
&bull; **Drag $v$ along the kernel line** &mdash; $Av$ stays at zero the whole way. The kernel is a whole line of [vectors](!/linear-algebra/vectors#1), not a single point.
&bull; **Drag $v$ off the kernel** &mdash; $Av$ jumps back to the image line, scaled by how far $v$ sits from the kernel.

When $A$ has rank 2, the kernel shows as a small ring around the origin labeled $\\ker A = \\{0\\}$ &mdash; only the zero vector is annihilated. When $A$ is the zero map, the kernel fills the entire canvas in concentric rings: every direction is annihilated.`,
      before:``,
      after:``,
      link:'',
    },
    obj3:{
      title:`Av and the Image Line on the Right`,
      content:`The right canvas shows the codomain. Watch where $Av$ lands as you drag $v$ on the left.

&bull; **Rank 2** &mdash; $Av$ can be anywhere in the plane. No image line drawn; the entire plane is the image.
&bull; **Rank 1** &mdash; $Av$ is confined to a single line through the origin. Drag $v$ in any direction; $Av$ slides along that one green line.
&bull; **Rank 0** &mdash; $Av$ is permanently at the origin no matter where $v$ is. A small green disk marks $\\text{im } A = \\{0\\}$.

The green image line spans the same direction as the columns of $A$. That is the geometric meaning of "column space": stack the columns side by side, and they [span](!/linear-algebra/vector-spaces/span#1) the image.`,
      before:``,
      after:``,
      link:'',
    },
    obj4:{
      title:`Editing the Matrix A Directly`,
      content:`Card 01 (Multiplication) shows the equation $Av = A \\cdot v$ with the four entries of $A$ as editable input fields. Type a new value or use the arrow keys to step by 0.1.

&bull; **Change a top-row entry** &mdash; the first component of $Av$ updates. The expansion in the middle column shows the [dot product](!/linear-algebra/vectors/dot-product#1) explicitly: $a_{11} \\cdot v_1 + a_{12} \\cdot v_2$.
&bull; **Set both columns parallel** &mdash; rank drops to 1, the kernel line appears, the image collapses to a line. Watch the properties card switch from rank 2 to rank 1.
&bull; **Set all four entries to zero** &mdash; rank is 0, the entire canvas becomes the kernel.

Editing the matrix breaks the connection to whichever preset was active, but you can always click a scenario to snap back to a canonical example.`,
      before:``,
      after:``,
      link:'',
    },
    obj5:{
      title:`Sweep Playback &mdash; Tracing the Image of a Circle`,
      content:`The sweep panel animates $v$ around a circle from $0\\deg$ to $360\\deg$, leaving a fading trail in both canvases.

&bull; **Play** &mdash; orange trail dots paint a circle on the left; cyan trail dots paint the image of that circle on the right.
&bull; **Step buttons** &mdash; advance or rewind by $30\\deg$ for frame-by-frame inspection.
&bull; **Scrub slider** &mdash; drag to any angle; the trail clears when scrubbing.
&bull; **Reset** &mdash; clear the trail and return $v$ to its starting angle.

The right-side trail reveals what $A$ does to circles: a rank-2 matrix maps a circle to an ellipse, a rank-1 matrix collapses the entire circle to a line segment, and a rank-0 matrix collapses it to a single point at the origin.`,
      before:``,
      after:``,
      link:'',
    },
    obj6:{
      title:`Preset Scenarios &mdash; Three Rank Categories`,
      content:`The scenarios split across the left and right panels by rank category.

&bull; **Full rank (rank 2)** &mdash; identity, rotate (with a dropdown for $30\\deg$ through $270\\deg$), horizontal shear, and a generic rotate-and-stretch. Kernel is just the origin; image is the entire plane.
&bull; **Image is a line (rank 1)** &mdash; project to x-axis, project to $y = x$, project to the $30\\deg$ line, outer product (oblique projection), and a nilpotent matrix where kernel and image coincide on the x-axis.
&bull; **Image is origin (rank 0)** &mdash; the zero map. Everything collapses.

Each scenario triggers a brief explanation in the center column describing what makes it structurally interesting. The nilpotent case is especially instructive: $\\ker A = \\text{im } A$, so applying $A$ twice annihilates everything.`,
      before:``,
      after:``,
      link:'',
    },
    obj7:{
      title:`Display Layer Toggles`,
      content:`The chip strip above the matrix toggles which visual elements appear in both canvases.

&bull; **grid** &mdash; standard integer grid in both spaces. Off for a cleaner background.
&bull; **kernel** &mdash; the red dashed line (or ring) marking $\\ker A$. Off to hunt for the kernel by dragging $v$ and watching for $Av$ to vanish.
&bull; **image** &mdash; the green line marking $\\text{im } A$. Off to discover the image from sweep trails.
&bull; **trail** &mdash; the fading dots left by sweep playback. Off for static snapshots.
&bull; **swarm** &mdash; 140 sample points scattered across the domain, with their images on the codomain. Useful for seeing how the whole plane maps at once.
&bull; **labels** &mdash; the $v$, $Av$, $\\ker A$, $\\text{im } A$ tags.

Combination tip: turn on swarm and turn off grid &mdash; the deformation of the plane by $A$ becomes vivid.`,
      before:``,
      after:``,
      link:'',
    },
    obj8:{
      title:`Defining the Kernel and Image`,
      content:`For a linear map $A: \\mathbb{R}^n \\to \\mathbb{R}^m$, two natural [subspaces](!/linear-algebra/vector-spaces/subspaces#1) emerge.

The **kernel** (or null space) is everything $A$ sends to zero:

$$\\ker A = \\{v \\in \\mathbb{R}^n : Av = 0\\}$$

This is a subspace of the domain. It captures what information $A$ destroys.

The **image** (or column space) is everything $A$ can produce:

$$\\text{im } A = \\{Av : v \\in \\mathbb{R}^n\\} = \\text{span}(\\text{columns of } A)$$

This is a subspace of the codomain. It captures what outputs are reachable.

For deeper treatment see **kernel theory page**, **image of a linear map**, and **column space**.`,
      before:``,
      after:``,
      link:'',
    },
    obj9:{
      title:`Three Rank Cases for 2x2 Matrices`,
      content:`A $2 \\times 2$ matrix $A$ falls into exactly one of three structural cases, classified by rank.

&bull; **Rank 2 (invertible)** &mdash; $\\det(A) \\neq 0$. The kernel is trivial ($\\{0\\}$ only) and the image is all of $\\mathbb{R}^2$. The map is one-to-one and onto.
&bull; **Rank 1** &mdash; $\\det(A) = 0$ but $A$ is not zero. The kernel is a line through the origin (one direction collapses) and the image is also a line through the origin (one direction reaches). The two lines can be perpendicular (orthogonal projection), at an angle (oblique projection), or identical (nilpotent).
&bull; **Rank 0** &mdash; $A = 0$. The kernel is all of $\\mathbb{R}^2$ and the image is just the origin. Every input gets annihilated.

The rank can be detected from the determinant alone for $2 \\times 2$ matrices: nonzero means rank 2, zero with at least one nonzero entry means rank 1, all zeros means rank 0.

For more see **matrix rank**, **invertible matrices**, and **nilpotent matrices**.`,
      before:``,
      after:``,
      link:'',
    },
    obj10:{
      title:`The Rank-Nullity Theorem`,
      content:`For any $2 \\times 2$ matrix $A$, the dimensions of the kernel and image always add to 2:

$$\\dim(\\ker A) + \\dim(\\text{im } A) = 2$$

More generally, for a matrix with $n$ columns,

$$\\text{nullity}(A) + \\text{rank}(A) = n$$

The intuition: every input direction either gets annihilated (counts toward the kernel) or makes it through (counts toward the image). There is no third category.

Reading off the visualizer: the properties card prints the rank-nullity equation live for the current $A$. A rank-2 matrix has $0 + 2 = 2$; a rank-1 matrix has $1 + 1 = 2$; the zero matrix has $2 + 0 = 2$. The total never changes.

For comprehensive coverage see **rank-nullity theorem**, **dimension formula**, and **fundamental theorem of linear maps**.`,
      before:``,
      after:``,
      link:'',
    },
    obj11:{
      title:`Related Concepts`,
      content:`[Column Space](!/linear-algebra/visual-tools/four-fundamental-subspaces) &mdash; same as the image; spanned by the columns of $A$.

**[Null Space](!/linear-algebra/vector-spaces/fundamental-spaces#4)** &mdash; same as the kernel; solutions to $Av = 0$.

[Rank of a Matrix](!/linear-algebra/visual-tools/matrix-rank) &mdash; the [dimension](!/linear-algebra/vector-spaces/dimension#1) of the image, equal to the number of linearly independent columns.

[Determinant](!/linear-algebra/visual-tools/matrix-determinant) &mdash; for a $2 \\times 2$ matrix, $\\det(A) = 0$ exactly when the matrix has nontrivial kernel.

[Linear Independence](!/linear-algebra/visual-tools/span-independence-2d) &mdash; the columns of $A$ are linearly independent if and only if $A$ has rank 2.

[Invertible Matrices](!/linear-algebra/visual-tools/matrix-inverse) &mdash; the case where kernel is trivial and image is the full codomain.

**[Row Space and Four Fundamental Subspaces](!/linear-algebra/vector-spaces/fundamental-spaces)** &mdash; kernel and image of $A$ together with kernel and image of $A^T$ form the four fundamental subspaces of linear algebra.

**[Rank-Nullity Theorem](!/linear-algebra/transformations/image-kernel#6)** &mdash; the dimension equation that ties kernel and image together.`,
      before:``,
      after:``,
      link:'',
    },
    obj12:{
      title:`Full Rank: Nothing Collapses`,
      content:`Four presets are invertible. The frozen pair below shows the rotation: on the left, the domain with its kernel; on the right, the codomain with its image.

Neither highlight has anything to draw. The kernel is just the origin — no non-zero vector is sent to zero — and the image is the entire codomain plane rather than a line. Every $v$ you drag produces an $Av$ of the same length, turned but never flattened.`,
      before:``,
      after:`This is the case where the two canvases carry the least information, and that absence is itself the lesson: kernel and image only become **visible objects** when the map loses something.

In rank-nullity terms, $\\operatorname{rank} + \\operatorname{nullity} = 2$ is satisfied by $2 + 0$. The image uses both available dimensions, so the kernel gets none. That accounting is what makes the map invertible — no two vectors share an image, so $A^{-1}$ exists and can undo it.`,
      link:'',
    },
    obj13:{
      title:`Rank 1: a Kernel Line and an Image Line`,
      content:`Five presets are singular with rank 1, and this is where both canvases finally have something to show. The frozen pair is the projection onto the x-axis.

On the left, a red **kernel line**: every vector along it is sent to the origin. On the right, a green **image line**: everything in the domain lands somewhere on it. Both are one-dimensional.`,
      before:``,
      after:`Drag $v$ onto the kernel line and $Av$ collapses to a point at the origin on the right — the clearest demonstration in the tool that information is being destroyed. Drag $v$ anywhere else and $Av$ moves along the image line but never leaves it.

Here rank-nullity reads $1 + 1 = 2$, and the two canvases show the two halves of that sum simultaneously. Note the kernel and image need not be perpendicular, or even different lines: for the projection onto $y = x$ they are perpendicular, while the nilpotent preset has a kernel and image that coincide — the same line playing both roles, which is exactly what makes $A^2 = 0$.`,
      link:'',
    },
    obj14:{
      title:`Rank 0: Everything Goes to the Origin`,
      content:`One preset takes it to the limit. The zero matrix sends every vector to the origin, so the codomain canvas shows a single point and no image line at all.

On the left the kernel is not a line but the **whole plane** — shading everything, since there is no vector the map does not annihilate.`,
      before:``,
      after:`Rank-nullity still balances, at the extreme: $0 + 2 = 2$. The image has dimension 0 and the kernel dimension 2.

Comparing this against the rank-1 case is the point of having it. Both are singular and both have $\\det = 0$, but the projection keeps one dimension of information while the zero map keeps none. Rank distinguishes them; the determinant cannot. That is the practical argument for rank as the finer measure of what a matrix does.`,
      link:'',
    },
    obj15:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
    },
    obj16:{
      title:`The Properties Card`,
      content:`Card 02 (Properties) sits under the explanation card in the center column. It summarizes what $A$ does and updates with every preset, every edit of $A$ and every drag of $v$.

&bull; **Rank A** &mdash; $2$, $1$ or $0$: the number of independent columns of $A$.
&bull; **dim ker A** &mdash; the dimension of the kernel, in red like the kernel line or ring on the left canvas.
&bull; **dim im A** &mdash; the dimension of the image, in green like the image line on the right canvas.
&bull; **Determinant** &mdash; nonzero exactly when the rank is $2$; it drops to $0$ as soon as the two columns become parallel.
&bull; **v &isin; ker A?** &mdash; the one row that depends on $v$. It reads **no (trivial)** at rank 2 and **always** at rank 0; at rank 1 it switches from **no** to **yes &mdash; collapses** when $v$ lies on the kernel line.

The bottom line adds the two dimensions: dim ker + dim im $= 2$. The split between them changes from preset to preset, but the total never does, because the domain is always the plane. Watching that line while switching from Identity ($0 + 2$) to Project to x ($1 + 1$) to Zero map ($2 + 0$) is the quickest way to see [the rank-nullity theorem](!#the-rank-nullity-theorem) at work.`,
      before:``,
      after:``,
      link:'',
    }
  }



  /* ---- frozen-state demonstration units (Line 1) ----
     Each still composes BOTH of the tool's canvases - domain with the kernel,
     codomain with the image - into one SVG, built from the component's own
     SVGRender in its own composition order. See kernelImageDiagrams.js. */
  const unit = (key, caption, text) => demoUnitFrame({ svg: kernelImageDiagrams[key], caption, text })

  const stateUnits = {
    full: unit('full', 'Full rank (rotation), frozen',
      'Neither canvas has a highlight to draw: the kernel is only the origin and the image is the whole ' +
      'plane. v and Av have the same length - turned, never flattened.'),
    rankOne: unit('rankOne', 'Rank 1 (projection to x), frozen',
      'Both lines finally appear - the red kernel line on the left, the green image line on the right. ' +
      'Everything in the domain lands somewhere on that one green line.'),
    zero: unit('zero', 'Rank 0 (the zero map), frozen',
      'The codomain is a single point at the origin, and the kernel on the left is the entire plane ' +
      'rather than a line.'),
  }


  /* ---- per-scenario panel notes (Line 1) ----
     Case A: KernelImage already accepts explanationOverride with a byPreset map,
     and ExplanationCard REPLACES rather than merges, so each override spreads
     the tool's own SCENARIOS entry and appends the anchor to `body`. All ten
     scenarios are covered; each points at the section for its rank category.
     The card renders with dangerouslySetInnerHTML, so the anchors are raw HTML. */
  const faqQuestions = {
    obj1: {
      question: "What is the kernel of a matrix?",
      answer: "The kernel of a matrix A is the set of all vectors v such that A times v equals the zero vector. Geometrically it is the set of inputs the matrix collapses to the origin. For a 2 by 2 matrix the kernel is either just the origin, a line through the origin, or the entire plane."
    },
    obj2: {
      question: "What is the image of a matrix?",
      answer: "The image of a matrix A is the set of all possible outputs A times v as v ranges over the domain. It is also called the column space because it equals the span of the columns of A. For a 2 by 2 matrix the image is either the origin, a line, or the entire plane."
    },
    obj3: {
      question: "What does the rank of a matrix tell you?",
      answer: "The rank is the dimension of the image. A rank 2 matrix is full rank: it has trivial kernel and its image is the entire plane. A rank 1 matrix collapses one direction and produces a line as image. A rank 0 matrix is the zero matrix and sends everything to the origin."
    },
    obj4: {
      question: "What is the rank-nullity theorem?",
      answer: "For any 2 by 2 matrix, the dimension of the kernel plus the dimension of the image equals 2. More generally for a matrix with n columns, the nullity plus the rank equals n. This relates the size of what is collapsed to the size of what is reached."
    },
    obj5: {
      question: "How do you find the kernel of a 2 by 2 matrix?",
      answer: "Solve the system A times v equals zero by writing the two linear equations from each row and finding all v that satisfy both. If the determinant is nonzero, the only solution is the zero vector. If the determinant is zero, the solutions form a line through the origin."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Kernel and Image 2D Visualizer",
      "description": "Drag a vector on the left canvas and watch its image Av on the right. Visualize the kernel, image, rank, determinant, and rank-nullity for any 2x2 matrix.",
      "url": "https://www.learnmathclass.com/linear-algebra/visual-tools/kernel-image-2d",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Side-by-side domain and codomain canvases with live coupling",
        "Drag vector v on the domain and watch image Av on the codomain",
        "Red dashed kernel line and green image line update with the matrix",
        "Editable matrix A with live properties: rank, determinant, dim ker, dim im",
        "Sweep playback animates v around a circle and traces its image",
        "Ten preset scenarios spanning full rank, rank one (projections, nilpotent), and the zero map",
        "Layer toggles for grid, kernel, image, trail, swarm, and labels",
        "Live rank-nullity equation displayed in the properties card"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": "2026-06-09",
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": "kernel and image, kernel of a matrix, image of a matrix, null space, column space, rank of matrix, nullity, rank-nullity theorem, kernel image visualizer, linear transformation visualizer, 2D linear map, interactive kernel image, matrix kernel calculator, matrix image calculator, linear algebra kernel"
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
          "name": "Linear Algebra",
          "item": "https://www.learnmathclass.com/linear-algebra"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Kernel and Image 2D Visualizer",
          "item": "https://www.learnmathclass.com/linear-algebra/visual-tools/kernel-image-2d"
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the kernel of a matrix?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The kernel of a matrix A is the set of all vectors v such that A times v equals the zero vector. Geometrically it is the set of inputs the matrix collapses to the origin. For a 2 by 2 matrix the kernel is either just the origin, a line through the origin, or the entire plane."
          }
        },
        {
          "@type": "Question",
          "name": "What is the image of a matrix?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The image of a matrix A is the set of all possible outputs A times v as v ranges over the domain. It is also called the column space because it equals the span of the columns of A. For a 2 by 2 matrix the image is either the origin, a line, or the entire plane."
          }
        },
        {
          "@type": "Question",
          "name": "What does the rank of a matrix tell you?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The rank is the dimension of the image. A rank 2 matrix is full rank: it has trivial kernel and its image is the entire plane. A rank 1 matrix collapses one direction and produces a line as image. A rank 0 matrix is the zero matrix and sends everything to the origin."
          }
        },
        {
          "@type": "Question",
          "name": "What is the rank-nullity theorem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For any 2 by 2 matrix, the dimension of the kernel plus the dimension of the image equals 2. More generally for a matrix with n columns, the nullity plus the rank equals n. This relates the size of what is collapsed to the size of what is reached."
          }
        },
        {
          "@type": "Question",
          "name": "How do you find the kernel of a 2 by 2 matrix?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Solve the system A times v equals zero by writing the two linear equations from each row and finding all v that satisfy both. If the determinant is nonzero, the only solution is the zero vector. If the determinant is zero, the solutions form a line through the origin."
          }
        }
      ]
    }
  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }




  const instructions = [
    'The left canvas is the domain, with $v$ in orange and the kernel as a red dashed line or ring; the right canvas is the codomain, with $Av$ in cyan and the image in green. [Learn more about getting started](!#getting-started)',
    'Press and drag anywhere on the left canvas to place $v$; on the kernel line $Av$ collapses to the origin. [Learn more about dragging v](!#dragging-v-and-the-kernel)',
    'Watch $Av$ on the right canvas: anywhere in the plane at rank 2, confined to the green image line at rank 1, fixed at the origin at rank 0. [Learn more about the image line](!#av-and-the-image-line)',
    'The scenarios panels (03a and 03b) load the **Full rank**, **Image is a line** and **Image is origin** presets; **Rotate** has its own angle menu. [Learn more about the preset scenarios](!#preset-scenarios)',
    'The layer chips **grid**, **kernel**, **image**, **trail**, **swarm** and **labels** show or hide each layer in both canvases. [Learn more about the layer toggles](!#display-layer-toggles)',
    'Type into the four entries of $A$ in the **Multiplication** card (01); the row-by-row expansion of $Av$ updates beside them. [Learn more about editing the matrix](!#editing-the-matrix)',
    'The **Properties** card (02) reports the rank, dim ker A, dim im A, the determinant and whether $v$ is in the kernel, with dim ker + dim im = 2 underneath. [Learn more about the properties card](!#the-properties-card)',
    'The **Sweep** strip runs $v$ round a circle: **Play** / **Pause**, 30° steps back and forward, a scrub slider and **Reset**; the trails show the circle and its image. [Learn more about sweep playback](!#sweep-playback)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real KernelImage tool
     (opens on Identity, v = (1.5, 1)). The domain canvas sets v wherever it
     is pressed, so drags start at its centre (the origin): target
     'svg.ki-canvas-domain', offsets in screen px at scale 0.6 (desktop
     layout: ~21 px per unit). Cells: .ki-mult-card input (0 a11, 1 a12,
     2 a21, 3 a22). Chips: label.ki-chip (0 grid, 1 kernel, 2 image,
     3 trail, 4 swarm, 5 labels). */
  const demos = {
    'dragging-v-and-the-kernel': {
      title: 'Placing v on and off the kernel',
      script: [
        { say: `TAP Project to x
Rank 1. Red dashed kernel: the y-axis.
Green image line: the x-axis.` },
        { click: { button: 'Project to x' } },
        { wait: 2600 },
        { say: `DRAG v → (0, 2)
On the kernel. Av = (0, 0).
v ∈ ker A? yes — collapses.` },
        { drag: 'svg.ki-canvas-domain', dx: 0, dy: -41.95, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG v → (0, −2)
Along the kernel line.
Av stays (0, 0) all the way.` },
        { drag: 'svg.ki-canvas-domain', dx: 0, dy: 41.95, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG v → (2, 1)
Off the kernel. Av = (2, 0).
Lands on the green image line.` },
        { drag: 'svg.ki-canvas-domain', dx: 41.95, dy: -20.97, ms: 1400 },
        { wait: 2600 },
        { say: `TAP Zero map
Rank 0. ker A = ℝ², im A = {0}.
Any v: Av = (0, 0). Always.` },
        { click: { button: 'Zero map' } },
        { wait: 2600 },
      ],
    },
    'preset-scenarios': {
      title: 'Full rank, rank 1, and ker = im',
      script: [
        { say: `TAP Rotate & stretch
Rank 2, det ≈ 1.93. ker A = {0}.
Av = (1.1, 2.25).` },
        { click: { button: 'Rotate & stretch' } },
        { wait: 2600 },
        { say: `SELECT Rotate 30°
Rigid turn, det 1. ker A = {0}, im A = ℝ².
Av = (0.8, 1.62).` },
        { set: 'select', value: '30' },
        { wait: 2600 },
        { say: `TAP Project to y = x
Rank 1. Kernel y = −x, image y = x.
Perpendicular: orthogonal projection.` },
        { click: { button: 'Project to y = x' } },
        { wait: 2600 },
        { say: `TAP Outer product
Image through (1, 2). Kernel through (−1, 2).
Oblique. Av = (4, 8).` },
        { click: { button: 'Outer product' } },
        { wait: 2800 },
        { say: `TAP Nilpotent (ker = im)
Kernel and image: both the x-axis.
Av = (1, 0). Apply A twice: zero.` },
        { click: { button: 'Nilpotent' } },
        { wait: 2800 },
      ],
    },
    'editing-the-matrix': {
      title: 'Typing A down to rank 1 and back',
      script: [
        { say: `TYPE a₂₂ = 0
Bottom row zero → rank 1, det 0.
dim ker + dim im = 1 + 1. Av = (1.5, 0).` },
        { set: { css: '.ki-mult-card input', nth: 3 }, value: '0' },
        { wait: 2800 },
        { say: `TYPE a₁₂ = 1
Kernel tilts to y = −x.
Image stays the x-axis. Av = (2.5, 0).` },
        { set: { css: '.ki-mult-card input', nth: 1 }, value: '1' },
        { wait: 2800 },
        { say: `TYPE a₁₂ = −1.5
Kernel now runs through v = (1.5, 1).
Av = (0, 0): yes — collapses.` },
        { set: { css: '.ki-mult-card input', nth: 1 }, value: '-1.5' },
        { wait: 2800 },
        { say: `TYPE a₂₂ = 1
Columns independent again. Rank 2, det 1.
ker A = {0}. Av = (0, 1).` },
        { set: { css: '.ki-mult-card input', nth: 3 }, value: '1' },
        { wait: 2800 },
      ],
    },
    'sweep-playback': {
      title: 'Sweeping v through A',
      script: [
        { say: `TAP Project to x
Rank 1. Kernel: the y-axis.
v = (1.5, 1) → Av = (1.5, 0).` },
        { click: { button: 'Project to x' } },
        { wait: 2400 },
        { say: `TAP Step forward ×3
30° per tap → 90°. v = (−1, 1.5).
Every Av dot lands on the x-axis.` },
        { click: 'button[aria-label="Step forward"]' },
        { click: 'button[aria-label="Step forward"]' },
        { click: 'button[aria-label="Step forward"]' },
        { wait: 2600 },
        { say: `CHECK swarm
140 sample points, left.
Their images, right: all on the image line.` },
        { click: { css: 'label.ki-chip', nth: 4 } },
        { wait: 2800 },
        { say: `TAP Shear x
New A: trail cleared, sweep back to 0°.
Rank 2. Av = (0.5, 1.5).` },
        { click: { button: 'Shear x' } },
        { wait: 2400 },
        { say: `TAP Play
v circles 360°, radius 1.8.
Right trail: the circle's image, an ellipse.` },
        { click: 'button[aria-label="Play"]' },
        { wait: 4400 },
      ],
    },
  }

   return {
      props:{
      instructions,
      demos,
        relatedTools: getRelatedTools('linear-algebra-kernel-image-2d'),
         sectionsContent,
         stateUnits,
         introContent,
         faqQuestions,
         schemas,
          seoData: {
        title: "Kernel and Image 2D Visualizer | Learn Math Class",
        description: "Drag a vector on the left canvas and watch its image Av on the right. Visualize the kernel, image, rank, determinant, and rank-nullity for any 2x2 matrix.",
        keywords: keyWords.join(", "),
        url: "/linear-algebra/visual-tools/kernel-image-2d",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="14" x2="40" y2="66" stroke="#B5D4F4" stroke-width="1" stroke-dasharray="3,2.5"/><line x1="6" y1="40" x2="36" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="21" y1="18" x2="21" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="9" y1="56" x2="33" y2="24" stroke="#ED93B1" stroke-width="2" stroke-dasharray="4,2.5"/><circle cx="21" cy="40" r="2.4" fill="#ED93B1" stroke="#72243E" stroke-width="1"/><line x1="44" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="59" y1="18" x2="59" y2="62" stroke="#B5D4F4" stroke-width="0.9"/><line x1="47" y1="52" x2="71" y2="28" stroke="#97C459" stroke-width="2.2"/><circle cx="59" cy="40" r="2.4" fill="#97C459" stroke="#27500A" stroke-width="1"/><text x="21" y="72" font-family="Georgia,serif" font-size="7" fill="#ED93B1" text-anchor="middle" font-style="italic">ker</text><text x="59" y="72" font-family="Georgia,serif" font-size="7" fill="#C0DD97" text-anchor="middle" font-style="italic">im</text></svg>`,
        name: "Kernel and Image 2D Visualizer",
        hubDescription: "Drag a vector on the domain canvas and watch its image Av appear on the codomain canvas next to it. The kernel shows as a red dashed line on the left, the image as a green line on the right. Edit matrix A directly, sweep v around a full circle to trace its image, and explore ten scenarios spanning full rank, rank one projections, nilpotent, and the zero map.",
        category: "Linear Algebra",
        subCategory: "Linear Transformations"
      },
        
       }
    }
   }

export default function KernelImage2DPage({ instructions, demos,seoData, sectionsContent, stateUnits, introContent, faqQuestions, schemas, relatedTools }) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <KernelImage explanationOverride={explanationOverride}/>
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  /* ---- per-scenario panel notes (Line 1) ----
     Built here rather than in getStaticProps: SCENARIOS entries carry A, and
     sometimes title/body, as functions, and a spread of one cannot cross the
     getStaticProps JSON boundary. ExplanationCard REPLACES rather than merges,
     so each override still spreads the tool's own entry and appends the anchor
     to `body`. All ten scenarios point at the section for their rank category. */
  const SECTION_FOR_GROUP = { full: 'full-rank', rank1: 'rank-1', zero: 'rank-0' }
  const LABEL_FOR_GROUP = {
    full: 'full-rank maps',
    rank1: 'the rank-1 case',
    zero: 'the zero map',
  }

  const explanationOverride = {
    byPreset: Object.fromEntries(
      Object.entries(KI_SCENARIOS).map(([key, sc]) => {
        const slug = SECTION_FOR_GROUP[groupOf[key]]
        const label = LABEL_FOR_GROUP[groupOf[key]]
        const anchors =
          `<br/><a href="#${slug}" style="color:#1d4ed8;font-weight:600">Learn more about ${label}</a>` +
          ` &middot; <a href="#preset-scenarios" style="color:#1d4ed8;font-weight:600">all three categories</a>`
        // rotate's body is angle-dependent, so keep it callable rather than
        // stringifying the function itself into the card.
        return [key, {
          ...sc,
          body: typeof sc.body === 'function'
            ? (arg) => `${sc.body(arg)}${anchors}`
            : `${sc.body || ''}${anchors}`,
        }]
      })
    ),
  }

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
    plain('obj1', 'getting-started'),
    withDemo(plain('obj2', 'dragging-v-and-the-kernel')),
    plain('obj3', 'av-and-the-image-line'),
    withDemo(plain('obj6', 'preset-scenarios')),
    stateRow('obj12', 'full-rank', 'full'),
    stateRow('obj13', 'rank-1', 'rankOne'),
    stateRow('obj14', 'rank-0', 'zero'),
    withDemo(plain('obj4', 'editing-the-matrix')),
    plain('obj16', 'the-properties-card'),
    withDemo(plain('obj5', 'sweep-playback')),
    plain('obj7', 'display-layer-toggles'),
    plain('obj8', 'defining-kernel-and-image'),
    plain('obj9', 'three-rank-cases'),
    plain('obj10', 'the-rank-nullity-theorem'),
    plain('obj11', 'related-concepts'),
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'-50px'}}>Kernel and Image 2D Visualizer</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
   <br/>
   {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
   <div style={{ zoom: 0.9}}>
   <KernelImage explanationOverride={explanationOverride}/>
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
   <br/>
   <br/>
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}