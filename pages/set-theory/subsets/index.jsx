// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'
// import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
// import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import renderSetElementsV3 from '@/app/utils/illustrations/set-theory/relationships/setElements.v3'
import powerSetExplorerDiagrams from '@/app/components/diagrams/set-theory/powerSetExplorerDiagrams'


// export async function getStaticProps(){
// const keyWords = [
//   "subsets",
//   "proper subset",
//   "superset",
//   "power set",
//   "subset notation",
//   "subset symbol",
//   "number of subsets",
//   "how many subsets",
//   "subset vs proper subset",
//   "empty set subset",
//   "power set formula",
//   "2 to the n subsets",
//   "subset definition",
//   "set containment"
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

  

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj4 — aggregation: subset count by cardinality of the base set
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 80%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation} text-align: center;">n = |A|</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Total subsets &nbsp;(2<sup>n</sup>)</th>
//       <th style="${tableHeaders.aggregation} text-align: center;">Proper subsets &nbsp;(2<sup>n</sup> − 1)</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">16</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">15</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">32</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">31</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">10</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">1,024</td>
//       <td style="padding: 12px 15px; color: #34495e; text-align: center;">1,023</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj6 — summary: capstone subset/superset notation reference card
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Symbol</th>
//       <th style="${tableHeaders.summary}">Read as</th>
//       <th style="${tableHeaders.summary}">Meaning</th>
//       <th style="${tableHeaders.summary}">Example</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ⊆ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;A is a subset of B&quot;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every element of A is in B &nbsp;(A may equal B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2} ⊆ {1, 2}; &nbsp;∅ ⊆ A for any A</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ⊂ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;A is a proper subset of B&quot;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ⊆ B &nbsp;and &nbsp;A ≠ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2} ⊂ {1, 2, 3}</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ⊇ A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;B is a superset of A&quot;</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of ⊆; &nbsp;B contains every element of A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ ⊇ ℚ</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">B ⊃ A</td>
//       <td style="padding: 12px 15px; color: #34495e;">&quot;B is a proper superset of A&quot;</td>
//       <td style="padding: 12px 15px; color: #34495e;">inverse of ⊂; &nbsp;B properly contains A</td>
//       <td style="padding: 12px 15px; color: #34495e;">ℝ ⊃ ℚ; &nbsp;ℂ ⊃ ℝ ⊃ ℚ ⊃ ℤ ⊃ ℕ</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {

// //     obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Subset](!/set-theory/definitions#subset) — a set whose elements all belong to another set
// // - [Proper Subset](!/set-theory/definitions#proper_subset) — a subset strictly smaller than its containing set
// // - [Superset](!/set-theory/definitions#superset) — the inverse of the subset relation
// // - [Power Set](!/set-theory/definitions#power_set) — the collection of all subsets of a given set
// // - [Empty Set](!/set-theory/definitions#empty_set) — subset of every set by vacuous truth
// // - [Cardinality](!/set-theory/definitions#cardinality) — determines the number of subsets via $2^{|A|}$


// // `,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
// //   link: '',
// // },
 
// //   obj1: {
// //     title: `Subsets`,
// //     content: `
// // A set $A$ is a subset of a set $B$ if every element of $A$ is also an element of $B$. This relationship is written:

// // $$A \\subseteq B$$

// // The formal definition uses a universal quantifier:

// // $$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$$

// // Consider $A = \\{2, 4\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. Since both $2$ and $4$ appear in $B$, we have $A \\subseteq B$. However, $\\{2, 6\\} \\not\\subseteq B$ because $6 \\notin B$ — a single missing element breaks the subset relationship.

// // Two facts hold universally:

// // - Every set is a subset of itself: $A \\subseteq A$ for any set $A$

// // - The empty set is a subset of every set: $\\emptyset \\subseteq A$ for any set $A$

// // The first fact is immediate since every element of $A$ trivially belongs to $A$. The second follows because the empty set contains no elements, so there is no element that could fail to belong to $A$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Proper Subsets`,
// //     content: `
// // A set $A$ is a proper subset of $B$ if $A$ is a subset of $B$ but $A$ is not equal to $B$. This is written:

// // $$A \\subset B$$

// // Equivalently:

// // $$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$$

// // The distinction matters: $\\{1, 2\\} \\subseteq \\{1, 2\\}$ is true, but $\\{1, 2\\} \\subset \\{1, 2\\}$ is false because the two sets are equal. For a proper subset, there must exist at least one element in $B$ that does not belong to $A$.

// // If $A = \\{a, b\\}$ and $B = \\{a, b, c\\}$, then $A \\subset B$ because $c \\in B$ but $c \\notin A$.

// // The empty set satisfies $\\emptyset \\subset A$ for every non-empty set $A$, since $\\emptyset \\subseteq A$ and $\\emptyset \\neq A$. However, $\\emptyset \\subset \\emptyset$ is false because $\\emptyset = \\emptyset$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Superset`,
// //     content: `
// // The superset relation is the inverse of the subset relation. If $A \\subseteq B$, then $B$ is a superset of $A$, written:

// // $$B \\supseteq A$$

// // This is read as "$B$ contains $A$" or "$B$ is a superset of $A$." Similarly, if $A \\subset B$, then $B$ is a proper superset of $A$:

// // $$B \\supset A$$

// // The superset notation simply reverses perspective. Whether to write $A \\subseteq B$ or $B \\supseteq A$ depends on which set you want to emphasize. Both statements convey the same relationship.

// // The standard number sets provide a natural example of superset chains:

// // $$\\mathbb{C} \\supset \\mathbb{R} \\supset \\mathbb{Q} \\supset \\mathbb{Z} \\supset \\mathbb{N}$$

// // Each set properly contains the one to its right: the [complex numbers](!/complex-numbers) contain the reals, which contain the rationals, and so on.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Number of Subsets`,
// //     content: `
// // A set with $n$ elements has exactly $2^n$ subsets. This count includes both the empty set and the set itself.

// // The reasoning is straightforward: for each element, there are two choices — include it in the subset or exclude it. With $n$ elements, this gives:

// // $$2 \\times 2 \\times \\cdots \\times 2 = 2^n$$

// // independent choices, yielding $2^n$ distinct subsets.

// // For proper subsets, we exclude the set itself from the count, giving $2^n - 1$ proper subsets.

// // Examples:

// // - A set with $0$ elements (the empty set) has $2^0 = 1$ subset: itself

// // - A set with $3$ elements has $2^3 = 8$ subsets and $7$ proper subsets

// // - A set with $10$ elements has $2^{10} = 1024$ subsets

// // This counting principle connects directly to the [binomial coefficients](!/probability/combinatorics): the number of subsets of size $k$ from a set of $n$ elements is $\\binom{n}{k}$, and summing over all possible sizes gives:

// // $$\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$$
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Power Set`,
// //     content: `
// // The power set of a set $A$, denoted $\\mathcal{P}(A)$ or $2^A$, is the set of all subsets of $A$:

// // $$\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$$

// // For $A = \\{1, 2\\}$, the power set is:

// // $$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$$

// // The empty set and $A$ itself are always elements of $\\mathcal{P}(A)$.

// // The [cardinality](!/set-theory/cardinality) of the power set follows directly from subset counting:

// // $$|\\mathcal{P}(A)| = 2^{|A|}$$

// // The power set of the empty set deserves attention:

// // $$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$$

// // This is not the empty set — it is a set containing one element (the empty set). The distinction matters: $|\\mathcal{P}(\\emptyset)| = 1$, not $0$.

// // The power set transforms subset relationships into membership relationships: $B \\subseteq A$ if and only if $B \\in \\mathcal{P}(A)$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Summary: Subset and Superset Notation`,
// //     content: `
// // Four containment symbols cover every subset/superset relationship encountered above. The capstone reference card below collects all four — with how each is read, what it means, and a representative example — so the right notation is always one glance away.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };

// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Subset](!/set-theory/definitions#subset) — a set whose elements all belong to another set
// - [Proper Subset](!/set-theory/definitions#proper_subset) — a subset strictly smaller than its containing set
// - [Superset](!/set-theory/definitions#superset) — the inverse of the subset relation
// - [Power Set](!/set-theory/definitions#power_set) — the collection of all subsets of a given set
// - [Empty Set](!/set-theory/definitions#empty_set) — subset of every set by vacuous truth
// - [Cardinality](!/set-theory/definitions#cardinality) — determines the number of subsets via $2^{|A|}$


// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Subsets`,
//     content: `
// A set $A$ is a subset of a set $B$ if every element of $A$ is also an element of $B$. This relationship is written:

// $$A \\subseteq B$$

// The formal definition uses a universal quantifier:

// $$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$$

// Consider $A = \\{2, 4\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. Since both $2$ and $4$ appear in $B$, we have $A \\subseteq B$. However, $\\{2, 6\\} \\not\\subseteq B$ because $6 \\notin B$ — a single missing element breaks the subset relationship.

// Two facts hold universally:

// - Every set is a subset of itself: $A \\subseteq A$ for any set $A$

// - The empty set is a subset of every set: $\\emptyset \\subseteq A$ for any set $A$

// The first fact is immediate since every element of $A$ trivially belongs to $A$. The second follows because the empty set contains no elements, so there is no element that could fail to belong to $A$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Proper Subsets`,
//     content: `
// A set $A$ is a proper subset of $B$ if $A$ is a subset of $B$ but $A$ is not equal to $B$. This is written:

// $$A \\subset B$$

// Equivalently:

// $$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$$

// The distinction matters: $\\{1, 2\\} \\subseteq \\{1, 2\\}$ is true, but $\\{1, 2\\} \\subset \\{1, 2\\}$ is false because the two sets are equal. For a proper subset, there must exist at least one element in $B$ that does not belong to $A$.

// If $A = \\{a, b\\}$ and $B = \\{a, b, c\\}$, then $A \\subset B$ because $c \\in B$ but $c \\notin A$.

// The empty set satisfies $\\emptyset \\subset A$ for every non-empty set $A$, since $\\emptyset \\subseteq A$ and $\\emptyset \\neq A$. However, $\\emptyset \\subset \\emptyset$ is false because $\\emptyset = \\emptyset$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Superset`,
//     content: `
// The superset relation is the inverse of the subset relation. If $A \\subseteq B$, then $B$ is a superset of $A$, written:

// $$B \\supseteq A$$

// This is read as "$B$ contains $A$" or "$B$ is a superset of $A$." Similarly, if $A \\subset B$, then $B$ is a proper superset of $A$:

// $$B \\supset A$$

// The superset notation simply reverses perspective. Whether to write $A \\subseteq B$ or $B \\supseteq A$ depends on which set you want to emphasize. Both statements convey the same relationship.

// The standard number sets provide a natural example of superset chains:

// $$\\mathbb{C} \\supset \\mathbb{R} \\supset \\mathbb{Q} \\supset \\mathbb{Z} \\supset \\mathbb{N}$$

// Each set properly contains the one to its right: the [complex numbers](!/complex-numbers) contain the reals, which contain the rationals, and so on.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Number of Subsets`,
//     content: `
// A set with $n$ elements has exactly $2^n$ subsets. This count includes both the empty set and the set itself.

// The reasoning is straightforward: for each element, there are two choices — include it in the subset or exclude it. With $n$ elements, this gives:

// $$2 \\times 2 \\times \\cdots \\times 2 = 2^n$$

// independent choices, yielding $2^n$ distinct subsets.

// For proper subsets, we exclude the set itself from the count:

// @academic[formula_callout:Number of Proper Subsets
// $$\\text{number of proper subsets of } A = 2^{|A|} - 1$$
// /set-theory/formulas#number_of_proper_subsets]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// Examples:

// - A set with $0$ elements (the empty set) has $2^0 = 1$ subset: itself

// - A set with $3$ elements has $2^3 = 8$ subsets and $7$ proper subsets

// - A set with $10$ elements has $2^{10} = 1024$ subsets

// This counting principle connects directly to the [binomial coefficients](!/probability/combinatorics): the number of subsets of size $k$ from a set of $n$ elements is $\\binom{n}{k}$, and summing over all possible sizes gives:

// $$\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$$
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Power Set`,
//     content: `
// The power set of a set $A$, denoted $\\mathcal{P}(A)$ or $2^A$, is the set of all subsets of $A$:

// $$\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$$

// For $A = \\{1, 2\\}$, the power set is:

// $$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$$

// The empty set and $A$ itself are always elements of $\\mathcal{P}(A)$.

// The [cardinality](!/set-theory/cardinality) of the power set follows directly from subset counting:

// @academic[formula_callout:Cardinality of Power Set
// $$|\\mathcal{P}(A)| = 2^{|A|}$$
// /set-theory/formulas#cardinality_of_power_set]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// The power set of the empty set deserves attention:

// $$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$$

// This is not the empty set — it is a set containing one element (the empty set). The distinction matters: $|\\mathcal{P}(\\emptyset)| = 1$, not $0$.

// The power set transforms subset relationships into membership relationships: $B \\subseteq A$ if and only if $B \\in \\mathcal{P}(A)$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   notation: {
//     title: `Subset and Superset Notation`,
//     lead: `Four containment marks, a calligraphic P with an exponent twin, and the double-struck number chain — all met above, gathered here with their reading rules and their one genuine convention war. The reference card below lists the four [containment symbols](!/math-symbols/set-theory) at a glance.`,
//     inherited: `$\\in$, $\\varnothing$, the braces and set-builder come from [set theory basics](!/set-theory/basics#2); the counting behind $2^{|A|}$ is [cardinality's](!/set-theory/cardinality) business.`,
//     entries: [
//       {
//         id: 'subset-pair',
//         tex: `$\\subseteq$ · $\\subset$`,
//         read: `is a subset of; is a proper subset of`,
//         means: `Containment with and without the escape clause: $A \\subseteq B$ allows $A = B$, $A \\subset B$ forbids it — the underbar means "or equal", the same bar-job it performs on the [inequality signs](!/algebra/inequalities/linear#notation). **Subsets** and **Proper Subsets** above define both.`,
//         cases: `The convention war: many texts — especially older and European ones — write $\\subset$ for any subset and reserve $\\subsetneq$ for proper containment; when it matters, an author's first $\\subset$ deserves a suspicious read.`,
//         confusedWith: `Membership. $1 \\in A$ but $\\{1\\} \\subseteq A$ — the [basics page](!/set-theory/basics#2) calls this the subject's most reliable exam error, and it runs both directions.`,
//       },
//       {
//         id: 'superset-pair',
//         tex: `$\\supseteq$ · $\\supset$`,
//         read: `is a superset of; contains`,
//         means: `The same relationships read from the other end: $B \\supseteq A$ says $B$ contains $A$ — one fact, two spellings, mirror-image marks. **Superset** above works the reversal.`,
//         cases: `The open side faces the bigger set — the same visual rule inequality signs follow; $A \\subseteq B$ and $B \\supseteq A$ are interchangeable, and writers pick whichever keeps the emphasized set first.`,
//         confusedWith: `A different claim. Reversing the glyph does not negate it — the denial of $A \\subseteq B$ is $A \\not\\subseteq B$ with the slash, not $A \\supseteq B$, which asserts containment the other way.`,
//       },
//       {
//         id: 'power-set',
//         tex: `$\\mathcal{P}(A)$ · $2^A$`,
//         read: `the power set of A; two to the A`,
//         means: `The set of all subsets, in calligraphic dress — $\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$, per **Power Set** above. The exponent spelling $2^A$ earns its name from the count: $|\\mathcal{P}(A)| = 2^{|A|}$.`,
//         cases: `The bridge identity converts relations: $B \\subseteq A$ exactly when $B \\in \\mathcal{P}(A)$ — containment outside becomes membership inside; $\\mathcal{P}(\\varnothing) = \\{\\varnothing\\}$, one element, not zero.`,
//         confusedWith: `A plain capital P. The calligraphic font is load-bearing — $P(A)$ in roman type reads as probability of an event or a polynomial value; the script $\\mathcal{P}$ keeps the power set visually distinct.`,
//       },
//       {
//         id: 'number-chain',
//         tex: `$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$`,
//         read: `the number systems, each inside the next`,
//         means: `The double-struck (blackboard-bold) family: naturals, integers, rationals, reals — reserved letters for the standard number sets, and the containment chain is the family portrait. Chalk invented the double stroke to fake print bold; print then adopted it back.`,
//         cases: `The chain extends to $\\mathbb{C}$ at the top — the [complex numbers](!/complex-numbers/basics#notation) own that link — and each letter serves as a standing domain, $n \\in \\mathbb{Z}$, $x \\in \\mathbb{R}$, wherever a variable's habitat needs declaring.`,
//         confusedWith: `Ordinary italic letters. $N$, $Z$, $Q$, $R$ are free variables; only the double stroke reserves the letter — handwriting that skips the second stroke silently releases the reservation.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/set-theory`,
//     symbolsLabel: `All set theory symbols`,
//     parentHref: `/set-theory`,
//     parentLabel: `Set Theory`,
//   },
// };



// const introContent = {
//   id: "intro",
//   title: `Containment and the Power Set`,
//   content: `
// A subset relationship describes when one [set](!/set-theory) is entirely contained within another. This concept provides the fundamental way to compare sets and establish hierarchies among collections. From subsets emerges the power set — the collection of all possible subsets a given set can produce — which connects directly to [combinatorics](!/probability/combinatorics) and counting principles.
//   `,
// };


// const faqQuestions = {
//   obj1: {
//     question: "What is a subset?",
//     answer: "A set A is a subset of B (written A ⊆ B) if every element of A is also in B. Every set is a subset of itself, and the empty set is a subset of every set.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the difference between subset and proper subset?",
//     answer: "A ⊆ B means A is a subset of B (could be equal). A ⊂ B means A is a proper subset — A is contained in B but A ≠ B. Proper subsets exclude the set itself.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "Is the empty set a subset of every set?",
//     answer: "Yes. The empty set ∅ ⊆ A for any set A. Since ∅ has no elements, there's no element that could fail to belong to A. The condition is vacuously true.",
//     sectionId: "1"
//   },
//   obj4: {
//     question: "What is a superset?",
//     answer: "If A ⊆ B, then B is a superset of A (written B ⊇ A). Superset reverses the perspective — it means B contains A. The relationship is the same, just stated differently.",
//     sectionId: "3"
//   },
//   obj5: {
//     question: "How many subsets does a set with n elements have?",
//     answer: "A set with n elements has 2ⁿ subsets. Each element can be included or excluded independently, giving 2 × 2 × ... × 2 = 2ⁿ combinations.",
//     sectionId: "4"
//   },
//   obj6: {
//     question: "How many proper subsets does a set have?",
//     answer: "A set with n elements has 2ⁿ − 1 proper subsets. This excludes the set itself from the count of all 2ⁿ subsets.",
//     sectionId: "4"
//   },
//   obj7: {
//     question: "What is a power set?",
//     answer: "The power set P(A) is the set of all subsets of A. For A = {1, 2}, the power set is {∅, {1}, {2}, {1, 2}}. It always contains 2ⁿ elements.",
//     sectionId: "5"
//   },
//   obj8: {
//     question: "What is the power set of the empty set?",
//     answer: "P(∅) = {∅} — a set containing one element (the empty set itself). This is not empty; it has cardinality 1 = 2⁰.",
//     sectionId: "5"
//   },
//   obj9: {
//     question: "Why does the empty set have one subset?",
//     answer: "The only subset of ∅ is ∅ itself. Using the formula: 2⁰ = 1 subset. The empty set is always a subset of any set, including itself.",
//     sectionId: "4"
//   },
//   obj10: {
//     question: "How does subset relate to power set?",
//     answer: "B ⊆ A if and only if B ∈ P(A). The power set transforms subset relationships into membership — being a subset of A means being an element of A's power set.",
//     sectionId: "5"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Subsets and Power Sets",
//     "description": "Learn about subsets, proper subsets, supersets, and power sets. Understand subset notation, count subsets with 2ⁿ, and explore the power set concept.",
//     "url": "https://www.learnmathclass.com/set-theory/subsets",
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
//       "name": "Subsets and Power Sets"
//     },
//     "teaches": [
//       "Definition and notation of subsets",
//       "Proper subsets vs subsets",
//       "Superset relationship",
//       "Counting subsets with 2ⁿ formula",
//       "Power set definition and properties"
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
//         "name": "Set Theory",
//         "item": "https://www.learnmathclass.com/set-theory"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Subsets",
//         "item": "https://www.learnmathclass.com/set-theory/subsets"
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



//   // Operation A demonstration unit: frozen tool state + attached explanation
//   // panel + tool link, one frame. Rendered as a content-array item.
//   const demoUnits = {
//     subset: demoUnitFrame({
//       svg: twoSetsVennDiagrams.subsetAinB,
//       caption: 'A &#8838; B, frozen',
//       text: 'The whole of circle A sits inside circle B &#8212; shaded, because every element of A is already an element of B. Nudge the sets between nested, overlapping, and disjoint configurations on the',
//       href: '/set-theory/visual-tools/two-sets-basic-venn',
//       linkText: 'two-set Venn explorer',
//     }),
//   };

//   return {
//   props: {
//     sectionsContent,
//     introContent,
//     obj4Table,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     demoUnits,
//     seoData: {
//       title: "Subsets and Power Sets: Notation, Counting & Examples | Learn Math Class",
//       description: "Learn about subsets, proper subsets, supersets, and power sets. Understand subset notation, count subsets with 2ⁿ, and explore the power set concept.",
//       keywords: keyWords.join(", "),
//       url: "/set-theory/subsets",
//       name: "Subsets and Power Sets"
//     },
//   }
// }
//    }


// export default function SubsetsPage({seoData, sectionsContent, introContent, obj4Table, summaryTable, faqQuestions, schemas, demoUnits}) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }
    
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
//           <div key={'unit-subset'} dangerouslySetInnerHTML={{ __html: demoUnits.subset }} />,
//           `Containment is the relation the rest of this page builds on — proper subsets sharpen it, supersets reverse it, and the power set collects every way it can happen.`,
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

//     // obj4: prose + subset-count data aggregation table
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
//         ]
//     },

//     // obj6: NEW capstone — subset/superset notation reference card
//     {
//         id:'6',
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
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },
//     // {
//     //     id:'7',
//     //     title:sectionsContent.obj7.title,
//     //     link:sectionsContent.obj7.link,
//     //     content:[
//     //       sectionsContent.obj7.content,
//     //     ]
//     // },
//     // {
//     //     id:'8',
//     //     title:sectionsContent.obj8.title,
//     //     link:sectionsContent.obj8.link,
//     //     content:[
//     //       sectionsContent.obj8.content,
//     //     ]
//     // },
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Subsets</h1>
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
//     <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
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
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import setTheoryNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/set-theory'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Containment between sets: subsets, proper subsets and supersets, with their notation. The page shows how to count the subsets of a set with 2ⁿ, builds the power set step by step, and lists the common pitfalls such as mixing up membership and containment.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="32" r="24" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><circle cx="46" cy="36" r="11" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.1"/><text x="26" y="22" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">A</text><text x="46" y="39" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">B</text><text x="40" y="68" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">B &#8838; A</text><text x="40" y="77" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">2&#8319; subsets</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Number of Subsets"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"n = |A|","features":[{"id":"c1","name":"Total subsets (2ⁿ)","type":"text"},{"id":"c2","name":"Proper subsets (2ⁿ − 1)","type":"text"}],"items":[{"id":"r1","name":"0","values":{"c1":"1","c2":"0"}},{"id":"r2","name":"1","values":{"c1":"2","c2":"1"}},{"id":"r3","name":"2","values":{"c1":"4","c2":"3"}},{"id":"r4","name":"3","values":{"c1":"8","c2":"7"}},{"id":"r5","name":"4","values":{"c1":"16","c2":"15"}},{"id":"r6","name":"5","values":{"c1":"32","c2":"31"}},{"id":"r7","name":"10","values":{"c1":"1,024","c2":"1,023"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Subset and Superset Notation"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Symbol","features":[{"id":"c1","name":"Read as","type":"text"},{"id":"c2","name":"Meaning","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"A ⊆ B","values":{"c1":"\"A is a subset of B\"","c2":"every element of A is in B (A may equal B)","c3":"{1, 2} ⊆ {1, 2}; ∅ ⊆ A for any A"}},{"id":"r2","name":"A ⊂ B","values":{"c1":"\"A is a proper subset of B\"","c2":"A ⊆ B and A ≠ B","c3":"{1, 2} ⊂ {1, 2, 3}"}},{"id":"r3","name":"B ⊇ A","values":{"c1":"\"B is a superset of A\"","c2":"inverse of ⊆; B contains every element of A","c3":"ℝ ⊇ ℚ"}},{"id":"r4","name":"B ⊃ A","values":{"c1":"\"B is a proper superset of A\"","c2":"inverse of ⊂; B properly contains A","c3":"ℝ ⊃ ℚ; ℂ ⊃ ℝ ⊃ ℚ ⊃ ℤ ⊃ ℕ"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Check whether one set is a subset of another", href: "/set-theory/methods/subset-check", desc: "Test $A \\subseteq B$ element by element: every element of $A$ must be in $B$; for a proper subset, $B$ also needs an element outside $A$.", level: "composite", here: "#1" },
      { skill: "Count subsets", href: "/set-theory/methods/count-subsets", desc: "Count the subsets of a finite set: $2^n$ in all, $2^n - 1$ proper, $\\binom{n}{k}$ of size $k$, and fewer choices when elements are forced in or out.", level: "composite", here: "#4" },
      { skill: "List the power set of a set", href: "/set-theory/methods/power-set", desc: "List every subset of a finite set, from the empty set to the set itself, and check the count against $2^n$.", level: "composite", here: "#5" },
    ] },
    { title: "More set theory methods", items: [
      { skill: "Prove a set identity", href: "/set-theory/methods/prove-set-identities", desc: "Prove that two set expressions are equal: show each side is a subset of the other, or rewrite one side with the laws of set algebra.", level: "composite" },
      { skill: "Find the size of a union of sets", href: "/set-theory/methods/union-cardinality", desc: "Find $|A \\cup B|$ or $|A \\cup B \\cup C|$ from the set sizes and their overlaps with inclusion-exclusion; add directly when the sets are disjoint.", level: "composite" },
    ] },
    { title: "Combinatorics methods", items: [
      { skill: "Use complementary counting", href: "/combinatorics/methods/complementary-counting", desc: "Count the outcomes you do not want and subtract them from the total; the standard route for \"at least one\" questions.", level: "composite" },
    ] },
  ],
  hub: { href: "/set-theory/methods", label: "All set theory methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/set-theory/subsets')
const keyWords = [
  "subsets",
  "proper subset",
  "superset",
  "power set",
  "subset notation",
  "subset symbol",
  "number of subsets",
  "how many subsets",
  "subset vs proper subset",
  "empty set subset",
  "power set formula",
  "2 to the n subsets",
  "subset definition",
  "set containment"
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

  // obj4 — aggregation: subset count by cardinality of the base set
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 80%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">n = |A|</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Total subsets &nbsp;(2<sup>n</sup>)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Proper subsets &nbsp;(2<sup>n</sup> − 1)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">7</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">16</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">15</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">32</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">31</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">10</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1,024</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1,023</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — summary: capstone subset/superset notation reference card
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Symbol</th>
      <th style="${tableHeaders.summary}">Read as</th>
      <th style="${tableHeaders.summary}">Meaning</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ⊆ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;A is a subset of B&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every element of A is in B &nbsp;(A may equal B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2} ⊆ {1, 2}; &nbsp;∅ ⊆ A for any A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">A ⊂ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;A is a proper subset of B&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ⊆ B &nbsp;and &nbsp;A ≠ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2} ⊂ {1, 2, 3}</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">B ⊇ A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&quot;B is a superset of A&quot;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse of ⊆; &nbsp;B contains every element of A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ℝ ⊇ ℚ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">B ⊃ A</td>
      <td style="padding: 12px 15px; color: #34495e;">&quot;B is a proper superset of A&quot;</td>
      <td style="padding: 12px 15px; color: #34495e;">inverse of ⊂; &nbsp;B properly contains A</td>
      <td style="padding: 12px 15px; color: #34495e;">ℝ ⊃ ℚ; &nbsp;ℂ ⊃ ℝ ⊃ ℚ ⊃ ℤ ⊃ ℕ</td>
    </tr>
  </tbody>
</table>
`

//   const sectionsContent = {

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Subset](!/set-theory/definitions#subset) — a set whose elements all belong to another set
// - [Proper Subset](!/set-theory/definitions#proper_subset) — a subset strictly smaller than its containing set
// - [Superset](!/set-theory/definitions#superset) — the inverse of the subset relation
// - [Power Set](!/set-theory/definitions#power_set) — the collection of all subsets of a given set
// - [Empty Set](!/set-theory/definitions#empty_set) — subset of every set by vacuous truth
// - [Cardinality](!/set-theory/definitions#cardinality) — determines the number of subsets via $2^{|A|}$


// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//   link: '',
// },
 
//   obj1: {
//     title: `Subsets`,
//     content: `
// A set $A$ is a subset of a set $B$ if every element of $A$ is also an element of $B$. This relationship is written:

// $$A \\subseteq B$$

// The formal definition uses a universal quantifier:

// $$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$$

// Consider $A = \\{2, 4\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. Since both $2$ and $4$ appear in $B$, we have $A \\subseteq B$. However, $\\{2, 6\\} \\not\\subseteq B$ because $6 \\notin B$ — a single missing element breaks the subset relationship.

// Two facts hold universally:

// - Every set is a subset of itself: $A \\subseteq A$ for any set $A$

// - The empty set is a subset of every set: $\\emptyset \\subseteq A$ for any set $A$

// The first fact is immediate since every element of $A$ trivially belongs to $A$. The second follows because the empty set contains no elements, so there is no element that could fail to belong to $A$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Proper Subsets`,
//     content: `
// A set $A$ is a proper subset of $B$ if $A$ is a subset of $B$ but $A$ is not equal to $B$. This is written:

// $$A \\subset B$$

// Equivalently:

// $$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$$

// The distinction matters: $\\{1, 2\\} \\subseteq \\{1, 2\\}$ is true, but $\\{1, 2\\} \\subset \\{1, 2\\}$ is false because the two sets are equal. For a proper subset, there must exist at least one element in $B$ that does not belong to $A$.

// If $A = \\{a, b\\}$ and $B = \\{a, b, c\\}$, then $A \\subset B$ because $c \\in B$ but $c \\notin A$.

// The empty set satisfies $\\emptyset \\subset A$ for every non-empty set $A$, since $\\emptyset \\subseteq A$ and $\\emptyset \\neq A$. However, $\\emptyset \\subset \\emptyset$ is false because $\\emptyset = \\emptyset$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Superset`,
//     content: `
// The superset relation is the inverse of the subset relation. If $A \\subseteq B$, then $B$ is a superset of $A$, written:

// $$B \\supseteq A$$

// This is read as "$B$ contains $A$" or "$B$ is a superset of $A$." Similarly, if $A \\subset B$, then $B$ is a proper superset of $A$:

// $$B \\supset A$$

// The superset notation simply reverses perspective. Whether to write $A \\subseteq B$ or $B \\supseteq A$ depends on which set you want to emphasize. Both statements convey the same relationship.

// The standard number sets provide a natural example of superset chains:

// $$\\mathbb{C} \\supset \\mathbb{R} \\supset \\mathbb{Q} \\supset \\mathbb{Z} \\supset \\mathbb{N}$$

// Each set properly contains the one to its right: the [complex numbers](!/complex-numbers) contain the reals, which contain the rationals, and so on.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Number of Subsets`,
//     content: `
// A set with $n$ elements has exactly $2^n$ subsets. This count includes both the empty set and the set itself.

// The reasoning is straightforward: for each element, there are two choices — include it in the subset or exclude it. With $n$ elements, this gives:

// $$2 \\times 2 \\times \\cdots \\times 2 = 2^n$$

// independent choices, yielding $2^n$ distinct subsets.

// For proper subsets, we exclude the set itself from the count, giving $2^n - 1$ proper subsets.

// Examples:

// - A set with $0$ elements (the empty set) has $2^0 = 1$ subset: itself

// - A set with $3$ elements has $2^3 = 8$ subsets and $7$ proper subsets

// - A set with $10$ elements has $2^{10} = 1024$ subsets

// This counting principle connects directly to the [binomial coefficients](!/probability/combinatorics): the number of subsets of size $k$ from a set of $n$ elements is $\\binom{n}{k}$, and summing over all possible sizes gives:

// $$\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$$
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Power Set`,
//     content: `
// The power set of a set $A$, denoted $\\mathcal{P}(A)$ or $2^A$, is the set of all subsets of $A$:

// $$\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$$

// For $A = \\{1, 2\\}$, the power set is:

// $$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$$

// The empty set and $A$ itself are always elements of $\\mathcal{P}(A)$.

// The [cardinality](!/set-theory/cardinality) of the power set follows directly from subset counting:

// $$|\\mathcal{P}(A)| = 2^{|A|}$$

// The power set of the empty set deserves attention:

// $$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$$

// This is not the empty set — it is a set containing one element (the empty set). The distinction matters: $|\\mathcal{P}(\\emptyset)| = 1$, not $0$.

// The power set transforms subset relationships into membership relationships: $B \\subseteq A$ if and only if $B \\in \\mathcal{P}(A)$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Summary: Subset and Superset Notation`,
//     content: `
// Four containment symbols cover every subset/superset relationship encountered above. The capstone reference card below collects all four — with how each is read, what it means, and a representative example — so the right notation is always one glance away.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

// ---------- SECTIONS ----------

// Concept introduction (section 1) — template G, exclusion. Running instance:
// B = {1, 2, 3, 4, 5} and candidate sets tested against it. Old obj1 text is
// kept in sectionsContent.obj1, unused; its two formula boxes, the example and
// the two facts with their explanation, and the subset demo frame with its
// line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandidatesTable = ciTableOpen(['candidate', 'its elements']) +
  ciRow(['C₁', '{2, 4}']) +
  ciRow(['C₂', '{2, 6}'], { shade: true }) +
  ciRow(['C₃', '{0, 1}']) +
  ciRow(['C₄', '{1, 2, 3, 4, 5}'], { shade: true }) +
  ciRow(['C₅', '∅ (no elements)'], { last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['candidate', 'element by element: in B?', 'every element in B?']) +
  ciRow(['{2, 4}', '2 ✓  4 ✓', 'yes'], { color: '#2563EB', cols: [2] }) +
  ciRow(['{2, 6}', '2 ✓  6 ✗', 'no — 6 is missing'], { shade: true, color: '#a4243b', cols: [2] }) +
  ciRow(['{0, 1}', '0 ✗  1 ✓', 'no — 0 is missing'], { color: '#a4243b', cols: [2] }) +
  ciRow(['{1, 2, 3, 4, 5}', 'all five ✓', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
  ciRow(['∅', 'nothing to check', 'yes'], { last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
    title: `Key Terms`,
    content: `
- [Subset](!/set-theory/definitions#subset) — a set whose elements all belong to another set
- [Proper Subset](!/set-theory/definitions#proper_subset) — a subset that is not equal to its containing set
- [Superset](!/set-theory/definitions#superset) — the inverse of the subset relation
- [Power Set](!/set-theory/definitions#power_set) — the collection of all subsets of a given set
- [Empty Set](!/set-theory/definitions#empty_set) — subset of every set by vacuous truth
- [Cardinality](!/set-theory/definitions#cardinality) — determines the number of subsets via $2^{|A|}$


`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Subsets`,
    content: `
A set $A$ is a subset of a set $B$ if every element of $A$ is also an element of $B$. This relationship is written:

@academic[formula_callout:Subsets
$$A \\subseteq B$$]@

The formal definition uses a universal quantifier:

@academic[formula_callout:Subsets
$$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$$]@

Consider $A = \\{2, 4\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. Since both $2$ and $4$ appear in $B$, we have $A \\subseteq B$. However, $\\{2, 6\\} \\not\\subseteq B$ because $6 \\notin B$ — a single missing element breaks the subset relationship.

Two facts hold universally:

- Every set is a subset of itself: $A \\subseteq A$ for any set $A$

- The empty set is a subset of every set: $\\emptyset \\subseteq A$ for any set $A$

The first fact is immediate since every element of $A$ trivially belongs to $A$. The second follows because the empty set contains no elements, so there is no element that could fail to belong to $A$.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Proper Subsets`,
    content: `
A set $A$ is a proper subset of $B$ if $A$ is a subset of $B$ but $A$ is not equal to $B$. This is written:

@academic[formula_callout:Proper Subsets
$$A \\subset B$$]@

Equivalently:

@academic[formula_callout:Proper Subsets
$$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$$]@

The distinction matters: $\\{1, 2\\} \\subseteq \\{1, 2\\}$ is true, but $\\{1, 2\\} \\subset \\{1, 2\\}$ is false because the two sets are equal. For a proper subset, there must exist at least one element in $B$ that does not belong to $A$.

If $A = \\{a, b\\}$ and $B = \\{a, b, c\\}$, then $A \\subset B$ because $c \\in B$ but $c \\notin A$.

`,
  contentAfterRule1: `

However, $\\emptyset \\subset \\emptyset$ is false because $\\emptyset = \\emptyset$.`,
    afterCases: `@academic[punchline:A proper subset must leave out at least one element, so no set is a proper subset of itself.]@
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Superset`,
    content: `
The superset relation is the inverse of the subset relation. If $A \\subseteq B$, then $B$ is a superset of $A$, written:

@academic[formula_callout:Superset
$$B \\supseteq A$$]@

This is read as "$B$ contains $A$" or "$B$ is a superset of $A$." Similarly, if $A \\subset B$, then $B$ is a proper superset of $A$:

@academic[formula_callout:Superset
$$B \\supset A$$]@

The superset notation simply reverses perspective. Whether to write $A \\subseteq B$ or $B \\supseteq A$ depends on which set you want to emphasize. Both statements convey the same relationship.

The standard number sets provide a natural example of superset chains:

@academic[formula_callout:Superset
$$\\mathbb{C} \\supset \\mathbb{R} \\supset \\mathbb{Q} \\supset \\mathbb{Z} \\supset \\mathbb{N}$$]@

Each set properly contains the one to its right: the [complex numbers](!/complex-numbers) contain the reals, which contain the rationals, and so on.

@academic[pitfall,aside:true,width:35%:Reading the superset sign backwards
Writing $\\{1, 2\\} \\supseteq \\{1, 2, 3\\}$ claims that every element of $\\{1, 2, 3\\}$ lies in $\\{1, 2\\}$, which fails at $3$. The open side faces the larger set: $\\{1, 2, 3\\} \\supseteq \\{1, 2\\}$.
[Read more](!#pitfall-reading-the-superset-sign-backwards)]@

Each link in the chain passes the subset test from the first section. Every natural number is an integer, every integer $n$ equals the fraction $\\frac{n}{1}$, and every fraction is a real number, so each set lies inside the set to its left. Each link is proper because the larger set has elements the smaller one lacks: $-1 \\in \\mathbb{Z}$ but $-1 \\notin \\mathbb{N}$, and $\\frac{1}{2} \\in \\mathbb{Q}$ but $\\frac{1}{2} \\notin \\mathbb{Z}$.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Number of Subsets`,
    content: `
A set with $n$ elements has exactly $2^n$ subsets. This count includes both the empty set and the set itself.`,
  contentAfterRule2: `
The reasoning is straightforward: for each element, there are two choices — include it in the subset or exclude it. With $n$ elements, this gives:

@academic[formula_callout:Number of Subsets
$$2 \\times 2 \\times \\cdots \\times 2 = 2^n$$]@

independent choices, yielding $2^n$ distinct subsets.

For proper subsets, we exclude the set itself from the count:

@academic[formula_callout:Number of Proper Subsets
$$\\text{number of proper subsets of } A = 2^{|A|} - 1$$
/set-theory/formulas#number_of_proper_subsets]@

@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

Examples:

- A set with $0$ elements (the empty set) has $2^0 = 1$ subset: itself

- A set with $3$ elements has $2^3 = 8$ subsets and $7$ proper subsets

- A set with $10$ elements has $2^{10} = 1024$ subsets

This counting principle connects directly to the [binomial coefficients](!/probability/combinatorics): the number of subsets of size $k$ from a set of $n$ elements is $\\binom{n}{k}$, and summing over all possible sizes gives:

@academic[formula_callout:Number of Subsets
$$\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$$]@
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Power Set`,
    content: `
The power set of a set $A$, denoted $\\mathcal{P}(A)$ or $2^A$, is the set of all subsets of $A$:

@academic[formula_callout:Power Set
$$\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$$]@

For $A = \\{1, 2\\}$, the power set is:

@academic[formula_callout:Power Set
$$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$$]@

`,
  contentAfterRule3: `

The [cardinality](!/set-theory/cardinality) of the power set follows directly from subset counting:

@academic[formula_callout:Cardinality of Power Set
$$|\\mathcal{P}(A)| = 2^{|A|}$$
/set-theory/formulas#cardinality_of_power_set]@

@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

The power set of the empty set deserves attention:

@academic[formula_callout:Power Set
$$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$$]@

This is not the empty set — it is a set containing one element (the empty set). The distinction matters: $|\\mathcal{P}(\\emptyset)| = 1$, not $0$.

The power set transforms subset relationships into membership relationships: $B \\subseteq A$ if and only if $B \\in \\mathcal{P}(A)$.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the subset formulas of the page on one set of cards. Each card gives the name, the formula and a line on what it says, with a link to the section that explains it, and most cards add a small example.

The first three cards define the relations: subset, proper subset, and superset, which reads the same relation from the larger set, with the chain of number sets as its example. The next three count subsets: all of them by two choices per element, the proper ones by leaving the set itself out, and all of them again by adding up the subsets of each size. The last two define the power set and give its size.`,
    before: ``,
    after: `Two checks settle most questions here. For a containment, take each element of the smaller set and see whether it lands in the larger one. For a count, remember that the empty set and the set itself are both subsets, which is why the total is always a power of two.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again with subsets and power sets. The first four are marked where they happen in the sections above; the fifth, the power set of the empty set, is the case the Power Set section singles out. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads a sign or a definition. $2 \\in B$ but $\\{2\\} \\subseteq B$; the open side of $\\supseteq$ faces the larger set; the empty set is a proper subset of every non-empty set; every element of a power set is a set, so singletons keep their braces; and $\\emptyset$ is a subset of itself, so $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ has one element. Listing the elements, testing a one-element set, or using the count $2^{|A|}$ catches each of them.`,
    link: '',
  },
  notation: {
    title: `Subset and Superset Notation`,
    lead: `Four containment marks, a calligraphic P with an exponent twin, and the double-struck number chain — all met above, gathered here with their reading rules and their one genuine convention war. The reference card below lists the four [containment symbols](!/math-symbols/set-theory) at a glance.`,
    inherited: `$\\in$, $\\varnothing$, the braces and set-builder come from [set theory basics](!/set-theory/basics#2); the counting behind $2^{|A|}$ is [cardinality's](!/set-theory/cardinality) business.`,
    entries: [
      {
        id: 'subset-pair',
        tex: `$\\subseteq$ · $\\subset$`,
        read: `is a subset of; is a proper subset of`,
        means: `Containment with and without the escape clause: $A \\subseteq B$ allows $A = B$, $A \\subset B$ forbids it — the underbar means "or equal", the same bar-job it performs on the [inequality signs](!/algebra/inequalities/linear#notation). **Subsets** and **Proper Subsets** above define both.`,
        cases: `The convention war: many texts — especially older and European ones — write $\\subset$ for any subset and reserve $\\subsetneq$ for proper containment; when it matters, an author's first $\\subset$ deserves a suspicious read.`,
        confusedWith: `Membership. $1 \\in A$ but $\\{1\\} \\subseteq A$ — the [basics page](!/set-theory/basics#2) calls this the subject's most reliable exam error, and it runs both directions.`,
      },
      {
        id: 'superset-pair',
        tex: `$\\supseteq$ · $\\supset$`,
        read: `is a superset of; contains`,
        means: `The same relationships read from the other end: $B \\supseteq A$ says $B$ contains $A$ — one fact, two spellings, mirror-image marks. **Superset** above works the reversal.`,
        cases: `The open side faces the bigger set — the same visual rule inequality signs follow; $A \\subseteq B$ and $B \\supseteq A$ are interchangeable, and writers pick whichever keeps the emphasized set first.`,
        confusedWith: `A different claim. Reversing the glyph does not negate it — the denial of $A \\subseteq B$ is $A \\not\\subseteq B$ with the slash, not $A \\supseteq B$, which asserts containment the other way.`,
      },
      {
        id: 'power-set',
        tex: `$\\mathcal{P}(A)$ · $2^A$`,
        read: `the power set of A; two to the A`,
        means: `The set of all subsets, in calligraphic dress — $\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$, per **Power Set** above. The exponent spelling $2^A$ earns its name from the count: $|\\mathcal{P}(A)| = 2^{|A|}$.`,
        cases: `The bridge identity converts relations: $B \\subseteq A$ exactly when $B \\in \\mathcal{P}(A)$ — containment outside becomes membership inside; $\\mathcal{P}(\\varnothing) = \\{\\varnothing\\}$, one element, not zero.`,
        confusedWith: `A plain capital P. The calligraphic font is load-bearing — $P(A)$ in roman type reads as probability of an event or a polynomial value; the script $\\mathcal{P}$ keeps the power set visually distinct.`,
      },
      {
        id: 'number-chain',
        tex: `$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$`,
        read: `the number systems, each inside the next`,
        means: `The double-struck (blackboard-bold) family: naturals, integers, rationals, reals — reserved letters for the standard number sets, and the containment chain is the family portrait. Chalk invented the double stroke to fake print bold; print then adopted it back.`,
        cases: `The chain extends to $\\mathbb{C}$ at the top — the [complex numbers](!/complex-numbers/basics#notation) own that link — and each letter serves as a standing domain, $n \\in \\mathbb{Z}$, $x \\in \\mathbb{R}$, wherever a variable's habitat needs declaring.`,
        confusedWith: `Ordinary italic letters. $N$, $Z$, $Q$, $R$ are free variables; only the double stroke reserves the letter — handwriting that skips the second stroke silently releases the reservation.`,
      },
    ],
    symbolsHref: `/math-symbols/set-theory`,
    symbolsLabel: `All set theory symbols`,
    parentHref: `/set-theory`,
    parentLabel: `Set Theory`,
  },
  faq: {
    title: `Subsets FAQ`,
  },
};



const introContent = {
  id: "intro",
  title: `Containment and the Power Set`,
  content: `
A subset relationship describes when one [set](!/set-theory) is entirely contained within another. This concept provides the fundamental way to compare sets and establish hierarchies among collections. From subsets emerges the power set — the collection of all possible subsets a given set can produce — which connects directly to [combinatorics](!/probability/combinatorics) and counting principles.
  `,
};


// Six questions. Four that merely restated a section heading were cut; two were
// invented from confusions the notation section names explicitly.
// FAQ pass 2026-10-31: kept the six. Added listing every subset one change at
// a time (Gray fact box under "Number of Subsets"), how many subsets contain
// a given element (side note under the power set diagram) and why the power
// set is written 2^A (notation card). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "What is the difference between a subset and a proper subset?",
    answer: "A subset allows equality, a proper subset does not. A ⊆ B holds when every element of A is in B, including the case A = B. A ⊂ B additionally requires at least one element of B to be missing from A. So {1, 2} ⊆ {1, 2} is true, but {1, 2} ⊂ {1, 2} is false.",
    sectionId: "2"
  },
  obj2: {
    question: "Is the empty set a subset of every set?",
    answer: "Yes. The subset rule asks whether every element of the empty set also belongs to the other set. Since the empty set has no elements, there is nothing that could fail the test, so the condition holds automatically. This is called vacuous truth. It follows that ∅ ⊆ A for every set A, including ∅ itself.",
    sectionId: "1"
  },
  obj3: {
    question: "How many proper subsets does a set have?",
    answer: "A set with n elements has 2ⁿ − 1 proper subsets. The full count of subsets is 2ⁿ, since each element is either included or excluded, and proper subsets exclude only one case: the set itself. A set of 3 elements therefore has 8 subsets and 7 proper subsets. The [subset counting table](!/set-theory/formulas) lists more values.",
    sectionId: "4"
  },
  obj4: {
    question: "What is the power set of the empty set?",
    answer: "It is {∅}, a set containing one element. The power set collects every subset, and the empty set has exactly one subset — itself. So 𝒫(∅) is not empty: its cardinality is 1, not 0. Confusing {∅} with ∅ is the standard error here; one is a box holding an empty box, the other is no box at all.",
    sectionId: "5"
  },
  obj5: {
    question: "What is the difference between ∈ and ⊆?",
    answer: "The first is membership, the second is containment. Write 1 ∈ A when 1 is an element of A, and {1} ⊆ A when the whole set {1} sits inside A. The left side of ∈ is an element; the left side of ⊆ is a set. Mixing them is the most common error in set theory, and it runs in both directions.",
    sectionId: "1"
  },
  obj6: {
    question: "Does ⊂ always mean proper subset?",
    answer: "No. This site and most modern texts use ⊂ for proper containment and ⊆ when equality is allowed. But many older and European authors write ⊂ for any subset and reserve ⊊ for the proper case. The symbol alone is not enough — check how a given text defines it before trusting the distinction. See [all set theory symbols](!/math-symbols/set-theory).",
    sectionId: "2"
  },
  obj7: {
    question: "Can you list all subsets so that each differs from the last by one element?",
    answer: "Yes, for any finite set. List the subsets of $\\{a, b\\}$ as $\\varnothing$, $\\{a\\}$, $\\{a, b\\}$, $\\{b\\}$, then write the same list in reverse with $c$ added: $\\{b, c\\}$, $\\{a, b, c\\}$, $\\{a, c\\}$, $\\{c\\}$. Each step adds or removes a single element, and repeating the trick handles every further element. The order is the Gray code, patented by Frank Gray in 1953.",
    sectionId: "4"
  },
  obj8: {
    question: "How many subsets contain a given element?",
    answer: "Exactly half of them, $2^{n-1}$ out of $2^n$. Once the element is put in, each of the other $n - 1$ elements is still a free in-or-out choice. Equivalently, adding the element to each subset that lacks it pairs the two halves off one to one. In $\\mathcal{P}(\\{a, b, c\\})$, each of $a$, $b$ and $c$ appears in $4$ of the $8$ subsets.",
    sectionId: "5"
  },
  obj9: {
    question: "Why is the power set written $2^A$?",
    answer: "Because of its size. A set with $n$ elements has $2^n$ subsets, one for each run of in-or-out choices, so $|\\mathcal{P}(A)| = 2^{|A|}$ and the exponent spelling records that count. $2^A$ and $\\mathcal{P}(A)$ name the same set. The same spelling carries over to infinite sets: the size of the real line is written $2^{\\aleph_0}$ because it equals the size of $\\mathcal{P}(\\mathbb{N})$, as the [cardinality](!/set-theory/cardinality) page explains.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Subsets and Power Sets",
    "description": "Learn about subsets, proper subsets, supersets, and power sets. Understand subset notation, count subsets with 2ⁿ, and explore the power set concept.",
    "url": "https://www.learnmathclass.com/set-theory/subsets",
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
      "name": "Subsets and Power Sets"
    },
    "teaches": [
      "Definition and notation of subsets",
      "Proper subsets vs subsets",
      "Superset relationship",
      "Counting subsets with 2ⁿ formula",
      "Power set definition and properties"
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
        "name": "Set Theory",
        "item": "https://www.learnmathclass.com/set-theory"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Subsets",
        "item": "https://www.learnmathclass.com/set-theory/subsets"
      }
    ]
  },
}



  // Operation A demonstration unit: frozen tool state + attached explanation
  // panel + tool link, one frame. Rendered as a content-array item.
  const seChoices = {style: { primary: '#2563EB', primaryLight: '#E3ECFD', result: '#B45309', resultFill: '#FDF3E3', text: '#1E3A5F' }, 
    kind: 'choices', elements: ['a', 'b', 'c'],
    svgTitle: 'One in-or-out choice per element builds every subset: 2 \u00d7 2 \u00d7 2 = 8',
  };

  const conceptIntroFigures = {
    candidatesTable: ciCandidatesTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    subset: demoUnitFrame({
      svg: twoSetsVennDiagrams.subsetAinB,
      caption: 'A &#8838; B, frozen',
      text: 'The whole of circle A sits inside circle B &#8212; shaded, because every element of A is already an element of B. Nudge the sets between nested, overlapping, and disjoint configurations on the',
      href: '/set-theory/visual-tools/two-sets-basic-venn',
      linkText: 'two-set Venn explorer',
    }),
    subsetChoices: demoUnitFrame({
      svg: renderSetElementsV3(seChoices),
      caption: 'Three elements, three choices, eight subsets',
      text: 'Each level of the tree settles one element: follow the solid branch to keep it, the dashed branch to leave it out. Every path from the top makes exactly three choices and ends at a different subset &#8212; {a, b, c} when every element is kept, &#8709; when none is. Two ways at each of three levels gives 2 &#215; 2 &#215; 2 = 8 paths, so {a, b, c} has 2&#179; = 8 subsets.',
    }),
    powerSet: demoUnitFrame({
      svg: powerSetExplorerDiagrams['nothing-selected'],
      caption: '&#119979;({a, b, c}), frozen',
      text: 'All eight subsets of {a, b, c} &#8212; the eight elements of its power set &#8212; stacked by size: &#8709; at the bottom, the three singletons, the three pairs, and {a, b, c} at the top. A line joins two subsets when one is the other with a single element added. The row sizes 1, 3, 3, 1 are the binomial coefficients, and they add to 2&#179; = 8. Pick any subset and light up everything below and above it on the',
      href: '/set-theory/visual-tools/power-set',
      linkText: 'power set explorer',
    }),
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'confusing-membership-with-containment', name: `Confusing membership with containment`, errorAt: 1,
        what: `The symbol $\\in$ links an element to a set, and $\\subseteq$ links two sets. The two are swapped: an element is written on the left of $\\subseteq$, or a set is written on the left of $\\in$ as if it were one of the elements.`,
        wrong: [`With $B = \\{1, 2, 3, 4, 5\\}$,`, `The fact that $2$ is in $B$ is written as $2 \\subseteq B$, and the fact that the set $\\{2\\}$ lies inside $B$ is written as $\\{2\\} \\in B$. The second statement is false: the elements of $B$ are the numbers $1$ to $5$, and none of them is the set $\\{2\\}$.`],
        right: [`With $B = \\{1, 2, 3, 4, 5\\}$,`, `The number $2$ is an element, so $2 \\in B$. The set $\\{2\\}$ has one element, $2$, and it belongs to $B$, so $\\{2\\} \\subseteq B$.`],
        why: `Both symbols are read as "is in" in everyday speech, and a one-element set such as $\\{2\\}$ looks almost the same as the element $2$.`,
        check: `List the elements of the set on the right. A statement with $\\in$ is true only if the left side appears in that list; a statement with $\\subseteq$ is true only if every element of the left side does. For $C = \\{1, \\{2\\}\\}$ the two tests give different answers: $\\{2\\} \\in C$ is true, while $\\{2\\} \\subseteq C$ is false because $2 \\notin C$.` },
      { id: 'reading-the-superset-sign-backwards', name: `Reading the superset sign backwards`, errorAt: 0,
        what: `The superset sign $\\supseteq$ is read as "is contained in", so the smaller set is written on its open side. The statement then claims the opposite containment.`,
        wrong: [`$\\{1, 2\\} \\supseteq \\{1, 2, 3\\}$ is written to say that $\\{1, 2\\}$ lies inside $\\{1, 2, 3\\}$. In the same way, $\\mathbb{N} \\supseteq \\mathbb{Z}$ is written for "the natural numbers are among the integers". Both are false: $3 \\notin \\{1, 2\\}$, and $-1 \\in \\mathbb{Z}$ but $-1 \\notin \\mathbb{N}$.`],
        right: [`The open side faces the larger set, so $\\{1, 2, 3\\} \\supseteq \\{1, 2\\}$ and $\\mathbb{Z} \\supseteq \\mathbb{N}$. These say the same as $\\{1, 2\\} \\subseteq \\{1, 2, 3\\}$ and $\\mathbb{N} \\subseteq \\mathbb{Z}$.`],
        why: `$\\subseteq$ and $\\supseteq$ are mirror images, and the readings "contains" and "is contained in" differ only by a few words.`,
        check: `Rewrite $X \\supseteq Y$ as $Y \\subseteq X$ and test each element of $Y$ against $X$. Like the inequality sign in $3 > 2$, the open side of the sign faces the larger side.` },
      { id: 'removing-the-empty-set-from-the-proper-count', name: `Removing the empty set from the proper count`, errorAt: 0,
        what: `A proper subset is taken to mean a subset that is neither empty nor the whole set, so two subsets are removed from $2^n$ instead of one.`,
        wrong: [`$\\{a, b, c\\}$ has $2^3 = 8$ subsets; removing $\\emptyset$ and $\\{a, b, c\\}$ gives $8 - 2 = 6$ proper subsets.`],
        right: [`A proper subset only has to differ from the set. Since $\\emptyset \\subseteq \\{a, b, c\\}$ and $\\emptyset \\neq \\{a, b, c\\}$, the empty set is proper, and only $\\{a, b, c\\}$ itself is removed. The proper subsets are $\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{c\\}$, $\\{a, b\\}$, $\\{a, c\\}$ and $\\{b, c\\}$, which makes $2^3 - 1 = 7$.`],
        why: `The empty set feels like no subset at all, so it is set aside together with the set itself.`,
        check: `Try a one-element set $\\{x\\}$. Its subsets are $\\emptyset$ and $\\{x\\}$, and $\\emptyset \\subset \\{x\\}$, so it has exactly one proper subset. The formula $2^1 - 1 = 1$ agrees; $2^1 - 2 = 0$ does not.` },
      { id: 'leaving-the-braces-off-the-singletons', name: `Leaving the braces off the singletons`, errorAt: 0,
        what: `When a power set is written out, the elements of the original set are listed in place of its one-element subsets.`,
        wrong: [`$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, 1, 2, \\{1, 2\\}\\}$.`],
        right: [`Every element of $\\mathcal{P}(\\{1, 2\\})$ is a subset of $\\{1, 2\\}$. The subsets with one element are $\\{1\\}$ and $\\{2\\}$, so $\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$.`],
        why: `The outer braces of the power set seem to be enough, and $1$ and $\\{1\\}$ look almost alike.`,
        check: `For each entry $S$ in the list, ask whether $S \\subseteq A$ makes sense and is true; that is exactly the condition for $S \\in \\mathcal{P}(A)$. Apart from $\\emptyset$, every entry of a written-out power set starts with its own brace.` },
      { id: 'taking-the-power-set-of-the-empty-set-to-be-empty', name: `Taking the power set of the empty set to be empty`, errorAt: 0,
        what: `The empty set has no elements, so its power set is taken to have none either.`,
        wrong: [`$\\mathcal{P}(\\emptyset) = \\emptyset$, so $|\\mathcal{P}(\\emptyset)| = 0$.`],
        right: [`$\\emptyset \\subseteq \\emptyset$, so the empty set is a subset of itself and therefore an element of its power set: $\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$, with $|\\mathcal{P}(\\emptyset)| = 1$.`],
        why: `$\\{\\emptyset\\}$ and $\\emptyset$ look alike, and "nothing in, nothing out" sounds reasonable.`,
        check: `Use the count $|\\mathcal{P}(A)| = 2^{|A|}$. With $|A| = 0$ it gives $2^0 = 1$, not $0$. A power set is never empty, since $\\emptyset$ is always one of its elements.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Subset', formula: '$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$', example: '$\\{2, 4\\} \\subseteq \\{1, 2, 3, 4, 5\\}$',
        text: 'Every element of $A$ is also in $B$. Every set is a subset of itself, and $\\emptyset \\subseteq A$ for any set, as [subsets](!#1) explains.' },
      { name: 'Proper subset', formula: '$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$', example: '$\\{a, b\\} \\subset \\{a, b, c\\}$',
        text: 'A subset that leaves out at least one element of $B$, so no set is a proper subset of itself ([proper subsets](!#2)).' },
      { name: 'Superset', formula: '$B \\supseteq A$', example: '$\\mathbb{C} \\supset \\mathbb{R} \\supset \\mathbb{Q} \\supset \\mathbb{Z} \\supset \\mathbb{N}$',
        text: 'The same relation as $A \\subseteq B$, read from the larger set; $B \\supset A$ is the proper version ([superset](!#3)).' },
      { name: 'Number of subsets', formula: '$2 \\times 2 \\times \\cdots \\times 2 = 2^n$', example: 'a set with $3$ elements has $2^3 = 8$ subsets',
        text: 'Each of the $n$ elements is either in or out, two choices each, as [number of subsets](!#4) counts; the empty set and the set itself are included.' },
      { name: 'Number of proper subsets', formula: '$2^{|A|} - 1$', example: 'a set with $3$ elements has $7$ proper subsets',
        text: 'All the subsets except $A$ itself, from [number of subsets](!#4).' },
      { name: 'Subsets by size', formula: '$\\displaystyle \\sum_{k=0}^{n} \\binom{n}{k} = 2^n$',
        text: 'There are $\\binom{n}{k}$ subsets of size $k$, and adding them over every size gives the same total ([number of subsets](!#4)).' },
      { name: 'Power set', formula: '$\\mathcal{P}(A) = \\{S : S \\subseteq A\\}$', example: '$\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$',
        text: 'The set of all subsets of $A$, also written $2^A$; $B \\subseteq A$ exactly when $B \\in \\mathcal{P}(A)$, as [power set](!#5) shows.' },
      { name: 'Size of the power set', formula: '$|\\mathcal{P}(A)| = 2^{|A|}$', example: '$\\mathcal{P}(\\emptyset) = \\{\\emptyset\\}$ has one element',
        text: 'Subset counting in the language of cardinality, from [power set](!#5).' },
    ],
  };

  // SpecialCases 2026-11-09: "Where a subset is not proper" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'Definition', text: '$A \\subset B \\iff (A \\subseteq B) \\land (A \\neq B)$' },
    cases: [
      { when: '$A = B$', tag: 'not proper', tone: 'warn', rule: '$\\{1, 2\\} \\subset \\{1, 2\\}$ is false', examples: 'while $\\{1, 2\\} \\subseteq \\{1, 2\\}$ is true',
        why: 'The two sets are equal.',
        more: 'For a proper subset, there must exist at least one element in $B$ that does not belong to $A$.' },
      { when: '$\\emptyset$ and a non-empty $A$', tag: 'always proper', rule: '$\\emptyset \\subset A$',
        why: 'Since $\\emptyset \\subseteq A$ and $\\emptyset \\neq A$.' },
      { when: '$\\emptyset$ and $\\emptyset$', tag: 'not proper', tone: 'warn', rule: '$\\emptyset \\subset \\emptyset$ is false',
        why: 'Because $\\emptyset = \\emptyset$.' },
    ],
  };

  return {
  props: {
    pageTheorems,
    specialCasesData,
    formulaSummaryData,
    pitfallData,
    sectionsContent,
    introContent,
    obj4Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Subsets and Power Sets: Notation, Counting & Examples | Learn Math Class",
      description: "Learn about subsets, proper subsets, supersets, and power sets. Understand subset notation, count subsets with 2ⁿ, and explore the power set concept.",
      keywords: keyWords.join(", "),
      url: "/set-theory/subsets",
      name: "Subsets and Power Sets"
    },
  }
}
   }


const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function SubsetsPage({ pageTheorems,  specialCasesData, formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj4Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Five sets, compared with B = {1, 2, 3, 4, 5}: which of them sit inside B?`,
        content: [
          `Some look obviously inside $B$, some obviously not, and two are odd cases — one is $B$ itself and one has no elements at all. Before naming the relationship, list them.`,
          ciTable('candidatesTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Checked element by element, three pass and two fail.`,
        content: [
          `Take each candidate and ask, for each of its elements, whether it belongs to $B$.`,
          ciTable('sortTable'),
          `$\\{2, 4\\}$, $B$ itself and $\\emptyset$ pass; $\\{2, 6\\}$ and $\\{0, 1\\}$ fail.`,
        ],
      },
      {
        id: 'fault',
        lead: `A candidate fails at one element, and the surprising passes fail nowhere.`,
        content: [
          `Consider $A = \\{2, 4\\}$ and $B = \\{1, 2, 3, 4, 5\\}$. Since both $2$ and $4$ appear in $B$, we have $A \\subseteq B$. However, $\\{2, 6\\} \\not\\subseteq B$ because $6 \\notin B$ — a single missing element breaks the subset relationship. The same goes for $\\{0, 1\\}$: having $1$ in common with $B$ does not help, because $0$ is missing. The two passes that look odd are the near-misses worth understanding:`,
          `- Every set is a subset of itself: $A \\subseteq A$ for any set $A$

- The empty set is a subset of every set: $\\emptyset \\subseteq A$ for any set $A$`,
          `The first fact is immediate since every element of $A$ trivially belongs to $A$. The second follows because the empty set contains no elements, so there is no element that could fail to belong to $A$.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: every element of the candidate must also be an element of B.`,
        content: [
          `Not most elements, not the important ones — every one. A single element outside $B$ is enough to fail, and a set with no elements has nothing that could fail. Drawn as circles, passing means one circle lies entirely inside the other.`,
          <div key={'unit-subset'} dangerouslySetInnerHTML={{ __html: demoUnits.subset }} />,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A set $A$ is a [subset](!/set-theory/definitions#subset) of a set $B$ if every element of $A$ is also an element of $B$. This relationship is written:`,
        formula: [
          `@academic[formula_callout:Subsets
$$A \\subseteq B$$]@`,
          `@academic[formula_callout:Subsets
$$A \\subseteq B \\iff \\forall x\\,(x \\in A \\Rightarrow x \\in B)$$]@`,
        ],
        footer: `So $\\{2, 4\\} \\subseteq B$, $B \\subseteq B$ and $\\emptyset \\subseteq B$, while $\\{2, 6\\} \\not\\subseteq B$.`,
      },
      {
        id: 'kind',
        lead: `Being a subset is a relation between two sets: a statement that is true or false.`,
        content: `@academic[pitfall,aside:true,width:35%:Confusing membership with containment
Writing $2 \\subseteq B$ puts a number where a set must stand, and $\\{2\\} \\in B$ is false, since no element of $B = \\{1, 2, 3, 4, 5\\}$ is a set. The element claim is $2 \\in B$; the set claim is $\\{2\\} \\subseteq B$.
[Read more](!#pitfall-confusing-membership-with-containment)]@

$A \\subseteq B$ is not a new set and not a number; it is a claim about two given sets, and it is either true or false. Order matters: $\\{2, 4\\} \\subseteq B$ is true, but $B \\subseteq \\{2, 4\\}$ is false.

The claim is checked the way the candidates above were: take the set on the left and test each of its elements against the set on the right. With $B = \\{1, 2, 3, 4, 5\\}$, the claims $\\{1, 3\\} \\subseteq B$ and $\\{5\\} \\subseteq B$ pass this test, while $\\{5, 6\\} \\subseteq B$ fails at $6$.`,
      },
      {
        id: 'caveat',
        lead: `A rejected candidate usually contains a subset that passes.`,
        content: `$\\{2, 6\\}$ is not a subset of $B$, but drop the offending $6$ and what is left, $\\{2\\}$, is. In general, the part of any set that lies inside $B$ — its [intersection](!/set-theory/operations) with $B$ — is always a subset of $B$. Failing is never a verdict on the whole set, only on the elements that stray outside.`,
      },
      {
        id: 'exit',
        content: [
          `Containment is the relation the rest of this page builds on — proper subsets sharpen it, supersets reverse it, and the power set collects every way it can happen.`,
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
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          <Theorem key={'thm-subset-properties'} id="subset-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-empty-set-and-universal-bounds'} id="empty-set-and-universal-bounds" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to check whether one set is a subset of another](!/set-theory/methods/subset-check) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-empty-set-proper-subset'} id="empty-set-proper-subset" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'special-cases-proper-subset-edge-cases'}
            id="proper-subset-edge-cases"
            title="Where a subset is not proper"
            source="/set-theory/subsets"
            related={false}
            before={"One row per special case of the proper-subset test. Click the first row for the full condition."}
            after={"The empty set is a proper subset of every non-empty set, and fails only against itself, the one set it equals."}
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
        ]
    },

    // obj4: prose + subset-count data aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-number-of-subsets'} id="number-of-subsets" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <div key={'unit-subsetChoices'} dangerouslySetInnerHTML={{ __html: demoUnits.subsetChoices }} />,
          `Adding one more element doubles the tree, which is why the count doubles with every element: $2^{n+1} = 2 \\cdot 2^n$.`,
          `
The doubling can also be followed in a written list. Take the four subsets of $\\{a, b\\}$ in the order $\\emptyset$, $\\{a\\}$, $\\{a, b\\}$, $\\{b\\}$, and write the list out twice: once as it stands, and once with $c$ added to every subset. The first copy holds the four subsets of $\\{a, b, c\\}$ that leave out $c$, the second copy holds the four that contain $c$, and together the two copies hold all eight. A fourth element doubles the list to sixteen subsets in the same way, and every further element doubles it again.`,
          <DiagramFrame
            key={'feature-matrix-subsets-number-subsets-matrix'}
            id="subsets-number-subsets-matrix"
            title="Number of Subsets"
            source="/set-theory/subsets"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@academic[pitfall,aside:true,width:35%:Removing the empty set from the proper count
Removing $\\emptyset$ as well as the set itself gives $2^3 - 2 = 6$ proper subsets of $\\{a, b, c\\}$. Since $\\emptyset \\subseteq \\{a, b, c\\}$ and $\\emptyset \\neq \\{a, b, c\\}$, the empty set is proper, and the count is $2^3 - 1 = 7$.
[Read more](!#pitfall-removing-the-empty-set-from-the-proper-count)]@

The two columns of the table differ by exactly $1$ in every row, because a set has only one subset that is equal to it: the set itself. The first row follows the same pattern. The empty set has a single subset, $\\emptyset$, and that subset is the set itself, so the empty set has $2^0 - 1 = 0$ proper subsets. Further down, the gap stays at $1$ while the counts double, from $32$ and $31$ at $n = 5$ to $1024$ and $1023$ at $n = 10$.`,
          `@academic[punchline:Each element is a separate in-or-out choice, so every new element doubles the number of subsets.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to count subsets](!/set-theory/methods/count-subsets) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-power-set-contains-empty-and-whole'} id="power-set-contains-empty-and-whole" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
          <div key={'unit-powerSet'} dangerouslySetInnerHTML={{ __html: demoUnits.powerSet }} />,
          `Every node in that diagram is a subset of $A$ and an element of $\\mathcal{P}(A)$ at once — the power set turns containment into membership.`,
          `@academic[pitfall,aside:true,width:35%:Leaving the braces off the singletons
Writing $\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, 1, 2, \\{1, 2\\}\\}$ lists the elements $1$ and $2$, which are not subsets of $\\{1, 2\\}$. Every element of a power set is a set: $\\mathcal{P}(\\{1, 2\\}) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$.
[Read more](!#pitfall-leaving-the-braces-off-the-singletons)]@

The eight subsets in the diagram are $\\emptyset$, $\\{a\\}$, $\\{b\\}$, $\\{c\\}$, $\\{a, b\\}$, $\\{a, c\\}$, $\\{b, c\\}$ and $\\{a, b, c\\}$. Written between one outer pair of braces, these eight sets make up $\\mathcal{P}(\\{a, b, c\\})$, so the power set has $8$ elements even though $\\{a, b, c\\}$ itself has only $3$. Each of the letters $a$, $b$ and $c$ appears in four of the eight subsets, one for every choice made about the other two letters.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to list the power set of a set](!/set-theory/methods/power-set) →@`,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="subset-formula-summary"
            title="Subset and power set formulas"
            source="/set-theory/subsets"
            related={{ href: '/set-theory/formulas', label: 'All set theory formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="subset-pitfalls"
            title="Common pitfalls with subsets"
            source="/set-theory/subsets"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj6: NEW capstone — subset/superset notation reference card
    {
        id:'6',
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
            sheet={setTheoryNotationSheet}
            current={'/set-theory/subsets'}
          />,
          <DiagramFrame
            key={'feature-matrix-subsets-subset-superset-notation-matrix'}
            id="subsets-subset-superset-notation-matrix"
            title="Subset and Superset Notation"
            source="/set-theory/subsets"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    // {
    //     id:'7',
    //     title:sectionsContent.obj7.title,
    //     link:sectionsContent.obj7.link,
    //     content:[
    //       sectionsContent.obj7.content,
    //     ]
    // },
    // {
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
    // {
    //     id:'9',
    //     title:sectionsContent.obj9.title,
    //     link:sectionsContent.obj9.link,
    //     content:[
    //       sectionsContent.obj9.content,
    //     ]
    // },
    // {
    //     id:'10',
    //     title:sectionsContent.obj10.title,
    //     link:sectionsContent.obj10.link,
    //     content:[
    //       sectionsContent.obj10.content,
    //     ]
    // },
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
   {/* <Head>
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
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": seoData.name,
        "description": seoData.description,
        "keywords": seoData.keywords,
        "url": `https://www.learnmathclass.com${seoData.url}`,
        "dateModified": new Date().toISOString(),
        "inLanguage": "en-US",
        "mainEntity": {
          "@type": "Article",
          "name": seoData.name,
          "dateModified": new Date().toISOString(),
          "author": {
            "@type": "Organization",
            "name": "Learn Math Class"
          }
        }
      })
    }}
  />
</Head> */}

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Subsets</h1>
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
    <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   />
   <br/>
   <br/>
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}