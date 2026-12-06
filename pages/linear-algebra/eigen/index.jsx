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
//   "eigenvalues",
//   "eigenvectors",
//   "eigenvalue definition",
//   "eigenvector definition",
//   "Av = λv",
//   "eigenspace",
//   "find eigenvalues",
//   "find eigenvectors",
//   "eigenvalue example",
//   "characteristic equation",
//   "geometric multiplicity",
//   "eigenvalue matrix",
//   "eigenvalue problem",
//   "linear algebra eigenvalues"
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

//   const sectionsContent = {
//   obj1: {
//     title: `The Core Idea`,
//     content: `When a [matrix](!/linear-algebra/matrix) $A$ multiplies a vector $\\mathbf{x}$, the result $A\\mathbf{x}$ is usually a vector pointing in a completely different direction. But for certain special vectors, the output $A\\mathbf{x}$ points in the same direction as $\\mathbf{x}$ — it is simply a scaled copy.

// These are the vectors that the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$ stretches, compresses, or reverses without deflecting. They are the "natural axes" of the transformation, and the scaling factors measure exactly how the transformation acts along each such axis. Finding these directions and factors is the eigenvalue problem.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Definition`,
//     content: `For an $n \\times n$ matrix $A$, a nonzero vector $\\mathbf{v}$ is an eigenvector of $A$ if

// $$A\\mathbf{v} = \\lambda\\mathbf{v}$$

// for some scalar $\\lambda$. The scalar $\\lambda$ is the corresponding eigenvalue.

// The requirement that $\\mathbf{v} \\neq \\mathbf{0}$ is essential. The zero vector trivially satisfies $A\\mathbf{0} = \\lambda\\mathbf{0}$ for every $\\lambda$, so it carries no information and is excluded by convention.

// The eigenvalue $\\lambda$ can be any real number, including zero. When $\\lambda = 0$, the equation $A\\mathbf{v} = \\mathbf{0}$ says that $\\mathbf{v}$ is in the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — the transformation annihilates that direction entirely.

// Only square matrices have eigenvalues. The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ requires $A\\mathbf{v}$ and $\\lambda\\mathbf{v}$ to live in the same space, which demands that $A$ maps $\\mathbb{R}^n$ to $\\mathbb{R}^n$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Rewriting as a Homogeneous System`,
//     content: `The eigenvalue equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to

// $$(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$$

// This is a [homogeneous](!/linear-algebra/linear-systems/homogeneous) linear system with coefficient matrix $A - \\lambda I$. Eigenvectors are its nontrivial solutions. Such solutions exist if and only if $A - \\lambda I$ is singular — that is, if and only if

// $$\\det(A - \\lambda I) = 0$$

// This [determinant](!/linear-algebra/determinants) condition is the [characteristic equation](!/linear-algebra/eigen/characteristic-equation). It converts the eigenvalue problem from a geometric question ("which directions survive?") into an algebraic one ("which values of $\\lambda$ make this determinant vanish?"). The characteristic equation is a polynomial of degree $n$ in $\\lambda$, and its roots are the eigenvalues.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Eigenspaces`,
//     content: `For a given eigenvalue $\\lambda$, the eigenspace is the set of all vectors satisfying $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$, together with the zero vector:

// $$E_\\lambda = \\text{Null}(A - \\lambda I)$$

// The eigenspace is a [subspace](!/linear-algebra/vector-spaces/subspaces) of $\\mathbb{R}^n$. It contains the zero vector and is closed under addition and scalar multiplication — any linear combination of eigenvectors for the same eigenvalue is again an eigenvector for that eigenvalue (or the zero vector).

// The [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace is called the geometric multiplicity of $\\lambda$. Finding a [basis](!/linear-algebra/vector-spaces) for the eigenspace is a standard null-space computation: row reduce $A - \\lambda I$ and extract the general solution in parametric form. Each free variable contributes one basis vector to the eigenspace.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Geometric Meaning`,
//     content: `An eigenvector $\\mathbf{v}$ defines a direction that the [transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$ maps to itself. The eigenvalue $\\lambda$ determines what happens along that direction.

// When $\\lambda > 1$, the direction is stretched — the transformation pushes vectors outward along $\\mathbf{v}$. When $0 < \\lambda < 1$, the direction is compressed. When $\\lambda < 0$, the direction is reversed and scaled by $|\\lambda|$ — the vector flips through the origin. When $\\lambda = 1$, the vector is completely fixed. When $\\lambda = 0$, the vector is annihilated — that direction is collapsed to the origin.

// ## Quick Examples

// For the matrix $\\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}$, the standard basis vectors are eigenvectors: $\\mathbf{e}_1$ has eigenvalue $3$ (stretched) and $\\mathbf{e}_2$ has eigenvalue $-2$ (reversed and doubled). A [reflection](!/linear-algebra/transformations/geometric) across a line has eigenvalue $+1$ for vectors on the line and $-1$ for vectors perpendicular to it. A [projection](!/linear-algebra/orthogonality/projections) has eigenvalue $1$ for vectors in the target subspace and $0$ for vectors in its orthogonal complement.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Examples`,
//     content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the eigenvalues are the diagonal entries $d_1, \\dots, d_n$ and the eigenvectors are the standard basis vectors $\\mathbf{e}_1, \\dots, \\mathbf{e}_n$. The eigenvector-eigenvalue structure is visible by inspection.

// For a [triangular](!/linear-algebra/matrix/types) matrix, the eigenvalues are still the diagonal entries (since $\\det(A - \\lambda I)$ is the product of the diagonal entries of $A - \\lambda I$), but the eigenvectors generally require computation.

// ## Worked Example

// For $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$, the characteristic equation is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5) = 0$. The eigenvalues are $\\lambda_1 = 2$ and $\\lambda_2 = 5$.

// For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ gives $\\mathbf{v}_1 = (-1, 1)^T$.

// For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\begin{pmatrix} -1 & 2 \\\\ 1 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ gives $\\mathbf{v}_2 = (2, 1)^T$.

// Rotation by $90°$ in $\\mathbb{R}^2$ has matrix $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ and characteristic polynomial $\\lambda^2 + 1 = 0$. No real direction survives a quarter-turn — the eigenvalues are $\\pm i$, which are [complex](!/linear-algebra/eigen/complex).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Eigenvalues and Matrix Properties`,
//     content: `Two of the most basic matrix invariants are direct functions of the eigenvalues.

// The [trace](!/linear-algebra/matrix/trace) equals the sum of the eigenvalues: $\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$, counted with algebraic multiplicity. This follows from the relationship between the coefficients of the characteristic polynomial and the trace.

// The [determinant](!/linear-algebra/determinants) equals the product of the eigenvalues: $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. This follows from evaluating the characteristic polynomial at $\\lambda = 0$.

// Together these two identities connect the simplest diagonal entry sum and the global scaling factor to the eigenvalue spectrum. They immediately imply that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero, and singular if and only if at least one eigenvalue vanishes.

// The full set of [properties](!/linear-algebra/eigen/properties) — including eigenvalues of powers, inverses, transposes, and special matrix types — is developed on its own page.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Why Eigenvalues Matter`,
//     content: `[Diagonalization](!/linear-algebra/eigen/diagonalization) is the most immediate application. If $A$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors, it can be written as $A = PDP^{-1}$ where $D$ is the diagonal matrix of eigenvalues. This factorization reduces matrix powers to $A^k = PD^kP^{-1}$ — raising a diagonal matrix to a power means raising each diagonal entry independently.

// In dynamical systems, eigenvalues determine long-term behavior. The system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ grows, decays, or oscillates depending on whether the eigenvalues have absolute value greater than, less than, or equal to $1$. The system $\\mathbf{x}' = A\\mathbf{x}$ has solutions involving $e^{\\lambda t}$, so the real parts of the eigenvalues determine exponential growth or decay and the imaginary parts determine oscillation frequency.

// In statistics, the eigenvectors of a covariance matrix point in the directions of maximum variance — this is the foundation of principal component analysis. In physics, the eigenvectors of a Hamiltonian or stiffness matrix correspond to natural modes of vibration. In graph theory, eigenvalues of adjacency and Laplacian matrices encode connectivity and clustering structure.

// The eigenvalue decomposition is arguably the single most important factorization in applied mathematics. Virtually every iterative algorithm, stability criterion, and spectral method in scientific computing traces back to it.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//    id: "intro",
//   title: `The Directions a Matrix Preserves`,
//   content: `Most vectors change direction when multiplied by a matrix. The rare exceptions — vectors that emerge scaled but not rotated — are eigenvectors, and their scaling factors are eigenvalues. These special directions and values encode the deepest structural information about a linear transformation: how it stretches, compresses, and orients space. They are the key to diagonalization, stability analysis, and the spectral theory that unifies much of applied mathematics.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What is the core idea of eigenvalues and eigenvectors?",
//     answer: "When a matrix multiplies most vectors, the result points in a different direction. Eigenvectors are special vectors that remain in the same direction after multiplication—they're only scaled. The scaling factor is the eigenvalue. These are the 'natural axes' of the transformation.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the definition of eigenvalue and eigenvector?",
//     answer: "For an n×n matrix A, a nonzero vector v is an eigenvector if Av = λv for some scalar λ (the eigenvalue). The vector v ≠ 0 is required—the zero vector trivially satisfies the equation for all λ. Only square matrices have eigenvalues.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How do you find eigenvalues?",
//     answer: "Rewrite Av = λv as (A - λI)v = 0. This homogeneous system has nontrivial solutions only when det(A - λI) = 0. This determinant equation (the characteristic equation) is a polynomial whose roots are the eigenvalues.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is an eigenspace?",
//     answer: "The eigenspace E_λ = Null(A - λI) is the set of all eigenvectors for eigenvalue λ, plus the zero vector. It's a subspace of ℝⁿ. Its dimension is the geometric multiplicity of λ. Find a basis by row reducing A - λI and extracting the null space.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is the geometric meaning of eigenvalues?",
//     answer: "The eigenvalue determines what happens along the eigenvector direction: λ > 1 stretches, 0 < λ < 1 compresses, λ < 0 reverses direction, λ = 1 fixes the vector, λ = 0 collapses to origin. Eigenvectors are directions the transformation preserves.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "How do you find eigenvectors with an example?",
//     answer: "For A = [[4,2],[1,3]]: characteristic equation (4-λ)(3-λ)-2 = 0 gives λ = 2, 5. For λ = 2: solve (A-2I)v = 0, get v₁ = (-1,1)ᵀ. For λ = 5: solve (A-5I)v = 0, get v₂ = (2,1)ᵀ. Verify: Av₁ = 2v₁, Av₂ = 5v₂.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "How are trace and determinant related to eigenvalues?",
//     answer: "Trace equals the sum of eigenvalues: tr(A) = λ₁ + λ₂ + ... + λₙ. Determinant equals the product: det(A) = λ₁λ₂...λₙ. A matrix is invertible iff no eigenvalue is zero; singular iff at least one eigenvalue vanishes.",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "Why do eigenvalues matter?",
//     answer: "Eigenvalues enable diagonalization (A = PDP⁻¹), making Aᵏ easy to compute. In dynamical systems, eigenvalues determine growth/decay/oscillation. In statistics, eigenvectors of covariance matrices give principal components. They're central to spectral methods across applied mathematics.",
//     sectionId: "8"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Eigenvalues and Eigenvectors",
//     "description": "Learn eigenvalues and eigenvectors: definition, characteristic equation, eigenspaces, geometric meaning, worked examples, trace/determinant relationships, and applications.",
//     "url": "https://www.learnmathclass.com/linear-algebra/eigen",
//     "inLanguage": "en-US",
//     "learningResourceType": "Explanation",
//     "educationalLevel": "High School, College",
//     "educationalUse": "Learning",
//     "audience": {
//       "@type": "EducationalAudience",
//       "educationalRole": "student"
//     },
//     "about": {
//       "@type": "Thing",
//       "name": "Eigenvalues and Eigenvectors"
//     },
//     "teaches": [
//       "Eigenvalue and eigenvector definition",
//       "Characteristic equation det(A - λI) = 0",
//       "Eigenspaces and geometric multiplicity",
//       "Geometric interpretation of eigenvalues",
//       "Computing eigenvectors with examples",
//       "Trace and determinant from eigenvalues",
//       "Applications of eigenvalue decomposition"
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
//         "name": "Eigenvalues and Eigenvectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/eigen"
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

//    return {
//   props: {
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Eigenvalues & Eigenvectors: Definition & Examples | Learn Math Class",
//       description: "Learn eigenvalues and eigenvectors: definition, characteristic equation, eigenspaces, geometric meaning, worked examples, trace/determinant relationships, and applications.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/eigen",
//       name: "Eigenvalues and Eigenvectors"
//     },
//   }
// }
//    }


//    export default function EigenvaluesPage({seoData, sectionsContent, introContent, schemas}) {
    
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
//  <Head>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Eigenvalues and Eigenvectors</h1>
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



// tables-optimized: v4 | 2026-05-18 | 3 tables (obj5 aggregation, obj6 aggregation, obj9 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import eigenDiagrams from '@/app/components/linear-algebra copy/matrix/eigenDiagrams'
import eigenVectorsDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/eigen-vectors/eigenVectorsDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Eigenvectors are the directions a matrix only stretches, and eigenvalues are the stretch factors. The page gives the definition, rewrites it as a homogeneous system, explains eigenspaces and the geometric meaning, works through examples, links eigenvalues to the trace and determinant, and sums up the eigenvalue workflow.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="20" y1="8" x2="20" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="20" y1="52" x2="36.87888602197451" y2="36.99654575824488" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="38.0,36.0 36.4,39.9 34.0,37.1" fill="#185FA5"/><line x1="20" y1="52" x2="56.88213802971235" y2="19.00019228920474" stroke="#854F0B" stroke-width="1.2" stroke-linecap="round"/><polygon points="58.0,18.0 56.4,21.9 54.0,19.2" fill="#854F0B"/><line x1="20" y1="52" x2="50.5" y2="52.0" stroke="#9DB8D6" stroke-width="1.1" stroke-linecap="round"/><polygon points="52.0,52.0 48.2,53.8 48.2,50.2" fill="#9DB8D6"/><line x1="20" y1="52" x2="38.99099080900553" y2="31.109910110093914" stroke="#9DB8D6" stroke-width="1.1" stroke-linecap="round"/><polygon points="40.0,30.0 38.8,34.0 36.1,31.6" fill="#9DB8D6"/><text x="34" y="44" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">v</text><text x="70" y="14" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="end" font-style="italic">Av = &#955;v</text><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">directions a matrix keeps</text></svg>`,
}

// ProcedureV2 (stages) 2026-11-18: replaces the table summaryTable (eigenvalue workflow: step, action, output, tool); actions, outputs, tools and the link taken from the table, run on the page's own matrix.
const eigenWorkflowStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  labels: { exprNow: 'Found so far' },
  run: {
    label: 'Eigenvalues and eigenvectors of $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$',
    start: '$A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$',
  },
  groups: [
    { label: 'The eigenvalues', sub: 'steps 1 to 3', kind: 'must', stages: [
      { n: 1, name: 'Form', what: 'Form the matrix $A - \\lambda I$', cond: 'Output: an $n \\times n$ matrix with $\\lambda$ subtracted along the diagonal. Tool: scalar–matrix subtraction',
        example: '$A - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 2 \\\\ 1 & 3 - \\lambda \\end{pmatrix}$', exampleNote: '$\\lambda$ comes off the diagonal entries only' },
      { n: 2, name: 'Determinant', what: 'Set $\\det(A - \\lambda I) = 0$', cond: 'Output: a degree-$n$ polynomial in $\\lambda$, the [characteristic equation](!/linear-algebra/eigen/characteristic-equation). Tool: determinant (cofactor expansion or row reduction)',
        example: '$(4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = 0$', exampleNote: 'a quadratic, because $A$ is $2 \\times 2$' },
      { n: 3, name: 'Solve', what: 'Solve the characteristic polynomial', cond: 'Output: the $n$ eigenvalues $\\lambda_1, \\ldots, \\lambda_n$ (counted with algebraic multiplicity). Tool: polynomial root-finding (factoring, quadratic formula, …)',
        example: '$(\\lambda - 2)(\\lambda - 5) = 0$', exampleNote: 'so $\\lambda_1 = 2$ and $\\lambda_2 = 5$' },
    ] },
    { label: 'The eigenvectors', sub: 'step 4', kind: 'out', stages: [
      { n: 4, name: 'Eigenvectors', what: 'For each $\\lambda$, solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$', cond: 'Output: a basis of the eigenspace $E_\\lambda$; its dimension is the geometric multiplicity. Tool: row reduction and parametric null-space extraction',
        example: '$\\lambda_1 = 2$: $\\mathbf{v}_1 = (-1, 1)^T$ $\\quad \\lambda_2 = 5$: $\\mathbf{v}_2 = (2, 1)^T$', exampleNote: 'from $\\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ and $\\begin{pmatrix} -1 & 2 \\\\ 1 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$' },
    ] },
  ],
}
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Geometric Meaning"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Eigenvalue λ","features":[{"id":"c1","name":"Geometric action along v","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"λ > 1","values":{"c1":"stretches the direction outward by a factor of λ","c2":"λ = 3: vectors along v triple in length"}},{"id":"r2","name":"λ = 1","values":{"c1":"leaves the vector completely fixed","c2":"vectors on the reflection axis of a 2D reflection"}},{"id":"r3","name":"0 < λ < 1","values":{"c1":"compresses the direction toward the origin","c2":"λ = 1/2: vectors along v are halved"}},{"id":"r4","name":"λ = 0","values":{"c1":"annihilates the direction; v lies in the null space","c2":"vectors perpendicular to the target subspace of a projection"}},{"id":"r5","name":"λ < 0","values":{"c1":"flips the vector through the origin and scales by |λ|","c2":"λ = −1: a reflection across the perpendicular hyperplane"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Examples"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Matrix structure","features":[{"id":"c1","name":"Eigenvalues","type":"text"},{"id":"c2","name":"Eigenvectors","type":"text"}],"items":[{"id":"r1","name":"Diagonal","values":{"c1":"the diagonal entries d₁, …, dₙ","c2":"standard basis vectors e₁, …, eₙ (visible by inspection)"}},{"id":"r2","name":"Triangular","values":{"c1":"still the diagonal entries","c2":"require null-space computation for each (A − λI)"}},{"id":"r3","name":"90° rotation in ℝ²","values":{"c1":"no real eigenvalues (±i over ℂ)","c2":"no real direction is preserved by a quarter-turn"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find a basis for an eigenspace", href: "/linear-algebra/eigen/methods/eigenspace-basis", desc: "Row reduce $A - \\lambda I$, write the null space in parametric form and take one vector per free variable.", level: "composite", here: "#4" },
      { skill: "Find eigenvalues", href: "/linear-algebra/eigen/methods/eigenvalues", desc: "Solve the characteristic equation $\\det(A - \\lambda I) = 0$ and check the roots against the trace and determinant.", level: "composite", here: "#9" },
    ] },
    { title: "More eigenvalue methods", items: [
      { skill: "Find the characteristic polynomial", href: "/linear-algebra/eigen/methods/characteristic-polynomial", desc: "Subtract $\\lambda$ down the diagonal, take $\\det(A - \\lambda I)$ and expand it into a polynomial in $\\lambda$.", level: "composite" },
      { skill: "Find eigenvectors", href: "/linear-algebra/eigen/methods/eigenvectors", desc: "For each eigenvalue, row reduce $A - \\lambda I$ and solve $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$.", level: "composite" },
      { skill: "Find complex eigenvalues and eigenvectors", href: "/linear-algebra/eigen/methods/complex-eigenvalues", desc: "A negative discriminant gives $\\lambda = a \\pm bi$; one complex eigenvector gives the real rotation-scaling form.", level: "composite" },
      { skill: "Check if a matrix is diagonalizable", href: "/linear-algebra/eigen/methods/diagonalizability-check", desc: "Compare algebraic and geometric multiplicity for every eigenvalue; $n$ distinct eigenvalues settle it at once.", level: "composite" },
      { skill: "Diagonalize a matrix", href: "/linear-algebra/eigen/methods/diagonalization", desc: "Put eigenvectors in the columns of $P$ and eigenvalues on the diagonal of $D$, then check $AP = PD$.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Find the reduced row echelon form of a matrix", href: "/linear-algebra/linear-systems/methods/reduced-row-echelon-form", desc: "From echelon form, scale every pivot to 1 and clear above it; the result is unique.", level: "composite" },
    ] },
    { title: "Polynomial methods", items: [
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/eigen/methods", label: "All eigenvalue methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/eigen')
  const { getPageRules } = await import('@/app/utils/getPageRules.mjs')
  const pageRules = getPageRules('/linear-algebra/eigen')

const keyWords = [
  "eigenvalues",
  "eigenvectors",
  "eigenvalue definition",
  "eigenvector definition",
  "Av = λv",
  "eigenspace",
  "find eigenvalues",
  "find eigenvectors",
  "eigenvalue example",
  "characteristic equation",
  "geometric multiplicity",
  "eigenvalue matrix",
  "eigenvalue problem",
  "linear algebra eigenvalues"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj5 — aggregation: action of A along an eigenvector as λ varies
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Eigenvalue λ</th>
      <th style="${tableHeaders.aggregation}">Geometric action along v</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">λ &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretches the direction outward by a factor of λ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ = 3: vectors along v triple in length</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">λ = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">leaves the vector completely fixed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vectors on the reflection axis of a 2D reflection</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">0 &lt; λ &lt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compresses the direction toward the origin</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">λ = 1/2: vectors along v are halved</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">λ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">annihilates the direction; v lies in the null space</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vectors perpendicular to the target subspace of a projection</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">λ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">flips the vector through the origin and scales by |λ|</td>
      <td style="padding: 12px 15px; color: #34495e;">λ = −1: a reflection across the perpendicular hyperplane</td>
    </tr>
  </tbody>
</table>
`

// obj6 — aggregation: how matrix structure determines where eigenvalues live
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Matrix structure</th>
      <th style="${tableHeaders.aggregation}">Eigenvalues</th>
      <th style="${tableHeaders.aggregation}">Eigenvectors</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the diagonal entries d₁, …, dₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard basis vectors e₁, …, eₙ (visible by inspection)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">still the diagonal entries</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">require null-space computation for each (A − λI)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">90° rotation in ℝ²</td>
      <td style="padding: 12px 15px; color: #34495e;">no real eigenvalues (±i over ℂ)</td>
      <td style="padding: 12px 15px; color: #34495e;">no real direction is preserved by a quarter-turn</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary capstone: the four-step eigenvalue workflow
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Step</th>
      <th style="${tableHeaders.summary}">Action</th>
      <th style="${tableHeaders.summary}">Output</th>
      <th style="${tableHeaders.summary}">Tool</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">form the matrix A − λI</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an n × n matrix with λ subtracted along the diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar–matrix subtraction</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">set det(A − λI) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a degree-n polynomial in λ — the <a href="/linear-algebra/eigen/characteristic-equation" style="${linkStyle}">characteristic equation</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">determinant (cofactor expansion or row reduction)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve the characteristic polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the n eigenvalues λ₁, …, λₙ (counted with algebraic multiplicity)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">polynomial root-finding (factoring, quadratic formula, …)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; color: #34495e;">for each λ, solve (A − λI)v = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">a basis of the eigenspace E<sub>λ</sub>; its dimension is the geometric multiplicity</td>
      <td style="padding: 12px 15px; color: #34495e;">row reduction and parametric null-space extraction</td>
    </tr>
  </tbody>
</table>
`


// Concept introduction (section 1, "The Core Idea") — template A, definition
// last. Running instance: A with rows (2, 1), (1, 2), which keeps (1, 1)
// (×3) and (1, −1) (×1) on their lines and turns (1, 0) and (1, 2). Old obj1
// text is kept in sectionsContent.obj1, unused; its fact aside and three
// paragraphs are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTryTable = ciTableOpen(['vector x', 'A x, with A = (2, 1), (1, 2)', 'same line as x?', 'stretch factor']) +
  ciRow(['(1, 0)', '(2, 1)', 'no — turned', '—']) +
  ciRow(['(1, 1)', '(3, 3)', 'yes', '3'], { shade: true, color: '#2563EB', cols: [2, 3] }) +
  ciRow(['(1, 2)', '(4, 5)', 'no — turned', '—']) +
  ciRow(['(1, −1)', '(1, −1)', 'yes', '1'], { shade: true, last: true, color: '#2563EB', cols: [2, 3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Core Idea`,
    content: `When a [matrix](!/linear-algebra/matrix) $A$ multiplies a vector $\\mathbf{x}$, the result $A\\mathbf{x}$ is usually a vector pointing in a completely different direction. But for certain special vectors, the output $A\\mathbf{x}$ points in the same direction as $\\mathbf{x}$ — it is simply a scaled copy.


These are the vectors that the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$ stretches, compresses, or reverses without deflecting. They are the "natural axes" of the transformation, and the scaling factors measure exactly how the transformation acts along each such axis. Finding these directions and factors is the eigenvalue problem.

These directions belong to the transformation, not to the way it happens to be written down. In another basis the same transformation gets a different array of numbers, yet it stretches the same lines by the same factors. The eigenvalues are therefore [the same numbers whichever basis is used](https://linearalgebranotes.com/maps/similar-matrices#rule-eigenvalues) to write the matrix.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Definition`,
    content: `For an $n \\times n$ matrix $A$, a nonzero vector $\\mathbf{v}$ is an eigenvector of $A$ if

@academic[formula_callout:Eigenvalue Definition
$$A\\mathbf{v} = \\lambda\\mathbf{v}$$
/linear-algebra/formulas#eigenvalue_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

for some scalar $\\lambda$. The scalar $\\lambda$ is the corresponding eigenvalue.

The requirement that $\\mathbf{v} \\neq \\mathbf{0}$ is essential. The zero vector trivially satisfies $A\\mathbf{0} = \\lambda\\mathbf{0}$ for every $\\lambda$, so it carries no information and is excluded by convention.

The eigenvalue $\\lambda$ can be any real or [complex](!/linear-algebra/eigen/complex) number, including zero. When $\\lambda = 0$, the equation $A\\mathbf{v} = \\mathbf{0}$ says that $\\mathbf{v}$ is in the [null space](!/linear-algebra/vector-spaces/fundamental-spaces) of $A$ — [the transformation annihilates that direction entirely](https://linearalgebranotes.com/eigen/eigenvalue-and-eigenvector#rule-zero-eigenvalue).`,
    afterCases: `@academic[fact,id:eigen-square-only:Eigenvalues exist only for square matrices
Any matrix can multiply a vector, but $A\\mathbf{v} = \\lambda\\mathbf{v}$ compares the output with the input. For an $m \\times n$ matrix, $\\mathbf{v}$ has $n$ entries and $A\\mathbf{v}$ has $m$. One can be a multiple of the other only when $m = n$.
---
builton: Eigenvalue | /linear-algebra/definitions#eigenvalue
builton: Eigenvector | /linear-algebra/definitions#eigenvector
summary: $A\\mathbf{v}$ has $m$ entries and $\\mathbf{v}$ has $n$, so $A\\mathbf{v} = \\lambda\\mathbf{v}$ needs $m = n$.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Rewriting as a Homogeneous System`,
    content: `The eigenvalue equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ rearranges to

@academic[formula_callout:Rewriting as a Homogeneous System
$$(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$$]@

This is a [homogeneous](!/linear-algebra/linear-systems/homogeneous) linear system with coefficient matrix $A - \\lambda I$. Eigenvectors are its nontrivial solutions. Such solutions exist if and only if $A - \\lambda I$ is singular — that is, if and only if

@academic[formula_callout:Characteristic Equation
$$\\det(A - \\lambda I) = 0$$
/linear-algebra/formulas#characteristic_equation]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Subtracting λ from every entry
Subtracting $\\lambda$ from all four entries of $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$ gives $(4 - \\lambda)(3 - \\lambda) - (2 - \\lambda)(1 - \\lambda) = 10 - 4\\lambda$, with the single root $\\lambda = 5/2$. Since $\\lambda I$ puts $\\lambda$ only on the diagonal, $\\det(A - \\lambda I) = \\lambda^2 - 7\\lambda + 10$, with roots $2$ and $5$.
[Read more](!#pitfall-subtracting-from-every-entry)]@

This [determinant](!/linear-algebra/determinants) condition is the [characteristic equation](!/linear-algebra/eigen/characteristic-equation). It converts the eigenvalue problem from a geometric question ("which directions survive?") into an algebraic one ("which values of $\\lambda$ make this determinant vanish?"). The characteristic equation is a polynomial of degree $n$ in $\\lambda$, and [its roots are the eigenvalues](https://linearalgebranotes.com/eigen/characteristic-polynomial#rule-roots).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Eigenspaces`,
    content: `For a given eigenvalue $\\lambda$, the eigenspace is the set of all vectors satisfying $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$, together with the zero vector:

@academic[formula_callout:Eigenspace
$$E_\\lambda = \\text{Null}(A - \\lambda I)$$
/linear-algebra/formulas#eigenspace]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[fact,id:eigenspace-is-subspace:An eigenspace is a subspace
A set of vectors picked out by one condition need not be closed under addition. This one is. The eigenvectors of $\\lambda$, together with the zero vector, are exactly the solutions of $(A - \\lambda I)\\mathbf{x} = \\mathbf{0}$, and the solution set of a homogeneous system is always a subspace: it is [closed under addition and scalar multiplication](https://linearalgebranotes.com/eigen/eigenspace#rule-subspace).
---
builton: Eigenspace | /linear-algebra/definitions#eigenspace
builton: Subspace | /linear-algebra/definitions#subspace
builton: Null space | /linear-algebra/definitions#null_space
summary: An eigenspace is the null space of $A - \\lambda I$.]@

@academic[pitfall,aside:true,width:35%:Accepting the zero solution
Reporting $\\mathbf{v} = \\mathbf{0}$ when $A - \\lambda I$ reduces with no free variable hides an error in $\\lambda$. For $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$, a sign slip gives $\\lambda = -2$, and $A + 2I = \\begin{pmatrix} 6 & 2 \\\\ 1 & 5 \\end{pmatrix}$ has $\\det = 28 \\neq 0$, so only $\\mathbf{0}$ solves it. The true eigenvalue $\\lambda = 2$ leaves a free variable and gives $\\mathbf{v} = (-1, 1)^T$.
[Read more](!#pitfall-accepting-the-zero-solution)]@

The [dimension](!/linear-algebra/vector-spaces/dimension) of the eigenspace is called the geometric multiplicity of $\\lambda$. Finding a [basis](!/linear-algebra/vector-spaces) for the eigenspace is [a standard null-space computation](https://calculatematrix.com/matrix-calculators/nullspace#method): row reduce $A - \\lambda I$ and extract the general solution in parametric form. Each free variable contributes one basis vector to the eigenspace.

@academic[punchline:An eigenvalue never comes with a single eigenvector: it owns a whole subspace of them, found as an ordinary null space.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Geometric Meaning`,
    content: `An eigenvector $\\mathbf{v}$ defines a direction that the [transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$ maps to itself. The eigenvalue $\\lambda$ determines what happens along that direction.

When $\\lambda > 1$, the direction is stretched — the transformation pushes vectors outward along $\\mathbf{v}$. When $0 < \\lambda < 1$, the direction is compressed. When $\\lambda < 0$, the direction is reversed and scaled by $|\\lambda|$ — the vector flips through the origin. When $\\lambda = 1$, the vector is completely fixed. When $\\lambda = 0$, the vector is annihilated — that direction is collapsed to the origin.

## Quick Examples

For the matrix $\\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}$, the standard basis vectors are eigenvectors: $\\mathbf{e}_1$ has eigenvalue $3$ (stretched) and $\\mathbf{e}_2$ has eigenvalue $-2$ (reversed and doubled). A [reflection](!/linear-algebra/transformations/geometric) across a line has eigenvalue $+1$ for vectors on the line and $-1$ for vectors perpendicular to it. A [projection](!/linear-algebra/orthogonality/projections) has eigenvalue $1$ for vectors in the target subspace and $0$ for vectors in its orthogonal complement.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Examples`,
    content: `For a [diagonal](!/linear-algebra/matrix/types) matrix $D = \\text{diag}(d_1, \\dots, d_n)$, the eigenvalues are the diagonal entries $d_1, \\dots, d_n$ and the eigenvectors are the standard basis vectors $\\mathbf{e}_1, \\dots, \\mathbf{e}_n$. The eigenvector-eigenvalue structure is visible by inspection.

For a [triangular](!/linear-algebra/matrix/types) matrix, the eigenvalues are still the diagonal entries (since $\\det(A - \\lambda I)$ is the product of the diagonal entries of $A - \\lambda I$), but the eigenvectors generally require computation.

## Worked Example

For $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$, the characteristic equation is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5) = 0$. The eigenvalues are $\\lambda_1 = 2$ and $\\lambda_2 = 5$.

For $\\lambda_1 = 2$: $(A - 2I)\\mathbf{v} = \\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ gives $\\mathbf{v}_1 = (-1, 1)^T$.

For $\\lambda_2 = 5$: $(A - 5I)\\mathbf{v} = \\begin{pmatrix} -1 & 2 \\\\ 1 & -2 \\end{pmatrix}\\mathbf{v} = \\mathbf{0}$ gives $\\mathbf{v}_2 = (2, 1)^T$.

@academic[pitfall,aside:true,width:35%:Reading eigenvalues off the diagonal
Taking the diagonal entries $4$ and $3$ of $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$ as its eigenvalues fails: $\\det(A - 4I) = 0 \\cdot (-1) - 2 \\cdot 1 = -2 \\neq 0$. The eigenvalues are $2$ and $5$; the diagonal gives them only for diagonal and triangular matrices.
[Read more](!#pitfall-reading-eigenvalues-off-the-diagonal)]@

The matrix in the worked example is neither diagonal nor triangular: both of its off-diagonal entries are nonzero. Its determinant $\\det(A - \\lambda I)$ is therefore not a plain product of diagonal terms, since the off-diagonal product $2 \\cdot 1$ is subtracted from it, and the eigenvalues come only from [solving the full quadratic](https://calculatematrix.com/matrix-calculators/eigenvalues#algorithm). The eigenvectors, too, point in directions other than $\\mathbf{e}_1$ and $\\mathbf{e}_2$.

Rotation by $90°$ in $\\mathbb{R}^2$ has matrix $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ and characteristic polynomial $\\lambda^2 + 1 = 0$. No real direction survives a quarter-turn — the eigenvalues are $\\pm i$, which are [complex](!/linear-algebra/eigen/complex).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Eigenvalues and Matrix Properties`,
    content: `Two of the most basic matrix invariants are direct functions of the eigenvalues.

The [trace](!/linear-algebra/matrix/trace) equals [the sum of the eigenvalues](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-trace-sum): $\\text{tr}(A) = \\lambda_1 + \\lambda_2 + \\cdots + \\lambda_n$, counted with algebraic multiplicity. This follows from the relationship between the coefficients of the characteristic polynomial and the trace.

The [determinant](!/linear-algebra/determinants) equals [the product of the eigenvalues](https://linearalgebranotes.com/eigen/trace-and-determinant-from-eigenvalues#rule-det-product): $\\det(A) = \\lambda_1 \\lambda_2 \\cdots \\lambda_n$. This follows from evaluating the characteristic polynomial at $\\lambda = 0$.

Together these two identities connect the simplest diagonal entry sum and the global scaling factor to the eigenvalue spectrum. They immediately imply that $A$ is [invertible](!/linear-algebra/matrix/inverse) if and only if no eigenvalue is zero, and singular if and only if at least one eigenvalue vanishes.

The full set of [properties](!/linear-algebra/eigen/properties) — including eigenvalues of powers, inverses, transposes, and special matrix types — is developed on its own page.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Why Eigenvalues Matter`,
    content: `[Diagonalization](!/linear-algebra/eigen/diagonalization) is the most immediate application. If $A$ has $n$ [linearly independent](!/linear-algebra/vector-spaces/linear-independence) eigenvectors, it can be written as $A = PDP^{-1}$ where $D$ is the diagonal matrix of eigenvalues. This factorization [reduces matrix powers](https://linearalgebranotes.com/eigen/diagonalization#rule-powers) to $A^k = PD^kP^{-1}$ — raising a diagonal matrix to a power means raising each diagonal entry independently.


In dynamical systems, eigenvalues determine long-term behavior. The system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ grows if any eigenvalue has absolute value greater than $1$ (for a typical starting vector), decays if every eigenvalue has absolute value less than $1$, and neither grows nor shrinks if the largest absolute value is exactly $1$ and $A$ is diagonalizable: it may stay fixed, rotate or oscillate. The system $\\mathbf{x}' = A\\mathbf{x}$ has solutions involving $e^{\\lambda t}$, so the real parts of the eigenvalues determine exponential growth or decay and the imaginary parts determine oscillation frequency.

In statistics, the eigenvectors of a covariance matrix point in the directions of maximum variance — this is the foundation of principal component analysis. In physics, the eigenvectors of a Hamiltonian or stiffness matrix correspond to natural modes of vibration. In graph theory, eigenvalues of adjacency and Laplacian matrices encode connectivity and clustering structure.

The eigenvalue decomposition is arguably the single most important factorization in applied mathematics. Virtually every iterative algorithm, stability criterion, and spectral method in scientific computing traces back to it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Summary: The Eigenvalue Workflow`,
    content: `Finding eigenvalues and eigenvectors is [a four-step procedure](https://calculatematrix.com/matrix-calculators/eigenvectors#walkthrough): a single algebraic equation produces the eigenvalues, and a separate null-space computation produces the eigenvectors for each one. The steps below are carried out on one matrix, alongside what each one produces and the tool it relies on, summarizing the entire computational pipeline assembled across the sections above.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong answers when eigenvalues and eigenvectors are computed by hand. Each is marked with a box where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side, using the matrix $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$ from the worked example.`,
    before: ``,
    after: `Each slip mishandles $A - \\lambda I$. It subtracts $\\lambda$ only on the diagonal; at a true eigenvalue it has a nonzero null space, so a lone zero solution means the eigenvalue is wrong; and the diagonal entries are the eigenvalues only for diagonal and triangular matrices. Checking the degree of the polynomial, or that the eigenvalues multiply to $\\det(A)$, catches each slip.`,
    link: ``,
  },
}

const introContent = {
   id: "intro",
  title: `The Directions a Matrix Preserves`,
  content: `Most vectors change direction when multiplied by a matrix. The rare exceptions — vectors that emerge scaled but not rotated — are eigenvectors, and their scaling factors are eigenvalues. These special directions and values encode the deepest structural information about a linear transformation: how it stretches, compresses, and orients space. They are the key to diagonalization, stability analysis, and the spectral theory that unifies much of applied mathematics.

For step-by-step results on your own numbers, use the [eigenvalue](https://calculatematrix.com/matrix-calculators/eigenvalues) and [eigenvector](https://calculatematrix.com/matrix-calculators/eigenvectors) calculators on CalculateMatrix.`,
}



const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Eigenvalues and Eigenvectors",
    "description": "Learn eigenvalues and eigenvectors: definition, characteristic equation, eigenspaces, geometric meaning, worked examples, trace/determinant relationships, and applications.",
    "url": "https://www.learnmathclass.com/linear-algebra/eigen",
    "inLanguage": "en-US",
    "learningResourceType": "Explanation",
    "educationalLevel": "High School, College",
    "educationalUse": "Learning",
    "audience": {
      "@type": "EducationalAudience",
      "educationalRole": "student"
    },
    "about": {
      "@type": "Thing",
      "name": "Eigenvalues and Eigenvectors"
    },
    "teaches": [
      "Eigenvalue and eigenvector definition",
      "Characteristic equation det(A - λI) = 0",
      "Eigenspaces and geometric multiplicity",
      "Geometric interpretation of eigenvalues",
      "Computing eigenvectors with examples",
      "Trace and determinant from eigenvalues",
      "Applications of eigenvalue decomposition"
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
        "name": "Eigenvalues and Eigenvectors",
        "item": "https://www.learnmathclass.com/linear-algebra/eigen"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    tryTable: ciTryTable,
  };

  const demoUnits = {
    homogeneous: demoUnitFrame({
      svg: eigenDiagrams.shift,
      caption: 'Subtracting &#955; from the diagonal',
      text: 'The eigenvalue has been taken off every diagonal entry, turning the eigenvector equation into a homogeneous system. That system needs a solution other than zero, which is possible only when the shifted matrix is singular &#8212; and that requirement is where the characteristic equation comes from. Watch the shift and the determinant condition together on the',
      href: '/linear-algebra/visual-tools/eigenvalues-eigenvectors',
      linkText: 'eigenvalues and eigenvectors visualizer',
    }),
    // Invariant directions are a geometric claim, so the 2D tool
    // carries this one rather than the symbolic eigen tool.
    geometry: demoUnitFrame({
      svg: eigenVectorsDiagrams.distinct,
      caption: 'Two directions the matrix leaves in place',
      text: 'Almost every arrow is rotated by the matrix, but the two marked directions are not: they are stretched along their own line and nothing more. The eigenvalue is the stretch factor, and a negative one would flip the arrow without leaving the line. Drag a vector around and watch it snap into alignment on the',
      href: '/linear-algebra/visual-tools/eigen-vectors-2d',
      linkText: 'eigenvector explorer',
    }),
  };

  const eigenGrowthCases = {
    prefaceTitle: 'Long-term behavior',
    preface: 'In dynamical systems, eigenvalues determine long-term behavior. For the discrete system $\\mathbf{x}_{n+1} = A\\mathbf{x}_n$ the deciding number is the absolute value of the eigenvalues.',
    conclusionTitle: 'Continuous time',
    conclusion: 'For $\\mathbf{x}\' = A\\mathbf{x}$ the solutions involve $e^{\\lambda t}$, so the real parts of the eigenvalues decide growth or decay and the imaginary parts decide the oscillation frequency.',
    parent: {
      kicker: 'Discrete dynamical system',
      formula: '$\\mathbf{x}_{n+1} = A\\mathbf{x}_n$',
      splitBy: '$|\\lambda|$ compared with $1$',
    },
    cases: [
      {
        id: 'grow', condition: '$|\\lambda| > 1$',
        count: { n: '↑' },
        headline: 'Grows',
      },
      {
        id: 'decay', condition: '$|\\lambda| < 1$',
        count: { n: '↓' },
        headline: 'Decays',
      },
      {
        id: 'osc', condition: '$|\\lambda| = 1$',
        count: { n: '~' },
        headline: 'Neither grows nor shrinks',
      },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
  // so only what this page holds and no child page asks: the "eigen means own"
  // fact box, the zero eigenvalue and square-only rule under Definition, the
  // eigenspace line, the trace/determinant checks from Common Pitfalls and the
  // PageRank fact box under Why Eigenvalues Matter.
  const faqQuestions = {
    obj1: {
      question: "What does the eigen in eigenvalue mean?",
      answer: "It is German for own. An eigenvector is a direction that belongs to the matrix itself: the matrix sends it to a multiple of itself, $A\\mathbf{v} = \\lambda\\mathbf{v}$, and the eigenvalue $\\lambda$ is that direction's own stretch factor. The word Eigenwert, own value, comes from Hilbert's 1904 work on integral equations. English writers long said characteristic root, or Sylvester's latent root, instead.",
      sectionId: "1"
    },
    obj2: {
      question: "Can an eigenvalue be zero?",
      answer: "Yes. Only the eigenvector has to be nonzero; the eigenvalue can be any real or complex number, $0$ included. $\\lambda = 0$ means $A\\mathbf{v} = \\mathbf{0}$ for a nonzero $\\mathbf{v}$, so $\\mathbf{v}$ lies in the null space and the transformation collapses that direction to the origin. Since the determinant is the product of the eigenvalues, a zero eigenvalue makes $\\det(A) = 0$: a matrix is invertible exactly when $0$ is not one of its eigenvalues.",
      sectionId: "2"
    },
    obj3: {
      question: "Do non-square matrices have eigenvalues?",
      answer: "No. The equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ compares $A\\mathbf{v}$ with a multiple of $\\mathbf{v}$, so the two must live in the same space, and that needs $A$ to map $\\mathbb{R}^n$ to $\\mathbb{R}^n$. A $2 \\times 3$ matrix takes vectors in $\\mathbb{R}^3$ to vectors in $\\mathbb{R}^2$, where no output can be a multiple of its input. For rectangular matrices the singular values of the [SVD](!/linear-algebra/decompositions/svd) take over that role.",
      sectionId: "2"
    },
    obj4: {
      question: "Does an eigenvalue have only one eigenvector?",
      answer: "No. If $A\\mathbf{v} = \\lambda\\mathbf{v}$, every nonzero multiple $c\\mathbf{v}$ satisfies the equation too, and so does any combination of eigenvectors for the same $\\lambda$. Together with the zero vector they fill a subspace, the eigenspace $E_\\lambda = \\text{Null}(A - \\lambda I)$. For $A$ with rows $(2, 1)$ and $(1, 2)$, every vector on the line through $(1, 1)$ is an eigenvector for $\\lambda = 3$. A stated eigenvector is just one vector of its eigenspace, not the only correct answer.",
      sectionId: "4"
    },
    obj5: {
      question: "How can you check eigenvalues found by hand?",
      answer: "Use the trace and the determinant: the eigenvalues must add up to $\\text{tr}(A)$ and multiply to $\\det(A)$. For $A$ with rows $(4, 2)$ and $(1, 3)$, $2 + 5 = 7$ and $2 \\cdot 5 = 10 = 12 - 2$. The product test matters, because the diagonal entries $4$ and $3$ also add up to $7$ but multiply to $12$. Two more checks: an $n \\times n$ matrix needs a characteristic polynomial of degree $n$, and at a true eigenvalue $A - \\lambda I$ reduces to a matrix with a zero row.",
      sectionId: "pitfalls"
    },
    obj6: {
      question: "Is Google's PageRank an eigenvector?",
      answer: "Yes. PageRank, the score Google first used to rank web pages, is the eigenvector for eigenvalue $1$ of a matrix with one row and one column per page. With billions of pages, its characteristic polynomial could never be written down, let alone solved. The vector was found instead by multiplying by the matrix over and over, which pulls a starting vector of positive scores toward the eigenvector for eigenvalue $1$, the largest eigenvalue of that matrix.",
      sectionId: "8"
    }
  }

  // MistakeFix batch 21, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'subtracting-from-every-entry', name: `Subtracting λ from every entry`, errorAt: 0,
        what: `The matrix $A - \\lambda I$ is formed by subtracting $\\lambda$ from every entry of $A$, as if $\\lambda I$ were a matrix filled with $\\lambda$. The identity matrix has ones only on the diagonal, so $\\lambda I$ changes only the diagonal entries.`,
        wrong: [`$$\\det\\begin{pmatrix} 4 - \\lambda & 2 - \\lambda \\\\ 1 - \\lambda & 3 - \\lambda \\end{pmatrix}$$
$$= (\\lambda^2 - 7\\lambda + 12)$$
$$- (\\lambda^2 - 3\\lambda + 2)$$
$$= 10 - 4\\lambda$$`, `The $\\lambda^2$ terms cancel, and the only root is $\\lambda = 5/2$.`],
        right: [`Only the diagonal changes.`, `$$\\det\\begin{pmatrix} 4 - \\lambda & 2 \\\\ 1 & 3 - \\lambda \\end{pmatrix}$$
$$= (4 - \\lambda)(3 - \\lambda) - 2$$
$$= \\lambda^2 - 7\\lambda + 10$$
$$= (\\lambda - 2)(\\lambda - 5)$$`, `The eigenvalues are $\\lambda_1 = 2$ and $\\lambda_2 = 5$.`],
        why: `$\\lambda$ is a scalar, and subtracting a scalar from a matrix seems to call for touching every entry, the way multiplying a matrix by a scalar does. Writing $A - \\lambda$ without the $I$ makes the slip even easier.`,
        check: `Count the degree. The characteristic polynomial of an $n \\times n$ matrix has degree $n$, so a $2 \\times 2$ matrix must give a quadratic; $10 - 4\\lambda$ is linear. The trace check also fails: the eigenvalues must add up to $\\text{tr}(A) = 7$, and $5/2$ does not.` },
      { id: 'accepting-the-zero-solution', name: `Accepting the zero solution`, errorAt: 0,
        what: `An eigenvalue has been found, $A - \\lambda I$ is row reduced, and every column gets a pivot. The only solution of $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ is then $\\mathbf{v} = \\mathbf{0}$, and this is written down as the eigenvector, or the eigenspace is reported as $\\{\\mathbf{0}\\}$.`,
        wrong: [`The characteristic polynomial $\\lambda^2 - 7\\lambda + 10$ is factored with the wrong signs as $(\\lambda + 2)(\\lambda + 5)$, giving $\\lambda = -2$. Then
$$A + 2I = \\begin{pmatrix} 6 & 2 \\\\ 1 & 5 \\end{pmatrix} \\longrightarrow \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$$`, `So the only solution is $\\mathbf{v} = \\mathbf{0}$, which is reported as the eigenvector.`],
        right: [`A pivot in every column means $A + 2I$ is invertible ($\\det = 30 - 2 = 28 \\neq 0$), so $-2$ is not an eigenvalue at all. Going back, $\\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$. For $\\lambda = 2$:
$$A - 2I = \\begin{pmatrix} 2 & 2 \\\\ 1 & 1 \\end{pmatrix} \\longrightarrow \\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$$`, `The free variable $v_2 = t$ gives $v_1 = -t$, so $\\mathbf{v}_1 = (-1, 1)^T$, and indeed $A\\mathbf{v}_1 = (-2, 2)^T = 2\\mathbf{v}_1$.`],
        why: `Row reduction always ends in some answer, and $\\mathbf{v} = \\mathbf{0}$ really does satisfy the equation, so the computation looks finished. The zero vector is excluded from the definition precisely because it solves $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ for every $\\lambda$.`,
        check: `At a true eigenvalue, $\\det(A - \\lambda I) = 0$ and the reduced matrix has at least one zero row. If the reduction leaves no free variable, the error is upstream, in the eigenvalue.` },
      { id: 'reading-eigenvalues-off-the-diagonal', name: `Reading eigenvalues off the diagonal`, errorAt: 0,
        what: `The shortcut for diagonal and triangular matrices, where the eigenvalues are the diagonal entries, is applied to a matrix that has nonzero entries both above and below the diagonal.`,
        wrong: [`The diagonal of $A$ holds $4$ and $3$, so the eigenvalues are taken to be $4$ and $3$.`],
        right: [`The characteristic polynomial is $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)$, so the eigenvalues are $2$ and $5$. Neither diagonal entry is an eigenvalue:
$$\\det(A - 4I) = \\det\\begin{pmatrix} 0 & 2 \\\\ 1 & -1 \\end{pmatrix} = -2,$$
$$\\det(A - 3I) = \\det\\begin{pmatrix} 1 & 2 \\\\ 1 & 0 \\end{pmatrix} = -2$$`],
        why: `Diagonal and triangular matrices are the first examples met, and for them the rule is exact. The diagonal also has the right sum, $4 + 3 = 7 = 2 + 5$, so a quick trace check does not catch the error.`,
        check: `Use the product instead of the sum. The eigenvalues must multiply to $\\det(A) = 12 - 2 = 10$, and $2 \\cdot 5 = 10$, while $4 \\cdot 3 = 12$. Or substitute a candidate into $\\det(A - \\lambda I)$: a true eigenvalue gives $0$.` },
    ],
  };

  // SpecialCases 2026-11-09: "Where zero enters the definition" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$A\\mathbf{v} = \\lambda\\mathbf{v}, \\quad \\mathbf{v} \\neq \\mathbf{0}$' },
    cases: [
      { when: '$\\mathbf{v} = \\mathbf{0}$', tag: 'excluded', tone: 'stop', rule: '$A\\mathbf{0} = \\lambda\\mathbf{0}$ for every $\\lambda$',
        why: 'The zero vector satisfies the equation trivially, so it carries no information.',
        more: 'It is excluded by convention: the requirement $\\mathbf{v} \\neq \\mathbf{0}$ is essential.' },
      { when: '$\\lambda = 0$', tag: 'allowed', rule: '$A\\mathbf{v} = \\mathbf{0}$',
        why: '$\\mathbf{v}$ is in the null space of $A$.',
        more: 'The transformation annihilates that direction entirely.' },
    ],
  };

   return {
  props: {
    pageFacts,
    pageRules,
    specialCasesData,
    pitfallData,
    faqQuestions,
    eigenGrowthCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    obj6Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Eigenvalues & Eigenvectors: Definition & Examples | Learn Math Class",
      description: "Learn eigenvalues and eigenvectors: definition, characteristic equation, eigenspaces, geometric meaning, worked examples, trace/determinant relationships, and applications.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/eigen",
      name: "Eigenvalues and Eigenvectors"
    },
  }
}
   }


   const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

export default function EigenvaluesPage({ pageFacts, pageRules, specialCasesData, pitfallData,faqQuestions, eigenGrowthCases,
     seoData,
     sectionsContent,
     introContent,
     obj5Table,
     obj6Table,
     summaryTable,
     schemas, demoUnits, conceptIntroFigures
   }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A matrix moves vectors: multiply x by A, and the arrow usually swings to a new direction.`,
        content: [
          `When a [matrix](!/linear-algebra/matrix) $A$ multiplies a vector $\\mathbf{x}$, the result $A\\mathbf{x}$ is usually a vector pointing in a completely different direction. But for certain special vectors, the output $A\\mathbf{x}$ points in the same direction as $\\mathbf{x}$ — it is simply a scaled copy.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Take A with rows (2, 1), (1, 2) and try four vectors: two are turned, two stay on their own line.`,
        content: [
          ciTable('tryTable'),
          `$(1, 1)$ comes back three times as long, and $(1, -1)$ comes back unchanged. The other two are knocked off their lines.`,
        ],
      },
      {
        id: 'pattern',
        lead: `The vectors that stay on their line are the transformation's own directions, and each comes with a stretch factor.`,
        content: [
          `These are the vectors that the [linear transformation](!/linear-algebra/transformations) $\\mathbf{x} \\mapsto A\\mathbf{x}$ stretches, compresses, or reverses without deflecting. They are the "natural axes" of the transformation, and the scaling factors measure exactly how the transformation acts along each such axis. Finding these directions and factors is the eigenvalue problem.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [eigenvector](!/linear-algebra/definitions#eigenvector) of a square matrix $A$ is a nonzero vector $\\mathbf{v}$ that $A$ only scales; the scale factor $\\lambda$ is its [eigenvalue](!/linear-algebra/definitions#eigenvalue).`,
        formula: [
          `In symbols, $A\\mathbf{v} = \\lambda\\mathbf{v}$ with $\\mathbf{v} \\neq \\mathbf{0}$. The full statement, and why the zero vector is left out, is given in the next section, [definition](!/linear-algebra/eigen#2).`,
        ],
        footer: `So $(1, 1)$ is an eigenvector of $A$ with eigenvalue $3$, and $(1, -1)$ is one with eigenvalue $1$.`,
      },
      {
        id: 'kind',
        lead: `Eigenvectors belong to the transformation itself, not to the numbers used to write it down.`,
        content: [
          `These directions belong to the transformation, not to the way it happens to be written down. In another basis the same transformation gets a different array of numbers, yet it stretches the same lines by the same factors. The eigenvalues are therefore the same numbers whichever basis is used to write the matrix.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Not every matrix has a direction it leaves in place: a rotation turns every arrow.`,
        content: `A quarter-turn of the plane keeps no line fixed, so it has no real eigenvectors; its eigenvalues are complex, as [complex eigenvalues](!/linear-algebra/eigen/complex) explains. In the other direction, every multiple of $(1, 1)$ is an eigenvector of $A$ too — a whole line of them sharing one eigenvalue, which is the idea behind [eigenspaces](!/linear-algebra/eigen#4).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the definition, the homogeneous system, eigenspaces, the geometric meaning, examples, eigenvalues and matrix properties, and why eigenvalues matter.`,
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
            key={'special-cases-eigenvalue-definition-edge-cases'}
            id="eigenvalue-definition-edge-cases"
            title="Where zero enters the definition"
            source="/linear-algebra/eigen"
            related={false}
            before={"Two zero values that the eigenvalue equation treats specially, one for $\\mathbf{v}$ and one for $\\lambda$. Click a row for the reason behind it."}
            after={"The zero vector is ruled out as an eigenvector, while the zero eigenvalue is allowed and marks a direction that $A$ sends to $\\mathbf{0}$."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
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
                  <div key={'unit-homogeneous'} dangerouslySetInnerHTML={{ __html: demoUnits.homogeneous }} />,
          `Every computational route on this page begins from that singularity requirement rather than from the original equation.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find a basis for an eigenspace](!/linear-algebra/eigen/methods/eigenspace-basis) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-eigen-geometric-meaning-matrix'}
            id="eigen-geometric-meaning-matrix"
            title="Geometric Meaning"
            source="/linear-algebra/eigen"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-geometry'} dangerouslySetInnerHTML={{ __html: demoUnits.geometry }} />,
          `A matrix with no real eigenvectors is one that rotates every direction, which is exactly the complex case dealt with later in the section.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-eigen-examples-matrix'}
            id="eigen-examples-matrix"
            title="Examples"
            source="/linear-algebra/eigen"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="eigenvalue-long-term-behavior-cases"
            title="Discrete systems: what |λ| decides"
            source="/linear-algebra/eigen"
          >
            <CaseSplit data={eigenGrowthCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
          `@academic[punchline:Powers, long-run behavior, principal directions and vibration modes are all read from the eigenvalues and eigenvectors.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'procedure-eigen-workflow'}
            id="eigenvalue-workflow-steps"
            title="The Eigenvalue Workflow"
            source="/linear-algebra/eigen"
            related={false}
          >
            <ProcedureV2 data={eigenWorkflowStages} variant="stages" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find eigenvalues](!/linear-algebra/eigen/methods/eigenvalues) →@`,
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
            id="eigenvalue-pitfalls"
            title="Common pitfalls with eigenvalues"
            source="/linear-algebra/eigen"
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
        title:`Eigenvalues and Eigenvectors FAQ`,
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

  // Facts section goes right before the FAQ, in the side menu too.
  const pageSections = withFactsSection(withRulesSection(genericSections, pageRules), pageFacts)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Eigenvalues and Eigenvectors</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={pageSections}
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
   <Sections sections={pageSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}