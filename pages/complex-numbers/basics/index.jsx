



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
//     "complex numbers",
//     "imaginary unit",
//     "imaginary numbers",
//     "complex conjugate",
//     "complex plane",
//     "Argand diagram",
//     "modulus of complex number",
//     "argument of complex number",
//     "Euler's formula",
//     "exponential form complex numbers",
//     "trigonometric form complex numbers",
//     "De Moivre's theorem",
//     "roots of unity",
//     "complex number operations",
//     "fundamental theorem of algebra"
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj1 — aggregation: powers of i cycle, indexed by n mod 4
//   const obj1Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n mod 4</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">i<sup>n</sup></th>
//       <th style="${tableHeaders.aggregation}">Examples</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>0</sup> = 1, &nbsp; i<sup>4</sup> = 1, &nbsp; i<sup>8</sup> = 1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>1</sup> = i, &nbsp; i<sup>5</sup> = i, &nbsp; i<sup>9</sup> = i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>2</sup> = −1, &nbsp; i<sup>6</sup> = −1, &nbsp; i<sup>10</sup> = −1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">−i</td>
//       <td style="padding: 12px 15px; color: #34495e;">i<sup>3</sup> = −i, &nbsp; i<sup>7</sup> = −i, &nbsp; i<sup>11</sup> = −i</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj3 — aggregation: the four operations in algebraic form
//   const obj3Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Operation</th>
//       <th style="${tableHeaders.aggregation}">Rule</th>
//       <th style="${tableHeaders.aggregation}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">add real parts, add imaginary parts separately</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) + (1 − 5i) = 4 − 3i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subtract real parts, subtract imaginary parts separately</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) − (1 − 5i) = 2 + 7i</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute (FOIL), then replace i<sup>2</sup> with −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2 + 3i)(4 − i) = 11 + 10i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
//       <td style="padding: 12px 15px; color: #34495e;">multiply numerator and denominator by the <a href="/complex-numbers/complex-conjugate" style="${linkStyle}">conjugate</a> of the denominator</td>
//       <td style="padding: 12px 15px; color: #34495e;">(3 + 2i) ⁄ (1 − 4i) = (−5 + 14i) ⁄ 17</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: n-th roots of unity catalog
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n</th>
//       <th style="${tableHeaders.aggregation}">n-th roots of unity</th>
//       <th style="${tableHeaders.aggregation}">Geometric figure on the unit circle</th>
//       <th style="${tableHeaders.aggregation}">Primitive root ω</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two opposite points on the real axis</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; cis(120°), &nbsp; cis(240°)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(120°)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; i, &nbsp; −1, &nbsp; −i</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
//       <td style="padding: 12px 15px; color: #34495e;">1, &nbsp; cis(60°), &nbsp; cis(120°), &nbsp; −1, &nbsp; cis(240°), &nbsp; cis(300°)</td>
//       <td style="padding: 12px 15px; color: #34495e;">regular hexagon</td>
//       <td style="padding: 12px 15px; color: #34495e;">cis(60°)</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj10 — summary: the three forms of a complex number side by side
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Aspect</th>
//       <th style="${tableHeaders.summary}"><a href="/complex-numbers/algebraic-form" style="${linkStyle}">Algebraic</a></th>
//       <th style="${tableHeaders.summary}"><a href="/complex-numbers/trigonometric-form" style="${linkStyle}">Trigonometric</a></th>
//       <th style="${tableHeaders.summary}"><a href="/complex-numbers/exponential-form" style="${linkStyle}">Exponential</a></th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a + bi</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = r(cos θ + i sin θ) = r cis θ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = re<sup>iθ</sup></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best for</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">addition, subtraction, equality, real/imaginary part extraction</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplication, division, geometric reasoning</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">powers, roots, calculus, theoretical work</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication z<sub>1</sub>·z<sub>2</sub></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute and substitute i<sup>2</sup> = −1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> cis(θ<sub>1</sub> + θ<sub>2</sub>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> e<sup>i(θ<sub>1</sub>+θ<sub>2</sub>)</sup></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Powers z<sup>n</sup></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">binomial expansion — tedious for large n</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sup>n</sup> cis(nθ) &nbsp; (<a href="/complex-numbers/demoivre-theorem" style="${linkStyle}">De Moivre</a>)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sup>n</sup> e<sup>inθ</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Conversion from algebraic</td>
//       <td style="padding: 12px 15px; color: #34495e;">already standard form</td>
//       <td style="padding: 12px 15px; color: #34495e;">r = √(a² + b²), &nbsp; θ = arg(z) (mind the quadrant)</td>
//       <td style="padding: 12px 15px; color: #34495e;">same r and θ as trigonometric form</td>
//     </tr>
//   </tbody>
// </table>
// `

//     const sectionsContent={
//       obj0: {
//   title: `Key Terms`,
//   content: `
// ## Foundations
 
// - [Complex Number](!/complex-numbers/definitions#complex_number) — a number of the form $z = a + bi$
// - [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
// - [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a number of the form $bi$ with $b \\neq 0$
// - [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
// - [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
// - [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
// - [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
 
// ## Representations
 
// - [Complex Plane](!/complex-numbers/definitions#complex_plane) — the two-dimensional plane for visualizing complex numbers
// - [Modulus](!/complex-numbers/definitions#modulus) — the distance $|z|$ from the origin
// - [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ from the positive real axis
// - [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
// - [Exponential Form](!/complex-numbers/definitions#exponential_form) — representation as $re^{i\\theta}$
 
// ## Operations & Structure
 
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
// - [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ that sums to zero
// - [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — the number $z^{-1}$ that multiplies to one
// - [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — solutions to $z^n = 1$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },
 

//     obj1: {
//   title: `The Imaginary Unit ($i$) and Pure Imaginary Numbers`,
//   before: ``,
//   content: `The real number system, despite its vastness, cannot solve every equation. The simple polynomial $x^2 + 1 = 0$ has no solution among real numbers because no real number squared produces a negative result. This limitation led mathematicians to define a new number: the [imaginary unit](!/complex-numbers/imaginary-numbers) $i$, where $i^2 = -1$.

// From this single definition, an entire class of numbers emerges. Pure imaginary numbers take the form $bi$ where $b$ is real — examples include $3i$, $-7i$, and $\\frac{1}{2}i$. These numbers exist on their own axis, perpendicular to the real number line.

// The powers of $i$ follow a cyclic pattern that repeats every four steps: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, then back to $i$. This cycle provides a shortcut for computing any power of $i$ — simply divide the exponent by 4 and use the remainder.`,
//   after: ``,
//   link: '/complex-numbers/imaginary-numbers',
// },

// obj2: {
//   title: `Algebraic Representation and the Complex Conjugate`,
//   before: ``,
//   content: `Every complex number can be written in [algebraic form](!/complex-numbers/algebraic-form) (also called **standard form**):

// $$z = a + bi$$

// The variables $a$ and $b$ represent ordinary real numbers, while $i$ is the imaginary unit satisfying:

// $$i^2 = -1$$

// The letters $a$ and $b$ are conventional choices — using $x$ and $y$ or any other symbols works equally well. The symbols this section builds on — $i$, $Re(z)$, $Im(z)$, $\\bar{z}$ and the rest — are catalogued among the [complex number symbols](!/math-symbols/complex-numbers) with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.

// Mathematicians assigned names to these components. The value $a$ is called the **real part**, and the value $b$ is called the **imaginary part**:

// $$Re(z) = a \\quad \\text{and} \\quad Im(z) = b$$

// Note that the imaginary part is $b$ itself — a real number — not $bi$. The term "imaginary part" indicates which component of the number the value describes, not the nature of $b$ as a quantity.

// This representation provides the foundation for arithmetic, comparison, and manipulation of complex numbers. For a complete treatment of the [algebraic form](!/complex-numbers/algebraic-form), including equality conditions, conjugate identities, and classification theorems, see the dedicated page.

// For any $z = a + bi$, we construct its [conjugate](!/complex-numbers/complex-conjugate) by flipping the sign in front of $b$: thus $\\bar{z} = a - bi$. What does this operation actually do? On the [complex plane](!/complex-numbers/geometric-representation), it mirrors the point through the horizontal axis. Studying this picture makes the abstract definition concrete — the conjugate sits at equal distance from the real axis, but on the opposite side.

// Why does this matter? When $z$ meets $\\bar{z}$ through multiplication, something special occurs: $z \\cdot \\bar{z} = a^2 + b^2$, a value guaranteed to be real and non-negative. From here, two tests emerge for classification: if $z = \\bar{z}$, the number must be real; if $\\bar{z} = -z$, it must be pure imaginary.

// The conjugate operation carries deep significance throughout complex mathematics. It enables division by eliminating imaginary numbers from denominators. It connects directly to the modulus through the identity $|z|^2 = z \\cdot \\bar{z}$. It preserves arithmetic structure: the conjugate of a sum equals the sum of conjugates, and the conjugate of a product equals the product of conjugates. These properties make the conjugate indispensable for proofs, simplifications, and computations across every branch of complex analysis. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate in full detail — its properties, its geometric meaning, and its applications to solving equations and simplifying expressions.`,
//   after: ``,
//   link: '/complex-numbers/algebraic-form',
// },

// notation: {
//   title: `Complex Number Notation`,
//   lead: `Three marks every complex-numbers page assumes before its own specialized notation begins: the letter that names the number, the two-part form that writes it, and the blackboard-bold symbol for the set holding all of them. The specialized marks live with their owning pages — the strip below says where.`,
//   inherited: `$i$ itself is defined in **The Imaginary Unit** above and owned by [its dedicated page](!/complex-numbers/imaginary-numbers); the derived marks — $Re(z)$, $Im(z)$, $\\bar{z}$, $|z|$, $\\arg(z)$ — belong to the [algebraic form](!/complex-numbers/algebraic-form), [conjugate](!/complex-numbers/complex-conjugate), [modulus](!/complex-numbers/absolute-value) and [trigonometric form](!/complex-numbers/trigonometric-form) pages.`,
//   entries: [
//     {
//       id: 'z-letter',
//       tex: `$z$ · $w$`,
//       read: `z — a complex number`,
//       means: `The standing letter for a complex number, as $x$ stands for a real unknown. The letter itself is a signal: seeing $z$ announces that $a + bi$ arithmetic applies before any equation is read. A second number takes $w$.`,
//       cases: `Enumeration falls to subscripts — the $z_1, z_2$ of **Arithmetic Operations** below; the same labeling job as the roots $x_1, x_2$ of [quadratic equations](!/algebra/equations/quadratic#notation), not the position-in-a-list job of [sequences](!/algebra/sequences/arithmetic#notation).`,
//       alsoWritten: `$w = f(z)$ reserves $w$ for outputs in complex analysis; engineering's Laplace domain writes its complex variable $s = \\sigma + i\\omega$.`,
//       confusedWith: `A real variable. Habits imported from the reals fail silently: $z^2 \\geq 0$ is false for $z = i$, and $z_1 < z_2$ is meaningless — complex numbers cannot be ordered, as **Geometric Representation** below shows.`,
//     },
//     {
//       id: 'a-plus-bi',
//       tex: `$a + bi$`,
//       read: `a plus b i`,
//       means: `The algebraic form as a mark: $a$ the real part, $b$ the coefficient of $i$ — two real numbers carrying one complex one. The plus is honest addition, yet nothing evaluates: the expression **is** the finished number.`,
//       cases: `General work uses $a + bi$; concrete numbers go literal — $3 + 2i$, $-i$ (coefficient $1$ suppressed), bare $7$ ($b = 0$ unwritten). The padded spellings $1 + 0i$ and $0 + 0i$ of **The Mathematical Theory** below appear only where the classification itself is the point.`,
//       alsoWritten: `$a + ib$ — the $i$-first order, obligatory once the coefficient grows: $\\cos\\theta + i\\sin\\theta$, never $\\cos\\theta + \\sin\\theta\\, i$. Complex analysis prefers $x + iy$, matching the plane's coordinates; electrical engineering swaps the [unit's letter](!/complex-numbers/imaginary-numbers) entirely, writing $a + jb$.`,
//       confusedWith: `An unfinished sum. $3 + 2i$ reads like an addition awaiting an answer; it is the answer — the two parts never merge, and the “simplification” $(a + b)i$ is the standard first-week error.`,
//     },
//     {
//       id: 'c-blackboard',
//       tex: `$\\mathbb{C}$`,
//       read: `C — the set of complex numbers`,
//       means: `Blackboard bold for the set of every complex number: $\\mathbb{C} = \\{a + bi : a, b \\in \\mathbb{R}\\}$, the final link in the intro's chain $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$. The whole double-struck family is catalogued with the [set-theory symbols](!/math-symbols/set-theory), and the [mathematical keyboard](!/keyboard) carries $\\mathbb{C}$ directly.`,
//       cases: `Membership declares domain: $z \\in \\mathbb{C}$ opens a statement the way $\\mathbf{v} \\in \\mathbb{R}^n$ does for [vectors](!/linear-algebra/vectors/basic-operations#notation); superscripted, $\\mathbb{C}^n$ names the space of complex $n$-tuples.`,
//       alsoWritten: `Bold upright $\\mathbf{C}$ in older print — blackboard's double stroke began as chalk imitating bold type, then migrated back into books.`,
//       confusedWith: `$\\mathbb{R}^2$. The complex plane and the real plane share their points, but $\\mathbb{R}^2$ has no multiplication of points — writing $\\mathbb{C}$ asserts the field structure of **The Mathematical Theory** below.`,
//       sameGlyphElsewhere: `Italic $C$ is the integration constant of [indefinite integrals](!/calculus/integrals/indefinite#notation) and the combination count $C(n, k)$ of [combinatorics](!/combinatorics/combinations) — unrelated jobs; the typeface is the only separator.`,
//     },
//   ],
//   symbolsHref: `/math-symbols/complex-numbers`,
//   symbolsLabel: `All complex number symbols`,
//   parentHref: `/complex-numbers`,
//   parentLabel: `Complex Numbers`,
// },

//     obj3: {
//   title: `Arithmetic Operations: Calculating in $\\mathbb{C}$`,
//   before: ``,
//   content: `The four basic operations extend naturally from real numbers into the complex field, though each carries its own character. Two complex numbers are considered equal only when both their real parts match and their imaginary parts match — the equation $a + bi = c + di$ demands $a = c$ and $b = d$ simultaneously.

// [Addition and subtraction](!/complex-numbers/operations) work exactly as intuition suggests: combine the real components together, combine the imaginary components together. Given $z_1 = 3 + 2i$ and $z_2 = 1 - 5i$, their sum becomes $(3 + 1) + (2 - 5)i = 4 - 3i$. No new techniques required — just careful bookkeeping of like terms.

// [Multiplication](!/complex-numbers/operations) demands more attention. We apply the distributive property as with any binomial product, but one crucial substitution changes everything: wherever $i^2$ appears, we replace it with $-1$. The product $(2 + 3i)(4 - i)$ expands to $8 - 2i + 12i - 3i^2$, and since $i^2 = -1$, this simplifies to $8 + 10i + 3 = 11 + 10i$.

// [Division](!/complex-numbers/operations) presents the only genuine challenge. A complex number in the denominator violates standard mathematical convention — we need real denominators for final answers. The solution employs the [conjugate](!/complex-numbers/complex-conjugate): multiply both numerator and denominator by the conjugate of the denominator. This works because $z \\cdot \\bar{z}$ always produces a real number. The fraction $\\frac{3 + 2i}{1 - 4i}$ transforms through multiplication by $\\frac{1 + 4i}{1 + 4i}$, converting the denominator to the real value $1 + 16 = 17$ and allowing us to express the result in standard $a + bi$ form.`,
//   after: ``,
//   link: '/complex-numbers/operations',
// },

//     obj4: {
//   title: `Geometric Representation: The Complex Plane`,
//   before: ``,
//   content: `Numbers gain new meaning when we can see them. Every complex number $z = a + bi$ corresponds to a unique point $(a, b)$ on a two-dimensional plane. The horizontal axis carries the real numbers, the vertical axis carries the pure imaginary numbers, and every other complex number occupies the space between. This visualization, called the [complex plane](!/complex-numbers/geometric-representation) or Argand diagram, transforms abstract algebra into concrete geometry.

// The placement of familiar numbers becomes immediate: real numbers like $3$ or $-2$ sit directly on the horizontal axis, pure imaginary numbers like $4i$ or $-i$ sit on the vertical axis, and the origin represents zero — the only number belonging to both categories simultaneously. A number like $3 + 2i$ appears at the point three units right and two units up from the origin.

// This geometric perspective reveals structure invisible in pure algebra. The [conjugate](!/complex-numbers/complex-conjugate) $\\bar{z}$ appears as a reflection across the real axis. Addition of complex numbers follows the parallelogram rule familiar from vector mathematics. The [modulus](!/complex-numbers/absolute-value) $|z| = \\sqrt{a^2 + b^2}$ measures the straight-line distance from the origin to the point — a direct application of the Pythagorean theorem.

// One fundamental difference separates $\\mathbb{C}$ from $\\mathbb{R}$: complex numbers cannot be ordered. We cannot say $3 + 2i$ is greater than $1 + 5i$ in any meaningful way. The real line has direction — numbers increase as we move right — but the complex plane extends in all directions equally. Only the modulus provides a sense of size, measuring how far each number lies from the origin.

// The [Triangle Inequality](!/complex-numbers/absolute-value) governs how distances combine: $|z_1 + z_2| \\leq |z_1| + |z_2|$. Geometrically, this says the direct path between two points never exceeds the detour through the origin. This inequality appears constantly in analysis and provides essential bounds for estimation and proof.`,
//   after: ``,
//   link: '/complex-numbers/geometric-representation',
// },

//     obj5: {
//   title: `The Mathematical Theory: Complex Numbers as a Field`,
//   before: ``,
//   content: `Mathematics demands rigor beyond intuition. Before accepting $\\mathbb{C}$ as a legitimate number system, we must verify that it satisfies the structural requirements of a mathematical field. A field is a set equipped with addition and multiplication operations that obey eleven specific axioms — the same rules that govern the rational and real numbers.

// The verification proceeds systematically. Addition in $\\mathbb{C}$ is commutative: $z_1 + z_2 = z_2 + z_1$ for any pair of complex numbers. It is also associative: $(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$. An additive identity exists — the number $0 + 0i$ satisfies $z + 0 = z$ for every $z$. Every complex number possesses an additive inverse: the negative $-z = -a - bi$ fulfills $z + (-z) = 0$.

// Multiplication follows parallel rules. The operation is commutative and associative. The multiplicative identity $1 + 0i$ satisfies $z \\cdot 1 = z$. Every nonzero complex number has a multiplicative inverse $z^{-1}$ such that $z \\cdot z^{-1} = 1$. The formula for this inverse employs the [conjugate](!/complex-numbers/complex-conjugate): $z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - bi}{a^2 + b^2}$.

// The distributive law bridges addition and multiplication: $z_1 \\cdot (z_2 + z_3) = z_1 \\cdot z_2 + z_1 \\cdot z_3$. With all eleven axioms confirmed, $\\mathbb{C}$ earns its status as a field — an algebraic structure where arithmetic behaves predictably and division by any nonzero element remains possible.

// Yet $\\mathbb{C}$ differs from $\\mathbb{R}$ in one critical respect: it lacks order. No definition of "less than" or "greater than" extends consistently to complex numbers. We cannot arrange them on a line from smallest to largest. The complex field trades this linear ordering for something arguably more powerful — algebraic completeness, where every polynomial equation finds its solutions.`,
//   after: ``,
//   link: '',
// },

//     obj6: {
//   title: `Trigonometric Representation: Radius and Argument`,
//   before: ``,
//   content: `The algebraic form $z = a + bi$ serves well for addition and subtraction, but multiplication and powers become unwieldy as expressions grow complex. A different representation emerges from the [geometric perspective](!/complex-numbers/geometric-representation): instead of describing where a point lies using horizontal and vertical coordinates, we specify how far it sits from the origin and what angle it makes with the positive real axis.

// The distance from the origin is the [modulus](!/complex-numbers/absolute-value) $r = |z| = \\sqrt{a^2 + b^2}$, computed through the Pythagorean theorem. The angle $\\theta$, called the argument and written $\\arg(z)$, measures the counterclockwise rotation from the positive real axis to the line connecting the origin to $z$. Together, these two values determine the number completely.

// The connection between forms follows from basic trigonometry. If a point lies at distance $r$ and angle $\\theta$, its horizontal coordinate equals $r\\cos\\theta$ and its vertical coordinate equals $r\\sin\\theta$. Thus $z = r\\cos\\theta + ir\\sin\\theta$, which factors as $z = r(\\cos\\theta + i\\sin\\theta)$. Mathematicians abbreviate this as $z = r\\text{cis}\\theta$, where "cis" stands for "cosine plus i sine."

// Converting from algebraic to [trigonometric form](!/complex-numbers/trigonometric-form) requires finding both $r$ and $\\theta$. The modulus comes directly from $r = \\sqrt{a^2 + b^2}$. The argument requires more care: while $\\tan\\theta = \\frac{b}{a}$ provides a starting point, the actual quadrant of $z$ determines whether adjustments are needed. A number in the second quadrant has a different argument than one in the fourth, even if both share the same tangent value.

// Certain angles deserve memorization. Numbers on the positive real axis have argument $0°$. Pure positive imaginaries point straight up at $90°$. Negative reals aim backward at $180°$. Negative imaginaries point downward at $270°$ or equivalently $-90°$. Recognizing these special cases accelerates computation and builds geometric intuition for how arguments behave.

// The true power of trigonometric form reveals itself in multiplication and division. When two numbers multiply, their moduli multiply and their arguments add: $z_1 \\cdot z_2 = r_1 r_2 \\text{cis}(\\theta_1 + \\theta_2)$. Division works inversely — moduli divide, arguments subtract. These elegant rules transform tedious algebraic expansion into simple arithmetic on lengths and angles.`,
//   after: ``,
//   link: '/complex-numbers/trigonometric-form',
// },

//     obj7: {
//   title: `Exponential Form and Euler's Formula`,
//   before: ``,
//   content: `The [trigonometric form](!/complex-numbers/trigonometric-form) $r\\text{cis}\\theta$ simplifies multiplication beautifully, but an even more elegant representation exists. In the eighteenth century, Leonhard Euler discovered a remarkable connection between exponential functions and trigonometry that would reshape mathematics forever: the identity $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$.

// This equation appears almost magical at first glance. The left side involves raising a real number to an imaginary power — an operation with no obvious meaning. Yet when we extend the exponential function into the complex domain through its infinite series expansion, the formula emerges naturally. The real parts collect to form cosine, the imaginary parts assemble into sine, and the equality holds for every real angle $\\theta$.

// From Euler's formula flows the [exponential form](!/complex-numbers/exponential-form) of a complex number: $z = re^{i\\theta}$, where $r$ is the modulus and $\\theta$ is the argument. This notation is mathematically equivalent to $r\\text{cis}\\theta$ but carries computational advantages. Standard exponent rules now apply directly to complex arithmetic. Multiplication becomes $z_1 \\cdot z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}$ — we simply multiply the coefficients and add the exponents. Division follows as $\\frac{z_1}{z_2} = \\frac{r_1}{r_2}e^{i(\\theta_1 - \\theta_2)}$.

// Powers reduce to almost trivial calculation. Raising $z = re^{i\\theta}$ to the $n$-th power yields $z^n = r^n e^{in\\theta}$. No binomial expansion, no collecting terms, no tracking powers of $i$ — just raise the modulus to the power and multiply the argument by $n$. This efficiency becomes indispensable when computing high powers or extracting roots.

// One specialization of Euler's formula achieves legendary status among mathematicians. Setting $\\theta = \\pi$ produces $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1$, which rearranges to $e^{i\\pi} + 1 = 0$. This single equation — known as Euler's Identity — connects five of mathematics' most fundamental constants: $e$, $i$, $\\pi$, $1$, and $0$. It unites exponential growth, imaginary numbers, circular geometry, multiplicative identity, and additive identity into one compact statement, often celebrated as the most beautiful formula in all of mathematics.`,
//   after: ``,
//   link: '/complex-numbers/exponential-form',
// },

//     obj8: {
//   title: `De Moivre's Theorem and $n$-th Order Roots`,
//   before: ``,
//   content: `The [exponential form](!/complex-numbers/exponential-form) hints at a powerful pattern: raising $z = r\\text{cis}\\theta$ to the $n$-th power multiplies the argument by $n$ while raising the modulus to that power. Abraham de Moivre formalized this observation into the theorem bearing his name: $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ for any integer $n$. In compact notation, $(\\text{cis}\\theta)^n = \\text{cis}(n\\theta)$.

// The practical formula extends to any complex number in [trigonometric form](!/complex-numbers/trigonometric-form): $z^n = r^n\\text{cis}(n\\theta)$. Computing $(1 + i)^{20}$ through algebraic expansion would require enormous effort, but [De Moivre's theorem](!/complex-numbers/demoivre-theorem) reduces it to routine calculation. First convert: $1 + i = \\sqrt{2}\\text{cis}(45°)$. Then apply the formula: $(\\sqrt{2})^{20}\\text{cis}(20 \\cdot 45°) = 1024\\text{cis}(900°) = 1024\\text{cis}(180°) = -1024$. What could have been pages of algebra becomes three lines.

// The theorem's true depth emerges when we reverse direction and seek roots rather than powers. Given a complex number $w$, what values of $z$ satisfy $z^n = w$? The answer reveals geometric elegance: exactly $n$ distinct roots exist, and they distribute themselves evenly around a circle centered at the origin.

// If $w = R\\text{cis}\\phi$, the $n$-th roots follow the formula $z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$ for $k = 0, 1, 2, \\ldots, n-1$. Each root shares the same modulus $R^{1/n}$, placing all of them on a circle of that radius. Their arguments differ by exactly $\\frac{360°}{n}$, spacing them uniformly like vertices of a regular polygon.

// The roots of unity — solutions to $z^n = 1$ — deserve special attention. Since $1 = 1\\text{cis}(0°)$, the $n$-th roots of unity are $z_k = \\text{cis}\\left(\\frac{360°k}{n}\\right)$. For $n = 4$, the fourth roots of unity are $1$, $i$, $-1$, and $-i$, forming a square on the unit circle. For $n = 6$, we obtain a regular hexagon. These roots appear throughout mathematics: in Fourier analysis, in polynomial factorization, in signal processing, and in the study of symmetry. The primitive root $\\omega = \\text{cis}\\left(\\frac{360°}{n}\\right)$ generates all others as powers: $\\omega^0, \\omega^1, \\omega^2, \\ldots, \\omega^{n-1}$.`,
//   after: ``,
//   link: '/complex-numbers/demoivre-theorem',
// },

//     obj9: {
//   title: `Complex Equations and Polynomial Theory`,
//   before: ``,
//   content: `The complex number system achieves what no smaller number system can: it provides a home for every polynomial root. This completeness, formalized in the Fundamental Theorem of Algebra, states that every non-constant polynomial with complex coefficients possesses at least one complex root. The immediate consequence transforms our understanding of polynomials: a polynomial of degree $n$ factors completely into exactly $n$ linear terms over $\\mathbb{C}$, meaning it has precisely $n$ roots when counted with multiplicity.

// Consider the equation $x^4 + 1 = 0$, which has no real solutions since $x^4$ is always non-negative. In $\\mathbb{C}$, four distinct roots exist, evenly spaced around the unit circle at arguments $45°$, $135°$, $225°$, and $315°$. The [geometric representation](!/complex-numbers/geometric-representation) reveals their symmetric arrangement, while [De Moivre's theorem](!/complex-numbers/demoivre-theorem) provides the computational machinery to find them.

// [Vieta's formulas](!/complex-numbers/equations-polynomials) establish a profound connection between a polynomial's roots and its coefficients. For a quadratic $z^2 + bz + c = 0$ with roots $z_1$ and $z_2$, the sum of roots equals $-b$ and the product equals $c$. These relationships extend to higher degrees: for a cubic, the sum of roots, the sum of pairwise products, and the product of all three roots each correspond to specific coefficients. This bridge between algebra and the structure of solutions enables problem-solving techniques unavailable through direct calculation.

// Polynomials with real coefficients exhibit special behavior: their non-real roots always appear in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $z_0$ satisfies a real polynomial, so does $\\bar{z_0}$. This symmetry explains why real quadratics either have two real roots or two complex conjugates — never one of each. The geometric interpretation places conjugate pairs as reflections across the real axis, preserving the polynomial's real character.

// Certain equations showcase the interplay between conjugation and powers. The equation $z^n = \\bar{z}$ yields exactly $n + 2$ solutions: zero itself, plus $n + 1$ values distributed on the unit circle. Solving such equations requires translating into [trigonometric form](!/complex-numbers/trigonometric-form), applying the constraint that $r^n e^{in\\theta} = re^{-i\\theta}$, and extracting the permissible values of $r$ and $\\theta$. These techniques, combining algebraic manipulation with geometric insight, represent the full power of complex number theory applied to equation solving.`,
//   after: ``,
//   link: '/complex-numbers/equations-polynomials',
// },
//     obj10:{
//       title:`The Three Forms at a Glance`,
//       content:`The sections above introduce three equivalent ways of writing a complex number — algebraic, trigonometric, and exponential. Each excels at a different kind of computation. The table below collects them side by side: how each form is written, what it is best for, how the major operations look, and how to convert from algebraic form. Use it to choose the right representation before starting a calculation, and to navigate to the dedicated page for each form.`,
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
//   title: "The Evolution of Numbers: From Counting to Complexity",
//   content: `
//   Mathematics began with natural numbers ($\\mathbb{N}$) for counting, but as we attempted to solve more equations, we had to "expand the bag". We added whole numbers ($\\mathbb{Z}$) for negatives, rational numbers ($\\mathbb{Q}$) for quotients, and real numbers ($\\mathbb{R}$) for values like $\\sqrt{2}$. However, the "R-bag" failed to solve the equation $x^2 + 1 = 0$, leading to the birth of the Complex Numbers ($\\mathbb{C}$).
//   `
// }


//   const faqQuestions = {
//     obj1: {
//       question: "What is the imaginary unit i?",
//       answer: "The imaginary unit i is defined as the number whose square equals -1, written as i² = -1. It was introduced because no real number squared can produce a negative result, yet the equation x² + 1 = 0 requires such a solution."
//     },
//     obj2: {
//       question: "What is the pattern of powers of i?",
//       answer: "The powers of i follow a cyclic pattern that repeats every four steps: i¹ = i, i² = -1, i³ = -i, i⁴ = 1, then the cycle repeats. To find any power of i, divide the exponent by 4 and use the remainder to determine the result."
//     },
//     obj3: {
//       question: "What is a complex conjugate?",
//       answer: "For a complex number z = a + bi, its conjugate is z̄ = a - bi, obtained by flipping the sign of the imaginary part. Geometrically, the conjugate is a reflection of z across the real axis in the complex plane."
//     },
//     obj4: {
//       question: "What happens when you multiply a complex number by its conjugate?",
//       answer: "When a complex number z = a + bi is multiplied by its conjugate z̄ = a - bi, the result is always a real non-negative number: z · z̄ = a² + b². This equals the square of the modulus: |z|² = z · z̄."
//     },
//     obj5: {
//       question: "How do you divide complex numbers?",
//       answer: "To divide complex numbers, multiply both numerator and denominator by the conjugate of the denominator. This converts the denominator to a real number (since z · z̄ is always real), allowing you to express the result in standard a + bi form."
//     },
//     obj6: {
//       question: "What is the complex plane?",
//       answer: "The complex plane (also called the Argand diagram) is a two-dimensional representation where every complex number z = a + bi corresponds to the point (a, b). The horizontal axis represents real numbers and the vertical axis represents pure imaginary numbers."
//     },
//     obj7: {
//       question: "Why can't complex numbers be ordered?",
//       answer: "Complex numbers cannot be ordered because they exist in a two-dimensional plane rather than on a line. We cannot say one complex number is 'greater than' another in any consistent way. Only the modulus (distance from origin) provides a sense of size."
//     },
//     obj8: {
//       question: "What is the trigonometric form of a complex number?",
//       answer: "The trigonometric form expresses a complex number as z = r(cos θ + i sin θ) or z = r cis θ, where r is the modulus (distance from origin) and θ is the argument (angle from the positive real axis). This form simplifies multiplication and division."
//     },
//     obj9: {
//       question: "What is Euler's formula?",
//       answer: "Euler's formula states that e^(iθ) = cos θ + i sin θ, connecting exponential functions with trigonometry. This remarkable identity allows complex numbers to be written in exponential form as z = re^(iθ), making powers and roots much easier to compute."
//     },
//     obj10: {
//       question: "What is Euler's Identity?",
//       answer: "Euler's Identity is e^(iπ) + 1 = 0, obtained by setting θ = π in Euler's formula. It connects five fundamental mathematical constants (e, i, π, 1, and 0) in one equation and is often called the most beautiful formula in mathematics."
//     },
//     obj11: {
//       question: "What is De Moivre's theorem?",
//       answer: "De Moivre's theorem states that (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) for any integer n. For a complex number in trigonometric form, this means zⁿ = rⁿ cis(nθ), making it easy to compute high powers without algebraic expansion."
//     },
//     obj12: {
//       question: "What is the Fundamental Theorem of Algebra?",
//       answer: "The Fundamental Theorem of Algebra states that every non-constant polynomial with complex coefficients has at least one complex root. This means a polynomial of degree n has exactly n roots (counting multiplicity) in the complex numbers, making ℂ algebraically complete."
//     }
//   }


//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Complex Numbers Basics",
//       "description": "A guided tour of complex numbers from first principles: the imaginary unit, algebraic, trigonometric and exponential forms, arithmetic and conjugates, the complex plane, Euler formula, De Moivre theorem, and polynomial roots.",
//       "url": "https://www.learnmathclass.com/complex-numbers/basics",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Complex Numbers"
//       },
//       "teaches": [
//         "Definition and properties of the imaginary unit i",
//         "Algebraic form z = a + bi and complex conjugates",
//         "Arithmetic operations in the complex field",
//         "Geometric representation on the complex plane",
//         "Trigonometric and exponential forms of complex numbers",
//         "Euler's formula and Euler's Identity",
//         "De Moivre's theorem for powers and roots",
//         "The Fundamental Theorem of Algebra",
//         "Side-by-side reference of algebraic, trigonometric, and exponential forms"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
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
//           "name": "Complex Numbers",
//           "item": "https://www.learnmathclass.com/complex-numbers"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Basics",
//           "item": "https://www.learnmathclass.com/complex-numbers/basics"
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


//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj1Table,
//          obj3Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Complex Numbers Basics: Core Concepts and Forms | Learn Math Class",
//         description: "A guided tour of complex numbers from first principles: the imaginary unit, algebraic, trigonometric and exponential forms, arithmetic and conjugates, the complex plane, Euler formula, De Moivre theorem, and polynomial roots.",
//         // Surfaced on the /complex-numbers hub via buildSectionData extraction.
//         hubDescription: "A complete guided tour of complex numbers on one page: why the imaginary unit exists, the algebraic, trigonometric and exponential forms, arithmetic with conjugates, the complex plane, the field axioms, the Euler formula, the De Moivre theorem with n-th roots, and the Fundamental Theorem of Algebra — with reference tables for the powers of i, the four operations, the roots of unity, and the three forms side by side.",
//         keywords: keyWords.join(", "),
//         url: "/complex-numbers/basics",
//          name: "Complex Numbers Basics"
//       },
        
//        }
//     }
//    }

// export default function ComplexNumbersBasicsPage({seoData, sectionsContent, introContent, obj1Table, obj3Table, obj8Table, summaryTable, faqQuestions, schemas}) {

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
//           <div
//             key={'obj1-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj1Table }}
//           />,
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
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//           <div
//             key={'obj3-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj3Table }}
//           />,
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
//           <div
//             key={'obj8-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj8Table }}
//           />,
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
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
// ]

//   return (
//    <>
//    <Head>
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Complex Numbers Basics: From the Imaginary Unit to Polynomial Roots</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//    showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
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
//    </>
//   )
// }


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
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
import complexExplorerDiagrams from '@/app/components/calculators/complex-numbers/complexExplorerDiagrams'
import conjugateModulusDiagrams from '@/app/components/calculators/complex-numbers/conjugateModulusDiagrams'
import polarRectangularDiagrams from '@/app/components/calculators/complex-numbers/polarRectangularDiagrams'
import deMoivreDiagrams from '@/app/components/calculators/complex-numbers/deMoivreDiagrams'
import eulerFormulaDiagrams from '@/app/components/calculators/complex-numbers/eulerFormulaDiagrams'
import renderComplexRoots from '@/app/utils/illustrations/complex-numbers/plane/complexRoots'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import complexNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/complex-numbers'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">i&#178; = &#8722;1</text><line x1="14" y1="50.0" x2="66" y2="50.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="30" x2="40.0" y2="70" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="65" y="48.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="34" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><circle cx="52.0" cy="41.0" r="2.4" fill="#185FA5"/><circle cx="25.0" cy="44.0" r="2.4" fill="#854F0B"/><circle cx="46.0" cy="61.0" r="2.4" fill="#27500A"/></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("The Three Forms at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"[Algebraic](!/complex-numbers/algebraic-form)","type":"text"},{"id":"c2","name":"[Trigonometric](!/complex-numbers/trigonometric-form)","type":"text"},{"id":"c3","name":"[Exponential](!/complex-numbers/exponential-form)","type":"text"}],"items":[{"id":"r1","name":"Notation","values":{"c1":"z = a + bi","c2":"z = r(cos θ + i sin θ) = r cis θ","c3":"z = re$^{iθ}$"}},{"id":"r2","name":"Best for","values":{"c1":"addition, subtraction, equality, real/imaginary part extraction","c2":"multiplication, division, geometric reasoning","c3":"powers, roots, calculus, theoretical work"}},{"id":"r3","name":"Multiplication z₁·z₂","values":{"c1":"distribute and substitute i² = −1","c2":"r₁r₂ cis(θ₁ + θ₂)","c3":"r₁r₂ e$^{i(θ₁+θ₂)}$"}},{"id":"r4","name":"Powers zⁿ","values":{"c1":"binomial expansion — tedious for large n","c2":"rⁿ cis(nθ) ([De Moivre](!/complex-numbers/demoivre-theorem))","c3":"rⁿ e$^{inθ}$"}},{"id":"r5","name":"Conversion from algebraic","values":{"c1":"already standard form","c2":"r = √(a² + b²), θ = arg(z) (mind the quadrant)","c3":"same r and θ as trigonometric form"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("De Moivre's Theorem and n-th Order Roots"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n","features":[{"id":"c1","name":"n-th roots of unity","type":"text"},{"id":"c2","name":"Geometric figure on the unit circle","type":"text"},{"id":"c3","name":"Primitive root ω","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"1, −1","c2":"two opposite points on the real axis","c3":"−1"}},{"id":"r2","name":"3","values":{"c1":"1, cis(120°), cis(240°)","c2":"equilateral triangle","c3":"cis(120°)"}},{"id":"r3","name":"4","values":{"c1":"1, i, −1, −i","c2":"square","c3":"i"}},{"id":"r4","name":"6","values":{"c1":"1, cis(60°), cis(120°), −1, cis(240°), cis(300°)","c2":"regular hexagon","c3":"cis(60°)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Arithmetic Operations: Calculating in \mathbb{C}"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Rule","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Addition","values":{"c1":"add real parts, add imaginary parts separately","c2":"(3 + 2i) + (1 − 5i) = 4 − 3i"}},{"id":"r2","name":"Subtraction","values":{"c1":"subtract real parts, subtract imaginary parts separately","c2":"(3 + 2i) − (1 − 5i) = 2 + 7i"}},{"id":"r3","name":"Multiplication","values":{"c1":"distribute (FOIL), then replace i² with −1","c2":"(2 + 3i)(4 − i) = 11 + 10i"}},{"id":"r4","name":"Division","values":{"c1":"multiply numerator and denominator by the [conjugate](!/complex-numbers/complex-conjugate) of the denominator","c2":"(3 + 2i) ⁄ (1 − 4i) = (−5 + 14i) ⁄ 17"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj1Table ("The Imaginary Unit (i) and Pure Imaginary Numbers"); converted from the table's own cells.
const fm_obj1Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n mod 4","features":[{"id":"c1","name":"iⁿ","type":"text"},{"id":"c2","name":"Examples","type":"text"}],"items":[{"id":"r1","name":"0","values":{"c1":"1","c2":"i⁰ = 1, i⁴ = 1, i⁸ = 1"}},{"id":"r2","name":"1","values":{"c1":"i","c2":"i¹ = i, i⁵ = i, i⁹ = i"}},{"id":"r3","name":"2","values":{"c1":"−1","c2":"i² = −1, i⁶ = −1, i¹⁰ = −1"}},{"id":"r4","name":"3","values":{"c1":"−i","c2":"i³ = −i, i⁷ = −i, i¹¹ = −i"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy", here: "#10" },
    ] },
    { title: "More complex number methods", items: [
      { skill: "Multiply and divide complex numbers in polar form", href: "/complex-numbers/methods/multiply-divide-polar", desc: "Multiply or divide the moduli, add or subtract the arguments, and bring the angle back into $(-\\pi, \\pi]$.", level: "composite" },
      { skill: "Raise a complex number to a power with De Moivre's theorem", href: "/complex-numbers/methods/de-moivre-powers", desc: "Write the number in polar form, raise the modulus to the power, multiply the angle by it, and convert back.", level: "composite" },
      { skill: "Convert a complex number to polar form", href: "/complex-numbers/methods/rectangular-to-polar", desc: "Find the modulus $r$, find the argument from $\\tan\\theta = \\frac{b}{a}$ with a quadrant check, and write $r(\\cos\\theta + i\\sin\\theta)$.", level: "composite" },
      { skill: "Add or subtract complex numbers", href: "/complex-numbers/methods#add-subtract-complex", desc: "Two complex numbers in the form $a + bi$ are joined by a plus or minus sign: $(2 + 3i) + (5 - i)$, $(4 - 3i) - (1 - 5i)$.", level: "atomic" },
      { skill: "Multiply complex numbers", href: "/complex-numbers/methods/multiply-complex", desc: "Expand the brackets term by term, replace $i^2$ with $-1$, and collect the real and imaginary parts.", level: "composite" },
      { skill: "Divide complex numbers", href: "/complex-numbers/methods/divide-complex", desc: "Multiply the top and bottom by the conjugate of the denominator, so the denominator becomes the real number $c^2 + d^2$.", level: "composite" },
      { skill: "Find the square roots of a complex number", href: "/complex-numbers/methods/complex-square-roots", desc: "Set $(x + yi)^2 = a + bi$, use $x^2 - y^2 = a$ and $x^2 + y^2 = |w|$, and pick the signs from $2xy = b$.", level: "composite" },
      { skill: "Find the nth roots of a complex number", href: "/complex-numbers/methods/nth-roots", desc: "Write $w$ in polar form, take the real $n$th root of its modulus, and spread $n$ angles $\\frac{\\varphi + 2\\pi k}{n}$ evenly around the circle.", level: "composite" },
      { skill: "Convert a complex number from polar to rectangular form", href: "/complex-numbers/methods/polar-to-rectangular", desc: "Evaluate $\\cos\\theta$ and $\\sin\\theta$, multiply both by $r$, and write $a + bi$.", level: "composite" },
      { skill: "Write a complex number in exponential form", href: "/complex-numbers/methods/exponential-form", desc: "Find $r$ and $\\theta$ in radians and write $re^{i\\theta}$; go back with Euler's formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/basics')

  const keyWords = [
    "complex numbers",
    "imaginary unit",
    "imaginary numbers",
    "complex conjugate",
    "complex plane",
    "Argand diagram",
    "modulus of complex number",
    "argument of complex number",
    "Euler's formula",
    "exponential form complex numbers",
    "trigonometric form complex numbers",
    "De Moivre's theorem",
    "roots of unity",
    "complex number operations",
    "fundamental theorem of algebra"
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj1 — aggregation: powers of i cycle, indexed by n mod 4
  const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n mod 4</th>
      <th style="${tableHeaders.aggregation} text-align: center;">i<sup>n</sup></th>
      <th style="${tableHeaders.aggregation}">Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>0</sup> = 1, &nbsp; i<sup>4</sup> = 1, &nbsp; i<sup>8</sup> = 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>1</sup> = i, &nbsp; i<sup>5</sup> = i, &nbsp; i<sup>9</sup> = i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">−1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i<sup>2</sup> = −1, &nbsp; i<sup>6</sup> = −1, &nbsp; i<sup>10</sup> = −1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">−i</td>
      <td style="padding: 12px 15px; color: #34495e;">i<sup>3</sup> = −i, &nbsp; i<sup>7</sup> = −i, &nbsp; i<sup>11</sup> = −i</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: the four operations in algebraic form
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Rule</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">add real parts, add imaginary parts separately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) + (1 − 5i) = 4 − 3i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Subtraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subtract real parts, subtract imaginary parts separately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(3 + 2i) − (1 − 5i) = 2 + 7i</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute (FOIL), then replace i<sup>2</sup> with −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2 + 3i)(4 − i) = 11 + 10i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Division</td>
      <td style="padding: 12px 15px; color: #34495e;">multiply numerator and denominator by the <a href="/complex-numbers/complex-conjugate" style="${linkStyle}">conjugate</a> of the denominator</td>
      <td style="padding: 12px 15px; color: #34495e;">(3 + 2i) ⁄ (1 − 4i) = (−5 + 14i) ⁄ 17</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: n-th roots of unity catalog
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n</th>
      <th style="${tableHeaders.aggregation}">n-th roots of unity</th>
      <th style="${tableHeaders.aggregation}">Geometric figure on the unit circle</th>
      <th style="${tableHeaders.aggregation}">Primitive root ω</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two opposite points on the real axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; cis(120°), &nbsp; cis(240°)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equilateral triangle</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cis(120°)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1, &nbsp; i, &nbsp; −1, &nbsp; −i</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">i</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; color: #34495e;">1, &nbsp; cis(60°), &nbsp; cis(120°), &nbsp; −1, &nbsp; cis(240°), &nbsp; cis(300°)</td>
      <td style="padding: 12px 15px; color: #34495e;">regular hexagon</td>
      <td style="padding: 12px 15px; color: #34495e;">cis(60°)</td>
    </tr>
  </tbody>
</table>
`

  // obj10 — summary: the three forms of a complex number side by side
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}"><a href="/complex-numbers/algebraic-form" style="${linkStyle}">Algebraic</a></th>
      <th style="${tableHeaders.summary}"><a href="/complex-numbers/trigonometric-form" style="${linkStyle}">Trigonometric</a></th>
      <th style="${tableHeaders.summary}"><a href="/complex-numbers/exponential-form" style="${linkStyle}">Exponential</a></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Notation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = a + bi</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = r(cos θ + i sin θ) = r cis θ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z = re<sup>iθ</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Best for</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">addition, subtraction, equality, real/imaginary part extraction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplication, division, geometric reasoning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">powers, roots, calculus, theoretical work</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiplication z<sub>1</sub>·z<sub>2</sub></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute and substitute i<sup>2</sup> = −1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> cis(θ<sub>1</sub> + θ<sub>2</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sub>1</sub>r<sub>2</sub> e<sup>i(θ<sub>1</sub>+θ<sub>2</sub>)</sup></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Powers z<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">binomial expansion — tedious for large n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sup>n</sup> cis(nθ) &nbsp; (<a href="/complex-numbers/demoivre-theorem" style="${linkStyle}">De Moivre</a>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r<sup>n</sup> e<sup>inθ</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Conversion from algebraic</td>
      <td style="padding: 12px 15px; color: #34495e;">already standard form</td>
      <td style="padding: 12px 15px; color: #34495e;">r = √(a² + b²), &nbsp; θ = arg(z) (mind the quadrant)</td>
      <td style="padding: 12px 15px; color: #34495e;">same r and θ as trigonometric form</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 2, "Algebraic Representation and the
    // Complex Conjugate") — template E, widening. Running instance: quadratic
    // equations with and without real solutions; x² − 2x + 5 = 0 has the
    // complex solutions 1 ± 2i. Old obj2 text is kept in sectionsContent.obj2,
    // unused; its four formula boxes, formulas link, pitfall aside, nine
    // passages and the conj demo frame with its line are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciSolveTable = ciTableOpen(['equation', 'real solutions', 'solutions once i is allowed']) +
      ciRow(['x² − 4 = 0', '−2, 2', '−2, 2']) +
      ciRow(['x² + 1 = 0', 'none', '−i, i'], { shade: true }) +
      ciRow(['x² + 4 = 0', 'none', '−2i, 2i']) +
      ciRow(['x² − 2x + 5 = 0', 'none', '1 − 2i, 1 + 2i'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
      '</tbody></table>'

    const sectionsContent={
      obj0: {
  title: `Key Terms`,
  content: `
## Foundations
 
- [Complex Number](!/complex-numbers/definitions#complex_number) — a number of the form $z = a + bi$
- [Imaginary Unit](!/complex-numbers/definitions#imaginary_unit) — the number $i$ satisfying $i^2 = -1$
- [Imaginary Number](!/complex-numbers/definitions#imaginary_number) — a number of the form $bi$ with $b \\neq 0$
- [Pure Imaginary Number](!/complex-numbers/definitions#pure_imaginary_number) — a complex number with zero real part
- [Real Part](!/complex-numbers/definitions#real_part) — the component $a$ in $z = a + bi$
- [Imaginary Part](!/complex-numbers/definitions#imaginary_part) — the coefficient $b$ in $z = a + bi$
- [Algebraic Form](!/complex-numbers/definitions#algebraic_form) — the standard representation $z = a + bi$
 
## Representations
 
- [Complex Plane](!/complex-numbers/definitions#complex_plane) — the two-dimensional plane for visualizing complex numbers
- [Modulus](!/complex-numbers/definitions#modulus) — the distance $|z|$ from the origin
- [Argument](!/complex-numbers/definitions#argument) — the angle $\\theta$ from the positive real axis
- [Trigonometric Form](!/complex-numbers/definitions#trigonometric_form) — representation as $r(\\cos\\theta + i\\sin\\theta)$
- [Exponential Form](!/complex-numbers/definitions#exponential_form) — representation as $re^{i\\theta}$
 
## Operations & Structure
 
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — the reflection $\\overline{z} = a - bi$
- [Additive Inverse](!/complex-numbers/definitions#additive_inverse) — the number $-z$ that sums to zero
- [Multiplicative Inverse](!/complex-numbers/definitions#multiplicative_inverse) — the number $z^{-1}$ that multiplies to one
- [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — solutions to $z^n = 1$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},
 

    obj1: {
  title: `The Imaginary Unit ($i$) and Pure Imaginary Numbers`,
  before: ``,
  content: `The real number system, despite its vastness, cannot solve every equation. The simple polynomial $x^2 + 1 = 0$ has no solution among real numbers because no real number squared produces a negative result. This limitation is met by a new number: the [imaginary unit](!/complex-numbers/imaginary-numbers) $i$, where $i^2 = -1$.

From this single definition, an entire class of numbers emerges. Pure imaginary numbers take the form $bi$ where $b$ is real — examples include $3i$, $-7i$, and $\\frac{1}{2}i$. These numbers exist on their own axis, perpendicular to the real number line.

The powers of $i$ follow a cyclic pattern that repeats every four steps: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, then back to $i$. This cycle provides a shortcut for computing any power of $i$ — simply divide the exponent by 4 and use the remainder.`,
  after: ``,
  link: '/complex-numbers/imaginary-numbers',
},

obj2: {
  title: `Algebraic Representation and the Complex Conjugate`,
  before: ``,
  content: `Every complex number can be written in [algebraic form](!/complex-numbers/algebraic-form) (also called **standard form**):

@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The variables $a$ and $b$ represent ordinary real numbers, while $i$ is the imaginary unit satisfying:

@academic[formula_callout:Algebraic Representation and the Complex Conjugate
$$i^2 = -1$$]@

The letters $a$ and $b$ are conventional choices — using $x$ and $y$ or any other symbols works equally well. The symbols this section builds on — $i$, $Re(z)$, $Im(z)$, $\\bar{z}$ and the rest — are catalogued among the [complex number symbols](!/math-symbols/complex-numbers) with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.

Mathematicians assigned names to these components. The value $a$ is called the **real part**, and the value $b$ is called the **imaginary part**:

@academic[formula_callout:Algebraic Representation and the Complex Conjugate
$$Re(z) = a \\quad \\text{and} \\quad Im(z) = b$$]@

@academic[pitfall,aside:true,width:35%:Dropping the sign of the imaginary part
Reading $Im(4 - 5i)$ as $5$ drops the minus sign and moves the point from $(4, -5)$ up to $(4, 5)$, which is the conjugate. Written as $4 + (-5)i$, the number has $Im(z) = -5$.
[Read more](!#pitfall-dropping-the-sign-of-the-imaginary-part)]@

Note that the imaginary part is $b$ itself — a real number — not $bi$. The term "imaginary part" indicates which component of the number the value describes, not the nature of $b$ as a quantity.

This representation provides the foundation for arithmetic, comparison, and manipulation of complex numbers. For a complete treatment of the [algebraic form](!/complex-numbers/algebraic-form), including equality conditions, conjugate identities, and classification theorems, see the dedicated page.

For any $z = a + bi$, we construct its [conjugate](!/complex-numbers/complex-conjugate) by flipping the sign in front of $b$: thus $\\bar{z} = a - bi$. What does this operation actually do? On the [complex plane](!/complex-numbers/geometric-representation), it mirrors the point through the horizontal axis. Studying this picture makes the abstract definition concrete — the conjugate sits at equal distance from the real axis, but on the opposite side.

Why does this matter? When $z$ meets $\\bar{z}$ through multiplication, something special occurs: $z \\cdot \\bar{z} = a^2 + b^2$, a value guaranteed to be real and non-negative. From here, two tests emerge for classification: if $z = \\bar{z}$, the number must be real; if $\\bar{z} = -z$, it must be pure imaginary.

The conjugate operation carries deep significance throughout complex mathematics. It enables division by eliminating imaginary numbers from denominators. It connects directly to the modulus through the identity $|z|^2 = z \\cdot \\bar{z}$. It preserves arithmetic structure: the conjugate of a sum equals the sum of conjugates, and the conjugate of a product equals the product of conjugates. These properties make the conjugate indispensable for proofs, simplifications, and computations across every branch of complex analysis. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate in full detail — its properties, its geometric meaning, and its applications to solving equations and simplifying expressions.`,
  after: ``,
  link: '/complex-numbers/algebraic-form',
},

notation: {
  title: `Complex Number Notation`,
  lead: `Three marks every complex-numbers page assumes before its own specialized notation begins: the letter that names the number, the two-part form that writes it, and the blackboard-bold symbol for the set holding all of them. The specialized marks live with their owning pages — the strip below says where.`,
  inherited: `$i$ itself is defined in **The Imaginary Unit** above and owned by [its dedicated page](!/complex-numbers/imaginary-numbers); the derived marks — $Re(z)$, $Im(z)$, $\\bar{z}$, $|z|$, $\\arg(z)$ — belong to the [algebraic form](!/complex-numbers/algebraic-form), [conjugate](!/complex-numbers/complex-conjugate), [modulus](!/complex-numbers/absolute-value) and [trigonometric form](!/complex-numbers/trigonometric-form) pages.`,
  entries: [
    {
      id: 'z-letter',
      tex: `$z$ · $w$`,
      read: `z — a complex number`,
      means: `The standing letter for a complex number, as $x$ stands for a real unknown. The letter itself is a signal: seeing $z$ announces that $a + bi$ arithmetic applies before any equation is read. A second number takes $w$.`,
      cases: `Enumeration falls to subscripts — the $z_1, z_2$ of **Arithmetic Operations** below; the same labeling job as the roots $x_1, x_2$ of [quadratic equations](!/algebra/equations/quadratic#notation), not the position-in-a-list job of [sequences](!/algebra/sequences/arithmetic#notation).`,
      alsoWritten: `$w = f(z)$ reserves $w$ for outputs in complex analysis; engineering's Laplace domain writes its complex variable $s = \\sigma + i\\omega$.`,
      confusedWith: `A real variable. Habits imported from the reals fail silently: $z^2 \\geq 0$ is false for $z = i$, and $z_1 < z_2$ is meaningless — complex numbers cannot be ordered, as **Geometric Representation** below shows.`,
    },
    {
      id: 'a-plus-bi',
      tex: `$a + bi$`,
      read: `a plus b i`,
      means: `The algebraic form as a mark: $a$ the real part, $b$ the coefficient of $i$ — two real numbers carrying one complex one. The plus is honest addition, yet nothing evaluates: the expression **is** the finished number.`,
      cases: `General work uses $a + bi$; concrete numbers go literal — $3 + 2i$, $-i$ (coefficient $1$ suppressed), bare $7$ ($b = 0$ unwritten). The padded spellings $1 + 0i$ and $0 + 0i$ of **The Mathematical Theory** below appear only where the classification itself is the point.`,
      alsoWritten: `$a + ib$ — the $i$-first order, obligatory once the coefficient grows: $\\cos\\theta + i\\sin\\theta$, never $\\cos\\theta + \\sin\\theta\\, i$. Complex analysis prefers $x + iy$, matching the plane's coordinates; electrical engineering swaps the [unit's letter](!/complex-numbers/imaginary-numbers) entirely, writing $a + jb$.`,
      confusedWith: `An unfinished sum. $3 + 2i$ reads like an addition awaiting an answer; it is the answer — the two parts never merge, and the “simplification” $(a + b)i$ is the standard first-week error.`,
    },
    {
      id: 'c-blackboard',
      tex: `$\\mathbb{C}$`,
      read: `C — the set of complex numbers`,
      means: `Blackboard bold for the set of every complex number: $\\mathbb{C} = \\{a + bi : a, b \\in \\mathbb{R}\\}$, the final link in the intro's chain $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$. The whole double-struck family is catalogued with the [set-theory symbols](!/math-symbols/set-theory), and the [mathematical keyboard](!/keyboard) carries $\\mathbb{C}$ directly.`,
      cases: `Membership declares domain: $z \\in \\mathbb{C}$ opens a statement the way $\\mathbf{v} \\in \\mathbb{R}^n$ does for [vectors](!/linear-algebra/vectors/basic-operations#notation); superscripted, $\\mathbb{C}^n$ names the space of complex $n$-tuples.`,
      alsoWritten: `Bold upright $\\mathbf{C}$ in older print — blackboard's double stroke began as chalk imitating bold type, then migrated back into books.`,
      confusedWith: `$\\mathbb{R}^2$. The complex plane and the real plane share their points, but $\\mathbb{R}^2$ has no multiplication of points — writing $\\mathbb{C}$ asserts the field structure of **The Mathematical Theory** below.`,
      sameGlyphElsewhere: `Italic $C$ is the integration constant of [indefinite integrals](!/calculus/integrals/indefinite#3) and the combination count $C(n, k)$ of [combinatorics](!/combinatorics/combinations) — unrelated jobs; the typeface is the only separator.`,
    },
  ],
  symbolsHref: `/math-symbols/complex-numbers`,
  symbolsLabel: `All complex number symbols`,
  parentHref: `/complex-numbers`,
  parentLabel: `Complex Numbers`,
},

    obj3: {
  title: `Arithmetic Operations: Calculating in $\\mathbb{C}$`,
  before: ``,
  content: `The four basic operations extend naturally from real numbers into the complex field, though each carries its own character. Two complex numbers are considered equal only when both their real parts match and their imaginary parts match — the equation $a + bi = c + di$ demands $a = c$ and $b = d$ simultaneously.

[Addition and subtraction](!/complex-numbers/operations) work exactly as intuition suggests: combine the real components together, combine the imaginary components together. Given $z_1 = 3 + 2i$ and $z_2 = 1 - 5i$, their sum becomes $(3 + 1) + (2 - 5)i = 4 - 3i$. No new techniques required — just careful bookkeeping of like terms.

@academic[pitfall,aside:true,width:35%:Subtracting only the real part
Writing $(5 + i) - (2 - 3i)$ as $5 + i - 2 - 3i$ takes away only the $2$ and gives $3 - 2i$. The minus applies to both parts of the second number: $5 + i - 2 + 3i = 3 + 4i$.
[Read more](!#pitfall-subtracting-only-the-real-part)]@

Subtraction uses the same bookkeeping: real parts are subtracted from real parts, and imaginary parts from imaginary parts. For the same pair, the real parts give $3 - 1 = 2$ and the imaginary parts give $2 - (-5) = 7$, so $z_1 - z_2 = 2 + 7i$, the value listed in the table below. A negative imaginary part in $z_2$ turns that second subtraction into an addition.

[Multiplication](!/complex-numbers/operations) demands more attention. We apply the distributive property as with any binomial product, but one crucial substitution changes everything: wherever $i^2$ appears, we replace it with $-1$.

@academic[example:Example
The product $(2 + 3i)(4 - i)$ expands to $8 - 2i + 12i - 3i^2$, and since $i^2 = -1$, this simplifies to $8 + 10i + 3 = 11 + 10i$.]@

[Division](!/complex-numbers/operations) presents the only genuine challenge. A complex number in the denominator violates standard mathematical convention — we need real denominators for final answers. The solution employs the [conjugate](!/complex-numbers/complex-conjugate): multiply both numerator and denominator by the conjugate of the denominator. This works because $z \\cdot \\bar{z}$ always produces a real number. The fraction $\\frac{3 + 2i}{1 - 4i}$ transforms through multiplication by $\\frac{1 + 4i}{1 + 4i}$, converting the denominator to the real value $1 + 16 = 17$ and allowing us to express the result in standard $a + bi$ form.

@academic[pitfall,aside:true,width:35%:Multiplying only the denominator
Multiplying just the denominator of $\\frac{3 + 2i}{1 - 4i}$ by $1 + 4i$ gives $\\frac{3 + 2i}{17}$, a different number. Both parts are multiplied: $\\frac{(3 + 2i)(1 + 4i)}{17} = \\frac{-5 + 14i}{17}$.
[Read more](!#pitfall-multiplying-only-the-denominator)]@

Multiplying by $\\frac{1 + 4i}{1 + 4i}$ is multiplying by $1$, so the value of the fraction does not change, only its form. Once the denominator is real, it divides the real part and the imaginary part of the numerator separately, which puts the answer in standard $a + bi$ form. The table below gives the finished quotient next to the other three operations.`,
  after: ``,
  link: '/complex-numbers/operations',
},

    obj4: {
  title: `Geometric Representation: The Complex Plane`,
  before: ``,
  content: `Numbers gain new meaning when we can see them. Every complex number $z = a + bi$ corresponds to a unique point $(a, b)$ on a two-dimensional plane. The horizontal axis carries the real numbers, the vertical axis carries the pure imaginary numbers, and every other complex number occupies the space between. This visualization, called the [complex plane](!/complex-numbers/geometric-representation) or Argand diagram, transforms abstract algebra into concrete geometry.

The placement of familiar numbers becomes immediate: real numbers like $3$ or $-2$ sit directly on the horizontal axis, pure imaginary numbers like $4i$ or $-i$ sit on the vertical axis, and the origin represents zero — the only number belonging to both categories simultaneously. A number like $3 + 2i$ appears at the point three units right and two units up from the origin.

This geometric perspective reveals structure invisible in pure algebra. The [conjugate](!/complex-numbers/complex-conjugate) $\\bar{z}$ appears as a reflection across the real axis. Addition of complex numbers follows the parallelogram rule familiar from vector mathematics. The [modulus](!/complex-numbers/absolute-value) $|z| = \\sqrt{a^2 + b^2}$ measures the straight-line distance from the origin to the point — a direct application of the Pythagorean theorem.

@academic[pitfall,aside:true,width:35%:Squaring the whole imaginary term
Putting $4i$ into the formula gives $|3 + 4i| = \\sqrt{3^2 + (4i)^2} = \\sqrt{-7}$, which is not a distance. The formula uses the imaginary part $b = 4$: $|3 + 4i| = \\sqrt{9 + 16} = 5$.
[Read more](!#pitfall-squaring-the-whole-imaginary-term)]@

For the point $3 + 4i$, the segment from the origin is the hypotenuse of a right triangle. Its horizontal leg runs along the real axis and its vertical leg runs parallel to the imaginary axis, and the lengths of the two legs are the coordinates of the point. The modulus is computed from those two lengths alone.

One fundamental difference separates $\\mathbb{C}$ from $\\mathbb{R}$: complex numbers cannot be ordered. We cannot say $3 + 2i$ is greater than $1 + 5i$ in any meaningful way. The real line has direction — numbers increase as we move right — but the complex plane extends in all directions equally. Only the modulus provides a sense of size, measuring how far each number lies from the origin.

`,
  contentAfterRule1: `

Geometrically, this says the direct path from $-z_2$ to $z_1$ never exceeds the detour through the origin. This inequality appears constantly in analysis and provides essential bounds for estimation and proof.`,
  after: ``,
  link: '/complex-numbers/geometric-representation',
},

    obj5: {
  title: `The Mathematical Theory: Complex Numbers as a Field`,
  before: ``,
  content: `Mathematics demands rigor beyond intuition. Before accepting $\\mathbb{C}$ as a legitimate number system, we must verify that it satisfies the structural requirements of a mathematical field. A field is a set equipped with addition and multiplication operations that obey eleven specific axioms — the same rules that govern the rational and real numbers.

The verification proceeds systematically. Addition in $\\mathbb{C}$ is commutative: $z_1 + z_2 = z_2 + z_1$ for any pair of complex numbers. It is also associative: $(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$. An additive identity exists — the number $0 + 0i$ satisfies $z + 0 = z$ for every $z$. Every complex number possesses an additive inverse: the negative $-z = -a - bi$ fulfills $z + (-z) = 0$.


Multiplication follows parallel rules. The operation is commutative and associative. The multiplicative identity $1 + 0i$ satisfies $z \\cdot 1 = z$. Every nonzero complex number has a multiplicative inverse $z^{-1}$ such that $z \\cdot z^{-1} = 1$. The formula for this inverse employs the [conjugate](!/complex-numbers/complex-conjugate): $z^{-1} = \\frac{\\bar{z}}{|z|^2} = \\frac{a - bi}{a^2 + b^2}$.

The distributive law bridges addition and multiplication: $z_1 \\cdot (z_2 + z_3) = z_1 \\cdot z_2 + z_1 \\cdot z_3$. With all eleven axioms confirmed, $\\mathbb{C}$ earns its status as a field — an algebraic structure where arithmetic behaves predictably and division by any nonzero element remains possible.

Yet $\\mathbb{C}$ differs from $\\mathbb{R}$ in one critical respect: it lacks order. No definition of "less than" or "greater than" extends consistently to complex numbers. We cannot arrange them from smallest to largest in a way that agrees with their addition and multiplication. The complex field trades this linear ordering for something arguably more powerful — algebraic completeness, where every polynomial equation finds its solutions.`,
  after: ``,
  link: '',
},

    obj6: {
  title: `Trigonometric Representation: Radius and Argument`,
  before: ``,
  content: `The algebraic form $z = a + bi$ serves well for addition and subtraction, but multiplication and powers become unwieldy as expressions grow complex. A different representation emerges from the [geometric perspective](!/complex-numbers/geometric-representation): instead of describing where a point lies using horizontal and vertical coordinates, we specify how far it sits from the origin and what angle it makes with the positive real axis.

The distance from the origin is the [modulus](!/complex-numbers/absolute-value) $r = |z| = \\sqrt{a^2 + b^2}$, computed through the Pythagorean theorem. The angle $\\theta$, called the argument and written $\\arg(z)$, measures the counterclockwise rotation from the positive real axis to the line connecting the origin to $z$. Together, these two values determine the number completely.

The connection between forms follows from basic trigonometry. If a point lies at distance $r$ and angle $\\theta$, its horizontal coordinate equals $r\\cos\\theta$ and its vertical coordinate equals $r\\sin\\theta$. Thus $z = r\\cos\\theta + ir\\sin\\theta$, which factors as $z = r(\\cos\\theta + i\\sin\\theta)$. Mathematicians abbreviate this as $z = r\\text{cis}\\theta$, where "cis" stands for "cosine plus i sine."

Converting from algebraic to [trigonometric form](!/complex-numbers/trigonometric-form) requires finding both $r$ and $\\theta$. The modulus comes directly from $r = \\sqrt{a^2 + b^2}$. The argument requires more care: while $\\tan\\theta = \\frac{b}{a}$ provides a starting point, the actual quadrant of $z$ determines whether adjustments are needed. A number in the second quadrant has a different argument than one in the fourth, even if both share the same tangent value.

Certain angles deserve memorization. Numbers on the positive real axis have argument $0°$. Pure positive imaginaries point straight up at $90°$. Negative reals aim backward at $180°$. Negative imaginaries point downward at $270°$ or equivalently $-90°$. Recognizing these special cases accelerates computation and builds geometric intuition for how arguments behave.

The true power of trigonometric form reveals itself in multiplication and division.

`,
  contentAfterRule2: `

Division works inversely — moduli divide, arguments subtract. These elegant rules transform tedious algebraic expansion into simple arithmetic on lengths and angles.`,
  after: ``,
  link: '/complex-numbers/trigonometric-form',
},

    obj7: {
  title: `Exponential Form and Euler's Formula`,
  before: ``,
  content: `The [trigonometric form](!/complex-numbers/trigonometric-form) $r\\text{cis}\\theta$ simplifies multiplication beautifully, but an even more elegant representation exists. In the eighteenth century, Leonhard Euler discovered a remarkable connection between exponential functions and trigonometry that would reshape mathematics forever: the identity $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$.


This equation appears almost magical at first glance. The left side involves raising a real number to an imaginary power — an operation with no obvious meaning. Yet when we extend the exponential function into the complex domain through its infinite series expansion, the formula emerges naturally. The real parts collect to form cosine, the imaginary parts assemble into sine, and the equality holds for every real angle $\\theta$.

From Euler's formula flows the [exponential form](!/complex-numbers/exponential-form) of a complex number: $z = re^{i\\theta}$, where $r$ is the modulus and $\\theta$ is the argument. This notation is mathematically equivalent to $r\\text{cis}\\theta$ but carries computational advantages. Standard exponent rules now apply directly to complex arithmetic. Multiplication becomes $z_1 \\cdot z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}$ — we simply multiply the coefficients and add the exponents. Division follows as $\\frac{z_1}{z_2} = \\frac{r_1}{r_2}e^{i(\\theta_1 - \\theta_2)}$.

Powers reduce to almost trivial calculation. Raising $z = re^{i\\theta}$ to the $n$-th power yields $z^n = r^n e^{in\\theta}$. No binomial expansion, no collecting terms, no tracking powers of $i$ — just raise the modulus to the power and multiply the argument by $n$. This efficiency becomes indispensable when computing high powers or extracting roots.

One specialization of Euler's formula achieves legendary status among mathematicians. Setting $\\theta = \\pi$ produces $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1$, which rearranges to $e^{i\\pi} + 1 = 0$. This single equation — known as Euler's Identity — connects five of mathematics' most fundamental constants: $e$, $i$, $\\pi$, $1$, and $0$. It unites exponential growth, imaginary numbers, circular geometry, multiplicative identity, and additive identity into one compact statement, often celebrated as the most beautiful formula in all of mathematics.`,
  after: ``,
  link: '/complex-numbers/exponential-form',
},

    obj8: {
  title: `De Moivre's Theorem and $n$-th Order Roots`,
  before: ``,
  content: `The [exponential form](!/complex-numbers/exponential-form) hints at a powerful pattern: raising $z = r\\text{cis}\\theta$ to the $n$-th power multiplies the argument by $n$ while raising the modulus to that power. Abraham de Moivre formalized this observation into the theorem bearing his name: $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ for any integer $n$. In compact notation, $(\\text{cis}\\theta)^n = \\text{cis}(n\\theta)$.

The practical formula extends to any complex number in [trigonometric form](!/complex-numbers/trigonometric-form): $z^n = r^n\\text{cis}(n\\theta)$.

@academic[example:Example
Computing $(1 + i)^{20}$ through algebraic expansion would require enormous effort, but [De Moivre's theorem](!/complex-numbers/demoivre-theorem) reduces it to routine calculation. First convert: $1 + i = \\sqrt{2}\\text{cis}(45°)$. Then apply the formula: $(\\sqrt{2})^{20}\\text{cis}(20 \\cdot 45°) = 1024\\text{cis}(900°) = 1024\\text{cis}(180°) = -1024$.]@

What could have been pages of algebra becomes three lines.

The theorem's true depth emerges when we reverse direction and seek roots rather than powers. Given a complex number $w$, what values of $z$ satisfy $z^n = w$? The answer reveals geometric elegance: exactly $n$ distinct roots exist, and they distribute themselves evenly around a circle centered at the origin.

If $w = R\\text{cis}\\phi$, the $n$-th roots follow the formula $z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$ for $k = 0, 1, 2, \\ldots, n-1$. Each root shares the same modulus $R^{1/n}$, placing all of them on a circle of that radius. Their arguments differ by exactly $\\frac{360°}{n}$, spacing them uniformly like vertices of a regular polygon.

@academic[pitfall,aside:true,width:35%:Stopping at one root
Answering $z^3 = 8$ with $z = 2$ alone finds one of three roots. With $8 = 8\\text{cis}(0°)$ and $k = 0, 1, 2$, the roots are $2$, $2\\text{cis}(120°) = -1 + \\sqrt{3}i$ and $2\\text{cis}(240°) = -1 - \\sqrt{3}i$.
[Read more](!#pitfall-stopping-at-one-root)]@

The roots of unity — solutions to $z^n = 1$ — deserve special attention. Since $1 = 1\\text{cis}(0°)$, the $n$-th roots of unity are $z_k = \\text{cis}\\left(\\frac{360°k}{n}\\right)$. For $n = 4$, the fourth roots of unity are $1$, $i$, $-1$, and $-i$, forming a square on the unit circle. For $n = 6$, we obtain a regular hexagon. These roots appear throughout mathematics: in Fourier analysis, in polynomial factorization, in signal processing, and in the study of symmetry. The primitive root $\\omega = \\text{cis}\\left(\\frac{360°}{n}\\right)$ generates all others as powers: $\\omega^0, \\omega^1, \\omega^2, \\ldots, \\omega^{n-1}$.`,
  after: ``,
  link: '/complex-numbers/demoivre-theorem',
},

    obj9: {
  title: `Complex Equations and Polynomial Theory`,
  before: ``,
  content: `The complex number system achieves what no smaller number system can: it provides a home for every polynomial root.

`,
  contentAfterRule3: `

The immediate consequence transforms our understanding of polynomials: a polynomial of degree $n$ factors completely into exactly $n$ linear terms over $\\mathbb{C}$, meaning it has precisely $n$ roots when counted with multiplicity.

Consider the equation $x^4 + 1 = 0$, which has no real solutions since $x^4$ is always non-negative. In $\\mathbb{C}$, four distinct roots exist, evenly spaced around the unit circle at arguments $45°$, $135°$, $225°$, and $315°$. The [geometric representation](!/complex-numbers/geometric-representation) reveals their symmetric arrangement, while [De Moivre's theorem](!/complex-numbers/demoivre-theorem) provides the computational machinery to find them.

[Vieta's formulas](!/complex-numbers/equations-polynomials) establish a profound connection between a polynomial's roots and its coefficients. For a quadratic $z^2 + bz + c = 0$ with roots $z_1$ and $z_2$, the sum of roots equals $-b$ and the product equals $c$. These relationships extend to higher degrees: for a cubic, the sum of roots, the sum of pairwise products, and the product of all three roots each correspond to specific coefficients. This bridge between algebra and the structure of solutions enables problem-solving techniques unavailable through direct calculation.

Polynomials with real coefficients exhibit special behavior: their non-real roots always appear in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $z_0$ satisfies a real polynomial, so does $\\bar{z_0}$. This symmetry explains why real quadratics either have two real roots or two complex conjugates — never one of each. The geometric interpretation places conjugate pairs as reflections across the real axis, preserving the polynomial's real character.

Certain equations showcase the interplay between conjugation and powers. For $n \\geq 2$, the equation $z^n = \\bar{z}$ yields exactly $n + 2$ solutions: zero itself, plus $n + 1$ values distributed on the unit circle. Solving such equations requires translating into [trigonometric form](!/complex-numbers/trigonometric-form), applying the constraint that $r^n e^{in\\theta} = re^{-i\\theta}$, and extracting the permissible values of $r$ and $\\theta$. These techniques, combining algebraic manipulation with geometric insight, represent the full power of complex number theory applied to equation solving.`,
  after: ``,
  link: '/complex-numbers/equations-polynomials',
},
    obj10:{
      title:`The Three Forms at a Glance`,
      content:`The sections above introduce three equivalent ways of writing a complex number — algebraic, trigonometric, and exponential. Each excels at a different kind of computation. The table below collects them side by side: how each form is written, what it is best for, how the major operations look, and how to convert from algebraic form. Use it to choose the right representation before starting a calculation, and to navigate to the dedicated page for each form.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which form of a complex number should I use?](!/complex-numbers/methods/which-form) →@`,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:``,
      content:``,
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
  
    obj16: {
      title: `Common Pitfalls`,
      content: `Six mistakes come up again and again in a first course on complex numbers. Five are marked where they happen in the sections above; ignoring the quadrant of the argument is the one that **Trigonometric Representation** already warns about. Here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip loses a sign or a step. $Im(4 - 5i) = -5$, a subtraction changes the sign of both parts of the second number, a quotient multiplies the numerator by the conjugate as well, the modulus squares $b$ and not $bi$, the argument depends on the quadrant, and $z^3 = 8$ has three roots. Adding back, multiplying back, or converting back catches each slip.`,
      link:'',
    },

    faq: {
      title: `Complex Numbers FAQ`,
    },
  }


  const introContent = {
  id: "intro",
  title: "The Evolution of Numbers: From Counting to Complexity",
  content: `
  Mathematics began with natural numbers ($\\mathbb{N}$) for counting, but as we attempted to solve more equations, we had to "expand the bag". We added the integers ($\\mathbb{Z}$) for negatives, rational numbers ($\\mathbb{Q}$) for quotients, and real numbers ($\\mathbb{R}$) for values like $\\sqrt{2}$. However, the "R-bag" cannot solve the equation $x^2 + 1 = 0$; the Complex Numbers ($\\mathbb{C}$) can. The [imaginary numbers page](!/complex-numbers/imaginary-numbers#number-system-ladder) draws the whole chain, with the problem that forced each step.
  `
}


// FAQ pass 2026-10-31: kept the invention and real-numbers questions. Cut
// the three-forms question (h2 "The Three Forms at a Glance") and the field
// question (h2 "Complex Numbers as a Field"). Added multiplying triples (the
// Hamilton fact box), C versus R^2 and negative squares (both only in the
// notation cards).
const faqQuestions = {
  obj1: {
    question: "Why were complex numbers invented?",
    answer: "Not to solve x² = −1, despite the usual story. They were forced on mathematicians by cubic equations, where the formula for real solutions passed through square roots of negatives on the way to a real answer. The intermediate step could not be avoided, so the numbers had to be accepted as legitimate rather than dismissed.",
    sectionId: "1"
  },
  obj2: {
    question: "Is every real number also a complex number?",
    answer: "Yes. A real number is a complex number whose imaginary part is zero, so 5 is the same object as 5 + 0i. The reals sit inside the complex numbers as the horizontal axis of the plane. Nothing about real arithmetic changes; complex numbers extend it rather than replacing it.",
    sectionId: "1"
  },
  obj3: {
    question: "Is there a number system that multiplies triples the way complex numbers multiply pairs?",
    answer: "No, not one that keeps division. Any multiplication of triples $a + bi + cj$ that distributes over sums and real multiples has two nonzero factors whose product is $0$, so some numbers cannot be divided by. Hamilton searched for years before finding, in 1843, that four parts work: the quaternions. They keep division but give up commutativity, since their products depend on the order of the factors.",
    sectionId: "5"
  },
  obj4: {
    question: "Is the complex plane the same as $\\mathbb{R}^2$?",
    answer: "As a set of points, yes: $a + bi$ is the point $(a, b)$, and adding complex numbers is the same as adding vectors in $\\mathbb{R}^2$. The difference is multiplication. $\\mathbb{R}^2$ has no rule for multiplying two points, while $\\mathbb{C}$ multiplies them using $i^2 = -1$ and divides by any nonzero one. Writing $\\mathbb{C}$ rather than $\\mathbb{R}^2$ says that this multiplication is in use.",
    sectionId: "notation"
  },
  obj5: {
    question: "Can the square of a complex number be negative?",
    answer: "Yes. $i^2 = -1$ and $(2i)^2 = -4$: every nonzero pure imaginary number has a negative real square. Most squares are not even real, for example $(1 + i)^2 = 2i$. So the real-number rule $z^2 \\geq 0$ is false for $z = i$ and meaningless for $z = 1 + i$, since complex numbers cannot be ordered. It is one of the habits from real variables that fail silently once $z$ is complex.",
    sectionId: "notation"
  }
}


  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Complex Numbers Basics",
      "description": "A guided tour of complex numbers from first principles: the imaginary unit, algebraic, trigonometric and exponential forms, arithmetic and conjugates, the complex plane, Euler formula, De Moivre theorem, and polynomial roots.",
      "url": "https://www.learnmathclass.com/complex-numbers/basics",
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
        "name": "Complex Numbers"
      },
      "teaches": [
        "Definition and properties of the imaginary unit i",
        "Algebraic form z = a + bi and complex conjugates",
        "Arithmetic operations in the complex field",
        "Geometric representation on the complex plane",
        "Trigonometric and exponential forms of complex numbers",
        "Euler's formula and Euler's Identity",
        "De Moivre's theorem for powers and roots",
        "The Fundamental Theorem of Algebra",
        "Side-by-side reference of algebraic, trigonometric, and exponential forms"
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
          "name": "Basics",
          "item": "https://www.learnmathclass.com/complex-numbers/basics"
        }
      ]
    },

  }



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.

  const crQuartic = {
    kind: 'roots',
    svgTitle: 'The four roots of z^4 + 1 = 0 on the unit circle',
    roots: [
      { arg: 45, label: '(1 + i)/√2' }, { arg: 135, label: '(−1 + i)/√2' },
      { arg: 225, label: '(−1 − i)/√2' }, { arg: 315, label: '(1 − i)/√2' },
    ],
    captionLines: ['z⁴ + 1 = 0 has no real root, but exactly 4 complex roots —', 'one per degree, 90° apart on the unit circle, in two conjugate pairs'],
  };

  const conceptIntroFigures = {
    solveTable: ciSolveTable,
  };

  const demoUnits = {
    pureImag: demoUnitFrame({
      svg: complexExplorerDiagrams.pureImaginary,
      caption: 'z = 2i on the imaginary axis',
      text: 'The point sits straight up the vertical axis with no horizontal component: a real multiple of i and nothing else, which is what pure imaginary means. Its conjugate, &#8722;2i, is directly below it. Slide the point along either axis and read off which part vanishes on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
    conj: demoUnitFrame({
      svg: conjugateModulusDiagrams.start,
      caption: 'z and z&#772; mirrored in the real axis, |z| = 3.6',
      text: 'The point z and its conjugate z&#772; sit at the same distance from the origin, one above the real axis and one below: conjugation keeps the real part and flips the sign of the imaginary part, so it is a reflection in the real axis. The modulus, the length of either arrow, is the same 3.6 for both. Drag z anywhere and watch its mirror image follow on the',
      href: '/complex-numbers/visual-tools/complex-conjugate',
      linkText: 'conjugate and modulus tool',
    }),
    plane: demoUnitFrame({
      svg: complexExplorerDiagrams.quadrantI,
      caption: 'z = 2 + 3i plotted as the point (2, 3)',
      text: 'The real part 2 is the horizontal coordinate and the imaginary part 3 the vertical one, so the number is a point in the first quadrant; the arrow from the origin has length |z| = &#8730;13 &#8776; 3.61. Every complex number is one such point and one such arrow. Move the point through all four quadrants on the',
      href: '/complex-numbers/visual-tools/complex-explorer',
      linkText: 'complex number explorer',
    }),
    polar: demoUnitFrame({
      svg: polarRectangularDiagrams.qi,
      caption: 'z = 3 + 2i: r = 3.61 and the angle &#952;',
      text: 'The same point described by its distance from the origin, r = &#8730;13 &#8776; 3.61, and the angle &#952; it makes with the positive real axis: those two numbers are the modulus and the argument, and together they are the trigonometric form. Convert back and forth for any point on the',
      href: '/complex-numbers/visual-tools/polar-rectangular',
      linkText: 'polar and rectangular form converter',
    }),
    demoivre: demoUnitFrame({
      svg: deMoivreDiagrams.fourth,
      caption: 'z, z&#178;, z&#179;, z&#8308;: the argument multiplies by n',
      text: 'Each power turns the arrow by the same angle &#952; again and scales its length by r again, so z&#8319; sits at angle n&#952; and distance r&#8319;: De Moivre&#8217;s theorem drawn as a spiral of four arrows. Raise the exponent and watch the spiral wind on the',
      href: '/complex-numbers/visual-tools/demoivre-visualizer',
      linkText: 'De Moivre visualizer',
    }),
    euler180: demoUnitFrame({
      svg: eulerFormulaDiagrams.theta180,
      caption: 'e^(iπ) on the unit circle',
      text: 'The point e^(i&#952;) = cos &#952; + i sin &#952; sits on the unit circle at angle &#952; from the positive real axis. At &#952; = &#960; the angle is a half turn: cos &#960; = &#8722;1 and sin &#960; = 0, so the point lands on &#8722;1 and e^(i&#960;) + 1 = 0. Sweep &#952; around the circle on the',
      href: '/complex-numbers/visual-tools/euler-formula',
      linkText: 'Euler\'s formula visualizer',
    }),
    quarticRoots: demoUnitFrame({
      svg: renderComplexRoots(crQuartic),
      caption: 'Four roots for a degree-4 equation',
      text: 'The example from the text: z&#8308; = &#8722;1 has no solution on the real line, yet in the plane it has exactly four, as the Fundamental Theorem of Algebra promises for degree 4. All four have modulus 1, so they sit on the unit circle, and their arguments 45&#176;, 135&#176;, 225&#176;, 315&#176; are 90&#176; apart. Because the coefficients are real, the roots come in conjugate pairs &#8212; each is the mirror image of another across the real axis.',
    }),
  };

  const complexFormTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'One number, three ways to write it',
    preface: 'Every complex number can be written in three forms. Each makes a different set of operations easy.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Switch forms to fit the job',
    conclusion: 'Add in algebraic form, multiply and divide in trigonometric form, and take powers and roots in exponential form.',
    root: { name: 'Forms of a complex number', sub: '3 forms' },
    children: [
      { id: 'alg', name: '[Algebraic](!/complex-numbers/algebraic-form)', symbol: '$z = a + bi$', items: [
        { label: 'Best for', text: 'addition, subtraction, equality' },
        { label: 'Multiply', text: 'distribute, using $i^2 = -1$' } ] },
      { id: 'trig', name: '[Trigonometric](!/complex-numbers/trigonometric-form)', symbol: '$z = r(\\cos\\theta + i\\sin\\theta)$', items: [
        { label: 'Best for', text: 'multiplication, division, geometry' },
        { label: 'From $a + bi$', text: '$r = \\sqrt{a^2 + b^2}$, $\\theta = \\arg z$' } ], flag: true, warn: 'mind the quadrant of $\\theta$' },
      { id: 'exp', name: '[Exponential](!/complex-numbers/exponential-form)', symbol: '$z = re^{i\\theta}$', items: [
        { label: 'Best for', text: 'powers, roots, calculus' },
        { label: 'Powers', text: '$z^n = r^n e^{in\\theta}$' } ] },
    ],
  };

  const numberSystemNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Expanding the bag',
    preface: 'Each number system was built because the one inside it could not solve some equation. Every larger system keeps all the numbers of the smaller one.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Why the complex numbers exist',
    conclusion: 'The real numbers still could not solve $x^2 + 1 = 0$. Adding $i$ gave the complex numbers, the last link in the chain. The [imaginary numbers page](!/complex-numbers/imaginary-numbers) follows the problem that forced each step.',
    levels: [
      { id: 'n', symbol: 'ℕ', name: 'Natural numbers', note: 'counting', example: '1, 2, 3, …' },
      { id: 'z', symbol: 'ℤ', name: 'Integers', adds: 'negatives', example: '−2, −1, 0' },
      { id: 'q', symbol: 'ℚ', name: 'Rational numbers', adds: 'quotients', example: '1/2, −3/4' },
      { id: 'r', symbol: 'ℝ', name: 'Real numbers', adds: 'values like √2', example: '√2, π' },
      { id: 'c', symbol: 'ℂ', name: 'Complex numbers', adds: '$i$', note: 'solves $x^2 + 1 = 0$', example: '3 + 2i, i' },
    ],
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-sign-of-the-imaginary-part', name: `Dropping the sign of the imaginary part`, errorAt: 0,
        what: `When the imaginary term is subtracted, as in $4 - 5i$, the minus sign is left behind and only the number after it is reported as the imaginary part.`,
        wrong: [`$4 - 5i$ has $Im(z) = 5$.`],
        right: [`In standard form $4 - 5i = 4 + (-5)i$, so $Re(z) = 4$ and $Im(z) = -5$.`],
        why: `The minus looks like the operation between the two terms rather than part of the coefficient of $i$.`,
        check: `Plot the point. $Im(z) = -5$ puts $4 - 5i$ five units below the real axis, at $(4, -5)$. An imaginary part of $5$ would put it at $(4, 5)$, which is the conjugate $4 + 5i$.` },
      { id: 'subtracting-only-the-real-part', name: `Subtracting only the real part`, errorAt: 0,
        what: `In $z_1 - z_2$ the minus sign is applied to the real part of $z_2$ but not to its imaginary part, as if the brackets were not there.`,
        wrong: [`$(5 + i) - (2 - 3i) = 5 + i - 2 - 3i = 3 - 2i$.`],
        right: [`The minus sign changes the sign of both parts of $z_2$: $(5 + i) - (2 - 3i) = 5 + i - 2 + 3i = 3 + 4i$. Part by part, $5 - 2 = 3$ and $1 - (-3) = 4$.`],
        why: `Dropping brackets after a minus sign is a slip that already happens with real binomials, and a negative imaginary part turns it into a double negative.`,
        check: `Add the second number back. $(3 + 4i) + (2 - 3i) = 5 + i$ returns the first number, while $(3 - 2i) + (2 - 3i) = 5 - 5i$ does not.` },
      { id: 'multiplying-only-the-denominator', name: `Multiplying only the denominator`, errorAt: 0,
        what: `To make the denominator real, only the denominator is multiplied by its conjugate and the numerator is left as it was.`,
        wrong: [`$\\frac{3 + 2i}{1 - 4i} = \\frac{3 + 2i}{(1 - 4i)(1 + 4i)} = \\frac{3 + 2i}{17}$.`],
        right: [`Multiply the numerator and the denominator by $1 + 4i$: $\\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)} = \\frac{3 + 12i + 2i + 8i^2}{17} = \\frac{-5 + 14i}{17}$.`],
        why: `The step that makes the denominator real is remembered, while the reason it is allowed, multiplying by $\\frac{1 + 4i}{1 + 4i} = 1$, is forgotten.`,
        check: `Multiply the answer by the original denominator. $\\frac{-5 + 14i}{17} \\cdot (1 - 4i) = \\frac{-5 + 20i + 14i - 56i^2}{17} = \\frac{51 + 34i}{17} = 3 + 2i$, the original numerator.` },
      { id: 'squaring-the-whole-imaginary-term', name: `Squaring the whole imaginary term`, errorAt: 0,
        what: `In $|z| = \\sqrt{a^2 + b^2}$, the term $bi$ is put in place of $b$, so the $i$ is squared along with it.`,
        wrong: [`$|3 + 4i| = \\sqrt{3^2 + (4i)^2} = \\sqrt{9 - 16} = \\sqrt{-7}$.`],
        right: [`$a = 3$ and $b = 4$ are the two coordinates of the point $(3, 4)$, so $|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.`],
        why: `The formula is read as "square each term of $z$", and the imaginary term of $3 + 4i$ is $4i$.`,
        check: `A modulus is a distance, so it is always a real number that is at least $0$. A negative number under the root, or an answer containing $i$, means the $i$ went into the formula.` },
      { id: 'ignoring-the-quadrant', name: `Ignoring the quadrant`, errorAt: 1,
        what: `The argument is found from $\\tan\\theta = \\frac{b}{a}$ alone, and the calculator's arctangent is taken as the answer whatever the quadrant of $z$.`,
        wrong: [`For $z = -1 + i$, $\\tan\\theta = \\frac{1}{-1} = -1$,`, `So $\\theta = \\arctan(-1) = -45°$.`],
        right: [`For $z = -1 + i$, $\\tan\\theta = \\frac{1}{-1} = -1$,`, `$-1 + i$ has a negative real part and a positive imaginary part, so it lies in the second quadrant. The angle there with tangent $-1$ is $180° - 45° = 135°$, so $\\arg(-1 + i) = 135°$ and $-1 + i = \\sqrt{2}\\text{cis}(135°)$.`],
        why: `The arctangent only returns angles between $-90°$ and $90°$, so it cannot tell $-1 + i$ from $1 - i$, which has the same tangent.`,
        check: `Convert back. $\\sqrt{2}\\text{cis}(-45°) = 1 - i$, which is not the starting number, while $\\sqrt{2}\\text{cis}(135°) = -1 + i$.` },
      { id: 'stopping-at-one-root', name: `Stopping at one root`, errorAt: 0,
        what: `An equation $z^n = w$ is solved like a real equation, by taking a single $n$-th root, and the other $n - 1$ roots are never looked for.`,
        wrong: [`$z^3 = 8$, so $z = 2$, the real cube root of $8$.`],
        right: [`Write $8 = 8\\text{cis}(0°)$. The roots are $z_k = 2\\text{cis}\\left(\\frac{360°k}{3}\\right)$ for $k = 0, 1, 2$: $2$, $2\\text{cis}(120°) = -1 + \\sqrt{3}i$ and $2\\text{cis}(240°) = -1 - \\sqrt{3}i$.`],
        why: `Over the real numbers $x^3 = 8$ has only one solution, and that habit carries over.`,
        check: `An equation $z^n = w$ with $w \\neq 0$ has exactly $n$ roots, spaced $\\frac{360°}{n}$ apart on one circle. Cubing a candidate confirms it: $(-1 + \\sqrt{3}i)^2 = -2 - 2\\sqrt{3}i$, and $(-2 - 2\\sqrt{3}i)(-1 + \\sqrt{3}i) = 2 - 2\\sqrt{3}i + 2\\sqrt{3}i + 6 = 8$.` },
    ],
  };

   return {
      props:{
    pageTheorems,
    pitfallData,
    numberSystemNest,
    complexFormTree,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         obj1Table,
         obj3Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Complex Numbers Basics: Core Concepts and Forms | Learn Math Class",
        description: "A guided tour of complex numbers from first principles: the imaginary unit, algebraic, trigonometric and exponential forms, arithmetic and conjugates, the complex plane, Euler formula, De Moivre theorem, and polynomial roots.",
        // Surfaced on the /complex-numbers hub via buildSectionData extraction.
        hubDescription: "A complete guided tour of complex numbers on one page: why the imaginary unit exists, the algebraic, trigonometric and exponential forms, arithmetic with conjugates, the complex plane, the field axioms, the Euler formula, the De Moivre theorem with n-th roots, and the Fundamental Theorem of Algebra — with reference tables for the powers of i, the four operations, the roots of unity, and the three forms side by side.",
        keywords: keyWords.join(", "),
        url: "/complex-numbers/basics",
         name: "Complex Numbers Basics"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function ComplexNumbersBasicsPage({ pageTheorems, pitfallData,numberSystemNest, complexFormTree, seoData, sectionsContent, introContent, obj1Table, obj3Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 2 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Real numbers solve x² − 4 = 0, but not x² + 1 = 0: no real number squares to a negative.`,
        content: [
          `The previous section added one new number, $i$, with $i^2 = -1$. The question is what numbers become available once $i$ is allowed to mix with the real numbers.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Equations with no real solutions get solutions of the form a real number plus a real multiple of i.`,
        content: [
          ciTable('solveTable'),
          `The last solutions, $1 \\pm 2i$, are neither real nor pure imaginary: they have a real part, $1$, and an imaginary part, $\\pm 2$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [complex number](!/complex-numbers/definitions#complex_number) is a number $a + bi$ with $a$ and $b$ real and $i^2 = -1$; $a$ is its real part and $b$ its imaginary part.`,
        formula: [
          `Every complex number can be written in [algebraic form](!/complex-numbers/algebraic-form) (also called **standard form**):`,
          `@academic[formula_callout:Algebraic Form
$$z = a + bi$$
/complex-numbers/formulas#algebraic_form]@`,
          `@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@`,
          `The variables $a$ and $b$ represent ordinary real numbers, while $i$ is the imaginary unit satisfying:`,
          `@academic[formula_callout:Algebraic Representation and the Complex Conjugate
$$i^2 = -1$$]@`,
        ],
        footer: `So $1 + 2i$ is a complex number with real part $1$ and imaginary part $2$, and it solves $x^2 - 2x + 5 = 0$.`,
      },
      {
        id: 'kind',
        lead: `A complex number is a pair of real numbers, a and b, written as a single number.`,
        content: [
          `The letters $a$ and $b$ are conventional choices — using $x$ and $y$ or any other symbols works equally well. The symbols this section builds on — $i$, $Re(z)$, $Im(z)$, $\\bar{z}$ and the rest — are catalogued among the [complex number symbols](!/math-symbols/complex-numbers) with the [LaTeX](!/latex) code for each, and the [mathematical keyboard](!/keyboard) lets you type them directly.`,
          `Mathematicians assigned names to these components. The value $a$ is called the **real part**, and the value $b$ is called the **imaginary part**:`,
          `@academic[formula_callout:Algebraic Representation and the Complex Conjugate
$$Re(z) = a \\quad \\text{and} \\quad Im(z) = b$$]@`,
          `Note that the imaginary part is $b$ itself — a real number — not $bi$. The term "imaginary part" indicates which component of the number the value describes, not the nature of $b$ as a quantity.`,
          `This representation provides the foundation for arithmetic, comparison, and manipulation of complex numbers. For a complete treatment of the [algebraic form](!/complex-numbers/algebraic-form), including equality conditions, conjugate identities, and classification theorems, see the dedicated page.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost: every real number is a complex number with imaginary part 0.`,
        content: [
          `$-2$ is $-2 + 0i$, so the real solutions in the first row of the table are complex solutions too.`,
          <div key={'unit-conj'} dangerouslySetInnerHTML={{ __html: demoUnits.conj }} />,
          `For any $z = a + bi$, we construct its [conjugate](!/complex-numbers/complex-conjugate) by flipping the sign in front of $b$: thus $\\bar{z} = a - bi$. What does this operation actually do? On the [complex plane](!/complex-numbers/geometric-representation), it mirrors the point through the horizontal axis. Studying this picture makes the abstract definition concrete — the conjugate sits at equal distance from the real axis, but on the opposite side.`,
          `Why does this matter? When $z$ meets $\\bar{z}$ through multiplication, something special occurs: $z \\cdot \\bar{z} = a^2 + b^2$, a value guaranteed to be real and non-negative. From here, two tests emerge for classification: if $z = \\bar{z}$, the number must be real; if $\\bar{z} = -z$, it must be pure imaginary.`,
          `The conjugate operation carries deep significance throughout complex mathematics. It enables division by eliminating imaginary numbers from denominators. It connects directly to the modulus through the identity $|z|^2 = z \\cdot \\bar{z}$. It preserves arithmetic structure: the conjugate of a sum equals the sum of conjugates, and the conjugate of a product equals the product of conjugates. These properties make the conjugate indispensable for proofs, simplifications, and computations across every branch of complex analysis. A [dedicated section](!/complex-numbers/complex-conjugate) explores the conjugate in full detail — its properties, its geometric meaning, and its applications to solving equations and simplifying expressions.`,
          `The conjugate is the one operation on this page that is a pure reflection.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The imaginary part is the real number b, sign included — not bi.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Dropping the sign of the imaginary part
Reading $Im(4 - 5i)$ as $5$ drops the minus sign and moves the point from $(4, -5)$ up to $(4, 5)$, which is the conjugate. Written as $4 + (-5)i$, the number has $Im(z) = -5$.
[Read more](!#pitfall-dropping-the-sign-of-the-imaginary-part)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, arithmetic, the complex plane, the polar and exponential forms, and solving equations.`,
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
          <DiagramFrame
            key={'feature-matrix-basics-imaginary-unit-i-pure-matrix'}
            id="basics-imaginary-unit-i-pure-matrix"
            title="The Imaginary Unit (i) and Pure Imaginary Numbers"
            source="/complex-numbers/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj1Table} />
          </DiagramFrame>,
                  <div key={'unit-pureImag'} dangerouslySetInnerHTML={{ __html: demoUnits.pureImag }} />,
          `The pure imaginary numbers are the vertical axis of the plane introduced below, just as the reals are its horizontal axis.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <ConceptIntro key={'obj2-intro'} data={conceptIntro} />,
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
            current={'/complex-numbers/basics'}
          />,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-basics-arithmetic-operations-calculating-mathbb-matrix'}
            id="basics-arithmetic-operations-calculating-mathbb-matrix"
            title="Arithmetic Operations: Calculating in \\mathbb{C}"
            source="/complex-numbers/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Complex arithmetic is real arithmetic plus one rule, $i^2 = -1$, with the conjugate to clear denominators.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-modulus-properties'} id="modulus-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
                  <div key={'unit-plane'} dangerouslySetInnerHTML={{ __html: demoUnits.plane }} />,
          `From here on every algebraic statement about complex numbers has a picture.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-c-field'} id="c-field" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-polar-product-quotient'} id="polar-product-quotient" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
                  <div key={'unit-polar'} dangerouslySetInnerHTML={{ __html: demoUnits.polar }} />,
          `Modulus and argument are the natural coordinates for multiplication, as the next sections show.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <div key={'unit-euler180'} dangerouslySetInnerHTML={{ __html: demoUnits.euler180 }} />,
          `Doubling the angle to 2π brings the point back to 1: e^(2πi) = 1.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-basics-de-moivre-s-theorem-matrix'}
            id="basics-de-moivre-s-theorem-matrix"
            title="De Moivre's Theorem and n-th Order Roots"
            source="/complex-numbers/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-demoivre'} dangerouslySetInnerHTML={{ __html: demoUnits.demoivre }} />,
          `The n-th roots run the same construction backwards, dividing the angle by n.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule3,
          <div key={'unit-quarticRoots'} dangerouslySetInnerHTML={{ __html: demoUnits.quarticRoots }} />,
          `So z⁴ + 1 factors over the reals into two quadratics, one for each conjugate pair: (z² − √2 z + 1)(z² + √2 z + 1).`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-basics-three-forms-at-glance-matrix'}
            id="basics-three-forms-at-glance-matrix"
            title="The Three Forms at a Glance"
            source="/complex-numbers/basics"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj10-diagram'}
            id="complex-forms-tree"
            title="The three forms of a complex number"
            source="/complex-numbers/basics"
          >
            <TopDownTree data={complexFormTree} />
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
            id="complex-basics-pitfalls"
            title="Common pitfalls with complex numbers"
            source="/complex-numbers/basics"
            after={sectionsContent.obj16.after}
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Complex Numbers Basics: From the Imaginary Unit to Polynomial Roots</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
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
          textColor="#06357a"
        />
   <div style={{ maxWidth: 910, margin: '24px auto 0' }}>
    <DiagramFrame
      id="number-system-nesting"
      title="Each number system inside the next"
      source="/complex-numbers/basics"
    >
      <NestedContainment data={numberSystemNest} />
    </DiagramFrame>
   </div>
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
   </>
  )
}