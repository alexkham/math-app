// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){
// const keyWords = [
//   "linear transformations",
//   "linear map",
//   "linear operator",
//   "matrix transformation",
//   "linearity definition",
//   "linear transformation examples",
//   "differentiation linear transformation",
//   "rotation linear transformation",
//   "determined by basis",
//   "non-examples linear transformation",
//   "affine vs linear",
//   "matrix connection transformation",
//   "geometric linear transformations",
//   "linear map vector spaces"
// ]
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

// //     const sectionsContent={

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

// const sectionsContent = {
//   obj1: {
//     title: `What a Linear Transformation Is`,
//     content: `A linear transformation is a function $T: V \\to W$ between [vector spaces](!/linear-algebra/vector-spaces) that preserves the two fundamental operations. For all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d$:

// $$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// This single condition packages two requirements: $T$ preserves addition ($T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$) and $T$ preserves scalar multiplication ($T(c\\mathbf{v}) = cT(\\mathbf{v})$). A function satisfying both is called linear. A function violating either is not.

// The space $V$ is the domain and $W$ is the codomain, both vector spaces over the same field. The terms "linear map," "linear operator" (when $V = W$), and "linear transformation" are all synonymous. The full set of [properties](!/linear-algebra/transformations/properties) that linearity entails — and the strategies for verifying or disproving it — are developed on their own page.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Examples in Rⁿ`,
//     content: `The prototypical example is [matrix](!/linear-algebra/matrix) multiplication: $T(\\mathbf{x}) = A\\mathbf{x}$ for a fixed $m \\times n$ matrix $A$. Linearity follows from the distributive properties of matrix-vector multiplication: $A(c\\mathbf{u} + d\\mathbf{v}) = cA\\mathbf{u} + dA\\mathbf{v}$.

// Several familiar operations are special cases. The zero transformation $T(\\mathbf{v}) = \\mathbf{0}$ sends every vector to the origin — it corresponds to the zero matrix. The identity transformation $T(\\mathbf{v}) = \\mathbf{v}$ leaves every vector unchanged — it corresponds to the [identity matrix](!/linear-algebra/matrix/types). The projection $T(x, y) = (x, 0)$ drops the second coordinate — it corresponds to $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$. Rotation by a fixed angle $\\theta$ in $\\mathbb{R}^2$ is linear, with matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.

// In each case, linearity can be verified directly from the definition. The matrix formulation makes the verification automatic — every matrix-vector product is linear by construction.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Non-Examples`,
//     content: `Translation $T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$ is the most common non-example. It fails immediately: $T(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$, but every linear transformation must send $\\mathbf{0}$ to $\\mathbf{0}$.

// The squaring function $T(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ fails additivity: $T(1 + 1) = 4$ but $T(1) + T(1) = 2$. The absolute value function $T(x) = |x|$ fails homogeneity: $T(-1 \\cdot 2) = 2$ but $-1 \\cdot T(2) = -2$. Norms $T(\\mathbf{v}) = \\|\\mathbf{v}\\|$ fail additivity by the triangle inequality.

// Affine maps $T(\\mathbf{v}) = A\\mathbf{v} + \\mathbf{b}$ are linear only when $\\mathbf{b} = \\mathbf{0}$. The matrix part preserves linearity; the constant shift breaks it. Affine maps are important in geometry and optimization, but they are not linear transformations in the sense used here.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Examples Beyond Rⁿ`,
//     content: `Linear transformations are not limited to matrix multiplication on column vectors. Any function between [vector spaces](!/linear-algebra/vector-spaces/axioms) that respects addition and scaling qualifies.

// Differentiation $T(p) = p'$ on the polynomial space $\\mathcal{P}_n$ is linear: $(p + q)' = p' + q'$ and $(cp)' = cp'$. Integration $T(f) = \\int_a^x f(t)\\,dt$ on $C[a, b]$ is linear by the linearity of the integral. The [transpose](!/linear-algebra/matrix/operations) map $T(A) = A^T$ on $\\mathbb{R}^{n \\times n}$ is linear: $(A + B)^T = A^T + B^T$ and $(cA)^T = cA^T$. The [trace](!/linear-algebra/matrix/trace) $T(A) = \\text{tr}(A)$ from $\\mathbb{R}^{n \\times n}$ to $\\mathbb{R}$ is linear by additivity and scalar homogeneity of the trace.

// These examples show that the concept reaches far beyond columns of numbers. Whenever a mathematical operation respects addition and scaling — and many fundamental operations do — it is a linear transformation, and the entire theory applies.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Determined by Action on a Basis`,
//     content: `A linear transformation is completely determined by what it does to a [basis](!/linear-algebra/vector-spaces). If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$ and the images $T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_n)$ are specified, then $T(\\mathbf{v})$ is determined for every vector $\\mathbf{v} \\in V$.

// The reason is that every vector in $V$ has a unique expression $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$, and linearity forces

// $$T(\\mathbf{v}) = c_1T(\\mathbf{v}_1) + \\cdots + c_nT(\\mathbf{v}_n)$$

// Conversely, any choice of images for the basis vectors — any $n$ vectors in $W$, with no constraints — defines a unique linear transformation. There are no compatibility conditions to satisfy; the basis images can be chosen freely.

// This is the bridge to [matrix representation](!/linear-algebra/transformations/matrix-representation). The columns of the matrix are precisely the images of the basis vectors, and the matrix encodes the entire transformation in a rectangular array of numbers.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Properties`,
//     content: `Linearity has immediate consequences that go beyond the defining condition. The zero vector always maps to zero: $T(\\mathbf{0}) = \\mathbf{0}$. Negation is preserved: $T(-\\mathbf{v}) = -T(\\mathbf{v})$. Arbitrary linear combinations are preserved: $T(\\sum c_i \\mathbf{v}_i) = \\sum c_i T(\\mathbf{v}_i)$.

// The composition of two linear transformations is linear. If $T: U \\to V$ and $S: V \\to W$ are both linear, then $S \\circ T: U \\to W$ satisfies $(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = c(S \\circ T)(\\mathbf{u}) + d(S \\circ T)(\\mathbf{v})$. When both maps are represented by matrices, composition corresponds to matrix multiplication.

// A linear transformation is invertible if and only if it is bijective — both injective (trivial kernel) and surjective (image equals the codomain). The inverse of a linear transformation is itself linear. The full development of these [properties](!/linear-algebra/transformations/properties), including strategies for proving and disproving linearity, is on its own page.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Matrix Connection`,
//     content: `Every linear transformation $T: \\mathbb{R}^n \\to \\mathbb{R}^m$ can be written as $T(\\mathbf{x}) = A\\mathbf{x}$ for a unique $m \\times n$ [matrix](!/linear-algebra/matrix) $A$ whose columns are the images of the standard basis vectors: $A = [T(\\mathbf{e}_1) \\; T(\\mathbf{e}_2) \\; \\cdots \\; T(\\mathbf{e}_n)]$.

// This gives a one-to-one correspondence between linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices. Every property of the transformation — its [rank](!/linear-algebra/matrix/rank), [determinant](!/linear-algebra/determinants) (when square), [eigenvalues](!/linear-algebra/eigen), [image and kernel](!/linear-algebra/transformations/image-kernel) — can be read from the matrix. And every matrix operation — multiplication, inversion, decomposition — has a transformation-level interpretation.

// For transformations between abstract vector spaces, the matrix depends on the choice of bases for both domain and codomain. Changing the bases changes the matrix but not the transformation. The relationship between different matrix representations of the same map is governed by [similarity](!/linear-algebra/transformations/basis-change).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Geometry`,
//     content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, linear transformations have vivid [geometric](!/linear-algebra/transformations/geometric) meanings. Rotations spin every vector around the origin by a fixed angle. Reflections mirror across a line or plane through the origin. Projections flatten space onto a subspace. Shears tilt one axis relative to another. Scalings stretch or compress along coordinate directions.

// Each of these transformations has an explicit matrix that encodes its geometric action. The [determinant](!/linear-algebra/determinants/geometry) of the matrix measures how the transformation scales areas or volumes: $|\\det(A)|$ is the scaling factor, and the sign of $\\det(A)$ indicates whether orientation is preserved ($+$) or reversed ($-$). Orthogonal matrices ($\\det = \\pm 1$) preserve all lengths and angles — they are the rigid motions of linear algebra.

// The singular value decomposition reveals the hidden geometry of any matrix: every linear transformation is a rotation, followed by a coordinate-axis scaling, followed by another rotation. Even the most complicated-looking matrix is just three simple geometric operations composed together.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//   title: `Functions That Preserve Linear Structure`,
//   content: `A linear transformation is a function between vector spaces that respects addition and scalar multiplication. Every matrix defines one, and every linear transformation between finite-dimensional spaces can be encoded as a matrix. This correspondence is the bridge between abstract maps and concrete computation — it turns geometric questions into algebraic ones and algebraic results into geometric insight.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is a linear transformation?",
//     answer: "A linear transformation is a function T: V → W between vector spaces satisfying T(cu + dv) = cT(u) + dT(v) for all vectors u, v and scalars c, d. It preserves addition and scalar multiplication. Every matrix multiplication T(x) = Ax is linear, and every linear map between finite-dimensional spaces can be represented by a matrix.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What are examples of linear transformations?",
//     answer: "Matrix multiplication, rotation, reflection, projection, and scaling in Rⁿ are all linear. Beyond Rⁿ, differentiation on polynomial spaces, integration on function spaces, the transpose map on matrices, and the trace function are all linear transformations.",
//     sectionId: "4"
//   },
//   obj3: {
//     question: "Why is translation not a linear transformation?",
//     answer: "Translation T(v) = v + b with b ≠ 0 fails because T(0) = b ≠ 0, but every linear transformation must send the zero vector to zero. More generally, any function with a constant term — including all affine maps with nonzero offset — is not linear.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "Why is a linear transformation determined by its action on a basis?",
//     answer: "Every vector v has a unique expression as a linear combination of basis vectors: v = c₁v₁ + ⋯ + cₙvₙ. Linearity forces T(v) = c₁T(v₁) + ⋯ + cₙT(vₙ). So once the images of the basis vectors are specified, T is determined on every vector. Any choice of basis images defines a valid linear transformation.",
//     sectionId: "5"
//   },
//   obj5: {
//     question: "How are linear transformations related to matrices?",
//     answer: "Every linear map Rⁿ → Rᵐ equals T(x) = Ax for a unique m×n matrix A whose columns are the images of the standard basis vectors. For abstract spaces, the matrix depends on the basis choice. Changing bases changes the matrix via similarity but not the transformation itself.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Linear Transformations",
//     "description": "Linear transformations: definition, examples in Rⁿ and abstract spaces, non-examples, basis determination, matrix connection, properties, composition, and geometric interpretation.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Linear Transformations"
//     },
//     "teaches": [
//       "Definition of linear transformation",
//       "Examples: matrix multiplication, rotation, differentiation, trace",
//       "Non-examples: translation, squaring, absolute value",
//       "Determined by action on a basis",
//       "Properties: composition, invertibility, preservation of zero",
//       "Matrix representation and the matrix-transformation correspondence",
//       "Geometric meaning in R² and R³"
//     ],
//     "keywords": keyWords.join(", "),
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "publisher": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     },
//     "datePublished": "2024-01-15",
//     "dateModified": new Date().toISOString()
//   },

//   breadcrumb: {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     "itemListElement": [
//       {
//         "@type": "ListItem",
//         "position": 1,
//         "name": "Home",
//         "item": "https://www.learnmathclass.com"
//       },
//       {
//         "@type": "ListItem",
//         "position": 2,
//         "name": "Linear Algebra",
//         "item": "https://www.learnmathclass.com/linear-algebra"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Linear Transformations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations"
//       }
//     ]
//   },

//   faq: {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     "mainEntity": Object.keys(faqQuestions).map(key => ({
//       "@type": "Question",
//       "name": faqQuestions[key].question,
//       "acceptedAnswer": {
//         "@type": "Answer",
//         "text": faqQuestions[key].answer
//       }
//     }))
//   }
// }

// //    return {
// //       props:{
// //          sectionsContent,
// //          introContent,
// //           seoData: {
// //         title: "Title | Learn Math Class",
// //         description: "Metadescription",
// //         keywords: keyWords.join(", "),
// //         url: "/linear-algebra/transformations",
// //          name: "name"
// //       },
        
// //        }
// //     }

// return {
//   props:{
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Linear Transformations: Definition & Examples | Learn Math Class",
//       description: "Linear transformations: definition, examples in Rⁿ and abstract spaces, non-examples, basis determination, matrix connection, properties, composition, and geometric interpretation.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations",
//       name: "Linear Transformations"
//     },
//   }
// }
//    }

// // export default function PageTemplate({seoData,sectionsContent , introContent}) {
// export default function LinearTransformationsPage({seoData, sectionsContent, introContent, schemas}) {
    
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
//     // {
//     //     id:'9',
//     //     title:sectionsContent.obj9.title,
//     //     link:sectionsContent.obj9.link,
//     //     content:[
//     //       sectionsContent.obj9.content,
//     //     ]
//     // },
//     // {
//     //     id:'10',
//     //     title:sectionsContent.obj10.title,
//     //     link:sectionsContent.obj10.link,
//     //     content:[
//     //       sectionsContent.obj10.content,
//     //     ]
//     // },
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
//    {/* <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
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
// </Head> */}

// <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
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
//       __html: JSON.stringify(schemas.learningResource)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.breadcrumb)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.faq)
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Transformations</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "children"
//          secondaryNavTitle="More in this Section"
   
//    />
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//    <br/>
//    <Sections sections={genericSections}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



// tables-optimized: v4 | 2026-05-22 | 4 tables (obj3 comparison, obj4 aggregation, obj8 aggregation, obj9 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearTransformationDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/linear-transformations/linearTransformationDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Linear transformations are the functions that preserve vector addition and scalar multiplication. The page gives the definition, examples in Rⁿ and beyond, non-examples, shows that a linear map is fixed by its action on a basis, lists its properties, and connects every linear map to a matrix and to geometry.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="22" width="20" height="20" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><path d="M32 32 L42 32" fill="none" stroke="#185FA5" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="42,29 42,35 46,32" fill="#185FA5"/><polygon points="48,42 66,42 74,22 56,22" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.2"/><text x="40" y="60" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">T(u + v) = T(u) + T(v)</text><text x="40" y="73" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">maps that keep lines straight</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Non-Examples"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Failed property","type":"text"},{"id":"c2","name":"Demonstration","type":"text"}],"items":[{"id":"r1","name":"Translation T(v) = v + b, b ≠ 0","values":{"c1":"T(0) = 0 test","c2":"T(0) = b ≠ 0"}},{"id":"r2","name":"Squaring T(x) = x²","values":{"c1":"additivity","c2":"T(1 + 1) = 4, but T(1) + T(1) = 2"}},{"id":"r3","name":"Absolute value T(x) = |x|","values":{"c1":"homogeneity (scalar mult.)","c2":"T(−1 · 2) = 2, but −1 · T(2) = −2"}},{"id":"r4","name":"Norm T(v) = ‖v‖","values":{"c1":"additivity (triangle inequality)","c2":"‖u + v‖ ≤ ‖u‖ + ‖v‖, with strict inequality generic"}},{"id":"r5","name":"Affine T(v) = Av + b, b ≠ 0","values":{"c1":"T(0) = 0 test","c2":"T(0) = b ≠ 0 (matrix part alone would be linear)"}}]};
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: When a Transformation Is Linear"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Defined on","type":"text"},{"id":"c2","name":"Linear?","type":"verdict"},{"id":"c3","name":"Reason","type":"text"}],"items":[{"id":"r1","name":"Zero map T(v) = 0","values":{"c1":"any V → W","c2":"yes","c3":"corresponds to the zero matrix"}},{"id":"r2","name":"Identity T(v) = v","values":{"c1":"any V → V","c2":"yes","c3":"corresponds to the identity matrix"}},{"id":"r3","name":"Matrix multiplication T(x) = Ax","values":{"c1":"ℝⁿ → ℝᵐ","c2":"yes","c3":"A(cu + dv) = cAu + dAv"}},{"id":"r4","name":"Rotation by θ","values":{"c1":"ℝ² → ℝ²","c2":"yes","c3":"matrix transformation"}},{"id":"r5","name":"Projection onto a subspace","values":{"c1":"ℝⁿ → ℝⁿ","c2":"yes","c3":"matrix transformation"}},{"id":"r6","name":"Differentiation T(p) = p'","values":{"c1":"𝒫ₙ → 𝒫ₙ₋₁","c2":"yes","c3":"derivative respects + and scalar mult."}},{"id":"r7","name":"Integration T(f) = ∫ₐˣ f","values":{"c1":"C[a, b] → C[a, b]","c2":"yes","c3":"integral respects + and scalar mult."}},{"id":"r8","name":"Transpose T(A) = Aᵀ","values":{"c1":"ℝⁿˣⁿ → ℝⁿˣⁿ","c2":"yes","c3":"(A + B)ᵀ = Aᵀ + Bᵀ; (cA)ᵀ = cAᵀ"}},{"id":"r9","name":"Trace T(A) = tr(A)","values":{"c1":"ℝⁿˣⁿ → ℝ","c2":"yes","c3":"additive and scalar-homogeneous"}},{"id":"r10","name":"Translation T(v) = v + b, b ≠ 0","values":{"c1":"V → V","c2":"no","c3":"T(0) = b ≠ 0"}},{"id":"r11","name":"Squaring T(x) = x²","values":{"c1":"ℝ → ℝ","c2":"no","c3":"fails additivity"}},{"id":"r12","name":"Absolute value T(x) = |x|","values":{"c1":"ℝ → ℝ","c2":"no","c3":"fails homogeneity"}},{"id":"r13","name":"Norm T(v) = ‖v‖","values":{"c1":"V → ℝ","c2":"no","c3":"fails additivity (triangle inequality)"}},{"id":"r14","name":"Affine T(v) = Av + b, b ≠ 0","values":{"c1":"V → V","c2":"no","c3":"T(0) = b ≠ 0"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Geometry"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Geometric action","type":"text"},{"id":"c2","name":"Standard matrix (ℝ²)","type":"text"},{"id":"c3","name":"Determinant / preservation","type":"text"}],"items":[{"id":"r1","name":"Rotation by θ","values":{"c1":"spins every vector around the origin","c2":"[cosθ −sinθ; sinθ cosθ]","c3":"det = 1; preserves lengths and angles"}},{"id":"r2","name":"Reflection (across x-axis)","values":{"c1":"mirrors across a line through the origin","c2":"[1 0; 0 −1]","c3":"det = −1; reverses orientation"}},{"id":"r3","name":"Projection (onto x-axis)","values":{"c1":"flattens space onto a subspace","c2":"[1 0; 0 0]","c3":"det = 0; not invertible"}},{"id":"r4","name":"Shear (horizontal by k)","values":{"c1":"tilts one axis relative to another","c2":"[1 k; 0 1]","c3":"det = 1; preserves area"}},{"id":"r5","name":"Scaling (uniform by s)","values":{"c1":"stretches or compresses uniformly","c2":"[s 0; 0 s]","c3":"det = s²; scales area by s²"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Examples Beyond Rⁿ"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Domain → Codomain","type":"text"},{"id":"c2","name":"Why linear","type":"text"}],"items":[{"id":"r1","name":"Differentiation T(p) = p'","values":{"c1":"𝒫ₙ → 𝒫ₙ₋₁","c2":"(p + q)' = p' + q'; (cp)' = cp'"}},{"id":"r2","name":"Integration T(f) = ∫ₐˣ f(t) dt","values":{"c1":"C[a, b] → C[a, b]","c2":"linearity of the definite integral"}},{"id":"r3","name":"[Transpose](!/linear-algebra/matrix/operations) T(A) = Aᵀ","values":{"c1":"ℝⁿˣⁿ → ℝⁿˣⁿ","c2":"(A + B)ᵀ = Aᵀ + Bᵀ; (cA)ᵀ = cAᵀ"}},{"id":"r4","name":"[Trace](!/linear-algebra/matrix/trace) T(A) = tr(A)","values":{"c1":"ℝⁿˣⁿ → ℝ","c2":"tr(A + B) = tr(A) + tr(B); tr(cA) = c · tr(A)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Linear transformation methods", items: [
      { skill: "Check if a transformation is linear", href: "/linear-algebra/transformations/methods/linearity-check", desc: "Test $T(c\\mathbf{u} + \\mathbf{v}) = cT(\\mathbf{u}) + T(\\mathbf{v})$ with general vectors; one failing example disproves it.", level: "composite" },
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite" },
      { skill: "Change basis", href: "/linear-algebra/transformations/methods/change-of-basis", desc: "Coordinates in a new basis are $P^{-1}\\mathbf{v}$; the matrix of a map in the new basis is $P^{-1}AP$.", level: "composite" },
      { skill: "Find the matrix of a geometric transformation", href: "/linear-algebra/transformations/methods/geometric-transformations", desc: "Rotations, reflections, projections, shears: track where $\\mathbf{e}_1$ and $\\mathbf{e}_2$ go, and multiply right to left to combine.", level: "composite" },
      { skill: "Find the kernel and image of a linear transformation", href: "/linear-algebra/transformations/methods/kernel-and-image", desc: "Row reduce the matrix once: the kernel comes from the free variables, the image from the pivot columns of $A$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations')
const keyWords = [
  "linear transformations",
  "linear map",
  "linear operator",
  "matrix transformation",
  "linearity definition",
  "linear transformation examples",
  "differentiation linear transformation",
  "rotation linear transformation",
  "determined by basis",
  "non-examples linear transformation",
  "affine vs linear",
  "matrix connection transformation",
  "geometric linear transformations",
  "linear map vector spaces"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — comparison: non-examples and the linearity test each one fails
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Transformation</th>
      <th style="${tableHeaders.comparison}">Failed property</th>
      <th style="${tableHeaders.comparison}">Demonstration</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Translation T(v) = v + b, b ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(0) = 0 test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(0) = b ≠ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squaring T(x) = x²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(1 + 1) = 4, but T(1) + T(1) = 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value T(x) = |x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">homogeneity (scalar mult.)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(−1 · 2) = 2, but −1 · T(2) = −2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Norm T(v) = ‖v‖</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity (triangle inequality)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖u + v‖ ≤ ‖u‖ + ‖v‖, with strict inequality generic</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Affine T(v) = Av + b, b ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">T(0) = 0 test</td>
      <td style="padding: 12px 15px; color: #34495e;">T(0) = b ≠ 0 (matrix part alone would be linear)</td>
    </tr>
  </tbody>
</table>
`

// obj4 — aggregation: standard linear operations between non-Rⁿ vector spaces
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Domain → Codomain</th>
      <th style="${tableHeaders.aggregation}">Why linear</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Differentiation T(p) = p'</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">𝒫ₙ → 𝒫ₙ₋₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(p + q)' = p' + q'; (cp)' = cp'</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integration T(f) = ∫ₐˣ f(t) dt</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C[a, b] → C[a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearity of the definite integral</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/operations" style="${linkStyle}">Transpose</a> T(A) = Aᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿˣⁿ → ℝⁿˣⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A + B)ᵀ = Aᵀ + Bᵀ; (cA)ᵀ = cAᵀ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/matrix/trace" style="${linkStyle}">Trace</a> T(A) = tr(A)</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝⁿˣⁿ → ℝ</td>
      <td style="padding: 12px 15px; color: #34495e;">tr(A + B) = tr(A) + tr(B); tr(cA) = c · tr(A)</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: standard geometric transformations in R² with matrix and det
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Transformation</th>
      <th style="${tableHeaders.aggregation}">Geometric action</th>
      <th style="${tableHeaders.aggregation}">Standard matrix (ℝ²)</th>
      <th style="${tableHeaders.aggregation}">Determinant / preservation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rotation by θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">spins every vector around the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[cosθ &nbsp;−sinθ; sinθ &nbsp;cosθ]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det = 1; preserves lengths and angles</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection (across x-axis)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirrors across a line through the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0; 0 &nbsp;−1]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det = −1; reverses orientation</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection (onto x-axis)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flattens space onto a subspace</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;0; 0 &nbsp;0]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det = 0; not invertible</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Shear (horizontal by k)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tilts one axis relative to another</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">[1 &nbsp;k; 0 &nbsp;1]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">det = 1; preserves area</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Scaling (uniform by s)</td>
      <td style="padding: 12px 15px; color: #34495e;">stretches or compresses uniformly</td>
      <td style="padding: 12px 15px; color: #34495e;">[s &nbsp;0; 0 &nbsp;s]</td>
      <td style="padding: 12px 15px; color: #34495e;">det = s²; scales area by s²</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: linearity verdict landscape across the page
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Transformation</th>
      <th style="${tableHeaders.summary}">Defined on</th>
      <th style="${tableHeaders.summary} text-align: center;">Linear?</th>
      <th style="${tableHeaders.summary}">Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero map T(v) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any V → W</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">corresponds to the zero matrix</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity T(v) = v</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any V → V</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">corresponds to the identity matrix</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication T(x) = Ax</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ → ℝᵐ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A(cu + dv) = cAu + dAv</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rotation by θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ² → ℝ²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix transformation</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Projection onto a subspace</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿ → ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">matrix transformation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Differentiation T(p) = p'</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">𝒫ₙ → 𝒫ₙ₋₁</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">derivative respects + and scalar mult.</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integration T(f) = ∫ₐˣ f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">C[a, b] → C[a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integral respects + and scalar mult.</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transpose T(A) = Aᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿˣⁿ → ℝⁿˣⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A + B)ᵀ = Aᵀ + Bᵀ; (cA)ᵀ = cAᵀ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trace T(A) = tr(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝⁿˣⁿ → ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additive and scalar-homogeneous</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Translation T(v) = v + b, b ≠ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V → V</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(0) = b ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squaring T(x) = x²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ → ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fails additivity</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Absolute value T(x) = |x|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ → ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fails homogeneity</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Norm T(v) = ‖v‖</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">V → ℝ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fails additivity (triangle inequality)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Affine T(v) = Av + b, b ≠ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">V → V</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #34495e;">T(0) = b ≠ 0</td>
    </tr>
  </tbody>
</table>
`

// ---------- SECTIONS ----------

// Concept introduction (section 1, "What a Linear Transformation Is") —
// template B, definition first. Running instance: the projection
// T(x, y) = (x, 0), the transformation tool's rankOne state. Old obj1 text is
// kept in sectionsContent.obj1, unused; its formula box with link and three
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCheckTable = ciTableOpen(['check, with u = (1, 2), v = (3, −1)', 'transform first, then combine', 'combine first, then transform', 'equal?']) +
  ciRow(['addition', 'T(u) + T(v) = (1, 0) + (3, 0) = (4, 0)', 'T(u + v) = T(4, 1) = (4, 0)', 'yes']) +
  ciRow(['scaling by 3', '3T(u) = (3, 0)', 'T(3u) = T(3, 6) = (3, 0)', 'yes'], { shade: true }) +
  ciRow(['2u − v', '2T(u) − T(v) = (2, 0) − (3, 0) = (−1, 0)', 'T(2u − v) = T(−1, 5) = (−1, 0)', 'yes'], { last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What a Linear Transformation Is`,
    content: `A linear transformation is a function $T: V \\to W$ between [vector spaces](!/linear-algebra/vector-spaces) that preserves the two fundamental operations. For all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d$:

@academic[formula_callout:Linear Transformation Definition
$$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$
/linear-algebra/formulas#linear_transformation_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

This single condition packages two requirements: $T$ preserves addition ($T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$) and $T$ preserves scalar multiplication ($T(c\\mathbf{v}) = cT(\\mathbf{v})$). A function satisfying both is called linear. A function violating either is not.

The space $V$ is the domain and $W$ is the codomain, both vector spaces over the same field. The terms "linear map," "linear operator" (when $V = W$), and "linear transformation" are all synonymous. The full set of [properties](!/linear-algebra/transformations/properties) that linearity entails — and the strategies for verifying or disproving it — are developed on their own page.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Examples in Rⁿ`,
    content: `The prototypical example is [matrix](!/linear-algebra/matrix) multiplication: $T(\\mathbf{x}) = A\\mathbf{x}$ for a fixed $m \\times n$ matrix $A$. Linearity follows from the distributive properties of matrix-vector multiplication: $A(c\\mathbf{u} + d\\mathbf{v}) = cA\\mathbf{u} + dA\\mathbf{v}$.

Several familiar operations are special cases. The zero transformation $T(\\mathbf{v}) = \\mathbf{0}$ sends every vector to the origin — it corresponds to the zero matrix. The identity transformation $T(\\mathbf{v}) = \\mathbf{v}$ leaves every vector unchanged — it corresponds to the [identity matrix](!/linear-algebra/matrix/types). The projection $T(x, y) = (x, 0)$ drops the second coordinate — it corresponds to $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$. [Rotation by a fixed angle](https://calculatematrix.com/matrix-calculators/rotation-matrix#about) $\\theta$ in $\\mathbb{R}^2$ is linear, with matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.`,
    afterCases: `In each case, linearity can be verified directly from the definition. The matrix formulation makes the verification automatic — every matrix-vector product is linear by construction.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Non-Examples`,
    content: `Translation $T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$ is the most common non-example. [It fails immediately](https://linearalgebranotes.com/maps/linear-transformation#rule-origin): $T(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$, but every linear transformation must send $\\mathbf{0}$ to $\\mathbf{0}$.

@academic[pitfall,aside:true,width:35%:Trusting the zero test alone
Calling $T(x, y) = (x, xy)$ linear because $T(\\mathbf{0}) = \\mathbf{0}$ skips the real test: $T(2(1, 1)) = (2, 4)$, but $2T(1, 1) = (2, 2)$. Passing the zero test does not prove linearity, and this map is not linear.
[Read more](!#pitfall-trusting-the-zero-test-alone)]@

The squaring function $T(x) = x^2$ from $\\mathbb{R}$ to $\\mathbb{R}$ fails additivity: $T(1 + 1) = 4$ but $T(1) + T(1) = 2$. The absolute value function $T(x) = |x|$ fails homogeneity: $T(-1 \\cdot 2) = 2$ but $-1 \\cdot T(2) = -2$. Norms $T(\\mathbf{v}) = \\|\\mathbf{v}\\|$ fail additivity by the triangle inequality.

@academic[fact,id:affine-map-linear-only-without-shift:An affine map is linear only without its shift
An affine map $T(\\mathbf{v}) = A\\mathbf{v} + \\mathbf{b}$ sends lines to lines, so it looks linear. It is linear only when $\\mathbf{b} = \\mathbf{0}$: otherwise $T(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$.
---
builton: Linear transformation | /linear-algebra/definitions#linear_transformation
summary: $A\\mathbf{v} + \\mathbf{b}$ is linear only when $\\mathbf{b} = \\mathbf{0}$.
===
The matrix part preserves linearity; the constant shift breaks it. Affine maps are important in geometry and optimization, but they are not linear transformations in the sense used here.]@



The failure of translation is a real inconvenience in practice. Computer graphics, robotics and surveying all rotate, scale and move objects, and rotations and scalings combine neatly as matrix products, while a translation can never be written as $A\\mathbf{v}$, since $A\\mathbf{0} = \\mathbf{0}$ for every matrix. A long chain of such steps would then have to carry a matrix and a separate shift vector through every product. One way around this is an extra coordinate: the point $(x, y)$ of the plane is stored as $(x, y, 1)$ in $\\mathbb{R}^3$.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Examples Beyond Rⁿ`,
    content: `Linear transformations are not limited to matrix multiplication on column vectors. Any function between [vector spaces](!/linear-algebra/vector-spaces/axioms) that respects addition and scaling qualifies.



Differentiation $T(p) = p'$ on the polynomial space $\\mathcal{P}_n$ is linear: $(p + q)' = p' + q'$ and $(cp)' = cp'$. Integration $T(f) = \\int_a^x f(t)\\,dt$ on $C[a, b]$ is linear by the linearity of the integral. The [transpose](!/linear-algebra/matrix/operations) map $T(A) = A^T$ on $\\mathbb{R}^{n \\times n}$ is linear: $(A + B)^T = A^T + B^T$ and $(cA)^T = cA^T$. The [trace](!/linear-algebra/matrix/trace) $T(A) = \\text{tr}(A)$ from $\\mathbb{R}^{n \\times n}$ to $\\mathbb{R}$ is linear by additivity and scalar homogeneity of the trace.

These examples show that the concept reaches far beyond columns of numbers. Whenever a mathematical operation respects addition and scaling — and many fundamental operations do — it is a linear transformation, and the entire theory applies.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Determined by Action on a Basis`,
    content: `A linear transformation is [completely determined by what it does](https://linearalgebranotes.com/maps/linear-transformation#rule-decided-by-basis) to a [basis](!/linear-algebra/vector-spaces). If $\\mathcal{B} = \\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ is a basis for $V$ and the images $T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_n)$ are specified, then $T(\\mathbf{v})$ is determined for every vector $\\mathbf{v} \\in V$.

The reason is that every vector in $V$ has a unique expression $\\mathbf{v} = c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$, and linearity forces

@academic[formula_callout:Determined by Action on a Basis
$$T(\\mathbf{v}) = c_1T(\\mathbf{v}_1) + \\cdots + c_nT(\\mathbf{v}_n)$$]@

@academic[pitfall,aside:true,width:35%:Using standard coordinates with basis images
With $T(1, 1) = (2, 0)$ and $T(1, -1) = (0, 4)$, putting the images in as columns and multiplying by the standard coordinates of $(3, 1)$ gives $(6, 4)$. In the basis, $(3, 1) = 2(1, 1) + 1(1, -1)$, so $T(3, 1) = 2(2, 0) + (0, 4) = (4, 4)$.
[Read more](!#pitfall-using-standard-coordinates-with-basis-images)]@

Conversely, any choice of images for the basis vectors — any $n$ vectors in $W$, with no constraints — defines a unique linear transformation. There are no compatibility conditions to satisfy; the basis images can be chosen freely.

This is the bridge to [matrix representation](!/linear-algebra/transformations/matrix-representation). The columns of the matrix are precisely the images of the basis vectors, and the matrix encodes the entire transformation in a rectangular array of numbers.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Properties`,
    content: `Linearity has immediate consequences that go beyond the defining condition. The zero vector always maps to zero: $T(\\mathbf{0}) = \\mathbf{0}$. Negation is preserved: $T(-\\mathbf{v}) = -T(\\mathbf{v})$. Arbitrary linear combinations are preserved: $T(\\sum c_i \\mathbf{v}_i) = \\sum c_i T(\\mathbf{v}_i)$.

The composition of two linear transformations is linear. If $T: U \\to V$ and $S: V \\to W$ are both linear, then $S \\circ T: U \\to W$ satisfies $(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = c(S \\circ T)(\\mathbf{u}) + d(S \\circ T)(\\mathbf{v})$. When both maps are represented by matrices, [composition corresponds to matrix multiplication](https://calculatematrix.com/matrix-calculators/matrix-multiplication#about).

@academic[pitfall,aside:true,width:35%:Reversing the order of a composition
Writing the matrix of $S \\circ T$ as $AB$, with $A$ for $T$ = rotation by $90^\\circ$ and $B$ for $S$ = reflection across the x-axis, gives $\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$. $T$ acts first, so the matrix is $BA = \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$.
[Read more](!#pitfall-reversing-the-order-of-a-composition)]@

The order of the two maps needs care here. In $S \\circ T$ the map written second acts first: a vector is sent through $T$, and $S$ is then applied to the result. When both maps are given by matrices, the matrix of the composition is found by following a vector through the two steps in that order.

A linear transformation is invertible if and only if it is bijective — both injective (trivial kernel) and surjective (image equals the codomain). [The inverse of a linear transformation is itself linear](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-inverse-linear). The full development of these [properties](!/linear-algebra/transformations/properties), including strategies for proving and disproving linearity, is on its own page.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Matrix Connection`,
    content: ``,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Writing the images as rows
For $T(x, y) = (2x + y, 3y)$, writing $T(\\mathbf{e}_1) = (2, 0)$ and $T(\\mathbf{e}_2) = (1, 3)$ as rows gives $\\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$, which sends $(0, 1)$ to $(0, 3)$ instead of $(1, 3)$. As columns they give $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$.
[Read more](!#pitfall-writing-the-images-as-rows)]@

This gives [a one-to-one correspondence](https://linearalgebranotes.com/maps/linear-transformation#rule-matrix-form) between linear maps $\\mathbb{R}^n \\to \\mathbb{R}^m$ and $m \\times n$ matrices. Every property of the transformation — its [rank](!/linear-algebra/matrix/rank), [determinant](!/linear-algebra/determinants) (when square), [eigenvalues](!/linear-algebra/eigen), [image and kernel](!/linear-algebra/transformations/image-kernel) — can be read from the matrix. And every matrix operation — multiplication, inversion, decomposition — has a transformation-level interpretation.

For transformations between abstract vector spaces, the matrix depends on the choice of bases for both domain and codomain. [Changing the bases changes the matrix](https://linearalgebranotes.com/spaces/change-of-basis#rule-map-change) but not the transformation. The relationship between different matrix representations of the same map is governed by [similarity](!/linear-algebra/transformations/basis-change).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Geometry`,
    content: `In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, linear transformations have vivid [geometric](!/linear-algebra/transformations/geometric) meanings. Rotations spin every vector around the origin by a fixed angle. Reflections mirror across a line or plane through the origin. Projections flatten space onto a subspace. Shears tilt one axis relative to another. Scalings stretch or compress along coordinate directions.

Each of these transformations has an explicit matrix that encodes its geometric action. The [determinant](!/linear-algebra/determinants/geometry) of the matrix measures how the transformation scales areas or volumes: $|\\det(A)|$ is the scaling factor, and the sign of $\\det(A)$ indicates whether orientation is preserved ($+$) or reversed ($-$). Orthogonal matrices ($Q^TQ = I$, which forces $\\det = \\pm 1$) [preserve all lengths and angles](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-lengths) — they are the rigid motions of linear algebra.

[The singular value decomposition](https://calculatematrix.com/matrix-calculators/svd#about) reveals the hidden geometry of any matrix: every linear transformation is a rotation or reflection, followed by a coordinate-axis scaling, followed by another rotation or reflection. Even the most complicated-looking matrix is just three simple geometric operations composed together.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: When a Transformation Is Linear`,
    content: `The eight sections above are unified by a single condition — preservation of linear combinations — but recognizing whether a particular function satisfies that condition means knowing which specific tests catch failure and which standard operations are guaranteed to pass. The table below collects every transformation discussed across the page, names the space it acts on, gives the verdict, and identifies the reason in a single cell. It serves both as a recap of the page and as a reference card to return to when judging a new transformation.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for many wrong answers on this topic. Four are marked with a box where they happen in the sections above, and the fifth, calling a straight-line function such as $2x + 3$ linear, belongs with the affine maps of the non-examples section. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip takes one property for linearity or misplaces a matrix. $T(\\mathbf{0}) = \\mathbf{0}$ is necessary but not enough; $2x + 3$ is affine, not linear; images given on a non-standard basis need coordinates in that basis; the matrix of $S \\circ T$ has the matrix of $S$ on the left; and the images of the basis vectors are columns. Testing one scaling and one sum, or following $\\mathbf{e}_1$ by hand, catches each slip.`,
    link: ``,
  },
}

const introContent = {
  title: `Functions That Preserve Linear Structure`,
  content: `A linear transformation is a function between vector spaces that respects addition and scalar multiplication. Every matrix defines one, and every linear transformation between finite-dimensional spaces can be encoded as a matrix. This correspondence is the bridge between abstract maps and concrete computation — it turns geometric questions into algebraic ones and algebraic results into geometric insight.

For step-by-step results on your own numbers, use the [linear transformation](https://calculatematrix.com/matrix-calculators/linear-transformation) calculator on CalculateMatrix.`,
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Linear Transformations",
    "description": "Linear transformations: definition, examples in Rⁿ and abstract spaces, non-examples, basis determination, matrix connection, properties, composition, and geometric interpretation.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Linear Transformations"
    },
    "teaches": [
      "Definition of linear transformation",
      "Examples: matrix multiplication, rotation, differentiation, trace",
      "Non-examples: translation, squaring, absolute value",
      "Determined by action on a basis",
      "Properties: composition, invertibility, preservation of zero",
      "Matrix representation and the matrix-transformation correspondence",
      "Geometric meaning in R² and R³"
    ],
    "keywords": keyWords.join(", "),
    "author": {
      "@type": "Organization",
      "name": "Learn Math Class"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Learn Math Class"
    },
    "datePublished": "2024-01-15",
    "dateModified": new Date().toISOString()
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
        "name": "Linear Transformations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    projection: linearTransformationDiagrams.rankOne,
    checkTable: ciCheckTable,
  };

  const demoUnits = {
    // Hub page: one unit, on the geometry section, where the grid
    // makes the definition concrete rather than restating it.
    geometry: demoUnitFrame({
      svg: linearTransformationDiagrams.fullRank,
      caption: 'What survives the transformation',
      text: 'Lines go to lines or collapse to a single point, parallel families are still parallel, spacing along each family is still even, and the origin has not moved. Those four survivals are the geometric content of the two algebraic conditions, and a map that breaks any of them is not linear. Break them deliberately and watch which condition fails on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
  // so only what this page holds and no child page asks: the translation
  // fact box and the norm row under Non-Examples, the p(x^2) fact box under
  // Examples Beyond Rn, the free choice of basis images and the grid picture
  // under Geometry.
  const faqQuestions = {
    obj1: {
      question: "Can a translation be written as a matrix?",
      answer: "No, not in its own dimension: $A\\mathbf{0} = \\mathbf{0}$ for every matrix, while a translation by $\\mathbf{b} \\neq \\mathbf{0}$ moves the origin. One dimension up it can. Store the point $(x, y)$ as $(x, y, 1)$; the shear $(x, y, z) \\mapsto (x + b_1 z, \\; y + b_2 z, \\; z)$ of $\\mathbb{R}^3$ is linear, and on the plane $z = 1$ it moves every point by $(b_1, b_2)$. Graphics software moves 3D objects the same way, with $4 \\times 4$ matrices.",
      sectionId: "3"
    },
    obj2: {
      question: "Is the length of a vector a linear function?",
      answer: "No. A linear map must preserve sums, and length does not: $(1, 0)$ and $(0, 1)$ have lengths adding up to $2$, while their sum $(1, 1)$ has length $\\sqrt{2}$. By the triangle inequality, $\\|\\mathbf{u} + \\mathbf{v}\\| \\leq \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$, and for the usual length equality holds only when one vector is a non-negative multiple of the other. Scaling fails too: $\\|-\\mathbf{v}\\| = \\|\\mathbf{v}\\|$, not $-\\|\\mathbf{v}\\|$.",
      sectionId: "3"
    },
    obj3: {
      question: "Is $p(x) \\mapsto p(x^2)$ a linear map?",
      answer: "Yes, although squaring itself is the standard non-example. The map acts on the polynomial $p$, not on the number $x$: $(p + q)(x^2) = p(x^2) + q(x^2)$ and $(cp)(x^2) = c\\,p(x^2)$, so sums and multiples of polynomials are preserved. For example, $1 + x$ goes to $1 + x^2$. Linearity is judged in the input function, and Koopman used this in 1931 to study nonlinear motion with linear maps.",
      sectionId: "4"
    },
    obj4: {
      question: "Can the images of the basis vectors be chosen freely?",
      answer: "Yes. Any $n$ vectors in $W$, with no conditions between them, are the images of a basis $\\mathbf{v}_1, \\dots, \\mathbf{v}_n$ under exactly one linear map. Every $\\mathbf{v}$ is a unique combination $c_1\\mathbf{v}_1 + \\cdots + c_n\\mathbf{v}_n$, and linearity fixes $T(\\mathbf{v}) = c_1T(\\mathbf{v}_1) + \\cdots + c_nT(\\mathbf{v}_n)$. With $T(1, 1) = (2, 0)$ and $T(1, -1) = (0, 4)$, the vector $(3, 1) = 2(1, 1) + (1, -1)$ goes to $(4, 4)$.",
      sectionId: "5"
    },
    obj5: {
      question: "What does a linear transformation do to a grid?",
      answer: "It keeps it a grid. Lines go to lines (or to single points, when the map flattens space), parallel lines stay parallel, evenly spaced lines stay evenly spaced, and the origin stays put. These four survivals are the picture of the two algebraic conditions. The squares may be stretched, sheared or flipped into parallelograms, or flattened onto a line, as by $T(x, y) = (x, 0)$. A translation moves the origin and a curved rule bends the lines, so neither is linear.",
      sectionId: "8"
    }
  }

  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'trusting-the-zero-test-alone', name: `Trusting the zero test alone`, errorAt: 0,
        what: `The check $T(\\mathbf{0}) = \\mathbf{0}$ is carried out, it holds, and the map is declared linear. The zero test can only show that a map is not linear; passing it proves nothing.`,
        wrong: [`$T(x, y) = (x, xy)$ sends $(0, 0)$ to $(0, 0)$, so $T$ is linear.`],
        right: [`Test the defining condition. $T(1, 1) = (1, 1)$, while
$$T(2(1, 1)) = T(2, 2)$$
$$= (2, 4) \\neq (2, 2) = 2T(1, 1)$$`, `Scalar multiplication is not preserved, so $T$ is not linear. The squaring function and the absolute value from the non-examples section pass the zero test as well, since $0^2 = 0$ and $|0| = 0$, and neither is linear.`],
        why: `The zero test is the quickest check and it does catch translations and affine maps, so it gets used as if it were the whole definition.`,
        check: `After the zero test, try one scaling, with $c = 2$ or $c = -1$, and one sum of two simple vectors. A product or a power of the coordinates in the formula, such as $xy$ or $x^2$, is a sign that one of these will fail.` },
      { id: 'calling-a-straight-line-function-linear', name: `Calling a straight-line function linear`, errorAt: 0,
        what: `In school algebra, $f(x) = 2x + 3$ is called a linear function because its graph is a straight line. The name is carried over, and $f$ is taken to be a linear transformation of $\\mathbb{R}$.`,
        wrong: [`The graph of $f(x) = 2x + 3$ is a line, so $f$ is linear.`],
        right: [`Test additivity.`, `$$f(1 + 1) = f(2) = 7,$$
$$f(1) + f(1) = 5 + 5 = 10$$`, `The two sides differ, so $f$ is not linear. It is an affine map $x \\mapsto 2x + 3$ with shift $b = 3$; only its matrix part $x \\mapsto 2x$ is linear.`],
        why: `The word "linear" is used for two different things. In algebra it describes the shape of a graph; in linear algebra it describes how a map treats sums and multiples.`,
        check: `Evaluate at zero. Here $f(0) = 3 \\neq 0$. A linear map of $\\mathbb{R}$ has the form $x \\mapsto mx$, and its graph is a line through the origin.` },
      { id: 'using-standard-coordinates-with-basis-images', name: `Using standard coordinates with basis images`, errorAt: 0,
        what: `The map is given on a basis that is not the standard one. The images are put into a matrix as columns, and that matrix is multiplied by the standard coordinates of a vector.`,
        wrong: [`With the basis $\\mathbf{v}_1 = (1, 1)$, $\\mathbf{v}_2 = (1, -1)$ and the images $T(\\mathbf{v}_1) = (2, 0)$, $T(\\mathbf{v}_2) = (0, 4)$,
$$T(3, 1) = \\begin{pmatrix} 2 & 0 \\\\ 0 & 4 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 4 \\end{pmatrix}$$`],
        right: [`First write $(3, 1)$ in the basis. From $c_1 + c_2 = 3$ and $c_1 - c_2 = 1$, $c_1 = 2$ and $c_2 = 1$. Then linearity gives
$$T(3, 1) = 2T(\\mathbf{v}_1) + 1T(\\mathbf{v}_2)$$
$$= 2(2, 0) + (0, 4) = (4, 4)$$`],
        why: `For the standard basis the shortcut is correct, because the coordinates of $(3, 1)$ in that basis are $3$ and $1$. In any other basis the coordinates are different numbers, and the shortcut silently uses the wrong ones.`,
        check: `Apply the method to a basis vector itself. The matrix above sends $\\mathbf{v}_1 = (1, 1)$ to $(2, 4)$, not to the given image $(2, 0)$.` },
      { id: 'reversing-the-order-of-a-composition', name: `Reversing the order of a composition`, errorAt: 0,
        what: `The matrix of $S \\circ T$ is written with the matrix of $T$ on the left, because $T$ is the map that acts first.`,
        wrong: [`With $T$ the rotation by $90^\\circ$, $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, and $S$ the reflection across the x-axis, $B = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$,
$$AB = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$$`],
        right: [`$(S \\circ T)(\\mathbf{x}) = S(A\\mathbf{x}) = B(A\\mathbf{x}) = (BA)\\mathbf{x}$, so
$$BA$$
$$= \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$$
$$= \\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$$`],
        why: `The maps act in the order $T$, then $S$, and that order is copied into the product. But a matrix acts on the vector to its right, so the matrix of the first map has to stand next to the vector.`,
        check: `Follow $\\mathbf{e}_1$ by hand. The rotation sends $(1, 0)$ to $(0, 1)$, and the reflection sends $(0, 1)$ to $(0, -1)$. So the first column of the matrix must be $(0, -1)$, as in $BA$; the first column of $AB$ is $(0, 1)$.` },
      { id: 'writing-the-images-as-rows', name: `Writing the images as rows`, errorAt: 1,
        what: `The images $T(\\mathbf{e}_1), \\dots, T(\\mathbf{e}_n)$ are found correctly but are written into the matrix as rows instead of columns.`,
        wrong: [`For $T(x, y) = (2x + y, 3y)$,`, `The images are $T(\\mathbf{e}_1) = (2, 0)$ and $T(\\mathbf{e}_2) = (1, 3)$, and stacking them as rows gives
$$\\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$$`],
        right: [`For $T(x, y) = (2x + y, 3y)$,`, `The images are the columns.`, `$$A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix},$$
$$A\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 2x + y \\\\ 3y \\end{pmatrix}$$`],
        why: `Vectors are often written in a row, as $(2, 0)$, so a list of images is naturally stacked one under another.`,
        check: `Multiply the matrix by $\\mathbf{e}_2 = (0, 1)$. The result must be $T(\\mathbf{e}_2) = (1, 3)$; the matrix with rows gives $(0, 3)$.` },
    ],
  };

  // SpecialCases 2026-11-09: "Four familiar maps from one formula" (substitute), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$T(\\mathbf{x}) = A\\mathbf{x}$' },
    cases: [
      { when: '$A$ = zero matrix', result: '$T(\\mathbf{v}) = \\mathbf{0}$', name: 'Zero transformation',
        text: 'Sends every vector to the origin.' },
      { when: '$A$ = identity matrix', result: '$T(\\mathbf{v}) = \\mathbf{v}$', name: 'Identity transformation',
        text: 'Leaves every vector unchanged.' },
      { when: '$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$', result: '$T(x, y) = (x, 0)$', name: 'Projection',
        text: 'Drops the second coordinate.' },
      { when: '$A = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$', result: 'rotation by $\\theta$', name: 'Rotation',
        text: 'Rotation by a fixed angle $\\theta$ in $\\mathbb{R}^2$ is linear.' },
    ],
  };

return {
  props:{
    pageTheorems,
    specialCasesData,
    pitfallData,
    faqQuestions,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj4Table,
    obj8Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Linear Transformations: Definition & Examples | Learn Math Class",
      description: "Linear transformations: definition, examples in Rⁿ and abstract spaces, non-examples, basis determination, matrix connection, properties, composition, and geometric interpretation.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations",
      name: "Linear Transformations"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function LinearTransformationsPage({ pageTheorems, specialCasesData, pitfallData,seoData, sectionsContent, introContent, obj3Table, obj4Table, obj8Table, summaryTable, schemas, demoUnits, conceptIntroFigures, faqQuestions}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template B (definition first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Most functions on vectors scramble the structure; the useful ones respect adding and scaling.`,
        content: [
          `If a function treats sums and multiples well, knowing it on a few vectors tells you everything — the way doubling a recipe doubles every ingredient, so one card covers any batch size. Without that property, every input has to be worked out from scratch.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [linear transformation](!/linear-algebra/definitions#linear_transformation) is a function between vector spaces that preserves addition and scalar multiplication: transforming a combination gives the same combination of the transformed vectors.`,
        formula: [
          `A linear transformation is a function $T: V \\to W$ between [vector spaces](!/linear-algebra/vector-spaces) that preserves the two fundamental operations. For all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d$:`,
          `@academic[formula_callout:Linear Transformation Definition
$$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$
/linear-algebra/formulas#linear_transformation_definition]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        visual: ciSvg('projection'),
        caption: `The projection $T(x, y) = (x, 0)$ flattens the whole grid onto the horizontal axis, keeping lines straight and spacing even. The same state is on the [linear transformation explorer](!/linear-algebra/visual-tools/linear-transformation-2d).`,
        footer: `So $T(x, y) = (x, 0)$, which keeps the first coordinate and drops the second, is linear.`,
      },
      {
        id: 'kind',
        lead: `A linear transformation is a function — one input vector, one output vector — that respects the vector space structure.`,
        content: [
          `This single condition packages two requirements: $T$ preserves addition ($T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$) and $T$ preserves scalar multiplication ($T(c\\mathbf{v}) = cT(\\mathbf{v})$). A function satisfying both is called linear. A function violating either is not.`,
          `The space $V$ is the domain and $W$ is the codomain, both vector spaces over the same field. The terms "linear map," "linear operator" (when $V = W$), and "linear transformation" are all synonymous. The full set of [properties](!/linear-algebra/transformations/properties) that linearity entails — and the strategies for verifying or disproving it — are developed on their own page.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `For the projection, transforming and combining can be done in either order.`,
        content: [
          ciTable('checkTable'),
        ],
      },
      {
        id: 'verify',
        lead: `The definition promised one rule covering sums, multiples and mixtures — and the last row is exactly that rule.`,
        content: [
          `Checking $T(2\\mathbf{u} - \\mathbf{v}) = 2T(\\mathbf{u}) - T(\\mathbf{v})$ tests addition and scaling in one go. Because the rule holds for every choice of vectors and weights, the values $T(1, 0) = (1, 0)$ and $T(0, 1) = (0, 0)$ already fix $T$ on the whole plane.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Scope: linear transformations always send zero to zero, so shifts and curved rules are out.`,
        content: `Taking all weights zero in the rule forces $T(\\mathbf{0}) = \\mathbf{0}$. A translation such as $T(\\mathbf{v}) = \\mathbf{v} + (1, 0)$ breaks that at once, and squaring or absolute value break the rule in other ways, as the [non-examples](!/linear-algebra/transformations#3) section shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers examples inside and beyond Rⁿ, non-examples, how a basis determines a transformation, its properties, the connection with matrices, and the geometry.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'special-cases-matrix-transformation-special-cases'}
            id="matrix-transformation-special-cases"
            title="Four familiar maps from one formula"
            source="/linear-algebra/transformations"
            related={false}
            before={"Each card sets the matrix $A$ in $T(\\mathbf{x}) = A\\mathbf{x}$ to a familiar choice and names the transformation it gives."}
            after={"All four maps are linear for the same reason: each one is a matrix-vector product."}
          >
            <SpecialCases data={specialCasesData} variant="substitute" />
          </DiagramFrame>,
          sectionsContent.obj2.afterCases,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-transformations-non-examples-matrix'}
            id="transformations-non-examples-matrix"
            title="Non-Examples"
            source="/linear-algebra/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-transformations-examples-beyond-r-matrix'}
            id="transformations-examples-beyond-r-matrix"
            title="Examples Beyond Rⁿ"
            source="/linear-algebra/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-maps-equal-on-spanning-set'} id="maps-equal-on-spanning-set" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-map-defined-on-basis'} id="map-defined-on-basis" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[punchline:A linear map is nothing more than a free choice of where each basis vector goes.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-matrix-of-map-bijection'} id="matrix-of-map-bijection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          `@academic[punchline:A matrix is a linear map written down in chosen bases; new bases rewrite the matrix, not the map.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-transformations-geometry-matrix'}
            id="transformations-geometry-matrix"
            title="Geometry"
            source="/linear-algebra/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `The non-examples earlier on this page all fail one of these four in a way that is easier to see than to calculate.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-transformations-summary-when-transformation-is-matrix'}
            id="transformations-summary-when-transformation-is-matrix"
            title="Summary: When a Transformation Is Linear"
            source="/linear-algebra/transformations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="linear-transformation-pitfalls"
            title="Common pitfalls with linear transformations"
            source="/linear-algebra/transformations"
            after={sectionsContent.obj10.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Linear Transformations FAQ`,
        link:``,
        content:[
          <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
            <FAQSection
              faqQuestions={faqQuestions}
              theme={'leftBorder'}
              width={'100%'}
              openFirst={false}
            />
          </div>,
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
      __html: JSON.stringify(schemas.learningResource)
    }}
  />

  <script 
    type="application/ld+json"
    dangerouslySetInnerHTML={{ 
      __html: JSON.stringify(schemas.breadcrumb)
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Transformations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <br/>
   <br/>
   <br/>
    <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
          textColor="#06357a"
        />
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