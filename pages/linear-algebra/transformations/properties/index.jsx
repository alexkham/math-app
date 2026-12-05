
// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj5 aggregation, obj10 summary capstone)

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){
// const keyWords = [
//   "linear transformation properties",
//   "linearity conditions",
//   "additivity homogeneity",
//   "proving linearity",
//   "disproving linearity counterexample",
//   "one-step linearity test",
//   "composition linear transformations",
//   "invertible linear transformation",
//   "isomorphism linear algebra",
//   "T(0) = 0 linear map",
//   "linear map consequences",
//   "sum scalar multiple transformations",
//   "linear transformation verification",
//   "superposition principle"
// ]

// const linkStyle = 'color: inherit; text-decoration: underline;'

// // ---------- TABLES ----------

// // obj4 — comparison/decision: disproof strategies, ordered by speed
// const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Strategy</th>
//       <th style="${tableHeaders.comparison}">When to reach for it</th>
//       <th style="${tableHeaders.comparison}">What it catches</th>
//       <th style="${tableHeaders.comparison}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Check T(0) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first, always — the fastest single test</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant terms, translations, affine offsets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x) = x + 1: T(0) = 1 ≠ 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scan components for non-linear terms</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit formula T(x₁,…,xₙ) = (f₁,…,fₘ) given</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">products, powers > 1, |·|, √, constants</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x, y) = (xy, y): product xy disqualifies</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test additivity with specific u, v</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">formula passes T(0)=0 but has a power or product</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonlinear interaction between inputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x,y) = (x², y): T(1,0)+T(1,0) = (2,0) ≠ T(2,0) = (4,0)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Test homogeneity with specific c</td>
//       <td style="padding: 12px 15px; color: #34495e;">formula involves |·| or odd-degree behavior</td>
//       <td style="padding: 12px 15px; color: #34495e;">nonlinear scaling (often via sign)</td>
//       <td style="padding: 12px 15px; color: #34495e;">T(x) = |x|: T(−1·2) = 2 ≠ −1·T(2) = −2</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj5 — aggregation: pointwise preservation identities
// const obj5Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Identity</th>
//       <th style="${tableHeaders.aggregation}">What it says</th>
//       <th style="${tableHeaders.aggregation}">Source</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(0) = 0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero vector always maps to the zero vector</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">homogeneity with c = 0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(−v) = −T(v)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negation is preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">homogeneity with c = −1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(u − v) = T(u) − T(v)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subtraction is preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity combined with negation identity</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(Σ cᵢ vᵢ) = Σ cᵢ T(vᵢ)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear combinations of any length are preserved</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iterating additivity and homogeneity</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">Linear dependence</a> is preserved</td>
//       <td style="padding: 12px 15px; color: #34495e;">if {vᵢ} is dependent, then {T(vᵢ)} is dependent (independence may be destroyed but never created)</td>
//       <td style="padding: 12px 15px; color: #34495e;">applying T to a dependence relation Σ cᵢ vᵢ = 0</td>
//     </tr>
//   </tbody>
// </table>
// `

// // obj10 — summary capstone: closure under operations on transformations
// const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation on linear maps</th>
//       <th style="${tableHeaders.summary}">Definition</th>
//       <th style="${tableHeaders.summary}">Result is linear?</th>
//       <th style="${tableHeaders.summary}">Structural payoff</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Composition S ∘ T</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(S ∘ T)(u) = S(T(u))</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — apply T's linearity inside S's</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">corresponds to <a href="/linear-algebra/matrix/operations" style="${linkStyle}">matrix multiplication</a>; associative, not commutative</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse T⁻¹</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T⁻¹ ∘ T = I, T ∘ T⁻¹ = I (when T is bijective)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — the inverse of a linear bijection is linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an invertible T between equal-dim spaces is an isomorphism</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum S + T</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(S + T)(v) = S(v) + T(v)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — pointwise sum of linear maps is linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gives 𝓛(V, W) its addition</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scalar multiple cT</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(cT)(v) = c · T(v)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — scaling a linear map keeps it linear</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gives 𝓛(V, W) its scalar multiplication</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">The whole set 𝓛(V, W)</td>
//       <td style="padding: 12px 15px; color: #34495e;">all linear maps V → W with + and scalar mult.</td>
//       <td style="padding: 12px 15px; color: #34495e;">— it is itself a vector space</td>
//       <td style="padding: 12px 15px; color: #34495e;">dim 𝓛(V, W) = dim(V) · dim(W) (finite-dimensional case)</td>
//     </tr>
//   </tbody>
// </table>
// `

// // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj1: {
// //     title: `The Two Linearity Conditions`,
// //     content: `A function $T: V \\to W$ is linear if it satisfies two conditions for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c \\in \\mathbb{R}$:

// // Additivity: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$

// // Homogeneity: $T(c\\mathbf{v}) = cT(\\mathbf{v})$

// // Both conditions must hold for every choice of vectors and scalars — not just for specific examples. Verifying linearity on a few particular vectors does not suffice. Disproving linearity requires only a single counterexample: one pair of vectors where additivity fails, or one scalar where homogeneity fails.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj2: {
// //     title: `The One-Step Test`,
// //     content: `The two conditions can be combined into a single check. $T$ is linear if and only if

// // $$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// // for all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d \\in \\mathbb{R}$. Setting $c = d = 1$ recovers additivity. Setting $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity. So the combined condition implies both individual conditions, and the converse is straightforward.

// // The one-step test extends to arbitrary linear combinations: if $T$ is linear, then

// // $$T(c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k) = c_1T(\\mathbf{v}_1) + c_2T(\\mathbf{v}_2) + \\cdots + c_kT(\\mathbf{v}_k)$$

// // Linear transformations commute with linear combinations of any length. This is the operational content of linearity — it says that $T$ can be "pulled through" any finite sum of scaled vectors.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj3: {
// //     title: `Proving Linearity`,
// //     content: `To prove a given function $T$ is linear, take arbitrary vectors $\\mathbf{u}, \\mathbf{v}$ and arbitrary scalars $c, d$. Compute $T(c\\mathbf{u} + d\\mathbf{v})$ using the formula that defines $T$, then simplify and show the result equals $cT(\\mathbf{u}) + dT(\\mathbf{v})$.

// // ## Worked Example

// // Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y, x + 3z)$. Take $\\mathbf{u} = (u_1, u_2, u_3)$ and $\\mathbf{v} = (v_1, v_2, v_3)$:

// // $$T(c\\mathbf{u} + d\\mathbf{v}) = T(cu_1 + dv_1, \\; cu_2 + dv_2, \\; cu_3 + dv_3)$$

// // $$= (2(cu_1 + dv_1) - (cu_2 + dv_2), \\; (cu_1 + dv_1) + 3(cu_3 + dv_3))$$

// // $$= (c(2u_1 - u_2) + d(2v_1 - v_2), \\; c(u_1 + 3u_3) + d(v_1 + 3v_3))$$

// // $$= c(2u_1 - u_2, \\; u_1 + 3u_3) + d(2v_1 - v_2, \\; v_1 + 3v_3) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// // Linearity holds. The key observation is that every component of $T$ is a linear expression in the input coordinates — no products, powers, or constant terms appear.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj4: {
// //     title: `Disproving Linearity`,
// //     content: `To show $T$ is not linear, find a single concrete counterexample.

// // The fastest first check is $T(\\mathbf{0}) = \\mathbf{0}$. Every linear transformation sends $\\mathbf{0}$ to $\\mathbf{0}$, so if $T(\\mathbf{0}) \\neq \\mathbf{0}$, the function is immediately disqualified. This eliminates translations ($T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$), constant functions ($T(\\mathbf{v}) = \\mathbf{c}$), and any formula with a constant term.

// // If $T(\\mathbf{0}) = \\mathbf{0}$ passes, test additivity or homogeneity with specific inputs. For $T(x, y) = (x^2, y)$: $T(1, 0) + T(1, 0) = (1, 0) + (1, 0) = (2, 0)$, but $T((1, 0) + (1, 0)) = T(2, 0) = (4, 0) \\neq (2, 0)$. One failure is enough.

// // For $T(x) = x + 1$: $T(0) = 1 \\neq 0$. Done — no need to check anything else.

// // Products of unknowns, powers higher than $1$, absolute values, square roots, and constant terms all break linearity. If the formula for $T$ involves any of these, the function is almost certainly not linear (and a counterexample is usually easy to construct).`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj5: {
// //     title: `Consequences of Linearity`,
// //     content: `Once linearity is established, several useful facts follow automatically.

// // $T(\\mathbf{0}) = \\mathbf{0}$: the zero vector always maps to the zero vector. Proof: $T(\\mathbf{0}) = T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v}) = \\mathbf{0}$.

// // $T(-\\mathbf{v}) = -T(\\mathbf{v})$: negation is preserved. Proof: $T(-\\mathbf{v}) = T((-1)\\mathbf{v}) = (-1)T(\\mathbf{v}) = -T(\\mathbf{v})$.

// // $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v})$: subtraction is preserved. Follows from combining additivity with the negation result.

// // If $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), then $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is also dependent. Linear transformations can destroy independence (by collapsing vectors to zero) but cannot create it. A nonzero dependence relation $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$ maps to $\\sum c_i T(\\mathbf{v}_i) = \\mathbf{0}$ with the same coefficients.

// // These are not additional axioms — they are free consequences of the two linearity conditions.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj6: {
// //     title: `Composition`,
// //     content: `If $T: U \\to V$ and $S: V \\to W$ are both linear, the composition $S \\circ T: U \\to W$ defined by $(S \\circ T)(\\mathbf{u}) = S(T(\\mathbf{u}))$ is also linear:

// // $$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = S(T(c\\mathbf{u} + d\\mathbf{v})) = S(cT(\\mathbf{u}) + dT(\\mathbf{v})) = cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$$

// // The first equality applies $T$'s linearity inside $S$; the second applies $S$'s linearity.

// // Composition is associative: $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. It is not commutative: $S \\circ T$ and $T \\circ S$ are generally different (and may not even have compatible domains).

// // When both transformations are represented by [matrices](!/linear-algebra/transformations/matrix-representation), composition corresponds to matrix multiplication: the matrix of $S \\circ T$ is the product of the matrix of $S$ with the matrix of $T$. This is the fundamental reason matrix multiplication is defined as it is — it encodes the composition of the maps the matrices represent.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj7: {
// //     title: `Invertibility`,
// //     content: `A linear transformation $T: V \\to W$ is invertible if there exists a linear map $T^{-1}: W \\to V$ satisfying $T^{-1} \\circ T = I_V$ and $T \\circ T^{-1} = I_W$.

// // The inverse, when it exists, is itself linear. If $T^{-1}(\\mathbf{w}_1) = \\mathbf{v}_1$ and $T^{-1}(\\mathbf{w}_2) = \\mathbf{v}_2$, then $T(c\\mathbf{v}_1 + d\\mathbf{v}_2) = cT(\\mathbf{v}_1) + dT(\\mathbf{v}_2) = c\\mathbf{w}_1 + d\\mathbf{w}_2$, so $T^{-1}(c\\mathbf{w}_1 + d\\mathbf{w}_2) = c\\mathbf{v}_1 + d\\mathbf{v}_2 = cT^{-1}(\\mathbf{w}_1) + dT^{-1}(\\mathbf{w}_2)$.

// // $T$ is invertible if and only if it is bijective: injective (trivial [kernel](!/linear-algebra/transformations/image-kernel)) and surjective (image equals $W$). When $\\dim(V) = \\dim(W)$, these two conditions are equivalent — checking either one establishes both. For [matrix](!/linear-algebra/matrix) transformations, invertibility of $T$ corresponds to [invertibility](!/linear-algebra/matrix/inverse) of the matrix $A$.

// // An invertible linear transformation between spaces of the same [dimension](!/linear-algebra/vector-spaces/dimension) is called an isomorphism. It establishes that the two spaces are structurally identical as vector spaces.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj8: {
// //     title: `Sums and Scalar Multiples of Transformations`,
// //     content: `If $S, T: V \\to W$ are both linear, new transformations can be built from them.

// // The sum $(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$ is linear: $(S + T)(c\\mathbf{u} + d\\mathbf{v}) = S(c\\mathbf{u} + d\\mathbf{v}) + T(c\\mathbf{u} + d\\mathbf{v}) = cS(\\mathbf{u}) + dS(\\mathbf{v}) + cT(\\mathbf{u}) + dT(\\mathbf{v}) = c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$.

// // The scalar multiple $(cT)(\\mathbf{v}) = cT(\\mathbf{v})$ is linear by a similar argument.

// // These operations give the set of all linear transformations from $V$ to $W$ the structure of a [vector space](!/linear-algebra/vector-spaces), denoted $\\mathcal{L}(V, W)$. The zero element is the zero transformation, and the additive inverse of $T$ is $(-1)T$. When $V$ and $W$ are finite-dimensional, this space has dimension $\\dim(V) \\cdot \\dim(W)$, matching the number of entries in the representing matrix.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj9: {
// //     title: `Common Pitfalls`,
// //     content: `Verifying linearity on a handful of specific vectors does not prove linearity. The conditions must hold for all vectors and all scalars simultaneously. A function can satisfy $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ for certain pairs while failing for others.

// // The condition $T(\\mathbf{0}) = \\mathbf{0}$ is necessary but not sufficient. Passing it eliminates many non-examples quickly, but a function with $T(\\mathbf{0}) = \\mathbf{0}$ can still fail additivity or homogeneity. The function $T(x) = x|x|$ satisfies $T(0) = 0$ but is not linear.

// // A component-by-component check works for maps defined by explicit formulas. If $T(x_1, \\dots, x_n) = (f_1(\\mathbf{x}), \\dots, f_m(\\mathbf{x}))$, then $T$ is linear if and only if each component function $f_i$ is a linear expression in $x_1, \\dots, x_n$ — meaning $f_i = a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n$ with no constant term. Any constant, product, power, or nonlinear function appearing in any component disqualifies the entire map.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// //   obj10: {
// //     title: `Summary: How Linear Maps Combine`,
// //     content: `The four consequences-cluster sections above isolate distinct ways that linearity propagates through operations on the transformations themselves. The table below collects them in one place: composition produces another linear map, inversion preserves linearity, and the pointwise sum and scalar multiple of linear maps are themselves linear — giving the full set of all linear transformations from V to W the structure of a vector space in its own right.`,
// //     before: ``,
// //     after: ``,
// //     link: ``,
// //   },
// // }


// // tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj5 aggregation, obj10 summary capstone)

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Two Linearity Conditions`,
//     content: `A function $T: V \\to W$ is linear if it satisfies two conditions for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c \\in \\mathbb{R}$:

// Additivity: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$

// Homogeneity: $T(c\\mathbf{v}) = cT(\\mathbf{v})$

// Both conditions must hold for every choice of vectors and scalars — not just for specific examples. Verifying linearity on a few particular vectors does not suffice. Disproving linearity requires only a single counterexample: one pair of vectors where additivity fails, or one scalar where homogeneity fails.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The One-Step Test`,
//     content: `The two conditions can be combined into a single check. $T$ is linear if and only if

// $$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// for all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d \\in \\mathbb{R}$. Setting $c = d = 1$ recovers additivity. Setting $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity. So the combined condition implies both individual conditions, and the converse is straightforward.

// The one-step test extends to arbitrary linear combinations: if $T$ is linear, then

// $$T(c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k) = c_1T(\\mathbf{v}_1) + c_2T(\\mathbf{v}_2) + \\cdots + c_kT(\\mathbf{v}_k)$$

// Linear transformations commute with linear combinations of any length. This is the operational content of linearity — it says that $T$ can be "pulled through" any finite sum of scaled vectors.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Proving Linearity`,
//     content: `To prove a given function $T$ is linear, take arbitrary vectors $\\mathbf{u}, \\mathbf{v}$ and arbitrary scalars $c, d$. Compute $T(c\\mathbf{u} + d\\mathbf{v})$ using the formula that defines $T$, then simplify and show the result equals $cT(\\mathbf{u}) + dT(\\mathbf{v})$.

// ## Worked Example

// Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y, x + 3z)$. Take $\\mathbf{u} = (u_1, u_2, u_3)$ and $\\mathbf{v} = (v_1, v_2, v_3)$:

// $$T(c\\mathbf{u} + d\\mathbf{v}) = T(cu_1 + dv_1, \\; cu_2 + dv_2, \\; cu_3 + dv_3)$$

// $$= (2(cu_1 + dv_1) - (cu_2 + dv_2), \\; (cu_1 + dv_1) + 3(cu_3 + dv_3))$$

// $$= (c(2u_1 - u_2) + d(2v_1 - v_2), \\; c(u_1 + 3u_3) + d(v_1 + 3v_3))$$

// $$= c(2u_1 - u_2, \\; u_1 + 3u_3) + d(2v_1 - v_2, \\; v_1 + 3v_3) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// Linearity holds. The key observation is that every component of $T$ is a linear expression in the input coordinates — no products, powers, or constant terms appear.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Disproving Linearity`,
//     content: `To show $T$ is not linear, find a single concrete counterexample.

// The fastest first check is $T(\\mathbf{0}) = \\mathbf{0}$. Every linear transformation sends $\\mathbf{0}$ to $\\mathbf{0}$, so if $T(\\mathbf{0}) \\neq \\mathbf{0}$, the function is immediately disqualified. This eliminates translations ($T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$), constant functions ($T(\\mathbf{v}) = \\mathbf{c}$), and any formula with a constant term.

// If $T(\\mathbf{0}) = \\mathbf{0}$ passes, test additivity or homogeneity with specific inputs. For $T(x, y) = (x^2, y)$: $T(1, 0) + T(1, 0) = (1, 0) + (1, 0) = (2, 0)$, but $T((1, 0) + (1, 0)) = T(2, 0) = (4, 0) \\neq (2, 0)$. One failure is enough.

// For $T(x) = x + 1$: $T(0) = 1 \\neq 0$. Done — no need to check anything else.

// Products of unknowns, powers higher than $1$, absolute values, square roots, and constant terms all break linearity. If the formula for $T$ involves any of these, the function is almost certainly not linear (and a counterexample is usually easy to construct).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Consequences of Linearity`,
//     content: `Once linearity is established, several useful facts follow automatically. The most basic is that the zero vector maps to the zero vector:

// @academic[formula_callout:Zero Vector Preservation
// $$T(\\mathbf{0}_V) = \\mathbf{0}_W$$
// /linear-algebra/formulas#zero_vector_preservation]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// Proof: $T(\\mathbf{0}) = T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v}) = \\mathbf{0}$.

// $T(-\\mathbf{v}) = -T(\\mathbf{v})$: negation is preserved. Proof: $T(-\\mathbf{v}) = T((-1)\\mathbf{v}) = (-1)T(\\mathbf{v}) = -T(\\mathbf{v})$.

// $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v})$: subtraction is preserved. Follows from combining additivity with the negation result.

// If $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), then $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is also dependent. Linear transformations can destroy independence (by collapsing vectors to zero) but cannot create it. A nonzero dependence relation $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$ maps to $\\sum c_i T(\\mathbf{v}_i) = \\mathbf{0}$ with the same coefficients.

// These are not additional axioms — they are free consequences of the two linearity conditions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Composition`,
//     content: `If $T: U \\to V$ and $S: V \\to W$ are both linear, the composition $S \\circ T: U \\to W$ is also linear:

// @academic[formula_callout:Composition Is Linear
// $$(S \\circ T)(\\mathbf{u}) = S(T(\\mathbf{u})), \\qquad [S \\circ T] = [S]\\,[T]$$
// /linear-algebra/formulas#composition_is_linear]@

// @academic[formulas_link:Browse all linear algebra formulas
// /linear-algebra/formulas]@

// The linearity check:

// $$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = S(T(c\\mathbf{u} + d\\mathbf{v})) = S(cT(\\mathbf{u}) + dT(\\mathbf{v})) = cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$$

// The first equality applies $T$'s linearity inside $S$; the second applies $S$'s linearity.

// Composition is associative: $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. It is not commutative: $S \\circ T$ and $T \\circ S$ are generally different (and may not even have compatible domains).

// When both transformations are represented by [matrices](!/linear-algebra/transformations/matrix-representation), composition corresponds to matrix multiplication: the matrix of $S \\circ T$ is the product of the matrix of $S$ with the matrix of $T$. This is the fundamental reason matrix multiplication is defined as it is — it encodes the composition of the maps the matrices represent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Invertibility`,
//     content: `A linear transformation $T: V \\to W$ is invertible if there exists a linear map $T^{-1}: W \\to V$ satisfying $T^{-1} \\circ T = I_V$ and $T \\circ T^{-1} = I_W$.

// The inverse, when it exists, is itself linear. If $T^{-1}(\\mathbf{w}_1) = \\mathbf{v}_1$ and $T^{-1}(\\mathbf{w}_2) = \\mathbf{v}_2$, then $T(c\\mathbf{v}_1 + d\\mathbf{v}_2) = cT(\\mathbf{v}_1) + dT(\\mathbf{v}_2) = c\\mathbf{w}_1 + d\\mathbf{w}_2$, so $T^{-1}(c\\mathbf{w}_1 + d\\mathbf{w}_2) = c\\mathbf{v}_1 + d\\mathbf{v}_2 = cT^{-1}(\\mathbf{w}_1) + dT^{-1}(\\mathbf{w}_2)$.

// $T$ is invertible if and only if it is bijective: injective (trivial [kernel](!/linear-algebra/transformations/image-kernel)) and surjective (image equals $W$). When $\\dim(V) = \\dim(W)$, these two conditions are equivalent — checking either one establishes both. For [matrix](!/linear-algebra/matrix) transformations, invertibility of $T$ corresponds to [invertibility](!/linear-algebra/matrix/inverse) of the matrix $A$.

// An invertible linear transformation between spaces of the same [dimension](!/linear-algebra/vector-spaces/dimension) is called an isomorphism. It establishes that the two spaces are structurally identical as vector spaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Sums and Scalar Multiples of Transformations`,
//     content: `If $S, T: V \\to W$ are both linear, new transformations can be built from them.

// The sum $(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$ is linear: $(S + T)(c\\mathbf{u} + d\\mathbf{v}) = S(c\\mathbf{u} + d\\mathbf{v}) + T(c\\mathbf{u} + d\\mathbf{v}) = cS(\\mathbf{u}) + dS(\\mathbf{v}) + cT(\\mathbf{u}) + dT(\\mathbf{v}) = c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$.

// The scalar multiple $(cT)(\\mathbf{v}) = cT(\\mathbf{v})$ is linear by a similar argument.

// These operations give the set of all linear transformations from $V$ to $W$ the structure of a [vector space](!/linear-algebra/vector-spaces), denoted $\\mathcal{L}(V, W)$. The zero element is the zero transformation, and the additive inverse of $T$ is $(-1)T$. When $V$ and $W$ are finite-dimensional, this space has dimension $\\dim(V) \\cdot \\dim(W)$, matching the number of entries in the representing matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Common Pitfalls`,
//     content: `Verifying linearity on a handful of specific vectors does not prove linearity. The conditions must hold for all vectors and all scalars simultaneously. A function can satisfy $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ for certain pairs while failing for others.

// The condition $T(\\mathbf{0}) = \\mathbf{0}$ is necessary but not sufficient. Passing it eliminates many non-examples quickly, but a function with $T(\\mathbf{0}) = \\mathbf{0}$ can still fail additivity or homogeneity. The function $T(x) = x|x|$ satisfies $T(0) = 0$ but is not linear.

// A component-by-component check works for maps defined by explicit formulas. If $T(x_1, \\dots, x_n) = (f_1(\\mathbf{x}), \\dots, f_m(\\mathbf{x}))$, then $T$ is linear if and only if each component function $f_i$ is a linear expression in $x_1, \\dots, x_n$ — meaning $f_i = a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n$ with no constant term. Any constant, product, power, or nonlinear function appearing in any component disqualifies the entire map.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: How Linear Maps Combine`,
//     content: `The four consequences-cluster sections above isolate distinct ways that linearity propagates through operations on the transformations themselves. The table below collects them in one place: composition produces another linear map, inversion preserves linearity, and the pointwise sum and scalar multiple of linear maps are themselves linear — giving the full set of all linear transformations from V to W the structure of a vector space in its own right.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }

// const introContent = {
//   title: `What Linearity Gives You and How to Verify It`,
//   content: `The two linearity conditions — preservation of addition and scalar multiplication — are the gateway to the entire theory. Proving them unlocks every tool of linear algebra; failing them shuts the door. This page covers how to verify linearity, what consequences follow from it, and how linear transformations interact through composition and inversion.`,
// }


// const faqQuestions = {
//   obj1: {
//     question: "What are the two conditions for a linear transformation?",
//     answer: "A function T is linear if it satisfies additivity (T(u + v) = T(u) + T(v)) and homogeneity (T(cv) = cT(v)) for all vectors u, v and all scalars c. Equivalently, T(cu + dv) = cT(u) + dT(v) for all vectors and scalars — the one-step test.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "How do you prove a transformation is linear?",
//     answer: "Take arbitrary vectors u, v and scalars c, d. Compute T(cu + dv) using T's formula, then simplify and show the result equals cT(u) + dT(v). The key is that every component must be a linear expression in the input coordinates — no constants, products, powers, or nonlinear functions.",
//     sectionId: "3"
//   },
//   obj3: {
//     question: "How do you disprove linearity?",
//     answer: "Find a single counterexample. The fastest first check is T(0) = 0 — every linear map sends zero to zero, so T(0) ≠ 0 immediately disqualifies. If that passes, test additivity or homogeneity with specific inputs. One failure is enough.",
//     sectionId: "4"
//   },
//   obj4: {
//     question: "Is the composition of two linear transformations linear?",
//     answer: "Yes. If T and S are both linear, the composition S ∘ T is linear: (S ∘ T)(cu + dv) = S(cT(u) + dT(v)) = cS(T(u)) + dS(T(v)). When represented by matrices, composition corresponds to matrix multiplication.",
//     sectionId: "6"
//   },
//   obj5: {
//     question: "When is a linear transformation invertible?",
//     answer: "A linear transformation is invertible if and only if it is bijective — injective (trivial kernel) and surjective (image equals the codomain). When domain and codomain have equal dimension, checking either condition establishes both. The inverse is itself linear.",
//     sectionId: "7"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Properties of Linear Transformations",
//     "description": "Properties of linear transformations: linearity conditions, proving and disproving linearity, consequences, composition, invertibility, isomorphisms, and the space of linear maps.",
//     "url": "https://www.learnmathclass.com/linear-algebra/transformations/properties",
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
//       "name": "Properties of Linear Transformations"
//     },
//     "teaches": [
//       "Additivity and homogeneity conditions",
//       "The one-step linearity test",
//       "Proving linearity with arbitrary vectors",
//       "Disproving linearity with counterexamples",
//       "Consequences: T(0) = 0, preservation of dependence",
//       "Composition of linear transformations",
//       "Invertibility, bijectivity, and isomorphisms",
//       "Sums and scalar multiples of transformations"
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
//         "name": "Transformations",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Properties",
//         "item": "https://www.learnmathclass.com/linear-algebra/transformations/properties"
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


// return {
//   props:{
//     sectionsContent,
//     introContent,
//     obj4Table,
//     obj5Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Linear Transformation Properties | Learn Math Class",
//       description: "Properties of linear transformations: linearity conditions, proving and disproving linearity, consequences, composition, invertibility, isomorphisms, and the space of linear maps.",
//       keywords: keyWords.join(", "),
//       url: "/linear-algebra/transformations/properties",
//       name: "Properties of Linear Transformations"
//     },
//   }
// }
//    }

// export default function TransformationPropertiesPage({seoData, sectionsContent, introContent, obj4Table, obj5Table, summaryTable, faqQuestions, schemas}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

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
//           <div key={'obj4-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj4Table }} />,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div key={'obj5-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: obj5Table }} />,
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
//           <div key={'summary-table'} style={tableWrapStyle}
//                dangerouslySetInnerHTML={{ __html: summaryTable }} />,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Linear Transformation</h1>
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


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj5 aggregation, obj10 summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages.css'
import Head from 'next/head'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import PropertyLawCard from '@/app/components/infographics/linear-algebra/PropertyLawCard'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import matrixCompositionDiagrams from '@/app/components/linear-algebra copy/r2-visualizers/matrix-composition/matrixCompositionDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import laTransformNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/linear-algebra-transformations'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Disproving Linearity"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Strategy","features":[{"id":"c1","name":"When to reach for it","type":"text"},{"id":"c2","name":"What it catches","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Check T(0) = 0","values":{"c1":"first, always — the fastest single test","c2":"constant terms, translations, affine offsets","c3":"T(x) = x + 1: T(0) = 1 ≠ 0"}},{"id":"r2","name":"Scan components for non-linear terms","values":{"c1":"explicit formula T(x₁,…,xₙ) = (f₁,…,fₘ) given","c2":"products, powers > 1, |·|, √, constants","c3":"T(x, y) = (xy, y): product xy disqualifies"}},{"id":"r3","name":"Test additivity with specific u, v","values":{"c1":"formula passes T(0)=0 but has a power or product","c2":"nonlinear interaction between inputs","c3":"T(x,y) = (x², y): T(1,0)+T(1,0) = (2,0) ≠ T(2,0) = (4,0)"}},{"id":"r4","name":"Test homogeneity with specific c","values":{"c1":"formula involves |·| or odd-degree behavior","c2":"nonlinear scaling (often via sign)","c3":"T(x) = |x|: T(−1·2) = 2 ≠ −1·T(2) = −2"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Consequences of Linearity"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Identity","features":[{"id":"c1","name":"What it says","type":"text"},{"id":"c2","name":"Source","type":"text"}],"items":[{"id":"r1","name":"T(0) = 0","values":{"c1":"the zero vector always maps to the zero vector","c2":"homogeneity with c = 0"}},{"id":"r2","name":"T(−v) = −T(v)","values":{"c1":"negation is preserved","c2":"homogeneity with c = −1"}},{"id":"r3","name":"T(u − v) = T(u) − T(v)","values":{"c1":"subtraction is preserved","c2":"additivity combined with negation identity"}},{"id":"r4","name":"T(Σ cᵢ vᵢ) = Σ cᵢ T(vᵢ)","values":{"c1":"linear combinations of any length are preserved","c2":"iterating additivity and homogeneity"}},{"id":"r5","name":"[Linear dependence](!/linear-algebra/vector-spaces/linear-independence) is preserved","values":{"c1":"if {vᵢ} is dependent, then {T(vᵢ)} is dependent (independence may be destroyed but never created)","c2":"applying T to a dependence relation Σ cᵢ vᵢ = 0"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Check if a transformation is linear", href: "/linear-algebra/transformations/methods/linearity-check", desc: "Test $T(c\\mathbf{u} + \\mathbf{v}) = cT(\\mathbf{u}) + T(\\mathbf{v})$ with general vectors; one failing example disproves it.", level: "composite", here: "#2" },
    ] },
    { title: "More linear transformation methods", items: [
      { skill: "Find the matrix of a linear transformation", href: "/linear-algebra/transformations/methods/transformation-matrix", desc: "Apply $T$ to each standard basis vector and use the results as the columns of $A$.", level: "composite" },
      { skill: "Find the kernel and image of a linear transformation", href: "/linear-algebra/transformations/methods/kernel-and-image", desc: "Row reduce the matrix once: the kernel comes from the free variables, the image from the pivot columns of $A$.", level: "composite" },
    ] },
  ],
  hub: { href: "/linear-algebra/transformations/methods", label: "All linear transformation methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/linear-algebra/transformations/properties')
const keyWords = [
  "linear transformation properties",
  "linearity conditions",
  "additivity homogeneity",
  "proving linearity",
  "disproving linearity counterexample",
  "one-step linearity test",
  "composition linear transformations",
  "invertible linear transformation",
  "isomorphism linear algebra",
  "T(0) = 0 linear map",
  "linear map consequences",
  "sum scalar multiple transformations",
  "linear transformation verification",
  "superposition principle"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ---------- TABLES ----------

// obj4 — comparison/decision: disproof strategies, ordered by speed
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Strategy</th>
      <th style="${tableHeaders.comparison}">When to reach for it</th>
      <th style="${tableHeaders.comparison}">What it catches</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Check T(0) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first, always — the fastest single test</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant terms, translations, affine offsets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x) = x + 1: T(0) = 1 ≠ 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Scan components for non-linear terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit formula T(x₁,…,xₙ) = (f₁,…,fₘ) given</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">products, powers > 1, |·|, √, constants</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x, y) = (xy, y): product xy disqualifies</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Test additivity with specific u, v</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">formula passes T(0)=0 but has a power or product</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">nonlinear interaction between inputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">T(x,y) = (x², y): T(1,0)+T(1,0) = (2,0) ≠ T(2,0) = (4,0)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Test homogeneity with specific c</td>
      <td style="padding: 12px 15px; color: #34495e;">formula involves |·| or odd-degree behavior</td>
      <td style="padding: 12px 15px; color: #34495e;">nonlinear scaling (often via sign)</td>
      <td style="padding: 12px 15px; color: #34495e;">T(x) = |x|: T(−1·2) = 2 ≠ −1·T(2) = −2</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation: pointwise preservation identities
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Identity</th>
      <th style="${tableHeaders.aggregation}">What it says</th>
      <th style="${tableHeaders.aggregation}">Source</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(0) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the zero vector always maps to the zero vector</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">homogeneity with c = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(−v) = −T(v)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">negation is preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">homogeneity with c = −1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(u − v) = T(u) − T(v)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subtraction is preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">additivity combined with negation identity</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">T(Σ cᵢ vᵢ) = Σ cᵢ T(vᵢ)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear combinations of any length are preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">iterating additivity and homogeneity</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/linear-algebra/vector-spaces/linear-independence" style="${linkStyle}">Linear dependence</a> is preserved</td>
      <td style="padding: 12px 15px; color: #34495e;">if {vᵢ} is dependent, then {T(vᵢ)} is dependent (independence may be destroyed but never created)</td>
      <td style="padding: 12px 15px; color: #34495e;">applying T to a dependence relation Σ cᵢ vᵢ = 0</td>
    </tr>
  </tbody>
</table>
`

// obj10 — summary capstone: closure under operations on transformations
// obj10 — every way of combining linear maps, and what each one preserves
const combinationProperties = {
  kicker: 'Transformations · summary',
  title: 'How linear maps combine',
  tallyLabel: 'operations',
  intro: 'Every operation here produces another linear map \u2014 that closure is what lets the set of all linear maps be a vector space in its own right, rather than merely a collection.',
  footnote: 'Read downward and the entries build on each other: composition and inversion give $\\mathcal{L}(V,V)$ the structure of an algebra, while sum and scalar multiple give $\\mathcal{L}(V,W)$ the structure of a vector space. The last entry is the two facts combined.',
  laws: [
    {
      name: 'Composition',
      anchor: '#6',
      statement: '$(S \\circ T)(\\mathbf{u}) = S\\bigl(T(\\mathbf{u})\\bigr)$',
      verdict: 'conditional',
      verdictLabel: 'Stays linear',
      holdsWhen: 'the codomain of $T$ matches the domain of $S$',
      note: 'Apply $T$\u2019s linearity inside $S$\u2019s and the result falls out. In matrix terms this is exactly [matrix multiplication](!/linear-algebra/matrix/operations) \u2014 which is why that product is defined the way it is, and why it fails to commute: $S \\circ T$ and $T \\circ S$ are different maps.',
    },
    {
      name: 'Inverse',
      anchor: '#7',
      statement: '$T^{-1} \\circ T = I, \\quad T \\circ T^{-1} = I$',
      verdict: 'conditional',
      verdictLabel: 'Stays linear',
      holdsWhen: '$T$ is a bijection',
      failsWhen: '$T$ has nontrivial kernel or misses part of the codomain',
      note: 'The inverse of a linear bijection is itself linear \u2014 not obvious, but true. An invertible map between spaces of equal dimension is an isomorphism, meaning the two spaces are structurally the same object written twice. See the [invertibility equivalence](!/linear-algebra/matrix/inverse) for the matrix form of the condition.',
    },
    {
      name: 'Sum',
      anchor: '#8',
      statement: '$(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$',
      verdict: 'conditional',
      verdictLabel: 'Stays linear',
      holdsWhen: '$S$ and $T$ share domain and codomain',
      note: 'Defined pointwise, and linear because both summands are. This is what supplies the addition on $\\mathcal{L}(V, W)$ \u2014 the operation exists because linear maps are closed under it, not by stipulation.',
    },
    {
      name: 'Scalar multiple',
      anchor: '#8',
      statement: '$(cT)(\\mathbf{v}) = c \\cdot T(\\mathbf{v})$',
      verdict: 'holds',
      requires: 'any scalar $c$',
      note: 'Scaling a linear map keeps it linear, including at $c = 0$, which gives the zero map \u2014 the additive identity of $\\mathcal{L}(V, W)$. Together with the sum above, this is the second of the two operations a vector space needs.',
    },
    {
      name: 'The space of linear maps',
      anchor: '#8',
      statement: '$\\dim \\mathcal{L}(V, W) = \\dim(V) \\cdot \\dim(W)$',
      verdict: 'conditional',
      holdsWhen: 'both $V$ and $W$ finite-dimensional',
      note: 'Closure under sum and scalar multiple makes $\\mathcal{L}(V, W)$ a [vector space](!/linear-algebra/vector-spaces/axioms) whose elements happen to be functions. Its dimension is the product of the two, which is the same count as the entries of an $m \\times n$ matrix \u2014 the [matrix representation](!/linear-algebra/transformations/matrix-representation) identifies it with the space of $m \\times n$ matrices.',
    },
    {
      name: 'The zero vector is fixed',
      anchor: '#5',
      statement: '$T(\\mathbf{0}) = \\mathbf{0}$',
      verdict: 'holds',
      requires: '$T$ linear',
      commonError: 'treating this as a definition \u2014 it is a consequence, and its failure is a fast disproof',
      note: 'Follows from $T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v})$. Useful in the contrapositive: any map sending $\\mathbf{0}$ somewhere else is not linear, no further work needed. This is why an affine map $\\mathbf{x} \\mapsto A\\mathbf{x} + \\mathbf{b}$ with $\\mathbf{b} \\neq \\mathbf{0}$ fails immediately.',
      witness: {
        label: 'Fast disproof',
        lines: [
          'T(x, y) = (x + 1, y)',
          'T(0, 0) = (1, 0) \u2260 (0, 0)   \u2192   not linear',
        ],
      },
    },
  ],
}

// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj1: {
//     title: `The Two Linearity Conditions`,
//     content: `A function $T: V \\to W$ is linear if it satisfies two conditions for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c \\in \\mathbb{R}$:

// Additivity: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$

// Homogeneity: $T(c\\mathbf{v}) = cT(\\mathbf{v})$

// Both conditions must hold for every choice of vectors and scalars — not just for specific examples. Verifying linearity on a few particular vectors does not suffice. Disproving linearity requires only a single counterexample: one pair of vectors where additivity fails, or one scalar where homogeneity fails.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj2: {
//     title: `The One-Step Test`,
//     content: `The two conditions can be combined into a single check. $T$ is linear if and only if

// $$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// for all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d \\in \\mathbb{R}$. Setting $c = d = 1$ recovers additivity. Setting $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity. So the combined condition implies both individual conditions, and the converse is straightforward.

// The one-step test extends to arbitrary linear combinations: if $T$ is linear, then

// $$T(c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k) = c_1T(\\mathbf{v}_1) + c_2T(\\mathbf{v}_2) + \\cdots + c_kT(\\mathbf{v}_k)$$

// Linear transformations commute with linear combinations of any length. This is the operational content of linearity — it says that $T$ can be "pulled through" any finite sum of scaled vectors.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj3: {
//     title: `Proving Linearity`,
//     content: `To prove a given function $T$ is linear, take arbitrary vectors $\\mathbf{u}, \\mathbf{v}$ and arbitrary scalars $c, d$. Compute $T(c\\mathbf{u} + d\\mathbf{v})$ using the formula that defines $T$, then simplify and show the result equals $cT(\\mathbf{u}) + dT(\\mathbf{v})$.

// ## Worked Example

// Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y, x + 3z)$. Take $\\mathbf{u} = (u_1, u_2, u_3)$ and $\\mathbf{v} = (v_1, v_2, v_3)$:

// $$T(c\\mathbf{u} + d\\mathbf{v}) = T(cu_1 + dv_1, \\; cu_2 + dv_2, \\; cu_3 + dv_3)$$

// $$= (2(cu_1 + dv_1) - (cu_2 + dv_2), \\; (cu_1 + dv_1) + 3(cu_3 + dv_3))$$

// $$= (c(2u_1 - u_2) + d(2v_1 - v_2), \\; c(u_1 + 3u_3) + d(v_1 + 3v_3))$$

// $$= c(2u_1 - u_2, \\; u_1 + 3u_3) + d(2v_1 - v_2, \\; v_1 + 3v_3) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$

// Linearity holds. The key observation is that every component of $T$ is a linear expression in the input coordinates — no products, powers, or constant terms appear.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj4: {
//     title: `Disproving Linearity`,
//     content: `To show $T$ is not linear, find a single concrete counterexample.

// The fastest first check is $T(\\mathbf{0}) = \\mathbf{0}$. Every linear transformation sends $\\mathbf{0}$ to $\\mathbf{0}$, so if $T(\\mathbf{0}) \\neq \\mathbf{0}$, the function is immediately disqualified. This eliminates translations ($T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$), constant functions ($T(\\mathbf{v}) = \\mathbf{c}$), and any formula with a constant term.

// If $T(\\mathbf{0}) = \\mathbf{0}$ passes, test additivity or homogeneity with specific inputs. For $T(x, y) = (x^2, y)$: $T(1, 0) + T(1, 0) = (1, 0) + (1, 0) = (2, 0)$, but $T((1, 0) + (1, 0)) = T(2, 0) = (4, 0) \\neq (2, 0)$. One failure is enough.

// For $T(x) = x + 1$: $T(0) = 1 \\neq 0$. Done — no need to check anything else.

// Products of unknowns, powers higher than $1$, absolute values, square roots, and constant terms all break linearity. If the formula for $T$ involves any of these, the function is almost certainly not linear (and a counterexample is usually easy to construct).`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj5: {
//     title: `Consequences of Linearity`,
//     content: `Once linearity is established, several useful facts follow automatically.

// $T(\\mathbf{0}) = \\mathbf{0}$: the zero vector always maps to the zero vector. Proof: $T(\\mathbf{0}) = T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v}) = \\mathbf{0}$.

// $T(-\\mathbf{v}) = -T(\\mathbf{v})$: negation is preserved. Proof: $T(-\\mathbf{v}) = T((-1)\\mathbf{v}) = (-1)T(\\mathbf{v}) = -T(\\mathbf{v})$.

// $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v})$: subtraction is preserved. Follows from combining additivity with the negation result.

// If $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), then $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is also dependent. Linear transformations can destroy independence (by collapsing vectors to zero) but cannot create it. A nonzero dependence relation $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$ maps to $\\sum c_i T(\\mathbf{v}_i) = \\mathbf{0}$ with the same coefficients.

// These are not additional axioms — they are free consequences of the two linearity conditions.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj6: {
//     title: `Composition`,
//     content: `If $T: U \\to V$ and $S: V \\to W$ are both linear, the composition $S \\circ T: U \\to W$ defined by $(S \\circ T)(\\mathbf{u}) = S(T(\\mathbf{u}))$ is also linear:

// $$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = S(T(c\\mathbf{u} + d\\mathbf{v})) = S(cT(\\mathbf{u}) + dT(\\mathbf{v})) = cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$$

// The first equality applies $T$'s linearity inside $S$; the second applies $S$'s linearity.

// Composition is associative: $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. It is not commutative: $S \\circ T$ and $T \\circ S$ are generally different (and may not even have compatible domains).

// When both transformations are represented by [matrices](!/linear-algebra/transformations/matrix-representation), composition corresponds to matrix multiplication: the matrix of $S \\circ T$ is the product of the matrix of $S$ with the matrix of $T$. This is the fundamental reason matrix multiplication is defined as it is — it encodes the composition of the maps the matrices represent.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj7: {
//     title: `Invertibility`,
//     content: `A linear transformation $T: V \\to W$ is invertible if there exists a linear map $T^{-1}: W \\to V$ satisfying $T^{-1} \\circ T = I_V$ and $T \\circ T^{-1} = I_W$.

// The inverse, when it exists, is itself linear. If $T^{-1}(\\mathbf{w}_1) = \\mathbf{v}_1$ and $T^{-1}(\\mathbf{w}_2) = \\mathbf{v}_2$, then $T(c\\mathbf{v}_1 + d\\mathbf{v}_2) = cT(\\mathbf{v}_1) + dT(\\mathbf{v}_2) = c\\mathbf{w}_1 + d\\mathbf{w}_2$, so $T^{-1}(c\\mathbf{w}_1 + d\\mathbf{w}_2) = c\\mathbf{v}_1 + d\\mathbf{v}_2 = cT^{-1}(\\mathbf{w}_1) + dT^{-1}(\\mathbf{w}_2)$.

// $T$ is invertible if and only if it is bijective: injective (trivial [kernel](!/linear-algebra/transformations/image-kernel)) and surjective (image equals $W$). When $\\dim(V) = \\dim(W)$, these two conditions are equivalent — checking either one establishes both. For [matrix](!/linear-algebra/matrix) transformations, invertibility of $T$ corresponds to [invertibility](!/linear-algebra/matrix/inverse) of the matrix $A$.

// An invertible linear transformation between spaces of the same [dimension](!/linear-algebra/vector-spaces/dimension) is called an isomorphism. It establishes that the two spaces are structurally identical as vector spaces.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj8: {
//     title: `Sums and Scalar Multiples of Transformations`,
//     content: `If $S, T: V \\to W$ are both linear, new transformations can be built from them.

// The sum $(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$ is linear: $(S + T)(c\\mathbf{u} + d\\mathbf{v}) = S(c\\mathbf{u} + d\\mathbf{v}) + T(c\\mathbf{u} + d\\mathbf{v}) = cS(\\mathbf{u}) + dS(\\mathbf{v}) + cT(\\mathbf{u}) + dT(\\mathbf{v}) = c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$.

// The scalar multiple $(cT)(\\mathbf{v}) = cT(\\mathbf{v})$ is linear by a similar argument.

// These operations give the set of all linear transformations from $V$ to $W$ the structure of a [vector space](!/linear-algebra/vector-spaces), denoted $\\mathcal{L}(V, W)$. The zero element is the zero transformation, and the additive inverse of $T$ is $(-1)T$. When $V$ and $W$ are finite-dimensional, this space has dimension $\\dim(V) \\cdot \\dim(W)$, matching the number of entries in the representing matrix.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj9: {
//     title: `Common Pitfalls`,
//     content: `Verifying linearity on a handful of specific vectors does not prove linearity. The conditions must hold for all vectors and all scalars simultaneously. A function can satisfy $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ for certain pairs while failing for others.

// The condition $T(\\mathbf{0}) = \\mathbf{0}$ is necessary but not sufficient. Passing it eliminates many non-examples quickly, but a function with $T(\\mathbf{0}) = \\mathbf{0}$ can still fail additivity or homogeneity. The function $T(x) = x|x|$ satisfies $T(0) = 0$ but is not linear.

// A component-by-component check works for maps defined by explicit formulas. If $T(x_1, \\dots, x_n) = (f_1(\\mathbf{x}), \\dots, f_m(\\mathbf{x}))$, then $T$ is linear if and only if each component function $f_i$ is a linear expression in $x_1, \\dots, x_n$ — meaning $f_i = a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n$ with no constant term. Any constant, product, power, or nonlinear function appearing in any component disqualifies the entire map.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
//   obj10: {
//     title: `Summary: How Linear Maps Combine`,
//     content: `The four consequences-cluster sections above isolate distinct ways that linearity propagates through operations on the transformations themselves. The table below collects them in one place: composition produces another linear map, inversion preserves linearity, and the pointwise sum and scalar multiple of linear maps are themselves linear — giving the full set of all linear transformations from V to W the structure of a vector space in its own right.`,
//     before: ``,
//     after: ``,
//     link: ``,
//   },
// }


// tables-optimized: v4 | 2026-05-22 | 3 tables (obj4 comparison, obj5 aggregation, obj10 summary capstone)

// ---------- SECTIONS ----------

// Concept introduction (section 1, "The Two Linearity Conditions") —
// template G, exclusion. Running instance: four maps of the plane tested on
// doubling; two pass, two fail. Old obj1 text is kept in sectionsContent.obj1,
// unused; its five passages and the fact aside are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciMapsTable = ciTableOpen(['map', 'T(2v) for v = (1, 1)', '2 · T(v)', 'equal?']) +
  ciRow(['T₁(x, y) = (2x, x + y)', '(4, 4)', '(4, 4)', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['T₂(x, y) = (y, x)', '(2, 2)', '(2, 2)', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['T₃(x, y) = (x + 1, y)', '(3, 2)', '(4, 2)', 'no'], { color: '#a4243b', cols: [3] }) +
  ciRow(['T₄(x, y) = (x², y)', '(4, 2)', '(2, 2)', 'no'], { shade: true, last: true, color: '#a4243b', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `The Two Linearity Conditions`,
    content: `A function $T: V \\to W$ is linear if it satisfies two conditions for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c \\in \\mathbb{R}$:

Additivity: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$

Homogeneity: $T(c\\mathbf{v}) = cT(\\mathbf{v})$



Both conditions must hold for every choice of vectors and scalars — not just for specific examples. Verifying linearity on a few particular vectors does not suffice. Disproving linearity requires only a single counterexample: one pair of vectors where additivity fails, or one scalar where homogeneity fails.

Which numbers count as scalars is part of the definition. On this page the scalars are real numbers, but vector spaces with complex scalars are just as common, and there the $c$ in the homogeneity condition can be $i$ or any other complex number. Additivity does not mention scalars at all, so it reads the same in both settings; homogeneity has to be checked for the larger set of scalars.`,
    before: ``,
    after: ``,
    link: ``,
  },
  notation: {
    title: `Linearity Notation`,
    lead: `The definition of a linear map is written with one set of symbols standing for two sets of operations. Four marks decide what the equation is actually claiming.`,
    inherited: `The bracket $[T]$ that turns a map into an array, the chaining rule for compositions and the reason the rightmost factor acts first are set out at [matrix representation](!/linear-algebra/transformations/matrix-representation). Coordinate brackets and the script letters used for bases belong to [basis](!/linear-algebra/vector-spaces/basis), and $\\dim$ with its field subscript to [dimension](!/linear-algebra/vector-spaces/dimension).`,
    entries: [
      {
        id: `two-spaces-one-notation`,
        tex: `$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$`,
        read: `T of c u plus d v equals c times T of u plus d times T of v`,
        means: `Four operations appear here and they are not the same four. The addition and the scaling on the left are performed in $V$, before $T$ is applied; the ones on the right are performed in $W$, after. One glyph is reused for both, and the equation is precisely the claim that the two structures agree.`,
        cases: `Setting $c = d = 1$ leaves additivity; setting $\\mathbf{v} = \\mathbf{0}$ leaves homogeneity. The single line is not a shorthand for the pair — it implies both, and both together imply it.`,
        alsoWritten: `Split into two displayed conditions when each is being checked separately, which is the usual form in a proof and hides that one equation carries both.`,
        confusedWith: `Reading the line as an identity to be simplified. It is a condition to be tested: a hypothesis about a particular $T$, true for some functions and false for most, and nothing about the symbols guarantees it.`,
        sameGlyphElsewhere: `The plus sign inside $T(\\cdot)$ and the plus sign outside it denote different operations in different spaces throughout this page. Nothing marks the difference except position.`,
      },
      {
        id: `space-subscripts`,
        tex: `$T(\\mathbf{0}_V) = \\mathbf{0}_W, \\qquad T^{-1} \\circ T = I_V$`,
        read: `T of the zero of V is the zero of W; T inverse after T is the identity on V`,
        means: `The subscripts name which space the object belongs to. There are two zero vectors here and two identity maps, and without the labels the first equation reads as though nothing happened and the second as though one identity were being used twice.`,
        cases: `When $V$ and $W$ are the same space the subscripts are dropped and nothing is lost. They earn their place exactly when a map crosses between spaces, which is also when the statement stops being obvious.`,
        alsoWritten: `Written $\\mathbf{0}$ and $I$ unadorned in most sources, leaving the reader to supply the space from the surrounding line.`,
        confusedWith: `Taking $T(\\mathbf{0}) = \\mathbf{0}$ for part of the definition. It is a consequence, and it works in one direction only: failing it disproves linearity outright, while passing it proves nothing — $T(x) = x|x|$ sends $0$ to $0$ and is not linear.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `parentheses-double-duty`,
        tex: `$T(x, y, z) = (2x - y, \\; x + 3z)$`,
        read: `T of the triple x, y, z is the pair two x minus y, x plus three z`,
        means: `The parentheses after $T$ are doing two jobs at once. Written strictly the line would begin $T\\big((x, y, z)\\big)$, with the inner pair building a vector and the outer pair applying the function; one pair is dropped by convention. $T$ takes a single argument, not three.`,
        cases: `On the right the parentheses have only the tuple job — there is no function being applied there. The same glyph carries two meanings on the left and one on the right, in a single line.`,
        alsoWritten: `The argument is written $T(\\mathbf{v})$ with a bold letter elsewhere on this page. The bold form and the coordinate form name the same thing, and the switch happens whenever a concrete formula is needed.`,
        confusedWith: `Treating $T$ as a function of three separate variables. It suggests holding one fixed or reordering them, neither of which is defined; the input is one vector and the coordinates are its description, not its arguments.`,
        sameGlyphElsewhere: ``,
      },
      {
        id: `space-of-maps`,
        tex: `$\\mathcal{L}(V, W)$`,
        read: `the space of linear maps from V to W`,
        means: `This notation turns functions into elements. Once sums and scalar multiples of transformations are defined pointwise, the collection of all linear maps from $V$ to $W$ satisfies the vector space conditions itself, and the script letter marks that change of level — its members are maps, and they are being treated as vectors.`,
        cases: `Its dimension is $\\dim(V) \\cdot \\dim(W)$, which is the number of entries in a representing matrix. The zero element is the map sending everything to $\\mathbf{0}_W$, and the additive inverse of $T$ is $(-1)T$.`,
        alsoWritten: `Written $\\operatorname{Hom}(V, W)$ in more algebraic treatments, and $\\mathcal{L}(V)$ with one argument when the two spaces coincide.`,
        confusedWith: `Reading it as a set of matrices. Its elements are maps, and a matrix appears only after a basis has been chosen at each end — see [matrix representation](!/linear-algebra/transformations/matrix-representation).`,
        sameGlyphElsewhere: `A script letter marks a basis at [basis](!/linear-algebra/vector-spaces/basis), where $\\mathcal{B}$ is a finite collection of vectors. Here the script letter names a whole space, and the two conventions share only their typeface.`,
      },
    ],
    symbolsHref: `/math-symbols/linear-algebra`,
    symbolsLabel: `All linear algebra symbols`,
    parentHref: `/linear-algebra/transformations`,
    parentLabel: `Linear transformations`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj2: {
    title: `The One-Step Test`,
    content: `The two conditions can be combined into a single check. $T$ is linear if and only if

@academic[formula_callout:Linear Transformation Definition
$$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$
/linear-algebra/formulas#linear_transformation_definition]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

for all vectors $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c, d \\in \\mathbb{R}$. Setting $c = d = 1$ recovers additivity. Setting $c = d = 0$ gives $T(\\mathbf{0}) = \\mathbf{0}$, and then setting $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity. So the combined condition implies both individual conditions, and the converse is straightforward.`,
    afterCases: `The one-step test extends to arbitrary linear combinations: if $T$ is linear, then

@academic[formula_callout:The One-Step Test
$$T(c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\cdots + c_k\\mathbf{v}_k) = c_1T(\\mathbf{v}_1) + c_2T(\\mathbf{v}_2) + \\cdots + c_kT(\\mathbf{v}_k)$$]@

Linear transformations commute with linear combinations of any length. This is the operational content of linearity — it says that $T$ can be "pulled through" any finite sum of scaled vectors.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj3: {
    title: `Proving Linearity`,
    content: `To prove a given function $T$ is linear, take arbitrary vectors $\\mathbf{u}, \\mathbf{v}$ and arbitrary scalars $c, d$. Compute $T(c\\mathbf{u} + d\\mathbf{v})$ using the formula that defines $T$, then simplify and show the result equals $cT(\\mathbf{u}) + dT(\\mathbf{v})$.

## Worked Example

Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be defined by $T(x, y, z) = (2x - y, x + 3z)$. Take $\\mathbf{u} = (u_1, u_2, u_3)$ and $\\mathbf{v} = (v_1, v_2, v_3)$:

@academic[formula_callout:Proving Linearity
$$T(c\\mathbf{u} + d\\mathbf{v}) = T(cu_1 + dv_1, \\; cu_2 + dv_2, \\; cu_3 + dv_3)$$]@

@academic[formula_callout:Proving Linearity
$$= (2(cu_1 + dv_1) - (cu_2 + dv_2), \\; (cu_1 + dv_1) + 3(cu_3 + dv_3))$$]@

@academic[formula_callout:Proving Linearity
$$= (c(2u_1 - u_2) + d(2v_1 - v_2), \\; c(u_1 + 3u_3) + d(v_1 + 3v_3))$$]@

@academic[formula_callout:Proving Linearity
$$= c(2u_1 - u_2, \\; u_1 + 3u_3) + d(2v_1 - v_2, \\; v_1 + 3v_3) = cT(\\mathbf{u}) + dT(\\mathbf{v})$$]@

@academic[pitfall,aside:true,width:35%:Proving linearity with numbers
Testing $T(x, y) = xy$ on the pair $(1, 0)$, $(2, 0)$ gives $T(3, 0) = 0 = T(1, 0) + T(2, 0)$, which looks like additivity. The pair $(1, 0)$, $(0, 1)$ gives $T(1, 1) = 1 \\neq 0$, so $T$ is not linear.
[Read more](!#9)]@`,
    afterProof: `Linearity holds. The key observation is that every component of $T$ is a linear expression in the input coordinates — no products, powers, or constant terms appear.

Every line of the computation holds for all choices of $\\mathbf{u}$, $\\mathbf{v}$, $c$ and $d$ at once, because the letters stand for arbitrary values and nothing was assumed about them. That generality is what turns the calculation into a proof: one chain of equalities covers infinitely many cases.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj4: {
    title: `Disproving Linearity`,
    content: `To show $T$ is not linear, find a single concrete counterexample.

[The fastest first check](https://linearalgebranotes.com/maps/linear-transformation#rule-origin) is $T(\\mathbf{0}) = \\mathbf{0}$. Every linear transformation sends $\\mathbf{0}$ to $\\mathbf{0}$, so if $T(\\mathbf{0}) \\neq \\mathbf{0}$, the function is immediately disqualified. This eliminates translations ($T(\\mathbf{v}) = \\mathbf{v} + \\mathbf{b}$), constant functions ($T(\\mathbf{v}) = \\mathbf{c}$), and any formula with a constant term.

If $T(\\mathbf{0}) = \\mathbf{0}$ passes, test additivity or homogeneity with specific inputs.

@academic[example:Example
For $T(x, y) = (x^2, y)$: $T(1, 0) + T(1, 0) = (1, 0) + (1, 0) = (2, 0)$, but $T((1, 0) + (1, 0)) = T(2, 0) = (4, 0) \\neq (2, 0)$.]@

One failure is enough.

For $T(x) = x + 1$: $T(0) = 1 \\neq 0$. Done — no need to check anything else.

@academic[pitfall,aside:true,width:35%:Calling every straight line linear
Treating $T(x) = 2x + 3$ as linear because its graph is a line fails additivity: $T(1) + T(1) = 10$, while $T(1 + 1) = T(2) = 7$. Only lines through the origin, $T(x) = mx$, are linear maps.
[Read more](!#pitfall-calling-every-straight-line-linear)]@

Products of unknowns, powers higher than $1$, absolute values, square roots, and constant terms all break linearity. If the formula for $T$ involves any of these, the function is almost certainly not linear (and a counterexample is usually easy to construct).`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj5: {
    title: `Consequences of Linearity`,
    content: `Once linearity is established, several useful facts follow automatically. The most basic is that the zero vector maps to the zero vector:

@academic[formula_callout:Zero Vector Preservation
$$T(\\mathbf{0}_V) = \\mathbf{0}_W$$
/linear-algebra/formulas#zero_vector_preservation]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

Proof: $T(\\mathbf{0}) = T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v}) = \\mathbf{0}$.`,
    afterProof: `$T(-\\mathbf{v}) = -T(\\mathbf{v})$: negation is preserved. Proof: $T(-\\mathbf{v}) = T((-1)\\mathbf{v}) = (-1)T(\\mathbf{v}) = -T(\\mathbf{v})$.

$T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v})$: subtraction is preserved. Follows from combining additivity with the negation result.

If $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is [linearly dependent](!/linear-algebra/vector-spaces/linear-independence), then $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is also dependent. Linear transformations [can destroy independence](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-independent-lists) (by collapsing vectors to zero) but cannot create it. A nonzero dependence relation $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$ maps to $\\sum c_i T(\\mathbf{v}_i) = \\mathbf{0}$ with the same coefficients.

These are not additional axioms — they are free consequences of the two linearity conditions.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj6: {
    title: `Composition`,
    content: `If $T: U \\to V$ and $S: V \\to W$ are both linear, the composition $S \\circ T: U \\to W$ is also linear:

@academic[formula_callout:Composition Is Linear
$$(S \\circ T)(\\mathbf{u}) = S(T(\\mathbf{u})), \\qquad [S \\circ T] = [S]\\,[T]$$
/linear-algebra/formulas#composition_is_linear]@

@academic[formulas_link:Browse all linear algebra formulas
/linear-algebra/formulas]@

The linearity check:

@academic[formula_callout:Composition
$$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = S(T(c\\mathbf{u} + d\\mathbf{v})) = S(cT(\\mathbf{u}) + dT(\\mathbf{v})) = cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$$]@

The first equality applies $T$'s linearity inside $S$; the second applies $S$'s linearity.`,
    afterProof: `[Composition is associative](https://linearalgebranotes.com/maps/composition-of-linear-maps#rule-associative): $(R \\circ S) \\circ T = R \\circ (S \\circ T)$. It is not commutative: $S \\circ T$ and $T \\circ S$ are generally different (and may not even have compatible domains).

@academic[pitfall,aside:true,width:35%:Multiplying in the order of application
Writing $[T][S]$ because $T$ acts first fails for $T$ the projection $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ and $S$ the quarter-turn $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$: $[T][S]\\mathbf{e}_1 = (0, 0)$, but $S(T(\\mathbf{e}_1)) = S(1, 0) = (0, 1)$. The matrix is $[S][T] = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$.
[Read more](!#pitfall-multiplying-in-the-order-of-application)]@

When both transformations are represented by [matrices](!/linear-algebra/transformations/matrix-representation), [composition corresponds to matrix multiplication](https://calculatematrix.com/matrix-calculators/matrix-multiplication#about): the matrix of $S \\circ T$ is the product of the matrix of $S$ with the matrix of $T$. This is the fundamental reason matrix multiplication is defined as it is — it encodes the composition of the maps the matrices represent.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj7: {
    title: `Invertibility`,
    content: `A linear transformation $T: V \\to W$ is invertible if there exists a linear map $T^{-1}: W \\to V$ satisfying $T^{-1} \\circ T = I_V$ and $T \\circ T^{-1} = I_W$.

[The inverse, when it exists, is itself linear](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-inverse-linear). If $T^{-1}(\\mathbf{w}_1) = \\mathbf{v}_1$ and $T^{-1}(\\mathbf{w}_2) = \\mathbf{v}_2$, then $T(c\\mathbf{v}_1 + d\\mathbf{v}_2) = cT(\\mathbf{v}_1) + dT(\\mathbf{v}_2) = c\\mathbf{w}_1 + d\\mathbf{w}_2$, so $T^{-1}(c\\mathbf{w}_1 + d\\mathbf{w}_2) = c\\mathbf{v}_1 + d\\mathbf{v}_2 = cT^{-1}(\\mathbf{w}_1) + dT^{-1}(\\mathbf{w}_2)$.

`,
    contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Stopping at a trivial kernel
Calling $T(x, y) = (x, y, 0)$ from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ invertible because its kernel is $\\{\\mathbf{0}\\}$ skips surjectivity: no $\\mathbf{v}$ has $T(\\mathbf{v}) = (0, 0, 1)$. Since $2 \\neq 3$, no linear map $\\mathbb{R}^2 \\to \\mathbb{R}^3$ is invertible.
[Read more](!#pitfall-stopping-at-a-trivial-kernel)]@

When $\\dim(V) = \\dim(W)$ is finite, [these two conditions are equivalent](https://linearalgebranotes.com/maps/injective-surjective-isomorphism#rule-equal-dimensions) — checking either one establishes both. For [matrix](!/linear-algebra/matrix) transformations, invertibility of $T$ corresponds to [invertibility](!/linear-algebra/matrix/inverse) of the matrix $A$.

An invertible linear transformation between spaces of the same [dimension](!/linear-algebra/vector-spaces/dimension) is called an isomorphism. It establishes that the two spaces are structurally identical as vector spaces.

The equivalence for equal dimensions is [a counting argument](https://linearalgebranotes.com/spaces/rank-nullity-theorem#rule-linear-maps). [A trivial kernel](https://calculatematrix.com/matrix-calculators/nullspace#rank-nullity) gives $\\dim \\operatorname{im}(T) = \\dim(V)$ by rank–nullity, and a subspace of $W$ with $\\dim(W)$ dimensions must be all of $W$.



Counting of this kind needs the dimensions to be finite numbers. The space of all infinite sequences $(x_1, x_2, x_3, \\ldots)$ of real numbers has no finite basis, and for maps of that space into itself the argument has nothing to count. Polynomials of every degree and continuous functions on an interval form further spaces with no finite basis, and the same caution applies to each of them.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj8: {
    title: `Sums and Scalar Multiples of Transformations`,
    content: `If $S, T: V \\to W$ are both linear, new transformations can be built from them.

The sum $(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$ is linear: $(S + T)(c\\mathbf{u} + d\\mathbf{v}) = S(c\\mathbf{u} + d\\mathbf{v}) + T(c\\mathbf{u} + d\\mathbf{v}) = cS(\\mathbf{u}) + dS(\\mathbf{v}) + cT(\\mathbf{u}) + dT(\\mathbf{v}) = c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$.`,
    afterProof: `The scalar multiple $(cT)(\\mathbf{v}) = cT(\\mathbf{v})$ is linear by a similar argument.

These operations give the set of all linear transformations from $V$ to $W$ the structure of a [vector space](!/linear-algebra/vector-spaces), denoted $\\mathcal{L}(V, W)$. The zero element is the zero transformation, and the additive inverse of $T$ is $(-1)T$. When $V$ and $W$ are finite-dimensional, [this space has dimension](https://linearalgebranotes.com/maps/linear-transformation#rule-space-of-maps) $\\dim(V) \\cdot \\dim(W)$, matching the number of entries in the representing matrix.`,
    before: ``,
    after: ``,
    link: ``,
  },
  obj9: {
    title: `Common Pitfalls`,
    content: `Verifying linearity on a handful of specific vectors does not prove linearity. The conditions must hold for all vectors and all scalars simultaneously. A function can satisfy $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ for certain pairs while failing for others.

The condition $T(\\mathbf{0}) = \\mathbf{0}$ is necessary but not sufficient. Passing it eliminates many non-examples quickly, but a function with $T(\\mathbf{0}) = \\mathbf{0}$ can still fail additivity or homogeneity. The function $T(x) = x|x|$ satisfies $T(0) = 0$ but is not linear.

A component-by-component check works for maps defined by explicit formulas. If $T(x_1, \\dots, x_n) = (f_1(\\mathbf{x}), \\dots, f_m(\\mathbf{x}))$, then $T$ is linear if and only if each component function $f_i$ is a linear expression in $x_1, \\dots, x_n$ — meaning $f_i = a_{i1}x_1 + a_{i2}x_2 + \\cdots + a_{in}x_n$ with no constant term. Any constant, product, power, or nonlinear function appearing in any component disqualifies the entire map.`,
    before: ``,
    after: `Each slip stops a test too early. A straight-line graph that misses the origin is not linear, the matrix of $S \\circ T$ is $[S][T]$, and a trivial kernel makes a map invertible only when $\\dim(V) = \\dim(W)$. Evaluating at zero, applying the product to $\\mathbf{e}_1$, or comparing the dimensions first catches each slip.`,
    link: ``,
  },
  obj10: {
    title: `Summary: How Linear Maps Combine`,
    content: `The four sections above on consequences of linearity isolate distinct ways that linearity propagates through operations on the transformations themselves. The table below collects them in one place: composition produces another linear map, inversion preserves linearity, and the pointwise sum and scalar multiple of linear maps are themselves linear — giving the full set of all linear transformations from V to W the structure of a vector space in its own right.`,
    before: ``,
    after: ``,
    link: ``,
  },
}

const introContent = {
  title: `What Linearity Gives You and How to Verify It`,
  content: `The two linearity conditions — preservation of addition and scalar multiplication — are the gateway to the entire theory. Proving them unlocks every tool of linear algebra; failing them shuts the door. This page covers how to verify linearity, what consequences follow from it, and how linear transformations interact through composition and inversion.

For step-by-step results on your own numbers, use the [linear transformation](https://calculatematrix.com/matrix-calculators/linear-transformation) calculator on CalculateMatrix.`,
}


// FAQ pass 2026-10-31: kept the three notation questions. Added mx + b
// (pitfall "Calling every straight line linear"), complex conjugation (fact
// box under "The Two Linearity Conditions"), independence under a linear map
// (one sentence under "Consequences of Linearity") and the one-to-one shift
// that is not onto (Hilbert's hotel fact box under "Invertibility").
const faqQuestions = {
  obj1: {
    question: "Does $T(\\mathbf{0}) = \\mathbf{0}$ prove that a map is linear?",
    answer: "No, the implication runs one way only. Every linear map sends zero to zero, so failing the test disproves linearity outright, but passing it proves nothing. The map $T(x) = x|x|$ sends $0$ to $0$ and is not linear. Use it to rule maps out quickly, never to rule them in.",
    sectionId: "notation"
  },
  obj2: {
    question: "Is the single-line linearity condition shorthand for the two separate ones?",
    answer: "It is genuinely equivalent rather than an abbreviation. Setting $c = d = 1$ recovers additivity, and setting $c = d = 0$ (which gives $T(\\mathbf{0}) = \\mathbf{0}$) and then $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity, so the one line implies both and both imply it. Read it as a hypothesis to be tested about a particular $T$, not an identity to be simplified.",
    sectionId: "notation"
  },
  obj3: {
    question: "Is $\\mathcal{L}(V, W)$ a set of matrices?",
    answer: "No, its elements are maps, and a matrix appears only after a basis has been chosen at each end. The space is itself a vector space, with dimension $\\dim(V) \\cdot \\dim(W)$, which is exactly the number of entries a representing matrix would have. Its zero element is the map sending everything to $\\mathbf{0}_W$.",
    sectionId: "notation"
  },
  obj4: {
    question: "Is $f(x) = mx + b$ a linear transformation?",
    answer: "Only when $b = 0$. In school algebra any straight line counts as a linear function, but a linear map must also pass through the origin. For $T(x) = 2x + 3$, additivity fails: $T(1) + T(1) = 10$, while $T(2) = 7$. The constant term is a translation, and translations are not linear. The quickest check is $T(0)$, which here is $3$ rather than $0$.",
    sectionId: "9"
  },
  obj5: {
    question: "Is complex conjugation a linear map?",
    answer: "It depends on the scalars. Over $\\mathbb{R}$, yes: conjugation is additive and keeps every real multiple, and as a map of the plane it is the reflection $(a, b) \\mapsto (a, -b)$. Over $\\mathbb{C}$, no: homogeneity must then hold for complex scalars too, and $T(i \\cdot 1) = -i$ while $i\\,T(1) = i$. Which numbers count as scalars is part of what linear means.",
    sectionId: "1"
  },
  obj6: {
    question: "Does a linear map keep independent vectors independent?",
    answer: "Not necessarily. A linear map can destroy independence by collapsing vectors to $\\mathbf{0}$, but it can never create it. A dependence relation $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$ with some $c_i \\neq 0$ maps to $\\sum c_i T(\\mathbf{v}_i) = \\mathbf{0}$ with the same coefficients, so a dependent set always stays dependent. In the other direction, the projection $(x, y) \\mapsto (x, 0)$ sends the independent pair $\\mathbf{e}_1, \\mathbf{e}_2$ to $\\mathbf{e}_1, \\mathbf{0}$.",
    sectionId: "5"
  },
  obj7: {
    question: "Can a linear map from a space to itself be one-to-one but not onto?",
    answer: "Yes, but only in infinite dimensions. The shift $(x_1, x_2, \\ldots) \\mapsto (0, x_1, x_2, \\ldots)$ on infinite sequences has kernel $\\{\\mathbf{0}\\}$, yet $(1, 0, 0, \\ldots)$ is never reached, like the empty first room of Hilbert's hotel. In finite dimensions it cannot happen: a trivial kernel gives an image of dimension $\\dim(V)$ by rank–nullity, and that image must be all of $V$.",
    sectionId: "7"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Properties of Linear Transformations",
    "description": "Properties of linear transformations: linearity conditions, proving and disproving linearity, consequences, composition, invertibility, isomorphisms, and the space of linear maps.",
    "url": "https://www.learnmathclass.com/linear-algebra/transformations/properties",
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
      "name": "Properties of Linear Transformations"
    },
    "teaches": [
      "Additivity and homogeneity conditions",
      "The one-step linearity test",
      "Proving linearity with arbitrary vectors",
      "Disproving linearity with counterexamples",
      "Consequences: T(0) = 0, preservation of dependence",
      "Composition of linear transformations",
      "Invertibility, bijectivity, and isomorphisms",
      "Sums and scalar multiples of transformations"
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
        "name": "Transformations",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Properties",
        "item": "https://www.learnmathclass.com/linear-algebra/transformations/properties"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    mapsTable: ciMapsTable,
  };

  const demoUnits = {
    composition: demoUnitFrame({
      svg: [matrixCompositionDiagrams.commute, matrixCompositionDiagrams.noncommute],
      caption: 'Order irrelevant, then decisive',
      text: 'Two linear maps composed in both orders. Above they agree; below they do not, and the grid ends up somewhere visibly different. Composing linear maps always gives a linear map, but it almost never gives the same one when the order is reversed. Try your own pair on the',
      href: '/linear-algebra/visual-tools/matrix-composition-2d',
      linkText: '2D composition explorer',
    }),
  };  // ScopeCard data (linearity-conditions-scope); every fact is from the section text
  const linearityScope = {
    header: { kicker: 'Linear transformations', title: 'Linear or not', lede: 'Both conditions must hold for every choice of vectors and scalars.' },
    rule: { name: 'Linearity', expr: '$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ and $T(c\\mathbf{v}) = cT(\\mathbf{v})$', condition: 'for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c$' },
    inside: { title: 'Linear', items: [
      { id: 'refl', expr: '$(a, b) \\mapsto (a, -b)$ with real scalars', why: 'Additive, and keeps every real multiple: the reflection of the plane is linear.' },
    ] },
    outside: { title: 'Not linear', items: [
      { id: 'conj', expr: '$T(z) = \\bar{z}$ on $\\mathbb{C}$ with complex scalars', why: 'Additive, but $T(i \\cdot 1) = -i$ while $i\\,T(1) = i$: homogeneity fails for $c = i$.' },
      { id: 'few', expr: 'A map checked on a few particular vectors only', why: 'Verifying linearity on specific examples does not suffice; disproving it needs only one counterexample.' },
    ] },
    edgeCases: { badge: 'What moves the line', items: [
      { id: 'scalars', marker: 'scalars', body: 'Which numbers count as scalars is part of the definition. Additivity reads the same in both settings; homogeneity must be checked for the larger set.' },
    ] },
  };



  // MistakeFix batch 23, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj9 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'calling-every-straight-line-linear', name: `Calling every straight line linear`, errorAt: 0,
        what: `A function whose graph is a straight line, such as $T(x) = 2x + 3$, is called linear, because in school algebra a "linear function" means exactly that. For a linear map the word is narrower: the line must pass through the origin.`,
        wrong: [`$T(x) = 2x + 3$ has a constant rate of change, so it is taken to be linear, and $T(1 + 1)$ is computed as $T(1) + T(1) = 5 + 5 = 10$.`],
        right: [`Directly, $T(1 + 1) = T(2) = 2 \\cdot 2 + 3 = 7 \\neq 10$, so additivity fails and $T$ is not linear. The map $x \\mapsto 2x$ without the constant passes: $2(1 + 1) = 4 = 2 + 2$.`],
        why: `The same word has two meanings. In algebra and calculus, "linear" means first degree, and any constant term is allowed. In linear algebra a constant term is a translation, and translations are not linear.`,
        check: `Evaluate at zero. A linear map must give $T(0) = 0$, while here $T(0) = 3$.` },
      { id: 'multiplying-in-the-order-of-application', name: `Multiplying in the order of application`, errorAt: 0,
        what: `In $S \\circ T$ the map $T$ acts first, so its matrix is written first, and the matrix of the composition is taken to be $[T][S]$ instead of $[S][T]$.`,
        wrong: [`Let $T$ be the projection onto the first axis and $S$ the quarter-turn,
$$[T] = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix},$$
$$[S] = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix},$$
$$[T][S] = \\begin{pmatrix} 0 & -1 \\\\ 0 & 0 \\end{pmatrix}$$`, `Which sends $\\mathbf{e}_1$ to $(0, 0)$.`],
        right: [`The matrix that acts first stands on the right.`, `$$[S][T] = \\begin{pmatrix} 0 & 0 \\\\ 1 & 0 \\end{pmatrix}$$`, `Directly, $S(T(\\mathbf{e}_1)) = S(1, 0) = (0, 1)$ and $S(T(\\mathbf{e}_2)) = S(0, 0) = (0, 0)$, which are exactly the columns of $[S][T]$.`],
        why: `The maps are described in the order they act, first $T$ and then $S$, and the matrices are written down in that same reading order. But a matrix product acts on a vector from the right, so the factor next to $\\mathbf{x}$ acts first.`,
        check: `Apply the product to $\\mathbf{e}_1$ and compare it with $S(T(\\mathbf{e}_1))$ computed one map at a time. Here $[T][S]\\mathbf{e}_1 = (0, 0)$ does not match $(0, 1)$.` },
      { id: 'stopping-at-a-trivial-kernel', name: `Stopping at a trivial kernel`, errorAt: 1,
        what: `Injectivity is checked, the kernel turns out to be $\\{\\mathbf{0}\\}$, and $T$ is declared invertible. The shortcut is used even though $V$ and $W$ have different dimensions, so surjectivity is never checked.`,
        wrong: [`For $T: \\mathbb{R}^2 \\to \\mathbb{R}^3$, $T(x, y) = (x, y, 0)$, the equation $T(x, y) = \\mathbf{0}$ forces $x = y = 0$.`, `The kernel is trivial, so $T$ is called invertible.`],
        right: [`For $T: \\mathbb{R}^2 \\to \\mathbb{R}^3$, $T(x, y) = (x, y, 0)$, the equation $T(x, y) = \\mathbf{0}$ forces $x = y = 0$.`, `The image of $T$ is the plane of vectors with third entry $0$, so $(0, 0, 1)$ is not $T(\\mathbf{v})$ for any $\\mathbf{v}$. $T$ is injective but not surjective, hence not invertible. By rank–nullity, $\\dim \\operatorname{im}(T) = 2 - 0 = 2 < 3$, and no linear map from $\\mathbb{R}^2$ to $\\mathbb{R}^3$ can reach all of $\\mathbb{R}^3$.`],
        why: `"either condition is enough" is true only when $\\dim(V) = \\dim(W)$, and the condition on the dimensions is easy to forget once the shortcut is familiar.`,
        check: `Compare the dimensions first. If $\\dim(V) \\neq \\dim(W)$, $T$ is not invertible; if they are equal, either the kernel test or the image test settles it.` },
    ],
  };

  // ProofSteps 2026-11-08: "Proving a map is linear" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$T(x, y, z) = (2x - y, x + 3z)$ satisfies $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$' },
    steps: [
      { math: '$T(c\\mathbf{u} + d\\mathbf{v}) = T(cu_1 + dv_1, \\; cu_2 + dv_2, \\; cu_3 + dv_3)$', tag: 'coordinates', why: 'Write $c\\mathbf{u} + d\\mathbf{v}$ in coordinates' },
      { math: '$= (2(cu_1 + dv_1) - (cu_2 + dv_2), \\; (cu_1 + dv_1) + 3(cu_3 + dv_3))$', tag: 'apply T', why: 'Use the formula that defines $T$' },
      { math: '$= (c(2u_1 - u_2) + d(2v_1 - v_2), \\; c(u_1 + 3u_3) + d(v_1 + 3v_3))$', tag: 'key step', key: true, why: 'Collect the $c$ terms and the $d$ terms' },
      { math: '$= c(2u_1 - u_2, \\; u_1 + 3u_3) + d(2v_1 - v_2, \\; v_1 + 3v_3)$', tag: 'split', why: 'Split into two vectors' },
      { math: '$= cT(\\mathbf{u}) + dT(\\mathbf{v})$', tag: 'recognise', why: 'Each vector is $T$ applied to $\\mathbf{u}$ or to $\\mathbf{v}$' },
    ],
    conclusion: { text: '$T$ is linear' },
  };

  // ProofSteps 2026-11-08: "Linear maps send zero to zero" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$T(\\mathbf{0}_V) = \\mathbf{0}_W$' },
    steps: [
      { math: '$T(\\mathbf{0}) = T(0 \\cdot \\mathbf{v})$', tag: 'rewrite', why: 'The zero vector is $0$ times any vector' },
      { math: '$= 0 \\cdot T(\\mathbf{v})$', tag: 'key step', key: true, why: 'Homogeneity: the scalar comes out of $T$' },
      { math: '$= \\mathbf{0}$', tag: 'zero', why: '$0$ times any vector is the zero vector' },
    ],
  };

  // ProofSteps 2026-11-08: "Composition of linear maps is linear" (chain), from the page's own formulas.
  const proofStepsData3 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$' },
    steps: [
      { math: '$(S \\circ T)(c\\mathbf{u} + d\\mathbf{v}) = S(T(c\\mathbf{u} + d\\mathbf{v}))$', tag: 'definition', why: 'Apply $T$ first, then $S$' },
      { math: '$= S(cT(\\mathbf{u}) + dT(\\mathbf{v}))$', tag: 'T linear', why: "Apply $T$'s linearity inside $S$" },
      { math: '$= cS(T(\\mathbf{u})) + dS(T(\\mathbf{v}))$', tag: 'key step', key: true, why: "Apply $S$'s linearity" },
    ],
    conclusion: { text: '$S \\circ T$ is linear' },
  };

  // ProofSteps 2026-11-08: "The sum of two linear maps is linear" (chain), from the page's own formulas.
  const proofStepsData4 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: '$(S + T)(c\\mathbf{u} + d\\mathbf{v}) = c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$' },
    steps: [
      { math: '$(S + T)(c\\mathbf{u} + d\\mathbf{v}) = S(c\\mathbf{u} + d\\mathbf{v}) + T(c\\mathbf{u} + d\\mathbf{v})$', tag: 'definition', why: 'The sum is defined by $(S + T)(\\mathbf{v}) = S(\\mathbf{v}) + T(\\mathbf{v})$' },
      { math: '$= cS(\\mathbf{u}) + dS(\\mathbf{v}) + cT(\\mathbf{u}) + dT(\\mathbf{v})$', tag: 'key step', key: true, why: 'Both $S$ and $T$ are linear' },
      { math: '$= c(S + T)(\\mathbf{u}) + d(S + T)(\\mathbf{v})$', tag: 'regroup', why: 'Collect the $c$ terms and the $d$ terms' },
    ],
    conclusion: { text: '$S + T$ is linear' },
  };

  // SpecialCases 2026-11-09: "Both conditions from one check" (substitute), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$' },
    cases: [
      { when: '$c = d = 1$', result: '$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$', name: 'Additivity',
        text: 'Setting $c = d = 1$ recovers additivity.' },
      { when: '$c = d = 0$', result: '$T(\\mathbf{0}) = \\mathbf{0}$', name: 'Zero to zero',
        text: 'Setting $c = d = 0$ gives $T(\\mathbf{0}) = \\mathbf{0}$, the step needed before homogeneity.' },
      { when: '$\\mathbf{v} = \\mathbf{0}$', result: '$T(c\\mathbf{u}) = cT(\\mathbf{u})$', name: 'Homogeneity',
        text: 'With $T(\\mathbf{0}) = \\mathbf{0}$ known, setting $\\mathbf{v} = \\mathbf{0}$ recovers homogeneity.' },
    ],
  };

return {
  props:{
    pageTheorems,
    specialCasesData,
    proofStepsData4,
    proofStepsData3,
    proofStepsData2,
    proofStepsData,
    pitfallData,
      linearityScope,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj5Table,
    combinationProperties,
    faqQuestions,
    schemas,
    seoData: {
      title: "Linear Transformation Properties | Learn Math Class",
      description: "Properties of linear transformations: linearity conditions, proving and disproving linearity, consequences, composition, invertibility, isomorphisms, and the space of linear maps.",
      keywords: keyWords.join(", "),
      url: "/linear-algebra/transformations/properties",
      name: "Properties of Linear Transformations"
    },
  }
}
   }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps }

export default function TransformationPropertiesPage({ pageTheorems, specialCasesData, proofStepsData4, proofStepsData3, proofStepsData2, proofStepsData, pitfallData,linearityScope, seoData, sectionsContent, introContent, obj4Table, obj5Table, combinationProperties, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Four rules move the points of the plane. Which of them deserve to be called linear?`,
        content: [
          `$T_1(x, y) = (2x, x + y)$, $T_2(x, y) = (y, x)$, $T_3(x, y) = (x + 1, y)$ and $T_4(x, y) = (x^2, y)$. The natural test: does the map respect what vectors do — adding and scaling?`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Doubling the input doubles the output for T₁ and T₂ only.`,
        content: [
          ciTable('mapsTable'),
        ],
      },
      {
        id: 'fault',
        kind: 'instance',
        tone: 'break',
        lead: `Shifting and squaring break scaling, and they break addition as well.`,
        content: [
          `$T_3(0, 0) = (1, 0)$, but a map that respects addition must send $\\mathbf{0}$ to $\\mathbf{0}$. For $T_4$, $T(1, 0) + T(1, 0) = (2, 0)$ while $T(2, 0) = (4, 0)$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [linear transformation](!/linear-algebra/definitions#linear_transformation) is a function $T: V \\to W$ that preserves addition and scalar multiplication: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ and $T(c\\mathbf{v}) = cT(\\mathbf{v})$.`,
        formula: [
          `A function $T: V \\to W$ is linear if it satisfies two conditions for all $\\mathbf{u}, \\mathbf{v} \\in V$ and all scalars $c \\in \\mathbb{R}$:`,
          `Additivity: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$`,
          `Homogeneity: $T(c\\mathbf{v}) = cT(\\mathbf{v})$`,
        ],
        footer: `So $T_1$ and $T_2$ are linear, while $T_3$ and $T_4$ are not.`,
      },
      {
        id: 'kind',
        lead: `One example can disprove linearity; only a general argument proves it.`,
        content: [
          `Both conditions must hold for every choice of vectors and scalars — not just for specific examples. Verifying linearity on a few particular vectors does not suffice. Disproving linearity requires only a single counterexample: one pair of vectors where additivity fails, or one scalar where homogeneity fails.`,
          `A table like the one above can only rule maps out: $T_1$ and $T_2$ passed one test, and passing every test needs the proof in [proving linearity](!/linear-algebra/transformations/properties#3).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Whether a map is linear can depend on which numbers count as scalars.`,
        content: [
          `Which numbers count as scalars is part of the definition. On this page the scalars are real numbers, but vector spaces with complex scalars are just as common, and there the $c$ in the homogeneity condition can be $i$ or any other complex number. Additivity does not mention scalars at all, so it reads the same in both settings; homogeneity has to be checked for the larger set of scalars.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the one-step test, proving and disproving linearity, consequences of linearity, composition, invertibility, sums and scalar multiples of maps, common pitfalls and a summary.`,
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
          <DiagramFrame
            key={'obj1-scope'}
            id="linearity-conditions-scope"
            title="The two linearity conditions"
            source="/linear-algebra/transformations/properties"
            before={`The card marks what the two conditions cover, what breaks them, and the one choice that moves the boundary: which numbers count as scalars.`}
            after={`A few vectors cannot prove linearity; one counterexample disproves it.`}
          >
            <ScopeCard data={linearityScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'notation',
        title:sectionsContent.notation.title,
        link:'',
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
            sheet={laTransformNotationSheet}
            current={'/linear-algebra/transformations/properties'}
          />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-linearity-one-condition'} id="linearity-one-condition" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'special-cases-one-step-test-special-cases'}
            id="one-step-test-special-cases"
            title="Both conditions from one check"
            source="/linear-algebra/transformations/properties"
            related={false}
            before={"Each card makes one substitution into the combined condition and shows which part of linearity it recovers."}
            after={"Additivity and homogeneity are both special cases of the single condition, so checking it checks both."}
          >
            <SpecialCases data={specialCasesData} variant="substitute" />
          </DiagramFrame>,
          sectionsContent.obj2.afterCases,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to check if a transformation is linear](!/linear-algebra/transformations/methods/linearity-check) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'proof-steps-linearity-worked-example-proof'}
            id="linearity-worked-example-proof"
            title="Proving a map is linear"
            source="/linear-algebra/transformations/properties"
            related={false}
            before={"The computation above, one equality per line, with what each line does."}
            after={"The third line is the turning point: once the $c$ terms and the $d$ terms are separated, the two images can be read off."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj3.afterProof,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-properties-disproving-linearity-matrix'}
            id="properties-disproving-linearity-matrix"
            title="Disproving Linearity"
            source="/linear-algebra/transformations/properties"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@academic[punchline:One concrete failure disproves linearity: test zero first, then a single sum or a single multiple.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-linear-map-zero-and-opposite'} id="linear-map-zero-and-opposite" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-linear-map-keeps-combinations'} id="linear-map-keeps-combinations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-linear-map-zero-vector-proof'}
            id="linear-map-zero-vector-proof"
            title="Linear maps send zero to zero"
            source="/linear-algebra/transformations/properties"
            related={false}
            before={"The one-line proof above, split at each equals sign."}
            after={"Only homogeneity is used, so a map with $T(\\mathbf{0}) \\neq \\mathbf{0}$ is ruled out as linear at once."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj5.afterProof,
          <DiagramFrame
            key={'feature-matrix-properties-consequences-linearity-matrix'}
            id="properties-consequences-linearity-matrix"
            title="Consequences of Linearity"
            source="/linear-algebra/transformations/properties"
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
          <Theorem key={'thm-composition-is-linear'} id="composition-is-linear" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-composition-associative'} id="composition-associative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-linear-map-composition-proof'}
            id="linear-map-composition-proof"
            title="Composition of linear maps is linear"
            source="/linear-algebra/transformations/properties"
            related={false}
            before={"The linearity check above, one equality per line."}
            after={"The order of the steps follows the order of the maps: $T$ acts first, so its linearity is used first."}
          >
            <ProofSteps data={proofStepsData3} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
                  <div key={'unit-composition'} dangerouslySetInnerHTML={{ __html: demoUnits.composition }} />,
          `Linearity survives composition, which is what allows complicated maps to be assembled from simple ones without leaving the category.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-two-sided-inverse-isomorphism'} id="two-sided-inverse-isomorphism" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
          <Theorem key={'thm-two-sided-inverse-function'} id="two-sided-inverse-function" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-one-sided-inverse-enough'} id="one-sided-inverse-enough" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-sum-of-linear-maps'} id="sum-of-linear-maps" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-scalar-multiple-of-linear-map'} id="scalar-multiple-of-linear-map" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-hom-is-vector-space'} id="hom-is-vector-space" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'proof-steps-linear-map-sum-proof'}
            id="linear-map-sum-proof"
            title="The sum of two linear maps is linear"
            source="/linear-algebra/transformations/properties"
            related={false}
            before={"The chain above, one equality per line."}
            after={"The definition of the sum is used twice, once to split $S + T$ apart and once to put it back together."}
          >
            <ProofSteps data={proofStepsData4} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
          `@academic[punchline:Linear maps between two spaces are themselves vectors, so the whole theory of vector spaces applies to them too.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'obj9-mistakes'}
            id="transformation-property-pitfalls"
            title="Common pitfalls with the properties of transformations"
            source="/linear-algebra/transformations/properties"
            after={sectionsContent.obj9.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-diagram'}
            id="linear-map-combinations"
            title="How linear maps combine"
            source="/linear-algebra/transformations/properties"
          >
            <PropertyLawCard data={combinationProperties} theme="navy" />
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
        title:`Linearity Properties FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Properties of Linear Transformation</h1>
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