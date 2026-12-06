// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords = [
//   "trigonometric form complex numbers",
//   "polar form complex numbers",
//   "modulus of complex number",
//   "argument of complex number",
//   "principal argument",
//   "cis notation",
//   "complex number angle",
//   "convert algebraic to trigonometric",
//   "convert polar to rectangular",
//   "complex multiplication polar form",
//   "complex division polar form",
//   "r cis theta",
//   "argument quadrant",
//   "atan2 complex numbers",
//   "polar coordinates complex plane"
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

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj5 — aggregation: argument formula by quadrant
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
//       <th style="${tableHeaders.aggregation}">Signs of (a, b)</th>
//       <th style="${tableHeaders.aggregation}">Argument formula (principal arg in (−π, π])</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0, &nbsp; b &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; 0, &nbsp; b &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a) + π</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; 0, &nbsp; b &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a) − π</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV</td>
//       <td style="padding: 12px 15px; color: #34495e;">a &gt; 0, &nbsp; b &lt; 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">θ = arctan(b ⁄ a) &nbsp; (result is negative)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj6 — aggregation: arguments for axis-aligned complex numbers
// const obj6Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Position</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Argument (radians)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Argument (degrees)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive real axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a, &nbsp; a &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0°</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive imaginary axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = bi, &nbsp; b &gt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">90°</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative real axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a, &nbsp; a &lt; 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">180°</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Negative imaginary axis</td>
//       <td style="padding: 12px 15px; color: #34495e;">z = bi, &nbsp; b &lt; 0</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−π ⁄ 2 &nbsp; (or 3π ⁄ 2)</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−90° &nbsp; (or 270°)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj11 — summary: comprehensive formula reference card
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Quantity / operation</th>
//       <th style="${tableHeaders.summary}">Formula</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus &nbsp; r = |z|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = √(a² + b²)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = b ⁄ a, &nbsp; with quadrant adjustment (or atan2(b, a))</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric form</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = r(cos θ + i sin θ) = r cis θ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic → trigonometric</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = √(a² + b²); &nbsp; θ from quadrant of (a, b)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric → algebraic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = r cos θ, &nbsp; b = r sin θ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication &nbsp; z<sub>1</sub> · z<sub>2</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> cis(θ<sub>1</sub> + θ<sub>2</sub>) &nbsp; — multiply moduli, add arguments</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Division &nbsp; z<sub>1</sub> ⁄ z<sub>2</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(r<sub>1</sub> ⁄ r<sub>2</sub>) cis(θ<sub>1</sub> − θ<sub>2</sub>) &nbsp; — divide moduli, subtract arguments</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/complex-numbers/exponential-form" style="${linkStyle}">Exponential equivalent</a></td>
//       <td style="padding: 12px 15px; color: #34495e;">r cis θ = re<sup>iθ</sup> &nbsp; (Euler's formula)</td>
//     </tr>
//   </tbody>
// </table>
// `

// //     const sectionsContent={

// //       obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
// // - [Modulus](!/complex-numbers/definitions#modulus) — the radius $r = |z|$
// // - [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ determining direction
// // - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the rectangular counterpart $a + bi$
// // - [Exponential Form](!/complex-numbers/definitions#exponential_form) — the compact equivalent $re^{i\\theta}$`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
// //   link: '',
// // },

  
// //     obj1: {
// //   title: `Why a New Representation?`,
// //   content: `Computing $(1 + i)^{10}$ in algebraic form requires expanding a binomial to the tenth power — dozens of terms, careful bookkeeping, and ample opportunity for error. The trigonometric form reduces this calculation to a few seconds of mental arithmetic.

// // The key insight comes from the [geometric representation](!/complex-numbers/geometric-representation) of complex numbers. Every complex number corresponds to a point in the plane, and every point can be described two ways: by its Cartesian coordinates $(a, b)$ or by its polar coordinates $(r, \\theta)$. The algebraic form uses Cartesian coordinates. The trigonometric form uses polar coordinates.

// // Two parameters define a complex number in this representation:

// // - **Modulus** ($r$): The distance from the origin to the point, identical to the [absolute value](!/complex-numbers/absolute-value) $|z|$.

// // - **Argument** ($\\theta$): The angle formed between the positive real axis and the line segment connecting the origin to the point.

// // This shift from rectangular to polar thinking unlocks powerful computational shortcuts. Multiplication becomes rotation combined with scaling. Division becomes counter-rotation combined with shrinking. Powers and roots reduce to simple arithmetic on the modulus and argument.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
  
  

// //     obj2: {
// //   title: `Modulus (Radius)`,
// //   content: `The modulus of a complex number $z = a + bi$ measures its distance from the origin in the complex plane. This quantity is computed using the Pythagorean theorem:

// // $$r = |z| = \\sqrt{a^2 + b^2}$$

// // The modulus is always a non-negative real number. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$ is the sole complex number with zero modulus.

// // ## Examples

// // For $z = 3 + 4i$:
// // $$r = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$

// // For $z = -2 + 2i$:
// // $$r = \\sqrt{(-2)^2 + 2^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$$

// // For $z = -5i$:
// // $$r = \\sqrt{0^2 + (-5)^2} = \\sqrt{25} = 5$$

// // The modulus represents the "size" of a complex number without regard to its direction. Two numbers with the same modulus lie on a circle of radius $r$ centered at the origin.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
   

// //     obj3: {
// //   title: `Argument (Angle)`,
// //   content: `The argument of a complex number $z$ is the angle $\\theta$ measured from the positive real axis to the line segment connecting the origin to $z$. By convention, angles measured counterclockwise are positive, and angles measured clockwise are negative.

// // The notation $\\arg(z) = \\theta$ denotes the argument of $z$. Arguments are typically expressed in radians, though degrees appear in elementary contexts.

// // ## Finding the Argument

// // For $z = a + bi$ with $a \\neq 0$, the tangent of the argument satisfies:

// // $$\\tan\\theta = \\frac{b}{a}$$

// // However, the arctangent function alone does not determine $\\theta$ uniquely. The equation $\\tan\\theta = \\frac{b}{a}$ has solutions in two quadrants, so you must identify which quadrant contains $z$ and select the appropriate angle.

// // ## The Argument Is Not Unique

// // Adding any integer multiple of $2\\pi$ to an argument produces another valid argument for the same complex number. If $\\theta$ is an argument of $z$, then so is $\\theta + 2\\pi k$ for any integer $k$. The number $z = 1 + i$ has argument $\\frac{\\pi}{4}$, but also $\\frac{\\pi}{4} + 2\\pi = \\frac{9\\pi}{4}$, and $\\frac{\\pi}{4} - 2\\pi = -\\frac{7\\pi}{4}$, and infinitely many others.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj4:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj4: {
// //   title: `The Principal Argument`,
// //   content: `To avoid ambiguity, mathematicians define a unique representative called the principal argument. The principal argument of $z$, denoted $\\text{Arg}(z)$ with a capital A, is the unique argument lying in a specified standard interval.

// // Two conventions exist:

// // - **Convention 1:** $\\text{Arg}(z) \\in (-\\pi, \\pi]$

// // - **Convention 2:** $\\text{Arg}(z) \\in [0, 2\\pi)$

// // The first convention is more common in advanced mathematics. Under this convention, arguments range from just above $-\\pi$ (pointing almost directly left, slightly below the axis) through $\\pi$ (pointing directly left).

// // ## Examples Using $(-\\pi, \\pi]$

// // For $z = 1$ (positive real): $\\text{Arg}(z) = 0$

// // For $z = i$ (positive imaginary): $\\text{Arg}(z) = \\frac{\\pi}{2}$

// // For $z = -1$ (negative real): $\\text{Arg}(z) = \\pi$

// // For $z = -i$ (negative imaginary): $\\text{Arg}(z) = -\\frac{\\pi}{2}$

// // For $z = 1 + i$ (first quadrant): $\\text{Arg}(z) = \\frac{\\pi}{4}$

// // For $z = -1 - i$ (third quadrant): $\\text{Arg}(z) = -\\frac{3\\pi}{4}$

// // The principal argument provides a canonical choice when a unique angle is required.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj5:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj5: {
// //   title: `Quadrant Considerations`,
// //   content: `The formula $\\theta = \\arctan(b/a)$ returns values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, which covers only the right half of the plane. For complex numbers in the left half-plane, adjustments are necessary.

// // ## Quadrant I: $a > 0$, $b > 0$

// // The arctangent gives the correct angle directly:
// // $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// // ## Quadrant II: $a < 0$, $b > 0$

// // Add $\\pi$ to the arctangent result:
// // $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) + \\pi$$

// // ## Quadrant III: $a < 0$, $b < 0$

// // Subtract $\\pi$ from the arctangent result (for principal argument in $(-\\pi, \\pi]$):
// // $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) - \\pi$$

// // ## Quadrant IV: $a > 0$, $b < 0$

// // The arctangent gives the correct angle directly (it will be negative):
// // $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// // ## Alternative: The atan2 Function

// // Many calculators and programming languages provide $\\text{atan2}(b, a)$, which automatically handles quadrant adjustment and returns the principal argument directly.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj6:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj6: {
// //   title: `Special Angles on the Axes`,
// //   content: `When a complex number lies on one of the coordinate axes, the argument takes a standard value that requires no calculation.

// // ## Positive Real Axis

// // For $z = a$ where $a > 0$:
// // $$\\theta = 0$$

// // The number points directly to the right.

// // ## Positive Imaginary Axis

// // For $z = bi$ where $b > 0$:
// // $$\\theta = \\frac{\\pi}{2} \\quad (90°)$$

// // The number points directly upward.

// // ## Negative Real Axis

// // For $z = a$ where $a < 0$:
// // $$\\theta = \\pi \\quad (180°)$$

// // The number points directly to the left.

// // ## Negative Imaginary Axis

// // For $z = bi$ where $b < 0$:
// // $$\\theta = -\\frac{\\pi}{2} \\quad (-90°) \\quad \\text{or equivalently} \\quad \\frac{3\\pi}{2} \\quad (270°)$$

// // The number points directly downward. Which value you use depends on your chosen interval for the principal argument.

// // ## The Origin

// // For $z = 0$, the argument is undefined. A point at the origin has no direction from itself.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj7:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj7: {
// //   title: `The Trigonometric Form`,
// //   content: `With modulus $r$ and argument $\\theta$ defined, the trigonometric form expresses a complex number as:

// // $$z = r(\\cos\\theta + i\\sin\\theta)$$

// // This formula encodes the relationship between polar and Cartesian coordinates. The real part is $a = r\\cos\\theta$ and the imaginary part is $b = r\\sin\\theta$.

// // ## The cis Notation

// // Because the combination $\\cos\\theta + i\\sin\\theta$ appears constantly, an abbreviated notation exists:

// // $$\\text{cis}\\,\\theta = \\cos\\theta + i\\sin\\theta$$

// // Using this shorthand, the trigonometric form becomes:

// // $$z = r\\,\\text{cis}\\,\\theta$$

// // The notation "cis" stands for "cosine + i sine." It appears frequently in precalculus and engineering contexts.

// // ## Connection to Exponential Form

// // The trigonometric form leads directly to the [exponential form](!/complex-numbers/exponential-form) through Euler's formula:

// // $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$

// // This identity shows that $\\text{cis}\\,\\theta = e^{i\\theta}$, so the trigonometric and exponential forms are two notations for the same representation.`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj8:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj8: {
// //   title: `Converting Algebraic to Trigonometric`,
// //   content: `To convert $z = a + bi$ into trigonometric form $z = r\\,\\text{cis}\\,\\theta$:

// // **Step 1:** Calculate the modulus.
// // $$r = \\sqrt{a^2 + b^2}$$

// // **Step 2:** Determine the argument using $\\tan\\theta = \\frac{b}{a}$ with appropriate quadrant adjustment.

// // **Step 3:** Write the result as $z = r\\,\\text{cis}\\,\\theta$ or $z = r(\\cos\\theta + i\\sin\\theta)$.

// // ## Example 1: Convert $z = 1 + \\sqrt{3}i$

// // Step 1: $r = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$

// // Step 2: $\\tan\\theta = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$. Since $a > 0$ and $b > 0$ (first quadrant), $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

// // Step 3: $z = 2\\,\\text{cis}\\,\\frac{\\pi}{3}$

// // ## Example 2: Convert $z = -3 - 3i$

// // Step 1: $r = \\sqrt{(-3)^2 + (-3)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2}$

// // Step 2: $\\tan\\theta = \\frac{-3}{-3} = 1$. Since $a < 0$ and $b < 0$ (third quadrant), $\\theta = \\arctan(1) - \\pi = \\frac{\\pi}{4} - \\pi = -\\frac{3\\pi}{4}$.

// // Step 3: $z = 3\\sqrt{2}\\,\\text{cis}\\left(-\\frac{3\\pi}{4}\\right)$`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj9:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj9: {
// //   title: `Converting Trigonometric to Algebraic`,
// //   content: `To convert $z = r\\,\\text{cis}\\,\\theta$ into algebraic form $z = a + bi$:

// // **Step 1:** Calculate the real part.
// // $$a = r\\cos\\theta$$

// // **Step 2:** Calculate the imaginary part.
// // $$b = r\\sin\\theta$$

// // **Step 3:** Write the result as $z = a + bi$.

// // ## Example 1: Convert $z = 4\\,\\text{cis}\\,60°$

// // Step 1: $a = 4\\cos 60° = 4 \\cdot \\frac{1}{2} = 2$

// // Step 2: $b = 4\\sin 60° = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$

// // Step 3: $z = 2 + 2\\sqrt{3}i$

// // ## Example 2: Convert $z = 5\\,\\text{cis}\\,\\frac{3\\pi}{2}$

// // Step 1: $a = 5\\cos\\frac{3\\pi}{2} = 5 \\cdot 0 = 0$

// // Step 2: $b = 5\\sin\\frac{3\\pi}{2} = 5 \\cdot (-1) = -5$

// // Step 3: $z = 0 + (-5)i = -5i$

// // ## Example 3: Convert $z = 2\\,\\text{cis}\\,\\frac{5\\pi}{6}$

// // Step 1: $a = 2\\cos\\frac{5\\pi}{6} = 2 \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\sqrt{3}$

// // Step 2: $b = 2\\sin\\frac{5\\pi}{6} = 2 \\cdot \\frac{1}{2} = 1$

// // Step 3: $z = -\\sqrt{3} + i$`,
// //   before: ``,
// //   after: ``,
// //   link: '',
// // },
// //     // obj10:{
// //     //   title:``,
// //     //   content:``,
// //     //   before:``,
// //     //   after:``,
// //     //   link:'',
  
// //     // },

// //     obj10: {
// //   title: `Multiplication and Division in Trigonometric Form`,
// //   content: `The trigonometric form reveals that [multiplication](!/complex-numbers/operations) of complex numbers combines rotation with scaling, while division reverses both operations.

// // ## Multiplication Rule

// // For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$:

// // $$z_1 \\cdot z_2 = r_1 r_2\\,\\text{cis}(\\theta_1 + \\theta_2)$$

// // Multiply the moduli and add the arguments. Geometrically, multiplying by $z_2$ scales distances by $r_2$ and rotates by angle $\\theta_2$.

// // ## Division Rule

// // For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$ with $z_2 \\neq 0$:

// // $$\\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\,\\text{cis}(\\theta_1 - \\theta_2)$$

// // Divide the moduli and subtract the arguments.

// // ## Example: Multiplication

// // Let $z_1 = 2\\,\\text{cis}\\,30°$ and $z_2 = 3\\,\\text{cis}\\,45°$.

// // $$z_1 \\cdot z_2 = (2)(3)\\,\\text{cis}(30° + 45°) = 6\\,\\text{cis}\\,75°$$

// // ## Example: Division

// // Let $z_1 = 10\\,\\text{cis}\\,\\frac{2\\pi}{3}$ and $z_2 = 2\\,\\text{cis}\\,\\frac{\\pi}{6}$.

// // $$\\frac{z_1}{z_2} = \\frac{10}{2}\\,\\text{cis}\\left(\\frac{2\\pi}{3} - \\frac{\\pi}{6}\\right) = 5\\,\\text{cis}\\,\\frac{\\pi}{2}$$

// // These formulas extend naturally to [De Moivre's theorem](!/complex-numbers/demoivre-theorem), which handles powers and roots with equal elegance.`,
// //   before: ``,
// //   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[De Moivre's Theorem](!/complex-numbers/demoivre-theorem) →@`,
// //   link: '',
// // },
// //     obj11:{
// //       title:`Trigonometric Form at a Glance`,
// //       content:`The quantities and operations covered in the sections above collect into a single reference card. Each row gives a quantity or operation and its formula in trigonometric form — useful as a study summary and as a quick lookup when computing modulus, argument, conversions, products, or quotients.`,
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




// // formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj3, obj7, obj10 ×2)
// const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
// - [Modulus](!/complex-numbers/definitions#modulus) — the radius $r = |z|$
// - [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ determining direction
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the rectangular counterpart $a + bi$
// - [Exponential Form](!/complex-numbers/definitions#exponential_form) — the compact equivalent $re^{i\\theta}$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

  
//     obj1: {
//   title: `Why a New Representation?`,
//   content: `Computing $(1 + i)^{10}$ in algebraic form requires expanding a binomial to the tenth power — dozens of terms, careful bookkeeping, and ample opportunity for error. The trigonometric form reduces this calculation to a few seconds of mental arithmetic.

// The key insight comes from the [geometric representation](!/complex-numbers/geometric-representation) of complex numbers. Every complex number corresponds to a point in the plane, and every point can be described two ways: by its Cartesian coordinates $(a, b)$ or by its polar coordinates $(r, \\theta)$. The algebraic form uses Cartesian coordinates. The trigonometric form uses polar coordinates.

// Two parameters define a complex number in this representation:

// - **Modulus** ($r$): The distance from the origin to the point, identical to the [absolute value](!/complex-numbers/absolute-value) $|z|$.

// - **Argument** ($\\theta$): The angle formed between the positive real axis and the line segment connecting the origin to the point.

// This shift from rectangular to polar thinking unlocks powerful computational shortcuts. Multiplication becomes rotation combined with scaling. Division becomes counter-rotation combined with shrinking. Powers and roots reduce to simple arithmetic on the modulus and argument.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
  
  

//     obj2: {
//   title: `Modulus (Radius)`,
//   content: `The modulus of a complex number $z = a + bi$ measures its distance from the origin in the complex plane. This quantity is computed using the Pythagorean theorem:

// $$r = |z| = \\sqrt{a^2 + b^2}$$

// The modulus is always a non-negative real number. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$ is the sole complex number with zero modulus.

// ## Examples

// For $z = 3 + 4i$:
// $$r = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$

// For $z = -2 + 2i$:
// $$r = \\sqrt{(-2)^2 + 2^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$$

// For $z = -5i$:
// $$r = \\sqrt{0^2 + (-5)^2} = \\sqrt{25} = 5$$

// The modulus represents the "size" of a complex number without regard to its direction. Two numbers with the same modulus lie on a circle of radius $r$ centered at the origin.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
   

//     obj3: {
//   title: `Argument (Angle)`,
//   content: `The argument of a complex number $z$ is the angle $\\theta$ measured from the positive real axis to the line segment connecting the origin to $z$. By convention, angles measured counterclockwise are positive, and angles measured clockwise are negative.

// The notation $\\arg(z) = \\theta$ denotes the argument of $z$ — one of the standard [complex number symbols](!/math-symbols/complex-numbers). Arguments are typically expressed in radians, though degrees appear in elementary contexts.

// ## Finding the Argument

// For $z = a + bi$ with $a \\neq 0$, the tangent of the argument satisfies:

// @academic[formula_callout:Argument
// $$\\tan\\theta = \\frac{b}{a}$$
// /complex-numbers/formulas#argument]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// However, the arctangent function alone does not determine $\\theta$ uniquely. The equation $\\tan\\theta = \\frac{b}{a}$ has solutions in two quadrants, so you must identify which quadrant contains $z$ and select the appropriate angle.

// ## The Argument Is Not Unique

// Adding any integer multiple of $2\\pi$ to an argument produces another valid argument for the same complex number. If $\\theta$ is an argument of $z$, then so is $\\theta + 2\\pi k$ for any integer $k$. The number $z = 1 + i$ has argument $\\frac{\\pi}{4}$, but also $\\frac{\\pi}{4} + 2\\pi = \\frac{9\\pi}{4}$, and $\\frac{\\pi}{4} - 2\\pi = -\\frac{7\\pi}{4}$, and infinitely many others.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj4: {
//   title: `The Principal Argument`,
//   content: `To avoid ambiguity, mathematicians define a unique representative called the principal argument. The principal argument of $z$, denoted $\\text{Arg}(z)$ with a capital A, is the unique argument lying in a specified standard interval.

// Two conventions exist:

// - **Convention 1:** $\\text{Arg}(z) \\in (-\\pi, \\pi]$

// - **Convention 2:** $\\text{Arg}(z) \\in [0, 2\\pi)$

// The first convention is more common in advanced mathematics. Under this convention, arguments range from just above $-\\pi$ (pointing almost directly left, slightly below the axis) through $\\pi$ (pointing directly left).

// ## Examples Using $(-\\pi, \\pi]$

// For $z = 1$ (positive real): $\\text{Arg}(z) = 0$

// For $z = i$ (positive imaginary): $\\text{Arg}(z) = \\frac{\\pi}{2}$

// For $z = -1$ (negative real): $\\text{Arg}(z) = \\pi$

// For $z = -i$ (negative imaginary): $\\text{Arg}(z) = -\\frac{\\pi}{2}$

// For $z = 1 + i$ (first quadrant): $\\text{Arg}(z) = \\frac{\\pi}{4}$

// For $z = -1 - i$ (third quadrant): $\\text{Arg}(z) = -\\frac{3\\pi}{4}$

// The principal argument provides a canonical choice when a unique angle is required.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj5: {
//   title: `Quadrant Considerations`,
//   content: `The formula $\\theta = \\arctan(b/a)$ returns values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, which covers only the right half of the plane. For complex numbers in the left half-plane, adjustments are necessary.

// ## Quadrant I: $a > 0$, $b > 0$

// The arctangent gives the correct angle directly:
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// ## Quadrant II: $a < 0$, $b > 0$

// Add $\\pi$ to the arctangent result:
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) + \\pi$$

// ## Quadrant III: $a < 0$, $b < 0$

// Subtract $\\pi$ from the arctangent result (for principal argument in $(-\\pi, \\pi]$):
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) - \\pi$$

// ## Quadrant IV: $a > 0$, $b < 0$

// The arctangent gives the correct angle directly (it will be negative):
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// ## Alternative: The atan2 Function

// Many calculators and programming languages provide $\\text{atan2}(b, a)$, which automatically handles quadrant adjustment and returns the principal argument directly.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj6: {
//   title: `Special Angles on the Axes`,
//   content: `When a complex number lies on one of the coordinate axes, the argument takes a standard value that requires no calculation.

// ## Positive Real Axis

// For $z = a$ where $a > 0$:
// $$\\theta = 0$$

// The number points directly to the right.

// ## Positive Imaginary Axis

// For $z = bi$ where $b > 0$:
// $$\\theta = \\frac{\\pi}{2} \\quad (90°)$$

// The number points directly upward.

// ## Negative Real Axis

// For $z = a$ where $a < 0$:
// $$\\theta = \\pi \\quad (180°)$$

// The number points directly to the left.

// ## Negative Imaginary Axis

// For $z = bi$ where $b < 0$:
// $$\\theta = -\\frac{\\pi}{2} \\quad (-90°) \\quad \\text{or equivalently} \\quad \\frac{3\\pi}{2} \\quad (270°)$$

// The number points directly downward. Which value you use depends on your chosen interval for the principal argument.

// ## The Origin

// For $z = 0$, the argument is undefined. A point at the origin has no direction from itself.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj7: {
//   title: `The Trigonometric Form`,
//   content: `With modulus $r$ and argument $\\theta$ defined, the trigonometric form expresses a complex number as:

// @academic[formula_callout:Trigonometric Form
// $$z = r(\\cos\\theta + i\\sin\\theta)$$
// /complex-numbers/formulas#trigonometric_form]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// This formula encodes the relationship between polar and Cartesian coordinates. The real part is $a = r\\cos\\theta$ and the imaginary part is $b = r\\sin\\theta$.

// ## The cis Notation

// Because the combination $\\cos\\theta + i\\sin\\theta$ appears constantly, an abbreviated notation exists:

// $$\\text{cis}\\,\\theta = \\cos\\theta + i\\sin\\theta$$

// Using this shorthand, the trigonometric form becomes:

// $$z = r\\,\\text{cis}\\,\\theta$$

// The notation "cis" stands for "cosine + i sine." It appears frequently in precalculus and engineering contexts.

// ## Connection to Exponential Form

// The trigonometric form leads directly to the [exponential form](!/complex-numbers/exponential-form) through Euler's formula:

// $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$

// This identity shows that $\\text{cis}\\,\\theta = e^{i\\theta}$, so the trigonometric and exponential forms are two notations for the same representation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

// notation: {
//   title: `Trigonometric Form Notation`,
//   lead: `The angle marks live here: the multivalued operator, the capital that picks one value, the polar letter pair, and the abbreviation that packs cosine-plus-i-sine into three letters. The bar of $|z|$ and the exponential $e^{i\\theta}$ each have their own page.`,
//   inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the modulus bars $|z|$ are owned by the [absolute value page](!/complex-numbers/absolute-value), $e^{i\\theta}$ by the [exponential form](!/complex-numbers/exponential-form).`,
//   entries: [
//     {
//       id: 'arg',
//       tex: `$\\arg(z)$`,
//       read: `arg of z — the argument of z`,
//       means: `The angle operator: $\\arg(z) = \\theta$, the counterclockwise angle from the positive real axis to $z$. Genuinely multivalued — if $\\theta$ works, so does $\\theta + 2\\pi k$ for every integer $k$; the non-uniqueness in **Argument (Angle)** above is the point, not a defect.`,
//       cases: `Radians by default, degrees in elementary work — the [degree and radian](!/trigonometry/degrees-radians) conventions carry over unchanged. Print sets $\\arg$ upright, like $\\sin$ and $\\log$.`,
//       alsoWritten: `$\\varphi$ or $\\phi$ — the **phase**, standard in physics and engineering, especially for phasors and waves.`,
//       confusedWith: `A single value. Treating $\\arg(z)$ as one number produces the classic "paradoxes" around $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$ — an identity that holds only up to multiples of $2\\pi$.`,
//     },
//     {
//       id: 'arg-capital',
//       tex: `$\\operatorname{Arg}(z)$`,
//       read: `capital arg of z — the principal argument`,
//       means: `The capital letter buys uniqueness: $\\operatorname{Arg}(z)$ is the single representative of $\\arg(z)$ drawn from one agreed interval — a choice, not a discovery.`,
//       cases: `Two rival conventions: $(-\\pi, \\pi]$ in advanced mathematics, $[0, 2\\pi)$ in elementary and computational settings — **The Principal Argument** above works the first. An answer of $-\\frac{3\\pi}{4}$ under one is $\\frac{5\\pi}{4}$ under the other; state the interval before comparing results.`,
//       alsoWritten: `$\\operatorname{atan2}(b, a)$ — the programming spelling, returning the principal value directly; note the argument order, $b$ before $a$, opposite the fraction in $\\tan\\theta = b/a$.`,
//       confusedWith: `$\\arg(z)$ itself. Lowercase is the infinite family, uppercase the chosen one — mixing them silently is how off-by-$2\\pi$ errors enter multi-step calculations.`,
//     },
//     {
//       id: 'r-theta',
//       tex: `$r$ · $\\theta$`,
//       read: `r and theta — the polar pair`,
//       means: `The letter pair of polar description: $r = |z|$, the [modulus](!/complex-numbers/absolute-value), and $\\theta = \\arg(z)$. Together they rebuild the number — $z = r(\\cos\\theta + i\\sin\\theta)$, with $a = r\\cos\\theta$ and $b = r\\sin\\theta$.`,
//       cases: `$r$ is non-negative by definition — a "negative $r$" is not alternative notation but a different number, its $\\theta$ shifted by $\\pi$. Subscripts track multiple numbers: $r_1 r_2$ and $\\theta_1 + \\theta_2$ in **Multiplication and Division in Trigonometric Form** below.`,
//       alsoWritten: `$\\rho$ (rho) for the modulus in some European and physics texts, freeing $r$ for other radii; the pair $(r, \\theta)$ deliberately mirrors polar coordinates.`,
//       confusedWith: `A degree–radian mix. The pair means nothing until the angle unit is fixed; converting $r$ correctly and $\\theta$ in the wrong mode is the classic calculator error.`,
//     },
//     {
//       id: 'cis',
//       tex: `$\\operatorname{cis}\\theta$`,
//       read: `sis theta — cosine plus i sine`,
//       means: `A pure abbreviation: $\\operatorname{cis}\\theta = \\cos\\theta + i\\sin\\theta$, so $z = r\\operatorname{cis}\\theta$. It adds no mathematics — it compresses the bracket that **The Trigonometric Form** above spells out.`,
//       cases: `At home in precalculus and engineering texts; research mathematics skips it and writes $e^{i\\theta}$ via [Euler's formula](!/complex-numbers/exponential-form) instead — same object, one notation generation apart.`,
//       alsoWritten: `$r\\angle\\theta$ — electrical engineering's phasor angle notation, standard on circuit diagrams and calculator displays.`,
//       confusedWith: `A product. $\\operatorname{cis}$ is one operator, not $c \\cdot i \\cdot s$, and $\\operatorname{cis}(n\\theta) \\neq n\\,\\operatorname{cis}(\\theta)$ — the argument lives inside the operator, which is exactly what [De Moivre's theorem](!/complex-numbers/demoivre-theorem) exploits.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },

//     obj8: {
//   title: `Converting Algebraic to Trigonometric`,
//   content: `To convert $z = a + bi$ into trigonometric form $z = r\\,\\text{cis}\\,\\theta$:

// **Step 1:** Calculate the modulus.
// $$r = \\sqrt{a^2 + b^2}$$

// **Step 2:** Determine the argument using $\\tan\\theta = \\frac{b}{a}$ with appropriate quadrant adjustment.

// **Step 3:** Write the result as $z = r\\,\\text{cis}\\,\\theta$ or $z = r(\\cos\\theta + i\\sin\\theta)$.

// ## Example 1: Convert $z = 1 + \\sqrt{3}i$

// Step 1: $r = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$

// Step 2: $\\tan\\theta = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$. Since $a > 0$ and $b > 0$ (first quadrant), $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

// Step 3: $z = 2\\,\\text{cis}\\,\\frac{\\pi}{3}$

// ## Example 2: Convert $z = -3 - 3i$

// Step 1: $r = \\sqrt{(-3)^2 + (-3)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2}$

// Step 2: $\\tan\\theta = \\frac{-3}{-3} = 1$. Since $a < 0$ and $b < 0$ (third quadrant), $\\theta = \\arctan(1) - \\pi = \\frac{\\pi}{4} - \\pi = -\\frac{3\\pi}{4}$.

// Step 3: $z = 3\\sqrt{2}\\,\\text{cis}\\left(-\\frac{3\\pi}{4}\\right)$`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj9: {
//   title: `Converting Trigonometric to Algebraic`,
//   content: `To convert $z = r\\,\\text{cis}\\,\\theta$ into algebraic form $z = a + bi$:

// **Step 1:** Calculate the real part.
// $$a = r\\cos\\theta$$

// **Step 2:** Calculate the imaginary part.
// $$b = r\\sin\\theta$$

// **Step 3:** Write the result as $z = a + bi$.

// ## Example 1: Convert $z = 4\\,\\text{cis}\\,60°$

// Step 1: $a = 4\\cos 60° = 4 \\cdot \\frac{1}{2} = 2$

// Step 2: $b = 4\\sin 60° = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$

// Step 3: $z = 2 + 2\\sqrt{3}i$

// ## Example 2: Convert $z = 5\\,\\text{cis}\\,\\frac{3\\pi}{2}$

// Step 1: $a = 5\\cos\\frac{3\\pi}{2} = 5 \\cdot 0 = 0$

// Step 2: $b = 5\\sin\\frac{3\\pi}{2} = 5 \\cdot (-1) = -5$

// Step 3: $z = 0 + (-5)i = -5i$

// ## Example 3: Convert $z = 2\\,\\text{cis}\\,\\frac{5\\pi}{6}$

// Step 1: $a = 2\\cos\\frac{5\\pi}{6} = 2 \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\sqrt{3}$

// Step 2: $b = 2\\sin\\frac{5\\pi}{6} = 2 \\cdot \\frac{1}{2} = 1$

// Step 3: $z = -\\sqrt{3} + i$`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj10: {
//   title: `Multiplication and Division in Trigonometric Form`,
//   content: `The trigonometric form reveals that [multiplication](!/complex-numbers/operations) of complex numbers combines rotation with scaling, while division reverses both operations.

// ## Multiplication Rule

// For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$:

// @academic[formula_callout:Multiplication in Polar Form
// $$z_1 \\cdot z_2 = r_1 r_2\\,\\text{cis}(\\theta_1 + \\theta_2)$$
// /complex-numbers/formulas#multiplication_in_polar_form]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Multiply the moduli and add the arguments. Geometrically, multiplying by $z_2$ scales distances by $r_2$ and rotates by angle $\\theta_2$.

// ## Division Rule

// For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$ with $z_2 \\neq 0$:

// @academic[formula_callout:Division in Polar Form
// $$\\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\,\\text{cis}(\\theta_1 - \\theta_2)$$
// /complex-numbers/formulas#division_in_polar_form]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// Divide the moduli and subtract the arguments.

// ## Example: Multiplication

// Let $z_1 = 2\\,\\text{cis}\\,30°$ and $z_2 = 3\\,\\text{cis}\\,45°$.

// $$z_1 \\cdot z_2 = (2)(3)\\,\\text{cis}(30° + 45°) = 6\\,\\text{cis}\\,75°$$

// ## Example: Division

// Let $z_1 = 10\\,\\text{cis}\\,\\frac{2\\pi}{3}$ and $z_2 = 2\\,\\text{cis}\\,\\frac{\\pi}{6}$.

// $$\\frac{z_1}{z_2} = \\frac{10}{2}\\,\\text{cis}\\left(\\frac{2\\pi}{3} - \\frac{\\pi}{6}\\right) = 5\\,\\text{cis}\\,\\frac{\\pi}{2}$$

// These formulas extend naturally to [De Moivre's theorem](!/complex-numbers/demoivre-theorem), which handles powers and roots with equal elegance.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[De Moivre's Theorem](!/complex-numbers/demoivre-theorem) →@`,
//   link: '',
// },
//     obj11:{
//       title:`Trigonometric Form at a Glance`,
//       content:`The quantities and operations covered in the sections above collect into a single reference card. Each row gives a quantity or operation and its formula in trigonometric form — useful as a study summary and as a quick lookup when computing modulus, argument, conversions, products, or quotients.`,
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
//   title: "Describing Complex Numbers by Distance and Direction",
//   content: `The [algebraic form](!/complex-numbers/algebraic-form) $z = a + bi$ works well for addition and subtraction, but becomes unwieldy when computing powers and roots. Trigonometric form offers an alternative description: instead of specifying horizontal and vertical components, we specify how far a number lies from the origin and at what angle. This polar perspective transforms multiplication into rotation and scaling, making operations that are tedious in algebraic form almost trivial.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the trigonometric form of a complex number?",
//     answer: "The trigonometric form expresses a complex number as z = r(cos θ + i sin θ) or z = r cis θ, where r is the modulus (distance from the origin) and θ is the argument (angle from the positive real axis). This form is equivalent to polar coordinates."
//   },
//   obj2: {
//     question: "What is the modulus of a complex number?",
//     answer: "The modulus of z = a + bi is r = |z| = √(a² + b²), which measures the distance from the origin to the point in the complex plane. It is always a non-negative real number and equals zero only when z = 0."
//   },
//   obj3: {
//     question: "What is the argument of a complex number?",
//     answer: "The argument of a complex number z is the angle θ measured from the positive real axis to the line segment connecting the origin to z. Counterclockwise angles are positive, clockwise angles are negative. It is denoted arg(z)."
//   },
//   obj4: {
//     question: "Why is the argument of a complex number not unique?",
//     answer: "Adding any integer multiple of 2π to an argument produces another valid argument for the same complex number. If θ is an argument of z, then θ + 2πk is also an argument for any integer k, since rotating by full circles returns to the same point."
//   },
//   obj5: {
//     question: "What is the principal argument?",
//     answer: "The principal argument, denoted Arg(z) with a capital A, is the unique argument lying in a standard interval, typically (-π, π]. This convention provides a canonical choice when a single unique angle is required."
//   },
//   obj6: {
//     question: "What is cis notation?",
//     answer: "Cis notation is an abbreviation where cis θ = cos θ + i sin θ. Using this shorthand, the trigonometric form becomes z = r cis θ. The name 'cis' stands for 'cosine plus i sine.'"
//   },
//   obj7: {
//     question: "How do you find the argument in different quadrants?",
//     answer: "For Quadrant I and IV (a > 0), use θ = arctan(b/a) directly. For Quadrant II (a < 0, b > 0), add π to the result. For Quadrant III (a < 0, b < 0), subtract π from the result. Alternatively, the atan2(b, a) function handles all quadrants automatically."
//   },
//   obj8: {
//     question: "What is the argument of a number on the real or imaginary axis?",
//     answer: "For positive reals: θ = 0. For positive imaginaries (like bi where b > 0): θ = π/2. For negative reals: θ = π. For negative imaginaries: θ = -π/2 or equivalently 3π/2. For z = 0, the argument is undefined."
//   },
//   obj9: {
//     question: "How do you convert from algebraic to trigonometric form?",
//     answer: "To convert z = a + bi to trigonometric form: (1) Calculate r = √(a² + b²), (2) Find θ using tan θ = b/a with appropriate quadrant adjustment, (3) Write as z = r cis θ or z = r(cos θ + i sin θ)."
//   },
//   obj10: {
//     question: "How do you convert from trigonometric to algebraic form?",
//     answer: "To convert z = r cis θ to algebraic form: (1) Calculate a = r cos θ, (2) Calculate b = r sin θ, (3) Write as z = a + bi."
//   },
//   obj11: {
//     question: "How do you multiply complex numbers in trigonometric form?",
//     answer: "For z₁ = r₁ cis θ₁ and z₂ = r₂ cis θ₂, the product is z₁ · z₂ = r₁r₂ cis(θ₁ + θ₂). Multiply the moduli and add the arguments. Geometrically, this combines scaling by r₂ with rotation by θ₂."
//   },
//   obj12: {
//     question: "How do you divide complex numbers in trigonometric form?",
//     answer: "For z₁ = r₁ cis θ₁ and z₂ = r₂ cis θ₂ with z₂ ≠ 0, the quotient is z₁/z₂ = (r₁/r₂) cis(θ₁ - θ₂). Divide the moduli and subtract the arguments."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Trigonometric Form of Complex Numbers",
//     "description": "Learn the trigonometric (polar) form of complex numbers: modulus, argument, principal argument, cis notation, and how to convert between algebraic and polar forms.",
//     "url": "https://www.learnmathclass.com/complex-numbers/trigonometric-form",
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
//       "name": "Trigonometric Form of Complex Numbers"
//     },
//     "teaches": [
//       "Definition and purpose of trigonometric (polar) form",
//       "Computing the modulus of a complex number",
//       "Finding the argument and principal argument",
//       "Quadrant considerations for argument calculation",
//       "The cis notation and its connection to exponential form",
//       "Converting between algebraic and trigonometric forms",
//       "Multiplication and division using trigonometric form",
//       "Comprehensive reference card of trigonometric form formulas"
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
//         "name": "Complex Numbers",
//         "item": "https://www.learnmathclass.com/complex-numbers"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Trigonometric Form",
//         "item": "https://www.learnmathclass.com/complex-numbers/trigonometric-form"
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
//   props:{
//     sectionsContent,
//     introContent,
//     obj5Table,
//     obj6Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Trigonometric Form of Complex Numbers | Learn Math Class",
//       description: "Learn the trigonometric (polar) form of complex numbers: modulus, argument, principal argument, cis notation, and how to convert between algebraic and polar forms.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/trigonometric-form",
//       name: "Trigonometric Form of Complex Numbers"
//     },
//   }
// }
//    }

// export default function TrigoFormPage({seoData, sectionsContent, introContent, obj5Table, obj6Table, summaryTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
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
//           <div
//             key={'obj5-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj5Table }}
//           />,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div
//             key={'obj6-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj6Table }}
//           />,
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
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:``,
//         content:[
//           <NotationSection
//             key={'notation'}
//             title={sectionsContent.notation.title}
//             lead={sectionsContent.notation.lead}
//             inherited={sectionsContent.notation.inherited}
//             entries={sectionsContent.notation.entries}
//             symbolsHref={sectionsContent.notation.symbolsHref}
//             symbolsLabel={sectionsContent.notation.symbolsLabel}
//             parentHref={sectionsContent.notation.parentHref}
//             parentLabel={sectionsContent.notation.parentLabel}
//             theme={'navy'}
//           />,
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
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Form</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//    showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in Complex Numbers"
   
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
//     <KeyTermsCard
//            id="0"
//            title={sectionsContent.obj0.title}
//            content={sectionsContent.obj0.content}
//            after={sectionsContent.obj0.after}
//            variant="light"
//          />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import polarRectangularDiagrams from '@/app/components/calculators/complex-numbers/polarRectangularDiagrams'
import complexMultiplicationDiagrams from '@/app/components/calculators/complex-numbers/complexMultiplicationDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The trigonometric (polar) form z = r(cos θ + i sin θ) describes a complex number by its distance and direction. The page covers modulus and argument, the principal argument and quadrant rules, cis notation, converting between algebraic and trigonometric form, and multiplying and dividing in polar form.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34.0" x2="72" y2="34.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="62" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="32.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><line x1="40" y1="34" x2="55.426902632476946" y2="15.614933365144527" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round"/><circle cx="55.426902632476946" cy="15.614933365144527" r="2.6" fill="#185FA5"/><line x1="55.426902632476946" y1="15.614933365144527" x2="55.426902632476946" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><path d="M48 34 A8 8 0 0 0 45.1 27.9" fill="none" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="30" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-style="italic">&#952;</text><text x="44" y="22" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">r</text><text x="40" y="76" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">r(cos &#952; + i sin &#952;)</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Special Angles on the Axes"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Position","features":[{"id":"c1","name":"Example","type":"text"},{"id":"c2","name":"Argument (radians)","type":"text"},{"id":"c3","name":"Argument (degrees)","type":"text"}],"items":[{"id":"r1","name":"Positive real axis","values":{"c1":"z = a, a > 0","c2":"0","c3":"0°"}},{"id":"r2","name":"Positive imaginary axis","values":{"c1":"z = bi, b > 0","c2":"π ⁄ 2","c3":"90°"}},{"id":"r3","name":"Negative real axis","values":{"c1":"z = a, a < 0","c2":"π","c3":"180°"}},{"id":"r4","name":"Negative imaginary axis","values":{"c1":"z = bi, b < 0","c2":"−π ⁄ 2 (or 3π ⁄ 2)","c3":"−90° (or 270°)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Quadrant Considerations"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Quadrant","features":[{"id":"c1","name":"Signs of (a, b)","type":"text"},{"id":"c2","name":"Argument formula (principal arg in (−π, π])","type":"text"}],"items":[{"id":"r1","name":"I","values":{"c1":"a > 0, b > 0","c2":"θ = arctan(b ⁄ a)"}},{"id":"r2","name":"II","values":{"c1":"a < 0, b > 0","c2":"θ = arctan(b ⁄ a) + π"}},{"id":"r3","name":"III","values":{"c1":"a < 0, b < 0","c2":"θ = arctan(b ⁄ a) − π"}},{"id":"r4","name":"IV","values":{"c1":"a > 0, b < 0","c2":"θ = arctan(b ⁄ a) (result is negative)"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Convert a complex number to polar form", href: "/complex-numbers/methods/rectangular-to-polar", desc: "Find the modulus $r$, find the argument from $\\tan\\theta = \\frac{b}{a}$ with a quadrant check, and write $r(\\cos\\theta + i\\sin\\theta)$.", level: "composite", here: "#8" },
      { skill: "Convert a complex number from polar to rectangular form", href: "/complex-numbers/methods/polar-to-rectangular", desc: "Evaluate $\\cos\\theta$ and $\\sin\\theta$, multiply both by $r$, and write $a + bi$.", level: "composite", here: "#9" },
      { skill: "Multiply and divide complex numbers in polar form", href: "/complex-numbers/methods/multiply-divide-polar", desc: "Multiply or divide the moduli, add or subtract the arguments, and bring the angle back into $(-\\pi, \\pi]$.", level: "composite", here: "#10" },
    ] },
    { title: "More complex number methods", items: [
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy" },
      { skill: "Write a complex number in exponential form", href: "/complex-numbers/methods/exponential-form", desc: "Find $r$ and $\\theta$ in radians and write $re^{i\\theta}$; go back with Euler's formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$.", level: "composite" },
      { skill: "Raise a complex number to a power with De Moivre's theorem", href: "/complex-numbers/methods/de-moivre-powers", desc: "Write the number in polar form, raise the modulus to the power, multiply the angle by it, and convert back.", level: "composite" },
      { skill: "Multiply complex numbers", href: "/complex-numbers/methods/multiply-complex", desc: "Expand the brackets term by term, replace $i^2$ with $-1$, and collect the real and imaginary parts.", level: "composite" },
    ] },
    { title: "Trigonometry methods", items: [
      { skill: "Find trig values with the unit circle", href: "/trigonometry/methods/unit-circle-values", desc: "Any standard angle: reduce it, find the quadrant and reference angle, attach the sign.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/trigonometric-form')

  const keyWords = [
  "trigonometric form complex numbers",
  "polar form complex numbers",
  "modulus of complex number",
  "argument of complex number",
  "principal argument",
  "cis notation",
  "complex number angle",
  "convert algebraic to trigonometric",
  "convert polar to rectangular",
  "complex multiplication polar form",
  "complex division polar form",
  "r cis theta",
  "argument quadrant",
  "atan2 complex numbers",
  "polar coordinates complex plane"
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

// obj5 — aggregation: argument formula by quadrant
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Quadrant</th>
      <th style="${tableHeaders.aggregation}">Signs of (a, b)</th>
      <th style="${tableHeaders.aggregation}">Argument formula (principal arg in (−π, π])</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">I</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &gt; 0, &nbsp; b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">II</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; 0, &nbsp; b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a) + π</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">III</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; 0, &nbsp; b &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">θ = arctan(b ⁄ a) − π</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">IV</td>
      <td style="padding: 12px 15px; color: #34495e;">a &gt; 0, &nbsp; b &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">θ = arctan(b ⁄ a) &nbsp; (result is negative)</td>
    </tr>
  </tbody>
</table>
`

// obj6 — aggregation: arguments for axis-aligned complex numbers
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Position</th>
      <th style="${tableHeaders.aggregation}">Example</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Argument (radians)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Argument (degrees)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive real axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a, &nbsp; a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0°</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Positive imaginary axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = bi, &nbsp; b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π ⁄ 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">90°</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative real axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a, &nbsp; a &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">π</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">180°</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Negative imaginary axis</td>
      <td style="padding: 12px 15px; color: #34495e;">z = bi, &nbsp; b &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−π ⁄ 2 &nbsp; (or 3π ⁄ 2)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−90° &nbsp; (or 270°)</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary: comprehensive formula reference card
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Quantity / operation</th>
      <th style="${tableHeaders.summary}">Formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modulus &nbsp; r = |z|</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = √(a² + b²)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Argument θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tan θ = b ⁄ a, &nbsp; with quadrant adjustment (or atan2(b, a))</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = r(cos θ + i sin θ) = r cis θ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Algebraic → trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r = √(a² + b²); &nbsp; θ from quadrant of (a, b)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric → algebraic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = r cos θ, &nbsp; b = r sin θ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication &nbsp; z<sub>1</sub> · z<sub>2</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> cis(θ<sub>1</sub> + θ<sub>2</sub>) &nbsp; — multiply moduli, add arguments</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Division &nbsp; z<sub>1</sub> ⁄ z<sub>2</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(r<sub>1</sub> ⁄ r<sub>2</sub>) cis(θ<sub>1</sub> − θ<sub>2</sub>) &nbsp; — divide moduli, subtract arguments</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/complex-numbers/exponential-form" style="${linkStyle}">Exponential equivalent</a></td>
      <td style="padding: 12px 15px; color: #34495e;">r cis θ = re<sup>iθ</sup> &nbsp; (Euler's formula)</td>
    </tr>
  </tbody>
</table>
`

//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
// - [Modulus](!/complex-numbers/definitions#modulus) — the radius $r = |z|$
// - [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ determining direction
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the rectangular counterpart $a + bi$
// - [Exponential Form](!/complex-numbers/definitions#exponential_form) — the compact equivalent $re^{i\\theta}$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },

  
//     obj1: {
//   title: `Why a New Representation?`,
//   content: `Computing $(1 + i)^{10}$ in algebraic form requires expanding a binomial to the tenth power — dozens of terms, careful bookkeeping, and ample opportunity for error. The trigonometric form reduces this calculation to a few seconds of mental arithmetic.

// The key insight comes from the [geometric representation](!/complex-numbers/geometric-representation) of complex numbers. Every complex number corresponds to a point in the plane, and every point can be described two ways: by its Cartesian coordinates $(a, b)$ or by its polar coordinates $(r, \\theta)$. The algebraic form uses Cartesian coordinates. The trigonometric form uses polar coordinates.

// Two parameters define a complex number in this representation:

// - **Modulus** ($r$): The distance from the origin to the point, identical to the [absolute value](!/complex-numbers/absolute-value) $|z|$.

// - **Argument** ($\\theta$): The angle formed between the positive real axis and the line segment connecting the origin to the point.

// This shift from rectangular to polar thinking unlocks powerful computational shortcuts. Multiplication becomes rotation combined with scaling. Division becomes counter-rotation combined with shrinking. Powers and roots reduce to simple arithmetic on the modulus and argument.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
  
  

//     obj2: {
//   title: `Modulus (Radius)`,
//   content: `The modulus of a complex number $z = a + bi$ measures its distance from the origin in the complex plane. This quantity is computed using the Pythagorean theorem:

// $$r = |z| = \\sqrt{a^2 + b^2}$$

// The modulus is always a non-negative real number. It equals zero only when both $a = 0$ and $b = 0$, meaning $z = 0$ is the sole complex number with zero modulus.

// ## Examples

// For $z = 3 + 4i$:
// $$r = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$

// For $z = -2 + 2i$:
// $$r = \\sqrt{(-2)^2 + 2^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$$

// For $z = -5i$:
// $$r = \\sqrt{0^2 + (-5)^2} = \\sqrt{25} = 5$$

// The modulus represents the "size" of a complex number without regard to its direction. Two numbers with the same modulus lie on a circle of radius $r$ centered at the origin.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
   

//     obj3: {
//   title: `Argument (Angle)`,
//   content: `The argument of a complex number $z$ is the angle $\\theta$ measured from the positive real axis to the line segment connecting the origin to $z$. By convention, angles measured counterclockwise are positive, and angles measured clockwise are negative.

// The notation $\\arg(z) = \\theta$ denotes the argument of $z$. Arguments are typically expressed in radians, though degrees appear in elementary contexts.

// ## Finding the Argument

// For $z = a + bi$ with $a \\neq 0$, the tangent of the argument satisfies:

// $$\\tan\\theta = \\frac{b}{a}$$

// However, the arctangent function alone does not determine $\\theta$ uniquely. The equation $\\tan\\theta = \\frac{b}{a}$ has solutions in two quadrants, so you must identify which quadrant contains $z$ and select the appropriate angle.

// ## The Argument Is Not Unique

// Adding any integer multiple of $2\\pi$ to an argument produces another valid argument for the same complex number. If $\\theta$ is an argument of $z$, then so is $\\theta + 2\\pi k$ for any integer $k$. The number $z = 1 + i$ has argument $\\frac{\\pi}{4}$, but also $\\frac{\\pi}{4} + 2\\pi = \\frac{9\\pi}{4}$, and $\\frac{\\pi}{4} - 2\\pi = -\\frac{7\\pi}{4}$, and infinitely many others.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj4:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj4: {
//   title: `The Principal Argument`,
//   content: `To avoid ambiguity, mathematicians define a unique representative called the principal argument. The principal argument of $z$, denoted $\\text{Arg}(z)$ with a capital A, is the unique argument lying in a specified standard interval.

// Two conventions exist:

// - **Convention 1:** $\\text{Arg}(z) \\in (-\\pi, \\pi]$

// - **Convention 2:** $\\text{Arg}(z) \\in [0, 2\\pi)$

// The first convention is more common in advanced mathematics. Under this convention, arguments range from just above $-\\pi$ (pointing almost directly left, slightly below the axis) through $\\pi$ (pointing directly left).

// ## Examples Using $(-\\pi, \\pi]$

// For $z = 1$ (positive real): $\\text{Arg}(z) = 0$

// For $z = i$ (positive imaginary): $\\text{Arg}(z) = \\frac{\\pi}{2}$

// For $z = -1$ (negative real): $\\text{Arg}(z) = \\pi$

// For $z = -i$ (negative imaginary): $\\text{Arg}(z) = -\\frac{\\pi}{2}$

// For $z = 1 + i$ (first quadrant): $\\text{Arg}(z) = \\frac{\\pi}{4}$

// For $z = -1 - i$ (third quadrant): $\\text{Arg}(z) = -\\frac{3\\pi}{4}$

// The principal argument provides a canonical choice when a unique angle is required.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj5:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj5: {
//   title: `Quadrant Considerations`,
//   content: `The formula $\\theta = \\arctan(b/a)$ returns values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, which covers only the right half of the plane. For complex numbers in the left half-plane, adjustments are necessary.

// ## Quadrant I: $a > 0$, $b > 0$

// The arctangent gives the correct angle directly:
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// ## Quadrant II: $a < 0$, $b > 0$

// Add $\\pi$ to the arctangent result:
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) + \\pi$$

// ## Quadrant III: $a < 0$, $b < 0$

// Subtract $\\pi$ from the arctangent result (for principal argument in $(-\\pi, \\pi]$):
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right) - \\pi$$

// ## Quadrant IV: $a > 0$, $b < 0$

// The arctangent gives the correct angle directly (it will be negative):
// $$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$

// ## Alternative: The atan2 Function

// Many calculators and programming languages provide $\\text{atan2}(b, a)$, which automatically handles quadrant adjustment and returns the principal argument directly.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj6:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj6: {
//   title: `Special Angles on the Axes`,
//   content: `When a complex number lies on one of the coordinate axes, the argument takes a standard value that requires no calculation.

// ## Positive Real Axis

// For $z = a$ where $a > 0$:
// $$\\theta = 0$$

// The number points directly to the right.

// ## Positive Imaginary Axis

// For $z = bi$ where $b > 0$:
// $$\\theta = \\frac{\\pi}{2} \\quad (90°)$$

// The number points directly upward.

// ## Negative Real Axis

// For $z = a$ where $a < 0$:
// $$\\theta = \\pi \\quad (180°)$$

// The number points directly to the left.

// ## Negative Imaginary Axis

// For $z = bi$ where $b < 0$:
// $$\\theta = -\\frac{\\pi}{2} \\quad (-90°) \\quad \\text{or equivalently} \\quad \\frac{3\\pi}{2} \\quad (270°)$$

// The number points directly downward. Which value you use depends on your chosen interval for the principal argument.

// ## The Origin

// For $z = 0$, the argument is undefined. A point at the origin has no direction from itself.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj7:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj7: {
//   title: `The Trigonometric Form`,
//   content: `With modulus $r$ and argument $\\theta$ defined, the trigonometric form expresses a complex number as:

// $$z = r(\\cos\\theta + i\\sin\\theta)$$

// This formula encodes the relationship between polar and Cartesian coordinates. The real part is $a = r\\cos\\theta$ and the imaginary part is $b = r\\sin\\theta$.

// ## The cis Notation

// Because the combination $\\cos\\theta + i\\sin\\theta$ appears constantly, an abbreviated notation exists:

// $$\\text{cis}\\,\\theta = \\cos\\theta + i\\sin\\theta$$

// Using this shorthand, the trigonometric form becomes:

// $$z = r\\,\\text{cis}\\,\\theta$$

// The notation "cis" stands for "cosine + i sine." It appears frequently in precalculus and engineering contexts.

// ## Connection to Exponential Form

// The trigonometric form leads directly to the [exponential form](!/complex-numbers/exponential-form) through Euler's formula:

// $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$

// This identity shows that $\\text{cis}\\,\\theta = e^{i\\theta}$, so the trigonometric and exponential forms are two notations for the same representation.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj8:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj8: {
//   title: `Converting Algebraic to Trigonometric`,
//   content: `To convert $z = a + bi$ into trigonometric form $z = r\\,\\text{cis}\\,\\theta$:

// **Step 1:** Calculate the modulus.
// $$r = \\sqrt{a^2 + b^2}$$

// **Step 2:** Determine the argument using $\\tan\\theta = \\frac{b}{a}$ with appropriate quadrant adjustment.

// **Step 3:** Write the result as $z = r\\,\\text{cis}\\,\\theta$ or $z = r(\\cos\\theta + i\\sin\\theta)$.

// ## Example 1: Convert $z = 1 + \\sqrt{3}i$

// Step 1: $r = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$

// Step 2: $\\tan\\theta = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$. Since $a > 0$ and $b > 0$ (first quadrant), $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

// Step 3: $z = 2\\,\\text{cis}\\,\\frac{\\pi}{3}$

// ## Example 2: Convert $z = -3 - 3i$

// Step 1: $r = \\sqrt{(-3)^2 + (-3)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2}$

// Step 2: $\\tan\\theta = \\frac{-3}{-3} = 1$. Since $a < 0$ and $b < 0$ (third quadrant), $\\theta = \\arctan(1) - \\pi = \\frac{\\pi}{4} - \\pi = -\\frac{3\\pi}{4}$.

// Step 3: $z = 3\\sqrt{2}\\,\\text{cis}\\left(-\\frac{3\\pi}{4}\\right)$`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj9:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj9: {
//   title: `Converting Trigonometric to Algebraic`,
//   content: `To convert $z = r\\,\\text{cis}\\,\\theta$ into algebraic form $z = a + bi$:

// **Step 1:** Calculate the real part.
// $$a = r\\cos\\theta$$

// **Step 2:** Calculate the imaginary part.
// $$b = r\\sin\\theta$$

// **Step 3:** Write the result as $z = a + bi$.

// ## Example 1: Convert $z = 4\\,\\text{cis}\\,60°$

// Step 1: $a = 4\\cos 60° = 4 \\cdot \\frac{1}{2} = 2$

// Step 2: $b = 4\\sin 60° = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$

// Step 3: $z = 2 + 2\\sqrt{3}i$

// ## Example 2: Convert $z = 5\\,\\text{cis}\\,\\frac{3\\pi}{2}$

// Step 1: $a = 5\\cos\\frac{3\\pi}{2} = 5 \\cdot 0 = 0$

// Step 2: $b = 5\\sin\\frac{3\\pi}{2} = 5 \\cdot (-1) = -5$

// Step 3: $z = 0 + (-5)i = -5i$

// ## Example 3: Convert $z = 2\\,\\text{cis}\\,\\frac{5\\pi}{6}$

// Step 1: $a = 2\\cos\\frac{5\\pi}{6} = 2 \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\sqrt{3}$

// Step 2: $b = 2\\sin\\frac{5\\pi}{6} = 2 \\cdot \\frac{1}{2} = 1$

// Step 3: $z = -\\sqrt{3} + i$`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     // obj10:{
//     //   title:``,
//     //   content:``,
//     //   before:``,
//     //   after:``,
//     //   link:'',
  
//     // },

//     obj10: {
//   title: `Multiplication and Division in Trigonometric Form`,
//   content: `The trigonometric form reveals that [multiplication](!/complex-numbers/operations) of complex numbers combines rotation with scaling, while division reverses both operations.

// ## Multiplication Rule

// For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$:

// $$z_1 \\cdot z_2 = r_1 r_2\\,\\text{cis}(\\theta_1 + \\theta_2)$$

// Multiply the moduli and add the arguments. Geometrically, multiplying by $z_2$ scales distances by $r_2$ and rotates by angle $\\theta_2$.

// ## Division Rule

// For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$ with $z_2 \\neq 0$:

// $$\\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\,\\text{cis}(\\theta_1 - \\theta_2)$$

// Divide the moduli and subtract the arguments.

// ## Example: Multiplication

// Let $z_1 = 2\\,\\text{cis}\\,30°$ and $z_2 = 3\\,\\text{cis}\\,45°$.

// $$z_1 \\cdot z_2 = (2)(3)\\,\\text{cis}(30° + 45°) = 6\\,\\text{cis}\\,75°$$

// ## Example: Division

// Let $z_1 = 10\\,\\text{cis}\\,\\frac{2\\pi}{3}$ and $z_2 = 2\\,\\text{cis}\\,\\frac{\\pi}{6}$.

// $$\\frac{z_1}{z_2} = \\frac{10}{2}\\,\\text{cis}\\left(\\frac{2\\pi}{3} - \\frac{\\pi}{6}\\right) = 5\\,\\text{cis}\\,\\frac{\\pi}{2}$$

// These formulas extend naturally to [De Moivre's theorem](!/complex-numbers/demoivre-theorem), which handles powers and roots with equal elegance.`,
//   before: ``,
//   after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[De Moivre's Theorem](!/complex-numbers/de-moivres-theorem) →@`,
//   link: '',
// },
//     obj11:{
//       title:`Trigonometric Form at a Glance`,
//       content:`The quantities and operations covered in the sections above collect into a single reference card. Each row gives a quantity or operation and its formula in trigonometric form — useful as a study summary and as a quick lookup when computing modulus, argument, conversions, products, or quotients.`,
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




// formulas-optimized: v1 | 2026-06-11 | 4 callouts (obj3, obj7, obj10 ×2)
// Concept introduction (section 7, "The Trigonometric Form") — template F,
// two descriptions shown to agree. Running instance: z = 1 + i, the number of
// section 1's (1 + i)^10. Old obj7 text is kept in sectionsContent.obj7,
// unused; its six formula boxes and link, the pitfall aside, two headings and
// seven passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBothTable = ciTableOpen(['description of 1 + i', 'the two numbers', 'across', 'up']) +
  ciRow(['across and up', 'a = 1, b = 1', '1', '1']) +
  ciRow(['distance and angle', 'r = √2, θ = π/4', '√2 · cos(π/4) = 1', '√2 · sin(π/4) = 1'], { shade: true, last: true, color: '#2563EB', cols: [2, 3] }) +
  '</tbody></table>'
const ciWhenTable = ciTableOpen(['task', 'easier in', 'why']) +
  ciRow(['add or subtract', 'algebraic form', 'add the parts']) +
  ciRow(['multiply or divide', 'trigonometric form', 'multiply the moduli, add the angles'], { shade: true }) +
  ciRow(['powers such as (1 + i)¹⁰', 'trigonometric form', 'raise r, multiply θ'], { last: true }) +
  '</tbody></table>'

const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
- [Modulus](!/complex-numbers/definitions#modulus) — the radius $r = |z|$
- [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ determining direction
- [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the rectangular counterpart $a + bi$
- [Exponential Form](!/complex-numbers/definitions#exponential_form) — the compact equivalent $re^{i\\theta}$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},

  
    obj1: {
  title: `Why a New Representation?`,
  content: `Computing $(1 + i)^{10}$ in algebraic form requires expanding a binomial to the tenth power — dozens of terms, careful bookkeeping, and ample opportunity for error. The trigonometric form reduces this calculation to a few seconds of mental arithmetic.

The key insight comes from the [geometric representation](!/complex-numbers/geometric-representation) of complex numbers. Every complex number corresponds to a point in the plane, and every point can be described two ways: by its Cartesian coordinates $(a, b)$ or by its polar coordinates $(r, \\theta)$. The algebraic form uses Cartesian coordinates. The trigonometric form uses polar coordinates.

Two parameters define a complex number in this representation:

- **Modulus** ($r$): The distance from the origin to the point, identical to the [absolute value](!/complex-numbers/absolute-value) $|z|$.

- **Argument** ($\\theta$): The angle formed between the positive real axis and the line segment connecting the origin to the point.

This shift from rectangular to polar thinking unlocks powerful computational shortcuts. Multiplication becomes rotation combined with scaling. Division becomes counter-rotation combined with shrinking. Powers and roots reduce to simple arithmetic on the modulus and argument.`,
  before: ``,
  after: ``,
  link: '',
},
  
  

    obj2: {
  title: `Modulus (Radius)`,
  content: `The modulus of a complex number $z = a + bi$ measures its distance from the origin in the complex plane. This quantity is computed using the Pythagorean theorem:

@academic[formula_callout:Modulus (Radius)
$$r = |z| = \\sqrt{a^2 + b^2}$$]@

`,
  contentAfterRule1: `

## Examples

For $z = 3 + 4i$:
@academic[formula_callout:Modulus (Radius)
$$r = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$$]@

For $z = -2 + 2i$:
@academic[formula_callout:Modulus (Radius)
$$r = \\sqrt{(-2)^2 + 2^2} = \\sqrt{4 + 4} = \\sqrt{8} = 2\\sqrt{2}$$]@

For $z = -5i$:
@academic[formula_callout:Modulus (Radius)
$$r = \\sqrt{0^2 + (-5)^2} = \\sqrt{25} = 5$$]@

@academic[pitfall,aside:true,width:35%:Squaring bi instead of b
For $z = 3 + 4i$, putting $4i$ into the formula gives $\\sqrt{3^2 + (4i)^2} = \\sqrt{9 - 16} = \\sqrt{-7}$, not a real number. The formula takes $b = 4$, the coefficient of $i$: $r = \\sqrt{9 + 16} = 5$.
[Read more](!#pitfall-squaring-bi-instead-of-b)]@

The modulus represents the "size" of a complex number without regard to its direction. Two numbers with the same modulus lie on a circle of radius $r$ centered at the origin.`,
  before: ``,
  after: ``,
  link: '',
},
   

    obj3: {
  title: `Argument (Angle)`,
  content: `The argument of a complex number $z$ is the angle $\\theta$ measured from the positive real axis to the line segment connecting the origin to $z$. By convention, angles measured counterclockwise are positive, and angles measured clockwise are negative.

The notation $\\arg(z) = \\theta$ denotes the argument of $z$ — one of the standard [complex number symbols](!/math-symbols/complex-numbers). Arguments are typically expressed in radians, though degrees appear in elementary contexts.

## Finding the Argument

For $z = a + bi$ with $a \\neq 0$, the tangent of the argument satisfies:

@academic[formula_callout:Argument
$$\\tan\\theta = \\frac{b}{a}$$
/complex-numbers/formulas#argument]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

However, the arctangent function alone does not determine $\\theta$ uniquely. The equation $\\tan\\theta = \\frac{b}{a}$ has solutions in two quadrants, so you must identify which quadrant contains $z$ and select the appropriate angle.

## The Argument Is Not Unique

@academic[fact,id:argument-up-to-full-turns:An argument is only fixed up to full turns
An argument looks like the angle of $z$, so one expects a single value. There are infinitely many: turning once more around the origin brings the arrow back to the same place.
---
builton: Argument | /complex-numbers/definitions#argument
summary: With $\\theta$, every $\\theta + 2\\pi k$ is an argument of $z$.
===
If $\\theta$ is an argument of $z$, then so is $\\theta + 2\\pi k$ for any integer $k$. The number $z = 1 + i$ has argument $\\frac{\\pi}{4}$, but also $\\frac{\\pi}{4} + 2\\pi = \\frac{9\\pi}{4}$, and $\\frac{\\pi}{4} - 2\\pi = -\\frac{7\\pi}{4}$, and infinitely many others.]@`,
  before: ``,
  after: ``,
  link: '',
},

    obj4: {
  title: `The Principal Argument`,
  content: `To avoid ambiguity, mathematicians define a unique representative called the principal argument. The principal argument of $z$, denoted $\\text{Arg}(z)$ with a capital A, is the unique argument lying in a specified standard interval.

Two conventions exist:

- **Convention 1:** $\\text{Arg}(z) \\in (-\\pi, \\pi]$

- **Convention 2:** $\\text{Arg}(z) \\in [0, 2\\pi)$


The first convention is more common in advanced mathematics. Under this convention, arguments range from just above $-\\pi$ (pointing almost directly left, slightly below the axis) through $\\pi$ (pointing directly left).

The two ends of the interval meet on the negative real axis. A point just above that axis has principal argument close to $\\pi$, while a point just below it has principal argument close to $-\\pi$, even though the two points almost touch. Under the second convention the same break sits on the positive real axis, between angles near $0$ and angles near $2\\pi$.

## Examples Using $(-\\pi, \\pi]$

For $z = 1$ (positive real): $\\text{Arg}(z) = 0$

For $z = i$ (positive imaginary): $\\text{Arg}(z) = \\frac{\\pi}{2}$

For $z = -1$ (negative real): $\\text{Arg}(z) = \\pi$

For $z = -i$ (negative imaginary): $\\text{Arg}(z) = -\\frac{\\pi}{2}$

For $z = 1 + i$ (first quadrant): $\\text{Arg}(z) = \\frac{\\pi}{4}$

For $z = -1 - i$ (third quadrant): $\\text{Arg}(z) = -\\frac{3\\pi}{4}$

The principal argument provides a canonical choice when a unique angle is required.`,
  before: ``,
  after: ``,
  link: '',
},

    obj5: {
  title: `Quadrant Considerations`,
  content: `The formula $\\theta = \\arctan(b/a)$ returns values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, which covers only the right half of the plane. For complex numbers in the left half-plane, adjustments are necessary.

## Quadrant I: $a > 0$, $b > 0$

The arctangent gives the correct angle directly:
@academic[formula_callout:Quadrant Considerations
$$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$]@

## Quadrant II: $a < 0$, $b > 0$

Add $\\pi$ to the arctangent result:
@academic[formula_callout:Quadrant Considerations
$$\\theta = \\arctan\\left(\\frac{b}{a}\\right) + \\pi$$]@

## Quadrant III: $a < 0$, $b < 0$

Subtract $\\pi$ from the arctangent result (for principal argument in $(-\\pi, \\pi]$):
@academic[formula_callout:Quadrant Considerations
$$\\theta = \\arctan\\left(\\frac{b}{a}\\right) - \\pi$$]@

## Quadrant IV: $a > 0$, $b < 0$

The arctangent gives the correct angle directly (it will be negative):
@academic[formula_callout:Quadrant Considerations
$$\\theta = \\arctan\\left(\\frac{b}{a}\\right)$$]@

## Alternative: The atan2 Function

Many calculators and programming languages provide $\\text{atan2}(b, a)$, which automatically handles quadrant adjustment and returns the principal argument directly.`,
  before: ``,
  after: ``,
  link: '',
},

    obj6: {
  title: `Special Angles on the Axes`,
  content: `When a complex number lies on one of the coordinate axes, the argument takes a standard value that requires no calculation.

## Positive Real Axis

For $z = a$ where $a > 0$:
@academic[formula_callout:Special Angles on the Axes
$$\\theta = 0$$]@

The number points directly to the right.

## Positive Imaginary Axis

For $z = bi$ where $b > 0$:
@academic[formula_callout:Special Angles on the Axes
$$\\theta = \\frac{\\pi}{2} \\quad (90°)$$]@

The number points directly upward.

## Negative Real Axis

For $z = a$ where $a < 0$:
@academic[formula_callout:Special Angles on the Axes
$$\\theta = \\pi \\quad (180°)$$]@

The number points directly to the left.

## Negative Imaginary Axis

For $z = bi$ where $b < 0$:
@academic[formula_callout:Special Angles on the Axes
$$\\theta = -\\frac{\\pi}{2} \\quad (-90°) \\quad \\text{or equivalently} \\quad \\frac{3\\pi}{2} \\quad (270°)$$]@

The number points directly downward. Which value you use depends on your chosen interval for the principal argument.

## The Origin

For $z = 0$, the argument is undefined. A point at the origin has no direction from itself.`,
  before: ``,
  after: ``,
  link: '',
},

    obj7: {
  title: `The Trigonometric Form`,
  content: `With modulus $r$ and argument $\\theta$ defined, the trigonometric form expresses a complex number as:

@academic[formula_callout:Trigonometric Form
$$z = r(\\cos\\theta + i\\sin\\theta)$$
/complex-numbers/formulas#trigonometric_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

@academic[pitfall,aside:true,width:35%:Reading the argument through a minus sign
Reading $2\\left(\\cos\\frac{\\pi}{3} - i\\sin\\frac{\\pi}{3}\\right)$ as argument $\\frac{\\pi}{3}$ ignores the minus sign; the form needs a plus. Since cosine is even and sine is odd, the number is $2\\left(\\cos\\left(-\\frac{\\pi}{3}\\right) + i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)$, with argument $-\\frac{\\pi}{3}$.
[Read more](!#pitfall-reading-the-argument-through-a-minus-sign)]@

This formula encodes the relationship between polar and Cartesian coordinates. The real part is $a = r\\cos\\theta$ and the imaginary part is $b = r\\sin\\theta$.

## The cis Notation

Because the combination $\\cos\\theta + i\\sin\\theta$ appears constantly, an abbreviated notation exists:

@academic[formula_callout:The Trigonometric Form
$$\\text{cis}\\,\\theta = \\cos\\theta + i\\sin\\theta$$]@

Using this shorthand, the trigonometric form becomes:

@academic[formula_callout:The Trigonometric Form
$$z = r\\,\\text{cis}\\,\\theta$$]@

The notation "cis" stands for "cosine + i sine." It appears frequently in precalculus and engineering contexts.

## Connection to Exponential Form

The trigonometric form leads directly to the [exponential form](!/complex-numbers/exponential-form) through Euler's formula:

@academic[formula_callout:The Trigonometric Form
$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$]@

This identity shows that $\\text{cis}\\,\\theta = e^{i\\theta}$, so the trigonometric and exponential forms are two notations for the same representation.`,
  before: ``,
  after: ``,
  link: '',
},

notation: {
  title: `Trigonometric Form Notation`,
  lead: `The angle marks live here: the multivalued operator, the capital that picks one value, the polar letter pair, and the abbreviation that packs cosine-plus-i-sine into three letters. The bar of $|z|$ and the exponential $e^{i\\theta}$ each have their own page.`,
  inherited: `$z$, $a + bi$ and $\\mathbb{C}$ come from [complex numbers basics](!/complex-numbers/basics#notation), $i$ from [the imaginary unit](!/complex-numbers/imaginary-numbers#notation); the modulus bars $|z|$ are owned by the [absolute value page](!/complex-numbers/absolute-value), $e^{i\\theta}$ by the [exponential form](!/complex-numbers/exponential-form).`,
  entries: [
    {
      id: 'arg',
      tex: `$\\arg(z)$`,
      read: `arg of z — the argument of z`,
      means: `The angle operator: $\\arg(z) = \\theta$, the counterclockwise angle from the positive real axis to $z$. Genuinely multivalued — if $\\theta$ works, so does $\\theta + 2\\pi k$ for every integer $k$; the non-uniqueness in **Argument (Angle)** above is the point, not a defect.`,
      cases: `Radians by default, degrees in elementary work — the [degree and radian](!/trigonometry/degrees-radians) conventions carry over unchanged. Print sets $\\arg$ upright, like $\\sin$ and $\\log$.`,
      alsoWritten: `$\\varphi$ or $\\phi$ — the **phase**, standard in physics and engineering, especially for phasors and waves.`,
      confusedWith: `A single value. Treating $\\arg(z)$ as one number produces the classic "paradoxes" around $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$ — an identity that holds only up to multiples of $2\\pi$.`,
    },
    {
      id: 'arg-capital',
      tex: `$\\operatorname{Arg}(z)$`,
      read: `capital arg of z — the principal argument`,
      means: `The capital letter buys uniqueness: $\\operatorname{Arg}(z)$ is the single representative of $\\arg(z)$ drawn from one agreed interval — a choice, not a discovery.`,
      cases: `Two rival conventions: $(-\\pi, \\pi]$ in advanced mathematics, $[0, 2\\pi)$ in elementary and computational settings — **The Principal Argument** above works the first. An answer of $-\\frac{3\\pi}{4}$ under one is $\\frac{5\\pi}{4}$ under the other; state the interval before comparing results.`,
      alsoWritten: `$\\operatorname{atan2}(b, a)$ — the programming spelling, returning the principal value directly; note the argument order, $b$ before $a$, the same order as the fraction in $\\tan\\theta = b/a$.`,
      confusedWith: `$\\arg(z)$ itself. Lowercase is the infinite family, uppercase the chosen one — mixing them silently is how off-by-$2\\pi$ errors enter multi-step calculations.`,
    },
    {
      id: 'r-theta',
      tex: `$r$ · $\\theta$`,
      read: `r and theta — the polar pair`,
      means: `The letter pair of polar description: $r = |z|$, the [modulus](!/complex-numbers/absolute-value), and $\\theta = \\arg(z)$. Together they rebuild the number — $z = r(\\cos\\theta + i\\sin\\theta)$, with $a = r\\cos\\theta$ and $b = r\\sin\\theta$.`,
      cases: `$r$ is non-negative by definition — a "negative $r$" is not alternative notation but a different number, its $\\theta$ shifted by $\\pi$. Subscripts track multiple numbers: $r_1 r_2$ and $\\theta_1 + \\theta_2$ in **Multiplication and Division in Trigonometric Form** below.`,
      alsoWritten: `$\\rho$ (rho) for the modulus in some European and physics texts, freeing $r$ for other radii; the pair $(r, \\theta)$ deliberately mirrors polar coordinates.`,
      confusedWith: `A degree–radian mix. The pair means nothing until the angle unit is fixed; converting $r$ correctly and $\\theta$ in the wrong mode is the classic calculator error.`,
    },
    {
      id: 'cis',
      tex: `$\\operatorname{cis}\\theta$`,
      read: `sis theta — cosine plus i sine`,
      means: `A pure abbreviation: $\\operatorname{cis}\\theta = \\cos\\theta + i\\sin\\theta$, so $z = r\\operatorname{cis}\\theta$. It adds no mathematics — it compresses the bracket that **The Trigonometric Form** above spells out.`,
      cases: `At home in precalculus and engineering texts; research mathematics skips it and writes $e^{i\\theta}$ via [Euler's formula](!/complex-numbers/exponential-form) instead — same object, one notation generation apart.`,
      alsoWritten: `$r\\angle\\theta$ — electrical engineering's phasor angle notation, standard on circuit diagrams and calculator displays.`,
      confusedWith: `A product. $\\operatorname{cis}$ is one operator, not $c \\cdot i \\cdot s$, and $\\operatorname{cis}(n\\theta) \\neq n\\,\\operatorname{cis}(\\theta)$ — the argument lives inside the operator, which is exactly what [De Moivre's theorem](!/complex-numbers/demoivre-theorem) exploits.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},

    obj8: {
  title: `Converting Algebraic to Trigonometric`,
  content: `To convert $z = a + bi$ into trigonometric form $z = r\\,\\text{cis}\\,\\theta$:

**Step 1:** Calculate the modulus.
@academic[formula_callout:Converting Algebraic to Trigonometric
$$r = \\sqrt{a^2 + b^2}$$]@

**Step 2:** Determine the argument using $\\tan\\theta = \\frac{b}{a}$ with appropriate quadrant adjustment.

**Step 3:** Write the result as $z = r\\,\\text{cis}\\,\\theta$ or $z = r(\\cos\\theta + i\\sin\\theta)$.

@academic[example:Example 1: Convert $z = 1 + \\sqrt{3}i$

Step 1: $r = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$

Step 2: $\\tan\\theta = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$. Since $a > 0$ and $b > 0$ (first quadrant), $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$.

Step 3: $z = 2\\,\\text{cis}\\,\\frac{\\pi}{3}$]@

@academic[example:Example 2: Convert $z = -3 - 3i$

Step 1: $r = \\sqrt{(-3)^2 + (-3)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2}$

Step 2: $\\tan\\theta = \\frac{-3}{-3} = 1$. Since $a < 0$ and $b < 0$ (third quadrant), $\\theta = \\arctan(1) - \\pi = \\frac{\\pi}{4} - \\pi = -\\frac{3\\pi}{4}$.

Step 3: $z = 3\\sqrt{2}\\,\\text{cis}\\left(-\\frac{3\\pi}{4}\\right)$]@

@academic[pitfall,aside:true,width:35%:Skipping the quadrant check
For $z = -1 + \\sqrt{3}i$, taking $\\theta = \\arctan(-\\sqrt{3}) = -\\frac{\\pi}{3}$ gives $2\\,\\text{cis}\\left(-\\frac{\\pi}{3}\\right) = 1 - \\sqrt{3}i$, a different point. Here $a < 0$ and $b > 0$, so $\\theta = -\\frac{\\pi}{3} + \\pi = \\frac{2\\pi}{3}$ and $z = 2\\,\\text{cis}\\,\\frac{2\\pi}{3}$.
[Read more](!#pitfall-skipping-the-quadrant-check)]@

In both examples the modulus comes straight from the formula, and the real work is in Step 2. The ratio $\\frac{b}{a}$ fixes the tangent of the angle, while the signs of $a$ and $b$ fix the quadrant the angle lies in. Example 1 sits in the first quadrant, Example 2 in the third.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to convert a complex number to polar form](!/complex-numbers/methods/rectangular-to-polar) →@`,
  before: ``,
  after: ``,
  link: '',
},

    obj9: {
  title: `Converting Trigonometric to Algebraic`,
  content: `To convert $z = r\\,\\text{cis}\\,\\theta$ into algebraic form $z = a + bi$:

**Step 1:** Calculate the real part.
@academic[formula_callout:Converting Trigonometric to Algebraic
$$a = r\\cos\\theta$$]@

**Step 2:** Calculate the imaginary part.
@academic[formula_callout:Converting Trigonometric to Algebraic
$$b = r\\sin\\theta$$]@

**Step 3:** Write the result as $z = a + bi$.

@academic[example:Example 1: Convert $z = 4\\,\\text{cis}\\,60°$

Step 1: $a = 4\\cos 60° = 4 \\cdot \\frac{1}{2} = 2$

Step 2: $b = 4\\sin 60° = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$

Step 3: $z = 2 + 2\\sqrt{3}i$]@

@academic[example:Example 2: Convert $z = 5\\,\\text{cis}\\,\\frac{3\\pi}{2}$

Step 1: $a = 5\\cos\\frac{3\\pi}{2} = 5 \\cdot 0 = 0$

Step 2: $b = 5\\sin\\frac{3\\pi}{2} = 5 \\cdot (-1) = -5$

Step 3: $z = 0 + (-5)i = -5i$]@

@academic[example:Example 3: Convert $z = 2\\,\\text{cis}\\,\\frac{5\\pi}{6}$

Step 1: $a = 2\\cos\\frac{5\\pi}{6} = 2 \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\sqrt{3}$

Step 2: $b = 2\\sin\\frac{5\\pi}{6} = 2 \\cdot \\frac{1}{2} = 1$

Step 3: $z = -\\sqrt{3} + i$]@

@academic[pitfall,aside:true,width:35%:Calculator in the wrong angle mode
Evaluating $4\\cos 60°$ with the calculator set to radians computes $4\\cos(60 \\text{ rad}) \\approx -3.81$ and $4\\sin(60 \\text{ rad}) \\approx -1.22$. In degree mode the parts are $a = 2$ and $b = 2\\sqrt{3}$, as in Example 1.
[Read more](!#pitfall-calculator-in-the-wrong-angle-mode)]@

The three examples use both angle units: the first angle is given in degrees, the other two in radians. The cosine and sine are evaluated at the angle exactly as written, and the modulus then scales both results. Exact values such as $\\cos 60° = \\frac{1}{2}$ or $\\sin\\frac{3\\pi}{2} = -1$ keep the answer exact.

This direction needs no quadrant check. Cosine and sine already carry the right signs: in Example 3 the negative real part $-\\sqrt{3}$ comes out of $\\cos\\frac{5\\pi}{6}$ by itself and places the point in the second quadrant.

@academic[punchline:From angle to coordinates is plain evaluation; only the trip from coordinates back to an angle needs care with quadrants.]@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to convert from polar to rectangular form](!/complex-numbers/methods/polar-to-rectangular) →@`,
  before: ``,
  after: ``,
  link: '',
},

    obj10: {
  title: `Multiplication and Division in Trigonometric Form`,
  content: `The trigonometric form reveals that [multiplication](!/complex-numbers/operations) of complex numbers combines rotation with scaling, while division reverses both operations.

## Multiplication Rule

For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$:

@academic[formula_callout:Multiplication in Polar Form
$$z_1 \\cdot z_2 = r_1 r_2\\,\\text{cis}(\\theta_1 + \\theta_2)$$
/complex-numbers/formulas#multiplication_in_polar_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Multiply the moduli and add the arguments. Geometrically, multiplying by $z_2$ scales distances by $r_2$ and rotates by angle $\\theta_2$.


For two numbers of modulus $1$, the rule can be set against ordinary expansion. Multiplying out $(\\cos\\alpha + i\\sin\\alpha)(\\cos\\beta + i\\sin\\beta)$ term by term, with $i^2 = -1$, gives the real part $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ and the imaginary part $\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$. Nothing about angles was used in this expansion, only the algebra of brackets.

## Division Rule

For $z_1 = r_1\\,\\text{cis}\\,\\theta_1$ and $z_2 = r_2\\,\\text{cis}\\,\\theta_2$ with $z_2 \\neq 0$:

@academic[formula_callout:Division in Polar Form
$$\\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\,\\text{cis}(\\theta_1 - \\theta_2)$$
/complex-numbers/formulas#division_in_polar_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

Divide the moduli and subtract the arguments.

@academic[example:Example: Multiplication

Let $z_1 = 2\\,\\text{cis}\\,30°$ and $z_2 = 3\\,\\text{cis}\\,45°$.

$$z_1 \\cdot z_2 = (2)(3)\\,\\text{cis}(30° + 45°) = 6\\,\\text{cis}\\,75°$$]@

@academic[example:Example: Division

Let $z_1 = 10\\,\\text{cis}\\,\\frac{2\\pi}{3}$ and $z_2 = 2\\,\\text{cis}\\,\\frac{\\pi}{6}$.

$$\\frac{z_1}{z_2} = \\frac{10}{2}\\,\\text{cis}\\left(\\frac{2\\pi}{3} - \\frac{\\pi}{6}\\right) = 5\\,\\text{cis}\\,\\frac{\\pi}{2}$$

These formulas extend naturally to [De Moivre's theorem](!/complex-numbers/demoivre-theorem), which handles powers and roots with equal elegance.]@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to multiply and divide in polar form](!/complex-numbers/methods/multiply-divide-polar) →@`,
  before: ``,
  after: `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[De Moivre's Theorem](!/complex-numbers/demoivre-theorem) →@`,
  link: '',
},
    obj11:{
      title:`Trigonometric Form at a Glance`,
      content:`This summary gathers the formulas of the trigonometric form on eight cards. Each card gives a quantity or operation and its formula, with a line on what it gives and a link to the section that explains it; two cards carry a badge on how to settle the angle.

The first two cards give the modulus and the argument, and the third writes the number with them. Two more convert between algebraic and trigonometric form in each direction. Multiplication and division follow, multiplying or dividing the moduli and adding or subtracting the arguments, and the last card links the form to the exponential one through Euler's formula.`,
      formulaSheetAfter: `Most work in trigonometric form comes down to the modulus and the argument. Get the argument right first by checking the quadrant of the point, since the tangent alone cannot tell opposite quadrants apart; after that, products and quotients take a single line.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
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
      title:`Common Pitfalls`,
      content:`Four mistakes account for many of the wrong answers in work with the trigonometric form. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip produces a wrong modulus or a wrong angle. The modulus squares $b$, not $bi$; $\\cos\\theta - i\\sin\\theta$ has argument $-\\theta$; an arctangent needs a quadrant check; and the calculator must be in the mode of the angle given. Converting back to algebraic form, and checking that the signs of $a$ and $b$ match the quadrant, catches each slip.`,
      link:'',
    },

    faq: {
      title: `Trigonometric Form FAQ`,
    },
  }

  const introContent = {
  id: "intro",
  title: "Describing Complex Numbers by Distance and Direction",
  content: `The [algebraic form](!/complex-numbers/algebraic-form) $z = a + bi$ works well for addition and subtraction, but becomes unwieldy when computing powers and roots. Trigonometric form offers an alternative description: instead of specifying horizontal and vertical components, we specify how far a number lies from the origin and at what angle. This polar perspective transforms multiplication into rotation and scaling, making operations that are tedious in algebraic form almost trivial.`
}

// FAQ pass 2026-10-31: cut three heading questions: "What is the argument"
// (h2 Argument (Angle)), "find the argument in each quadrant" (h2 Quadrant
// Considerations; the arctan trap is also asked on linear-algebra/eigen/
// complex) and "convert from algebraic to trigonometric form" (h2 Converting
// Algebraic to Trigonometric). Kept non-uniqueness and cis. Added negative r
// (notation card), the minus-sign look-alike (pitfall under "The
// Trigonometric Form"), the jump in the principal argument (fact box) and the
// angle-addition formulas from one product (fact box under "Multiplication
// and Division"); no heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "Why is the argument not unique?",
    answer: "Because adding a full turn returns to the same direction, so every number has infinitely many valid arguments differing by multiples of two pi. To make it single-valued, one is chosen as the principal argument, conventionally the one lying between negative pi and pi. Formulas often need a full turn added or removed to land back inside that range.",
    sectionId: "4"
  },
  obj2: {
    question: "What is cis notation?",
    answer: "A shorthand for cosine plus i times sine of the same angle, so cis theta compresses the whole trigonometric form into one symbol. It saves writing but is falling out of use in favour of the exponential form, which conveys the same content and behaves algebraically like an ordinary power. Convert between forms on the [polar-rectangular tool](!/complex-numbers/visual-tools/polar-rectangular).",
    sectionId: "notation"
  },
  obj3: {
    question: "Can $r$ be negative in trigonometric form?",
    answer: "No, $r$ is a distance, so it is never negative. An expression such as $-2\\,\\text{cis}\\,\\frac{\\pi}{6}$ is a valid number but is not written in trigonometric form: since $-1 = \\text{cis}\\,\\pi$, it equals $2\\,\\text{cis}\\,\\frac{7\\pi}{6}$, the same angle turned half way round. Reading $-2$ as the modulus and $\\frac{\\pi}{6}$ as the argument names the opposite point.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is $r(\\cos\\theta - i\\sin\\theta)$ in trigonometric form?",
    answer: "No, the form needs a plus sign and the same angle in both places. Because cosine is even and sine is odd, $\\cos\\theta - i\\sin\\theta = \\cos(-\\theta) + i\\sin(-\\theta)$, so the argument is $-\\theta$. For example, $2\\left(\\cos\\frac{\\pi}{3} - i\\sin\\frac{\\pi}{3}\\right) = 1 - \\sqrt{3}i$ lies below the real axis, with argument $-\\frac{\\pi}{3}$, not $\\frac{\\pi}{3}$.",
    sectionId: "7"
  },
  obj5: {
    question: "Why does the principal argument jump on the negative real axis?",
    answer: "Because some jump is unavoidable, and the $(-\\pi, \\pi]$ convention puts it there. Follow a point once around the origin and its angle grows by $2\\pi$, so any rule that gives one angle per point must drop back by $2\\pi$ somewhere. With $(-\\pi, \\pi]$, a point just above the negative real axis has an argument near $\\pi$ and a point just below it one near $-\\pi$; the $[0, 2\\pi)$ convention moves the break to the positive real axis.",
    sectionId: "4"
  },
  obj6: {
    question: "How does complex multiplication give the angle-addition formulas?",
    answer: "Multiply $\\text{cis}\\,\\alpha$ by $\\text{cis}\\,\\beta$ in two ways. Expanding the brackets with $i^2 = -1$ gives the real part $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ and the imaginary part $\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$. The multiplication rule says the product is $\\text{cis}(\\alpha + \\beta)$, with parts $\\cos(\\alpha + \\beta)$ and $\\sin(\\alpha + \\beta)$. Matching the parts gives both formulas at once, so one product rebuilds them whenever they are forgotten.",
    sectionId: "10"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Trigonometric Form of Complex Numbers",
    "description": "Learn the trigonometric (polar) form of complex numbers: modulus, argument, principal argument, cis notation, and how to convert between algebraic and polar forms.",
    "url": "https://www.learnmathclass.com/complex-numbers/trigonometric-form",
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
      "name": "Trigonometric Form of Complex Numbers"
    },
    "teaches": [
      "Definition and purpose of trigonometric (polar) form",
      "Computing the modulus of a complex number",
      "Finding the argument and principal argument",
      "Quadrant considerations for argument calculation",
      "The cis notation and its connection to exponential form",
      "Converting between algebraic and trigonometric forms",
      "Multiplication and division using trigonometric form",
      "Comprehensive reference card of trigonometric form formulas"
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
        "name": "Complex Numbers",
        "item": "https://www.learnmathclass.com/complex-numbers"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Trigonometric Form",
        "item": "https://www.learnmathclass.com/complex-numbers/trigonometric-form"
      }
    ]
  }

}


  


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const conceptIntroFigures = {
    bothTable: ciBothTable,
    whenTable: ciWhenTable,
  };

  const demoUnits = {
    modulus: demoUnitFrame({
      svg: polarRectangularDiagrams.qi,
      caption: 'z = 3 + 2i: r = &#8730;13 &#8776; 3.61',
      text: 'The modulus is the length of the arrow from the origin, the hypotenuse of the right triangle with legs a = 3 and b = 2, so r = &#8730;(9 + 4). It is the first of the two polar coordinates. Read r and &#952; for any point on the',
      href: '/complex-numbers/visual-tools/polar-rectangular',
      linkText: 'polar and rectangular form converter',
    }),
    argument: demoUnitFrame({
      svg: polarRectangularDiagrams.qii,
      caption: 'z = &#8722;4 + 3i: the angle &#952; measured from the positive real axis',
      text: 'The argument is the counterclockwise angle from the positive real axis to the arrow; for this point in the second quadrant it lies between 90&#176; and 180&#176;, about 143&#176;. Any angle differing from it by a full turn names the same point. Watch &#952; change as the point moves on the',
      href: '/complex-numbers/visual-tools/polar-rectangular',
      linkText: 'polar and rectangular form converter',
    }),
    quadrant: demoUnitFrame({
      svg: polarRectangularDiagrams.qiii,
      caption: 'z = &#8722;3 &#8722; 4i: arctan(b/a) alone gives the wrong angle',
      text: 'Both parts are negative, so arctan(&#8722;4/&#8722;3) = arctan(4/3) &#8776; 53&#176; points into the first quadrant, while the arrow plainly lies in the third; adding 180&#176; gives the correct argument of about 233&#176;. The quadrant of the point, not the formula, decides. Move the point between quadrants II and III on the',
      href: '/complex-numbers/visual-tools/polar-rectangular',
      linkText: 'polar and rectangular form converter',
    }),
    mult: demoUnitFrame({
      svg: complexMultiplicationDiagrams.general,
      caption: 'z&#8321;z&#8322;: arguments add, moduli multiply',
      text: 'The product sits at the angle &#952;&#8321; + &#952;&#8322; marked in the picture and at distance |z&#8321;||z&#8322;| from the origin: multiplying by a complex number rotates by its argument and scales by its modulus. Nothing in the algebraic expansion shows this; the picture does. Turn one factor and watch the product swing round on the',
      href: '/complex-numbers/visual-tools/multiplication',
      linkText: 'complex multiplication tool',
    }),
    principalArg: demoUnitFrame({
      svg: polarRectangularDiagrams.qiv,
      caption: 'A negative principal argument',
      text: 'z = 5 &#8722; 5i lies in the fourth quadrant. The angle arc runs clockwise from the positive real axis, a quarter of a half turn: under the (&#8722;&#960;, &#960;] convention Arg(z) = &#8722;&#960;/4, not 7&#960;/4. Both angles name the same point; the principal argument is the one inside the standard interval. Drag z into other quadrants on the',
      href: '/complex-numbers/visual-tools/polar-rectangular',
      linkText: 'polar and rectangular converter',
    }),
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'squaring-bi-instead-of-b', name: `Squaring bi instead of b`, errorAt: 1,
        what: `The modulus formula $r = \\sqrt{a^2 + b^2}$ uses the real number $b$, the coefficient of $i$. Squaring the whole imaginary term $bi$ brings $i^2 = -1$ into the formula and turns the sum under the root into a difference.`,
        wrong: [`For $z = 3 + 4i$,`, `$r = \\sqrt{3^2 + (4i)^2} = \\sqrt{9 - 16} = \\sqrt{-7}$.`],
        right: [`For $z = 3 + 4i$,`, `$b = 4$, so $r = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.`],
        why: `$b$ is read as the imaginary term $4i$ rather than its coefficient $4$.`,
        check: `A modulus is a distance, so it is a non-negative real number. A negative number under the root shows the slip at once.` },
      { id: 'reading-the-argument-through-a-minus-sign', name: `Reading the argument through a minus sign`, errorAt: 0,
        what: `The trigonometric form is $r(\\cos\\theta + i\\sin\\theta)$, with a plus sign and the same angle in both places. An expression with a minus sign between the terms looks like trigonometric form but is not, and reading $\\theta$ off it gives the wrong argument.`,
        wrong: [`$2\\left(\\cos\\frac{\\pi}{3} - i\\sin\\frac{\\pi}{3}\\right)$ has modulus $2$ and argument $\\frac{\\pi}{3}$.`],
        right: [`Since $\\cos(-\\theta) = \\cos\\theta$ and $\\sin(-\\theta) = -\\sin\\theta$, the number equals $2\\left(\\cos\\left(-\\frac{\\pi}{3}\\right) + i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right) = 1 - \\sqrt{3}i$. Its argument is $-\\frac{\\pi}{3}$.`],
        why: `The expression has all the right ingredients, a modulus and the cosine and sine of one angle, so the sign between them is overlooked.`,
        check: `Convert to algebraic form. Here $b = -2\\sin\\frac{\\pi}{3} = -\\sqrt{3}$ is negative, so the point lies below the real axis and its argument cannot be $\\frac{\\pi}{3}$.` },
      { id: 'skipping-the-quadrant-check', name: `Skipping the quadrant check`, errorAt: 0,
        what: `The angle is taken straight from the arctangent, which only returns values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$. For a number in the left half-plane this gives the direction of the opposite point.`,
        wrong: [`For $z = -1 + \\sqrt{3}i$, $r = \\sqrt{1 + 3} = 2$ and $\\theta = \\arctan\\left(\\frac{\\sqrt{3}}{-1}\\right) = -\\frac{\\pi}{3}$, so $z = 2\\,\\text{cis}\\left(-\\frac{\\pi}{3}\\right)$. But $2\\,\\text{cis}\\left(-\\frac{\\pi}{3}\\right) = 1 - \\sqrt{3}i$.`],
        right: [`$a = -1 < 0$ and $b = \\sqrt{3} > 0$ put $z$ in the second quadrant, so add $\\pi$: $\\theta = -\\frac{\\pi}{3} + \\pi = \\frac{2\\pi}{3}$, and $z = 2\\,\\text{cis}\\,\\frac{2\\pi}{3}$.`],
        why: `$\\tan\\theta = \\frac{b}{a}$ has solutions in two opposite quadrants, and the arctangent always returns the one in the right half-plane.`,
        check: `Convert back. $2\\cos\\frac{2\\pi}{3} = -1$ and $2\\sin\\frac{2\\pi}{3} = \\sqrt{3}$ give the original number; the wrong angle gives $1 - \\sqrt{3}i$.` },
      { id: 'calculator-in-the-wrong-angle-mode', name: `Calculator in the wrong angle mode`, errorAt: 0,
        what: `An angle given in degrees is entered while the calculator is set to radians, or the other way round. The calculator then evaluates the cosine and sine of a completely different angle.`,
        wrong: [`For $z = 4\\,\\text{cis}\\,60°$ in radian mode, $a = 4\\cos 60 \\approx 4 \\cdot (-0.952) \\approx -3.81$ and $b = 4\\sin 60 \\approx 4 \\cdot (-0.305) \\approx -1.22$.`],
        right: [`In degree mode $a = 4\\cos 60° = 4 \\cdot \\frac{1}{2} = 2$ and $b = 4\\sin 60° = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3} \\approx 3.46$.`],
        why: `The degree sign is easy to overlook, and a calculator keeps whatever mode was last used.`,
        check: `The signs of $a$ and $b$ must match the quadrant of the angle. An angle of $60°$ lies in the first quadrant, so both parts must be positive; two negative parts point to the wrong mode.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Modulus', formula: '$r = |z| = \\sqrt{a^2 + b^2}$',
        text: 'The distance from the origin to the point $(a, b)$, as [modulus](!#2) shows.' },
      { name: 'Argument', formula: '$\\displaystyle \\tan\\theta = \\frac{b}{a}$', restriction: 'with quadrant adjustment, or $\\text{atan2}(b, a)$',
        text: 'The angle from the positive real axis; the tangent alone cannot tell opposite quadrants apart, so [quadrant considerations](!#5) adjusts it.' },
      { name: 'Trigonometric form', formula: '$z = r(\\cos\\theta + i\\sin\\theta) = r\\,\\text{cis}\\,\\theta$',
        text: 'The number written by its length and its angle, as [the trigonometric form](!#7) defines it.' },
      { name: 'Algebraic to trigonometric', formula: '$r = \\sqrt{a^2 + b^2}$', restriction: '$\\theta$ from the quadrant of $(a, b)$',
        text: 'Find the modulus first, then the angle, as [converting algebraic to trigonometric](!#8) does.' },
      { name: 'Trigonometric to algebraic', formula: '$a = r\\cos\\theta, \\quad b = r\\sin\\theta$',
        text: 'The real and the imaginary part come straight from the length and the angle, from [converting trigonometric to algebraic](!#9).' },
      { name: 'Multiplication', formula: '$z_1 \\cdot z_2 = r_1 r_2\\,\\text{cis}(\\theta_1 + \\theta_2)$',
        text: 'Multiply the moduli and add the arguments, as [multiplication and division](!#10) shows.' },
      { name: 'Division', formula: '$\\displaystyle \\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\,\\text{cis}(\\theta_1 - \\theta_2)$',
        text: 'Divide the moduli and subtract the arguments, from [multiplication and division](!#10).' },
      { name: 'Exponential equivalent', formula: '$r\\,\\text{cis}\\,\\theta = re^{i\\theta}$',
        text: "Euler's formula writes the same number as $re^{i\\theta}$, the link to exponential form noted in [the trigonometric form](!#7)." },
    ],
  };

  // Procedure rollout 2026-11-14: Algebraic to trigonometric, step by step (obj8).
  const toTrigonometricSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$z = 1 + \\sqrt{3}i$',
      rows: [
        { step: 'Calculate the modulus', stepSub: '$r = \\sqrt{a^2 + b^2}$', example: '$r = \\sqrt{1 + 3} = 2$' },
        { step: 'Determine the argument', stepSub: '$\\tan\\theta = \\frac{b}{a}$, adjusted for the quadrant', example: '$\\tan\\theta = \\sqrt{3}$, first quadrant: $\\theta = \\frac{\\pi}{3}$' },
        { step: 'Write the result', example: '$z = 2\\,\\text{cis}\\,\\frac{\\pi}{3}$' },
      ],
    },
  };

  // Procedure rollout 2026-11-14: Trigonometric to algebraic, step by step (obj9).
  const toAlgebraicSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$z = 4\\,\\text{cis}\\,60°$',
      rows: [
        { step: 'Calculate the real part', stepSub: '$a = r\\cos\\theta$', example: '$a = 4 \\cdot \\frac{1}{2} = 2$' },
        { step: 'Calculate the imaginary part', stepSub: '$b = r\\sin\\theta$', example: '$b = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$' },
        { step: 'Write the result as $a + bi$', example: '$z = 2 + 2\\sqrt{3}i$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    toAlgebraicSteps,
    toTrigonometricSteps,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj5Table,
    obj6Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Trigonometric Form of Complex Numbers | Learn Math Class",
      description: "Learn the trigonometric (polar) form of complex numbers: modulus, argument, principal argument, cis notation, and how to convert between algebraic and polar forms.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/trigonometric-form",
      name: "Trigonometric Form of Complex Numbers"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function TrigoFormPage({ pageTheorems, toAlgebraicSteps, toTrigonometricSteps, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj5Table, obj6Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 7 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The algebraic form finds a point by going across and then up.`,
        content: [
          `$1 + i$ means: one unit along the real axis, then one unit up. The two numbers $a = 1$ and $b = 1$ are directions for reaching the point at $(1, 1)$.`,
        ],
      },
      {
        id: 'second',
        lead: `The same point can be found another way: by how far away it is and in which direction.`,
        content: [
          `Stand at the origin, turn to face the point, and walk to it. That takes two numbers as well: the distance, which is the modulus $r$, and the angle turned from the positive real axis, which is the argument $\\theta$. For $1 + i$ the distance is $\\sqrt{1^2 + 1^2} = \\sqrt{2}$ and the angle is $\\frac{\\pi}{4}$, halfway between the two axes.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Both descriptions of 1 + i lead to the same place.`,
        content: [
          `Turn the distance and angle back into across and up with cosine and sine, and the first description comes out exactly.`,
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: across, up and the distance form one right triangle.`,
        content: [
          `The arrow from the origin to any point is the long side of a right triangle whose other two sides are the across part $a$ and the up part $b$. With the angle $\\theta$ at the origin, cosine and sine say exactly $a = r\\cos\\theta$ and $b = r\\sin\\theta$ — for every point, not just $1 + i$.`,
          `This formula encodes the relationship between polar and Cartesian coordinates. The real part is $a = r\\cos\\theta$ and the imaginary part is $b = r\\sin\\theta$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Writing $a + bi$ through its modulus and argument, $z = r(\\cos\\theta + i\\sin\\theta)$, gives the [trigonometric form](!/complex-numbers/definitions#trigonometric_form) of the complex number.`,
        formula: [
          `With modulus $r$ and argument $\\theta$ defined, the trigonometric form expresses a complex number as:`,
          `@academic[formula_callout:Trigonometric Form
$$z = r(\\cos\\theta + i\\sin\\theta)$$
/complex-numbers/formulas#trigonometric_form]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
        ],
        footer: `So $1 + i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)$.`,
      },
      {
        id: 'kind',
        lead: `It is the same number in a different notation, and the notation has shorter versions.`,
        content: [
          `## The cis Notation`,
          `Because the combination $\\cos\\theta + i\\sin\\theta$ appears constantly, an abbreviated notation exists:`,
          `@academic[formula_callout:The Trigonometric Form
$$\\text{cis}\\,\\theta = \\cos\\theta + i\\sin\\theta$$]@`,
          `Using this shorthand, the trigonometric form becomes:`,
          `@academic[formula_callout:The Trigonometric Form
$$z = r\\,\\text{cis}\\,\\theta$$]@`,
          `The notation "cis" stands for "cosine + i sine." It appears frequently in precalculus and engineering contexts.`,
          `## Connection to Exponential Form`,
          `The trigonometric form leads directly to the [exponential form](!/complex-numbers/exponential-form) through Euler's formula:`,
          `@academic[formula_callout:The Trigonometric Form
$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$]@`,
          `This identity shows that $\\text{cis}\\,\\theta = e^{i\\theta}$, so the trigonometric and exponential forms are two notations for the same representation.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to reach for depends on the job — and the trigonometric one has a strict shape.`,
        content: [
          `Adding is easiest across and up; multiplying and taking powers are easiest by distance and angle, which is how $(1 + i)^{10}$ becomes quick. The section on [multiplication and division in trigonometric form](!/complex-numbers/trigonometric-form#10) shows how.`,
          ciTable('whenTable'),
          `The form only reads correctly as written: $r$ positive, the same angle in both places, and a plus sign between them.`,
          `@academic[pitfall,aside:true,width:35%:Reading the argument through a minus sign
Reading $2\\left(\\cos\\frac{\\pi}{3} - i\\sin\\frac{\\pi}{3}\\right)$ as argument $\\frac{\\pi}{3}$ ignores the minus sign; the form needs a plus. Since cosine is even and sine is odd, the number is $2\\left(\\cos\\left(-\\frac{\\pi}{3}\\right) + i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right)$, with argument $-\\frac{\\pi}{3}$.
[Read more](!#pitfall-reading-the-argument-through-a-minus-sign)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, converting between the algebraic and trigonometric forms in both directions, and multiplying and dividing in trigonometric form.`,
      },
    ],
  }

  const genericSections=[
     {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
          sectionsContent.obj0.after,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-modulus-properties'} id="modulus-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
                  <div key={'unit-modulus'} dangerouslySetInnerHTML={{ __html: demoUnits.modulus }} />,
          `Every complex number except zero has a positive modulus, and zero alone has no direction.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-argument'} dangerouslySetInnerHTML={{ __html: demoUnits.argument }} />,
          `The principal argument, treated next, picks one representative from this infinite family.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-principalArg'} dangerouslySetInnerHTML={{ __html: demoUnits.principalArg }} />,
          `Under the [0, 2π) convention the same z has Arg(z) = 7π/4: the point is fixed, only the chosen representative changes.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-trigonometric-form-quadrant-considerations-matrix'}
            id="trigonometric-form-quadrant-considerations-matrix"
            title="Quadrant Considerations"
            source="/complex-numbers/trigonometric-form"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
                  <div key={'unit-quadrant'} dangerouslySetInnerHTML={{ __html: demoUnits.quadrant }} />,
          `The rule is simple: compute the reference angle, then place it in the quadrant the signs of a and b dictate.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-trigonometric-form-special-angles-axes-matrix'}
            id="trigonometric-form-special-angles-axes-matrix"
            title="Special Angles on the Axes"
            source="/complex-numbers/trigonometric-form"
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
          <ConceptIntro key={'obj7-intro'} data={conceptIntro} />,
          <Theorem key={'thm-polar-form-exists'} id="polar-form-exists" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'notation',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={complexNotationSheet}
            current={'/complex-numbers/trigonometric-form'}
          />,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-procedure'}
            id="algebraic-to-trigonometric-steps"
            title="Algebraic to trigonometric, step by step"
            source="/complex-numbers/trigonometric-form"
            before={"The three steps on Example 1. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={toTrigonometricSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-procedure'}
            id="trigonometric-to-algebraic-steps"
            title="Trigonometric to algebraic, step by step"
            source="/complex-numbers/trigonometric-form"
            before={"The three steps on Example 1. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={toAlgebraicSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <Theorem key={'thm-polar-product-quotient'} id="polar-product-quotient" data={pageTheorems} components={THEOREM_COMPONENTS} />,
                  <div key={'unit-mult'} dangerouslySetInnerHTML={{ __html: demoUnits.mult }} />,
          `This is the payoff of the trigonometric form: multiplication becomes a rotation and a scaling.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'formula-summary'}
            id="trigonometric-form-formula-summary"
            title="Trigonometric form formulas"
            source="/complex-numbers/trigonometric-form"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.obj11.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="trigonometric-form-pitfalls"
            title="Common pitfalls with the trigonometric form"
            source="/complex-numbers/trigonometric-form"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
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
        title:sectionsContent.faq.title,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Trigonometric Form</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
   />
   <LessonLinks url="/complex-numbers/trigonometric-form" />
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
    <KeyTermsCard
           id="0"
           title={sectionsContent.obj0.title}
           content={sectionsContent.obj0.content}
           after={sectionsContent.obj0.after}
           variant="light"
         />
   <br/>
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}