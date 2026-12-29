// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//  const keyWords = [
//   'matrix',
//   'matrix definition',
//   'matrix dimensions',
//   'matrix notation',
//   'matrix multiplication',
//   'matrix inverse',
//   'matrix transpose',
//   'matrix rank',
//   'matrix trace',
//   'linear transformation matrix',
//   'square matrix',
//   'identity matrix',
//   'matrix arithmetic',
//   'systems of equations matrix',
//   'matrix types linear algebra'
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

// const sectionsContent = {
//   obj1: {
//     title: `What a Matrix Is`,
//     content: `A matrix is a rectangular array of numbers arranged in rows and columns. The standard notation uses a capital letter for the matrix and a lowercase letter with two subscripts for its entries: the matrix $A$ has entry $a_{ij}$ in row $i$ and column $j$. The shorthand $A = (a_{ij})$ means "the matrix whose $(i,j)$ entry is $a_{ij}$."

// In full generality, an $m \\times n$ matrix looks like

// $$A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix}$$

// The entries can be real numbers, complex numbers, or elements of any algebraic field. Throughout this site, entries are real unless explicitly stated otherwise.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `Dimensions, Rows, and Columns`,
//     content: `The size of a matrix is described by two numbers: $m$ rows and $n$ columns, written $m \\times n$. The notation $A \\in \\mathbb{R}^{m \\times n}$ states that $A$ is an $m \\times n$ matrix with real entries. The total number of entries is $m \\cdot n$. Order matters: a $3 \\times 5$ matrix and a $5 \\times 3$ matrix have different shapes and are never equal, regardless of their entries.

// Row $i$ of $A$ is the horizontal slice $(a_{i1}, a_{i2}, \\dots, a_{in})$, a $1 \\times n$ vector. Column $j$ is the vertical slice $(a_{1j}, a_{2j}, \\dots, a_{mj})^T$, an $m \\times 1$ vector. The main diagonal consists of the entries where the row index equals the column index: $a_{11}, a_{22}, \\dots, a_{kk}$ with $k = \\min(m, n)$. The diagonal is defined for any matrix, not just square ones, though it is most prominent in the square case.

// A matrix with $m = n$ is called square, and square matrices occupy a special position. Only square matrices can have a [determinant](!/linear-algebra/determinants), an [inverse](!/linear-algebra/matrix/inverse), [eigenvalues](!/linear-algebra/eigen), or a [trace](!/linear-algebra/matrix/trace). A column [vector](!/linear-algebra/vectors) in $\\mathbb{R}^n$ is simply an $n \\times 1$ matrix, a row vector is a $1 \\times n$ matrix, and a scalar is a $1 \\times 1$ matrix. Matrices unify all of these objects under a single framework.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Matrix Equality and the Zero Matrix`,
//     content: `Two matrices $A$ and $B$ are equal if and only if they have the same dimensions and every pair of corresponding entries matches: $a_{ij} = b_{ij}$ for all $i$ and $j$. A single mismatched entry makes the matrices unequal. If the dimensions differ, the matrices are never equal — a $2 \\times 3$ matrix cannot equal a $3 \\times 2$ matrix no matter what numbers they contain.

// The zero matrix is the $m \\times n$ matrix whose every entry is zero, written $O$ or $0_{m \\times n}$. It serves as the additive identity: $A + O = A$ for any matrix $A$ of the same size. Strictly speaking, there is a different zero matrix for each pair $(m, n)$, but the same symbol is used for all of them, with the dimensions understood from context.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Matrices as Collections of Vectors`,
//     content: `An $m \\times n$ matrix can be viewed as a collection of $n$ column vectors in $\\mathbb{R}^m$, arranged side by side:

// $$A = \\begin{pmatrix} | & | & & | \\\\ \\mathbf{a}_1 & \\mathbf{a}_2 & \\cdots & \\mathbf{a}_n \\\\ | & | & & | \\end{pmatrix}$$

// Equivalently, it is a stack of $m$ row vectors in $\\mathbb{R}^n$. Both perspectives are useful, and choosing the right one often simplifies a problem considerably. The column view connects the matrix to concepts like [span](!/linear-algebra/vector-spaces/span), [linear independence](!/linear-algebra/vector-spaces/linear-independence), and column space. The row view connects it to systems of equations and row space.

// The column perspective also gives a powerful interpretation of the matrix-vector product. If $\\mathbf{x} = (x_1, x_2, \\dots, x_n)^T$, then

// $$A\\mathbf{x} = x_1 \\mathbf{a}_1 + x_2 \\mathbf{a}_2 + \\cdots + x_n \\mathbf{a}_n$$

// The product $A\\mathbf{x}$ is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the columns of $A$, weighted by the entries of $\\mathbf{x}$. This single observation underlies the theory of linear systems, transformations, and virtually everything else involving matrices.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Matrix Arithmetic at a Glance`,
//     content: `Matrices support several [operations](!/linear-algebra/matrix/operations), each with its own rules and dimension requirements.

// Addition is entry-by-entry: $(A + B)_{ij} = a_{ij} + b_{ij}$. Both matrices must have the same dimensions. Scalar multiplication scales every entry: $(cA)_{ij} = c \\cdot a_{ij}$. These two operations together give the set of all $m \\times n$ matrices the structure of a vector space of dimension $mn$.

// Matrix multiplication is more involved. For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ has size $m \\times p$, with each entry computed as the dot product of a row of $A$ with a column of $B$: $(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$. The number of columns of $A$ must equal the number of rows of $B$; otherwise the product is undefined.

// The transpose $A^T$ swaps rows and columns: $(A^T)_{ij} = a_{ji}$. An $m \\times n$ matrix becomes $n \\times m$.

// One property that distinguishes matrix arithmetic from ordinary arithmetic is that multiplication is not commutative. In general, $AB \\neq BA$, even when both products are defined. This asymmetry has far-reaching consequences throughout linear algebra.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Special Matrix Shapes`,
//     content: `Certain structural patterns appear so frequently that they have their own names and dedicated theory. A diagonal matrix has nonzero entries only on the main diagonal, making its arithmetic trivially simple — products, powers, and inverses all reduce to operations on the diagonal entries alone. The identity matrix $I$ is the diagonal matrix with every diagonal entry equal to $1$, serving as the multiplicative identity: $AI = IA = A$.

// A symmetric matrix satisfies $A = A^T$, meaning it is unchanged by transposition. Symmetric matrices have the remarkable property that all their eigenvalues are real and their eigenvectors can be chosen to be mutually orthogonal. A triangular matrix has all entries either above or below the diagonal equal to zero, making its determinant and eigenvalues readable directly from the diagonal.

// An orthogonal matrix satisfies $Q^T Q = I$, meaning its columns form an orthonormal set and its transpose is its inverse. Orthogonal matrices preserve lengths and angles, making them the algebraic counterpart of rotations and reflections.

// These and several other [types](!/linear-algebra/matrix/types) — including skew-symmetric, nilpotent, idempotent, and permutation matrices — each carry structural guarantees that simplify computation and deepen understanding.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `The Inverse of a Matrix`,
//     content: `A square matrix $A$ is called invertible if there exists a matrix $A^{-1}$ satisfying $AA^{-1} = A^{-1}A = I$. When it exists, the [inverse](!/linear-algebra/matrix/inverse) is unique and effectively "undoes" the action of $A$: if $A$ maps $\\mathbf{x}$ to $\\mathbf{b}$, then $A^{-1}$ maps $\\mathbf{b}$ back to $\\mathbf{x}$.

// Not every square matrix has an inverse. The dividing line is the [determinant](!/linear-algebra/determinants): $A$ is invertible if and only if $\\det(A) \\neq 0$. For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the inverse has the explicit formula

// $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$

// which breaks down precisely when $ad - bc = 0$. For larger matrices, the inverse can be computed by row reduction or through the adjugate formula, though in practice solving $Ax = \\mathbf{b}$ directly is almost always more efficient than computing $A^{-1}$.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Rank and Trace`,
//     content: `Two scalar quantities extracted from a matrix appear throughout linear algebra.

// The [rank](!/linear-algebra/matrix/rank) of an $m \\times n$ matrix is the number of linearly independent rows, which always equals the number of linearly independent columns. It measures the "effective dimensionality" of the matrix — how many of its rows or columns carry genuinely new information. The rank satisfies $0 \\leq \\text{rank}(A) \\leq \\min(m, n)$. When $\\text{rank}(A) = \\min(m, n)$, the matrix is said to have full rank, meaning no row or column is redundant.

// The [trace](!/linear-algebra/matrix/trace) is defined only for square matrices: $\\text{tr}(A) = a_{11} + a_{22} + \\cdots + a_{nn}$, the sum of the diagonal entries. Despite its simplicity, the trace encodes deep information. It equals the sum of the eigenvalues, it is invariant under changes of basis, and it satisfies the cyclic property $\\text{tr}(AB) = \\text{tr}(BA)$, which makes it a fundamental tool in both theoretical and applied contexts.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Matrices and Systems of Equations`,
//     content: `A system of $m$ linear equations in $n$ unknowns can be written compactly as

// $$Ax = \\mathbf{b}$$

// where $A$ is the $m \\times n$ coefficient matrix, $\\mathbf{x}$ is the $n \\times 1$ vector of unknowns, and $\\mathbf{b}$ is the $m \\times 1$ vector of right-hand sides. The augmented matrix $[A \\mid \\mathbf{b}]$ appends $\\mathbf{b}$ as an extra column, creating the compact representation used in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination).

// Whether the system has no solution, exactly one solution, or infinitely many solutions depends entirely on the rank of $A$ relative to the rank of the augmented matrix $[A \\mid \\mathbf{b}]$. When $A$ is square and invertible, the unique solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$. When $A$ is rectangular or singular, the analysis requires the [rank](!/linear-algebra/matrix/rank) and the structure of the null space.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Matrices as Linear Transformations`,
//     content: `Every $m \\times n$ matrix $A$ defines a function from $\\mathbb{R}^n$ to $\\mathbb{R}^m$ by the rule $\\mathbf{x} \\mapsto A\\mathbf{x}$. This function is a [linear transformation](!/linear-algebra/transformations): it preserves addition ($A(\\mathbf{x} + \\mathbf{y}) = A\\mathbf{x} + A\\mathbf{y}$) and scalar multiplication ($A(c\\mathbf{x}) = cA\\mathbf{x}$).

// The columns of $A$ reveal exactly what the transformation does to the standard basis. The first column $\\mathbf{a}_1$ is the image of $\\mathbf{e}_1$, the second column $\\mathbf{a}_2$ is the image of $\\mathbf{e}_2$, and so on. Once the images of the basis vectors are known, the image of any vector follows by linearity.

// When $A$ is square and invertible, the transformation is bijective — every output has exactly one input, and the inverse transformation is given by $A^{-1}$. When $A$ is singular, the transformation collapses at least one dimension, mapping $\\mathbb{R}^n$ onto a proper subspace of $\\mathbb{R}^m$. The rank of $A$ is the dimension of this image, and the null space captures everything that gets sent to zero.

// This perspective transforms matrices from static tables of numbers into active geometric objects that rotate, stretch, compress, reflect, and project.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// const introContent = {
//     id: "intro",
//   title: `Rectangular Arrays of Numbers`,
//   content: `A matrix is one of the most versatile objects in mathematics. It encodes systems of equations, represents linear transformations, stores data in structured form, and serves as the computational backbone of nearly every topic in linear algebra. Understanding what matrices are, how to read them, and how their parts relate to one another is the starting point for everything that follows.`,
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is a matrix in linear algebra?",
//     answer: "A matrix is a rectangular array of numbers arranged in rows and columns. It is denoted by a capital letter such as A, with individual entries identified by two subscripts indicating the row and column position. Matrices can contain real numbers, complex numbers, or elements of any algebraic field.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What do the dimensions of a matrix mean?",
//     answer: "The dimensions of a matrix describe its size as m × n, where m is the number of rows and n is the number of columns. A 3 × 5 matrix has 3 rows and 5 columns and contains 15 entries total. Order matters — a 3 × 5 matrix and a 5 × 3 matrix have different shapes and are never equal.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "How does matrix multiplication work?",
//     answer: "To multiply matrices A (m × n) and B (n × p), the number of columns of A must equal the number of rows of B. Each entry of the product AB is computed as the dot product of a row of A with a column of B. The resulting matrix has dimensions m × p. Unlike ordinary multiplication, matrix multiplication is not commutative — AB does not generally equal BA.",
//     sectionId: "5"
//   },
//   obj4: {
//     question: "When is a matrix invertible?",
//     answer: "A square matrix A is invertible when there exists a matrix A⁻¹ such that AA⁻¹ = A⁻¹A = I. This happens if and only if the determinant of A is nonzero. For a 2 × 2 matrix, the inverse has an explicit formula involving the entries and the determinant ad − bc.",
//     sectionId: "7"
//   },
//   obj5: {
//     question: "How do matrices represent linear transformations?",
//     answer: "Every m × n matrix defines a linear transformation from Rⁿ to Rᵐ by the rule x ↦ Ax. The columns of the matrix are the images of the standard basis vectors, and the image of any other vector follows by linearity. The rank of the matrix equals the dimension of the image of the transformation.",
//     sectionId: "10"
//   }
// }


// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": seoData.name,
// //     "description": seoData.description,
// //     "url": "https://www.learnmathclass.com" + seoData.url,
// //     "inLanguage": "en-US",
// //     "learningResourceType": "Explanation",
// //     "educationalLevel": "High School, College",
// //     "educationalUse": "Learning",
// //     "audience": {
// //       "@type": "EducationalAudience",
// //       "educationalRole": "student"
// //     },
// //     "about": {
// //       "@type": "Thing",
// //       "name": "Matrices in Linear Algebra"
// //     },
// //     "teaches": [
// //       "Matrix notation and entry indexing",
// //       "Matrix dimensions, rows, columns, and the main diagonal",
// //       "Matrix arithmetic including addition, scalar multiplication, and matrix multiplication",
// //       "Inverse matrices and the determinant condition for invertibility",
// //       "Rank, trace, and their algebraic significance",
// //       "Matrices as linear transformations between vector spaces"
// //     ],
// //     "keywords": keyWords.join(", "),
// //     "author": {
// //       "@type": "Organization",
// //       "name": "Learn Math Class"
// //     },
// //     "publisher": {
// //       "@type": "Organization",
// //       "name": "Learn Math Class"
// //     },
// //     "datePublished": "2024-01-15",
// //     "dateModified": new Date().toISOString()
// //   },

// //   breadcrumb: {
// //     "@context": "https://schema.org",
// //     "@type": "BreadcrumbList",
// //     "itemListElement": [
// //       {
// //         "@type": "ListItem",
// //         "position": 1,
// //         "name": "Home",
// //         "item": "https://www.learnmathclass.com"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 2,
// //         "name": "Linear Algebra",
// //         "item": "https://www.learnmathclass.com/linear-algebra"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 3,
// //         "name": "Matrices",
// //         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
// //       }
// //     ]
// //   },

// //   faq: {
// //     "@context": "https://schema.org",
// //     "@type": "FAQPage",
// //     "mainEntity": Object.keys(faqQuestions).map(key => ({
// //       "@type": "Question",
// //       "name": faqQuestions[key].question,
// //       "acceptedAnswer": {
// //         "@type": "Answer",
// //         "text": faqQuestions[key].answer
// //       }
// //     }))
// //   }
// // }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Matrices in Linear Algebra",
//     "description": "Learn what matrices are in linear algebra — notation, dimensions, arithmetic, inverse, rank, trace, and how matrices represent linear transformations and systems of equations.",
//     "url": "https://www.learnmathclass.com/linear-algebra/matrix",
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
//       "name": "Matrices in Linear Algebra"
//     },
//     "teaches": [
//       "Matrix notation and entry indexing",
//       "Matrix dimensions, rows, columns, and the main diagonal",
//       "Matrix arithmetic including addition, scalar multiplication, and matrix multiplication",
//       "Inverse matrices and the determinant condition for invertibility",
//       "Rank, trace, and their algebraic significance",
//       "Matrices as linear transformations between vector spaces"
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
//         "name": "Matrices",
//         "item": "https://www.learnmathclass.com/linear-algebra/matrix"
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



//   return {
//   props: {
//     sectionsContent,
//     introContent,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Matrices: Definition, Types & Operations | Learn Math Class",
//       description: "Learn what matrices are in linear algebra — notation, dimensions, arithmetic, inverse, rank, trace, and how matrices represent linear transformations and systems of equations.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/matrix",
//       name: "Matrices in Linear Algebra"
//     },
//   }
// }
//    }



//    export default function MatricesPage({seoData, sectionsContent, introContent, schemas}) {
    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Matrices</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="children"  // or "children"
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



// tables-optimized: v4 | 2026-05-20 | 4 tables (obj5 aggregation, obj6 aggregation, obj8 comparison, obj11 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import MatrixOperation from '@/app/components/infographics/linear-algebra/MatrixOperation'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'
import MediaWidget from '@/app/components/page-components/learning-widgets/media-widget/MediaWidget'
import { withRulesSection } from '@/app/components/page-components/rules/RulesList'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import linearTransformationDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/linear-transformations/linearTransformationDiagrams'
import renderMatrixGrid from '@/app/utils/illustrations/linear-algebra/matrix/matrixGrid'
import vectorPictureDiagrams from '@/app/components/linear-algebra/multiplication/vectorPictureDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Four Views of a Matrix"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"View","features":[{"id":"c1","name":"What A is","type":"text"},{"id":"c2","name":"Question it best answers","type":"text"},{"id":"c3","name":"Concepts that flow from it","type":"text"}],"items":[{"id":"r1","name":"Rectangular array","values":{"c1":"a table of entries aᵢⱼ with m rows and n columns","c2":"how do entries relate by position?","c3":"dimensions, equality, zero matrix, transpose"}},{"id":"r2","name":"Collection of vectors","values":{"c1":"n column vectors in ℝᵐ (or m row vectors in ℝⁿ)","c2":"how do the columns combine?","c3":"[span](!/linear-algebra/vector-spaces/span), [linear independence](!/linear-algebra/vector-spaces/linear-independence), column/row space"}},{"id":"r3","name":"Encoded linear system","values":{"c1":"the coefficient block of Ax = b","c2":"when does the system have solutions, and how many?","c3":"augmented matrix, [rank](!/linear-algebra/matrix/rank), [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination)"}},{"id":"r4","name":"[Linear transformation](!/linear-algebra/transformations)","values":{"c1":"a map x ↦ Ax from ℝⁿ to ℝᵐ","c2":"what does A do geometrically?","c3":"image, null space, rotation, projection, inverse"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Rank and Trace"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Attribute","features":[{"id":"c1","name":"Rank","type":"text"},{"id":"c2","name":"Trace","type":"text"}],"items":[{"id":"r1","name":"Defined for","values":{"c1":"any m × n matrix","c2":"square matrices only"}},{"id":"r2","name":"Definition","values":{"c1":"number of linearly independent rows (= columns)","c2":"sum of diagonal entries: a₁₁ + a₂₂ + ⋯ + aₙₙ"}},{"id":"r3","name":"Range / values","values":{"c1":"integer, 0 ≤ rank(A) ≤ min(m, n)","c2":"any real (or complex) scalar"}},{"id":"r4","name":"Eigenvalue link","values":{"c1":"square A: at least the number of nonzero eigenvalues (with multiplicity); equal if A is diagonalizable","c2":"equals the sum of all eigenvalues"}},{"id":"r5","name":"Key identity","values":{"c1":"rank(A) = rank(Aᵀ)","c2":"tr(AB) = tr(BA); invariant under change of basis"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Special Matrix Shapes"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Defining condition","type":"text"},{"id":"c2","name":"Signature property","type":"text"}],"items":[{"id":"r1","name":"Diagonal","values":{"c1":"nonzero entries only on the main diagonal","c2":"products, powers, and inverses act on the diagonal alone"}},{"id":"r2","name":"Identity (I)","values":{"c1":"diagonal with every diagonal entry equal to 1","c2":"AI = IA = A (multiplicative identity)"}},{"id":"r3","name":"Symmetric","values":{"c1":"A = Aᵀ","c2":"all eigenvalues real; eigenvectors can be chosen orthogonal"}},{"id":"r4","name":"Triangular","values":{"c1":"all entries above or below the diagonal are zero","c2":"determinant and eigenvalues read directly from the diagonal"}},{"id":"r5","name":"Orthogonal","values":{"c1":"QᵀQ = I (columns orthonormal)","c2":"preserves lengths and angles; Q⁻¹ = Qᵀ"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Matrix Arithmetic at a Glance"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Definition","type":"text"},{"id":"c2","name":"Dimension requirement","type":"text"},{"id":"c3","name":"Result size","type":"text"}],"items":[{"id":"r1","name":"Addition","values":{"c1":"(A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ","c2":"A and B both m × n","c3":"m × n"}},{"id":"r2","name":"Scalar multiplication","values":{"c1":"(cA)ᵢⱼ = c · aᵢⱼ","c2":"none","c3":"same as A"}},{"id":"r3","name":"Matrix multiplication","values":{"c1":"(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ (not commutative)","c2":"cols(A) = rows(B); A is m × n, B is n × p","c3":"m × p"}},{"id":"r4","name":"Transpose","values":{"c1":"(Aᵀ)ᵢⱼ = aⱼᵢ","c2":"none","c3":"n × m"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Matrix methods", items: [
      { skill: "Find the inverse of a 2×2 matrix", href: "/linear-algebra/matrix/methods/inverse-2x2", desc: "Swap the diagonal, negate the other two entries, divide by the determinant $ad - bc$.", level: "composite" },
      { skill: "Find an inverse by Gauss-Jordan elimination", href: "/linear-algebra/matrix/methods/inverse-gauss-jordan", desc: "Row reduce $[A \\mid I]$ until the left half is $I$; the right half is then $A^{-1}$.", level: "composite" },
      { skill: "Find an inverse with the adjugate", href: "/linear-algebra/matrix/methods/inverse-adjugate", desc: "Compute every cofactor, transpose them into $\\operatorname{adj}(A)$, divide by $\\det(A)$.", level: "composite" },
      { skill: "Multiply matrices", href: "/linear-algebra/matrix/methods/matrix-multiplication", desc: "Check the inner sizes, then fill each entry with a row of the first times a column of the second.", level: "composite" },
      { skill: "Compute powers of a matrix", href: "/linear-algebra/matrix/methods/matrix-powers", desc: "Multiply the matrix by itself, square repeatedly for high powers, or use a diagonal or repeating pattern.", level: "composite" },
      { skill: "Find the rank of a matrix", href: "/linear-algebra/matrix/methods/rank", desc: "Row reduce to echelon form and count the pivots.", level: "composite" },
      { skill: "Find the trace of a matrix", href: "/linear-algebra/matrix/methods/trace", desc: "Add the diagonal entries; use linearity and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ to skip products.", level: "composite" },
      { skill: "Identify the type of a matrix", href: "/linear-algebra/matrix/methods/identify-matrix-type", desc: "Check the shape, the zero pattern, the transpose and a few products to name the type.", level: "composite" },
    ] },
    { title: "Linear system methods", items: [
      { skill: "Solve a system with the inverse matrix", href: "/linear-algebra/linear-systems/methods/inverse-matrix-method", desc: "Write the system as Ax = b, find the inverse of A, and multiply: x is the inverse times b.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/matrix/methods", label: "All matrix methods" },
};

export async function getStaticProps(){
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/linear-algebra/matrix')
  const { getVideos } = await import('@/app/utils/getVideos.mjs')
  const pageVideos = getVideos('linear-algebra', ['what-is-a-matrix-short', 'matrix-shapes-short'])
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageRules, pageTheorems } = await getPageRuleData('/linear-algebra/matrix')


 // Surfaced on the /linear-algebra hub via buildSectionData extraction.
 const hubMeta = {
   hubDescription: 'Explore matrices in linear algebra through our detailed guide. Starting with matrix definitions and notations, the page explains matrix structure, elements, and indexing. You will learn to distinguish between different matrix types — from basic row and column matrices to more complex square matrices. The guide also covers essential matrix properties and dives into special cases of square matrices like diagonal and triangular forms. Each topic features clear mathematical notation and visual examples to reinforce your understanding of these fundamental concepts.',
   svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="18.0" y="10.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="10.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="40.0" y="10.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="51.0" y="10.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="21.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="21.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="40.0" y="21.0" width="11.0" height="11.0" fill="#FAC775" stroke="#185FA5" stroke-width="0.8"/><rect x="51.0" y="21.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="18.0" y="32.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="29.0" y="32.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="40.0" y="32.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><rect x="51.0" y="32.0" width="11.0" height="11.0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.8"/><text x="45.5" y="28.5" font-family="Georgia,serif" font-size="5.5" fill="#042C53" text-anchor="middle" font-style="italic">a&#8322;&#8323;</text><text x="40" y="58" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">3 &#215; 4 matrix</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">rows and columns</text></svg>`,
 }

 const keyWords = [
  'matrix',
  'matrix definition',
  'matrix dimensions',
  'matrix notation',
  'matrix multiplication',
  'matrix inverse',
  'matrix transpose',
  'matrix rank',
  'matrix trace',
  'linear transformation matrix',
  'square matrix',
  'identity matrix',
  'matrix arithmetic',
  'systems of equations matrix',
  'matrix types linear algebra'
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj5 — aggregation: matrix arithmetic operations at a glance
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Definition</th>
      <th style="${tableHeaders.aggregation}">Dimension requirement</th>
      <th style="${tableHeaders.aggregation}">Result size</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A and B both m × n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × n</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(cA)ᵢⱼ = c · aᵢⱼ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as A</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Matrix multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ &nbsp;(not commutative)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cols(A) = rows(B); A is m × n, B is n × p</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">m × p</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Transpose</td>
      <td style="padding: 12px 15px; color: #34495e;">(Aᵀ)ᵢⱼ = aⱼᵢ</td>
      <td style="padding: 12px 15px; color: #34495e;">none</td>
      <td style="padding: 12px 15px; color: #34495e;">n × m</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: named matrix types
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Defining condition</th>
      <th style="${tableHeaders.aggregation}">Signature property</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonzero entries only on the main diagonal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">products, powers, and inverses act on the diagonal alone</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Identity (I)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagonal with every diagonal entry equal to 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">AI = IA = A &nbsp;(multiplicative identity)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A = Aᵀ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all eigenvalues real; eigenvectors can be chosen orthogonal</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Triangular</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all entries above or below the diagonal are zero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">determinant and eigenvalues read directly from the diagonal</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Orthogonal</td>
      <td style="padding: 12px 15px; color: #34495e;">QᵀQ = I &nbsp;(columns orthonormal)</td>
      <td style="padding: 12px 15px; color: #34495e;">preserves lengths and angles; Q⁻¹ = Qᵀ</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — comparison: rank vs trace
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Attribute</th>
      <th style="${tableHeaders.comparison}">Rank</th>
      <th style="${tableHeaders.comparison}">Trace</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Defined for</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any m × n matrix</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square matrices only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">number of linearly independent rows (= columns)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sum of diagonal entries: a₁₁ + a₂₂ + ⋯ + aₙₙ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range / values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integer, 0 ≤ rank(A) ≤ min(m, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any real (or complex) scalar</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Eigenvalue link</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square A: at least the number of nonzero eigenvalues (with multiplicity); equal if A is diagonalizable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equals the sum of all eigenvalues</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Key identity</td>
      <td style="padding: 12px 15px; color: #34495e;">rank(A) = rank(Aᵀ)</td>
      <td style="padding: 12px 15px; color: #34495e;">tr(AB) = tr(BA); invariant under change of basis</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary: four views of a matrix capstone
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">View</th>
      <th style="${tableHeaders.summary}">What A is</th>
      <th style="${tableHeaders.summary}">Question it best answers</th>
      <th style="${tableHeaders.summary}">Concepts that flow from it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rectangular array</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a table of entries aᵢⱼ with m rows and n columns</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how do entries relate by position?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dimensions, equality, zero matrix, transpose</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Collection of vectors</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n column vectors in ℝᵐ (or m row vectors in ℝⁿ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">how do the columns combine?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/linear-algebra/vector-spaces/span" style="${linkStyle}">span</a>, <a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">linear independence</a>, column/row space</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Encoded linear system</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the coefficient block of Ax = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when does the system have solutions, and how many?</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">augmented matrix, <a href="/linear-algebra/matrix/rank" style="${linkStyle}">rank</a>, <a href="/linear-algebra/linear-systems/gaussian-elimination" style="${linkStyle}">Gaussian elimination</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/transformations" style="${linkStyle}">Linear transformation</a></td>
      <td style="padding: 12px 15px; color: #34495e;">a map x ↦ Ax from ℝⁿ to ℝᵐ</td>
      <td style="padding: 12px 15px; color: #34495e;">what does A do geometrically?</td>
      <td style="padding: 12px 15px; color: #34495e;">image, null space, rotation, projection, inverse</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS ----------

// Concept introduction (section 1, "What a Matrix Is") — template I, naming.
// Running instance: the coefficient table of 2x + 3y = 5, x − y = 1, beside
// two other rectangular tables of numbers. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box, fact aside and four
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPlacesTable = ciTableOpen(['situation', 'rows mean', 'columns mean', 'the numbers']) +
  ciRow(['sales in 2 shops of 3 products', 'shops', 'products', '(12, 7, 30), (9, 15, 22)']) +
  ciRow(['the system 2x + 3y = 5, x − y = 1', 'equations', 'unknowns x, y', '(2, 3), (1, −1)'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['a tiny 2 × 3 grey image', 'pixel rows', 'pixel columns', '(0, 128, 255), (64, 192, 32)'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `What a Matrix Is`,
    content: `A matrix is a rectangular array of numbers arranged in rows and columns. The standard notation uses a capital letter for the matrix and a lowercase letter with two subscripts for its entries: the matrix $A$ has entry $a_{ij}$ in row $i$ and column $j$. The shorthand $A = (a_{ij})$ means "the matrix whose $(i,j)$ entry is $a_{ij}$."

In full generality, an $m \\times n$ matrix looks like

@academic[formula_callout:What a Matrix Is
$$A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix}$$]@


The entries can be real numbers, complex numbers, or elements of any algebraic field. Throughout this site, entries are real unless explicitly stated otherwise.

The idea of the array is much older than its name. Rectangular tables of coefficients were used to solve systems of equations long before anyone treated the table itself as a mathematical object, and for a long time such an array mattered mainly as a source of determinants, numbers computed from a square block of its entries.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `Dimensions, Rows, and Columns`,
    content: `The size of a matrix is described by two numbers: $m$ rows and $n$ columns, written $m \\times n$. The notation $A \\in \\mathbb{R}^{m \\times n}$ states that $A$ is an $m \\times n$ matrix with real entries. The total number of entries is $m \\cdot n$. Order matters: a $3 \\times 5$ matrix and a $5 \\times 3$ matrix have different shapes and are never equal, regardless of their entries.

@academic[pitfall,aside:true,width:35%:Swapping the row and column index
Reading $a_{12}$ as column $1$, row $2$ in $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}$ gives $a_{12} = 4$. The row index comes first, so $a_{12} = 2$, and $4$ is $a_{21}$.
[Read more](!#pitfall-swapping-the-row-and-column-index)]@

Row $i$ of $A$ is the horizontal slice $(a_{i1}, a_{i2}, \\dots, a_{in})$, a $1 \\times n$ vector. Column $j$ is the vertical slice $(a_{1j}, a_{2j}, \\dots, a_{mj})^T$, an $m \\times 1$ vector. The main diagonal consists of the entries where the row index equals the column index: $a_{11}, a_{22}, \\dots, a_{kk}$ with $k = \\min(m, n)$. The diagonal is defined for any matrix, not just square ones, though it is most prominent in the square case.

A matrix with $m = n$ is called square, and square matrices occupy a special position.

@academic[fact,id:square-only-four:Four notions exist only for square matrices
A matrix of any shape can be added, scaled and transposed, so it is natural to expect every notion to work for every shape. The [determinant](!/linear-algebra/determinants), the [inverse](!/linear-algebra/matrix/inverse), [eigenvalues](!/linear-algebra/eigen) and the [trace](!/linear-algebra/matrix/trace) are defined only when the number of rows equals the number of columns. For $A\\mathbf{x} = \\lambda\\mathbf{x}$, for example, $A\\mathbf{x}$ must have the size of $\\mathbf{x}$, which forces $m = n$.
---
builton: Square matrix | /linear-algebra/definitions#square_matrix
builton: Determinant | /linear-algebra/definitions#determinant
builton: Trace | /linear-algebra/definitions#trace
similar: Only a square matrix can have an inverse | /linear-algebra/matrix/inverse#inverse-square-only
similar: Trace is defined only for square matrices | /linear-algebra/matrix/trace#trace-square-only
summary: The determinant, the inverse, eigenvalues and the trace need a square matrix.]@

@academic[fact,id:vector-is-matrix:A vector is a matrix with one column
Vectors and matrices are usually taught as two topics. Written as an $n \\times 1$ matrix, $\\mathbf{v}$ makes $A\\mathbf{v}$ an ordinary matrix product, so no separate rule for multiplying a matrix by a vector is needed.
---
builton: Vector | /linear-algebra/definitions#vector
builton: Matrix | /linear-algebra/definitions#matrix
similar: A $1 \\times 1$ matrix is just a number | #one-by-one
===
A column [vector](!/linear-algebra/vectors) in $\\mathbb{R}^n$ is simply an $n \\times 1$ matrix, and a row vector is a $1 \\times n$ matrix. Matrices unify these objects under a single framework.]@

@academic[fact,id:one-by-one:A $1 \\times 1$ matrix is just a number
Matrices feel like a different kind of object, but at size $1 \\times 1$ the difference disappears: $\\begin{pmatrix} a \\end{pmatrix} + \\begin{pmatrix} b \\end{pmatrix} = \\begin{pmatrix} a + b \\end{pmatrix}$ and $\\begin{pmatrix} a \\end{pmatrix}\\begin{pmatrix} b \\end{pmatrix} = \\begin{pmatrix} ab \\end{pmatrix}$. Every operation matches the one on numbers, which is why $\\mathbf{x}^T\\mathbf{x}$ can be used as a scalar.
---
builton: Matrix | /linear-algebra/definitions#matrix
builton: Scalar | /linear-algebra/definitions#scalar
similar: A vector is a matrix with one column | #vector-is-matrix
summary: At size $1 \\times 1$, every matrix operation matches the one on numbers.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Matrix Equality and the Zero Matrix`,
    content: `Two matrices $A$ and $B$ are equal if and only if they have the same dimensions and every pair of corresponding entries matches: $a_{ij} = b_{ij}$ for all $i$ and $j$. A single mismatched entry makes the matrices unequal. If the dimensions differ, the matrices are never equal — a $2 \\times 3$ matrix cannot equal a $3 \\times 2$ matrix no matter what numbers they contain.

The zero matrix is the $m \\times n$ matrix whose every entry is zero, written $O$ or $0_{m \\times n}$. It serves as the additive identity: $A + O = A$ for any matrix $A$ of the same size. Strictly speaking, there is a different zero matrix for each pair $(m, n)$, but the same symbol is used for all of them, with the dimensions understood from context.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Matrices as Collections of Vectors`,
    content: `An $m \\times n$ matrix can be viewed as a collection of $n$ column vectors in $\\mathbb{R}^m$, arranged side by side:

@academic[formula_callout:Matrices as Collections of Vectors
$$A = \\begin{pmatrix} | & | & & | \\\\ \\mathbf{a}_1 & \\mathbf{a}_2 & \\cdots & \\mathbf{a}_n \\\\ | & | & & | \\end{pmatrix}$$]@

Equivalently, it is a stack of $m$ row vectors in $\\mathbb{R}^n$. Both perspectives are useful, and choosing the right one often simplifies a problem considerably. The column view connects the matrix to concepts like [span](!/linear-algebra/vector-spaces/span), [linear independence](!/linear-algebra/vector-spaces/linear-independence), and column space. The row view connects it to systems of equations and row space.

The column perspective also gives a powerful interpretation of the matrix-vector product. If $\\mathbf{x} = (x_1, x_2, \\dots, x_n)^T$, then

@academic[formula_callout:Matrix-Vector Product (Column Form)
$$A\\mathbf{x} = x_1 \\mathbf{a}_1 + x_2 \\mathbf{a}_2 + \\cdots + x_n \\mathbf{a}_n$$
/linear-algebra/formulas#matrix-vector_product_column_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The product $A\\mathbf{x}$ is a [linear combination](!/linear-algebra/vectors/linear-combinations) of the columns of $A$, weighted by the entries of $\\mathbf{x}$. [This single observation](https://linearalgebranotes.com/matrices/matrix#rule-column-picture) underlies the theory of linear systems, transformations, and virtually everything else involving matrices.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Matrix Arithmetic at a Glance`,
    content: `Matrices support several [operations](!/linear-algebra/matrix/operations), each with its own rules and dimension requirements.

Addition is entry-by-entry: $(A + B)_{ij} = a_{ij} + b_{ij}$. Both matrices must have the same dimensions. Scalar multiplication scales every entry: $(cA)_{ij} = c \\cdot a_{ij}$. These two operations together give the set of all $m \\times n$ matrices the structure of a vector space of dimension $mn$.

Matrix multiplication is more involved. For $A$ of size $m \\times n$ and $B$ of size $n \\times p$, the product $AB$ has size $m \\times p$, with each entry [computed as the dot product of a row](https://calculatematrix.com/matrix-calculators/matrix-multiplication#algorithm) of $A$ with a column of $B$: $(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}$. The number of columns of $A$ must equal the number of rows of $B$; otherwise the product is undefined. [See which sizes fit](!/linear-algebra/matrix/operations#which-sizes-fit).

@academic[pitfall,aside:true,width:35%:Multiplying entry by entry
Multiplying matching positions turns $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$ into $\\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$. Each entry of $AB$ needs a row times a column, which gives $\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$.
[Read more](!#pitfall-multiplying-entry-by-entry)]@

For two $2 \\times 2$ matrices, the product takes four separate dot products, one for each entry. The entry in row $2$, column $1$ of $AB$, for instance, pairs the second row of $A$ with the first column of $B$: the first entries of the two are multiplied, then the second entries, and the two products are added. The other three entries are built the same way from the remaining row and column pairs.

The transpose $A^T$ swaps rows and columns: $(A^T)_{ij} = a_{ji}$. An $m \\times n$ matrix becomes $n \\times m$.

One property that distinguishes matrix arithmetic from ordinary arithmetic is that [multiplication is not commutative](!/linear-algebra/matrix/operations#ab-ne-ba).

In general, $AB \\neq BA$, even when both products are defined. [This asymmetry](https://linearalgebranotes.com/matrices/matrix-multiplication#rule-noncommutative) has far-reaching consequences throughout linear algebra.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Special Matrix Shapes`,
    content: `Certain structural patterns appear so frequently that they have their own names and dedicated theory. A diagonal matrix has nonzero entries only on the main diagonal, making its arithmetic trivially simple — products, powers, and inverses all reduce to operations on the diagonal entries alone. The identity matrix $I$ is the diagonal matrix with every diagonal entry equal to $1$, serving as the multiplicative identity: $AI = IA = A$.

A symmetric matrix satisfies $A = A^T$, meaning it is unchanged by transposition. Symmetric matrices have the remarkable property that all their eigenvalues are real and their eigenvectors can be chosen to be mutually orthogonal. A triangular matrix has all entries either above or below the diagonal equal to zero, making its determinant and eigenvalues readable directly from the diagonal.

An orthogonal matrix satisfies $Q^T Q = I$, meaning its columns form an orthonormal set and its transpose is its inverse. [Orthogonal matrices preserve lengths and angles](https://linearalgebranotes.com/matrices/orthogonal-matrix#rule-dot-products), making them the algebraic counterpart of rotations and reflections.

These and several other [types](!/linear-algebra/matrix/types) — including skew-symmetric, nilpotent, idempotent, and permutation matrices — each carry structural guarantees that simplify computation and deepen understanding.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `The Inverse of a Matrix`,
    content: `A square matrix $A$ is called invertible if there exists a matrix $A^{-1}$ satisfying $AA^{-1} = A^{-1}A = I$. When it exists, the [inverse](!/linear-algebra/matrix/inverse) is unique and effectively "undoes" the action of $A$: if $A$ maps $\\mathbf{x}$ to $\\mathbf{b}$, then $A^{-1}$ maps $\\mathbf{b}$ back to $\\mathbf{x}$.

Not every square matrix has an inverse. The dividing line is the [determinant](!/linear-algebra/determinants).

`,
    contentFormula: `

For a $2 \\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, the inverse has the explicit formula

@academic[formula_callout:The Inverse of a Matrix
$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$]@

which breaks down precisely when $ad - bc = 0$. For larger matrices, the inverse [can be computed by row reduction or through the adjugate formula](https://calculatematrix.com/matrix-calculators/matrix-inverse#methods), though in practice solving $Ax = \\mathbf{b}$ directly is almost always more efficient than computing $A^{-1}$.

@academic[pitfall,aside:true,width:35%:Swapping the wrong pair
Swapping $b$ and $c$ instead of $a$ and $d$ turns $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$, with $ad - bc = 1$, into $\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$, and $A$ times that is $\\begin{pmatrix} 3 & -7 \\\\ 7 & -16 \\end{pmatrix}$, not $I$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$.
[Read more](!#pitfall-swapping-the-wrong-pair)]@

Applying the formula to a particular matrix takes three steps: compute $ad - bc$, rearrange the four entries in the pattern the formula shows, and divide every entry by the determinant. Multiplying the result by $A$ should then give the identity matrix, so every inverse found this way can be verified in a few lines of arithmetic.

@academic[punchline:A square matrix can be undone exactly when its determinant is nonzero, and multiplying back to $I$ confirms any inverse.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Rank and Trace`,
    content: `Two scalar quantities extracted from a matrix appear throughout linear algebra.

The [rank](!/linear-algebra/matrix/rank) of an $m \\times n$ matrix is the number of linearly independent rows, which [always equals the number of linearly independent columns](https://linearalgebranotes.com/matrices/rank#rule-row-column). It measures the "effective dimensionality" of the matrix — how many of its rows or columns carry genuinely new information. The rank satisfies $0 \\leq \\text{rank}(A) \\leq \\min(m, n)$. When $\\text{rank}(A) = \\min(m, n)$, the matrix is said to have full rank, meaning no row or column is redundant.

The [trace](!/linear-algebra/matrix/trace) is defined only for square matrices: $\\text{tr}(A) = a_{11} + a_{22} + \\cdots + a_{nn}$, the sum of the diagonal entries. Despite its simplicity, the trace encodes deep information. It equals the sum of the eigenvalues, it is invariant under changes of basis, and it satisfies [the cyclic property](https://linearalgebranotes.com/matrices/trace#rule-cyclic) $\\text{tr}(AB) = \\text{tr}(BA)$, which makes it a fundamental tool in both theoretical and applied contexts.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Matrices and Systems of Equations`,
    content: `A system of $m$ linear equations in $n$ unknowns can be written compactly as

@academic[formula_callout:Matrices and Systems of Equations
$$Ax = \\mathbf{b}$$]@

where $A$ is the $m \\times n$ coefficient matrix, $\\mathbf{x}$ is the $n \\times 1$ vector of unknowns, and $\\mathbf{b}$ is the $m \\times 1$ vector of right-hand sides. The augmented matrix $[A \\mid \\mathbf{b}]$ appends $\\mathbf{b}$ as an extra column, creating the compact representation used in [Gaussian elimination](!/linear-algebra/linear-systems/gaussian-elimination).

Whether the system has no solution, exactly one solution, or infinitely many solutions depends entirely on how the rank of $A$ compares with [the rank of the augmented matrix](https://calculatematrix.com/linear-systems/consistency-checker#algorithm) $[A \\mid \\mathbf{b}]$ and with the number of unknowns $n$. When $A$ is square and invertible, the unique solution is $\\mathbf{x} = A^{-1}\\mathbf{b}$. When $A$ is rectangular or singular, the analysis requires the [rank](!/linear-algebra/matrix/rank) and the structure of the null space.

@academic[punchline:A whole linear system fits in the single equation $A\\mathbf{x} = \\mathbf{b}$, and ranks decide how many solutions it has.]@`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj10: {
    title: `Matrices as Linear Transformations`,
    content: `Every $m \\times n$ matrix $A$ defines a function from $\\mathbb{R}^n$ to $\\mathbb{R}^m$ by the rule $\\mathbf{x} \\mapsto A\\mathbf{x}$. This function is a [linear transformation](!/linear-algebra/transformations): it preserves addition ($A(\\mathbf{x} + \\mathbf{y}) = A\\mathbf{x} + A\\mathbf{y}$) and scalar multiplication ($A(c\\mathbf{x}) = cA\\mathbf{x}$).

The columns of $A$ reveal exactly what the transformation does to the standard basis. The first column $\\mathbf{a}_1$ is the image of $\\mathbf{e}_1$, the second column $\\mathbf{a}_2$ is the image of $\\mathbf{e}_2$, and so on. Once the images of the basis vectors are known, the image of any vector follows by linearity.


When $A$ is square and invertible, the transformation is bijective — every output has exactly one input, and the inverse transformation is given by $A^{-1}$. When $A$ is singular, the transformation collapses at least one dimension, mapping $\\mathbb{R}^n$ onto a proper subspace of $\\mathbb{R}^m$. The rank of $A$ is the dimension of this image, and the null space captures everything that gets sent to zero.

This perspective transforms matrices from static tables of numbers into active geometric objects that rotate, stretch, compress, reflect, and project.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj11: {
    title: `Four Views of a Matrix`,
    content: `Matrices appear throughout this section under several guises: a rectangular array of numbers, an arrangement of column or row vectors, a compact encoding of a linear system, and a transformation between vector spaces. Each view emphasizes different structure and pairs naturally with different tools. The table below collects these four perspectives along with the question each best answers and the concepts that flow from it.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up again and again when matrices are first met. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip borrows a habit from somewhere else. $a_{ij}$ is row $i$, column $j$; a product combines the rows of the first matrix with the columns of the second; and the $2 \\times 2$ inverse swaps $a$ and $d$ and negates $b$ and $c$. Checking that an index fits the size, multiplying by the identity, or multiplying the answer by $A$ catches each slip.`,
    link: ``,
  },
}


const introContent = {
    id: "intro",
  title: `Rectangular Arrays of Numbers`,
  content: `A matrix is one of the most versatile objects in mathematics. It encodes systems of equations, represents linear transformations, stores data in structured form, and serves as the computational backbone of nearly every topic in linear algebra. Understanding what matrices are, how to read them, and how their parts relate to one another is the starting point for everything that follows.

For step-by-step results on your own numbers, use the [matrix](https://calculatematrix.com/matrix-calculators) calculators on CalculateMatrix.`,
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Matrices in Linear Algebra",
    "description": "Learn what matrices are in linear algebra — notation, dimensions, arithmetic, inverse, rank, trace, and how matrices represent linear transformations and systems of equations.",
    "url": "https://www.learnmathclass.com/linear-algebra/matrix",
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
      "name": "Matrices in Linear Algebra"
    },
    "teaches": [
      "Matrix notation and entry indexing",
      "Matrix dimensions, rows, columns, and the main diagonal",
      "Matrix arithmetic including addition, scalar multiplication, and matrix multiplication",
      "Inverse matrices and the determinant condition for invertibility",
      "Rank, trace, and their algebraic significance",
      "Matrices as linear transformations between vector spaces",
      "Four interpretive views of a matrix: array, collection of vectors, encoded linear system, and linear transformation"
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
        "name": "Matrices",
        "item": "https://www.learnmathclass.com/linear-algebra/matrix"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const mgAnatomy = {
    kind: 'anatomy', m: 3, n: 4, row: 2, col: 3,
    svgTitle: 'Rows, columns and the main diagonal of a 3 by 4 matrix',
  };
  // vectorPictureDiagrams gives its marker defs the per-state id (vpd-c4-a) but
  // its lines point at vpd-c-a, so the arrowheads drop out. Re-pointed here, at
  // the use site; the shipped module is not edited.
  const columnPictureFrame = vectorPictureDiagrams.columns.allPieces.replace(/url\(#vpd-c-/g, 'url(#vpd-c4-');

  const conceptIntroFigures = {
    placesTable: ciPlacesTable,
  };

  const demoUnits = {
    // Hub page: one unit, on the section that reframes a matrix as an
    // action rather than a table. That view needs the geometric tool.
    transformation: demoUnitFrame({
      svg: linearTransformationDiagrams.fullRank,
      caption: 'The unit grid after the matrix has acted',
      text: 'The grid has been stretched and sheared, but the lines are still straight, still evenly spaced, and still parallel in each family, and the origin has not moved. Those survivals are what the word linear is protecting. Seen this way a matrix is not a table of numbers but an instruction for moving the whole plane at once. Change the entries and watch the grid answer on the',
      href: '/linear-algebra/visual-tools/linear-transformation-2d',
      linkText: 'linear transformation explorer',
    }),
    matrixAnatomy: demoUnitFrame({
      svg: renderMatrixGrid(mgAnatomy),
      caption: 'Rows, columns, diagonal',
      text: 'Twelve entries in 3 rows and 4 columns. Row 2 is the horizontal slice a&#8322;&#8321; to a&#8322;&#8324;, a 1 &#215; 4 vector; column 3 is the vertical slice a&#8321;&#8323; to a&#8323;&#8323;, a 3 &#215; 1 vector; they cross at a&#8322;&#8323;. The main diagonal takes the entries whose two indices agree, and on this wide matrix it stops after a&#8323;&#8323; &#8212; min(3, 4) = 3 entries, with column 4 left off it.',
    }),
    columnPicture: demoUnitFrame({
      svg: columnPictureFrame,
      caption: 'Ax built from columns',
      text: 'Each column of A is scaled by its entry of v and the pieces are laid tip to tail: v&#8321; times column 1, then v&#8322; times column 2, then v&#8323; times column 3. The dark arrow from the start to the last tip is Av &#8212; a linear combination of the columns, exactly as the formula in this section says. Step through the pieces one at a time on the',
      href: '/linear-algebra/visual-tools/matrix-multiplication-columns',
      linkText: 'column-picture visualizer',
    }),
  };

  const matrixShapesOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Shapes with their own names',
    preface: 'Some matrices are named for where their zeros sit; others for an equation they satisfy. Each name carries a guarantee that simplifies computation.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The name tells you the shortcut',
    conclusion: 'Spot the shape first: diagonal and triangular matrices give determinants and eigenvalues from the diagonal; symmetric and orthogonal ones bring real eigenvalues and preserved lengths. The full list is on the [matrix types](!/linear-algebra/matrix/types) page.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Special matrix shapes', children: [
        { id: 'zeros', name: 'Named for where the zeros sit', children: [
          { id: 'diag', name: 'Diagonal', def: 'nonzero entries only on the main diagonal; products, powers and inverses act on the diagonal alone' },
          { id: 'id', name: 'Identity', def: 'diagonal with every diagonal entry 1', example: 'AI = IA = A' },
          { id: 'tri', name: 'Triangular', def: 'zeros above or below the diagonal; determinant and eigenvalues read from the diagonal' },
        ] },
        { id: 'eq', name: 'Named for an equation they satisfy', children: [
          { id: 'sym', name: 'Symmetric', def: 'real eigenvalues, orthogonal eigenvectors', example: 'A = Aᵀ' },
          { id: 'orth', name: 'Orthogonal', def: 'orthonormal columns; preserves lengths and angles', example: 'QᵀQ = I' },
        ] },
        { id: 'more', name: '[More types](!/linear-algebra/matrix/types)', children: [
          { id: 'skew', name: 'Skew-symmetric' },
          { id: 'nil', name: 'Nilpotent' },
          { id: 'idem', name: 'Idempotent' },
          { id: 'perm', name: 'Permutation' },
        ] },
      ] },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
  // so only what the overview itself holds: the Sylvester fact box (What a
  // Matrix Is), the vector-as-matrix sentence, the square-only RULE box and the
  // non-square diagonal (Dimensions), the column/row views (Collections of
  // Vectors) and the Cayley fact box (Linear Transformations).
  const faqQuestions = {
    obj1: {
      question: "Why is it called a matrix?",
      answer: "Because J. J. Sylvester, who introduced the word in 1850, saw the array as a parent. Matrix is Latin for womb, and from one rectangular array many determinants are born, one for every choice of an equal number of rows and columns. The arrays themselves are much older: tables of coefficients were used to solve systems of equations long before anyone treated the table as a mathematical object of its own.",
      sectionId: "1"
    },
    obj2: {
      question: "Is a vector a kind of matrix?",
      answer: "Yes, once it is given a shape. A column vector in $\\mathbb{R}^n$ is an $n \\times 1$ matrix and a row vector is a $1 \\times n$ matrix; even a single number can be read as a $1 \\times 1$ matrix. That is why the matrix rules cover vectors too: in $A\\mathbf{x}$, an $m \\times n$ matrix times an $n \\times 1$ matrix gives an $m \\times 1$ column. Every row and every column of a matrix is itself a vector.",
      sectionId: "2"
    },
    obj3: {
      question: "Which matrix quantities exist only for square matrices?",
      answer: "The determinant, the inverse, the eigenvalues and the trace. The trace, for example, adds the diagonal entries $a_{11} + a_{22} + \\cdots + a_{nn}$, and an inverse must satisfy both $AA^{-1} = I$ and $A^{-1}A = I$. Other tools work for any shape: the rank of an $m \\times n$ matrix is always defined and is at most $\\min(m, n)$, and the transpose simply turns an $m \\times n$ matrix into an $n \\times m$ one.",
      sectionId: "2"
    },
    obj4: {
      question: "Does a non-square matrix have a main diagonal?",
      answer: "Yes. The main diagonal is made of the entries whose row and column numbers agree, $a_{11}, a_{22}, \\ldots, a_{kk}$, and it stops at $k = \\min(m, n)$. On a $3 \\times 4$ matrix it holds $a_{11}$, $a_{22}$ and $a_{33}$, and the fourth column has no entry on it. The diagonal is used most for square matrices, where its sum is the trace and, for a triangular matrix, its entries give the determinant and the eigenvalues.",
      sectionId: "2"
    },
    obj5: {
      question: "When should a matrix be read as columns instead of rows?",
      answer: "When the question is about combining vectors. Read as $n$ columns in $\\mathbb{R}^m$, the matrix connects to span, linear independence and the column space, and $A\\mathbf{x} = x_1\\mathbf{a}_1 + \\cdots + x_n\\mathbf{a}_n$ is a linear combination of the columns weighted by the entries of $\\mathbf{x}$. Read as $m$ rows in $\\mathbb{R}^n$, it connects to the equations of a linear system and to the row space: each row of $A\\mathbf{x} = \\mathbf{b}$ is one equation.",
      sectionId: "4"
    },
    obj6: {
      question: "Why is matrix multiplication done row times column?",
      answer: "Because the product was designed to chain two maps. Arthur Cayley set down the rule in 1858 so that the product of two matrices is the matrix of two linear substitutions carried out one after the other, and composing them produces exactly the row-times-column sums $(AB)_{ij} = \\sum_{k} a_{ik}b_{kj}$. The same origin explains why $AB \\neq BA$ in general: two motions done in reverse order usually end in different places.",
      sectionId: "10"
    }
  }

  // MistakeFix batch 22, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'swapping-the-row-and-column-index', name: `Swapping the row and column index`, errorAt: 0,
        what: `The entry $a_{ij}$ is read as column $i$, row $j$, the way a point $(x, y)$ is read across first and then up. Every entry looked up this way is taken from the mirror position.`,
        wrong: [`In $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}$, the entry $a_{12}$ is looked up in column $1$, row $2$, which gives $a_{12} = 4$.`],
        right: [`The first index is the row and the second is the column, so $a_{12}$ sits in row $1$, column $2$, and $a_{12} = 2$. The entry $4$ is $a_{21}$.`],
        why: `Coordinates in the plane put the horizontal position first, and the horizontal position of an entry is its column. Matrix indices follow the opposite order, rows first, the same order as in the size $m \\times n$.`,
        check: `Look for an index that cannot fit the size. $A$ is $2 \\times 3$, so $a_{23} = 6$ exists, but under the swapped reading $a_{23}$ would sit in row $3$, which $A$ does not have.` },
      { id: 'multiplying-entry-by-entry', name: `Multiplying entry by entry`, errorAt: 0,
        what: `The product $AB$ is computed by multiplying the entries that sit in the same position, the way matrices are added. Rows and columns are never combined.`,
        wrong: [`$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 1 \\cdot 5 & 2 \\cdot 6 \\\\ 3 \\cdot 7 & 4 \\cdot 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 5 & 12 \\\\ 21 & 32 \\end{pmatrix}$$`],
        right: [`Each entry is a row of the left matrix times a column of the right matrix.`, `$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 1 \\cdot 5 + 2 \\cdot 7 & 1 \\cdot 6 + 2 \\cdot 8 \\\\ 3 \\cdot 5 + 4 \\cdot 7 & 3 \\cdot 6 + 4 \\cdot 8 \\end{pmatrix}$$
$$= \\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$$`],
        why: `Addition and scalar multiplication really do work position by position, so the same pattern is carried over to the product.`,
        check: `Multiply by the identity matrix, which must return the matrix unchanged. With the row-times-column rule, $AI = A$. Entry by entry, $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ and $I$ give $\\begin{pmatrix} 1 & 0 \\\\ 0 & 4 \\end{pmatrix}$, only the diagonal.` },
      { id: 'swapping-the-wrong-pair', name: `Swapping the wrong pair`, errorAt: 1,
        what: `In the formula for the inverse of a $2 \\times 2$ matrix, two entries trade places and the other two change sign. The pairs get mixed up: $b$ and $c$ are swapped, and $a$ and $d$ stay where they are.`,
        wrong: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$,`, `The determinant is $ad - bc = 6 - 5 = 1$, and swapping the off-diagonal entries gives
$$\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$$`],
        right: [`For $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$,`, `Swap the diagonal entries $a$ and $d$, change the sign of $b$ and $c$ where they stand, and divide by $ad - bc = 1$.`, `$$A^{-1} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$$`],
        why: `The formula moves two entries and negates the other two, and from memory it is easy to attach the swap to the pair that should only be negated.`,
        check: `Multiply by $A$. The wrong answer gives $\\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix} = \\begin{pmatrix} 3 & -7 \\\\ 7 & -16 \\end{pmatrix}$, while the right one gives $\\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.` },
    ],
  };

  // MatrixOperation 2026-11-14: A two by two inverse, entry by entry (obj7).
  const inverseOverviewStrip = {
    operation: 'inverse',
    A: [[2, 1], [5, 3]],
    intro: 'Swap the diagonal entries $2$ and $3$, negate $1$ and $5$, and divide by $ad - bc = 1$.',
  };

  return {
  props: {
    pageFacts,
    pageVideos,
    pageRules,
    pageTheorems,
    inverseOverviewStrip,
    pitfallData,
    faqQuestions,
    matrixShapesOutline,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    obj6Table,
    obj8Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Matrices: Definition, Types & Operations | Learn Math Class",
      description: "Learn what matrices are in linear algebra — notation, dimensions, arithmetic, inverse, rank, trace, and how matrices represent linear transformations and systems of equations.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/matrix",
      name: "Matrices in Linear Algebra"
    },
  }
}
   }



const THEOREM_COMPONENTS = { MatrixSteps }

   export default function MatricesPage({ pageFacts, pageVideos, pageRules, pageTheorems, inverseOverviewStrip, pitfallData,matrixShapesOutline, seoData, sectionsContent, introContent, obj5Table, obj6Table, obj8Table, summaryTable, schemas, demoUnits, conceptIntroFigures, faqQuestions}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template I (naming).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `You already organise numbers in rows and columns whenever two kinds of label meet.`,
        content: [
          `A sales sheet lists shops down the side and products across the top; each number sits where a shop meets a product. Move a number to another cell and it means something else.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `The same layout turns up in a sales sheet, in a system of equations and in a digital image.`,
        content: [
          `Each situation stores numbers in a rectangle, and the position of each number carries its meaning.`,
          ciTable('placesTable'),
        ],
      },
      {
        id: 'shared',
        lead: `What they share: a rectangle of numbers, located by a row and a column.`,
        content: [
          `Strip away the labels and only the grid of numbers is left — for the system, just $2, 3$ on the first row and $1, -1$ on the second. Everything that can be done with these tables can be done with that bare grid.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [matrix](!/linear-algebra/definitions#matrix) is a rectangular array of numbers arranged in rows and columns; the entry in row $i$ and column $j$ is written $a_{ij}$.`,
        formula: [
          `In full generality, an $m \\times n$ matrix looks like`,
          `@academic[formula_callout:What a Matrix Is
$$A = \\begin{pmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{pmatrix}$$]@`,
        ],
        footer: `So the system $2x + 3y = 5$, $x - y = 1$ has the $2 \\times 2$ coefficient matrix with rows $(2, 3)$ and $(1, -1)$.`,
      },
      {
        id: 'kind',
        lead: `A matrix is a single object made of many numbers, each with an address.`,
        content: [
          `A matrix is [a rectangular array of numbers arranged in rows and columns](https://linearalgebranotes.com/matrices/matrix#definition). The standard notation uses a capital letter for the matrix and a lowercase letter with two subscripts for its entries: the matrix $A$ has entry $a_{ij}$ in row $i$ and column $j$. The shorthand $A = (a_{ij})$ means "the matrix whose $(i,j)$ entry is $a_{ij}$."`,
          `The entries can be real numbers, complex numbers, or elements of any algebraic field. Throughout this site, entries are real unless explicitly stated otherwise.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What the name buys: the whole table can be added, scaled and multiplied as one thing.`,
        content: [
          `The idea of the array is much older than its name. Rectangular tables of coefficients were used to solve systems of equations long before anyone treated the table itself as a mathematical object, and for a long time such an array mattered mainly as a source of determinants, numbers computed from a square block of its entries.`,
          `Treating the table as an object in its own right is what lets one rule handle every system of equations, every image and every sheet of data. The [next section](!/linear-algebra/matrix#2) describes a matrix by its shape.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers dimensions, equality and the zero matrix, matrices as collections of vectors, matrix arithmetic, special shapes, the inverse, rank and trace, and systems of equations.`,
      },
    ],
  }

  // Landing block for the "what is a matrix" post (app/api/db/post-landings/linear-algebra.landings.json).
  const whatIsMatrixWidget = (
    <MediaWidget
      key={'what-is-a-matrix'}
      id="what-is-a-matrix"
      layout="compact"
      title="What is a matrix? The one-minute video"
      media={pageVideos['what-is-a-matrix-short'] || null}
      labels={{ notes: 'Details' }}
      sections={[
        { style: 'idea', title: 'A matrix can also move things', content: 'A matrix is more than storage. Multiply $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ by the vector $\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ and you get $\\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}$: the same length, turned by $90°$. This matrix turns every vector of the plane the same way.' },
        { style: 'try', content: 'In $M = \\begin{pmatrix} 2 & -1 & 5 \\\\ 0 & 3 & 4 \\end{pmatrix}$, what is $m_{23}$? What is $m_{32}$?', answer: '$m_{23} = 4$: row $2$, column $3$. There is no $m_{32}$, because $M$ has only two rows.' },
      ]}
      links={{ related: [
        { url: '/linear-algebra/transformations', label: 'Matrices that move vectors', kicker: 'Lesson' },
        { url: '#2', label: 'Rows, columns and size', kicker: 'On this page' },
      ] }}
    />
  )

  // Landing block for the matrix shape post (app/api/db/post-landings/linear-algebra.landings.json).
  const matrixShapesWidget = (
    <MediaWidget
      key={'matrix-shapes'}
      id="matrix-shapes"
      layout="sections"
      title="What the size of a matrix tells you"
      media={pageVideos['matrix-shapes-short'] || null}
      explanation={'The size $m \\times n$ is always read rows first. It also gives the shape its name: one row is a **row vector**, one column is a **column vector**, $m = n$ is **square**, more rows than columns is **tall**, and more columns than rows is **wide**.'}
      sections={[
        { style: 'idea', title: 'Why tall and wide matter', content: 'In a system $A\\mathbf{x} = \\mathbf{b}$ each row is an equation and each column is an unknown. A tall matrix has more equations than unknowns, so for most $\\mathbf{b}$ there is no exact solution. A wide matrix has more unknowns than equations, so there is never exactly one solution.' },
        { style: 'try', content: 'A matrix has $12$ entries. How many different sizes can it have?', answer: 'Six: $1 \\times 12$, $2 \\times 6$, $3 \\times 4$, $4 \\times 3$, $6 \\times 2$ and $12 \\times 1$. Three are wide and three are tall. None is square, because $12$ is not a square number.' },
      ]}
      links={{ related: [
        { url: '#9', label: 'Matrices and systems of equations', kicker: 'On this page' },
        { url: '/linear-algebra/matrix/types', label: 'Matrix types', kicker: 'Lesson' },
      ] }}
    />
  )

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          whatIsMatrixWidget,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          matrixShapesWidget,
          sectionsContent.obj2.content,
          <div key={'unit-matrixAnatomy'} dangerouslySetInnerHTML={{ __html: demoUnits.matrixAnatomy }} />,
          `Reading a matrix as rows, as columns, or along its diagonal are three different questions asked of the same array.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-columnPicture'} dangerouslySetInnerHTML={{ __html: demoUnits.columnPicture }} />,
          `The column view turns every matrix-vector product into a question about which combinations of the columns can be reached.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-matrix-matrix-arithmetic-at-glance-matrix'}
            id="matrix-matrix-arithmetic-at-glance-matrix"
            title="Matrix Arithmetic at a Glance"
            source="/linear-algebra/matrix"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-matrix-special-matrix-shapes-matrix'}
            id="matrix-special-matrix-shapes-matrix"
            title="Special Matrix Shapes"
            source="/linear-algebra/matrix"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj6-diagram'}
            id="matrix-shapes-outline"
            title="Special matrix shapes and what they guarantee"
            source="/linear-algebra/matrix"
          >
            <TaxonomyOutline data={matrixShapesOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-invertible-iff-det-nonzero'} id="invertible-iff-det-nonzero" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentFormula,
          <DiagramFrame
            key={'obj7-matrix-operation'}
            id="inverse-2x2-strip"
            title="A two by two inverse, entry by entry"
            source="/linear-algebra/matrix"
            before={"The formula applied to the matrix from the note beside the text."}
          >
            <div style={{ overflowX: 'auto' }}>
              <MatrixOperation data={inverseOverviewStrip} theme="navy" variant="strip" />
            </div>
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-matrix-rank-trace-matrix'}
            id="matrix-rank-trace-matrix"
            title="Rank and Trace"
            source="/linear-algebra/matrix"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
                  <div key={'unit-transformation'} dangerouslySetInnerHTML={{ __html: demoUnits.transformation }} />,
          `The other three views on this page — table, column collection, system of equations — are all recoverable from this one.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-matrix-four-views-matrix-matrix'}
            id="matrix-four-views-matrix-matrix"
            title="Four Views of a Matrix"
            source="/linear-algebra/matrix"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="matrix-pitfalls"
            title="Common pitfalls with matrices"
            source="/linear-algebra/matrix"
            after={sectionsContent.obj12.after}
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
        title:`Matrices FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Matrices</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={pageSections}
    showSecondaryNav={true}
         secondaryNavMode="children"  // or "children"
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