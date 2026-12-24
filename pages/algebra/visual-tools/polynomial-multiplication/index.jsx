// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import Head from 'next/head'
// import '@/pages/pages.css'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import PolynomialMultiplicationVisualizer from '../../../../app/components/algebra/visualizers/polynomials/PolynomialMultiplication'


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
//         url: "/algebra/visual-tools/polynomial-multiplication",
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>PolynomialMultiplication</h1>
//    <br/>
//    <PolynomialMultiplicationVisualizer/>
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
import PolynomialMultiplicationVisualizer from '../../../../app/components/algebra/visualizers/polynomials/PolynomialMultiplication'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import polynomialMultiplicationDiagrams from '../../../../app/components/algebra/visualizers/polynomials/polynomialMultiplicationDiagrams'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'


export async function getStaticProps(){

  const keyWords = [
    'polynomial multiplication',
    'polynomial multiplication calculator',
    'multiplying polynomials',
    'polynomial multiplier',
    'multiply polynomials step by step',
    'FOIL method',
    'FOIL calculator',
    'box method polynomial multiplication',
    'grid method polynomial multiplication',
    'expand polynomials',
    'polynomial product calculator',
    'how to multiply polynomials',
    'distributing polynomials',
    'polynomial multiplication visualizer',
    'multiplying binomials and trinomials'
  ]

  const sectionsContent = {

    obj0: {
      title: `Key Terms`,
      content: `[Polynomial multiplication](!/algebra/polynomials/operations#3) — the operation of multiplying two [polynomials](!/algebra/polynomials) $P(x)$ and $Q(x)$, producing a new polynomial whose degree is the sum of the degrees of $P$ and $Q$.

[Distributive property](!/algebra/polynomials/operations#3) — the rule $a(b + c) = ab + ac$, applied repeatedly to multiply each term of one polynomial by each term of the other.

[FOIL](!/algebra/polynomials/operations#5) — the mnemonic for multiplying two [binomials](!/algebra/polynomials#2): First, Outer, Inner, Last. A special case of distribution that produces exactly four pairwise products.

**Grid method (box method)** — a tabular visualization of polynomial multiplication. The terms of $P$ label the rows, the terms of $Q$ label the columns, and each cell holds the product of its row and column terms. Generalizes FOIL to any number of terms.

[Like terms](!/algebra/definitions#like_terms) — terms that share the same power of $x$. After distributing, [like terms](!/algebra/polynomials/operations#1) are grouped and their [coefficients](!/algebra/equations) summed.

[Degree of a product](!/algebra/polynomials/operations#8) — equals the degree of $P$ plus the degree of $Q$. A [trinomial](!/algebra/polynomials#2) times a binomial yields a polynomial of degree (2 + 1) = 3, for example.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj1: {
      title: `Getting Started`,
      content: `The tool opens with the polynomial pair $(x^2 - 3x + 2)(2x + 5)$ loaded by default. The layout is split into two cards side by side:

• A **left card** with preset buttons, two polynomial editors for $P(x)$ and $Q(x)$, and animation controls.

• A **right card** showing the multiplication grid, the like-term buckets below it, and the final result box.

To explore:

• Click any preset to load a curated example.

• Edit the coefficients and [exponents](!/algebra/powers) directly in the term rows.

• Add or remove terms with the **+ add term** button and the small **×** per row.

• Press **Step ▶** to fill one grid cell at a time, or **Auto-expand** to play through all cells continuously.

The status badge at the bottom of the left card tracks progress as $k / N$ cells filled, where $N$ is the total number of pairwise products to compute.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Entering the Polynomials`,
      content: `Two polynomial editors sit in the left card, one for $P(x)$ and one for $Q(x)$. Each editor has three parts:

• A **live display** at the top showing the polynomial in [standard form](!/algebra/equations), with terms sorted by descending exponent and signs handled correctly.

• A list of **term rows**, one per term. Each row has a coefficient input (any integer or decimal between &minus;9999 and 9999), the literal $x$, an exponent input (an integer between 0 and 12), and a remove button.

• An **+ add term** button to append another term, up to a maximum of 6 terms per polynomial.

A few mechanics worth knowing:

• Editing any input updates the grid and result instantly. There is no apply button.

• The remove button is disabled when only one term remains — every polynomial must have at least one term.

• Total grid size is capped at 36 cells. A 6&times;6 product is the largest configuration; anything larger triggers a validation error.

• Coefficients of zero are dropped from the grid silently. All zeros in a polynomial produces a validation error.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Presets`,
      content: `Five preset products demonstrate different sizes and structures:

• **$(x + 2)(x + 3)$** — [the canonical FOIL](!#the-canonical-foil): binomial times binomial, a $2 \\times 2$ grid with four cells.

• **$(2x - 1)(x + 4)$** — binomial times binomial with a negative coefficient, useful for [seeing sign handling](!#sign-handling).

• **$(x^2 - 3x + 2)(2x + 5)$** — [trinomial times binomial](!#trinomial-times-binomial), a $3 \\times 2$ grid with six cells. The default load.

• **$(x + 1)(x^2 - x + 1)$** — binomial times trinomial, a $2 \\times 3$ grid. Note the famous result: this product equals $x^3 + 1$ — [the sum of cubes](!#the-sum-of-cubes).

• **$(2x^2 + x - 3)(x^2 - 2x + 1)$** — [trinomial times trinomial](!#trinomial-times-trinomial), a $3 \\times 3$ grid with nine cells. The most complex preset.

Click any preset to load it; the editors, grid, buckets, and result all refresh immediately.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The Multiplication Grid`,
      content: `The right-card grid is the visual centerpiece. Each row corresponds to one term of $P(x)$ (sorted by descending exponent); each column corresponds to one term of $Q(x)$ (also sorted). The cell at row $i$, column $j$ holds the product of those two terms.

The fundamental rule: **each cell&apos;s exponent equals the sum of its row exponent and its column exponent**. So $x^2 \\cdot x = x^3$, $x \\cdot x = x^2$, $x \\cdot 1 = x$, and so on. Cells with the same total exponent share a color, drawn from a palette that distinguishes constants, $x$, $x^2$, $x^3$, and higher powers at a glance.

Cells fill in left-to-right, top-to-bottom as the animation runs. Three visual states:

• **Empty cells** — outlined in light gray, showing the product symbolically without color.

• **Hot cell** — the cell just delivered. Briefly scaled up with a blue glow ring for about 360 ms.

• **Collected cells** — fully colored according to their exponent. Cells with the same color belong to the same like-term bucket below.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The Like-Term Buckets`,
      content: `Below the grid sits a row of **buckets**, one per distinct exponent that appears in any product. Each bucket collects all the cells that produce the same power of $x$.

A bucket displays three things:

• A **header** naming the like-term group: **constants**, **x terms**, *x&sup2; terms*, *x&sup3; terms*, and so on, with the exponent value shown on the right.

• A **contributions row** listing the signed coefficients delivered to this bucket so far, in the order they arrived (for example, *&minus; 6 &plus; 2*).

• A **sum line** showing the running total: the combined coefficient times the appropriate power of $x$.

Each time a cell delivers, the matching bucket briefly highlights to show where the contribution went. By the time all cells fill, each bucket holds the final coefficient for that power of $x$. Reading the buckets from highest exponent to lowest reconstructs the product polynomial term by term.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Animation Controls`,
      content: `Three buttons drive the animation at the bottom of the left card:

• **Step ▶** — deliver one grid cell. Useful for walking through the multiplication slowly and reading off each product as it lands.

• **Auto-expand / ⏸ Pause / Replay** — the primary play button. Starts continuous play at about 480 ms per cell; pauses if already playing; restarts from the beginning if all cells are already delivered.

• **↺ Reset** — clear the grid and buckets, return to step 0, without changing the polynomials.

Two pieces of feedback help track progress:

• The status text on the right of the control bar reads $k / N$ cells, where $N$ is the total cell count for the current grid.

• If the polynomials are invalid (no non-zero terms, too many terms, grid too big), a red error message replaces the status and the action buttons disable.

Any edit to the polynomials, or selecting a different preset, automatically stops play and resets the animation.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `The Final Result`,
      content: `Below the buckets, a blue gradient **Result** box shows the final product $P(x) \\cdot Q(x)$ as a fully simplified polynomial. The box is faded with the label *Result (pending)* while cells are still being delivered, and activates at full opacity once every cell is filled.

The polynomial in the box comes from combining the bucket sums:

• Read each bucket&apos;s sum (its coefficient).

• Pair each coefficient with its bucket&apos;s power of $x$.

• Sort by descending exponent and write out with signs.

The result is the canonical form of the product. For a quick check on small examples like the default $(x^2 - 3x + 2)(2x + 5) = 2x^3 - x^2 - 11x + 10$, you can verify by FOIL-style hand calculation. For larger products like the 3&times;3 trinomial-times-trinomial case, the tool does the bookkeeping so you can focus on the structure.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `What Is Polynomial Multiplication`,
      content: `**Polynomial multiplication** is the operation that takes two polynomials $P(x)$ and $Q(x)$ and returns their product $P(x) \\cdot Q(x)$, another polynomial. The recipe comes directly from the distributive property: multiply every term of $P$ by every term of $Q$, then collect like terms.

If $P$ has $m$ terms and $Q$ has $n$ terms, distribution produces $m \\cdot n$ individual products. Some of those products land on the same power of $x$, so the final result usually has fewer than $m \\cdot n$ terms after collection. The degree of the product equals the degree of $P$ plus the degree of $Q$.

The most common manual technique for two binomials is **FOIL** (First, Outer, Inner, Last) — but FOIL is just a labelled walkthrough of the four products in a $2 \\times 2$ distribution. The grid method generalizes this to any size: an $m \\times n$ rectangular table where each cell holds one pairwise product.

For more on polynomial operations, see the **polynomial multiplication** section in the algebra theory pages.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `FOIL Generalized`,
      content: `**FOIL** stands for First, Outer, Inner, Last and labels the four products that appear when multiplying two binomials $(a + b)(c + d)$:

• **First**: $a \\cdot c$

• **Outer**: $a \\cdot d$

• **Inner**: $b \\cdot c$

• **Last**: $b \\cdot d$

The product is $ac + ad + bc + bd$. The grid method makes the structure visible: a $2 \\times 2$ table with $a, b$ down the side and $c, d$ across the top. Each of the four cells contains one of the four FOIL products.

The grid generalizes effortlessly to longer polynomials. A trinomial times a binomial fills a $3 \\times 2$ grid with six products. A trinomial times a trinomial fills a $3 \\times 3$ grid with nine. The same rule applies in every cell: multiply the coefficients, add the exponents.

After the grid fills, the **like-term collection** step groups cells whose exponents match and sums their coefficients. This is where the product polynomial usually simplifies — a $3 \\times 3 = 9$-cell product typically collapses to $5$ terms (degrees $0$ through $4$) once like terms combine.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts`,
      content: `**[Distributive property](!/arithmetic/properties#5)** — the algebraic law $a(b + c) = ab + ac$. Polynomial multiplication is repeated distribution.

**[Polynomial addition and subtraction](!/algebra/polynomials/operations)** — combine like terms across two polynomials. The companion operations to multiplication.

**[Polynomial division](!/algebra/polynomials/operations#6)** — long division or [synthetic division](!/algebra/polynomials/operations#7). The inverse operation of multiplication.

**[Binomial theorem](!/combinatorics/binomial-theorem)** — gives the expansion of $(a + b)^n$ directly using [binomial coefficients](!/algebra/identities#3). A shortcut when one of the polynomials is a power.

[Completing the square](!/algebra/visual-tools/completing-square) — uses controlled polynomial manipulation to rewrite a quadratic in vertex form.

**[Special products](!/algebra/polynomials/operations#4)** — recognizable patterns like $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$, and $(a + b)(a - b) = a^2 - b^2$. Worth memorizing because they appear constantly.

**[Algebra calculator](!/algebra/calculators)** — for symbolic manipulation beyond what fits in a 36-cell grid, see the dedicated **polynomial multiplication calculator** in the algebra calculators section.

[Binomial Coefficient Visualizer](!/algebra/visual-tools/binomial-coefficient) — the coefficients of $(a + b)^n$, counted as paths in Pascal's triangle.

[Product of Two Binomials](!/algebra/visual-tools/identities/product-of-binomials) — the smallest case of the grid, $(a+b)(c+d)$, proved as the area of a rectangle cut into four pieces.

[Powers Table](!/algebra/visual-tools/powers-table) — multiplying powers of the same base adds the exponents, the rule every grid cell uses.

[Equation Visual Explorer](!/algebra/visual-tools/equation) — set the expanded polynomial equal to a number and find where it holds.`,
      before: ``,
      after: ``,
      link: '',
    },

    // ---- Line 1 per-state sections: the five presets, frozen at completion ----

    obj11: {
      title: `The Canonical FOIL`,
      content: `$(x + 2)(x + 3)$, frozen with all four cells delivered: a $2 \\times 2$ grid whose cells read $x^2$, $3x$, $2x$, $6$, three like-term buckets, and the result $x^2 + 5x + 6$.`,
      before: ``,
      after: `This is the product every algebra student meets first, and the grid explains the FOIL acronym better than the acronym does: First, Outer, Inner, Last are simply the four cells of a $2 \\times 2$ grid, visited in row-major order. The mnemonic is a tour route; the grid is the territory.

The frozen buckets show the one interesting event: the two middle cells $3x$ and $2x$ land in the same amber bucket and merge to $5x$. Every like-term collection in every larger product is this event repeated — which is why the tool colors cells by exponent rather than by position.`,
      link: '',
    },

    obj12: {
      title: `Sign Handling`,
      content: `$(2x - 1)(x + 4)$, frozen at completion: four cells again, but one row carries the negative term, and the bucket arithmetic must subtract — the $x$ bucket collects $8 - 1 = 7$.`,
      before: ``,
      after: `Negative coefficients are where hand multiplication usually goes wrong, and the grid localizes the danger: each cell's sign is decided once, at the cell, by the ordinary rule of signs ($-1 \\cdot 4 = -4$), and the buckets then merely add signed numbers. Two error-prone operations become two separate, simpler ones.

The frozen frame keeps the evidence visible: the bottom row's cells carry the minus signs of the $-1$ term, and the bucket contributions show $+8$ and $-1$ arriving as separate deliveries before summing to the final $7x$. The result: $2x^2 + 7x - 4$.`,
      link: '',
    },

    obj13: {
      title: `Trinomial Times Binomial`,
      content: `The default load: $(x^2 - 3x + 2)(2x + 5)$, frozen with all six cells delivered in a $3 \\times 2$ grid, four buckets, and the result $2x^3 - x^2 - 11x + 10$.`,
      before: ``,
      after: `Six cells is where FOIL-the-mnemonic dies — there is no acronym for $3 \\times 2$ — and the grid principle takes over undamaged: every term of the left meets every term of the right, once. The cell count is always the product of the term counts, so the bookkeeping scales multiplicatively while the rule stays constant.

The four buckets illustrate the other scaling law: the result's degree is the sum of the factors' degrees ($2 + 1 = 3$), and every exponent from $3$ down to $0$ is hit. Both middle buckets require genuine arithmetic ($5 - 6 = -1$ for $x^2$; $-15 + 4 = -11$ for $x$) — collection is no longer optional the way it nearly is in the FOIL frame.`,
      link: '',
    },

    obj14: {
      title: `The Sum of Cubes`,
      content: `$(x + 1)(x^2 - x + 1)$, frozen at completion — and the buckets steal the show: the $x^2$ bucket collects $-1 + 1 = 0$, the $x$ bucket collects $1 - 1 = 0$, and the result collapses to $x^3 + 1$.`,
      before: ``,
      after: `This preset freezes a factoring identity being verified in public: $(x+1)(x^2 - x + 1) = x^3 + 1$, the sum-of-cubes pattern. Six cells are delivered, but four of them exist only to annihilate each other — the frozen buckets display the cancellation as visibly empty sums rather than as algebraic sleight of hand.

Cancellation is the phenomenon that makes special products **special**: the second factor is engineered so its cross-terms exactly oppose the first factor's contributions. Seen in the grid, the identity stops being a formula to memorize and becomes a pattern of paired cells — the same mechanism behind the difference of squares and the telescoping products of higher factoring identities.`,
      link: '',
    },

    obj15: {
      title: `Trinomial Times Trinomial`,
      content: `The heavyweight: $(2x^2 + x - 3)(x^2 - 2x + 1)$, frozen with all nine cells delivered, five buckets from $x^4$ down to the constants, and the result $2x^4 - 3x^3 - 3x^2 + 7x - 3$.`,
      before: ``,
      after: `Nine cells is roughly the practical limit of by-hand multiplication, and the frozen frame shows why the grid remains calm where vertical multiplication gets crowded: every product has a pre-assigned cell, every cell a pre-assigned bucket, and nothing depends on keeping running totals in your head. The $x^2$ bucket alone collects three contributions ($2 - 2 - 3 = -3$) — the kind of triple merge that produces most hand-calculation errors.

The five colors of the frozen grid also make a structural point: cells of equal exponent lie along the grid's anti-diagonals. That diagonal striping is not a coincidence of this preset — it is the convolution structure of polynomial multiplication, the same pattern that makes long multiplication of numbers carry along diagonals.`,
      link: '',
    },

  }


  // Frozen-state framed units (Line 1): the five presets at completion.
  const d = polynomialMultiplicationDiagrams;
  const u = (key, caption, text) => demoUnitFrame({ svg: d[key], caption, text });
  const stateUnits = {
    'ps-foil': u('ps-foil', '(x + 2)(x + 3), frozen at completion',
      'FOIL as territory rather than tour: four cells, and the two middle ones merging in the amber bucket to 5x.'),
    'ps-signs': u('ps-signs', '(2x &#8722; 1)(x + 4), frozen at completion',
      'Signs decided cell by cell: the bottom row carries the minuses, and the x bucket adds 8 &#8722; 1 = 7.'),
    'ps-3x2': u('ps-3x2', '(x&#178; &#8722; 3x + 2)(2x + 5), frozen at completion',
      'Six cells, four buckets, no acronym &#8212; the grid principle scaling where FOIL cannot.'),
    'ps-cubes': u('ps-cubes', '(x + 1)(x&#178; &#8722; x + 1), frozen at completion',
      'Four of six cells annihilate: both middle buckets sum to zero, and x&#179; + 1 emerges &#8212; the sum-of-cubes identity, verified.'),
    'ps-3x3': u('ps-3x3', '(2x&#178; + x &#8722; 3)(x&#178; &#8722; 2x + 1), frozen at completion',
      'Nine cells, five buckets, and equal exponents striping the anti-diagonals &#8212; convolution made visible.'),
  };

  // Per-state panel explanations (Line 1). Rendered under the tool's explain
  // box through processContent — $math$ and same-page !# anchors work.
  const explanations = {
    'ps-foil': `First, Outer, Inner, Last are simply the four cells of a $2 \\times 2$ grid in row-major order — the mnemonic is a tour route, the grid is the territory. [Learn more about the canonical FOIL](!#the-canonical-foil) · [All presets](!#presets)`,
    'ps-signs': `Each cell's sign is decided once, at the cell; the buckets then just add signed numbers — two error-prone operations made separate and simple. [Learn more about sign handling](!#sign-handling) · [All presets](!#presets)`,
    'ps-3x2': `Six cells and no acronym: every left term meets every right term once, and the degree of the result is the sum of the degrees. [Learn more about this product](!#trinomial-times-binomial) · [All presets](!#presets)`,
    'ps-cubes': `Watch the middle buckets cancel to zero: this is $(x+1)(x^2-x+1) = x^3+1$, the sum-of-cubes identity verified cell by cell. [Learn more about the sum of cubes](!#the-sum-of-cubes) · [All presets](!#presets)`,
    'ps-3x3': `Nine cells with equal exponents lying along anti-diagonals — the convolution structure that also makes long multiplication carry along diagonals. [Learn more about this product](!#trinomial-times-trinomial) · [All presets](!#presets)`,
  };

  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "How do you multiply polynomials?",
      answer: "Apply the distributive property: multiply every term of the first polynomial by every term of the second polynomial. Each pairwise product becomes one cell of a multiplication grid. Then combine like terms (terms with the same power of x) by summing their coefficients. The result is the product polynomial in standard form."
    },
    obj2: {
      question: "What is FOIL and how does it relate to the grid method?",
      answer: "FOIL is the mnemonic for multiplying two binomials: First, Outer, Inner, Last. It labels the four pairwise products produced by distribution. The grid method is the same idea generalized to any size: an m by n table whose cells are the pairwise products of the m terms in P times the n terms in Q. For two binomials the grid is 2 by 2 with exactly the four FOIL cells."
    },
    obj3: {
      question: "What is the box method for polynomial multiplication?",
      answer: "The box method, also called the grid method or area model, arranges the terms of one polynomial down the left side of a table and the terms of the other across the top. Each cell of the table holds the product of its row term and column term. After every cell is filled, like terms (cells with the same exponent) are summed to produce the final polynomial."
    },
    obj4: {
      question: "How do you combine like terms after multiplying polynomials?",
      answer: "After distributing, group all terms with the same power of x together. Sum their coefficients to get a single coefficient for that power. For example, if distribution produces 3x squared and minus 5x squared, the combined term is minus 2x squared. Write the result with terms in descending order of exponent. Terms with no matching power stand alone."
    },
    obj5: {
      question: "Why does each grid cell's exponent equal the sum of its row and column exponents?",
      answer: "Because of the exponent rule for multiplication: x to the m times x to the n equals x to the m plus n. When you multiply a row term whose variable part is x to the i by a column term whose variable part is x to the j, the result has variable part x to the i plus j. The coefficient of the cell is the product of the row and column coefficients."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Polynomial Multiplication Calculator",
      "description": "Interactive tool that multiplies two polynomials using the visual grid method, with animated step-by-step expansion, like-term buckets, and live final product.",
      "url": "https://www.learnmathclass.com/algebra/visual-tools/polynomial-multiplication",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Two editable polynomial inputs supporting up to 6 terms each",
        "Five preset polynomial products spanning binomial-times-binomial through trinomial-times-trinomial",
        "Animated grid that fills one pairwise product per cell, color-coded by resulting exponent",
        "Like-term buckets that collect contributions in real time and display the running sum",
        "Step forward, auto-expand, pause, replay, and reset controls",
        "Live final product polynomial that activates once all cells are delivered",
        "Validation feedback for empty, oversized, or zero polynomial inputs"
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
      "keywords": "polynomial multiplication, polynomial multiplication calculator, multiplying polynomials, polynomial multiplier, multiply polynomials step by step, FOIL method, FOIL calculator, box method polynomial multiplication, grid method polynomial multiplication, expand polynomials, polynomial product calculator, how to multiply polynomials, distributing polynomials, polynomial multiplication visualizer, multiplying binomials and trinomials"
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
          "name": "Polynomial Multiplication Calculator",
          "item": "https://www.learnmathclass.com/algebra/visual-tools/polynomial-multiplication"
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
    'Tap a preset at the top of the left card to load one of five products, from $(x + 2)(x + 3)$ to $(2x^2 + x - 3)(x^2 - 2x + 1)$. [Learn more about the presets](!#presets)',
    'Edit $P(x)$ and $Q(x)$ term by term: type a coefficient and an exponent in each row, press **+ add term** to append a term, or **×** to remove one. [Learn more about entering the polynomials](!#entering-the-polynomials)',
    'Press **Step ▶** to fill one grid cell, **Auto-expand** to fill them all, and **↺ Reset** to clear; the status shows cells filled out of the total. [Learn more about the animation controls](!#animation-controls)',
    'Read the grid on the right: each cell is a row term of $P(x)$ times a column term of $Q(x)$, and its exponent is the sum of the two. [Learn more about the multiplication grid](!#the-multiplication-grid)',
    'Watch the buckets below the grid: each collects the cells with the same power of $x$ and shows its contributions and running **sum**. [Learn more about the like-term buckets](!#the-like-term-buckets)',
    'Read the **Result** box at the bottom: it reads **Result (pending)** until every cell is filled, then shows $P(x) \\cdot Q(x)$ in full. [Learn more about the final result](!#the-final-result)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real PolynomialMultiplicationVisualizer
     (opens on (x² − 3x + 2)(2x + 5)). Presets by label; term inputs
     input[aria-label="coefficient"] / input[aria-label="exponent"] in DOM order (P rows first,
     then Q rows); '+ add term' nth 0 = P, nth 1 = Q; '×' = remove term. Controls 'Step ▶',
     'Auto-expand' (timed, not driven), '↺ Reset'. Any edit or preset resets to 0 cells. */
  const demos = {
    'entering-the-polynomials': {
      title: 'Editing P(x) and Q(x)',
      script: [
        { say: `TYPE Q coefficient 5 → −5
Q(x) = 2x − 5.
Cells flip sign: 15x, −10.` },
        { set: { css: 'input[aria-label="coefficient"]', nth: 4 }, value: '-5' },
        { wait: 2800 },
        { say: `TAP + add term under Q
New term 1 appended.
3 × 3 = 9 cells.` },
        { click: { button: '+ add term', nth: 1 } },
        { wait: 2600 },
        { say: `TYPE its exponent → 2
Q(x) = x² + 2x − 5.
New bucket: x⁴ terms.` },
        { set: { css: 'input[aria-label="exponent"]', nth: 5 }, value: '2' },
        { wait: 2800 },
        { say: `TYPE its coefficient → 3
Q(x) = 3x² + 2x − 5.
Corner cell x² · 3x² = 3x⁴.` },
        { set: { css: 'input[aria-label="coefficient"]', nth: 5 }, value: '3' },
        { wait: 2800 },
        { say: `TAP × on P's first term
P(x) = −3x + 2.
2 × 3 = 6 cells.` },
        { click: { button: '×', exact: true, nth: 0 } },
        { wait: 2600 },
      ],
    },
    'presets': {
      title: 'Five preset products',
      script: [
        { say: `TAP (x + 2)(x + 3)
2 × 2 = 4 cells.
Buckets: x², x, constants.` },
        { click: { button: '(x + 2)(x + 3)', exact: true } },
        { wait: 2600 },
        { say: `TAP (2x − 1)(x + 4)
Negative term −1.
Cells −x and −4 carry the sign.` },
        { click: { button: '(2x − 1)(x + 4)', exact: true } },
        { wait: 2600 },
        { say: `TAP (x + 1)(x² − x + 1)
2 × 3 = 6 cells.
Buckets x³ down to constants.` },
        { click: { button: '(x + 1)(x² − x + 1)', exact: true } },
        { wait: 2600 },
        { say: `TAP (2x² + x − 3)(x² − 2x + 1)
3 × 3 = 9 cells.
Five buckets, x⁴ to constants.` },
        { click: { button: '(2x² + x − 3)(x² − 2x + 1)', exact: true } },
        { wait: 2800 },
        { say: `TAP (x² − 3x + 2)(2x + 5)
Default back.
3 × 2 = 6 cells.` },
        { click: { button: '(x² − 3x + 2)(2x + 5)', exact: true } },
        { wait: 2400 },
      ],
    },
    'the-like-term-buckets': {
      title: 'Like terms collecting',
      script: [
        { say: `TAP (2x² + x − 3)(x² − 2x + 1)
9 empty cells, 5 empty buckets.
Status 0 / 9 cells.` },
        { click: { button: '(2x² + x − 3)(x² − 2x + 1)', exact: true } },
        { wait: 2600 },
        { say: `TAP Step ▶ ×3
Row 2x²: 2x⁴, −4x³, 2x².
Each lands in its own bucket.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2800 },
        { say: `TAP Step ▶ ×3
Row x: x³, −2x², x.
x³ bucket: −4 + 1 = −3x³. x² bucket: 2 − 2 = 0.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 3000 },
        { say: `TAP Step ▶ ×3
Row −3: −3x², 6x, −3. 9 / 9 cells.
Result 2x⁴ − 3x³ − 3x² + 7x − 3.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 500 },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 3000 },
      ],
    },
    'animation-controls': {
      title: 'Step ▶ and ↺ Reset',
      script: [
        { say: `TAP (x + 2)(x + 3), TAP Step ▶
x · x = x². 1 / 4 cells.
x² bucket: 1.` },
        { click: { button: '(x + 2)(x + 3)', exact: true } },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2600 },
        { say: `TAP Step ▶
x · 3 = 3x into x terms.
2 / 4 cells.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2400 },
        { say: `TAP Step ▶
2 · x = 2x. x terms: 3 + 2 = 5x.
3 / 4 cells.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2600 },
        { say: `TAP Step ▶
2 · 3 = 6. 4 / 4 cells.
Result x² + 5x + 6.` },
        { click: { button: 'Step ▶', exact: true } },
        { wait: 2800 },
        { say: `TAP ↺ Reset
Grid and buckets cleared.
0 / 4 cells. Same polynomials.` },
        { click: { button: '↺ Reset', exact: true } },
        { wait: 2400 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('algebra-polynomial-multiplication'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      stateUnits,
      explanations,
      seoData: {
        title: "Polynomial Multiplication Visualizer | Learn Math Class",
        description: "Multiply any two polynomials with the visual grid method. Watch every pairwise product fill the grid, then collect like-term buckets into the final answer.",
        keywords: keyWords.join(", "),
        url: "/algebra/visual-tools/polynomial-multiplication",
        name: "Polynomial Multiplication Visualizer",
        hubDescription: "Multiply any two polynomials step by step with a visual grid: every term of P(x) times every term of Q(x) becomes a cell, color-coded by power of x. Like-term cells gather into buckets that combine into the final product. FOIL generalized to any size.",
        category: "Polynomials",
        subCategory: "",
        svg:`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>
    .hdr-bg { fill: #f1f5f9; stroke: #cbd5e1; stroke-width: 1.5; }
    .hdr-tx { fill: #1e3a5f; font-family: Georgia, "Cambria Math", serif; font-size: 13px; font-weight: 700; }
    .v-bg { fill: #ede9fe; stroke: #7c3aed; stroke-width: 2; }
    .v-tx { fill: #4c1d95; font-family: Georgia, "Cambria Math", serif; font-size: 13px; font-weight: 700; }
    .t-bg { fill: #ccfbf1; stroke: #0d9488; stroke-width: 2; }
    .t-tx { fill: #134e4a; font-family: Georgia, "Cambria Math", serif; font-size: 13px; font-weight: 700; }
    .a-bg { fill: #fef3c7; stroke: #b45309; stroke-width: 2; }
    .a-tx { fill: #78350f; font-family: Georgia, "Cambria Math", serif; font-size: 13px; font-weight: 700; }
    .i-bg { fill: #e0e7ff; stroke: #6366f1; stroke-width: 2; }
    .i-tx { fill: #312e81; font-family: Georgia, "Cambria Math", serif; font-size: 13px; font-weight: 700; }
    .sup { font-size: 9px; }
  </style>

  <!-- ===== Header row: empty | 2x | 5 ===== -->
  <rect class="hdr-bg" x="74" y="38" width="52" height="28" rx="6"/>
  <text class="hdr-tx" x="100" y="57" text-anchor="middle">2x</text>

  <rect class="hdr-bg" x="130" y="38" width="52" height="28" rx="6"/>
  <text class="hdr-tx" x="156" y="57" text-anchor="middle">5</text>

  <!-- ===== Row 1: x² | 2x³ | 5x² ===== -->
  <rect class="hdr-bg" x="18" y="70" width="52" height="28" rx="6"/>
  <text class="hdr-tx" x="44" y="89" text-anchor="middle">x<tspan class="sup" dy="-4">2</tspan></text>

  <rect class="v-bg" x="74" y="70" width="52" height="28" rx="6"/>
  <text class="v-tx" x="100" y="89" text-anchor="middle">2x<tspan class="sup" dy="-4">3</tspan></text>

  <rect class="t-bg" x="130" y="70" width="52" height="28" rx="6"/>
  <text class="t-tx" x="156" y="89" text-anchor="middle">5x<tspan class="sup" dy="-4">2</tspan></text>

  <!-- ===== Row 2: −3x | −6x² | −15x ===== -->
  <rect class="hdr-bg" x="18" y="102" width="52" height="28" rx="6"/>
  <text class="hdr-tx" x="44" y="121" text-anchor="middle">−3x</text>

  <rect class="t-bg" x="74" y="102" width="52" height="28" rx="6"/>
  <text class="t-tx" x="100" y="121" text-anchor="middle">−6x<tspan class="sup" dy="-4">2</tspan></text>

  <rect class="a-bg" x="130" y="102" width="52" height="28" rx="6"/>
  <text class="a-tx" x="156" y="121" text-anchor="middle">−15x</text>

  <!-- ===== Row 3: 2 | 4x | 10 ===== -->
  <rect class="hdr-bg" x="18" y="134" width="52" height="28" rx="6"/>
  <text class="hdr-tx" x="44" y="153" text-anchor="middle">2</text>

  <rect class="a-bg" x="74" y="134" width="52" height="28" rx="6"/>
  <text class="a-tx" x="100" y="153" text-anchor="middle">4x</text>

  <rect class="i-bg" x="130" y="134" width="52" height="28" rx="6"/>
  <text class="i-tx" x="156" y="153" text-anchor="middle">10</text>
</svg>`
      },

    }
  }
}

export default function PolynomialMultiplicationCalculator({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, stateUnits, explanations}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <PolynomialMultiplicationVisualizer explanations={explanations}/>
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
    withDemo(plain('obj2', 'entering-the-polynomials')),

    withDemo(plain('obj3', 'presets')),
    stateRow('obj11', 'the-canonical-foil', 'ps-foil'),
    stateRow('obj12', 'sign-handling', 'ps-signs'),
    stateRow('obj13', 'trinomial-times-binomial', 'ps-3x2'),
    stateRow('obj14', 'the-sum-of-cubes', 'ps-cubes'),
    stateRow('obj15', 'trinomial-times-trinomial', 'ps-3x3'),

    plain('obj4', 'the-multiplication-grid'),
    withDemo(plain('obj5', 'the-like-term-buckets')),
    withDemo(plain('obj6', 'animation-controls')),
    plain('obj7', 'the-final-result'),
    plain('obj8', 'what-is-polynomial-multiplication'),
    plain('obj9', 'foil-generalized'),
    plain('obj10', 'related-concepts'),
  ]

  /* Pre-Line-1 numeric-id section rows, superseded by the slug build above:
    {
      id: '0',
      title: sectionsContent.obj0.title,
      link: sectionsContent.obj0.link,
      content: [
        sectionsContent.obj0.content,
      ]
    },
    {
      id: '1',
      title: sectionsContent.obj1.title,
      link: sectionsContent.obj1.link,
      content: [
        sectionsContent.obj1.content,
      ]
    },
    {
      id: '2',
      title: sectionsContent.obj2.title,
      link: sectionsContent.obj2.link,
      content: [
        sectionsContent.obj2.content,
      ]
    },
    {
      id: '3',
      title: sectionsContent.obj3.title,
      link: sectionsContent.obj3.link,
      content: [
        sectionsContent.obj3.content,
      ]
    },
    {
      id: '4',
      title: sectionsContent.obj4.title,
      link: sectionsContent.obj4.link,
      content: [
        sectionsContent.obj4.content,
      ]
    },
    {
      id: '5',
      title: sectionsContent.obj5.title,
      link: sectionsContent.obj5.link,
      content: [
        sectionsContent.obj5.content,
      ]
    },
    {
      id: '6',
      title: sectionsContent.obj6.title,
      link: sectionsContent.obj6.link,
      content: [
        sectionsContent.obj6.content,
      ]
    },
    {
      id: '7',
      title: sectionsContent.obj7.title,
      link: sectionsContent.obj7.link,
      content: [
        sectionsContent.obj7.content,
      ]
    },
    {
      id: '8',
      title: sectionsContent.obj8.title,
      link: sectionsContent.obj8.link,
      content: [
        sectionsContent.obj8.content,
      ]
    },
    {
      id: '9',
      title: sectionsContent.obj9.title,
      link: sectionsContent.obj9.link,
      content: [
        sectionsContent.obj9.content,
      ]
    },
    {
      id: '10',
      title: sectionsContent.obj10.title,
      link: sectionsContent.obj10.link,
      content: [
        sectionsContent.obj10.content,
      ]
    },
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

  ] */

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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Polynomial Multiplication</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
      <br/>
      {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
      <div style={{ zoom: 0.9}}>
      <PolynomialMultiplicationVisualizer explanations={explanations}/>
      <ToolLinks url="/algebra/visual-tools/polynomial-multiplication" style={{ maxWidth: 1180, margin: '14px auto' }} />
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