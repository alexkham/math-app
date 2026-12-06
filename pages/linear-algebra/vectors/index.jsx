// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){
// const keyWords = [
//   "vectors",
//   "vector definition",
//   "vector notation",
//   "vector components",
//   "unit vector",
//   "zero vector",
//   "position vector",
//   "vector magnitude",
//   "dot product",
//   "cross product",
//   "linear combination",
//   "standard basis vectors",
//   "vector operations",
//   "vectors linear algebra"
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

//  const sectionsContent = {
//   obj1: {
//     title: `What Is a Vector`,
//     content: `At its core, a vector is a mathematical object defined by two attributes: a magnitude (a non-negative number representing size) and a direction (an orientation in space). A scalar, by contrast, is fully specified by a single number — temperature, mass, or area require no directional component. A vector demands both.

// Geometrically, a vector appears as a directed line segment: an arrow drawn from an initial point to a terminal point. The arrow's length encodes the magnitude, and the way it points encodes the direction. Two arrows that share the same length and orientation represent the same vector, regardless of where in space they are positioned. This is the concept of a free vector — identity is determined entirely by magnitude and direction, never by location.

// Algebraically, a vector in $\\mathbb{R}^n$ is an ordered $n$-tuple of real numbers:

// $$\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$$

// Each entry $v_i$ is called a component. In $\\mathbb{R}^2$, a vector has two components and can be plotted on a coordinate plane. In $\\mathbb{R}^3$, three components place it in three-dimensional space. For $n > 3$, direct visualization is no longer possible, but the algebraic framework continues to function identically. The components of a vector encode both its magnitude and its direction numerically, linking the geometric and algebraic viewpoints into a single coherent object.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Notation and Representation`,
//     content: `Several notational conventions exist for vectors, and the choice often depends on context. Boldface lowercase letters are standard in printed text:

// $$\\mathbf{v},\\quad \\mathbf{u},\\quad \\mathbf{w}$$

// In handwritten work, an arrow placed above the letter serves the same purpose: $\\vec{v}$, $\\vec{u}$, $\\vec{w}$. When a vector runs from a specific point $A$ to a specific point $B$, the notation $\\vec{AB}$ identifies both the direction and the endpoints explicitly.

// The components of a vector can be written as a row or as a column. Row notation lists the entries horizontally:

// $$\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$$

// Column notation stacks them vertically:

// $$\\mathbf{v} = \\begin{pmatrix} v_1 \\\\ v_2 \\\\ \\vdots \\\\ v_n \\end{pmatrix}$$

// The distinction matters when vectors interact with [matrices](!/linear-algebra/matrix): matrix multiplication requires column vectors on the right side of the product. Throughout this section, both formats appear depending on which is clearer for the situation at hand.

// ## Standard Basis Vectors

// In any $\\mathbb{R}^n$, the standard basis consists of $n$ vectors, each with a $1$ in exactly one position and $0$ everywhere else. In $\\mathbb{R}^3$, these are commonly written as $\\mathbf{i}$, $\\mathbf{j}$, and $\\mathbf{k}$:

// $$\\mathbf{i} = (1, 0, 0), \\quad \\mathbf{j} = (0, 1, 0), \\quad \\mathbf{k} = (0, 0, 1)$$

// In general $\\mathbb{R}^n$, the notation $\\mathbf{e}_1, \\mathbf{e}_2, \\ldots, \\mathbf{e}_n$ is used. Any vector can be decomposed as a sum of scaled basis vectors: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$. This decomposition makes the components explicit and connects directly to the idea of a [linear combination](!/linear-algebra/vectors/linear-combinations).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Types of Vectors`,
//     content: `Not all vectors play the same role. Several categories appear repeatedly throughout linear algebra, and recognizing them early simplifies everything that follows.

// ## The Zero Vector

// The zero vector $\\mathbf{0}$ has every component equal to zero. Its [magnitude](!/linear-algebra/vectors/magnitude) is $0$, and it has no defined direction. Despite this, the zero vector is indispensable: it serves as the additive identity under [vector addition](!/linear-algebra/vectors/basic-operations), meaning $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every vector $\\mathbf{v}$.

// ## Unit Vectors

// A unit vector has magnitude exactly $1$. It encodes pure direction with no scaling. The standard basis vectors are all unit vectors, but any nonzero vector can be converted into a unit vector through normalization — a process covered in detail on the magnitude page. Unit vectors are essential for isolating directional information from length.

// ## Position Vectors

// A position vector has its tail fixed at the origin and its head at a specific point in space. The vector $\\mathbf{p} = (3, 5)$ as a position vector points from the origin to the point $(3, 5)$. This convention establishes a one-to-one correspondence between points and vectors: every point in $\\mathbb{R}^n$ corresponds to exactly one position vector, and every position vector identifies exactly one point.

// ## Free Vectors

// A free vector is defined solely by its magnitude and direction, with no attachment to a particular location. Translating a free vector to a different starting point does not change the vector. Two arrows in different parts of the plane that share the same length and orientation represent the same free vector. Most of the algebra in this section treats vectors as free — their behavior under operations depends only on their components, not on where they happen to be drawn.

// ## Equal Vectors

// Two vectors are equal when all their corresponding components match: $\\mathbf{a} = \\mathbf{b}$ if and only if $a_i = b_i$ for every $i$. Geometrically, equal vectors have the same magnitude and the same direction. Position plays no part — a vector drawn at one corner of a diagram is identical to a vector drawn at another corner, provided the components agree.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Vector Properties`,
//     content: `Every vector carries intrinsic attributes — magnitude, direction, and dimensionality — that exist independently of any operation. Magnitude measures how large a vector is, direction specifies where it points, and dimensionality records how many components it contains. These are not consequences of addition or multiplication; they belong to the vector itself.

// Beyond what individual vectors possess, vectors also relate to one another through structural relationships. Two vectors are equal when their components match exactly. They are parallel when one is a scalar multiple of the other, meaning they share the same or opposite direction. They are orthogonal when their [dot product](!/linear-algebra/vectors/dot-product) equals zero, indicating that they meet at a right angle in the geometric interpretation.

// The [properties](!/linear-algebra/vectors/properties) page collects both the intrinsic and relational attributes in a single reference, with each property developed fully on the page where it naturally belongs.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Vector Properties](!/linear-algebra/vectors/properties) →@`,
//     link: '',
//   },
//   obj5: {
//     title: `Basic Vector Operations`,
//     content: `Three operations form the algebraic backbone of everything in this section: addition, subtraction, and scalar multiplication. Each operates component by component, each produces a vector in the same $\\mathbb{R}^n$, and each has a geometric interpretation that reinforces the algebra.

// Vector addition combines two vectors into a third by summing their corresponding components. Geometrically, this is the tip-to-tail construction — place the tail of the second vector at the head of the first, and the sum runs from the starting tail to the ending head. The parallelogram method provides an equivalent picture: the sum is the diagonal of the parallelogram formed by the two vectors.

// Subtraction reverses the process: $\\mathbf{a} - \\mathbf{b}$ adds $\\mathbf{a}$ to the negation of $\\mathbf{b}$, producing the vector that points from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$.

// Scalar multiplication scales a vector by a real number. Multiplying by a positive scalar stretches or compresses the vector without changing its direction; multiplying by a negative scalar also reverses it. These three operations satisfy a collection of algebraic rules — commutativity, associativity, distributivity — that make structured computation possible.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Basic Vector Operations](!/linear-algebra/vectors/basic-operations) →@`,
//     link: '',
//   },
//   obj6: {
//     title: `Magnitude and the Norm`,
//     content: `The magnitude of a vector quantifies its length as a single non-negative number. In $\\mathbb{R}^2$, this is the hypotenuse of the right triangle formed by the components. In $\\mathbb{R}^3$, the same idea extends through a second application of the Pythagorean theorem. The general formula for any $\\mathbb{R}^n$ is:

// $$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}$$

// This quantity is called the Euclidean norm, and it satisfies three fundamental properties: it is never negative, it scales predictably under scalar multiplication ($\\|c\\mathbf{v}\\| = |c|\\|\\mathbf{v}\\|$), and it obeys the triangle inequality ($\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$).

// The norm also provides a natural notion of distance: the distance between two vectors $\\mathbf{a}$ and $\\mathbf{b}$ is $\\|\\mathbf{a} - \\mathbf{b}\\|$. Closely tied to magnitude is the concept of a unit vector — a vector whose norm equals $1$. Any nonzero vector can be rescaled to unit length through normalization, a process that extracts pure direction by dividing out the magnitude.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Magnitude and the Norm](!/linear-algebra/vectors/magnitude) →@`,
//     link: '',
//   },
//   obj7: {
//     title: `The Dot Product`,
//     content: `The [dot product](!/linear-algebra/vectors/dot-product) is the first operation in this section that does not return a vector. It takes two vectors and produces a scalar, computed by multiplying corresponding components and summing the results:

// $$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + \\cdots + a_nb_n$$

// This algebraic formula has a geometric equivalent: $\\mathbf{a} \\cdot \\mathbf{b} = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta$, where $\\theta$ is the angle between the two vectors. The geometric form reveals what the dot product actually measures — how much two vectors align directionally. When the dot product is positive, the vectors point roughly the same way. When it is negative, they point roughly in opposite directions. When it equals zero, the vectors are orthogonal: perpendicular in the geometric sense.

// This connection to angles makes the dot product the gateway to projection: decomposing one vector into a component along another and a component perpendicular to it.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[The Dot Product](!/linear-algebra/vectors/dot-product) →@`,
//     link: '',
//   },
//   obj8: {
//     title: `The Cross Product`,
//     content: `Where the dot product takes two vectors and returns a scalar, the [cross product](!/linear-algebra/vectors/cross-product) takes two vectors and returns a new vector. This returned vector is perpendicular to both inputs, giving the cross product a geometric role that the dot product cannot fill: it finds directions orthogonal to a given plane.

// The cross product is defined exclusively in $\\mathbb{R}^3$. For vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$:

// $$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1)$$

// The magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\sin\\theta$ equals the area of the parallelogram that the two vectors span. The direction is determined by the right-hand rule, which introduces the concept of orientation — a handedness to three-dimensional space that has no analogue in the dot product. Unlike most operations encountered so far, the cross product is anti-commutative: swapping the order of the inputs reverses the direction of the result.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[The Cross Product](!/linear-algebra/vectors/cross-product) →@`,
//     link: '',
//   },
//   obj9: {
//     title: `Linear Combinations`,
//     content: `Every operation covered so far — addition, subtraction, scalar multiplication — is a special case of a single unifying idea: the [linear combination](!/linear-algebra/vectors/linear-combinations). Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ and scalars $c_1, c_2, \\ldots, c_k$, the expression

// $$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$

// is a linear combination of those vectors. Adding two vectors is the special case where $k = 2$ and both scalars equal $1$. Scalar multiplication is the case $k = 1$.

// The set of all possible linear combinations of a given collection of vectors is called the span of that collection. The span of a single nonzero vector is a line through the origin. The span of two non-parallel vectors is a plane. The span of three non-coplanar vectors in $\\mathbb{R}^3$ fills the entire space. Asking whether a particular vector lies in the span of a given set turns out to be equivalent to asking whether a certain [system of equations](!/linear-algebra/linear-systems) has a solution — a connection that links vectors directly to the machinery of matrices and row reduction.

// Linear combinations also set the stage for two concepts developed in the [vector spaces](!/linear-algebra/vector-spaces) section: linear independence, which identifies when no vector in a set is redundant, and basis, which captures the minimal spanning set needed to reach every point in a space.`,
//     before: ``,
//     after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Linear Combinations](!/linear-algebra/vectors/linear-combinations) →@`,
//     link: '',
//   },
// };

//  const introContent = {
//    id: `intro`,
//   title: `Where Algebra Meets Geometry`,
//   content: `A vector captures two pieces of information in a single mathematical object: how far and which way. This dual nature — part algebraic, part geometric — makes vectors the natural language for describing anything that requires both a size and an orientation. In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, vectors are arrows that can be drawn, measured, and rotated. In $\\mathbb{R}^n$, they generalize beyond visual intuition into ordered lists of numbers that still obey the same algebraic rules. This section develops vectors from the ground up: what they are, how they behave, and the operations that give them structure.`,
// };

// const faqQuestions = {
//   obj1: {
//     question: "What is a vector?",
//     answer: "A vector is a mathematical object with two attributes: magnitude (size) and direction. Geometrically, it's a directed line segment (arrow). Algebraically, it's an ordered n-tuple of real numbers v = (v₁, v₂, ..., vₙ) where each entry is a component.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How are vectors notated?",
//     answer: "Vectors use boldface letters (v, u, w) in print or arrows above letters (v⃗) when handwritten. Components can be written as rows (v₁, v₂) or columns. Standard basis vectors in ℝ³ are i, j, k. Any vector decomposes as a sum of scaled basis vectors.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What are the different types of vectors?",
//     answer: "Key types include: the zero vector (all components zero, no direction), unit vectors (magnitude 1, pure direction), position vectors (tail at origin), and free vectors (defined by magnitude and direction only, not location). Two vectors are equal when all components match.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What properties do vectors have?",
//     answer: "Vectors have intrinsic properties (magnitude, direction, dimensionality) and relational properties. Two vectors are parallel if one is a scalar multiple of the other. They are orthogonal if their dot product equals zero, meaning they meet at a right angle.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What are the basic vector operations?",
//     answer: "The three fundamental operations are: addition (sum corresponding components, tip-to-tail construction), subtraction (add the negation), and scalar multiplication (scale each component by a real number). These operations satisfy commutativity, associativity, and distributivity.",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What is the magnitude of a vector?",
//     answer: "Magnitude (or norm) is the vector's length: ‖v‖ = √(v₁² + v₂² + ... + vₙ²). It's always non-negative, scales predictably under scalar multiplication (‖cv‖ = |c|‖v‖), and obeys the triangle inequality. Distance between vectors is ‖a - b‖.",
//     sectionId: "6"
//   },
//   obj7: {
//     question: "What is the dot product?",
//     answer: "The dot product takes two vectors and returns a scalar: a·b = a₁b₁ + a₂b₂ + ... + aₙbₙ. Geometrically, a·b = ‖a‖‖b‖cosθ. It measures alignment: positive means similar direction, negative means opposite, zero means orthogonal (perpendicular).",
//     sectionId: "7"
//   },
//   obj8: {
//     question: "What is the cross product?",
//     answer: "The cross product (ℝ³ only) returns a vector perpendicular to both inputs. Its magnitude ‖a × b‖ = ‖a‖‖b‖sinθ equals the parallelogram area. Direction follows the right-hand rule. Unlike dot product, cross product is anti-commutative: a × b = -(b × a).",
//     sectionId: "8"
//   },
//   obj9: {
//     question: "What is a linear combination?",
//     answer: "A linear combination c₁v₁ + c₂v₂ + ... + cₖvₖ scales and adds vectors. The span of a set is all possible linear combinations: one vector spans a line, two non-parallel vectors span a plane. This connects to linear independence and basis in vector spaces.",
//     sectionId: "9"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Vectors",
//     "description": "Learn vectors in linear algebra: definition, notation, types (unit, zero, position), operations (addition, scalar multiplication), magnitude, dot product, cross product, and linear combinations.",
//     "url": "https://www.learnmathclass.com/linear-algebra/vectors",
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
//       "name": "Vectors"
//     },
//     "teaches": [
//       "Vector definition and components",
//       "Vector notation and standard basis",
//       "Types of vectors: zero, unit, position, free",
//       "Basic operations: addition, subtraction, scalar multiplication",
//       "Magnitude, norm, and distance",
//       "Dot product and cross product",
//       "Linear combinations and span"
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
//         "name": "Vectors",
//         "item": "https://www.learnmathclass.com/linear-algebra/vectors"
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
//       title: "Vectors: Definition, Operations & Products | Learn Math Class",
//       description: "Learn vectors in linear algebra: definition, notation, types (unit, zero, position), operations (addition, scalar multiplication), magnitude, dot product, cross product, and linear combinations.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/vectors",
//       name: "Vectors"
//     },
//   }
// }
//    }
// export default function VectorsPage({seoData, sectionsContent, introContent, schemas}) {
    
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Vectors</h1>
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



// tables-optimized: v4 | 2026-05-22 | 2 tables (obj3 aggregation, obj10 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import vectorAdditionDiagrams from '@/app/components/linear-algebra copy/matrix/vectorAdditionDiagrams'
import renderVectorArrows from '@/app/utils/illustrations/linear-algebra/vectors/vectorArrows'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laVectorsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-vectors'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Vectors are the objects linear algebra is built on, quantities with size and direction. The page covers notation and representation, the types of vectors, their properties, addition and scalar multiplication, magnitude, the dot and cross products and linear combinations, with a summary of all operations at a glance.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="8" x2="16" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="52" x2="58.76065898578868" y2="22.845005236962265" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><polygon points="60.0,22.0 57.9,25.6 55.8,22.6" fill="#185FA5"/><line x1="60" y1="22" x2="60" y2="52" stroke="#9DB8D6" stroke-width="0.8" stroke-dasharray="2,1.5" stroke-linecap="round"/><text x="62" y="18" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="start" font-style="italic">(4, 3)</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">size and direction</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Types of Vectors"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Defining condition","type":"text"},{"id":"c2","name":"Magnitude","type":"text"},{"id":"c3","name":"Key feature","type":"text"}],"items":[{"id":"r1","name":"Zero vector **0**","values":{"c1":"every component equals 0","c2":"0","c3":"additive identity (**v** + **0** = **v**); no defined direction"}},{"id":"r2","name":"Unit vector","values":{"c1":"‖**v**‖ = 1","c2":"1","c3":"encodes pure direction; obtained from any nonzero vector by normalization"}},{"id":"r3","name":"Position vector","values":{"c1":"tail anchored at the origin, head at a specific point","c2":"varies","c3":"one-to-one correspondence between points in ℝⁿ and position vectors"}},{"id":"r4","name":"Free vector","values":{"c1":"identity determined by magnitude and direction alone","c2":"varies","c3":"location-independent — the same vector can be drawn anywhere in space"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Vector methods", items: [
      { skill: "Compute the cross product", href: "/linear-algebra/vectors/methods/cross-product", desc: "Expand a 3×3 determinant with i, j, k in the top row; mind the minus sign on the middle term.", level: "composite" },
      { skill: "Compute the dot product", href: "/linear-algebra/vectors/methods/dot-product", desc: "Multiply matching components and add; or use the two lengths and the angle between them.", level: "composite" },
      { skill: "Find the angle between two vectors", href: "/linear-algebra/vectors/methods/angle-between-vectors", desc: "Divide the dot product by the product of the lengths, then take the inverse cosine.", level: "composite" },
      { skill: "Project one vector onto another", href: "/linear-algebra/vectors/methods/vector-projection", desc: "Scale the target vector by the dot product over its squared length; the rest is perpendicular.", level: "composite" },
      { skill: "Write a vector as a linear combination", href: "/linear-algebra/vectors/methods/linear-combinations", desc: "Find the weights c₁, c₂, … by solving one linear equation per component.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/vectors/methods", label: "All vector methods" },
};

export async function getStaticProps(){
const keyWords = [
  "vectors",
  "vector definition",
  "vector notation",
  "vector components",
  "unit vector",
  "zero vector",
  "position vector",
  "vector magnitude",
  "dot product",
  "cross product",
  "linear combination",
  "standard basis vectors",
  "vector operations",
  "vectors linear algebra"
]
  // •

//   \u2022 First item
// \u2022 Second item

  
// <hr style="border-width:1px;"></hr>

// <hr style="color:blue;" />

// <hr style="border-color:#3498db; border-width:1px;" />



// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
        //     {processContent(sectionsContent.normal.notation)}
        // </div>,


//   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
//     {processContent(sectionsContent.normal.parameters)}
// </div>,
        
//  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
//                   {processContent(sectionsContent.obj4.content)}
//                   </div>,


//  <div key={'dist'} style={{
//                     textAlign: 'center',
//                     transform: 'scale(0.98)',
//                     transformOrigin: 'center',
//                     marginTop:'50px',
//                     marginLeft:'-150px'
//                   }} dangerouslySetInnerHTML={{ 
//                     __html:   sectionContent.distributions.svg,
//                   }} />

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj3 — aggregation: types of vectors
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Defining condition</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Magnitude</th>
      <th style="${tableHeaders.aggregation}">Key feature</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Zero vector <b>0</b></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every component equals 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additive identity (<b>v</b> + <b>0</b> = <b>v</b>); no defined direction</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unit vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>v</b>‖ = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">encodes pure direction; obtained from any nonzero vector by normalization</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Position vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tail anchored at the origin, head at a specific point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">varies</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one-to-one correspondence between points in ℝⁿ and position vectors</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Free vector</td>
      <td style="padding: 12px 15px; color: #34495e;">identity determined by magnitude and direction alone</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">varies</td>
      <td style="padding: 12px 15px; color: #34495e;">location-independent &mdash; the same vector can be drawn anywhere in space</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: every vector operation side by side
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Inputs</th>
      <th style="${tableHeaders.summary}">Output</th>
      <th style="${tableHeaders.summary}">Formula</th>
      <th style="${tableHeaders.summary}">Geometric meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/basic-operations" style="${linkStyle}">Vector addition</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two vectors in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> + <b>w</b> = (v₁ + w₁, …, vₙ + wₙ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tip-to-tail construction; diagonal of the parallelogram</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/basic-operations" style="${linkStyle}">Vector subtraction</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two vectors in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> − <b>w</b> = <b>v</b> + (−<b>w</b>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">runs from the tip of <b>w</b> to the tip of <b>v</b></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/basic-operations" style="${linkStyle}">Scalar multiplication</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar c and a vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">c<b>v</b> = (cv₁, …, cvₙ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">stretches or compresses; reverses direction when c &lt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/magnitude" style="${linkStyle}">Magnitude (norm)</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one vector in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-negative scalar</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">‖<b>v</b>‖ = √(v₁² + … + vₙ²)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">length of the arrow; distance from origin</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/dot-product" style="${linkStyle}">Dot product</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two vectors in ℝⁿ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scalar</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> · <b>w</b> = Σ vᵢwᵢ = ‖<b>v</b>‖‖<b>w</b>‖ cos θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">measures directional alignment; equals 0 iff vectors are orthogonal</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/cross-product" style="${linkStyle}">Cross product</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two vectors in ℝ³ (only)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vector in ℝ³</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><b>v</b> × <b>w</b> = (v₂w₃ − v₃w₂, v₃w₁ − v₁w₃, v₁w₂ − v₂w₁)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">perpendicular to both inputs; magnitude equals parallelogram area</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vectors/linear-combinations" style="${linkStyle}">Linear combination</a></td>
      <td style="padding: 12px 15px; color: #34495e;">k vectors and k scalars</td>
      <td style="padding: 12px 15px; color: #34495e;">vector</td>
      <td style="padding: 12px 15px; color: #34495e;">c₁<b>v</b>₁ + c₂<b>v</b>₂ + ⋯ + cₖ<b>v</b>ₖ</td>
      <td style="padding: 12px 15px; color: #34495e;">unifying framework; the set of all such combinations is the span</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "What Is a Vector") — template F, two
// descriptions shown to agree. Running instance: v = (3, 2), as an arrow and
// as a pair of numbers. Old obj1 text is kept in sectionsContent.obj1,
// unused; its formula box with link, fact aside and four passages are carried
// in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBothTable = ciTableOpen(['arrow from', 'to', 'across', 'up', 'as numbers']) +
  ciRow(['(0, 0)', '(3, 2)', '3', '2', '(3, 2)']) +
  ciRow(['(4, 1)', '(7, 3)', '3', '2', '(3, 2)'], { shade: true }) +
  ciRow(['(−2, 5)', '(1, 7)', '3', '2', '(3, 2)'], { last: true, color: '#2563EB', cols: [4] }) +
  '</tbody></table>'

 const sectionsContent = {
  obj1: {
    title: `What Is a Vector`,
    content: `At its core, a vector is a mathematical object defined by two attributes: a magnitude (a non-negative number representing size) and a direction (an orientation in space). A scalar, by contrast, is fully specified by a single number — temperature, mass, or area require no directional component. A vector demands both.

Geometrically, a vector appears as a directed line segment: an arrow drawn from an initial point to a terminal point. The arrow's length encodes the magnitude, and the way it points encodes the direction. Two arrows that share the same length and orientation represent the same vector, regardless of where in space they are positioned. This is the concept of a free vector — identity is determined entirely by magnitude and direction, never by location.

Algebraically, a vector in $\\mathbb{R}^n$ is an ordered $n$-tuple of real numbers:

@academic[formula_callout:Vector Component Form
$$\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$$
/linear-algebra/formulas#vector_component_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@



Each entry $v_i$ is called a component. In $\\mathbb{R}^2$, a vector has two components and can be plotted on a coordinate plane. In $\\mathbb{R}^3$, three components place it in three-dimensional space. For $n > 3$, direct visualization is no longer possible, but the algebraic framework continues to function identically. The components of a vector encode both its magnitude and its direction numerically, linking the geometric and algebraic viewpoints into a single coherent object.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title:`Notation and Representation`,
    lead:`A bold letter or an arrow for the whole vector, a row or a column for its entries, and named unit vectors to build it from. All are catalogued among the [linear algebra symbols](!/math-symbols/linear-algebra).`,
    inherited:`The component form and $\\mathbb{R}^n$ are set out at [vector operation notation](!/linear-algebra/vectors/basic-operations#notation); $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ in products at [cross product notation](!/linear-algebra/vectors/cross-product#notation).`,
    entries:[
      {
        id:'bold-vector',
        tex:`$\\mathbf{v}$`,
        read:`vector v`,
        means:`Boldface lowercase is the printed standard. One bold letter stands for the whole list of components, so one vector equation says as much as $n$ number equations.`,
        cases:`In $\\mathbb{R}^3$, $\\mathbf{a} + \\mathbf{b} = \\mathbf{c}$ packs together $a_1 + b_1 = c_1$, $a_2 + b_2 = c_2$ and $a_3 + b_3 = c_3$.`,
        alsoWritten:`$\\vec{v}$ — the arrow is the handwritten form.`,
      },
      {
        id:'point-to-point',
        tex:`$\\vec{AB}$`,
        read:`vector A B`,
        means:`The vector from the point $A$ to the point $B$: the notation records both the direction and the endpoints.`,
      },
      {
        id:'row-column',
        tex:`$(v_1, \\ldots, v_n)$ · $\\begin{pmatrix} v_1 \\\\ \\vdots \\\\ v_n \\end{pmatrix}$`,
        read:`row form; column form`,
        means:`The same components listed horizontally or stacked vertically.`,
        confusedWith:`Interchangeable everywhere. With [matrices](!/linear-algebra/matrix) the shape matters: matrix multiplication needs a column vector on the right.`,
      },
      {
        id:'standard-basis',
        tex:`$\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ · $\\mathbf{e}_1, \\ldots, \\mathbf{e}_n$`,
        read:`the standard basis vectors`,
        means:`Vectors with a $1$ in one position and $0$ elsewhere: $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ in $\\mathbb{R}^3$, $\\mathbf{e}_1, \\ldots, \\mathbf{e}_n$ in general.`,
        cases:`Any vector decomposes along them: $\\mathbf{v} = v_1\\mathbf{e}_1 + v_2\\mathbf{e}_2 + \\cdots + v_n\\mathbf{e}_n$ — a [linear combination](!/linear-algebra/vectors/linear-combinations) with the components as weights.`,
      },
    ],
    symbolsHref:`/math-symbols/linear-algebra`,
    symbolsLabel:`All linear algebra symbols`,
    parentHref:`/linear-algebra`,
    parentLabel:`Linear Algebra`,
    content: `@academic[formula_callout:Notation and Representation
$$\\mathbf{v},\\quad \\mathbf{u},\\quad \\mathbf{w}$$]@



@academic[formula_callout:Notation and Representation
$$\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$$]@

@academic[formula_callout:Notation and Representation
$$\\mathbf{v} = \\begin{pmatrix} v_1 \\\\ v_2 \\\\ \\vdots \\\\ v_n \\end{pmatrix}$$]@

@academic[formula_callout:Notation and Representation
$$\\mathbf{i} = (1, 0, 0), \\quad \\mathbf{j} = (0, 1, 0), \\quad \\mathbf{k} = (0, 0, 1)$$]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Types of Vectors`,
    content: `Not all vectors play the same role. Several categories appear repeatedly throughout linear algebra, and recognizing them early simplifies everything that follows.

## The Zero Vector

The zero vector $\\mathbf{0}$ has every component equal to zero. Its [magnitude](!/linear-algebra/vectors/magnitude) is $0$, and it has no defined direction. Despite this, the zero vector is indispensable: it serves as the additive identity under [vector addition](!/linear-algebra/vectors/basic-operations), meaning $\\mathbf{v} + \\mathbf{0} = \\mathbf{v}$ for every vector $\\mathbf{v}$.

## Unit Vectors

A unit vector has magnitude exactly $1$. It encodes pure direction with no scaling. The standard basis vectors are all unit vectors, but any nonzero vector can be [converted into a unit vector through normalization](https://calculatematrix.com/vector-calculators/unit-vector#algorithm) — a process covered in detail on the magnitude page. Unit vectors are essential for isolating directional information from length.

## Position Vectors

A position vector has its tail fixed at the origin and its head at a specific point in space. The vector $\\mathbf{p} = (3, 5)$ as a position vector points from the origin to the point $(3, 5)$. This convention establishes a one-to-one correspondence between points and vectors: every point in $\\mathbb{R}^n$ corresponds to exactly one position vector, and every position vector identifies exactly one point.

## Free Vectors

A free vector is defined solely by its magnitude and direction, with no attachment to a particular location. Translating a free vector to a different starting point does not change the vector. Two arrows in different parts of the plane that share the same length and orientation represent the same free vector. Most of the algebra in this section treats vectors as free — their behavior under operations depends only on their components, not on where they happen to be drawn.

## Equal Vectors

Two vectors are equal when all their corresponding components match: $\\mathbf{a} = \\mathbf{b}$ if and only if $a_i = b_i$ for every $i$. Geometrically, equal vectors have the same magnitude and the same direction. Position plays no part — a vector drawn at one corner of a diagram is identical to a vector drawn at another corner, provided the components agree.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Vector Properties`,
    content: `Every vector carries intrinsic attributes — magnitude, direction, and dimensionality — that exist independently of any operation. Magnitude measures how large a vector is, direction specifies where it points, and dimensionality records how many components it contains. These are not consequences of addition or multiplication; they belong to the vector itself.

Beyond what individual vectors possess, vectors also relate to one another through structural relationships. Two vectors are equal when their components match exactly. They are parallel when one is a scalar multiple of the other, meaning they share the same or opposite direction. They are orthogonal when their [dot product](!/linear-algebra/vectors/dot-product) equals zero, indicating that they meet at a right angle in the geometric interpretation.

The [properties](!/linear-algebra/vectors/properties) page collects both the intrinsic and relational attributes in a single reference, with each property developed fully on the page where it naturally belongs.`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Vector Properties](!/linear-algebra/vectors/properties) →@`,
    link: '',
  },
  obj5: {
    title: `Basic Vector Operations`,
    content: `Three operations form the algebraic backbone of everything in this section: addition, subtraction, and scalar multiplication. Each operates component by component, each produces a vector in the same $\\mathbb{R}^n$, and each has a geometric interpretation that reinforces the algebra.

Vector addition combines two vectors into a third by summing their corresponding components. Geometrically, this is the tip-to-tail construction — place the tail of the second vector at the head of the first, and the sum runs from the starting tail to the ending head. The parallelogram method provides an equivalent picture: the sum is the diagonal of the parallelogram formed by the two vectors.

Subtraction reverses the process: $\\mathbf{a} - \\mathbf{b}$ adds $\\mathbf{a}$ to the negation of $\\mathbf{b}$, producing the vector that points from the tip of $\\mathbf{b}$ to the tip of $\\mathbf{a}$.

Scalar multiplication scales a vector by a real number. Multiplying by a positive scalar stretches or compresses the vector without changing its direction; multiplying by a negative scalar also reverses it. These three operations satisfy [a collection of algebraic rules](https://linearalgebranotes.com/vectors/vector-addition-scalar-multiplication#rule-addition-rules) — commutativity, associativity, distributivity — that make structured computation possible.`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Basic Vector Operations](!/linear-algebra/vectors/basic-operations) →@`,
    link: '',
  },
  obj6: {
    title: `Magnitude and the Norm`,
    content: `The magnitude of a vector quantifies its length as a single non-negative number. In $\\mathbb{R}^2$, this is the hypotenuse of the right triangle formed by the components. In $\\mathbb{R}^3$, the same idea extends through a second application of the Pythagorean theorem. The general formula for any $\\mathbb{R}^n$ is:

@academic[formula_callout:Magnitude and the Norm
$$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}$$]@

@academic[pitfall,aside:true,width:35%:Adding the lengths
Taking $\\|\\mathbf{a} + \\mathbf{b}\\|$ to be $\\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$ gives $3 + 4 = 7$ for $\\mathbf{a} = (3, 0)$ and $\\mathbf{b} = (0, 4)$. But $\\mathbf{a} + \\mathbf{b} = (3, 4)$, whose length is $\\sqrt{9 + 16} = 5$.
[Read more](!#pitfall-adding-the-lengths)]@

This quantity is called the Euclidean norm, and it satisfies three fundamental properties: it is never negative, it scales predictably under scalar multiplication ($\\|c\\mathbf{v}\\| = |c|\\|\\mathbf{v}\\|$), and it obeys [the triangle inequality](https://linearalgebranotes.com/vectors/norm#rule-triangle) ($\\|\\mathbf{a} + \\mathbf{b}\\| \\leq \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\|$).

The norm also provides a natural notion of distance: the distance between two vectors $\\mathbf{a}$ and $\\mathbf{b}$ is $\\|\\mathbf{a} - \\mathbf{b}\\|$. Closely tied to magnitude is the concept of a unit vector — a vector whose norm equals $1$. Any nonzero vector can be rescaled to unit length through normalization, a process that extracts pure direction by dividing out the magnitude.`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Magnitude and the Norm](!/linear-algebra/vectors/magnitude) →@`,
    link: '',
  },
  obj7: {
    title: `The Dot Product`,
    content: `The [dot product](!/linear-algebra/vectors/dot-product) is the first operation in this section that does not return a vector. It takes two vectors and produces a scalar, computed by multiplying corresponding components and summing the results:

@academic[formula_callout:The Dot Product
$$\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + \\cdots + a_nb_n$$]@

@academic[pitfall,aside:true,width:35%:Keeping the products as a vector
Stopping after the multiplications turns $(1, 2, 3) \\cdot (4, -5, 6)$ into the vector $(4, -10, 18)$. The products must be added: $4 - 10 + 18 = 12$, a single number.
[Read more](!#pitfall-keeping-the-products-as-a-vector)]@

This algebraic formula has [a geometric equivalent](https://linearalgebranotes.com/vectors/dot-product#rule-geometric): $\\mathbf{a} \\cdot \\mathbf{b} = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\cos\\theta$, where $\\theta$ is the angle between the two vectors. The geometric form reveals what the dot product actually measures — how much two vectors align directionally. When the dot product is positive, the vectors point roughly the same way. When it is negative, they point roughly in opposite directions. When it equals zero, the vectors are orthogonal: perpendicular in the geometric sense.

This connection to angles makes the dot product the gateway to projection: decomposing one vector into a component along another and a component perpendicular to it.

@academic[punchline:The dot product turns the angle between two vectors into plain arithmetic on their components.]@`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[The Dot Product](!/linear-algebra/vectors/dot-product) →@`,
    link: '',
  },
  obj8: {
    title: `The Cross Product`,
    content: `Where the dot product takes two vectors and returns a scalar, the [cross product](!/linear-algebra/vectors/cross-product) takes two vectors and returns a new vector. This returned vector is perpendicular to both inputs, giving the cross product a geometric role that the dot product cannot fill: it finds directions orthogonal to a given plane.

The cross product is defined exclusively in $\\mathbb{R}^3$. For vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$:

@academic[formula_callout:Cross Product (Component Form)
$$\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2,\\ a_3b_1 - a_1b_3,\\ a_1b_2 - a_2b_1)$$
/linear-algebra/formulas#cross_product_component_form]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Flipping the sign of the middle component
Writing the middle entry as $a_1b_3 - a_3b_1$ turns $(1, 2, 3) \\times (4, 5, 6)$ into $(-3, -6, -3)$, which is not perpendicular to $(1, 2, 3)$. The middle entry is $a_3b_1 - a_1b_3 = 12 - 6 = 6$, so the product is $(-3, 6, -3)$.
[Read more](!#pitfall-flipping-the-sign-of-the-middle-component)]@

The magnitude $\\|\\mathbf{a} \\times \\mathbf{b}\\| = \\|\\mathbf{a}\\|\\|\\mathbf{b}\\|\\sin\\theta$ equals [the area of the parallelogram that the two vectors span](https://linearalgebranotes.com/vectors/cross-product#rule-length). The direction is determined by the right-hand rule, which introduces the concept of orientation — a handedness to three-dimensional space that has no analogue in the dot product. Unlike most operations encountered so far, the cross product is anti-commutative: swapping the order of the inputs reverses the direction of the result.`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[The Cross Product](!/linear-algebra/vectors/cross-product) →@`,
    link: '',
  },
  obj9: {
    title: `Linear Combinations`,
    content: `Every operation covered so far — addition, subtraction, scalar multiplication — is a special case of a single unifying idea: the [linear combination](!/linear-algebra/vectors/linear-combinations). Given vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\ldots, \\mathbf{v}_k$ and scalars $c_1, c_2, \\ldots, c_k$, the expression

@academic[formula_callout:Linear Combination
$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$$
/linear-algebra/formulas#linear_combination]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

is a linear combination of those vectors. Adding two vectors is the special case where $k = 2$ and both scalars equal $1$. Scalar multiplication is the case $k = 1$.`,
    afterCases: `The set of all possible linear combinations of a given collection of vectors is called the span of that collection. The span of a single nonzero vector is a line through the origin. The span of two non-parallel vectors [is a plane](https://linearalgebranotes.com/vectors/span#intuition). The span of three non-coplanar vectors in $\\mathbb{R}^3$ fills the entire space. [Asking whether a particular vector lies in the span](https://calculatematrix.com/vector-calculators/linear-combination#span) of a given set turns out to be equivalent to asking whether a certain [system of equations](!/linear-algebra/linear-systems) has a solution — a connection that links vectors directly to the machinery of matrices and row reduction.

Linear combinations also set the stage for two concepts developed in the [vector spaces](!/linear-algebra/vector-spaces) section: linear independence, which identifies when no vector in a set is redundant, and basis, which captures the minimal spanning set needed to reach every point in a space.

@academic[punchline:Every vector built by scaling and adding lies in the span, and testing membership means solving a linear system.]@`,
    before: ``,
    after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Linear Combinations](!/linear-algebra/vectors/linear-combinations) →@`,
    link: '',
  },
  obj10: {
    title: `Summary: All Vector Operations at a Glance`,
    content: `This summary lists the seven vector operations of the page, one per row. Each row names the operation, gives its formula and says what it takes in and what it returns, with a line under the name on its geometric meaning and a link to the section that explains it.

Addition, subtraction and scalar multiplication work component by component and return a vector of the same size. The magnitude turns one vector into a length, the dot product turns two vectors into a single number, and the cross product, defined only in three dimensions, returns a vector perpendicular to both. The linear combination closes the list as the idea behind all of them.`,
    formulaSheetAfter: `Before using an operation, check what it returns. Sums, differences, scalar multiples and cross products are vectors, while the magnitude and the dot product are plain numbers, and mixing the two up is behind many wrong answers with vectors.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Three slips come up again and again when these operations are first met. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip combines vectors with the wrong rule. Lengths do not add, a dot product is a single number, and the middle component of $\\mathbf{a} \\times \\mathbf{b}$ is $a_3b_1 - a_1b_3$. Drawing the vectors tip-to-tail, dotting a vector with itself, or checking that a cross product is perpendicular to both inputs catches each slip.`,
    link: '',
  },
};

 const introContent = {
   id: `intro`,
  title: `Where Algebra Meets Geometry`,
  content: `A vector captures two pieces of information in a single mathematical object: how far and which way. This dual nature — part algebraic, part geometric — makes vectors the natural language for describing anything that requires both a size and an orientation. In $\\mathbb{R}^2$ and $\\mathbb{R}^3$, vectors are arrows that can be drawn, measured, and rotated. In $\\mathbb{R}^n$, they generalize beyond visual intuition into ordered lists of numbers that still obey the same algebraic rules. This section develops vectors from the ground up: what they are, how they behave, and the operations that give them structure.

For step-by-step results on your own numbers, use the [vector](https://calculatematrix.com/vector-calculators) calculators on CalculateMatrix.`,
};

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Vectors",
    "description": "Learn vectors in linear algebra: definition, notation, types (unit, zero, position), operations (addition, scalar multiplication), magnitude, dot product, cross product, and linear combinations.",
    "url": "https://www.learnmathclass.com/linear-algebra/vectors",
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
      "name": "Vectors"
    },
    "teaches": [
      "Vector definition and components",
      "Vector notation and standard basis",
      "Types of vectors: zero, unit, position, free",
      "Basic operations: addition, subtraction, scalar multiplication",
      "Magnitude, norm, and distance",
      "Dot product and cross product",
      "Linear combinations and span",
      "Unified comparison of all vector operations by inputs, output, formula, and geometric meaning"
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
        "name": "Vectors",
        "item": "https://www.learnmathclass.com/linear-algebra/vectors"
      }
    ]
  },
}

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Page-theme palette (owner, 2026-09-28): site blue / navy / amber, not the tools' orange-cyan.
  const vaFreeVector = {
    kind: 'copies', vector: [3, 2],
    style: { vector: '#2563EB', negation: '#C0392B', text: '#1E3A5F' },
    svgTitle: 'A vector is fixed by its components, not by where it is drawn',
    tails: [[0, 0], [4, 3], [6, 0]],
    labels: [['v = (3, 2)', 1.2, 1.55], ['v = (3, 2)', 5.1, 4.55], ['v = (3, 2)', 7.2, 1.6]],
    wrong: { tail: [1, 3], vector: [2, 3], labelAt: [3.3, 5.7], label: ['(2, 3): same length,', 'other direction, not v'] },
    note: 'the copy with its tail at the origin O is the position vector of the point (3, 2)',
    caption: 'same components, same vector, wherever it is drawn',
  };

  const vaCiArrow = {
    kind: 'copies', vector: [3, 2], nx: 5, ny: 4,
    style: { vector: '#2563EB', negation: '#C0392B', text: '#1E3A5F' },
    svgTitle: 'The arrow for v = (3, 2): three across, two up',
    tails: [[1, 1]],
    labels: [['v: 3 across, 2 up', 1.3, 3.4]],
    note: 'length and direction fixed by the arrow',
    caption: 'a vector drawn as an arrow',
  };
  const conceptIntroFigures = {
    arrow: renderVectorArrows(vaCiArrow),
    bothTable: ciBothTable,
  };

  const demoUnits = {
    // Hub page: one unit only. The operations section is the single
    // place a live demo adds more than the summary prose does.
    operations: demoUnitFrame({
      svg: vectorAdditionDiagrams.done,
      caption: 'Addition finished, component by component',
      text: 'Addition, subtraction and scaling all share this shape: the operation is applied to each slot on its own and the slots never talk to each other. That is why addition and subtraction need two vectors of the same length, why scaling acts on a single vector, and why all three return a vector of that same length. See the same run for subtraction on the',
      href: '/linear-algebra/visual-tools/vector-addition',
      linkText: 'vector addition visualizer',
    }),
    freeVector: demoUnitFrame({
      svg: renderVectorArrows(vaFreeVector),
      caption: 'One vector, three places',
      text: 'The three blue arrows start at different points, yet each runs 3 across and 2 up &#8212; the dashed legs show it &#8212; so all three are the single vector v = (3, 2). The one whose tail sits at the origin is the position vector of the point (3, 2). The red arrow is exactly as long as v, but it runs 2 across and 3 up: a different direction, so a different vector.',
    }),
  };


  const vectorTypeTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Five kinds of vector',
    preface: 'Vectors are classified by what is special about them: their size, where they start, or how they compare.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Position rarely matters',
    conclusion: 'A free vector is fixed by magnitude and direction alone; two vectors are equal when their components match, wherever they are drawn.',
    root: { name: 'Types of vectors', sub: '5 kinds' },
    children: [
      { id: 'zero', name: 'Zero', symbol: '$\\mathbf{0}$', items: [
        { label: 'Components', text: 'all $0$' }, { label: 'Role', text: 'no direction; additive identity' } ] },
      { id: 'unit', name: '[Unit](!/linear-algebra/vectors/magnitude)', symbol: '$\\|\\hat{\\mathbf{u}}\\| = 1$', items: [
        { label: 'Role', text: 'pure direction' }, { label: 'Found by', text: 'normalizing' } ] },
      { id: 'pos', name: 'Position', items: [
        { label: 'Tail', text: 'at the origin' }, { label: 'Role', text: 'one-to-one with points' } ] },
      { id: 'free', name: 'Free', items: [
        { label: 'Defined by', text: 'magnitude and direction only' }, { label: 'Role', text: 'unchanged by translation' } ] },
      { id: 'eq', name: 'Equal', items: [
        { label: 'When', text: 'components match' }, { label: 'Position', text: 'irrelevant' } ] },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
  // so only what the overview itself holds: the photo fact box (What Is a
  // Vector), the bold-letter and row/column notation cards with the Maxwell
  // fact box, the slot-by-slot note under Basic Operations, the output column
  // of the summary table, and the cross-product pitfall's perpendicular check.
  const faqQuestions = {
    obj1: {
      question: "Can a vector have millions of components?",
      answer: "Yes. A vector in $\\mathbb{R}^n$ is an ordered list of $n$ real numbers, and nothing limits $n$. A 12-megapixel colour photo stores a red, a green and a blue value for every pixel, so the whole picture is one vector in $\\mathbb{R}^{36{,}000{,}000}$. No arrow can be drawn past three dimensions, but the algebra works exactly the same: dimming the photo to half brightness is multiplying that vector by $\\frac{1}{2}$.",
      sectionId: "1"
    },
    obj2: {
      question: "Why is a whole vector written as one bold letter?",
      answer: "Because one symbol then stands for the whole list of components, so one vector equation says as much as $n$ equations between numbers. In $\\mathbb{R}^3$, $\\mathbf{a} + \\mathbf{b} = \\mathbf{c}$ packs together $a_1 + b_1 = c_1$, $a_2 + b_2 = c_2$ and $a_3 + b_3 = c_3$. The saving is large: Maxwell's theory of electromagnetism filled 20 equations written component by component, and Heaviside's vector notation regrouped it into the four Maxwell's equations known today. By hand, an arrow $\\vec{v}$ replaces the bold.",
      sectionId: "2"
    },
    obj3: {
      question: "Does it matter whether a vector is written as a row or a column?",
      answer: "Not for the vector itself: $(v_1, \\ldots, v_n)$ and the same entries stacked vertically are the same vector, and the two forms are interchangeable in sums, scaling, lengths and products. The shape starts to matter once matrices enter. In a matrix-vector product $A\\mathbf{v}$ the vector must be a column standing to the right of the matrix, and the dot product in matrix form, $\\mathbf{a}^{T}\\mathbf{b}$, is a row times a column.",
      sectionId: "2"
    },
    obj4: {
      question: "What do vector addition, subtraction and scalar multiplication have in common?",
      answer: "All three work component by component: the operation is applied to each slot on its own, and the slots never interact. That is why adding or subtracting needs two vectors of the same length, and why all three return a vector in the same $\\mathbb{R}^n$. All three are also special cases of a linear combination $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k$. The dot and cross products break this pattern on purpose: both mix the components together.",
      sectionId: "5"
    },
    obj5: {
      question: "Which vector operations give a number instead of a vector?",
      answer: "Two of them: the magnitude $\\|\\mathbf{v}\\|$, which is never negative, and the dot product $\\mathbf{a} \\cdot \\mathbf{b}$, which can be positive, negative or zero. Addition, subtraction, scalar multiplication and linear combinations return a vector, and so does the cross product, though it exists only in $\\mathbb{R}^3$. A common slip is stopping the dot product after the multiplications: $(1, 2, 3) \\cdot (4, -5, 6)$ is $4 - 10 + 18 = 12$, not the vector $(4, -10, 18)$.",
      sectionId: "10"
    },
    obj6: {
      question: "How can you check a cross product answer?",
      answer: "Dot the result with both inputs: each dot product must be $0$, because $\\mathbf{a} \\times \\mathbf{b}$ is perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$. For $(1, 2, 3) \\times (4, 5, 6) = (-3, 6, -3)$ the checks give $-3 + 12 - 9 = 0$ and $-12 + 30 - 18 = 0$. The usual error is in the middle component, which is $a_3b_1 - a_1b_3$; writing $a_1b_3 - a_3b_1$ gives $(-3, -6, -3)$, whose dot product with $(1, 2, 3)$ is $-24$.",
      sectionId: "pitfalls"
    }
  }

  // MistakeFix batch 24, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-the-lengths', name: `Adding the lengths`, errorAt: 1,
        what: `The length of a sum is found by adding the lengths of the two vectors, as if magnitudes combined the way the vectors do.`,
        wrong: [`For $\\mathbf{a} = (3, 0)$ and $\\mathbf{b} = (0, 4)$,`, `$$\\|\\mathbf{a} + \\mathbf{b}\\| = \\|\\mathbf{a}\\| + \\|\\mathbf{b}\\| = 3 + 4 = 7$$`],
        right: [`For $\\mathbf{a} = (3, 0)$ and $\\mathbf{b} = (0, 4)$,`, `Add the vectors first, then take the length.`, `$$\\mathbf{a} + \\mathbf{b} = (3, 4),$$
$$\\|\\mathbf{a} + \\mathbf{b}\\| = \\sqrt{9 + 16} = 5$$`, `The triangle inequality only promises $5 \\leq 7$. The two sides are equal only when one vector is a non-negative multiple of the other.`],
        why: `For numbers of the same sign, $|x + y| = |x| + |y|$, and the same habit is carried over to vectors that point in different directions.`,
        check: `Draw the two vectors tip-to-tail. Here they form the legs of a $3$–$4$–$5$ right triangle, and the sum is the hypotenuse, shorter than the two legs together.` },
      { id: 'keeping-the-products-as-a-vector', name: `Keeping the products as a vector`, errorAt: 0,
        what: `The dot product is computed by multiplying corresponding components, and the work stops there, leaving a vector instead of a number.`,
        wrong: [`$$(1, 2, 3) \\cdot (4, -5, 6) = (4, -10, 18)$$`],
        right: [`The products are added.`, `$$(1, 2, 3) \\cdot (4, -5, 6)$$
$$= 4 - 10 + 18 = 12$$`],
        why: `Addition, subtraction and scalar multiplication all work slot by slot and return a vector, so the first step of the dot product looks like one more operation of the same kind.`,
        check: `The dot product is always a single number. Dotting a vector with itself must give its squared length: $(1, 2, 3) \\cdot (1, 2, 3) = 1 + 4 + 9 = 14 = \\|(1, 2, 3)\\|^2$.` },
      { id: 'flipping-the-sign-of-the-middle-component', name: `Flipping the sign of the middle component`, errorAt: 1,
        what: `The middle component of the cross product is written as $a_1b_3 - a_3b_1$ instead of $a_3b_1 - a_1b_3$. In the determinant layout with $\\mathbf{i}$, $\\mathbf{j}$, $\\mathbf{k}$, this is the minus sign in front of the $\\mathbf{j}$ term being dropped.`,
        wrong: [`For $\\mathbf{a} = (1, 2, 3)$ and $\\mathbf{b} = (4, 5, 6)$,`, `Component by component,
$$\\text{first: } 2 \\cdot 6 - 3 \\cdot 5 = -3$$
$$\\text{middle: } 1 \\cdot 6 - 3 \\cdot 4 = -6$$
$$\\text{last: } 1 \\cdot 5 - 2 \\cdot 4 = -3$$
$$\\mathbf{a} \\times \\mathbf{b} = (-3, -6, -3)$$`],
        right: [`For $\\mathbf{a} = (1, 2, 3)$ and $\\mathbf{b} = (4, 5, 6)$,`, `Component by component,
$$\\text{first: } 2 \\cdot 6 - 3 \\cdot 5 = -3$$
$$\\text{middle: } 3 \\cdot 4 - 1 \\cdot 6 = 6$$
$$\\text{last: } 1 \\cdot 5 - 2 \\cdot 4 = -3$$
$$\\mathbf{a} \\times \\mathbf{b} = (-3, 6, -3)$$`],
        why: `The first and third components open with the smaller index on $\\mathbf{a}$, $a_2b_3$ and $a_1b_2$, and the middle one is written the same way, opening with $a_1b_3$. The components actually follow the cyclic order $1 \\to 2 \\to 3 \\to 1$, which puts $a_3b_1$ first in the middle.`,
        check: `The result must be perpendicular to both inputs. $(-3, 6, -3) \\cdot (1, 2, 3) = -3 + 12 - 9 = 0$ and $(-3, 6, -3) \\cdot (4, 5, 6) = -12 + 30 - 18 = 0$. The wrong answer gives $(-3, -6, -3) \\cdot (1, 2, 3) = -24$, not $0$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Operation', kind: 'name' },
      { key: 'formula', label: 'Formula', kind: 'formula' },
      { key: 'io', label: 'Takes and gives' },
    ],
    rows: [
      { name: 'Vector addition', formula: '$\\mathbf{v} + \\mathbf{w} = (v_1 + w_1, \\ldots, v_n + w_n)$', io: 'two vectors in $\\mathbb{R}^n$, giving a vector in $\\mathbb{R}^n$',
        sub: 'Drawn tip to tail, the sum is the diagonal of the parallelogram the two arrows make, as [basic vector operations](!#5) shows.' },
      { name: 'Vector subtraction', formula: '$\\mathbf{v} - \\mathbf{w} = \\mathbf{v} + (-\\mathbf{w})$', io: 'two vectors in $\\mathbb{R}^n$, giving a vector in $\\mathbb{R}^n$',
        sub: 'The difference runs from the tip of $\\mathbf{w}$ to the tip of $\\mathbf{v}$, as the part on subtraction in [basic vector operations](!#5) explains.' },
      { name: 'Scalar multiplication', formula: '$c\\mathbf{v} = (cv_1, \\ldots, cv_n)$', io: 'a scalar $c$ and a vector, giving a vector in $\\mathbb{R}^n$',
        sub: 'Stretches or compresses the arrow and reverses its direction when $c < 0$, from [basic vector operations](!#5).' },
      { name: 'Magnitude (norm)', formula: '$\\|\\mathbf{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}$', io: 'one vector in $\\mathbb{R}^n$, giving a non-negative scalar',
        sub: 'The length of the arrow, which is its distance from the origin; see [magnitude and the norm](!#6).' },
      { name: 'Dot product', formula: '$\\displaystyle \\mathbf{v} \\cdot \\mathbf{w} = \\sum v_i w_i = \\|\\mathbf{v}\\|\\|\\mathbf{w}\\| \\cos\\theta$', io: 'two vectors in $\\mathbb{R}^n$, giving a scalar',
        sub: 'Measures how closely two directions agree, and equals 0 exactly when the vectors are orthogonal, as [the dot product](!#7) shows.' },
      { name: 'Cross product', formula: '$\\mathbf{v} \\times \\mathbf{w} = (v_2w_3 - v_3w_2,\\ v_3w_1 - v_1w_3,\\ v_1w_2 - v_2w_1)$', io: 'two vectors in $\\mathbb{R}^3$ only, giving a vector in $\\mathbb{R}^3$',
        sub: 'Perpendicular to both inputs, with a length equal to the area of their parallelogram; see [the cross product](!#8).' },
      { name: 'Linear combination', formula: '$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$', io: '$k$ vectors and $k$ scalars, giving a vector',
        sub: 'The idea that unifies the other operations; the set of all such combinations is the span, as [linear combinations](!#9) explains.' },
    ],
  };

  // SpecialCases 2026-11-09: "Earlier operations as linear combinations" (substitute), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k$' },
    cases: [
      { when: '$k = 2,\\ c_1 = c_2 = 1$', result: '$\\mathbf{v}_1 + \\mathbf{v}_2$', name: 'Vector addition',
        text: 'Adding two vectors is the special case where $k = 2$ and both scalars equal $1$.' },
      { when: '$k = 1$', result: '$c_1\\mathbf{v}_1$', name: 'Scalar multiplication',
        text: 'Scalar multiplication is the case $k = 1$.' },
    ],
  };

   return {
  props: {
    specialCasesData,
    formulaSummaryData,
    pitfallData,
    faqQuestions,
    vectorTypeTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Vectors: Definition, Operations & Products | Learn Math Class",
      description: "Learn vectors in linear algebra: definition, notation, types (unit, zero, position), operations (addition, scalar multiplication), magnitude, dot product, cross product, and linear combinations.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/vectors",
      name: "Vectors"
    },
  }
}
   }
export default function VectorsPage({ specialCasesData, formulaSummaryData, pitfallData,vectorTypeTree, seoData, sectionsContent, introContent, obj3Table, summaryTable, schemas, demoUnits, conceptIntroFigures, faqQuestions}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to describe a displacement: draw an arrow, whose length is how far and whose direction is which way.`,
        content: [
          `At its core, a vector is a mathematical object defined by two attributes: a magnitude (a non-negative number representing size) and a direction (an orientation in space). A scalar, by contrast, is fully specified by a single number — temperature, mass, or area require no directional component. A vector demands both.`,
          `Geometrically, a vector appears as a directed line segment: an arrow drawn from an initial point to a terminal point. The arrow's length encodes the magnitude, and the way it points encodes the direction. [Two arrows that share the same length and orientation represent the same vector](https://linearalgebranotes.com/vectors/vector#intuition), regardless of where in space they are positioned. This is the concept of a free vector — identity is determined entirely by magnitude and direction, never by location.`,
        ],
        visual: ciSvg('arrow'),
      },
      {
        id: 'second',
        lead: `Another way: list how far it goes along each axis.`,
        content: [
          `"Three across, two up" is just the pair of numbers $(3, 2)$ — no drawing needed. In three dimensions the list has three numbers; in general it has $n$.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Arrows drawn in different places all turn into the same pair of numbers, (3, 2).`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: the numbers are exactly the arrow's movement along each axis, and nothing else.`,
        content: [
          `Subtracting the tail from the tip gives the across and up amounts, so every arrow produces a list of numbers; walking those amounts from any starting point draws the arrow back. Where the arrow starts never enters — which is why the three arrows above are one vector.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [vector](!/linear-algebra/definitions#vector) in $\\mathbb{R}^n$ is an ordered list of $n$ real numbers, its components; drawn in the plane or in space, it is an arrow with a length and a direction.`,
        formula: [
          `Algebraically, a vector in $\\mathbb{R}^n$ is an ordered $n$-tuple of real numbers:`,
          `@academic[formula_callout:Vector Component Form
$$\\mathbf{v} = (v_1, v_2, \\ldots, v_n)$$
/linear-algebra/formulas#vector_component_form]@`,
          `@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@`,
        ],
        footer: `So $\\mathbf{v} = (3, 2)$ is the arrow "three across, two up", wherever it is drawn.`,
      },
      {
        id: 'kind',
        lead: `A vector is one object with two faces: a size-and-direction arrow and a list of components.`,
        content: [
          `Each entry $v_i$ is called a component. In $\\mathbb{R}^2$, a vector has two components and can be plotted on a coordinate plane. In $\\mathbb{R}^3$, three components place it in three-dimensional space. For $n > 3$, direct visualization is no longer possible, but the algebraic framework continues to function identically. The components of a vector encode both its magnitude and its direction numerically, linking the geometric and algebraic viewpoints into a single coherent object.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to use: arrows to see, numbers to compute — and only numbers beyond three dimensions.`,
        content: `In the plane and in space, arrows show at a glance what addition or scaling does. Past three dimensions no arrow can be drawn, but the list of components works exactly the same way. The [notation](!/linear-algebra/vectors#2) section shows the ways of writing both.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, types of vectors, their properties, the basic operations, magnitude, the dot and cross products, and linear combinations.`,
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
          <NotationSection
            key={'notation-obj2'}
            title={sectionsContent.obj2.title}
            lead={sectionsContent.obj2.lead}
            inherited={sectionsContent.obj2.inherited}
            entries={sectionsContent.obj2.entries}
            symbolsHref={sectionsContent.obj2.symbolsHref}
            symbolsLabel={sectionsContent.obj2.symbolsLabel}
            parentHref={sectionsContent.obj2.parentHref}
            parentLabel={sectionsContent.obj2.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={laVectorsNotationSheet}
            current={'/linear-algebra/vectors'}
          />,
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-freeVector'} dangerouslySetInnerHTML={{ __html: demoUnits.freeVector }} />,
          `Moving an arrow never changes the vector it represents; changing a component always does.`,
          <DiagramFrame
            key={'feature-matrix-vectors-types-vectors-matrix'}
            id="vectors-types-vectors-matrix"
            title="Types of Vectors"
            source="/linear-algebra/vectors"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj3-diagram'}
            id="vector-types-tree"
            title="Types of vectors"
            source="/linear-algebra/vectors"
          >
            <TopDownTree data={vectorTypeTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-operations'} dangerouslySetInnerHTML={{ __html: demoUnits.operations }} />,
          `The products that follow break this pattern deliberately — both of them mix components together rather than keeping them apart.`,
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
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'special-cases-linear-combination-special-cases'}
            id="linear-combination-special-cases"
            title="Earlier operations as linear combinations"
            source="/linear-algebra/vectors"
            related={false}
            before={"Each card fixes the number of vectors $k$, and the scalars where needed, and shows which earlier operation the combination becomes."}
            after={"Addition and scalar multiplication are both linear combinations; only $k$ and the scalars are fixed in advance."}
          >
            <SpecialCases data={specialCasesData} variant="substitute" />
          </DiagramFrame>,
          sectionsContent.obj9.afterCases,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'formula-summary'}
            id="vector-operation-formula-summary"
            title="Vector operations"
            source="/linear-algebra/vectors"
            related={{ href: '/linear-algebra/formulas', label: 'All linear algebra formulas' }}
            after={sectionsContent.obj10.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-mistakes'}
            id="vector-pitfalls"
            title="Common pitfalls with vectors"
            source="/linear-algebra/vectors"
            after={sectionsContent.obj11.after}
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
        title:`Vectors FAQ`,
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
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    // {
    //     id:'1',
    //     title:sectionsContent.obj1.title,
    //     link:sectionsContent.obj1.link,
    //     content:[
    //       sectionsContent.obj1.content,
    //     ]
    // },
    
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Vectors</h1>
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