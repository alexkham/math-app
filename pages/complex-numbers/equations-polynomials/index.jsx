// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// // Surfaced on the /complex-numbers hub via buildSectionData extraction.
// // Kept at module top (first match wins). NOTE: do not use apostrophes in
// // comments in this file — the extraction stashes string literals before
// // stripping comments, so a stray apostrophe mis-pairs every quote after it.
// const hubMeta = {
//   name: 'Complex Polynomial Equations',
//   hubDescription: 'Every polynomial finds its roots in the complex numbers: the Fundamental Theorem of Algebra, complete factorization into linear terms, Vieta formulas linking roots to coefficients, conjugate-pair symmetry of real polynomials, and equation-solving techniques that combine algebra with the geometry of the complex plane.',
// }

// export async function getStaticProps(){

//  const keyWords = [
//   "polynomial equations complex numbers",
//   "fundamental theorem of algebra",
//   "complex roots polynomial",
//   "factor polynomial complex",
//   "Vieta's formulas",
//   "conjugate pairs roots",
//   "solve z^n = w",
//   "nth roots complex number",
//   "algebraically closed field",
//   "quadratic complex coefficients",
//   "polynomial factorization",
//   "complex solutions polynomial",
//   "roots of unity polynomial",
//   "real polynomial complex roots",
//   "polynomial complex plane"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — aggregation: Vieta's formulas across degrees
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Degree</th>
//       <th style="${tableHeaders.aggregation}">Monic polynomial</th>
//       <th style="${tableHeaders.aggregation}">Sum of roots</th>
//       <th style="${tableHeaders.aggregation}">Product of roots</th>
//       <th style="${tableHeaders.aggregation}">Middle symmetric sums</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z² + bz + c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ + z₂ = −b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ · z₂ = c</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z³ + bz² + cz + d</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ + z₂ + z₃ = −b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂z₃ = −d</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂ + z₁z₃ + z₂z₃ = c</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quartic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z⁴ + bz³ + cz² + dz + e</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σz_i = −b</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂z₃z₄ = e</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ z_i z_j = c (pairs); Σ z_i z_j z_k = −d (triples)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General n</td>
//       <td style="padding: 12px 15px; color: #34495e;">zⁿ + a&#x2099;₋₁zⁿ⁻¹ + … + a₀</td>
//       <td style="padding: 12px 15px; color: #34495e;">−a&#x2099;₋₁</td>
//       <td style="padding: 12px 15px; color: #34495e;">(−1)ⁿ · a₀</td>
//       <td style="padding: 12px 15px; color: #34495e;">k-th symmetric sum = (−1)ᵏ · a&#x2099;₋&#x2096;</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj5 — aggregation: real-coefficient polynomial properties
//   const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Property</th>
//       <th style="${tableHeaders.aggregation}">Statement</th>
//       <th style="${tableHeaders.aggregation}">Consequence</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate pairing</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if z₀ is a non-real root, so is z̄₀</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-real roots always come in pairs</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real quadratic factor</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(z − z₀)(z − z̄₀) = z² − 2 Re(z₀) z + |z₀|²</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real polynomials factor over ℝ into linear and irreducible-quadratic factors only</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd degree → real root</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if n is odd, at least one root is real</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every real cubic, quintic, etc. crosses the real axis</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Non-real root count is even</td>
//       <td style="padding: 12px 15px; color: #34495e;">non-real roots, counted with multiplicity, total an even number</td>
//       <td style="padding: 12px 15px; color: #34495e;">(n − # real roots) is even</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj9 — aggregation: conjugate-equation loci
//   const obj9Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Equation</th>
//       <th style="${tableHeaders.aggregation}">Algebraic meaning (z = a + bi)</th>
//       <th style="${tableHeaders.aggregation}">Geometric locus</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄ = k&nbsp;&nbsp;<span style="font-size: 13px;">(k real)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 Re(z) = k → a = k⁄2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical line at x = k⁄2</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄ = ki&nbsp;&nbsp;<span style="font-size: 13px;">(k real)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi = ki → b = k⁄2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line at y = k⁄2</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z · z̄ = k&nbsp;&nbsp;<span style="font-size: 13px;">(k > 0)</span></td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|² = k → |z| = √k</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">circle centered at origin, radius √k</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = z</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−b = b → b = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the real axis</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z̄ = −z</td>
//       <td style="padding: 12px 15px; color: #34495e;">a = −a → a = 0</td>
//       <td style="padding: 12px 15px; color: #34495e;">the imaginary axis</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: equation types × method × solution count
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Equation type</th>
//       <th style="${tableHeaders.summary}">Form</th>
//       <th style="${tableHeaders.summary}">Method</th>
//       <th style="${tableHeaders.summary}">Number of solutions</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General polynomial</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a&#x2099;zⁿ + … + a₀ = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor over ℂ; or numeric methods</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n (with multiplicity)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic (any coefs)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">az² + bz + c = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula z = (−b ± √Δ)⁄(2a); for complex Δ use trig/exponential form to find √Δ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 (1 repeated if Δ = 0)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pure n-th power</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = w</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trig/exponential form + De Moivre's root formula</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n, evenly spaced on a circle (regular n-gon)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power-equals-conjugate</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = z̄</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">write z = re&#x2071;&#x1D52;; match moduli and arguments separately</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n + 2 (origin + n+1 on unit circle)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Conjugate-locus equations</td>
//       <td style="padding: 12px 15px; color: #34495e;">z + z̄ = k,&nbsp;z · z̄ = k, etc.</td>
//       <td style="padding: 12px 15px; color: #34495e;">translate to conditions on Re(z), Im(z), |z|; intersect loci for systems</td>
//       <td style="padding: 12px 15px; color: #34495e;">infinite (a line, circle, or axis) — or finite if intersected</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // ---------- SECTIONS (original prose unchanged; obj11 added) ----------



// // formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj2, obj4 ×2, obj5, obj6)
// const sectionsContent={

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — solutions to $z^n = 1$
// - [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — roots of real-coefficient polynomials come in conjugate pairs
// - [Exponential Form](!/complex-numbers/definitions#exponential_form) — used to express $n$th roots
// - [Modulus](!/complex-numbers/definitions#modulus) — all roots of unity have modulus $1$`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
//   link: '',
// },
//     obj1: {
//   title: `Polynomial Equations with Complex Solutions`,
//   before: ``,
//   content: `Real numbers solve many polynomial equations but fail systematically on others. The equation $x^2 - 4 = 0$ yields $x = \\pm 2$, both real. The equation $x^2 + 1 = 0$ yields nothing — no real number squared equals $-1$. This gap plagued mathematics for centuries.

// Complex numbers close the gap entirely. The equation $x^2 + 1 = 0$ has two solutions in $\\mathbb{C}$: $x = i$ and $x = -i$. Each satisfies $i^2 = -1$ and $(-i)^2 = -1$. The [imaginary unit](!/complex-numbers/imaginary-numbers) exists precisely to solve this equation.

// Higher-degree equations with no real solutions also yield to complex numbers. Consider $x^4 + 4 = 0$, equivalent to $x^4 = -4$. No real fourth power is negative, yet four complex solutions exist. Using [De Moivre's theorem](!/complex-numbers/demoivre-theorem), we write $-4 = 4\\text{cis}(180°)$ and extract fourth roots: $z_k = \\sqrt{2}\\text{cis}(45° + 90°k)$ for $k = 0, 1, 2, 3$. The solutions are $1 + i$, $-1 + i$, $-1 - i$, and $1 - i$.

// Even equations mixing real and complex solutions find all their roots in $\\mathbb{C}$. The equation $x^3 + x = 0$ factors as $x(x^2 + 1) = 0$, giving $x = 0$ (real) and $x = \\pm i$ (complex). Three roots total, matching the cubic degree.

// The pattern holds universally: every polynomial equation of degree $n$ has exactly $n$ roots when we work in $\\mathbb{C}$ and count roots according to their multiplicity.`,
//   after: ``,
//   link: '',
// },
   
//     obj2: {
//   title: `The Fundamental Theorem of Algebra`,
//   before: ``,
//   content: `The cornerstone of polynomial theory makes a sweeping guarantee: every non-constant polynomial with complex coefficients has at least one complex root. This is the Fundamental Theorem of Algebra, first rigorously proved by Carl Friedrich Gauss in 1799.

// The statement seems modest — just one root guaranteed. But its consequences are profound. If polynomial $p(z)$ of degree $n \\geq 1$ has a root $z_1$, then $p(z) = (z - z_1)q(z)$ where $q(z)$ has degree $n - 1$. If $n - 1 \\geq 1$, the theorem applies again: $q(z)$ has a root $z_2$, so $q(z) = (z - z_2)r(z)$. Continue until only a constant remains.

// The conclusion: every polynomial of degree $n$ factors completely as:

// @academic[formula_callout:Fundamental Theorem of Algebra
// $$p(z) = a_n(z - z_1)(z - z_2) \\cdots (z - z_n)$$
// /complex-numbers/formulas#fundamental_theorem_of_algebra]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// where $a_n$ is the leading coefficient and $z_1, z_2, \\ldots, z_n$ are the $n$ roots (possibly with repetitions). A polynomial of degree $n$ has exactly $n$ roots in $\\mathbb{C}$, counted with multiplicity.

// This completeness property means $\\mathbb{C}$ is algebraically closed. Every polynomial equation solvable anywhere is solvable in $\\mathbb{C}$. No further extension of the number system is needed to find polynomial roots — complex numbers are the final destination.

// The theorem's proof lies beyond elementary methods, requiring tools from analysis or topology. But its implications pervade all of algebra: we can always factor polynomials, always find roots, always reduce polynomial equations to products of linear factors over $\\mathbb{C}$.`,
//   after: ``,
//   link: '',
// },
  
  

//     obj3: {
//   title: `Factoring Polynomials over $\\mathbb{C}$`,
//   before: ``,
//   content: `The Fundamental Theorem guarantees that every polynomial splits into linear factors over $\\mathbb{C}$. The factorization reveals the polynomial's roots explicitly and connects algebraic structure to geometric information in the [complex plane](!/complex-numbers/geometric-representation).

// For a polynomial $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$, the complete factorization takes the form:

// $$p(z) = a_n(z - z_1)(z - z_2)\\cdots(z - z_n)$$

// The roots $z_1, z_2, \\ldots, z_n$ may repeat. A root appearing $m$ times is said to have [multiplicity](!/algebra/polynomials/roots#notation) $m$. The polynomial $p(z) = (z - 2)^3(z + i)(z - i)$ has degree $5$, with root $2$ of multiplicity $3$ and simple roots $\\pm i$.

// The factorization of $z^3 - 1$ illustrates the interplay with [roots of unity](!/complex-numbers/demoivre-theorem). The roots satisfy $z^3 = 1$, giving $z_0 = 1$, $z_1 = \\text{cis}(120°) = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, and $z_2 = \\text{cis}(240°) = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$. Writing $\\omega = \\text{cis}(120°)$:

// $$z^3 - 1 = (z - 1)(z - \\omega)(z - \\omega^2)$$

// Multiplying the last two factors produces a real quadratic: $(z - \\omega)(z - \\omega^2) = z^2 + z + 1$. Thus $z^3 - 1 = (z - 1)(z^2 + z + 1)$, the familiar factorization over $\\mathbb{R}$. Over $\\mathbb{C}$, we factor further into linear terms.

// Every polynomial admits such complete factorization. Real polynomials may resist factoring over $\\mathbb{R}$ into linear terms, but over $\\mathbb{C}$, every polynomial yields completely.`,
//   after: ``,
//   link: '',
// },
   

//     obj4: {
//   title: `Vieta's Formulas`,
//   before: ``,
//   content: `A remarkable correspondence links a polynomial's coefficients to symmetric combinations of its roots. These relationships, known as Vieta's formulas after François Viète, allow information to flow between the algebraic expression of a polynomial and the location of its roots.

// For a monic quadratic $z^2 + bz + c = 0$ with roots $z_1$ and $z_2$:

// @academic[formula_callout:Vieta's Quadratic
// $$z_1 + z_2 = -\\frac{b}{a}, \\qquad z_1 \\cdot z_2 = \\frac{c}{a}$$
// /complex-numbers/formulas#vietas_quadratic]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The sum of roots equals the negative of the linear coefficient. The product of roots equals the constant term. Given roots $3$ and $-5$, the polynomial is $z^2 - (-2)z + (-15) = z^2 + 2z - 15$.

// For a monic cubic $z^3 + bz^2 + cz + d = 0$ with roots $z_1$, $z_2$, $z_3$:

// $$z_1 + z_2 + z_3 = -b$$
// $$z_1z_2 + z_1z_3 + z_2z_3 = c$$
// $$z_1z_2z_3 = -d$$

// The pattern continues for higher degrees. The $k$-th symmetric sum of roots (all products of $k$ roots) equals $(-1)^k$ times the coefficient of $z^{n-k}$ in a monic polynomial of degree $n$. Formally:

// @academic[formula_callout:Vieta's General
// $$\\sum_{i} r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod_{i} r_i = (-1)^n \\frac{a_0}{a_n}$$
// /complex-numbers/formulas#vietas_general]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// These formulas prove useful in both directions. Given a polynomial, we can compute sums and products of roots without finding the roots explicitly. Given information about roots, we can reconstruct polynomial coefficients. Problems asking for the sum of squares of roots or similar expressions often yield to Vieta's formulas combined with algebraic identities like $(z_1 + z_2)^2 = z_1^2 + 2z_1z_2 + z_2^2$.`,
//   after: ``,
//   link: '',
// },
   
//     obj5: {
//   title: `Polynomials with Real Coefficients`,
//   before: ``,
//   content: `Polynomials whose coefficients are all real numbers exhibit special structure: their non-real roots always come in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $z_0$ is a root, so is $\\bar{z_0}$. Formally:

// @academic[formula_callout:Conjugate Root Theorem
// $$p(z_0) = 0 \\;\\Rightarrow\\; p(\\overline{z_0}) = 0 \\quad \\text{(real coefficients)}$$
// /complex-numbers/formulas#conjugate_root_theorem]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The proof exploits how conjugation interacts with polynomial evaluation. Let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_0$ with all $a_k$ real. For any complex $z$:

// $$\\overline{p(z)} = \\overline{a_nz^n + \\cdots + a_0} = a_n\\overline{z^n} + \\cdots + a_0 = a_n(\\bar{z})^n + \\cdots + a_0 = p(\\bar{z})$$

// The key step uses $\\overline{a_k} = a_k$ since each coefficient is real, and the property $\\overline{z^k} = (\\bar{z})^k$.

// Now suppose $p(z_0) = 0$. Then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$. The conjugate is also a root.

// Consequences abound. A real quadratic with complex roots has the form $(z - z_0)(z - \\bar{z_0})$ with conjugate pair $z_0, \\bar{z_0}$. This product expands to $z^2 - 2\\text{Re}(z_0)z + |z_0|^2$, a real quadratic as expected.

// A real polynomial of odd degree must have at least one real root. Complex roots pair off, consuming an even number of the $n$ roots. With $n$ odd, at least one root remains unpaired — and an unpaired root of a real polynomial must be real (otherwise its conjugate would also be a root).

// This explains why every real cubic crosses the real axis: it must have either three real roots or one real root plus a conjugate pair.`,
//   after: ``,
//   link: '',
// },
   
    

//     obj6: {
//   title: `Quadratic Equations with Complex Coefficients`,
//   before: ``,
//   content: `The quadratic formula extends unchanged into the complex domain. For the equation $az^2 + bz + c = 0$ with complex coefficients $a$, $b$, $c$ (and $a \\neq 0$):

// @academic[formula_callout:Quadratic Formula in Complex
// $$z = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
// /complex-numbers/formulas#quadratic_formula_in_complex]@

// @academic[formulas_link:Browse all complex numbers formulas
// /complex-numbers/formulas]@

// The formula remains valid, but a new challenge emerges: the discriminant $\\Delta = b^2 - 4ac$ may itself be complex, requiring us to compute the square root of a complex number.

// Consider $z^2 + 2iz - 1 = 0$. Here $a = 1$, $b = 2i$, $c = -1$. The discriminant is:

// $$\\Delta = (2i)^2 - 4(1)(-1) = -4 + 4 = 0$$

// With discriminant zero, one repeated root exists: $z = \\frac{-2i}{2} = -i$.

// For a case with complex discriminant, take $z^2 + z + (1 - i) = 0$. The discriminant is:

// $$\\Delta = 1 - 4(1 - i) = 1 - 4 + 4i = -3 + 4i$$

// Finding $\\sqrt{-3 + 4i}$ requires the technique from [De Moivre's theorem](!/complex-numbers/demoivre-theorem). Convert $-3 + 4i$ to [trigonometric form](!/complex-numbers/trigonometric-form): modulus $\\sqrt{9 + 16} = 5$, argument $\\theta = \\arctan(4/(-3))$ adjusted to the second quadrant. The square roots have modulus $\\sqrt{5}$ and arguments $\\theta/2$ and $\\theta/2 + 180°$.

// The process is lengthier than real quadratics but entirely systematic. Every quadratic with complex coefficients has two roots in $\\mathbb{C}$ (counting multiplicity), accessible through the same formula that handles real coefficients.`,
//   after: ``,
//   link: '',
// },
   

//     obj7: {
//   title: `Solving $z^n = w$`,
//   before: ``,
//   content: `Equations of the form $z^n = w$, where $w$ is a given complex number, have exactly $n$ solutions. The technique applies [De Moivre's theorem](!/complex-numbers/demoivre-theorem) systematically.

// The procedure:

// 1. Express $w$ in [trigonometric form](!/complex-numbers/trigonometric-form): $w = R\\text{cis}\\phi$
// 2. Apply the root formula: $z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$ for $k = 0, 1, \\ldots, n-1$
// 3. Convert to [algebraic form](!/complex-numbers/algebraic-form) if needed

// Example: Solve $z^4 = -16$.

// First write $-16$ in trigonometric form. The [modulus](!/complex-numbers/absolute-value) is $16$, and the argument is $180°$ (negative real axis). So $-16 = 16\\text{cis}(180°)$.

// The fourth roots have modulus $16^{1/4} = 2$ and arguments $\\frac{180° + 360°k}{4} = 45° + 90°k$:

// $z_0 = 2\\text{cis}(45°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(1 + i) = \\sqrt{2}(1 + i)$

// $z_1 = 2\\text{cis}(135°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(-1 + i) = \\sqrt{2}(-1 + i)$

// $z_2 = 2\\text{cis}(225°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(-1 - i) = \\sqrt{2}(-1 - i)$

// $z_3 = 2\\text{cis}(315°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(1 - i) = \\sqrt{2}(1 - i)$

// Four roots forming a square on a circle of radius $2$, rotated $45°$ from the axes. Each satisfies $(z_k)^4 = -16$.`,
//   after: ``,
//   link: '',
// },
   
//     obj8: {
//   title: `Solving $z^n = \\bar{z}$`,
//   before: ``,
//   content: `The equation $z^n = \\bar{z}$ combines exponentiation with [conjugation](!/complex-numbers/complex-conjugate), producing a distinctive solution set. Unlike $z^n = w$ which has exactly $n$ roots, this equation has $n + 2$ solutions.

// Begin by writing $z = re^{i\\theta}$ in [exponential form](!/complex-numbers/exponential-form). Then $z^n = r^ne^{in\\theta}$ and $\\bar{z} = re^{-i\\theta}$. The equation becomes:

// $$r^ne^{in\\theta} = re^{-i\\theta}$$

// Two conditions emerge from matching moduli and arguments.

// Moduli: $r^n = r$, giving $r^n - r = r(r^{n-1} - 1) = 0$. Either $r = 0$ or $r^{n-1} = 1$.

// Arguments: $n\\theta = -\\theta + 360°k$ for integer $k$, so $(n+1)\\theta = 360°k$, giving $\\theta = \\frac{360°k}{n+1}$.

// The solution $r = 0$ yields $z = 0$.

// The solutions with $r^{n-1} = 1$ require $r = 1$ (since $r \\geq 0$). These solutions lie on the unit circle with arguments $\\theta = \\frac{360°k}{n+1}$ for $k = 0, 1, \\ldots, n$.

// Counting: one solution at the origin, plus $n + 1$ solutions on the unit circle, totaling $n + 2$ solutions.

// Example: $z^2 = \\bar{z}$ has $2 + 2 = 4$ solutions.

// From $r^2 = r$: $r = 0$ or $r = 1$.
// From $3\\theta = 360°k$: $\\theta = 0°, 120°, 240°$.

// Solutions: $z = 0$, $z = 1$, $z = \\text{cis}(120°) = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $z = \\text{cis}(240°) = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$.`,
//   after: ``,
//   link: '',
// },
   
// obj9: {
//   title: `Equations Involving Conjugates`,
//   before: ``,
//   content: `Equations relating $z$ and $\\bar{z}$ often describe geometric loci in the [complex plane](!/complex-numbers/geometric-representation). The [conjugate identities](!/complex-numbers/complex-conjugate) translate these equations into conditions on real and imaginary parts.

// **Type 1:** $z + \\bar{z} = k$ for real constant $k$.

// Since $z + \\bar{z} = 2\\text{Re}(z)$, the equation becomes $2a = k$, or $a = k/2$. The solution set is the vertical line where the real part equals $k/2$. Every point on this line satisfies the equation; no point off the line does.

// **Type 2:** $z - \\bar{z} = ki$ for real constant $k$.

// Since $z - \\bar{z} = 2bi$, the equation becomes $2bi = ki$, so $b = k/2$. The solution set is the horizontal line where the imaginary part equals $k/2$.

// **Type 3:** $z \\cdot \\bar{z} = k$ for positive real constant $k$.

// Since $z \\cdot \\bar{z} = |z|^2$, the equation becomes $|z|^2 = k$, or $|z| = \\sqrt{k}$. The solution set is the circle centered at the origin with radius $\\sqrt{k}$.

// **Combining conditions** produces intersections of these loci. The system:
// $$z + \\bar{z} = 4 \\quad \\text{and} \\quad z \\cdot \\bar{z} = 5$$

// The first equation restricts to the vertical line $\\text{Re}(z) = 2$. The second restricts to the circle $|z| = \\sqrt{5}$. Their intersection: points with real part $2$ on the circle of radius $\\sqrt{5}$. Writing $z = 2 + bi$, we need $4 + b^2 = 5$, so $b = \\pm 1$. Solutions: $z = 2 + i$ and $z = 2 - i$.

// This geometric approach often simplifies what algebraic manipulation would make tedious.`,
//   after: ``,
//   link: '',
// },

//     obj10: {
//   title: `Applications`,
//   before: ``,
//   content: `Complex roots of polynomials appear throughout science and engineering, carrying meaning far beyond pure mathematics. The location of roots in the complex plane determines the behavior of physical and computational systems.

// **Signal Processing:** The transfer function of a linear filter is a ratio of polynomials in a complex variable. The filter's frequency response — which frequencies pass through and which are attenuated — depends directly on where the polynomial roots lie. Roots near the unit circle create sharp peaks or nulls in the response. Filter design amounts to placing roots strategically in the complex plane.

// **Control Theory:** A dynamical system's stability hinges on the roots of its characteristic polynomial. If all roots have negative real parts (lying in the left half-plane), the system is stable — disturbances decay over time. Roots with positive real parts indicate instability — small perturbations grow without bound. Control engineers reshape root locations through feedback to achieve desired stability margins.

// **Geometry:** Regular polygons emerge as roots of unity. The $n$-th roots of unity form the vertices of a regular $n$-gon inscribed in the unit circle. Solving $z^n = 1$ constructs the polygon automatically. More generally, the roots of $z^n = w$ form a regular $n$-gon of radius $|w|^{1/n}$.

// **Number Theory:** Cyclotomic polynomials — the minimal polynomials whose roots are primitive roots of unity — encode deep arithmetic structure. Their coefficients, degrees, and factorization properties connect to prime numbers, Galois theory, and algebraic integers.

// The Fundamental Theorem of Algebra ensures that these applications never encounter polynomials without roots. In $\\mathbb{C}$, every polynomial equation has solutions, making complex numbers the natural language for polynomial-based analysis across all fields.`,
//   after: ``,
//   link: '',
// },
//     obj11:{
//       title:`Summary: Equation Types and Their Solution Methods`,
//       content:`Polynomial and equation problems in $\\mathbb{C}$ fall into a handful of recognizable types, each with its own technique and a characteristic number of solutions. The table below collects them as a single decision reference: given an equation's form, locate the row, then read off the method and the expected solution count.`,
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
//   title: "Where Every Polynomial Finds Its Roots",
//   content: `The real numbers leave many polynomial equations unsolved — $x^2 + 1 = 0$ has no real answer, and neither does $x^4 + 4 = 0$. Complex numbers fill this gap completely. The Fundamental Theorem of Algebra guarantees that every polynomial equation has solutions in $\\mathbb{C}$, and the number of solutions matches the polynomial's degree exactly. This completeness makes the complex field the natural setting for polynomial theory.`
// }

// const faqQuestions = {
//   obj1: {
//     question: "What is the Fundamental Theorem of Algebra?",
//     answer: "The Fundamental Theorem of Algebra states that every non-constant polynomial with complex coefficients has at least one complex root. This implies every polynomial of degree n has exactly n roots in ℂ (counting multiplicity) and can be factored completely into linear factors."
//   },
//   obj2: {
//     question: "What does it mean that ℂ is algebraically closed?",
//     answer: "A field is algebraically closed if every non-constant polynomial with coefficients from that field has a root in the field. The complex numbers ℂ are algebraically closed — every polynomial equation solvable anywhere is solvable in ℂ. No further extension is needed to find polynomial roots."
//   },
//   obj3: {
//     question: "Do complex roots of real polynomials come in conjugate pairs?",
//     answer: "Yes. For any polynomial with real coefficients, if z₀ is a non-real root, then its conjugate z̄₀ is also a root. This is because p(z̄) = p̄(z) when all coefficients are real, so p(z₀) = 0 implies p(z̄₀) = 0."
//   },
//   obj4: {
//     question: "Why does every real polynomial of odd degree have at least one real root?",
//     answer: "Complex roots of real polynomials come in conjugate pairs, consuming an even number of roots. With odd degree n, at least one root remains unpaired. An unpaired root of a real polynomial must be real, since otherwise its conjugate would also be a root."
//   },
//   obj5: {
//     question: "What are Vieta's formulas?",
//     answer: "Vieta's formulas relate a polynomial's coefficients to symmetric combinations of its roots. For a monic quadratic z² + bz + c = 0 with roots z₁, z₂: the sum z₁ + z₂ = -b and the product z₁·z₂ = c. Similar patterns extend to higher degrees."
//   },
//   obj6: {
//     question: "How do you solve z^n = w for a complex number w?",
//     answer: "Write w = R·cis(φ) in trigonometric form. The n solutions are z_k = R^(1/n)·cis((φ + 360°k)/n) for k = 0, 1, ..., n-1. All roots have the same modulus R^(1/n) and are evenly spaced around a circle, forming a regular n-gon."
//   },
//   obj7: {
//     question: "How many solutions does z^n = z̄ have?",
//     answer: "The equation z^n = z̄ has n + 2 solutions: one at the origin (z = 0) and n + 1 solutions on the unit circle with arguments θ = 360°k/(n+1) for k = 0, 1, ..., n. These unit circle solutions come from requiring r = 1 and (n+1)θ to be a multiple of 360°."
//   },
//   obj8: {
//     question: "What does z + z̄ = k describe geometrically?",
//     answer: "Since z + z̄ = 2·Re(z), the equation z + z̄ = k describes the vertical line where Re(z) = k/2. Every point on this line satisfies the equation. Similarly, z·z̄ = k describes a circle centered at the origin with radius √k."
//   },
//   obj9: {
//     question: "Does the quadratic formula work for complex coefficients?",
//     answer: "Yes, the quadratic formula z = (-b ± √(b² - 4ac))/(2a) works unchanged for complex coefficients. The discriminant b² - 4ac may be complex, requiring you to find the square root of a complex number using De Moivre's theorem or trigonometric form."
//   },
//   obj10: {
//     question: "How do you factor a polynomial completely over ℂ?",
//     answer: "By the Fundamental Theorem, every polynomial of degree n factors as p(z) = aₙ(z - z₁)(z - z₂)···(z - zₙ), where aₙ is the leading coefficient and z₁, ..., zₙ are the n roots (possibly repeated). This complete factorization into linear factors is always possible over ℂ."
//   },
//   obj11: {
//     question: "What is root multiplicity?",
//     answer: "A root has multiplicity m if the factor (z - r) appears m times in the polynomial's factorization. For example, in p(z) = (z - 2)³(z + i)(z - i), the root 2 has multiplicity 3 while i and -i are simple roots (multiplicity 1). The multiplicities sum to the degree."
//   },
//   obj12: {
//     question: "Why are complex roots important in engineering?",
//     answer: "In signal processing, filter behavior depends on polynomial root locations. In control theory, system stability requires all characteristic polynomial roots to have negative real parts. Root placement in the complex plane directly determines whether systems oscillate, decay, or grow unstably."
//   },
//   obj13: {
//     question: "How are roots of unity related to regular polygons?",
//     answer: "The n-th roots of unity (solutions to z^n = 1) form the vertices of a regular n-gon inscribed in the unit circle. More generally, roots of z^n = w form a regular n-gon of radius |w|^(1/n), rotated according to the argument of w."
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Complex Polynomial Equations",
//     "description": "Learn how complex numbers solve all polynomial equations. Covers the Fundamental Theorem of Algebra, factoring over ℂ, Vieta's formulas, conjugate pairs, and solving equations like z^n = w.",
//     "url": "https://www.learnmathclass.com/complex-numbers/equations-polynomials",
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
//       "name": "Polynomial Equations with Complex Numbers"
//     },
//     "teaches": [
//       "The Fundamental Theorem of Algebra",
//       "Complete factorization of polynomials over ℂ",
//       "Vieta's formulas relating roots and coefficients",
//       "Conjugate pairs for real polynomial roots",
//       "Solving z^n = w using De Moivre's theorem",
//       "Equations involving conjugates and their geometric meaning",
//       "Applications in signal processing and control theory",
//       "Classification of complex equation types and their solution methods"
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
//         "name": "Equations and Polynomials",
//         "item": "https://www.learnmathclass.com/complex-numbers/equations-polynomials"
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
//     obj4Table,
//     obj5Table,
//     obj9Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Polynomial Equations & Fundamental Theorem | Learn Math Class",
//       description: "Learn how complex numbers solve all polynomial equations. Covers the Fundamental Theorem of Algebra, factoring over ℂ, Vieta's formulas, conjugate pairs, and solving equations like z^n = w.",
//       keywords: keyWords.join(", "),
//       url: "/complex-numbers/equations-polynomials",
//       name: "Complex Polynomial Equations"
//     },
//   }
// }
//    }


// export default function EquationsPolynomialsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj4Table,
//   obj5Table,
//   obj9Table,
//   summaryTable,
//   faqQuestions,
//   schemas,
// }) {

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
//           <div
//             key={'obj4-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj4Table }}
//           />,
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
//           <div
//             key={'obj9-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj9Table }}
//           />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Equations and Polynomials </h1>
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
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderComplexRoots from '@/app/utils/illustrations/complex-numbers/plane/complexRoots'
import renderComplexRootsV2 from '@/app/utils/illustrations/complex-numbers/plane/complexRoots.v2'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Vieta's Formulas"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Degree","features":[{"id":"c1","name":"Monic polynomial","type":"text"},{"id":"c2","name":"Sum of roots","type":"text"},{"id":"c3","name":"Product of roots","type":"text"},{"id":"c4","name":"Middle symmetric sums","type":"text"}],"items":[{"id":"r1","name":"Quadratic","values":{"c1":"z² + bz + c","c2":"z₁ + z₂ = −b","c3":"z₁ · z₂ = c","c4":null}},{"id":"r2","name":"Cubic","values":{"c1":"z³ + bz² + cz + d","c2":"z₁ + z₂ + z₃ = −b","c3":"z₁z₂z₃ = −d","c4":"z₁z₂ + z₁z₃ + z₂z₃ = c"}},{"id":"r3","name":"Quartic","values":{"c1":"z⁴ + bz³ + cz² + dz + e","c2":"Σz_i = −b","c3":"z₁z₂z₃z₄ = e","c4":"Σ z_i z_j = c (pairs); Σ z_i z_j z_k = −d (triples)"}},{"id":"r4","name":"General n","values":{"c1":"zⁿ + aₙ₋₁zⁿ⁻¹ + … + a₀","c2":"−aₙ₋₁","c3":"(−1)ⁿ · a₀","c4":"k-th symmetric sum = (−1)ᵏ · aₙ₋ₖ"}}]};
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: Equation Types and Their Solution Methods"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation type","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Method","type":"text"},{"id":"c3","name":"Number of solutions","type":"text"}],"items":[{"id":"r1","name":"General polynomial","values":{"c1":"aₙzⁿ + … + a₀ = 0","c2":"factor over ℂ; or numeric methods","c3":"exactly n (with multiplicity)"}},{"id":"r2","name":"Quadratic (any coefs)","values":{"c1":"az² + bz + c = 0","c2":"quadratic formula z = (−b ± √Δ)⁄(2a); for complex Δ use trig/exponential form to find √Δ","c3":"2 (1 repeated if Δ = 0)"}},{"id":"r3","name":"Pure n-th power","values":{"c1":"zⁿ = w","c2":"trig/exponential form + De Moivre's root formula","c3":"exactly n for w ≠ 0, evenly spaced on a circle (regular n-gon)"}},{"id":"r4","name":"Power-equals-conjugate","values":{"c1":"zⁿ = z̄","c2":"write z = reⁱᵒ; match moduli and arguments separately","c3":"n + 2 for n ≥ 2 (origin + n+1 on unit circle)"}},{"id":"r5","name":"Conjugate-locus equations","values":{"c1":"z + z̄ = k, z · z̄ = k, etc.","c2":"translate to conditions on Re(z), Im(z), |z|; intersect loci for systems","c3":"infinite (a line, circle, or axis) — or finite if intersected"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Equations Involving Conjugates"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Equation","features":[{"id":"c1","name":"Algebraic meaning (z = a + bi)","type":"text"},{"id":"c2","name":"Geometric locus","type":"text"}],"items":[{"id":"r1","name":"z + z̄ = k (k real)","values":{"c1":"2 Re(z) = k → a = k⁄2","c2":"vertical line at x = k⁄2"}},{"id":"r2","name":"z − z̄ = ki (k real)","values":{"c1":"2bi = ki → b = k⁄2","c2":"horizontal line at y = k⁄2"}},{"id":"r3","name":"z · z̄ = k (k > 0)","values":{"c1":"|z|² = k → |z| = √k","c2":"circle centered at origin, radius √k"}},{"id":"r4","name":"z̄ = z","values":{"c1":"−b = b → b = 0","c2":"the real axis"}},{"id":"r5","name":"z̄ = −z","values":{"c1":"a = −a → a = 0","c2":"the imaginary axis"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Polynomials with Real Coefficients"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Consequence","type":"text"}],"items":[{"id":"r1","name":"Conjugate pairing","values":{"c1":"if z₀ is a non-real root, so is z̄₀","c2":"non-real roots always come in pairs"}},{"id":"r2","name":"Real quadratic factor","values":{"c1":"(z − z₀)(z − z̄₀) = z² − 2 Re(z₀) z + |z₀|²","c2":"real polynomials factor over ℝ into linear and irreducible-quadratic factors only"}},{"id":"r3","name":"Odd degree → real root","values":{"c1":"if n is odd, at least one root is real","c2":"every real cubic, quintic, etc. crosses the real axis"}},{"id":"r4","name":"Non-real root count is even","values":{"c1":"non-real roots, counted with multiplicity, total an even number","c2":"(n − # real roots) is even"}}]};


// Surfaced on the /complex-numbers hub via buildSectionData extraction.
// Kept at module top (first match wins). NOTE: do not use apostrophes in
// comments in this file — the extraction stashes string literals before
// stripping comments, so a stray apostrophe mis-pairs every quote after it.
const hubMeta = {
  name: 'Complex Polynomial Equations',
  hubDescription: 'Every non-constant polynomial finds its roots in the complex numbers: the Fundamental Theorem of Algebra, complete factorization into linear terms, Vieta formulas linking roots to coefficients, conjugate-pair symmetry of real polynomials, and equation-solving techniques that combine algebra with the geometry of the complex plane.',
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32.0" x2="72" y2="32.0" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="6" x2="40.0" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><text x="71" y="30.0" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="end">Re</text><text x="42.0" y="10" font-family="Georgia,serif" font-size="4.6" fill="#185FA5" text-anchor="start">Im</text><circle cx="20.0" cy="32" r="2.6" fill="#185FA5"/><circle cx="52.0" cy="16" r="2.6" fill="#854F0B"/><circle cx="52.0" cy="48" r="2.6" fill="#854F0B"/><text x="40" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">x&#179; + &#8230; = 0</text><text x="40" y="78" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">every root lives in &#8450;</text></svg>`,
}

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find all complex roots of a polynomial", href: "/complex-numbers/methods/polynomial-complex-roots", desc: "Expect $n$ roots, peel off a real root or a conjugate pair by division, and solve the last quadratic over the complex numbers.", level: "composite", here: "#3" },
      { skill: "Solve a quadratic equation with complex roots", href: "/complex-numbers/methods/quadratic-complex-roots", desc: "Use the quadratic formula; a negative discriminant gives $\\sqrt{-k} = i\\sqrt{k}$, a complex one needs a complex square root.", level: "composite", here: "#6" },
      { skill: "Find the square roots of a complex number", href: "/complex-numbers/methods/complex-square-roots", desc: "Set $(x + yi)^2 = a + bi$, use $x^2 - y^2 = a$ and $x^2 + y^2 = |w|$, and pick the signs from $2xy = b$.", level: "composite", here: "#6" },
    ] },
    { title: "More complex number methods", items: [
      { skill: "Find the nth roots of a complex number", href: "/complex-numbers/methods/nth-roots", desc: "Write $w$ in polar form, take the real $n$th root of its modulus, and spread $n$ angles $\\frac{\\varphi + 2\\pi k}{n}$ evenly around the circle.", level: "composite" },
      { skill: "Choose the right form of a complex number", href: "/complex-numbers/methods/which-form", desc: "A decision tree from the task (sum, product, power, root, conversion) to the form that makes it easy and the method that does it.", level: "strategy" },
    ] },
    { title: "Polynomial methods", items: [
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
      { skill: "Factor a sum or difference of cubes", href: "/algebra/polynomials/methods/sum-difference-of-cubes", desc: "Spot $a^3 \\pm b^3$ and use the matching formula; the quadratic factor never factors further.", level: "composite" },
      { skill: "Use synthetic division", href: "/algebra/polynomials/methods/synthetic-division", desc: "Divide by $x - r$ with coefficients only: bring down, multiply by $r$, add, repeat.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
      { skill: "Complete the square", href: "/algebra/equations/methods/completing-the-square", desc: "Turn $x^2 + bx$ into a perfect square to solve a quadratic or find its vertex.", level: "composite" },
    ] },
  ],
  hub: { href: "/complex-numbers/methods", label: "All complex number methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/complex-numbers/equations-polynomials')

 const keyWords = [
  "polynomial equations complex numbers",
  "fundamental theorem of algebra",
  "complex roots polynomial",
  "factor polynomial complex",
  "Vieta's formulas",
  "conjugate pairs roots",
  "solve z^n = w",
  "nth roots complex number",
  "algebraically closed field",
  "quadratic complex coefficients",
  "polynomial factorization",
  "complex solutions polynomial",
  "roots of unity polynomial",
  "real polynomial complex roots",
  "polynomial complex plane"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation: Vieta's formulas across degrees
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Degree</th>
      <th style="${tableHeaders.aggregation}">Monic polynomial</th>
      <th style="${tableHeaders.aggregation}">Sum of roots</th>
      <th style="${tableHeaders.aggregation}">Product of roots</th>
      <th style="${tableHeaders.aggregation}">Middle symmetric sums</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z² + bz + c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ + z₂ = −b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ · z₂ = c</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">—</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Cubic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z³ + bz² + cz + d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁ + z₂ + z₃ = −b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂z₃ = −d</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂ + z₁z₃ + z₂z₃ = c</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quartic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z⁴ + bz³ + cz² + dz + e</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σz_i = −b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">z₁z₂z₃z₄ = e</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σ z_i z_j = c (pairs); Σ z_i z_j z_k = −d (triples)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">General n</td>
      <td style="padding: 12px 15px; color: #34495e;">zⁿ + a&#x2099;₋₁zⁿ⁻¹ + … + a₀</td>
      <td style="padding: 12px 15px; color: #34495e;">−a&#x2099;₋₁</td>
      <td style="padding: 12px 15px; color: #34495e;">(−1)ⁿ · a₀</td>
      <td style="padding: 12px 15px; color: #34495e;">k-th symmetric sum = (−1)ᵏ · a&#x2099;₋&#x2096;</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — aggregation: real-coefficient polynomial properties
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
      <th style="${tableHeaders.aggregation}">Consequence</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjugate pairing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if z₀ is a non-real root, so is z̄₀</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-real roots always come in pairs</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Real quadratic factor</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(z − z₀)(z − z̄₀) = z² − 2 Re(z₀) z + |z₀|²</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real polynomials factor over ℝ into linear and irreducible-quadratic factors only</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd degree → real root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">if n is odd, at least one root is real</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every real cubic, quintic, etc. crosses the real axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Non-real root count is even</td>
      <td style="padding: 12px 15px; color: #34495e;">non-real roots, counted with multiplicity, total an even number</td>
      <td style="padding: 12px 15px; color: #34495e;">(n − # real roots) is even</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: conjugate-equation loci
  const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Equation</th>
      <th style="${tableHeaders.aggregation}">Algebraic meaning (z = a + bi)</th>
      <th style="${tableHeaders.aggregation}">Geometric locus</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z + z̄ = k&nbsp;&nbsp;<span style="font-size: 13px;">(k real)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 Re(z) = k → a = k⁄2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical line at x = k⁄2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z − z̄ = ki&nbsp;&nbsp;<span style="font-size: 13px;">(k real)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2bi = ki → b = k⁄2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">horizontal line at y = k⁄2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z · z̄ = k&nbsp;&nbsp;<span style="font-size: 13px;">(k > 0)</span></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|z|² = k → |z| = √k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">circle centered at origin, radius √k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">z̄ = z</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−b = b → b = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the real axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">z̄ = −z</td>
      <td style="padding: 12px 15px; color: #34495e;">a = −a → a = 0</td>
      <td style="padding: 12px 15px; color: #34495e;">the imaginary axis</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: equation types × method × solution count
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Equation type</th>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Method</th>
      <th style="${tableHeaders.summary}">Number of solutions</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">General polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a&#x2099;zⁿ + … + a₀ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor over ℂ; or numeric methods</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n (with multiplicity)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Quadratic (any coefs)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">az² + bz + c = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula z = (−b ± √Δ)⁄(2a); for complex Δ use trig/exponential form to find √Δ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2 (1 repeated if Δ = 0)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Pure n-th power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = w</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">trig/exponential form + De Moivre's root formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly n for w ≠ 0, evenly spaced on a circle (regular n-gon)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Power-equals-conjugate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">zⁿ = z̄</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">write z = re&#x2071;&#x1D52;; match moduli and arguments separately</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">n + 2 for n ≥ 2 (origin + n+1 on unit circle)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Conjugate-locus equations</td>
      <td style="padding: 12px 15px; color: #34495e;">z + z̄ = k,&nbsp;z · z̄ = k, etc.</td>
      <td style="padding: 12px 15px; color: #34495e;">translate to conditions on Re(z), Im(z), |z|; intersect loci for systems</td>
      <td style="padding: 12px 15px; color: #34495e;">infinite (a line, circle, or axis) — or finite if intersected</td>
    </tr>
  </tbody>
</table>
`

  // ---------- SECTIONS (original prose unchanged; obj11 added) ----------



// formulas-optimized: v1 | 2026-06-11 | 5 callouts (obj2, obj4 ×2, obj5, obj6)
const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Roots of Unity](!/complex-numbers/definitions#roots_of_unity) — solutions to $z^n = 1$
- [Complex Conjugate](!/complex-numbers/definitions#complex_conjugate) — roots of real-coefficient polynomials come in conjugate pairs
- [Exponential Form](!/complex-numbers/definitions#exponential_form) — used to express $n$th roots
- [Modulus](!/complex-numbers/definitions#modulus) — all roots of unity have modulus $1$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Complex Numbers Definitions](!/complex-numbers/definitions) →@`,
  link: '',
},
    obj1: {
  title: `Polynomial Equations with Complex Solutions`,
  before: ``,
  content: `Real numbers solve many polynomial equations but fail systematically on others. The equation $x^2 - 4 = 0$ yields $x = \\pm 2$, both real. The equation $x^2 + 1 = 0$ yields nothing — no real number squared equals $-1$. This gap plagued mathematics for centuries.

Complex numbers close the gap entirely. The equation $x^2 + 1 = 0$ has two solutions in $\\mathbb{C}$: $x = i$ and $x = -i$. Each satisfies $i^2 = -1$ and $(-i)^2 = -1$. The [imaginary unit](!/complex-numbers/imaginary-numbers) exists precisely to solve this equation.

Higher-degree equations with no real solutions also yield to complex numbers. Consider $x^4 + 4 = 0$, equivalent to $x^4 = -4$. No real fourth power is negative, yet four complex solutions exist. Using [De Moivre's theorem](!/complex-numbers/demoivre-theorem), we write $-4 = 4\\text{cis}(180°)$ and extract fourth roots: $z_k = \\sqrt{2}\\text{cis}(45° + 90°k)$ for $k = 0, 1, 2, 3$. The solutions are $1 + i$, $-1 + i$, $-1 - i$, and $1 - i$.

Even equations mixing real and complex solutions find all their roots in $\\mathbb{C}$. The equation $x^3 + x = 0$ factors as $x(x^2 + 1) = 0$, giving $x = 0$ (real) and $x = \\pm i$ (complex). Three roots total, matching the cubic degree.

The pattern holds universally: every polynomial equation of degree $n$ has exactly $n$ roots when we work in $\\mathbb{C}$ and count roots according to their multiplicity.`,
  after: ``,
  link: '',
},
   
    obj2: {
  title: `The Fundamental Theorem of Algebra`,
  before: ``,
  content: `The cornerstone of polynomial theory makes a sweeping guarantee: every non-constant polynomial with complex coefficients has at least one complex root. This is the Fundamental Theorem of Algebra, first proved in essence by Carl Friedrich Gauss in 1799; a gap in his argument was closed only in 1920.

The statement seems modest — just one root guaranteed. But its consequences are profound. If polynomial $p(z)$ of degree $n \\geq 1$ has a root $z_1$, then $p(z) = (z - z_1)q(z)$ where $q(z)$ has degree $n - 1$. If $n - 1 \\geq 1$, the theorem applies again: $q(z)$ has a root $z_2$, so $q(z) = (z - z_2)r(z)$. Continue until only a constant remains.

The conclusion: every polynomial of degree $n$ factors completely as:

@academic[formula_callout:Fundamental Theorem of Algebra
$$p(z) = a_n(z - z_1)(z - z_2) \\cdots (z - z_n)$$
/complex-numbers/formulas#fundamental_theorem_of_algebra]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

where $a_n$ is the leading coefficient and $z_1, z_2, \\ldots, z_n$ are the $n$ roots (possibly with repetitions). A polynomial of degree $n$ has exactly $n$ roots in $\\mathbb{C}$, counted with multiplicity.`,
      afterProof: `
This completeness property means $\\mathbb{C}$ is algebraically closed. Every polynomial equation solvable anywhere is solvable in $\\mathbb{C}$. No further extension of the number system is needed to find polynomial roots — complex numbers are the final destination.

The theorem's proof lies beyond elementary methods, requiring tools from analysis or topology. But its implications pervade all of algebra: we can always factor polynomials, always find roots, always reduce polynomial equations to products of linear factors over $\\mathbb{C}$.`,
  after: ``,
  link: '',
},
  
  

    obj3: {
  title: `Factoring Polynomials over $\\mathbb{C}$`,
  before: ``,
  content: `The Fundamental Theorem guarantees that every non-constant polynomial splits into linear factors over $\\mathbb{C}$. The factorization reveals the polynomial's roots explicitly and connects algebraic structure to geometric information in the [complex plane](!/complex-numbers/geometric-representation).

For a polynomial $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_1z + a_0$, the complete factorization takes the form:

@academic[formula_callout:Fundamental Theorem of Algebra
$$p(z) = a_n(z - z_1)(z - z_2)\\cdots(z - z_n)$$
/complex-numbers/formulas#fundamental_theorem_of_algebra]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The roots $z_1, z_2, \\ldots, z_n$ may repeat. A root appearing $m$ times is said to have [multiplicity](!/algebra/polynomials/roots#notation) $m$. The polynomial $p(z) = (z - 2)^3(z + i)(z - i)$ has degree $5$, with root $2$ of multiplicity $3$ and simple roots $\\pm i$.

The factorization of $z^3 - 1$ illustrates the interplay with [roots of unity](!/complex-numbers/demoivre-theorem). The roots satisfy $z^3 = 1$, giving $z_0 = 1$, $z_1 = \\text{cis}(120°) = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, and $z_2 = \\text{cis}(240°) = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$. Writing $\\omega = \\text{cis}(120°)$:

@academic[formula_callout:Factoring Polynomials over $\\mathbb{C}$
$$z^3 - 1 = (z - 1)(z - \\omega)(z - \\omega^2)$$]@

Multiplying the last two factors produces a real quadratic: $(z - \\omega)(z - \\omega^2) = z^2 + z + 1$. Thus $z^3 - 1 = (z - 1)(z^2 + z + 1)$, the familiar factorization over $\\mathbb{R}$. Over $\\mathbb{C}$, we factor further into linear terms.

Every non-constant polynomial admits such complete factorization. Real polynomials may resist factoring over $\\mathbb{R}$ into linear terms, but over $\\mathbb{C}$, every non-constant polynomial factors completely.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find all complex roots of a polynomial](!/complex-numbers/methods/polynomial-complex-roots) →@`,
  after: ``,
  link: '',
},
   

    obj4: {
  title: `Vieta's Formulas`,
  before: ``,
  content: `A remarkable correspondence links a polynomial's coefficients to symmetric combinations of its roots. These relationships, known as Vieta's formulas after François Viète, allow information to flow between the algebraic expression of a polynomial and the location of its roots.

For a quadratic $az^2 + bz + c = 0$ ($a \\neq 0$) with roots $z_1$ and $z_2$:

@academic[formula_callout:Vieta's Quadratic
$$z_1 + z_2 = -\\frac{b}{a}, \\qquad z_1 \\cdot z_2 = \\frac{c}{a}$$
/complex-numbers/formulas#vietas_quadratic]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

For a monic quadratic ($a = 1$), the sum of roots equals the negative of the linear coefficient. The product of roots equals the constant term. Given roots $3$ and $-5$, the polynomial is $z^2 - (-2)z + (-15) = z^2 + 2z - 15$.

For a monic cubic $z^3 + bz^2 + cz + d = 0$ with roots $z_1$, $z_2$, $z_3$:

@academic[formula_callout:Vieta's Formulas
$$z_1 + z_2 + z_3 = -b$$]@
@academic[formula_callout:Vieta's Formulas
$$z_1z_2 + z_1z_3 + z_2z_3 = c$$]@
@academic[formula_callout:Vieta's Formulas
$$z_1z_2z_3 = -d$$]@

@academic[pitfall,aside:true,width:35%:Dropping the alternating sign
Taking the sum of the roots of $z^3 - z^2 + z - 1$ as $b = -1$ and their product as $d = -1$ leaves out the signs. Its roots are $1$, $i$, $-i$: the sum is $1 = -b$ and the product is $1 \\cdot i \\cdot (-i) = 1 = -d$.
[Read more](!#pitfall-dropping-the-alternating-sign)]@

The pattern continues for higher degrees. The $k$-th symmetric sum of roots (all products of $k$ roots) equals $(-1)^k$ times the coefficient of $z^{n-k}$ in a monic polynomial of degree $n$. Formally:

@academic[formula_callout:Vieta's General
$$\\sum_{i} r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod_{i} r_i = (-1)^n \\frac{a_0}{a_n}$$
/complex-numbers/formulas#vietas_general]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

These formulas prove useful in both directions. Given a polynomial, we can compute sums and products of roots without finding the roots explicitly. Given information about roots, we can reconstruct polynomial coefficients. Problems asking for the sum of squares of roots or similar expressions often yield to Vieta's formulas combined with algebraic identities like $(z_1 + z_2)^2 = z_1^2 + 2z_1z_2 + z_2^2$.`,
  after: ``,
  link: '',
},
   
    obj5: {
  title: `Polynomials with Real Coefficients`,
  before: ``,
  content: `Polynomials whose coefficients are all real numbers exhibit special structure: their non-real roots always come in [conjugate](!/complex-numbers/complex-conjugate) pairs. If $z_0$ is a root, so is $\\bar{z_0}$. Formally:

@academic[formula_callout:Conjugate Root Theorem
$$p(z_0) = 0 \\;\\Rightarrow\\; p(\\overline{z_0}) = 0 \\quad \\text{(real coefficients)}$$
/complex-numbers/formulas#conjugate_root_theorem]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The proof exploits how conjugation interacts with polynomial evaluation. Let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_0$ with all $a_k$ real. For any complex $z$:

@academic[formula_callout:Polynomials with Real Coefficients
$$\\overline{p(z)} = \\overline{a_nz^n + \\cdots + a_0} = a_n\\overline{z^n} + \\cdots + a_0 = a_n(\\bar{z})^n + \\cdots + a_0 = p(\\bar{z})$$]@

@academic[pitfall,aside:true,width:35%:Pairing roots without real coefficients
Taking $i$ as a root of $z^2 + 2iz - 1$ because $-i$ is one ignores the coefficient $2i$, which is not real. Substituting gives $i^2 + 2i \\cdot i - 1 = -1 - 2 - 1 = -4$; the polynomial is $(z + i)^2$, and $-i$ is its only root.
[Read more](!#pitfall-pairing-roots-without-real-coefficients)]@

The key step uses $\\overline{a_k} = a_k$ since each coefficient is real, and the property $\\overline{z^k} = (\\bar{z})^k$.

Now suppose $p(z_0) = 0$. Then $\\overline{p(z_0)} = \\bar{0} = 0$, so $p(\\bar{z_0}) = 0$. The conjugate is also a root.`,
      afterProof: `Consequences abound. A real quadratic with complex roots has the form $(z - z_0)(z - \\bar{z_0})$ with conjugate pair $z_0, \\bar{z_0}$. This product expands to $z^2 - 2\\text{Re}(z_0)z + |z_0|^2$, a real quadratic as expected.

`,
  afterProofAfterRule1: `

Complex roots pair off, consuming an even number of the $n$ roots. With $n$ odd, at least one root remains unpaired — and an unpaired root of a real polynomial must be real (otherwise its conjugate would also be a root).

This explains why every real cubic crosses the real axis: it must have either three real roots or one real root plus a conjugate pair.`,
  after: ``,
  link: '',
},
   
    

    obj6: {
  title: `Quadratic Equations with Complex Coefficients`,
  before: ``,
  content: `The quadratic formula extends unchanged into the complex domain. For the equation $az^2 + bz + c = 0$ with complex coefficients $a$, $b$, $c$ (and $a \\neq 0$):

@academic[formula_callout:Quadratic Formula in Complex
$$z = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
/complex-numbers/formulas#quadratic_formula_in_complex]@

@academic[formulas_link:Browse all complex numbers formulas
/complex-numbers/formulas]@

The formula remains valid, but a new challenge emerges: the discriminant $\\Delta = b^2 - 4ac$ may itself be complex, requiring us to compute the square root of a complex number.

Consider $z^2 + 2iz - 1 = 0$. Here $a = 1$, $b = 2i$, $c = -1$. The discriminant is:

@academic[formula_callout:Quadratic Equations with Complex Coefficients
$$\\Delta = (2i)^2 - 4(1)(-1) = -4 + 4 = 0$$]@

With discriminant zero, one repeated root exists: $z = \\frac{-2i}{2} = -i$.

For a case with complex discriminant, take $z^2 + z + (1 - i) = 0$. The discriminant is:

@academic[formula_callout:Quadratic Equations with Complex Coefficients
$$\\Delta = 1 - 4(1 - i) = 1 - 4 + 4i = -3 + 4i$$]@

@academic[pitfall,aside:true,width:35%:Splitting the square root over a sum
Writing $\\sqrt{-3 + 4i}$ as $\\sqrt{-3} + \\sqrt{4i} = \\sqrt{2} + (\\sqrt{2} + \\sqrt{3})i$ gives a number whose square is not $-3 + 4i$. The square roots are $\\pm(1 + 2i)$, since $(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$.
[Read more](!#pitfall-splitting-the-square-root-over-a-sum)]@

Finding $\\sqrt{-3 + 4i}$ requires the technique from [De Moivre's theorem](!/complex-numbers/demoivre-theorem). Convert $-3 + 4i$ to [trigonometric form](!/complex-numbers/trigonometric-form): modulus $\\sqrt{9 + 16} = 5$, argument $\\theta = \\arctan(4/(-3))$ adjusted to the second quadrant. The square roots have modulus $\\sqrt{5}$ and arguments $\\theta/2$ and $\\theta/2 + 180°$.

The process is lengthier than real quadratics but entirely systematic. Every quadratic with complex coefficients has two roots in $\\mathbb{C}$ (counting multiplicity), accessible through the same formula that handles real coefficients.

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a quadratic equation with complex roots](!/complex-numbers/methods/quadratic-complex-roots) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the square roots of a complex number](!/complex-numbers/methods/complex-square-roots) →@`,
  after: ``,
  link: '',
},
   

    obj7: {
  title: `Solving $z^n = w$`,
  before: ``,
  content: `Equations of the form $z^n = w$, where $w$ is a given nonzero complex number, have exactly $n$ solutions. The technique applies [De Moivre's theorem](!/complex-numbers/demoivre-theorem) systematically.

The procedure:

1. Express $w$ in [trigonometric form](!/complex-numbers/trigonometric-form): $w = R\\text{cis}\\phi$
2. Apply the root formula: $z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$ for $k = 0, 1, \\ldots, n-1$
3. Convert to [algebraic form](!/complex-numbers/algebraic-form) if needed

@academic[example:Example
Solve $z^4 = -16$.

First write $-16$ in trigonometric form. The [modulus](!/complex-numbers/absolute-value) is $16$, and the argument is $180°$ (negative real axis). So $-16 = 16\\text{cis}(180°)$.

The fourth roots have modulus $16^{1/4} = 2$ and arguments $\\frac{180° + 360°k}{4} = 45° + 90°k$:

$z_0 = 2\\text{cis}(45°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(1 + i) = \\sqrt{2}(1 + i)$

$z_1 = 2\\text{cis}(135°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(-1 + i) = \\sqrt{2}(-1 + i)$

$z_2 = 2\\text{cis}(225°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(-1 - i) = \\sqrt{2}(-1 - i)$

$z_3 = 2\\text{cis}(315°) = 2 \\cdot \\frac{\\sqrt{2}}{2}(1 - i) = \\sqrt{2}(1 - i)$]@

@academic[pitfall,aside:true,width:35%:Stopping at one root
Using only $k = 0$ for $z^4 = -16$ gives $z = \\sqrt{2}(1 + i)$, one solution out of four. The values $k = 1, 2, 3$ supply the other three: $\\sqrt{2}(-1 + i)$, $\\sqrt{2}(-1 - i)$ and $\\sqrt{2}(1 - i)$.
[Read more](!#pitfall-stopping-at-one-root)]@

Four roots forming a square on a circle of radius $2$, rotated $45°$ from the axes. Each satisfies $(z_k)^4 = -16$. Consecutive roots sit a quarter turn apart, because the angles $\\frac{\\pi + 2\\pi k}{4}$ grow by $\\frac{\\pi}{2}$ with each step in $k$, and the modulus $\\sqrt{2} \\cdot \\sqrt{2} = 2$ is the same for all of them.`,
  after: ``,
  link: '',
},
   
    obj8: {
  title: `Solving $z^n = \\bar{z}$`,
  before: ``,
  content: `The equation $z^n = \\bar{z}$ combines exponentiation with [conjugation](!/complex-numbers/complex-conjugate), producing a distinctive solution set. Unlike $z^n = w$ ($w \\neq 0$), which has exactly $n$ roots, this equation has $n + 2$ solutions for $n \\geq 2$.

Begin by writing $z = re^{i\\theta}$ in [exponential form](!/complex-numbers/exponential-form). Then $z^n = r^ne^{in\\theta}$ and $\\bar{z} = re^{-i\\theta}$. The equation becomes:

@academic[formula_callout:Solving $z^n = \\bar{z}$
$$r^ne^{in\\theta} = re^{-i\\theta}$$]@

Two conditions emerge from matching moduli and arguments.

Moduli: $r^n = r$, giving $r^n - r = r(r^{n-1} - 1) = 0$. Either $r = 0$ or $r^{n-1} = 1$.

Arguments: $n\\theta = -\\theta + 360°k$ for integer $k$, so $(n+1)\\theta = 360°k$, giving $\\theta = \\frac{360°k}{n+1}$.

@academic[pitfall,aside:true,width:35%:Dividing out the modulus
Dividing $r^2 = r$ by $r$ in $z^2 = \\bar{z}$ leaves only $r = 1$ and three solutions on the unit circle. Factoring instead, $r(r - 1) = 0$ keeps $r = 0$ as well, so $z = 0$ is a fourth solution.
[Read more](!#pitfall-dividing-out-the-modulus)]@

The solution $r = 0$ yields $z = 0$.

The solutions with $r^{n-1} = 1$ require $r = 1$ (since $r \\geq 0$ and $n \\geq 2$). These solutions lie on the unit circle with arguments $\\theta = \\frac{360°k}{n+1}$ for $k = 0, 1, \\ldots, n$.

Counting: one solution at the origin, plus $n + 1$ solutions on the unit circle, totaling $n + 2$ solutions.

@academic[example:Example
$z^2 = \\bar{z}$ has $2 + 2 = 4$ solutions.

From $r^2 = r$: $r = 0$ or $r = 1$.
From $3\\theta = 360°k$: $\\theta = 0°, 120°, 240°$.

Solutions: $z = 0$, $z = 1$, $z = \\text{cis}(120°) = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$, $z = \\text{cis}(240°) = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i$.]@`,
  after: ``,
  link: '',
},
   
obj9: {
  title: `Equations Involving Conjugates`,
  before: ``,
  content: `Equations relating $z$ and $\\bar{z}$ often describe geometric loci in the [complex plane](!/complex-numbers/geometric-representation). The [conjugate identities](!/complex-numbers/complex-conjugate) translate these equations into conditions on real and imaginary parts.

**Type 1:** $z + \\bar{z} = k$ for real constant $k$.

Since $z + \\bar{z} = 2\\text{Re}(z)$, the equation becomes $2a = k$, or $a = k/2$. The solution set is the vertical line where the real part equals $k/2$. Every point on this line satisfies the equation; no point off the line does.

**Type 2:** $z - \\bar{z} = ki$ for real constant $k$.

Since $z - \\bar{z} = 2bi$, the equation becomes $2bi = ki$, so $b = k/2$. The solution set is the horizontal line where the imaginary part equals $k/2$.

**Type 3:** $z \\cdot \\bar{z} = k$ for positive real constant $k$.

Since $z \\cdot \\bar{z} = |z|^2$, the equation becomes $|z|^2 = k$, or $|z| = \\sqrt{k}$. The solution set is the circle centered at the origin with radius $\\sqrt{k}$.

**Combining conditions** produces intersections of these loci. The system:
@academic[formula_callout:Equations Involving Conjugates
$$z + \\bar{z} = 4 \\quad \\text{and} \\quad z \\cdot \\bar{z} = 5$$]@

The first equation restricts to the vertical line $\\text{Re}(z) = 2$. The second restricts to the circle $|z| = \\sqrt{5}$. Their intersection: points with real part $2$ on the circle of radius $\\sqrt{5}$. Writing $z = 2 + bi$, we need $4 + b^2 = 5$, so $b = \\pm 1$. Solutions: $z = 2 + i$ and $z = 2 - i$.

This geometric approach often simplifies what algebraic manipulation would make tedious.`,
  after: ``,
  link: '',
},

    obj10: {
  title: `Applications`,
  before: ``,
  content: `Complex roots of polynomials appear throughout science and engineering, carrying meaning far beyond pure mathematics. The location of roots in the complex plane determines the behavior of physical and computational systems.

**Signal Processing:** The transfer function of a linear filter is a ratio of polynomials in a complex variable. The filter's frequency response — which frequencies pass through and which are attenuated — depends directly on where the polynomial roots lie. Roots near the unit circle create sharp peaks or nulls in the response. Filter design amounts to placing roots strategically in the complex plane.

**Control Theory:** A dynamical system's stability hinges on the roots of its characteristic polynomial. If all roots have negative real parts (lying in the left half-plane), the system is stable — disturbances decay over time. Roots with positive real parts indicate instability — small perturbations grow without bound. Control engineers reshape root locations through feedback to achieve desired stability margins.


**Numerical Root Finding:** Software finds the roots of a polynomial $p$ by iteration rather than by formula. Newton's method starts from a guess $z_0$ and repeats $z_{k+1} = z_k - \\frac{p(z_k)}{p'(z_k)}$; close to a simple root, each step roughly doubles the number of correct digits. The rule works unchanged with complex numbers, so a complex starting point can lead to a complex root.

**Geometry:** Regular polygons emerge as roots of unity. The $n$-th roots of unity form the vertices of a regular $n$-gon inscribed in the unit circle. Solving $z^n = 1$ constructs the polygon automatically. More generally, the roots of $z^n = w$ ($w \\neq 0$) form a regular $n$-gon of radius $|w|^{1/n}$.

**Number Theory:** Cyclotomic polynomials — the minimal polynomials whose roots are primitive roots of unity — encode deep arithmetic structure. Their coefficients, degrees, and factorization properties connect to prime numbers, Galois theory, and algebraic integers.

The Fundamental Theorem of Algebra ensures that these applications never encounter polynomials without roots. In $\\mathbb{C}$, every non-constant polynomial equation has solutions, making complex numbers the natural language for polynomial-based analysis across all fields.`,
  after: ``,
  link: '',
},
    obj11:{
      title:`Summary: Equation Types and Their Solution Methods`,
      content:`Polynomial and equation problems in $\\mathbb{C}$ fall into a handful of recognizable types, each with its own technique and a characteristic number of solutions. The table below collects them as a single decision reference: given an equation's form, locate the row, then read off the method and the expected solution count.`,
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
  
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary collects the formulas for polynomial equations over the complex numbers in four families, shown one at a time with the buttons above the cards. Each card gives a formula with a line on what it says and a link to the section that explains it.

The first family is the complete factorization promised by the fundamental theorem of algebra. The second gives Vieta's formulas, which link the roots to the coefficients for quadratics, cubics and any degree. The third shows how real coefficients pair each root with its conjugate, and the last gives the quadratic formula and the roots of a pure power equation.`,
      before: ``,
      after: `Vieta's formulas give a quick check on any set of roots: add them and multiply them, then compare with the coefficients. For a polynomial with real coefficients, also check that every non-real root appears together with its conjugate.`,
      link: '',
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Five mistakes account for many of the wrong answers when polynomial equations are solved over $\\mathbb{C}$. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `Each slip skips a condition that the result needs. Vieta's formulas alternate in sign, roots come in conjugate pairs only for real coefficients, a square root does not split over a sum, $z^n = w$ has $n$ solutions, and cancelling $r$ can lose the solution $z = 0$. Expanding back from the roots, squaring the result, or substituting the doubtful value catches each slip.`,
      link:'',
    },
    faq: {
      title: `Complex Equations FAQ`,
    },
  }



  const introContent = {
  id: "intro",
  title: "Where Every Polynomial Finds Its Roots",
  content: `The real numbers leave many polynomial equations unsolved — $x^2 + 1 = 0$ has no real answer, and neither does $x^4 + 4 = 0$. Complex numbers fill this gap completely. The Fundamental Theorem of Algebra guarantees that every non-constant polynomial equation has solutions in $\\mathbb{C}$, and the number of solutions matches the polynomial's degree exactly. This completeness makes the complex field the natural setting for polynomial theory.`
}

// FAQ pass 2026-10-31: cut three heading questions: "What is the
// Fundamental Theorem of Algebra?", "What are Vieta's formulas?" and "How do
// you solve z to the n equals w?" (h2s The Fundamental Theorem of Algebra,
// Vieta's Formulas, Solving z^n = w; nth roots are also asked on
// demoivre-theorem). Kept odd degree and multiplicity. Added roots that the
// graph does not show (introduction), the square root of -3 + 4i (pitfall
// under "Quadratic Equations with Complex Coefficients"), Gauss's proof (fact
// box) and Newton's method on z^3 = 1 (fact box under "Applications").
const faqQuestions = {
  obj1: {
    question: "Why does every real polynomial of odd degree have a real root?",
    answer: "Because non-real roots of a real polynomial arrive in conjugate pairs, so they always account for an even count. An odd total therefore leaves at least one root unpaired, and an unpaired root must be its own conjugate, which means it is real. The argument needs no calculus at all.",
    sectionId: "5"
  },
  obj2: {
    question: "What is root multiplicity?",
    answer: "The number of times a given root appears as a factor of the polynomial. A double root corresponds to a repeated factor and touches the axis without crossing in the real case. Multiplicity is what makes the count of roots match the degree exactly, rather than falling short when roots coincide.",
    sectionId: "3"
  },
  obj3: {
    question: "If a polynomial's graph never touches the x-axis, does it have no roots?",
    answer: "No, only no real roots. The graph of $y = p(x)$ is drawn over real $x$, so non-real roots never show on it: $y = x^2 + 1$ stays above the axis, yet $x^2 + 1 = 0$ has the roots $i$ and $-i$. Every polynomial of degree $n \\geq 1$ has $n$ roots in $\\mathbb{C}$, counted with multiplicity; the non-real ones have to be found by algebra or drawn in the complex plane instead.",
    sectionId: "1"
  },
  obj4: {
    question: "How do you find the square root of a complex number such as $-3 + 4i$?",
    answer: "Look for $x + yi$ with $(x + yi)^2 = -3 + 4i$, which means $x^2 - y^2 = -3$ and $2xy = 4$. The solutions are $x = 1, y = 2$ and $x = -1, y = -2$, so the square roots are $\\pm(1 + 2i)$; indeed $(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$. Splitting the root over the sum, as $\\sqrt{-3} + \\sqrt{4i}$, gives a number whose square is about $-7.90 + 8.90i$. The trigonometric form, with modulus $5$, leads to the same pair.",
    sectionId: "6"
  },
  obj5: {
    question: "Who proved the Fundamental Theorem of Algebra?",
    answer: "Carl Friedrich Gauss gave the first proof that holds up in essence, in his 1799 doctoral thesis, written at 22; a gap in his argument was closed only in 1920. He stated the theorem without complex numbers: every real polynomial splits into real factors of degree one or two. That is the same statement, since pairing each non-real root with its conjugate produces exactly those quadratic factors.",
    sectionId: "2"
  },
  obj6: {
    question: "What happens when Newton's method is used on $z^3 = 1$?",
    answer: "It reaches one of the three cube roots of unity from almost every starting point, but which one depends on the start in an intricate way. Colouring each starting point by the root it reaches splits the plane into three regions whose borders form a fractal, and every border point touches all three regions. With two roots the picture is simple: Cayley showed in 1879 that a straight line divides the plane between them.",
    sectionId: "10"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Complex Polynomial Equations",
    "description": "Learn how complex numbers solve all polynomial equations. Covers the Fundamental Theorem of Algebra, factoring over ℂ, Vieta's formulas, conjugate pairs, and solving equations like z^n = w.",
    "url": "https://www.learnmathclass.com/complex-numbers/equations-polynomials",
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
      "name": "Polynomial Equations with Complex Numbers"
    },
    "teaches": [
      "The Fundamental Theorem of Algebra",
      "Complete factorization of polynomials over ℂ",
      "Vieta's formulas relating roots and coefficients",
      "Conjugate pairs for real polynomial roots",
      "Solving z^n = w using De Moivre's theorem",
      "Equations involving conjugates and their geometric meaning",
      "Applications in signal processing and control theory",
      "Classification of complex equation types and their solution methods"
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
        "name": "Equations and Polynomials",
        "item": "https://www.learnmathclass.com/complex-numbers/equations-polynomials"
      }
    ]
  }

}




  const crCubeUnity = {
    kind: 'roots',
    svgTitle: 'The roots of z^3 - 1: 1, omega and omega squared on the unit circle',
    ticks: { re: ['', '−1'], im: ['i', '−i'] },
    roots: [{ arg: 0, label: '1' }, { arg: 120, label: 'ω = −1/2 + (√3/2)i' }, { arg: 240, label: 'ω² = −1/2 − (√3/2)i' }],
    pairNote: 'ω and ω² are conjugates: together they give the real factor z² + z + 1',
    captionLines: ['z³ − 1 = (z − 1)(z − ω)(z − ω²) = (z − 1)(z² + z + 1)'],
  };

  const crZConj = {
    kind: 'withOrigin',
    svgTitle: 'The four solutions of z^2 = conj z',
    ticks: { re: ['', '−1'], im: ['i', '−i'] },
    roots: [{ arg: 0, label: '1' }, { arg: 120, label: '−1/2 + (√3/2)i' }, { arg: 240, label: '−1/2 − (√3/2)i' }],
    circleNote: 'r = 1: three solutions on the unit circle',
    captionLines: ['z² = z̄ has 2 + 2 = 4 solutions: z = 0, and three with |z| = 1', 'at 0°, 120°, 240°, where 3θ is a multiple of 360°'],
  };

  // Concept introduction (section 1, "Polynomial Equations with Complex
  // Solutions") — template E, widening. Running instance: x² + 1 = 0, roots
  // ±i. Old obj1 text (five paragraphs, no widgets) is kept in
  // sectionsContent.obj1, unused, and reused verbatim.
  const fpCiWall = { kind: 'pieces', svgTitle: 'y = x^2 - 4 crosses the x-axis at -2 and 2; y = x^2 + 1 never reaches it',
    xRange: [-3, 3], yRange: [-6, 10], yStep: 2,
    pieces: [
      { fn: (x) => x * x - 4, from: -3, to: 3, ends: [null, null], color: 'g', label: { text: 'y = x² − 4', x: 2.35, y: 1.5, pos: 'e' } },
      { fn: (x) => x * x + 1, from: -3, to: 3, ends: [null, null], color: 'f', label: { text: 'y = x² + 1', x: -2.3, y: 6.3, pos: 'w' } },
    ],
    points: [{ x: -2, y: 0 }, { x: 2, y: 0 }],
    notes: [{ x: 0.15, y: 0.35, text: 'never reaches 0', pos: 'e', color: 'r' }],
    caption: 'x² − 4 = 0 at x = ±2; x² + 1 stays at 1 or above' }
  const crCiPair = {
    kind: 'roots',
    svgTitle: 'The roots of x^2 + 1: i and -i on the unit circle',
    ticks: { re: ['1', '−1'], im: ['', ''] },
    roots: [{ arg: 90, label: 'i' }, { arg: 270, label: '−i' }],
    pairNote: 'i and −i are conjugates',
    captionLines: ['x² + 1 = (x − i)(x + i): two roots, off the real axis'],
  };
  const conceptIntroFigures = {
    wall: renderFunctionPlotV4(fpCiWall),
    pair: renderComplexRoots(crCiPair),
  };

  const demoUnits = {
    cubeUnity: demoUnitFrame({
      svg: renderComplexRoots(crCubeUnity),
      caption: 'Three linear factors, three roots',
      text: 'Each linear factor of z&#179; &#8722; 1 is one root in the plane: 1 on the real axis, and &#969;, &#969;&#178; at 120&#176; and 240&#176; on the unit circle. Over the reals only the factor z &#8722; 1 splits off; the other two roots are a conjugate pair, and multiplying their factors gives (z &#8722; &#969;)(z &#8722; &#969;&#178;) = z&#178; + z + 1, which has real coefficients but no real root.',
    }),
    zSquaredConj: demoUnitFrame({
      svg: renderComplexRootsV2(crZConj),
      caption: 'The n + 2 solutions for n = 2',
      text: 'Matching moduli in z&#178; = z&#772; gives r&#178; = r, so r = 0 or r = 1. The case r = 0 is the single point z = 0, drawn filled. The case r = 1 puts the rest on the unit circle, where matching arguments gives 3&#952; = 360&#176;k: three solutions at 0&#176;, 120&#176; and 240&#176;. That makes 1 + 3 = 4 = n + 2, two more than the n roots of z&#8319; = w for w &#8800; 0.',
    }),
  };

  // DecisionMaker + DecisionWalker (obj11): complex-equation-decision
  const complexEquationDecision = {
    header: {
      kicker: 'equations in ℂ',
      title: 'Which type of equation?',
      lede: 'Locate the form; the method and the number of solutions come with it.',
    },
    start: 'quad',
    nodes: {
      quad: { question: 'Quadratic: az² + bz + c = 0?', hint: 'any complex coefficients', answers: [
        { label: 'yes', to: 'formula' },
        { label: 'no', to: 'power' },
      ] },
      power: { question: 'A pure power: zⁿ = w?', answers: [
        { label: 'yes', to: 'roots' },
        { label: 'no', to: 'conj' },
      ] },
      conj: { question: 'A power equal to the conjugate: zⁿ = z̄?', answers: [
        { label: 'yes', to: 'match' },
        { label: 'no', to: 'locus' },
      ] },
      locus: { question: 'Built from z and z̄?', hint: 'z + z̄ = k, z · z̄ = k, …', answers: [
        { label: 'yes', to: 'translate' },
        { label: 'no', to: 'general' },
      ] },
    },
    outcomes: {
      formula: { title: 'Quadratic formula', action: 'z = (−b ± √Δ)/(2a); for a complex Δ, find √Δ in trigonometric or exponential form', example: '2 solutions (1 repeated if Δ = 0)', link: { label: 'Complex coefficients', href: '/complex-numbers/equations-polynomials#6' } },
      roots: { title: "De Moivre's root formula", action: 'write w in trigonometric or exponential form, then take the n roots', example: 'exactly n solutions for w ≠ 0, the corners of a regular n-gon', link: { label: 'Solving zⁿ = w', href: '/complex-numbers/equations-polynomials#7' } },
      match: { title: 'Match moduli and arguments', action: 'write z = re^(iθ) and compare the two sides part by part', example: 'n + 2 solutions for n ≥ 2: the origin and n + 1 on the unit circle', link: { label: 'Solving zⁿ = z̄', href: '/complex-numbers/equations-polynomials#8' } },
      translate: { title: 'Translate to a locus', action: 'rewrite as conditions on Re(z), Im(z) or |z|; intersect loci for systems', example: 'a line, a circle or an axis, or finitely many points when intersected', link: { label: 'Equations with conjugates', href: '/complex-numbers/equations-polynomials#9' } },
      general: { title: 'Factor over ℂ', action: 'factor the polynomial, or use numeric methods', example: 'exactly n solutions, counted with multiplicity', tone: 'done', link: { label: 'Factoring over ℂ', href: '/complex-numbers/equations-polynomials#3' } },
    },
  };

  // MistakeFix batch 12, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dropping-the-alternating-sign', name: `Dropping the alternating sign`, errorAt: 1,
        what: `Vieta's formulas are read off the coefficients without the sign $(-1)^k$. In a monic polynomial the sum of the roots is the negative of the second coefficient, and for odd degree the product of the roots is the negative of the constant term.`,
        wrong: [`For $z^3 - z^2 + z - 1$,`, `With $b = -1$, $c = 1$, $d = -1$, the sum of the roots is taken as $b = -1$ and the product as $d = -1$.`],
        right: [`For $z^3 - z^2 + z - 1$,`, `$z_1 + z_2 + z_3 = -b = 1$, $z_1z_2 + z_1z_3 + z_2z_3 = c = 1$, $z_1z_2z_3 = -d = 1$. The polynomial factors as $(z - 1)(z^2 + 1)$, with roots $1$, $i$, $-i$: their sum is $1$, their pairwise products add to $i - i + 1 = 1$, and their product is $1 \\cdot i \\cdot (-i) = 1$.`],
        why: `The signs alternate, so some of the formulas carry a minus sign and some do not, and the pattern is easy to lose.`,
        check: `Build the polynomial back from its roots. $(z - z_1)(z - z_2)(z - z_3)$ expands to $z^3 - (z_1 + z_2 + z_3)z^2 + \\cdots$, so a root sum of $1$ must appear as $-1$ in front of $z^2$.` },
      { id: 'pairing-roots-without-real-coefficients', name: `Pairing roots without real coefficients`, errorAt: 0,
        what: `The conjugate root theorem is applied to a polynomial whose coefficients are not all real. The theorem rests on $\\overline{a_k} = a_k$ for every coefficient, and that step fails as soon as one coefficient is non-real.`,
        wrong: [`$z^2 + 2iz - 1 = 0$ has the root $-i$, so its conjugate $i$ is taken as the second root.`],
        right: [`Substituting $z = i$ gives $i^2 + 2i \\cdot i - 1 = -1 - 2 - 1 = -4 \\neq 0$. The discriminant is $(2i)^2 - 4(1)(-1) = 0$, and the polynomial is $(z + i)^2$: its only root is $-i$, with multiplicity $2$.`],
        why: `Conjugate pairs are so familiar from real quadratics that they are expected everywhere.`,
        check: `Look at the coefficients before pairing. If any coefficient is non-real, substitute the conjugate and see whether it really gives $0$.` },
      { id: 'splitting-the-square-root-over-a-sum', name: `Splitting the square root over a sum`, errorAt: 0,
        what: `The square root of a complex discriminant $a + bi$ is taken term by term, as $\\sqrt{a} + \\sqrt{bi}$. Square roots do not split over sums, for real or for complex numbers.`,
        wrong: [`$\\sqrt{-3 + 4i} = \\sqrt{-3} + \\sqrt{4i} = \\sqrt{3}i + \\sqrt{2}(1 + i) = \\sqrt{2} + (\\sqrt{2} + \\sqrt{3})i$. Its square is about $-7.90 + 8.90i$, not $-3 + 4i$.`],
        right: [`Look for $x + yi$ with $(x + yi)^2 = -3 + 4i$, or use the trigonometric form with modulus $5$. Both lead to $\\pm(1 + 2i)$, since $(1 + 2i)^2 = 1 + 4i + 4i^2 = -3 + 4i$. Then $z = \\frac{-1 \\pm (1 + 2i)}{2}$ gives $z = i$ and $z = -1 - i$.`],
        why: `The same slip, $\\sqrt{x + y} = \\sqrt{x} + \\sqrt{y}$, is common with real numbers, and splitting the real and imaginary parts feels natural in algebraic form.`,
        check: `Square the result. A square root of $\\Delta$ must give $\\Delta$ back exactly. The modulus is a quick test too: the root must have modulus $\\sqrt{|\\Delta|} = \\sqrt{5}$, and $|1 + 2i| = \\sqrt{5}$.` },
      { id: 'stopping-at-one-root', name: `Stopping at one root`, errorAt: 0,
        what: `An equation $z^n = w$ is solved with $k = 0$ only, giving the principal root and nothing else, as if the equation had one solution.`,
        wrong: [`$z^4 = -16$, $-16 = 16\\text{cis}(180°)$, so $z = 2\\text{cis}(45°) = \\sqrt{2}(1 + i)$, and the work stops there.`],
        right: [`$z_k = 2\\text{cis}(45° + 90°k)$ for $k = 0, 1, 2, 3$ gives $\\sqrt{2}(1 + i)$, $\\sqrt{2}(-1 + i)$, $\\sqrt{2}(-1 - i)$ and $\\sqrt{2}(1 - i)$.`],
        why: `With real numbers a root sign such as $\\sqrt[3]{8} = 2$ names one number, and the habit of writing a single answer carries over.`,
        check: `Count the solutions. A nonzero $w$ always gives exactly $n$ solutions of $z^n = w$, spaced $360°/n$ apart on one circle; four solutions here, $90°$ apart.` },
      { id: 'dividing-out-the-modulus', name: `Dividing out the modulus`, errorAt: 1,
        what: `In $z^n = \\bar{z}$ the modulus equation $r^n = r$ is divided by $r$, which silently assumes $r \\neq 0$ and throws away the solution $z = 0$.`,
        wrong: [`For $z^2 = \\bar{z}$,`, `$r^2 = r$ becomes $r = 1$, and $3\\theta = 360°k$ gives $\\theta = 0°, 120°, 240°$. The answer is three solutions.`],
        right: [`For $z^2 = \\bar{z}$,`, `$r^2 - r = r(r - 1) = 0$, so $r = 0$ or $r = 1$. The case $r = 0$ gives $z = 0$, and $0^2 = 0 = \\bar{0}$. With the three points on the unit circle, there are $4 = n + 2$ solutions.`],
        why: `Cancelling a common factor is a reflex from solving equations, and $r$ looks like a quantity that cannot be zero.`,
        check: `Test $z = 0$ directly in the original equation whenever a factor of $r$ or $z$ is cancelled.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'factoring', name: 'Factoring', sub: 'What the fundamental theorem of algebra guarantees.', pairs: [
        [{ formula: '$p(z) = a_n(z - z_1)(z - z_2) \\cdots (z - z_n)$', text: 'Every polynomial of degree $n$ splits into $n$ linear factors over $\\mathbb{C}$, so it has exactly $n$ roots counted with multiplicity ([the fundamental theorem of algebra](!#2)).' }, ''],
      ] },
      { id: 'vieta', name: "Vieta's formulas", sub: 'Sums and products of the roots read from the coefficients.', pairs: [
        [{ formula: '$\\displaystyle z_1 + z_2 = -\\frac{b}{a}, \\qquad z_1 \\cdot z_2 = \\frac{c}{a}$', text: "The sum and the product of the two roots of $az^2 + bz + c = 0$, as [Vieta's formulas](!#4) shows." },
         { formula: '$\\displaystyle \\sum_{i} r_i = -\\frac{a_{n-1}}{a_n}, \\qquad \\prod_{i} r_i = (-1)^n \\frac{a_0}{a_n}$', text: "The same idea for any degree $n$: the sum and the product of all the roots, from [Vieta's formulas](!#4)." }],
        [{ formula: '$z_1 + z_2 + z_3 = -b$', text: "For a monic cubic $z^3 + bz^2 + cz + d = 0$, the sum of the three roots ([Vieta's formulas](!#4))." },
         { formula: '$z_1z_2 + z_1z_3 + z_2z_3 = c$', text: "The sum of the products of the roots two at a time, for the same cubic ([Vieta's formulas](!#4))." }],
        [{ formula: '$z_1z_2z_3 = -d$', text: "The product of all three roots; the signs alternate from $-b$ to $c$ to $-d$, as [Vieta's formulas](!#4) warns." }, ''],
      ] },
      { id: 'real', name: 'Real coefficients', sub: 'Non-real roots come in conjugate pairs.', pairs: [
        [{ formula: '$p(z_0) = 0 \\;\\Rightarrow\\; p(\\overline{z_0}) = 0$', text: 'When every coefficient is real, the conjugate of a root is a root too, as [polynomials with real coefficients](!#5) proves.' },
         { formula: '$(z - z_0)(z - \\bar{z_0}) = z^2 - 2\\text{Re}(z_0)z + |z_0|^2$', text: 'A conjugate pair of roots multiplies out to a real quadratic, from [polynomials with real coefficients](!#5).' }],
      ] },
      { id: 'solving', name: 'Solving', sub: 'Formulas for two common types of equation.', pairs: [
        [{ formula: '$\\displaystyle z = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', text: 'The quadratic formula works unchanged with complex coefficients, though the discriminant may itself be complex ([quadratic equations with complex coefficients](!#6)).' },
         { formula: '$\\displaystyle z_k = R^{1/n}\\text{cis}\\left(\\frac{\\phi + 360°k}{n}\\right)$', text: 'The $n$ solutions of $z^n = w$ with $w = R\\,\\text{cis}\\,\\phi$, one for each $k = 0, 1, \\ldots, n-1$, as [the root procedure](!#7) shows.' }],
      ] },
    ],
  };

  // ProofSteps 2026-11-08: "From one root to a full factorization" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Derive', text: '$p(z) = a_n(z - z_1)(z - z_2) \\cdots (z - z_n)$' },
    steps: [
      { math: '$p(z) = (z - z_1)q(z)$', tag: 'one root', why: 'A polynomial $p(z)$ of degree $n \\geq 1$ has a root $z_1$; $q(z)$ has degree $n - 1$' },
      { math: '$q(z) = (z - z_2)r(z)$', tag: 'key step', key: true, why: 'If $n - 1 \\geq 1$, the theorem applies again: $q(z)$ has a root $z_2$' },
      { math: '$p(z) = a_n(z - z_1)(z - z_2) \\cdots (z - z_n)$', tag: 'repeat', why: 'Continue until only a constant remains: the leading coefficient $a_n$' },
    ],
    conclusion: { text: '$n$ roots in $\\mathbb{C}$', say: 'A polynomial of degree $n$ has exactly $n$ roots in $\\mathbb{C}$, counted with multiplicity.' },
  };

  // ProofSteps 2026-11-08: "Proving the conjugate root theorem" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$p(z_0) = 0 \\;\\Rightarrow\\; p(\\overline{z_0}) = 0$ for real coefficients' },
    steps: [
      { math: '$\\overline{p(z)} = \\overline{a_nz^n + \\cdots + a_0}$', tag: 'write out', why: 'Let $p(z) = a_nz^n + a_{n-1}z^{n-1} + \\cdots + a_0$ with all $a_k$ real' },
      { math: '$= a_n\\overline{z^n} + \\cdots + a_0$', tag: 'key step', key: true, why: 'Uses $\\overline{a_k} = a_k$, since each coefficient is real' },
      { math: '$= a_n(\\bar{z})^n + \\cdots + a_0$', tag: 'powers', why: 'The property $\\overline{z^k} = (\\bar{z})^k$' },
      { math: '$= p(\\bar{z})$', tag: 'collect', why: 'The same polynomial, evaluated at $\\bar{z}$' },
      { math: '$\\overline{p(z_0)} = \\bar{0} = 0$', tag: 'root', why: 'Now suppose $p(z_0) = 0$' },
    ],
    conclusion: { text: '$p(\\bar{z_0}) = 0$', say: 'The conjugate is also a root.' },
  };

  // Procedure rollout 2026-11-14: Solving a root equation, step by step (obj7).
  const solveZnSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$z^4 = -16$',
      rows: [
        { step: 'Express $w$ in trigonometric form', stepSub: 'Modulus $16$, argument $180°$', example: '$-16 = 16\\,\\text{cis}(180°)$' },
        { step: 'Apply the root formula for $k = 0, 1, \\ldots, n - 1$', stepSub: '$16^{1/4} = 2$ and $\\frac{180° + 360°k}{4} = 45° + 90°k$', example: '$z_k = 2\\,\\text{cis}(45° + 90°k)$, $k = 0, 1, 2, 3$' },
        { step: 'Convert to algebraic form', example: '$\\sqrt{2}(1 + i)$, $\\sqrt{2}(-1 + i)$, $\\sqrt{2}(-1 - i)$, $\\sqrt{2}(1 - i)$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    solveZnSteps,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    complexEquationDecision,
    sectionsContent,
    introContent,
    obj4Table,
    obj5Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Polynomial Equations & Fundamental Theorem | Learn Math Class",
      description: "Learn how complex numbers solve all polynomial equations. Covers the Fundamental Theorem of Algebra, factoring over ℂ, Vieta's formulas, conjugate pairs, and solving equations like z^n = w.",
      keywords: keyWords.join(", "),
      url: "/complex-numbers/equations-polynomials",
      name: "Complex Polynomial Equations"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, PlaneVectors }

export default function EquationsPolynomialsPage({ pageTheorems, solveZnSteps, proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,complexEquationDecision, 
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj5Table,
  obj9Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures,
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `Real numbers solve plenty of polynomial equations.`,
        content: [
          `$x^2 - 4 = 0$ has the solutions $x = 2$ and $x = -2$. On the graph of $y = x^2 - 4$ they are the two places where the curve crosses the $x$-axis.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `x² + 1 = 0 has no real solution at all.`,
        content: [
          `Squaring a real number never gives a negative result, so $x^2 + 1$ is always at least $1$. Its graph sits entirely above the $x$-axis and never crosses it.`,
          `Real numbers solve many polynomial equations but fail systematically on others. The equation $x^2 - 4 = 0$ yields $x = \\pm 2$, both real. The equation $x^2 + 1 = 0$ yields nothing — no real number squared equals $-1$. This gap plagued mathematics for centuries.`,
        ],
        visual: ciSvg('wall'),
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Working in $\\mathbb{C}$, a root (or solution) of a polynomial equation $p(x) = 0$ is any complex number $z$ with $p(z) = 0$ — real or not.`,
        footer: `So $x^2 + 1 = 0$ has two roots, $i$ and $-i$, just as negative numbers were once admitted so that $x + 5 = 0$ would have one.`,
      },
      {
        id: 'kind',
        lead: `A complex root is a point of the complex plane where the polynomial is zero.`,
        content: [
          `Complex numbers close the gap entirely. The equation $x^2 + 1 = 0$ has two solutions in $\\mathbb{C}$: $x = i$ and $x = -i$. Each satisfies $i^2 = -1$ and $(-i)^2 = -1$. The [imaginary unit](!/complex-numbers/imaginary-numbers) exists precisely to solve this equation.`,
          `Higher-degree equations with no real solutions also yield to complex numbers. Consider $x^4 + 4 = 0$, equivalent to $x^4 = -4$. No real fourth power is negative, yet four complex solutions exist. Using [De Moivre's theorem](!/complex-numbers/demoivre-theorem), we write $-4 = 4\\text{cis}(180°)$ and extract fourth roots: $z_k = \\sqrt{2}\\text{cis}(45° + 90°k)$ for $k = 0, 1, 2, 3$. The solutions are $1 + i$, $-1 + i$, $-1 - i$, and $1 - i$.`,
        ],
        visual: ciSvg('pair'),
        caption: `The roots of $x^2 + 1$: $i$ and $-i$, above and below the real axis.`,
      },
      {
        id: 'survives',
        lead: `Nothing was lost: every real root is still a root.`,
        content: [
          `Real numbers are complex numbers with imaginary part $0$, so $x^2 - 4 = 0$ still has exactly the roots $2$ and $-2$. Some equations now have real and non-real roots side by side.`,
          `Even equations mixing real and complex solutions find all their roots in $\\mathbb{C}$. The equation $x^3 + x = 0$ factors as $x(x^2 + 1) = 0$, giving $x = 0$ (real) and $x = \\pm i$ (complex). Three roots total, matching the cubic degree.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is lost is the picture: complex roots do not show up on the ordinary graph.`,
        content: `The graph of $y = x^2 + 1$ is drawn over real $x$ only, so a curve that misses the $x$-axis means "no real roots", not "no roots". Non-real roots have to be found by algebra, or drawn in the complex plane instead.`,
      },
      {
        id: 'exit',
        content: [
          `The pattern holds universally: every polynomial equation of degree $n$ has exactly $n$ roots when we work in $\\mathbb{C}$ and count roots according to their multiplicity.`,
          `The next section states this as the [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials#2); the page then covers factoring over $\\mathbb{C}$, Vieta's formulas, real coefficients, and solving equations such as $z^n = w$.`,
        ],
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
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'proof-steps-fundamental-theorem-factorization-steps'}
            id="fundamental-theorem-factorization-steps"
            title="From one root to a full factorization"
            source="/complex-numbers/equations-polynomials"
            related={false}
            before={"The argument above, one root at a time: each use of the theorem splits off one linear factor."}
            after={"The theorem promises only one root, but applied again to each quotient it delivers all $n$ of them."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrameV2>,
          sectionsContent.obj2.afterProof,
          `@academic[punchline:One guaranteed root, used again and again, splits every polynomial of degree $n$ into exactly $n$ linear factors over $\\mathbb{C}$.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-linear-factorization'} id="linear-factorization" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-factorization-with-multiplicities'} id="factorization-with-multiplicities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <div key={'unit-cubeUnity'} dangerouslySetInnerHTML={{ __html: demoUnits.cubeUnity }} />,
          `Over ℂ every factor is linear; over ℝ a conjugate pair stays joined as one quadratic factor.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-vieta-formulas'} id="vieta-formulas" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'feature-matrix-equations-polynomials-vieta-s-formulas-matrix'}
            id="equations-polynomials-vieta-s-formulas-matrix"
            title="Vieta's Formulas"
            source="/complex-numbers/equations-polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-conjugate-root-theorem'} id="conjugate-root-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrameV2
            key={'proof-steps-conjugate-root-theorem-polynomials-proof'}
            id="conjugate-root-theorem-polynomials-proof"
            title="Proving the conjugate root theorem"
            source="/complex-numbers/equations-polynomials"
            related={false}
            before={"The conjugation chain above, split at each equals sign, then the step from $p(z_0) = 0$ to $p(\\bar{z_0}) = 0$."}
            after={"Real coefficients are what make it work: since $\\overline{a_k} = a_k$, conjugating the value of $p$ only conjugates its input."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrameV2>,
          sectionsContent.obj5.afterProof,
          <Theorem key={'thm-odd-degree-real-root'} id="odd-degree-real-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.afterProofAfterRule1,
          <DiagramFrameV2
            key={'feature-matrix-equations-polynomials-polynomials-real-coefficients-matrix'}
            id="equations-polynomials-polynomials-real-coefficients-matrix"
            title="Polynomials with Real Coefficients"
            source="/complex-numbers/equations-polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrameV2>,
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
          <DiagramFrame
            key={'obj7-procedure'}
            id="solve-zn-equals-w-steps"
            title="Solving a root equation, step by step"
            source="/complex-numbers/equations-polynomials"
            before={"The procedure on the example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={solveZnSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-zSquaredConj'} dangerouslySetInnerHTML={{ __html: demoUnits.zSquaredConj }} />,
          `The circle solutions are the cube roots of unity: for r = 1, z̄ = 1/z, so z² = z̄ becomes z³ = 1.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrameV2
            key={'feature-matrix-equations-polynomials-equations-involving-conjugates-matrix'}
            id="equations-polynomials-equations-involving-conjugates-matrix"
            title="Equations Involving Conjugates"
            source="/complex-numbers/equations-polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrameV2
            key={'feature-matrix-equations-polynomials-summary-equation-types-matrix'}
            id="equations-polynomials-summary-equation-types-matrix"
            title="Summary: Equation Types and Their Solution Methods"
            source="/complex-numbers/equations-polynomials"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrameV2>,
          `The table as a checklist. The special forms are checked first because each has a shortcut; a polynomial that matches none of them falls through to the general case.`,
          <DiagramFrameV2
            key={'obj11-decision'}
            id="complex-equation-decision"
            title="Which type of complex equation?"
            source="/complex-numbers/equations-polynomials"
          >
            <DecisionBox data={complexEquationDecision} />
          </DiagramFrameV2>,
          `Every route ends with a count as well as a method. For a polynomial of degree $n$ the count is fixed in advance by the [Fundamental Theorem of Algebra](!#2): exactly $n$ solutions. Among the power equations, $z^n = \\bar{z}$ is the one whose count is not the power: it has $n + 2$ solutions for $n \\geq 2$.`,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrameV2
            key={'formula-summary'}
            id="complex-polynomial-formula-summary"
            title="Polynomial equation formulas"
            source="/complex-numbers/equations-polynomials"
            related={{ href: '/complex-numbers/formulas', label: 'All complex number formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrameV2>,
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
            id="complex-equation-pitfalls"
            title="Common pitfalls with equations and polynomials"
            source="/complex-numbers/equations-polynomials"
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Equations and Polynomials </h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
   showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Complex Numbers"
   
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
   {/* <ScrollUpButton/> */}
   </>
  )
}