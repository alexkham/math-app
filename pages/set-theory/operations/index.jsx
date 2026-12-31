
// // import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// // import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// // import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// // import Sections from '@/app/components/page-components/section/Sections'
// // import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// // import React from 'react'
// // import '../../pages.css'
// // import Head from 'next/head'
// // import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// // import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// // import { tableHeaders } from '@/app/styles/theme'
// // import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
// // import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'


// // export async function getStaticProps(){
// // const keyWords = [
// //   "set operations",
// //   "union of sets",
// //   "intersection of sets",
// //   "set complement",
// //   "set difference",
// //   "symmetric difference",
// //   "A union B",
// //   "A intersection B",
// //   "disjoint sets",
// //   "set notation",
// //   "combining sets",
// //   "set theory operations",
// //   "union intersection complement",
// //   "set minus"
// // ]
// //   // •

// // //   \u2022 First item
// // // \u2022 Second item

  
// // // <hr style="border-width:1px;"></hr>

// // // <hr style="color:blue;" />

// // // <hr style="border-color:#3498db; border-width:1px;" />



// // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@

 
// // // <div key={'notation-normal'} style={{background: 'linear-gradient(to right, #f1f5f9 0%, #e2e8f0 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #94a3b8',transform:'scale(0.9)'}}>
// //         //     {processContent(sectionsContent.normal.notation)}
// //         // </div>,


// // //   <div key={'parameters-normal'} style={{background: 'linear-gradient(to right, #f8fafc 0%, #f1f5f9 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #cbd5e1',transform:'scale(0.9)'}}>
// // //     {processContent(sectionsContent.normal.parameters)}
// // // </div>,
        
// // //  <div key={'pmf-geometric'} style={{background: 'linear-gradient(to right, #eff6ff 0%, #dbeafe 100%)', padding: '20px', margin: '16px 0', borderRadius: '8px', border: '2px solid #60a5fa',transform:'scale(0.9)'}}>
// // //                   {processContent(sectionsContent.obj4.content)}
// // //                   </div>,


// // //  <div key={'dist'} style={{
// // //                     textAlign: 'center',
// // //                     transform: 'scale(0.98)',
// // //                     transformOrigin: 'center',
// // //                     marginTop:'50px',
// // //                     marginLeft:'-150px'
// // //                   }} dangerouslySetInnerHTML={{ 
// // //                     __html:   sectionContent.distributions.svg,
// // //                   }} />

// //   const linkStyle = 'color: inherit; text-decoration: underline;'

// //   // ---------- TABLES ----------

// //   // obj6 — summary: capstone of all five operations
// //   // Worked examples use the uniform setup A = {1, 2, 3}, B = {3, 4, 5}, U = {1, 2, 3, 4, 5}
// //   const summaryTable = `
// // <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
// //   <thead>
// //     <tr>
// //       <th style="${tableHeaders.summary}">Operation</th>
// //       <th style="${tableHeaders.summary}">Notation</th>
// //       <th style="${tableHeaders.summary}">Elements that...</th>
// //       <th style="${tableHeaders.summary}">Result on A = {1, 2, 3}, &nbsp;B = {3, 4, 5}, &nbsp;U = {1, ..., 5}</th>
// //       <th style="${tableHeaders.summary}">Key properties</th>
// //     </tr>
// //   </thead>
// //   <tbody>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to A or B &nbsp;(inclusive or)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, 4, 5}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = ∅</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to both A and B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = U; &nbsp;empty if A, B disjoint</td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> &nbsp;(also A&apos;, &nbsp;<span style="text-decoration: overline;">A</span>, &nbsp;or U \\ A)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in U but not in A &nbsp;(unary operation)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> = {4, 5}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A<sup>c</sup>)<sup>c</sup> = A; &nbsp;A ∪ A<sup>c</sup> = U; &nbsp;A ∩ A<sup>c</sup> = ∅</td>
// //     </tr>
// //     <tr>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B &nbsp;(also A − B)</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in A but not in B</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B = {1, 2}; &nbsp;B \\ A = {4, 5}</td>
// //       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT commutative; &nbsp;A \\ B = A ∩ B<sup>c</sup></td>
// //     </tr>
// //     <tr style="background: #f8f9fa;">
// //       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
// //       <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
// //       <td style="padding: 12px 15px; color: #34495e;">are in exactly one of A or B</td>
// //       <td style="padding: 12px 15px; color: #34495e;">{1, 2, 4, 5}</td>
// //       <td style="padding: 12px 15px; color: #34495e;">commutative, associative; &nbsp;identity = ∅; &nbsp;A △ A = ∅</td>
// //     </tr>
// //   </tbody>
// // </table>
// // `

// // //   const sectionsContent = {
// // //     obj0: {
// // //   title: `Key Terms`,
// // //   content: `
// // // - [Union](!/set-theory/definitions#union) — elements in at least one of the sets
// // // - [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
// // // - [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
// // // - [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
// // // - [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
// // // - [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
// // // - [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

// // // `,
// // //   before: ``,
// // //   after: `
// // // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
// // //   link: '',
// // // },
// // //   obj1: {
// // //     title: `Union`,
// // //     content: `
// // // The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

// // // $$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$

// // // The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // // $$A \\cup B = \\{1, 2, 3, 4, 5\\}$$

// // // The element $3$ appears in both sets but is listed only once in the union.

// // // Union is commutative and associative:

// // // $$A \\cup B = B \\cup A$$

// // // $$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$

// // // For multiple sets, the union extends naturally:

// // // $$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$

// // // This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj2: {
// // //     title: `Intersection`,
// // //     content: `
// // // The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

// // // $$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$

// // // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // // $$A \\cap B = \\{3\\}$$

// // // When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

// // // $$A \\cap B = \\emptyset$$

// // // Intersection is commutative and associative:

// // // $$A \\cap B = B \\cap A$$

// // // $$(A \\cap B) \\cap C = A \\cap (B \\cap C)$$

// // // For multiple sets:

// // // $$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$

// // // This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj3: {
// // //     title: `Complement`,
// // //     content: `
// // // The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

// // // $$A^c = \\{x \\in U : x \\notin A\\}$$

// // // Alternative notations include $A'$ and $\\overline{A}$.

// // // If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

// // // $$A^c = \\{3, 4, 5\\}$$

// // // The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

// // // Taking the complement twice returns the original set:

// // // $$(A^c)^c = A$$

// // // Two additional facts hold for any set $A$:

// // // $$A \\cup A^c = U$$

// // // $$A \\cap A^c = \\emptyset$$

// // // Every element either belongs to $A$ or to its complement, but not to both.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj4: {
// // //     title: `Set Difference`,
// // //     content: `
// // // The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

// // // $$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$

// // // If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

// // // $$A \\setminus B = \\{1, 2\\}$$

// // // $$B \\setminus A = \\{5\\}$$

// // // Unlike union and intersection, set difference is not commutative — the order of $A$ and $B$ matters.

// // // Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:

// // // $$A \\setminus B = A \\cap B^c$$

// // // This expresses difference as an intersection with a complement.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj5: {
// // //     title: `Symmetric Difference`,
// // //     content: `
// // // The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

// // // $$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$

// // // An equivalent definition uses union and intersection:

// // // $$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$$

// // // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // // $$A \\triangle B = \\{1, 2, 4, 5\\}$$

// // // The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

// // // Symmetric difference is commutative and associative:

// // // $$A \\triangle B = B \\triangle A$$

// // // $$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$$

// // // The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // //   obj6: {
// // //     title: `Summary: All Five Operations at a Glance`,
// // //     content: `
// // // The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its notation, its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
// // //     `,
// // //     before: ``,
// // //     after: ``,
// // //     link: '',
// // //   },
// // // };


// // // ---------- SECTIONS ----------

// // const sectionsContent = {
// //   obj0: {
// //     title: `Key Terms`,
// //     content: `
// // - [Union](!/set-theory/definitions#union) — elements in at least one of the sets
// // - [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
// // - [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
// // - [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
// // - [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
// // - [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
// // - [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

// // `,
// //     before: ``,
// //     after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
// //     link: '',
// //   },
// //   obj1: {
// //     title: `Union`,
// //     content: `
// // The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

// // $$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$

// // The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\cup B = \\{1, 2, 3, 4, 5\\}$$

// // The element $3$ appears in both sets but is listed only once in the union.

// // Union is commutative and associative:

// // $$A \\cup B = B \\cup A$$

// // $$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$

// // For multiple sets, the union extends naturally:

// // $$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$

// // This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Intersection`,
// //     content: `
// // The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

// // $$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$

// // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\cap B = \\{3\\}$$

// // When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

// // $$A \\cap B = \\emptyset$$

// // Intersection is commutative and associative:

// // $$A \\cap B = B \\cap A$$

// // $$(A \\cap B) \\cap C = A \\cap (B \\cap C)$$

// // For multiple sets:

// // $$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$

// // This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Complement`,
// //     content: `
// // The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

// // $$A^c = \\{x \\in U : x \\notin A\\}$$

// // Alternative notations include $A'$ and $\\overline{A}$.

// // If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

// // $$A^c = \\{3, 4, 5\\}$$

// // The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

// // Taking the complement twice returns the original set:

// // $$(A^c)^c = A$$

// // Two additional facts hold for any set $A$:

// // $$A \\cup A^c = U$$

// // $$A \\cap A^c = \\emptyset$$

// // Every element either belongs to $A$ or to its complement, but not to both.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Set Difference`,
// //     content: `
// // The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

// // $$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$

// // If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\setminus B = \\{1, 2\\}$$

// // $$B \\setminus A = \\{5\\}$$

// // Unlike union and intersection, set difference is not commutative — the order of $A$ and $B$ matters.

// // Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:

// // @academic[formula_callout:Difference as Intersection with Complement
// // $$A \\setminus B = A \\cap B^c$$
// // /set-theory/formulas#difference_as_intersection_with_complement]@

// // @academic[formulas_link:Browse all set theory formulas
// // /set-theory/formulas]@

// // This expresses difference as an intersection with a complement.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Symmetric Difference`,
// //     content: `
// // The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

// // $$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$

// // An equivalent definition uses union and intersection:

// // @academic[formula_callout:Symmetric Difference - Union Minus Intersection
// // $$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$$
// // /set-theory/formulas#symmetric_difference_-_union_minus_intersection]@

// // @academic[formulas_link:Browse all set theory formulas
// // /set-theory/formulas]@

// // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\triangle B = \\{1, 2, 4, 5\\}$$

// // The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

// // Symmetric difference is commutative and associative:

// // $$A \\triangle B = B \\triangle A$$

// // $$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$$

// // The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },

// //   notation: {
// //     title: `Set Operation Notation`,
// //     lead: `Five operations, six marks, and more glyph collisions than any other page in the section: the cup and cap, a complement with three spellings, two ways to subtract sets, and a triangle already working three other jobs elsewhere.`,
// //     inherited: `The braces, set-builder bar, $\\in$ and $\\varnothing$ inside every definition come from [set theory basics](!/set-theory/basics#2); the containment marks from the [subsets page](!/set-theory/subsets).`,
// //     entries: [
// //       {
// //         id: 'cup-cap',
// //         tex: `$\\cup$ · $\\cap$`,
// //         read: `union; intersection`,
// //         means: `The cup collects, the cap filters: $A \\cup B$ holds members of either set, $A \\cap B$ only members of both — **Union** and **Intersection** above. The cup opens upward "to hold everything", the standard hook for keeping them apart.`,
// //         cases: `Chains of sets grow the marks into big operators with index bounds — $\\bigcup_{i=1}^{n} A_i$, the same enlarging habit $\\Sigma$ has; the shapes deliberately mirror logic's or ($\\vee$) and and ($\\wedge$), catalogued with the [logic symbols](!/math-symbols/math-logic).`,
// //         confusedWith: `Each other, by rotation. A flipped glance swaps "either" for "both" — and a domain built with $\\cap$ by reflex is usually empty, the error [domain notation](!/functions/domain#2) warns about from the other side.`,
// //       },
// //       {
// //         id: 'complement-three',
// //         tex: `$A^c$ · $A'$ · $\\overline{A}$`,
// //         read: `the complement of A`,
// //         means: `One operation, three spellings: the superscript $c$ (this site's choice), the prime, and the overbar — all meaning "everything in $U$ that is not in $A$", as **Complement** above defines. The mark is meaningless until the universal set is fixed.`,
// //         cases: `This site's interactive explorers use the prime form $A'$ — expect both when moving between pages; the overbar dominates probability, where complements of events are everywhere.`,
// //         confusedWith: `The other bars and primes. $\\overline{A}$ shares its stroke with the [complex conjugate](!/complex-numbers/complex-conjugate#notation) and the sample mean; $A'$ with the [derivative prime](!/calculus/derivatives/function#notation) — the object under the mark (a set) is the only tell.`,
// //       },
// //       {
// //         id: 'setminus',
// //         tex: `$A \\setminus B$`,
// //         read: `A minus B; the difference of A and B`,
// //         means: `Subtraction for sets: everything in $A$ that is not in $B$ — **Set Difference** above. The backslash is the set-specific spelling; $A - B$ borrows the arithmetic minus for the same job.`,
// //         cases: `Order matters — $A \\setminus B \\neq B \\setminus A$ in general; against a universal set the difference becomes complement, $U \\setminus B = B^c$, and [domain notation](!/functions/domain#2) writes "all reals except 2" as $\\mathbb{R} \\setminus \\{2\\}$ with exactly this mark.`,
// //         confusedWith: `The division slash. $\\setminus$ leans backward, $/$ forward — and unlike numeric subtraction, removing elements never produces "negative" members: subtracting what is not there does nothing.`,
// //       },
// //       {
// //         id: 'symmetric-triangle',
// //         tex: `$A \\triangle B$`,
// //         read: `the symmetric difference of A and B`,
// //         means: `The either-but-not-both operation: $A \\triangle B$ keeps elements of exactly one set — the shared members drop out, as **Symmetric Difference** above shows. Logic knows the pattern as exclusive or.`,
// //         cases: `Two equivalent spellings mirror the two definitions: $(A \\setminus B) \\cup (B \\setminus A)$ and $(A \\cup B) \\setminus (A \\cap B)$ — one collects the private parts, the other removes the shared core.`,
// //         sameGlyphElsewhere: `The triangle's fourth job: $\\Delta$ already means [increment](!/calculus/derivatives/differentials#notation) in calculus, the [discriminant](!/algebra/equations/quadratic#notation) in algebra, and the determinant in older linear-algebra texts — between two sets it is an operator, not a quantity.`,
// //       },
// //     ],
// //     symbolsHref: `/math-symbols/set-theory`,
// //     symbolsLabel: `All set theory symbols`,
// //     parentHref: `/set-theory`,
// //     parentLabel: `Set Theory`,
// //   },
// //   obj6: {
// //     title: `Summary: All Five Operations at a Glance`,
// //     content: `
// // The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its [notation](!/math-symbols/set-theory), its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };


// // const introContent = {
// //   id: "intro",
// //   title: `Combining and Manipulating Sets`,
// //   content: `
// // Set operations combine [sets](!/set-theory) to form new sets. These operations — union, intersection, complement, difference, and symmetric difference — provide the tools for manipulating collections and form the basis for the algebraic [rules](!/set-theory/rules) that govern set theory. Visualizing these operations through [Venn diagrams](!/set-theory/venn-diagrams) makes their behavior immediately clear.
// //   `,
// // };


// // const faqQuestions = {
// //   obj1: {
// //     question: "What is the union of two sets?",
// //     answer: "The union A ∪ B contains all elements belonging to A or B or both. It uses inclusive 'or' — elements in both sets appear once. Union is commutative and associative.",
// //     sectionId: "1"
// //   },
// //   obj2: {
// //     question: "What is the intersection of two sets?",
// //     answer: "The intersection A ∩ B contains only elements belonging to both A and B. If A ∩ B = ∅, the sets are disjoint. Intersection is commutative and associative.",
// //     sectionId: "2"
// //   },
// //   obj3: {
// //     question: "What is the complement of a set?",
// //     answer: "The complement Aᶜ contains all elements in the universal set U that are not in A. Taking the complement twice returns the original set: (Aᶜ)ᶜ = A.",
// //     sectionId: "3"
// //   },
// //   obj4: {
// //     question: "What is set difference?",
// //     answer: "The set difference A \\ B contains elements in A but not in B. Unlike union and intersection, set difference is not commutative — A \\ B ≠ B \\ A in general.",
// //     sectionId: "4"
// //   },
// //   obj5: {
// //     question: "What is symmetric difference?",
// //     answer: "The symmetric difference A △ B contains elements in exactly one of the two sets — either A or B, but not both. It equals (A \\ B) ∪ (B \\ A).",
// //     sectionId: "5"
// //   },
// //   obj6: {
// //     question: "What does disjoint mean for sets?",
// //     answer: "Two sets are disjoint when they have no elements in common — their intersection is the empty set: A ∩ B = ∅.",
// //     sectionId: "2"
// //   },
// //   obj7: {
// //     question: "How does set difference relate to complement?",
// //     answer: "Set difference can be expressed using complement: A \\ B = A ∩ Bᶜ. The complement Bᶜ equals U \\ B where U is the universal set.",
// //     sectionId: "4"
// //   },
// //   obj8: {
// //     question: "Is union commutative?",
// //     answer: "Yes. A ∪ B = B ∪ A for any sets A and B. Union is also associative: (A ∪ B) ∪ C = A ∪ (B ∪ C).",
// //     sectionId: "1"
// //   },
// //   obj9: {
// //     question: "What is A ∩ Aᶜ?",
// //     answer: "A ∩ Aᶜ = ∅. No element can belong to both A and its complement simultaneously. Similarly, A ∪ Aᶜ = U (the universal set).",
// //     sectionId: "3"
// //   },
// //   obj10: {
// //     question: "What is the symmetric difference of a set with itself?",
// //     answer: "A △ A = ∅. Since symmetric difference includes elements in exactly one set, there are no elements in A but not A. Also, A △ ∅ = A.",
// //     sectionId: "5"
// //   }
// // }

// // const schemas = {
// //   learningResource: {
// //     "@context": "https://schema.org",
// //     "@type": "LearningResource",
// //     "name": "Set Operations",
// //     "description": "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
// //     "url": "https://www.learnmathclass.com/set-theory/operations",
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
// //       "name": "Set Operations"
// //     },
// //     "teaches": [
// //       "Union of sets",
// //       "Intersection of sets",
// //       "Complement relative to universal set",
// //       "Set difference",
// //       "Symmetric difference"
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
// //         "name": "Set Theory",
// //         "item": "https://www.learnmathclass.com/set-theory"
// //       },
// //       {
// //         "@type": "ListItem",
// //         "position": 3,
// //         "name": "Operations",
// //         "item": "https://www.learnmathclass.com/set-theory/operations"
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





 


// //   // Operation A demonstration units: frozen tool state + attached explanation
// //   // panel + tool link, one frame. Rendered as content-array items.
// //   const VENN_TOOL = '/set-theory/visual-tools/two-sets-basic-venn';
// //   const demoUnits = {
// //     union: demoUnitFrame({
// //       svg: twoSetsVennDiagrams.union,
// //       caption: 'A &#8746; B, frozen',
// //       text: 'Both circles shaded as one region: every element of A, of B, or of both &#8212; the inclusive &#8220;or&#8221; made visible. Watch the union highlight for sets you configure yourself on the',
// //       href: VENN_TOOL,
// //       linkText: 'two-set Venn explorer',
// //     }),
// //     intersection: demoUnitFrame({
// //       svg: twoSetsVennDiagrams.intersection,
// //       caption: 'A &#8745; B, frozen',
// //       text: 'Only the lens where the circles overlap is shaded &#8212; the elements A and B share. Switch to disjoint sets and watch this region empty out on the',
// //       href: VENN_TOOL,
// //       linkText: 'two-set Venn explorer',
// //     }),
// //     complement: demoUnitFrame({
// //       svg: twoSetsVennDiagrams.complementA,
// //       caption: 'A&#8242;, frozen',
// //       text: 'Everything inside the universe U except circle A is shaded &#8212; the complement drawn against its reference set. Flip between A&#8242;, B&#8242;, and the De Morgan combinations on the',
// //       href: VENN_TOOL,
// //       linkText: 'two-set Venn explorer',
// //     }),
// //     difference: demoUnitFrame({
// //       svg: twoSetsVennDiagrams.differenceAB,
// //       caption: 'A &#8726; B, frozen',
// //       text: 'Only the crescent of A lying outside B is shaded: the elements of A that are not in B. Compare it with B &#8726; A &#8212; the opposite crescent &#8212; on the',
// //       href: VENN_TOOL,
// //       linkText: 'two-set Venn explorer',
// //     }),
// //     symmetricDifference: demoUnitFrame({
// //       svg: twoSetsVennDiagrams.symmetricDifference,
// //       caption: 'A &#9651; B, frozen',
// //       text: 'Both crescents shaded with the shared lens carved out: the elements belonging to exactly one of the two sets. See how it equals (A &#8726; B) &#8746; (B &#8726; A) on the',
// //       href: VENN_TOOL,
// //       linkText: 'two-set Venn explorer',
// //     }),
// //   };

// //   return {
// //   props: {
// //     sectionsContent,
// //     introContent,
// //     summaryTable,
// //     faqQuestions,
// //     schemas,
// //     demoUnits,
// //     seoData: {
// //       title: "Set Operations: Union, Intersection, Complement & More | Learn Math Class",
// //       description: "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
// //       keywords: keyWords.join(", "),
// //       url: "/set-theory/operations",
// //       name: "Set Operations"
// //     },
// //   }
// // }
// //    }
// // export default function SetOperationsPage({seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas, demoUnits}) {

// //   const tableWrapStyle = { margin: '20px auto', width: '100%' }
    
// //   const genericSections=[
// //     {
// //         id:'0',
// //         title:sectionsContent.obj0.title,
// //         link:sectionsContent.obj0.link,
// //         content:[
// //           sectionsContent.obj0.content,
// //         ]
// //     },
// //     {
// //         id:'1',
// //         title:sectionsContent.obj1.title,
// //         link:sectionsContent.obj1.link,
// //         content:[
// //           sectionsContent.obj1.content,
// //           <div key={'unit-union'} dangerouslySetInnerHTML={{ __html: demoUnits.union }} />,
// //           `Everything that follows in set algebra — distributive laws, De Morgan's laws, inclusion–exclusion — begins with this simplest act of pooling two collections into one.`,
// //         ]
// //     },
// //     {
// //         id:'2',
// //         title:sectionsContent.obj2.title,
// //         link:sectionsContent.obj2.link,
// //         content:[
// //           sectionsContent.obj2.content,
// //           <div key={'unit-intersection'} dangerouslySetInnerHTML={{ __html: demoUnits.intersection }} />,
// //           `Intersection is union's natural counterpart, and the interplay between the two — each distributing over the other — drives most of the algebra ahead.`,
// //         ]
// //     },
// //     {
// //         id:'3',
// //         title:sectionsContent.obj3.title,
// //         link:sectionsContent.obj3.link,
// //         content:[
// //           sectionsContent.obj3.content,
// //           <div key={'unit-complement'} dangerouslySetInnerHTML={{ __html: demoUnits.complement }} />,
// //           `Complementation is the only unary operation of the five, and the bridge between set algebra and logic: it is negation, drawn as a region.`,
// //         ]
// //     },
// //     {
// //         id:'4',
// //         title:sectionsContent.obj4.title,
// //         link:sectionsContent.obj4.link,
// //         content:[
// //           sectionsContent.obj4.content,
// //           <div key={'unit-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.difference }} />,
// //           `The identity $A \\setminus B = A \\cap B^c$ is worth internalizing — it turns every difference into an intersection, whose algebra you already know.`,
// //         ]
// //     },
// //     {
// //         id:'5',
// //         title:sectionsContent.obj5.title,
// //         link:sectionsContent.obj5.link,
// //         content:[
// //           sectionsContent.obj5.content,
// //           <div key={'unit-symmetric-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetricDifference }} />,
// //           `With symmetric difference the toolkit is complete: five operations, closed over sets, ready for the algebraic rules that organize them.`,
// //         ]
// //     },

// //     {
// //         id:'notation',
// //         title:sectionsContent.notation.title,
// //         link:``,
// //         content:[
// //           <NotationSection
// //             key={'notation'}
// //             title={sectionsContent.notation.title}
// //             lead={sectionsContent.notation.lead}
// //             inherited={sectionsContent.notation.inherited}
// //             entries={sectionsContent.notation.entries}
// //             symbolsHref={sectionsContent.notation.symbolsHref}
// //             symbolsLabel={sectionsContent.notation.symbolsLabel}
// //             parentHref={sectionsContent.notation.parentHref}
// //             parentLabel={sectionsContent.notation.parentLabel}
// //             theme={'navy'}
// //           />,
// //         ]
// //     },
// //     // obj6: NEW capstone — all five operations at a glance
// //     {
// //         id:'6',
// //         title:sectionsContent.obj6.title,
// //         link:sectionsContent.obj6.link,
// //         content:[
// //           sectionsContent.obj6.content,
// //           <div
// //             key={'summary-table'}
// //             style={tableWrapStyle}
// //             dangerouslySetInnerHTML={{ __html: summaryTable }}
// //           />,
// //         ]
// //     },
// //     // {
// //     //     id:'7',
// //     //     title:sectionsContent.obj7.title,
// //     //     link:sectionsContent.obj7.link,
// //     //     content:[
// //     //       sectionsContent.obj7.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'8',
// //     //     title:sectionsContent.obj8.title,
// //     //     link:sectionsContent.obj8.link,
// //     //     content:[
// //     //       sectionsContent.obj8.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'9',
// //     //     title:sectionsContent.obj9.title,
// //     //     link:sectionsContent.obj9.link,
// //     //     content:[
// //     //       sectionsContent.obj9.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'10',
// //     //     title:sectionsContent.obj10.title,
// //     //     link:sectionsContent.obj10.link,
// //     //     content:[
// //     //       sectionsContent.obj10.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'11',
// //     //     title:sectionsContent.obj11.title,
// //     //     link:sectionsContent.obj11.link,
// //     //     content:[
// //     //       sectionsContent.obj11.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'12',
// //     //     title:sectionsContent.obj12.title,
// //     //     link:sectionsContent.obj12.link,
// //     //     content:[
// //     //       sectionsContent.obj12.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'13',
// //     //     title:sectionsContent.obj13.title,
// //     //     link:sectionsContent.obj13.link,
// //     //     content:[
// //     //       sectionsContent.obj13.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'14',
// //     //     title:sectionsContent.obj14.title,
// //     //     link:sectionsContent.obj14.link,
// //     //     content:[
// //     //       sectionsContent.obj14.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'15',
// //     //     title:sectionsContent.obj15.title,
// //     //     link:sectionsContent.obj15.link,
// //     //     content:[
// //     //       sectionsContent.obj15.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
// //     // {
// //     //     id:'1',
// //     //     title:sectionsContent.obj1.title,
// //     //     link:sectionsContent.obj1.link,
// //     //     content:[
// //     //       sectionsContent.obj1.content,
// //     //     ]
// //     // },
    
// // ]

// //   return (
// //    <>
 


// // <Head>
// //   <title>{seoData.title}</title>
// //   <meta name="description" content={seoData.description} />
// //   <meta name="keywords" content={seoData.keywords} />
// //   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
// //   <meta property="og:title" content={seoData.title} />
// //   <meta property="og:description" content={seoData.description} />
// //   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
// //   <meta property="og:type" content="article" />
// //   <meta property="og:site_name" content="Learn Math Class" />
  
// //   <meta name="twitter:card" content="summary" />
// //   <meta name="twitter:title" content={seoData.title} />
// //   <meta name="twitter:description" content={seoData.description} />
  
// //   <meta name="robots" content="index, follow" />
  
// //   <script 
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{ 
// //       __html: JSON.stringify(schemas.learningResource)
// //     }}
// //   />

// //   <script 
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{ 
// //       __html: JSON.stringify(schemas.breadcrumb)
// //     }}
// //   />

// //   <script 
// //     type="application/ld+json"
// //     dangerouslySetInnerHTML={{ 
// //       __html: JSON.stringify(schemas.faq)
// //     }}
// //   />
// // </Head>
// //    {/* <GenericNavbar/> */}
// //    <br/>
// //    <br/>
// //    <br/>
// //    <br/>
// //     <OperaSidebar 
// //            side='right'
// //            // topOffset='65px' 
// //            sidebarWidth='45px'
// //            panelWidth='200px'
// //            iconColor='white'
// //            panelBackgroundColor='#f2f2f2'
// //          /> 
// //    <Breadcrumb/>
// //    <br/>
// //    <br/>
// //    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Sets</h1>
// //    <br/>
// //    <br/>
// //    <SectionTableOfContents sections={genericSections}
// //     showSecondaryNav={true}
// //          secondaryNavMode="siblings"  // or "children"
// //          secondaryNavTitle="More in this Section"
   
// //    />
// //    <br/>
// //    <br/>
// //    <br/>
// //     <IntroSection 
// //           id={introContent.id}
// //           title={introContent.title}
// //           content={introContent.content}
// //            backgroundColor='#f9fafb'
// //           //  "#f2f2f2"
// //           textColor="#06357a"
// //         />
// //    <br/>
// //      <KeyTermsCard
// //         id="0"
// //         title={sectionsContent.obj0.title}
// //         content={sectionsContent.obj0.content}
// //         after={sectionsContent.obj0.after}
// //         variant="light"
// //       />
// //    <br/>
// //    <Sections sections={genericSections.slice(1)}/>
// //    <br/>
// //    <br/>
// //    <br/>
// //    {/* <ScrollUpButton/> */}
// //    </>
// //   )
// // }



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
// import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
// import { tableHeaders } from '@/app/styles/theme'
// import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
// import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'


// export async function getStaticProps(){
// const keyWords = [
//   "set operations",
//   "union of sets",
//   "intersection of sets",
//   "set complement",
//   "set difference",
//   "symmetric difference",
//   "A union B",
//   "A intersection B",
//   "disjoint sets",
//   "set notation",
//   "combining sets",
//   "set theory operations",
//   "union intersection complement",
//   "set minus"
// ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj6 — summary: capstone of all five operations
//   // Worked examples use the uniform setup A = {1, 2, 3}, B = {3, 4, 5}, U = {1, 2, 3, 4, 5}
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Notation</th>
//       <th style="${tableHeaders.summary}">Elements that...</th>
//       <th style="${tableHeaders.summary}">Result on A = {1, 2, 3}, &nbsp;B = {3, 4, 5}, &nbsp;U = {1, ..., 5}</th>
//       <th style="${tableHeaders.summary}">Key properties</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to A or B &nbsp;(inclusive or)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, 4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = ∅</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to both A and B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = U; &nbsp;empty if A, B disjoint</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> &nbsp;(also A&apos;, &nbsp;<span style="text-decoration: overline;">A</span>, &nbsp;or U \\ A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in U but not in A &nbsp;(unary operation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> = {4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A<sup>c</sup>)<sup>c</sup> = A; &nbsp;A ∪ A<sup>c</sup> = U; &nbsp;A ∩ A<sup>c</sup> = ∅</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B &nbsp;(also A − B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in A but not in B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B = {1, 2}; &nbsp;B \\ A = {4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT commutative; &nbsp;A \\ B = A ∩ B<sup>c</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
//       <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
//       <td style="padding: 12px 15px; color: #34495e;">are in exactly one of A or B</td>
//       <td style="padding: 12px 15px; color: #34495e;">{1, 2, 4, 5}</td>
//       <td style="padding: 12px 15px; color: #34495e;">commutative, associative; &nbsp;identity = ∅; &nbsp;A △ A = ∅</td>
//     </tr>
//   </tbody>
// </table>
// `


// // ---------- SECTIONS ----------

// const sectionsContent = {
//   obj0: {
//     title: `Key Terms`,
//     content: `
// - [Union](!/set-theory/definitions#union) — elements in at least one of the sets
// - [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
// - [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
// - [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
// - [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
// - [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
// - [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//     link: '',
//   },
//   obj1: {
//     title: `Union`,
//     content: `
// The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

// $$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$

// The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\cup B = \\{1, 2, 3, 4, 5\\}$$

// The element $3$ appears in both sets but is listed only once in the union.

// Union is commutative and associative:

// $$A \\cup B = B \\cup A$$

// $$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$

// For multiple sets, the union extends naturally:

// $$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$

// This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Intersection`,
//     content: `
// The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

// $$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$

// If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\cap B = \\{3\\}$$

// When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

// $$A \\cap B = \\emptyset$$

// Intersection is commutative and associative:

// $$A \\cap B = B \\cap A$$

// $$(A \\cap B) \\cap C = A \\cap (B \\cap C)$$

// For multiple sets:

// $$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$

// This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Complement`,
//     content: `
// The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

// $$A^c = \\{x \\in U : x \\notin A\\}$$

// Alternative notations include $A'$ and $\\overline{A}$.

// If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

// $$A^c = \\{3, 4, 5\\}$$

// The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

// Taking the complement twice returns the original set:

// $$(A^c)^c = A$$

// Two additional facts hold for any set $A$:

// $$A \\cup A^c = U$$

// $$A \\cap A^c = \\emptyset$$

// Every element either belongs to $A$ or to its complement, but not to both.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Set Difference`,
//     content: `
// The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

// $$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$

// If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\setminus B = \\{1, 2\\}$$

// $$B \\setminus A = \\{5\\}$$

// Unlike union and intersection, set difference is not commutative — the order of $A$ and $B$ matters.

// Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:

// @academic[formula_callout:Difference as Intersection with Complement
// $$A \\setminus B = A \\cap B^c$$
// /set-theory/formulas#difference_as_intersection_with_complement]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// This expresses difference as an intersection with a complement.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Symmetric Difference`,
//     content: `
// The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

// $$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$

// An equivalent definition uses union and intersection:

// @academic[formula_callout:Symmetric Difference - Union Minus Intersection
// $$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$$
// /set-theory/formulas#symmetric_difference_-_union_minus_intersection]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\triangle B = \\{1, 2, 4, 5\\}$$

// The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

// Symmetric difference is commutative and associative:

// $$A \\triangle B = B \\triangle A$$

// $$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$$

// The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Set Operation Notation`,
//     lead: `Five operations, six marks, and more glyph collisions than any other page in the section: the cup and cap, a complement with three spellings, two ways to subtract sets, and a triangle already working three other jobs elsewhere.`,
//     inherited: `The braces, set-builder bar, $\\in$ and $\\varnothing$ inside every definition come from [set theory basics](!/set-theory/basics#2); the containment marks from the [subsets page](!/set-theory/subsets).`,
//     entries: [
//       {
//         id: 'cup-cap',
//         tex: `$\\cup$ · $\\cap$`,
//         read: `union; intersection`,
//         means: `The cup collects, the cap filters: $A \\cup B$ holds members of either set, $A \\cap B$ only members of both — **Union** and **Intersection** above. The cup opens upward "to hold everything", the standard hook for keeping them apart.`,
//         cases: `Chains of sets grow the marks into big operators with index bounds — $\\bigcup_{i=1}^{n} A_i$, the same enlarging habit $\\Sigma$ has; the shapes deliberately mirror logic's or ($\\vee$) and and ($\\wedge$), catalogued with the [logic symbols](!/math-symbols/math-logic).`,
//         confusedWith: `Each other, by rotation. A flipped glance swaps "either" for "both" — and a domain built with $\\cap$ by reflex is usually empty, the error [domain notation](!/functions/domain#2) warns about from the other side.`,
//       },
//       {
//         id: 'complement-three',
//         tex: `$A^c$ · $A'$ · $\\overline{A}$`,
//         read: `the complement of A`,
//         means: `One operation, three spellings: the superscript $c$ (this site's choice), the prime, and the overbar — all meaning "everything in $U$ that is not in $A$", as **Complement** above defines. The mark is meaningless until the universal set is fixed.`,
//         cases: `This site's interactive explorers use the prime form $A'$ — expect both when moving between pages; the overbar dominates probability, where complements of events are everywhere.`,
//         confusedWith: `The other bars and primes. $\\overline{A}$ shares its stroke with the [complex conjugate](!/complex-numbers/complex-conjugate#notation) and the sample mean; $A'$ with the [derivative prime](!/calculus/derivatives/function#notation) — the object under the mark (a set) is the only tell.`,
//       },
//       {
//         id: 'setminus',
//         tex: `$A \\setminus B$`,
//         read: `A minus B; the difference of A and B`,
//         means: `Subtraction for sets: everything in $A$ that is not in $B$ — **Set Difference** above. The backslash is the set-specific spelling; $A - B$ borrows the arithmetic minus for the same job.`,
//         cases: `Order matters — $A \\setminus B \\neq B \\setminus A$ in general; against a universal set the difference becomes complement, $U \\setminus B = B^c$, and [domain notation](!/functions/domain#2) writes "all reals except 2" as $\\mathbb{R} \\setminus \\{2\\}$ with exactly this mark.`,
//         confusedWith: `The division slash. $\\setminus$ leans backward, $/$ forward — and unlike numeric subtraction, removing elements never produces "negative" members: subtracting what is not there does nothing.`,
//       },
//       {
//         id: 'symmetric-triangle',
//         tex: `$A \\triangle B$`,
//         read: `the symmetric difference of A and B`,
//         means: `The either-but-not-both operation: $A \\triangle B$ keeps elements of exactly one set — the shared members drop out, as **Symmetric Difference** above shows. Logic knows the pattern as exclusive or.`,
//         cases: `Two equivalent spellings mirror the two definitions: $(A \\setminus B) \\cup (B \\setminus A)$ and $(A \\cup B) \\setminus (A \\cap B)$ — one collects the private parts, the other removes the shared core.`,
//         sameGlyphElsewhere: `The triangle's fourth job: $\\Delta$ already means [increment](!/calculus/derivatives/differentials#notation) in calculus, the [discriminant](!/algebra/equations/quadratic#notation) in algebra, and the determinant in older linear-algebra texts — between two sets it is an operator, not a quantity.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/set-theory`,
//     symbolsLabel: `All set theory symbols`,
//     parentHref: `/set-theory`,
//     parentLabel: `Set Theory`,
//   },
//   obj6: {
//     title: `Summary: All Five Operations at a Glance`,
//     content: `
// The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its [notation](!/math-symbols/set-theory), its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   faq: {
//     title: `Set Operations FAQ`,
//   },
// };


// const introContent = {
//   id: "intro",
//   title: `Combining and Manipulating Sets`,
//   content: `
// Set operations combine [sets](!/set-theory) to form new sets. These operations — union, intersection, complement, difference, and symmetric difference — provide the tools for manipulating collections and form the basis for the algebraic [rules](!/set-theory/rules) that govern set theory. Visualizing these operations through [Venn diagrams](!/set-theory/venn-diagrams) makes their behavior immediately clear.
//   `,
// };


// // Five questions. The five that merely restated a section heading were cut;
// // three were invented from confusions the notation section names explicitly.
// const faqQuestions = {
//   obj1: {
//     question: "What is the difference between union and intersection?",
//     answer: "Union collects, intersection filters. A ∪ B holds every element belonging to A or B or both, so it is at least as large as either set. A ∩ B holds only the elements the two sets share, so it is no larger than either. Shade both regions on the [two-set Venn explorer](!/set-theory/visual-tools/two-sets-basic-venn) to compare them directly.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What does disjoint mean for sets?",
//     answer: "Two sets are disjoint when they share no elements at all — their intersection is empty, written A ∩ B = ∅. Disjointness is a property of the pair, not of either set alone, and it is what lets cardinalities simply add with no correction term. Drag the circles apart on the [two-set Venn explorer](!/set-theory/visual-tools/two-sets-basic-venn) to watch the overlap vanish.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What are the different symbols for the complement of a set?",
//     answer: "Three spellings mean the same thing: Aᶜ with a superscript c, A′ with a prime, and Ā with an overbar. All denote every element of the universal set U that is not in A. This site writes Aᶜ in prose and A′ in the interactive tools; probability texts prefer the overbar. See [all set theory symbols](!/math-symbols/set-theory).",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "Is set difference commutative?",
//     answer: "No. A \\ B keeps the elements of A that are not in B, while B \\ A keeps the elements of B that are not in A — two different sets. With A = {1, 2, 3} and B = {3, 4, 5}, A \\ B is {1, 2} and B \\ A is {4, 5}. Union and intersection are commutative; difference is not.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "How does set difference relate to complement?",
//     answer: "Every difference is an intersection in disguise: A \\ B = A ∩ Bᶜ. Removing the elements of B from A is the same as keeping the elements of A that lie in the complement of B. The identity matters because it turns difference, the one non-commutative operation, into intersection, whose algebra is already familiar.",
//     sectionId: "4"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Set Operations",
//     "description": "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
//     "url": "https://www.learnmathclass.com/set-theory/operations",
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
//       "name": "Set Operations"
//     },
//     "teaches": [
//       "Union of sets",
//       "Intersection of sets",
//       "Complement relative to universal set",
//       "Set difference",
//       "Symmetric difference"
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
//         "name": "Operations",
//         "item": "https://www.learnmathclass.com/set-theory/operations"
//       }
//     ]
//   }
// }


//   // Operation A demonstration units: frozen tool state + attached explanation
//   // panel + tool link, one frame. Rendered as content-array items.
//   const VENN_TOOL = '/set-theory/visual-tools/two-sets-basic-venn';
//   const demoUnits = {
//     union: demoUnitFrame({
//       svg: twoSetsVennDiagrams.union,
//       caption: 'A &#8746; B, frozen',
//       text: 'Both circles shaded as one region: every element of A, of B, or of both &#8212; the inclusive &#8220;or&#8221; made visible. Watch the union highlight for sets you configure yourself on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     intersection: demoUnitFrame({
//       svg: twoSetsVennDiagrams.intersection,
//       caption: 'A &#8745; B, frozen',
//       text: 'Only the lens where the circles overlap is shaded &#8212; the elements A and B share. Switch to disjoint sets and watch this region empty out on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     complement: demoUnitFrame({
//       svg: twoSetsVennDiagrams.complementA,
//       caption: 'A&#8242;, frozen',
//       text: 'Everything inside the universe U except circle A is shaded &#8212; the complement drawn against its reference set. Flip between A&#8242;, B&#8242;, and the De Morgan combinations on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     difference: demoUnitFrame({
//       svg: twoSetsVennDiagrams.differenceAB,
//       caption: 'A &#8726; B, frozen',
//       text: 'Only the crescent of A lying outside B is shaded: the elements of A that are not in B. Compare it with B &#8726; A &#8212; the opposite crescent &#8212; on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     symmetricDifference: demoUnitFrame({
//       svg: twoSetsVennDiagrams.symmetricDifference,
//       caption: 'A &#9651; B, frozen',
//       text: 'Both crescents shaded with the shared lens carved out: the elements belonging to exactly one of the two sets. See how it equals (A &#8726; B) &#8746; (B &#8726; A) on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//   };

//   return {
//   props: {
//     sectionsContent,
//     introContent,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     demoUnits,
//     seoData: {
//       title: "Set Operations: Union, Intersection, Complement & More | Learn Math Class",
//       description: "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
//       keywords: keyWords.join(", "),
//       url: "/set-theory/operations",
//       name: "Set Operations"
//     },
//   }
// }
//    }
// export default function SetOperationsPage({seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas, demoUnits}) {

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
//           <div key={'unit-union'} dangerouslySetInnerHTML={{ __html: demoUnits.union }} />,
//           `Everything that follows in set algebra — distributive laws, De Morgan's laws, inclusion–exclusion — begins with this simplest act of pooling two collections into one.`,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//           <div key={'unit-intersection'} dangerouslySetInnerHTML={{ __html: demoUnits.intersection }} />,
//           `Intersection is union's natural counterpart, and the interplay between the two — each distributing over the other — drives most of the algebra ahead.`,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//           <div key={'unit-complement'} dangerouslySetInnerHTML={{ __html: demoUnits.complement }} />,
//           `Complementation is the only unary operation of the five, and the bridge between set algebra and logic: it is negation, drawn as a region.`,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//           <div key={'unit-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.difference }} />,
//           `The identity $A \\setminus B = A \\cap B^c$ is worth internalizing — it turns every difference into an intersection, whose algebra you already know.`,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div key={'unit-symmetric-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetricDifference }} />,
//           `With symmetric difference the toolkit is complete: five operations, closed over sets, ready for the algebraic rules that organize them.`,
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
//     // obj6: NEW capstone — all five operations at a glance
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },

//     // faq: rendered component — must be built here, not in getStaticProps
//     {
//         id:'faq',
//         title:sectionsContent.faq.title,
//         link:``,
//         content:[
//           <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
//             <FAQSection
//               faqQuestions={faqQuestions}
//               theme={'leftBorder'}
//               width={'100%'}
//               openFirst={false}
//             />
//           </div>,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Sets</h1>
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
//      <KeyTermsCard
//         id="0"
//         title={sectionsContent.obj0.title}
//         content={sectionsContent.obj0.content}
//         after={sectionsContent.obj0.after}
//         variant="light"
//       />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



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


// export async function getStaticProps(){
// const keyWords = [
//   "set operations",
//   "union of sets",
//   "intersection of sets",
//   "set complement",
//   "set difference",
//   "symmetric difference",
//   "A union B",
//   "A intersection B",
//   "disjoint sets",
//   "set notation",
//   "combining sets",
//   "set theory operations",
//   "union intersection complement",
//   "set minus"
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

//   // obj6 — summary: capstone of all five operations
//   // Worked examples use the uniform setup A = {1, 2, 3}, B = {3, 4, 5}, U = {1, 2, 3, 4, 5}
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Operation</th>
//       <th style="${tableHeaders.summary}">Notation</th>
//       <th style="${tableHeaders.summary}">Elements that...</th>
//       <th style="${tableHeaders.summary}">Result on A = {1, 2, 3}, &nbsp;B = {3, 4, 5}, &nbsp;U = {1, ..., 5}</th>
//       <th style="${tableHeaders.summary}">Key properties</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to A or B &nbsp;(inclusive or)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, 4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = ∅</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to both A and B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = U; &nbsp;empty if A, B disjoint</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> &nbsp;(also A&apos;, &nbsp;<span style="text-decoration: overline;">A</span>, &nbsp;or U \\ A)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in U but not in A &nbsp;(unary operation)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> = {4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A<sup>c</sup>)<sup>c</sup> = A; &nbsp;A ∪ A<sup>c</sup> = U; &nbsp;A ∩ A<sup>c</sup> = ∅</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B &nbsp;(also A − B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in A but not in B</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B = {1, 2}; &nbsp;B \\ A = {4, 5}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT commutative; &nbsp;A \\ B = A ∩ B<sup>c</sup></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
//       <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
//       <td style="padding: 12px 15px; color: #34495e;">are in exactly one of A or B</td>
//       <td style="padding: 12px 15px; color: #34495e;">{1, 2, 4, 5}</td>
//       <td style="padding: 12px 15px; color: #34495e;">commutative, associative; &nbsp;identity = ∅; &nbsp;A △ A = ∅</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {
// //     obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Union](!/set-theory/definitions#union) — elements in at least one of the sets
// // - [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
// // - [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
// // - [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
// // - [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
// // - [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
// // - [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

// // `,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
// //   link: '',
// // },
// //   obj1: {
// //     title: `Union`,
// //     content: `
// // The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

// // $$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$

// // The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\cup B = \\{1, 2, 3, 4, 5\\}$$

// // The element $3$ appears in both sets but is listed only once in the union.

// // Union is commutative and associative:

// // $$A \\cup B = B \\cup A$$

// // $$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$

// // For multiple sets, the union extends naturally:

// // $$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$

// // This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Intersection`,
// //     content: `
// // The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

// // $$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$

// // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\cap B = \\{3\\}$$

// // When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

// // $$A \\cap B = \\emptyset$$

// // Intersection is commutative and associative:

// // $$A \\cap B = B \\cap A$$

// // $$(A \\cap B) \\cap C = A \\cap (B \\cap C)$$

// // For multiple sets:

// // $$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$

// // This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Complement`,
// //     content: `
// // The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

// // $$A^c = \\{x \\in U : x \\notin A\\}$$

// // Alternative notations include $A'$ and $\\overline{A}$.

// // If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

// // $$A^c = \\{3, 4, 5\\}$$

// // The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

// // Taking the complement twice returns the original set:

// // $$(A^c)^c = A$$

// // Two additional facts hold for any set $A$:

// // $$A \\cup A^c = U$$

// // $$A \\cap A^c = \\emptyset$$

// // Every element either belongs to $A$ or to its complement, but not to both.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Set Difference`,
// //     content: `
// // The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

// // $$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$

// // If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\setminus B = \\{1, 2\\}$$

// // $$B \\setminus A = \\{5\\}$$

// // Unlike union and intersection, set difference is not commutative — the order of $A$ and $B$ matters.

// // Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:

// // $$A \\setminus B = A \\cap B^c$$

// // This expresses difference as an intersection with a complement.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Symmetric Difference`,
// //     content: `
// // The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

// // $$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$

// // An equivalent definition uses union and intersection:

// // $$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$$

// // If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// // $$A \\triangle B = \\{1, 2, 4, 5\\}$$

// // The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

// // Symmetric difference is commutative and associative:

// // $$A \\triangle B = B \\triangle A$$

// // $$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$$

// // The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Summary: All Five Operations at a Glance`,
// //     content: `
// // The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its notation, its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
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
// - [Union](!/set-theory/definitions#union) — elements in at least one of the sets
// - [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
// - [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
// - [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
// - [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
// - [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
// - [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

// `,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//     link: '',
//   },
//   obj1: {
//     title: `Union`,
//     content: `
// The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

// $$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$

// The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\cup B = \\{1, 2, 3, 4, 5\\}$$

// The element $3$ appears in both sets but is listed only once in the union.

// Union is commutative and associative:

// $$A \\cup B = B \\cup A$$

// $$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$

// For multiple sets, the union extends naturally:

// $$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$

// This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Intersection`,
//     content: `
// The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

// $$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$

// If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\cap B = \\{3\\}$$

// When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

// $$A \\cap B = \\emptyset$$

// Intersection is commutative and associative:

// $$A \\cap B = B \\cap A$$

// $$(A \\cap B) \\cap C = A \\cap (B \\cap C)$$

// For multiple sets:

// $$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$

// This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Complement`,
//     content: `
// The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

// $$A^c = \\{x \\in U : x \\notin A\\}$$

// Alternative notations include $A'$ and $\\overline{A}$.

// If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

// $$A^c = \\{3, 4, 5\\}$$

// The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

// Taking the complement twice returns the original set:

// $$(A^c)^c = A$$

// Two additional facts hold for any set $A$:

// $$A \\cup A^c = U$$

// $$A \\cap A^c = \\emptyset$$

// Every element either belongs to $A$ or to its complement, but not to both.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Set Difference`,
//     content: `
// The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

// $$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$

// If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\setminus B = \\{1, 2\\}$$

// $$B \\setminus A = \\{5\\}$$

// Unlike union and intersection, set difference is not commutative — the order of $A$ and $B$ matters.

// Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:

// @academic[formula_callout:Difference as Intersection with Complement
// $$A \\setminus B = A \\cap B^c$$
// /set-theory/formulas#difference_as_intersection_with_complement]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// This expresses difference as an intersection with a complement.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Symmetric Difference`,
//     content: `
// The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

// $$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$

// An equivalent definition uses union and intersection:

// @academic[formula_callout:Symmetric Difference - Union Minus Intersection
// $$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$$
// /set-theory/formulas#symmetric_difference_-_union_minus_intersection]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

// $$A \\triangle B = \\{1, 2, 4, 5\\}$$

// The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

// Symmetric difference is commutative and associative:

// $$A \\triangle B = B \\triangle A$$

// $$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$$

// The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Set Operation Notation`,
//     lead: `Five operations, six marks, and more glyph collisions than any other page in the section: the cup and cap, a complement with three spellings, two ways to subtract sets, and a triangle already working three other jobs elsewhere.`,
//     inherited: `The braces, set-builder bar, $\\in$ and $\\varnothing$ inside every definition come from [set theory basics](!/set-theory/basics#2); the containment marks from the [subsets page](!/set-theory/subsets).`,
//     entries: [
//       {
//         id: 'cup-cap',
//         tex: `$\\cup$ · $\\cap$`,
//         read: `union; intersection`,
//         means: `The cup collects, the cap filters: $A \\cup B$ holds members of either set, $A \\cap B$ only members of both — **Union** and **Intersection** above. The cup opens upward "to hold everything", the standard hook for keeping them apart.`,
//         cases: `Chains of sets grow the marks into big operators with index bounds — $\\bigcup_{i=1}^{n} A_i$, the same enlarging habit $\\Sigma$ has; the shapes deliberately mirror logic's or ($\\vee$) and and ($\\wedge$), catalogued with the [logic symbols](!/math-symbols/math-logic).`,
//         confusedWith: `Each other, by rotation. A flipped glance swaps "either" for "both" — and a domain built with $\\cap$ by reflex is usually empty, the error [domain notation](!/functions/domain#2) warns about from the other side.`,
//       },
//       {
//         id: 'complement-three',
//         tex: `$A^c$ · $A'$ · $\\overline{A}$`,
//         read: `the complement of A`,
//         means: `One operation, three spellings: the superscript $c$ (this site's choice), the prime, and the overbar — all meaning "everything in $U$ that is not in $A$", as **Complement** above defines. The mark is meaningless until the universal set is fixed.`,
//         cases: `This site's interactive explorers use the prime form $A'$ — expect both when moving between pages; the overbar dominates probability, where complements of events are everywhere.`,
//         confusedWith: `The other bars and primes. $\\overline{A}$ shares its stroke with the [complex conjugate](!/complex-numbers/complex-conjugate#notation) and the sample mean; $A'$ with the [derivative prime](!/calculus/derivatives/function#notation) — the object under the mark (a set) is the only tell.`,
//       },
//       {
//         id: 'setminus',
//         tex: `$A \\setminus B$`,
//         read: `A minus B; the difference of A and B`,
//         means: `Subtraction for sets: everything in $A$ that is not in $B$ — **Set Difference** above. The backslash is the set-specific spelling; $A - B$ borrows the arithmetic minus for the same job.`,
//         cases: `Order matters — $A \\setminus B \\neq B \\setminus A$ in general; against a universal set the difference becomes complement, $U \\setminus B = B^c$, and [domain notation](!/functions/domain#2) writes "all reals except 2" as $\\mathbb{R} \\setminus \\{2\\}$ with exactly this mark.`,
//         confusedWith: `The division slash. $\\setminus$ leans backward, $/$ forward — and unlike numeric subtraction, removing elements never produces "negative" members: subtracting what is not there does nothing.`,
//       },
//       {
//         id: 'symmetric-triangle',
//         tex: `$A \\triangle B$`,
//         read: `the symmetric difference of A and B`,
//         means: `The either-but-not-both operation: $A \\triangle B$ keeps elements of exactly one set — the shared members drop out, as **Symmetric Difference** above shows. Logic knows the pattern as exclusive or.`,
//         cases: `Two equivalent spellings mirror the two definitions: $(A \\setminus B) \\cup (B \\setminus A)$ and $(A \\cup B) \\setminus (A \\cap B)$ — one collects the private parts, the other removes the shared core.`,
//         sameGlyphElsewhere: `The triangle's fourth job: $\\Delta$ already means [increment](!/calculus/derivatives/differentials#notation) in calculus, the [discriminant](!/algebra/equations/quadratic#notation) in algebra, and the determinant in older linear-algebra texts — between two sets it is an operator, not a quantity.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/set-theory`,
//     symbolsLabel: `All set theory symbols`,
//     parentHref: `/set-theory`,
//     parentLabel: `Set Theory`,
//   },
//   obj6: {
//     title: `Summary: All Five Operations at a Glance`,
//     content: `
// The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its [notation](!/math-symbols/set-theory), its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };


// const introContent = {
//   id: "intro",
//   title: `Combining and Manipulating Sets`,
//   content: `
// Set operations combine [sets](!/set-theory) to form new sets. These operations — union, intersection, complement, difference, and symmetric difference — provide the tools for manipulating collections and form the basis for the algebraic [rules](!/set-theory/rules) that govern set theory. Visualizing these operations through [Venn diagrams](!/set-theory/venn-diagrams) makes their behavior immediately clear.
//   `,
// };


// const faqQuestions = {
//   obj1: {
//     question: "What is the union of two sets?",
//     answer: "The union A ∪ B contains all elements belonging to A or B or both. It uses inclusive 'or' — elements in both sets appear once. Union is commutative and associative.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the intersection of two sets?",
//     answer: "The intersection A ∩ B contains only elements belonging to both A and B. If A ∩ B = ∅, the sets are disjoint. Intersection is commutative and associative.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What is the complement of a set?",
//     answer: "The complement Aᶜ contains all elements in the universal set U that are not in A. Taking the complement twice returns the original set: (Aᶜ)ᶜ = A.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What is set difference?",
//     answer: "The set difference A \\ B contains elements in A but not in B. Unlike union and intersection, set difference is not commutative — A \\ B ≠ B \\ A in general.",
//     sectionId: "4"
//   },
//   obj5: {
//     question: "What is symmetric difference?",
//     answer: "The symmetric difference A △ B contains elements in exactly one of the two sets — either A or B, but not both. It equals (A \\ B) ∪ (B \\ A).",
//     sectionId: "5"
//   },
//   obj6: {
//     question: "What does disjoint mean for sets?",
//     answer: "Two sets are disjoint when they have no elements in common — their intersection is the empty set: A ∩ B = ∅.",
//     sectionId: "2"
//   },
//   obj7: {
//     question: "How does set difference relate to complement?",
//     answer: "Set difference can be expressed using complement: A \\ B = A ∩ Bᶜ. The complement Bᶜ equals U \\ B where U is the universal set.",
//     sectionId: "4"
//   },
//   obj8: {
//     question: "Is union commutative?",
//     answer: "Yes. A ∪ B = B ∪ A for any sets A and B. Union is also associative: (A ∪ B) ∪ C = A ∪ (B ∪ C).",
//     sectionId: "1"
//   },
//   obj9: {
//     question: "What is A ∩ Aᶜ?",
//     answer: "A ∩ Aᶜ = ∅. No element can belong to both A and its complement simultaneously. Similarly, A ∪ Aᶜ = U (the universal set).",
//     sectionId: "3"
//   },
//   obj10: {
//     question: "What is the symmetric difference of a set with itself?",
//     answer: "A △ A = ∅. Since symmetric difference includes elements in exactly one set, there are no elements in A but not A. Also, A △ ∅ = A.",
//     sectionId: "5"
//   }
// }

// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Set Operations",
//     "description": "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
//     "url": "https://www.learnmathclass.com/set-theory/operations",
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
//       "name": "Set Operations"
//     },
//     "teaches": [
//       "Union of sets",
//       "Intersection of sets",
//       "Complement relative to universal set",
//       "Set difference",
//       "Symmetric difference"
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
//         "name": "Operations",
//         "item": "https://www.learnmathclass.com/set-theory/operations"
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





 


//   // Operation A demonstration units: frozen tool state + attached explanation
//   // panel + tool link, one frame. Rendered as content-array items.
//   const VENN_TOOL = '/set-theory/visual-tools/two-sets-basic-venn';
//   const demoUnits = {
//     union: demoUnitFrame({
//       svg: twoSetsVennDiagrams.union,
//       caption: 'A &#8746; B, frozen',
//       text: 'Both circles shaded as one region: every element of A, of B, or of both &#8212; the inclusive &#8220;or&#8221; made visible. Watch the union highlight for sets you configure yourself on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     intersection: demoUnitFrame({
//       svg: twoSetsVennDiagrams.intersection,
//       caption: 'A &#8745; B, frozen',
//       text: 'Only the lens where the circles overlap is shaded &#8212; the elements A and B share. Switch to disjoint sets and watch this region empty out on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     complement: demoUnitFrame({
//       svg: twoSetsVennDiagrams.complementA,
//       caption: 'A&#8242;, frozen',
//       text: 'Everything inside the universe U except circle A is shaded &#8212; the complement drawn against its reference set. Flip between A&#8242;, B&#8242;, and the De Morgan combinations on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     difference: demoUnitFrame({
//       svg: twoSetsVennDiagrams.differenceAB,
//       caption: 'A &#8726; B, frozen',
//       text: 'Only the crescent of A lying outside B is shaded: the elements of A that are not in B. Compare it with B &#8726; A &#8212; the opposite crescent &#8212; on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//     symmetricDifference: demoUnitFrame({
//       svg: twoSetsVennDiagrams.symmetricDifference,
//       caption: 'A &#9651; B, frozen',
//       text: 'Both crescents shaded with the shared lens carved out: the elements belonging to exactly one of the two sets. See how it equals (A &#8726; B) &#8746; (B &#8726; A) on the',
//       href: VENN_TOOL,
//       linkText: 'two-set Venn explorer',
//     }),
//   };

//   return {
//   props: {
//     sectionsContent,
//     introContent,
//     summaryTable,
//     faqQuestions,
//     schemas,
//     demoUnits,
//     seoData: {
//       title: "Set Operations: Union, Intersection, Complement & More | Learn Math Class",
//       description: "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
//       keywords: keyWords.join(", "),
//       url: "/set-theory/operations",
//       name: "Set Operations"
//     },
//   }
// }
//    }
// export default function SetOperationsPage({seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas, demoUnits}) {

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
//           <div key={'unit-union'} dangerouslySetInnerHTML={{ __html: demoUnits.union }} />,
//           `Everything that follows in set algebra — distributive laws, De Morgan's laws, inclusion–exclusion — begins with this simplest act of pooling two collections into one.`,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//           <div key={'unit-intersection'} dangerouslySetInnerHTML={{ __html: demoUnits.intersection }} />,
//           `Intersection is union's natural counterpart, and the interplay between the two — each distributing over the other — drives most of the algebra ahead.`,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//           <div key={'unit-complement'} dangerouslySetInnerHTML={{ __html: demoUnits.complement }} />,
//           `Complementation is the only unary operation of the five, and the bridge between set algebra and logic: it is negation, drawn as a region.`,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//           <div key={'unit-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.difference }} />,
//           `The identity $A \\setminus B = A \\cap B^c$ is worth internalizing — it turns every difference into an intersection, whose algebra you already know.`,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.obj5.title,
//         link:sectionsContent.obj5.link,
//         content:[
//           sectionsContent.obj5.content,
//           <div key={'unit-symmetric-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetricDifference }} />,
//           `With symmetric difference the toolkit is complete: five operations, closed over sets, ready for the algebraic rules that organize them.`,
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
//     // obj6: NEW capstone — all five operations at a glance
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Sets</h1>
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
//      <KeyTermsCard
//         id="0"
//         title={sectionsContent.obj0.title}
//         content={sectionsContent.obj0.content}
//         after={sectionsContent.obj0.after}
//         variant="light"
//       />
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
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The five ways to combine sets: union, intersection, complement, set difference and symmetric difference. Each operation comes with its notation, a definition, examples and its properties, followed by a summary table of all five and the common pitfalls.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="15" cy="18" r="10" fill="#FAC775"/><circle cx="25" cy="18" r="10" fill="#FAC775"/><circle cx="15" cy="18" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><circle cx="25" cy="18" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><text x="20" y="36" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#8746;</text><path d="M60 9.34 A10 10 0 0 1 60 26.66 A10 10 0 0 1 60 9.34 Z" fill="#FAC775"/><circle cx="55" cy="18" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><circle cx="65" cy="18" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><text x="60" y="36" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#8745;</text><circle cx="15" cy="52" r="10" fill="#FAC775"/><path d="M20 43.34 A10 10 0 0 1 20 60.66 A10 10 0 0 1 20 43.34 Z" fill="#fafafa"/><circle cx="15" cy="52" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><circle cx="25" cy="52" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><text x="20" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#8722;</text><circle cx="55" cy="52" r="10" fill="#FAC775"/><circle cx="65" cy="52" r="10" fill="#FAC775"/><path d="M60 43.34 A10 10 0 0 1 60 60.66 A10 10 0 0 1 60 43.34 Z" fill="#fafafa"/><circle cx="55" cy="52" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><circle cx="65" cy="52" r="10" fill="none" stroke="#185FA5" stroke-width="1"/><text x="60" y="70" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#916;</text></svg>`,
}

// SetDiagram (operations) 2026-11-15: the summary's shared example, A = {1, 2, 3}, B = {3, 4, 5}, U = {1, ..., 5}.
// Definitions and results are the ones in formulaSummaryData.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const fiveOperationsDiagram = {
  sets: [{ id: 'A' }, { id: 'B' }],
  universe: 'U',
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'outside both' },
  elements: [
    { label: '1', in: ['A'] }, { label: '2', in: ['A'] }, { label: '3', in: ['A', 'B'] }, { label: '4', in: ['B'] }, { label: '5', in: ['B'] },
  ],
  given: '$A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$',
  operations: [
    { id: 'union', name: 'Union', notation: '$A \\cup B$', regions: ['A', 'AB', 'B'], rule: 'belong to $A$ or $B$, the inclusive or',
      formula: '$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$', result: '$A \\cup B = \\{1, 2, 3, 4, 5\\}$', props: 'commutative and associative; identity element $\\emptyset$' },
    { id: 'intersection', name: 'Intersection', notation: '$A \\cap B$', regions: ['AB'], rule: 'belong to both $A$ and $B$',
      formula: '$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$', result: '$A \\cap B = \\{3\\}$', props: 'commutative and associative; identity element $U$' },
    { id: 'complement', name: 'Complement', notation: '$A^c$', regions: ['B', ''], rule: 'are in $U$ but not in $A$',
      formula: '$A^c = \\{x \\in U : x \\notin A\\}$', result: '$A^c = \\{4, 5\\}$', props: '$(A^c)^c = A$; $A \\cup A^c = U$; $A \\cap A^c = \\emptyset$' },
    { id: 'difference', name: 'Set difference', notation: '$A \\setminus B$', regions: ['A'], rule: 'are in $A$ but not in $B$',
      formula: '$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$', result: '$A \\setminus B = \\{1, 2\\}$', props: 'not commutative: $B \\setminus A = \\{4, 5\\}$; $A \\setminus B = A \\cap B^c$' },
    { id: 'symmetric', name: 'Symmetric difference', notation: '$A \\triangle B$', regions: ['A', 'B'], rule: 'are in exactly one of $A$ and $B$',
      formula: '$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$', result: '$A \\triangle B = \\{1, 2, 4, 5\\}$', props: 'commutative and associative; identity element $\\emptyset$; $A \\triangle A = \\emptyset$' },
  ],
};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Set theory methods", items: [
      { skill: "Find the union of two sets", href: "/set-theory/methods#union", desc: "The question asks for the elements in one set **or** the other, or both: $A \\cup B$, \"in at least one of the sets\", \"everyone on either team\".", level: "atomic" },
      { skill: "Find the intersection of two sets", href: "/set-theory/methods#intersection", desc: "The question asks for the elements in **both** sets: $A \\cap B$, \"common to\", \"in $A$ and in $B$\". If nothing is shared, the answer is $\\emptyset$.", level: "atomic" },
      { skill: "Find the difference of two sets", href: "/set-theory/methods#difference", desc: "The question asks for the elements of one set that are **not** in another: $A \\setminus B$ (also written $A - B$), \"in $A$ but not in $B$\". Order matters.", level: "atomic" },
      { skill: "Find the complement of a set", href: "/set-theory/methods#complement", desc: "The question asks for everything **not** in a set, relative to a universal set $U$: $A^c$, \"not in $A$\", \"outside the circle\". Without a stated $U$ the complement is not defined.", level: "atomic" },
      { skill: "Find the symmetric difference of two sets", href: "/set-theory/methods#symmetric-difference", desc: "The question asks for the elements in **exactly one** of two sets: $A \\triangle B$, \"in $A$ or in $B$ but not in both\".", level: "atomic" },
      { skill: "Find a Cartesian product", href: "/set-theory/methods/cartesian-product", desc: "List $A \\times B$ as ordered pairs, first coordinate from $A$ and second from $B$, and count it as $|A| \\cdot |B|$.", level: "composite" },
    ] },
  ],
  hub: { href: "/set-theory/methods", label: "All set theory methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/set-theory/operations')
const keyWords = [
  "set operations",
  "union of sets",
  "intersection of sets",
  "set complement",
  "set difference",
  "symmetric difference",
  "A union B",
  "A intersection B",
  "disjoint sets",
  "set notation",
  "combining sets",
  "set theory operations",
  "union intersection complement",
  "set minus"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj6 — summary: capstone of all five operations
  // Worked examples use the uniform setup A = {1, 2, 3}, B = {3, 4, 5}, U = {1, 2, 3, 4, 5}
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Operation</th>
      <th style="${tableHeaders.summary}">Notation</th>
      <th style="${tableHeaders.summary}">Elements that...</th>
      <th style="${tableHeaders.summary}">Result on A = {1, 2, 3}, &nbsp;B = {3, 4, 5}, &nbsp;U = {1, ..., 5}</th>
      <th style="${tableHeaders.summary}">Key properties</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Union</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∪ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to A or B &nbsp;(inclusive or)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3, 4, 5}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">belong to both A and B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{3}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">commutative, associative; &nbsp;identity = U; &nbsp;empty if A, B disjoint</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Complement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> &nbsp;(also A&apos;, &nbsp;<span style="text-decoration: overline;">A</span>, &nbsp;or U \\ A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in U but not in A &nbsp;(unary operation)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A<sup>c</sup> = {4, 5}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(A<sup>c</sup>)<sup>c</sup> = A; &nbsp;A ∪ A<sup>c</sup> = U; &nbsp;A ∩ A<sup>c</sup> = ∅</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set difference</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B &nbsp;(also A − B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">are in A but not in B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A \\ B = {1, 2}; &nbsp;B \\ A = {4, 5}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">NOT commutative; &nbsp;A \\ B = A ∩ B<sup>c</sup></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetric difference</td>
      <td style="padding: 12px 15px; color: #34495e;">A △ B</td>
      <td style="padding: 12px 15px; color: #34495e;">are in exactly one of A or B</td>
      <td style="padding: 12px 15px; color: #34495e;">{1, 2, 4, 5}</td>
      <td style="padding: 12px 15px; color: #34495e;">commutative, associative; &nbsp;identity = ∅; &nbsp;A △ A = ∅</td>
    </tr>
  </tbody>
</table>
`


// ---------- SECTIONS ----------

// Concept introduction (section 1, "Union") — template C, failure first.
// Running instance: one list of everyone in a chess club or a music club that
// share one member. Old obj1 text is kept in sectionsContent.obj1, unused; its
// seven passages, five formula boxes, link, the union demo frame and its line
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciClubsTable = ciTableOpen(['list', 'names', 'count']) +
  ciRow(['chess club', 'Ana, Ben, Cara', '3']) +
  ciRow(['music club', 'Cara, Dan, Eve', '3'], { shade: true }) +
  ciRow(['both lists joined end to end', 'Ana, Ben, Cara, Cara, Dan, Eve', '6'], { color: '#a4243b', cols: [2] }) +
  ciRow(['everyone in either club, once each', 'Ana, Ben, Cara, Dan, Eve', '5'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
    title: `Key Terms`,
    content: `
- [Union](!/set-theory/definitions#union) — elements in at least one of the sets
- [Intersection](!/set-theory/definitions#intersection) — elements common to both sets
- [Complement](!/set-theory/definitions#complement) — elements in the universal set but not in the given set
- [Set Difference](!/set-theory/definitions#set_difference) — elements in one set but not the other
- [Symmetric Difference](!/set-theory/definitions#symmetric_difference) — elements in exactly one of two sets
- [Universal Set](!/set-theory/definitions#universal_set) — reference set for the complement operation
- [Empty Set](!/set-theory/definitions#empty_set) — identity element for union, annihilator for intersection

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
    link: '',
  },
  obj1: {
    title: `Union`,
    content: `
The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:

@academic[formula_callout:Union
$$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$]@

The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

@academic[formula_callout:Union
$$A \\cup B = \\{1, 2, 3, 4, 5\\}$$]@

The element $3$ appears in both sets but is listed only once in the union.

Union is commutative and associative:

@academic[formula_callout:Commutative Law - Union
$$A \\cup B = B \\cup A$$
/set-theory/formulas#commutative_law_-_union]@

@academic[formula_callout:Associative Law - Union
$$(A \\cup B) \\cup C = A \\cup (B \\cup C)$$
/set-theory/formulas#associative_law_-_union]@

@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

For multiple sets, the union extends naturally:

@academic[formula_callout:Union
$$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$]@

This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Intersection`,
    content: `
The intersection of two sets $A$ and $B$ is the set of elements that belong to both $A$ and $B$:

@academic[formula_callout:Intersection
$$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$$]@

If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

@academic[formula_callout:Intersection
$$A \\cap B = \\{3\\}$$]@

When two sets have no elements in common, their intersection is the empty set, and the sets are called disjoint:

@academic[formula_callout:Intersection
$$A \\cap B = \\emptyset$$]@

@academic[pitfall,aside:true,width:35%:Writing the empty set in braces
Writing $A \\cap B = \\{\\emptyset\\}$ for $A = \\{1, 2\\}$ and $B = \\{3, 4\\}$ names a set with one element, the empty set itself, so $|\\{\\emptyset\\}| = 1$. The intersection is $\\emptyset$, also written $\\{\\}$, with $0$ elements.
[Read more](!#pitfall-writing-the-empty-set-in-braces)]@

Disjointness is read off the intersection directly.

@academic[example:Example
For $A = \\{1, 2\\}$ and $B = \\{3, 4\\}$, no element of $A$ is also an element of $B$, so the membership condition "$x \\in A$ and $x \\in B$" is never met. The intersection is then the set with no elements at all, and its cardinality is $0$.]@

Intersection is commutative and associative:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

For multiple sets:

@academic[formula_callout:Intersection
$$\\bigcap_{i=1}^{n} A_i = A_1 \\cap A_2 \\cap \\cdots \\cap A_n$$]@

This contains only elements that appear in every one of the sets $A_1, A_2, \\ldots, A_n$.


The definition does not stop at finitely many sets. A family $A_1, A_2, A_3, \\ldots$ with one set for every natural number $n$ has an intersection too: the elements that belong to $A_n$ for every $n$, with no exception. When each set lies inside the one before it, the family shrinks step by step. Each new set can only remove elements from the intersection, never add any, so the intersection is contained in every member of the family.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Complement`,
    content: `
The complement of a set $A$ consists of all elements not in $A$. This operation requires a universal set $U$ that contains all elements under consideration:

@academic[formula_callout:Complement
$$A^c = \\{x \\in U : x \\notin A\\}$$]@

Alternative notations include $A'$ and $\\overline{A}$.

If the universal set is $U = \\{1, 2, 3, 4, 5\\}$ and $A = \\{1, 2\\}$, then:

@academic[formula_callout:Complement
$$A^c = \\{3, 4, 5\\}$$]@

The complement depends entirely on the choice of universal set. The same set $A$ has different complements relative to different universal sets.

Taking the complement twice returns the original set:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

Two additional facts hold for any set $A$:`,
  contentAfterRule2AfterRule3: `
@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

Every element either belongs to $A$ or to its complement, but not to both.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Set Difference`,
    content: `
The set difference $A \\setminus B$ (also written $A - B$) contains all elements that belong to $A$ but not to $B$:

@academic[formula_callout:Set Difference
$$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$$]@

If $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, then:

@academic[formula_callout:Set Difference
$$A \\setminus B = \\{1, 2\\}$$]@

@academic[formula_callout:Set Difference
$$B \\setminus A = \\{5\\}$$]@

`,
  contentAfterRule4: `

@academic[pitfall,aside:true,width:35%:Subtracting the sizes
Taking $|A \\setminus B| = |A| - |B| = 4 - 3 = 1$ also removes the $5$, which is not in $A$. Only the shared elements $3$ and $4$ go: $|A \\setminus B| = |A| - |A \\cap B| = 4 - 2 = 2$.
[Read more](!#pitfall-subtracting-the-sizes)]@

The difference is built one element of $A$ at a time. In the example, $1$ and $2$ are not in $B$ and stay, while $3$ and $4$ are in $B$ and are removed. The elements of $B$ serve only as a list of what to take out of $A$, and the result is always a subset of $A$.

Set difference relates to complement: when $B \\subseteq U$, the complement $B^c$ equals $U \\setminus B$. More generally:`,
  contentAfterRule4AfterRule5: `
@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

This expresses difference as an intersection with a complement.


Differences can also be stacked, with one difference taken out of a set. In the example, $A \\setminus B = \\{1, 2\\}$, and removing these two elements from $A$ in turn leaves $A \\setminus (A \\setminus B) = \\{3, 4\\}$. Each stacked difference is still worked out one element at a time, by asking at every step whether the element lies in the set being removed, and no complement or universal set is needed along the way.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Symmetric Difference`,
    content: `
The symmetric difference of $A$ and $B$ contains elements that belong to exactly one of the two sets:

@academic[formula_callout:Symmetric Difference
$$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$$]@

An equivalent definition uses union and intersection:`,
  contentAfterRule6: `
@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:

@academic[formula_callout:Symmetric Difference
$$A \\triangle B = \\{1, 2, 4, 5\\}$$]@

The element $3$ belongs to both sets, so it is excluded from the symmetric difference.

Symmetric difference is commutative and associative:`,
  contentAfterRule6AfterRule7: `
@academic[pitfall,aside:true,width:35%:Keeping only elements in exactly one set
Reading $A \\triangle B \\triangle C$ as the elements in exactly one of the three sets gives $\\{1, 2, 4, 6\\}$ and drops the $3$, which is in all three. Step by step, $\\{1, 2, 4, 5\\} \\triangle \\{3, 5, 6\\} = \\{1, 2, 3, 4, 6\\}$: the elements in an odd number of the sets.
[Read more](!#pitfall-keeping-only-elements-in-exactly-one-set)]@

Because the operation is associative, $A \\triangle B \\triangle C$ can be written without parentheses and computed in either grouping. With $A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$ and $C = \\{3, 5, 6\\}$, the first step gives $A \\triangle B = \\{1, 2, 4, 5\\}$, and the second step compares this set with $C$ element by element.

The symmetric difference with the empty set leaves a set unchanged: $A \\triangle \\emptyset = A$. The symmetric difference of a set with itself is empty: $A \\triangle A = \\emptyset$.
    `,
    before: ``,
    after: ``,
    link: '',
  },

  laws: {
    title: `More Laws of Set Algebra`,
    content: `The commutative, associative and complement laws above came with the operations themselves. A few more laws hold for every set, and together with those they make up the algebra of sets. Each law says that two expressions always name the same set, so one can replace the other inside any calculation.

Combining a set with itself changes nothing, for union and for intersection alike:`,
    identity: `The empty set and the universal set play special roles. The empty set adds nothing to a union and wipes out an intersection. The universal set keeps all of $A$ in an intersection and swallows everything in a union:`,
    distributive: `Union and intersection each spread over the other. Intersection over union works like multiplication over addition. Union over intersection has no counterpart in ordinary arithmetic, since $a + bc$ is not $(a + b)(a + c)$:`,
    complements: `The complement turns the two special sets into each other:`,
    deMorgan: `A complement can be moved inside brackets if the operation inside is switched: the complement of a union is the intersection of the complements, and the complement of an intersection is the union of the complements.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Set Operation Notation`,
    lead: `Five operations, six marks, and more glyph collisions than any other page in the section: the cup and cap, a complement with three spellings, two ways to subtract sets, and a triangle already working three other jobs elsewhere.`,
    inherited: `The braces, set-builder bar, $\\in$ and $\\varnothing$ inside every definition come from [set theory basics](!/set-theory/basics#2); the containment marks from the [subsets page](!/set-theory/subsets).`,
    entries: [
      {
        id: 'cup-cap',
        tex: `$\\cup$ · $\\cap$`,
        read: `union; intersection`,
        means: `The cup collects, the cap filters: $A \\cup B$ holds members of either set, $A \\cap B$ only members of both — **Union** and **Intersection** above. The cup opens upward "to hold everything", the standard hook for keeping them apart.`,
        cases: `Chains of sets grow the marks into big operators with index bounds — $\\bigcup_{i=1}^{n} A_i$, the same enlarging habit $\\Sigma$ has; the shapes deliberately mirror logic's or ($\\vee$) and and ($\\wedge$), catalogued with the [logic symbols](!/math-symbols/math-logic).`,
        confusedWith: `Each other, by rotation. A flipped glance swaps "either" for "both" — and a domain built with $\\cap$ by reflex is usually empty, the error [domain notation](!/functions/domain#2) warns about from the other side.`,
      },
      {
        id: 'complement-three',
        tex: `$A^c$ · $A'$ · $\\overline{A}$`,
        read: `the complement of A`,
        means: `One operation, three spellings: the superscript $c$ (this site's choice), the prime, and the overbar — all meaning "everything in $U$ that is not in $A$", as **Complement** above defines. The mark is meaningless until the universal set is fixed.`,
        cases: `This site's interactive explorers use the prime form $A'$ — expect both when moving between pages; the overbar dominates probability, where complements of events are everywhere.`,
        confusedWith: `The other bars and primes. $\\overline{A}$ shares its stroke with the [complex conjugate](!/complex-numbers/complex-conjugate#notation) and the sample mean; $A'$ with the [derivative prime](!/calculus/derivatives/function#notation) — the object under the mark (a set) is the only tell.`,
      },
      {
        id: 'setminus',
        tex: `$A \\setminus B$`,
        read: `A minus B; the difference of A and B`,
        means: `Subtraction for sets: everything in $A$ that is not in $B$ — **Set Difference** above. The backslash is the set-specific spelling; $A - B$ borrows the arithmetic minus for the same job.`,
        cases: `Order matters — $A \\setminus B \\neq B \\setminus A$ in general; against a universal set the difference becomes complement, $U \\setminus B = B^c$, and [domain notation](!/functions/domain#2) writes "all reals except 2" as $\\mathbb{R} \\setminus \\{2\\}$ with exactly this mark.`,
        confusedWith: `The division slash. $\\setminus$ leans backward, $/$ forward — and unlike numeric subtraction, removing elements never produces "negative" members: subtracting what is not there does nothing.`,
      },
      {
        id: 'symmetric-triangle',
        tex: `$A \\triangle B$`,
        read: `the symmetric difference of A and B`,
        means: `The either-but-not-both operation: $A \\triangle B$ keeps elements of exactly one set — the shared members drop out, as **Symmetric Difference** above shows. Logic knows the pattern as exclusive or.`,
        cases: `Two equivalent spellings mirror the two definitions: $(A \\setminus B) \\cup (B \\setminus A)$ and $(A \\cup B) \\setminus (A \\cap B)$ — one collects the private parts, the other removes the shared core.`,
        sameGlyphElsewhere: `The triangle's fourth job: $\\Delta$ already means [increment](!/calculus/derivatives/differentials#notation) in calculus, the [discriminant](!/algebra/equations/quadratic#notation) in algebra, and the determinant in older linear-algebra texts — between two sets it is an operator, not a quantity.`,
      },
    ],
    symbolsHref: `/math-symbols/set-theory`,
    symbolsLabel: `All set theory symbols`,
    parentHref: `/set-theory`,
    parentLabel: `Set Theory`,
  },
  obj6: {
    title: `Summary: All Five Operations at a Glance`,
    content: `This summary sets out the five operations of the page, one family each; the buttons above the cards show one family at a time. A line under each name says which elements the operation keeps, gives other ways its [notation](!/math-symbols/set-theory) is written, names any identity element and links to its section.

Each family opens with the definition beside its result on one shared example in a universal set of the numbers one to five. Union, intersection and symmetric difference show their commutative and associative laws. The complement adds the double complement and two complement laws, and set difference becomes an intersection with a complement.`,
    formulaSheetAfter: `The definitions are the safest test of any law: pick one element, see where it sits, and follow it through both sides. Union, intersection and symmetric difference can be reordered and regrouped freely, while set difference cannot, so its order has to be kept as written.`,
    before: ``,
    after: ``,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Three mistakes come up often when the operations are carried out by hand. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `All three slips work with sizes or labels instead of the elements themselves. An intersection with nothing in common is $\\emptyset$, not $\\{\\emptyset\\}$; $|A \\setminus B|$ subtracts only the shared elements; and a symmetric difference of three sets keeps the elements that lie in an odd number of them. Listing the elements of the result, and counting how many sets hold each one, catches every slip.`,
    link: '',
  },
  faq: {
    title: `Set Operations FAQ`,
  },
};


const introContent = {
  id: "intro",
  title: `Combining and Manipulating Sets`,
  content: `
Set operations combine [sets](!/set-theory) to form new sets. These operations — union, intersection, complement, difference, and symmetric difference — provide the tools for manipulating collections and form the basis for the algebraic [rules](!/set-theory/rules) that govern set theory. Visualizing these operations through [Venn diagrams](!/set-theory/venn-diagrams) makes their behavior immediately clear.
  `,
};


// Five questions. The five that merely restated a section heading were cut;
// three were invented from confusions the notation section names explicitly.
// FAQ pass 2026-10-31: kept the four. Added the empty intersection of nested
// infinite intervals (fact box under "Intersection"), why union cannot be
// built from differences (fact box under "Set Difference") and what a
// three-set symmetric difference holds (pitfall under "Symmetric
// Difference"). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "What is the difference between union and intersection?",
    answer: "Union collects, intersection filters. A ∪ B holds every element belonging to A or B or both, so it is at least as large as either set. A ∩ B holds only the elements the two sets share, so it is no larger than either. Shade both regions on the [two-set Venn explorer](!/set-theory/visual-tools/two-sets-basic-venn) to compare them directly.",
    sectionId: "1"
  },
  obj2: {
    question: "What are the different symbols for the complement of a set?",
    answer: "Three spellings mean the same thing: Aᶜ with a superscript c, A′ with a prime, and Ā with an overbar. All denote every element of the universal set U that is not in A. This site writes Aᶜ in prose and A′ in the interactive tools; probability texts prefer the overbar. See [all set theory symbols](!/math-symbols/set-theory).",
    sectionId: "3"
  },
  obj3: {
    question: "Is set difference commutative?",
    answer: "No. A \\ B keeps the elements of A that are not in B, while B \\ A keeps the elements of B that are not in A — two different sets. With A = {1, 2, 3} and B = {3, 4, 5}, A \\ B is {1, 2} and B \\ A is {4, 5}. Union and intersection are commutative; difference is not.",
    sectionId: "4"
  },
  obj4: {
    question: "How does set difference relate to complement?",
    answer: "Every difference is an intersection in disguise: A \\ B = A ∩ Bᶜ. Removing the elements of B from A is the same as keeping the elements of A that lie in the complement of B. The identity matters because it turns difference, the one non-commutative operation, into intersection, whose algebra is already familiar.",
    sectionId: "4"
  },
  obj5: {
    question: "Can an intersection of infinitely many infinite sets be empty?",
    answer: "Yes. The intervals $(0, 1)$, $(0, \\frac{1}{2})$, $(0, \\frac{1}{3})$, and so on each hold infinitely many numbers, and each lies inside the one before, yet no number is in all of them. Any $x > 0$ drops out as soon as $\\frac{1}{n} \\le x$, and no $x \\le 0$ was ever in. With the closed intervals $[0, \\frac{1}{n}]$ instead, the point $0$ survives and the intersection is $\\{0\\}$.",
    sectionId: "2"
  },
  obj6: {
    question: "Can union be written using only set difference?",
    answer: "No. Every difference $X \\setminus Y$ is a subset of $X$, so any formula built only from differences stays inside its first set, while $A \\cup B$ usually reaches outside $A$. Intersection, by contrast, can be built this way: $A \\setminus (A \\setminus B) = A \\cap B$. With $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$, removing $A \\setminus B = \\{1, 2\\}$ from $A$ leaves $\\{3, 4\\}$.",
    sectionId: "4"
  },
  obj7: {
    question: "What does $A \\triangle B \\triangle C$ contain?",
    answer: "The elements that lie in an odd number of the three sets: exactly one of them, or all three. It is not just the elements in exactly one set. With $A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$ and $C = \\{3, 5, 6\\}$, the result is $\\{1, 2, 3, 4, 6\\}$: the $3$ is in all three sets and stays, while the $5$ is in two and drops out. The grouping does not matter, since the operation is associative.",
    sectionId: "5"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Set Operations",
    "description": "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
    "url": "https://www.learnmathclass.com/set-theory/operations",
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
      "name": "Set Operations"
    },
    "teaches": [
      "Union of sets",
      "Intersection of sets",
      "Complement relative to universal set",
      "Set difference",
      "Symmetric difference"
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
        "name": "Operations",
        "item": "https://www.learnmathclass.com/set-theory/operations"
      }
    ]
  }
}


  // Operation A demonstration units: frozen tool state + attached explanation
  // panel + tool link, one frame. Rendered as content-array items.
  const VENN_TOOL = '/set-theory/visual-tools/two-sets-basic-venn';
  const conceptIntroFigures = {
    clubsTable: ciClubsTable,
  };

  const demoUnits = {
    union: demoUnitFrame({
      svg: twoSetsVennDiagrams.union,
      caption: 'A &#8746; B, frozen',
      text: 'Both circles shaded as one region: every element of A, of B, or of both &#8212; the inclusive &#8220;or&#8221; made visible. Watch the union highlight for sets you configure yourself on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    intersection: demoUnitFrame({
      svg: twoSetsVennDiagrams.intersection,
      caption: 'A &#8745; B, frozen',
      text: 'Only the lens where the circles overlap is shaded &#8212; the elements A and B share. Switch to disjoint sets and watch this region empty out on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    complement: demoUnitFrame({
      svg: twoSetsVennDiagrams.complementA,
      caption: 'A&#8242;, frozen',
      text: 'Everything inside the universe U except circle A is shaded &#8212; the complement drawn against its reference set. Flip between A&#8242;, B&#8242;, and the De Morgan combinations on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    difference: demoUnitFrame({
      svg: twoSetsVennDiagrams.differenceAB,
      caption: 'A &#8726; B, frozen',
      text: 'Only the crescent of A lying outside B is shaded: the elements of A that are not in B. Compare it with B &#8726; A &#8212; the opposite crescent &#8212; on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    symmetricDifference: demoUnitFrame({
      svg: twoSetsVennDiagrams.symmetricDifference,
      caption: 'A &#9651; B, frozen',
      text: 'Both crescents shaded with the shared lens carved out: the elements belonging to exactly one of the two sets. See how it equals (A &#8726; B) &#8746; (B &#8726; A) on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'writing-the-empty-set-in-braces', name: `Writing the empty set in braces`, errorAt: 1,
        what: `When two sets share no elements, their intersection is written as $\\{\\emptyset\\}$ instead of $\\emptyset$. The braces turn the empty set into an element, so the answer becomes a set with one element instead of a set with none.`,
        wrong: [`For $A = \\{1, 2\\}$ and $B = \\{3, 4\\}$,`, `No element is shared, so $A \\cap B = \\{\\emptyset\\}$.`],
        right: [`For $A = \\{1, 2\\}$ and $B = \\{3, 4\\}$,`, `No $x$ satisfies both $x \\in A$ and $x \\in B$, so the intersection has no elements: $A \\cap B = \\emptyset$, also written $\\{\\}$. The set $\\{\\emptyset\\}$ is a different set: its one element is $\\emptyset$, so $|\\{\\emptyset\\}| = 1$ while $|\\emptyset| = 0$.`],
        why: `Answers are usually written inside braces, such as $A \\cap B = \\{3\\}$, and the empty answer gets braces by the same habit. The symbol $\\emptyset$ already stands for a whole set.`,
        check: `$A \\cap B$ is always a subset of $A$. Here $\\emptyset$ is not an element of $A = \\{1, 2\\}$, so $\\{\\emptyset\\}$ is not a subset of $A$ and cannot be $A \\cap B$.` },
      { id: 'subtracting-the-sizes', name: `Subtracting the sizes`, errorAt: 1,
        what: `The size of $A \\setminus B$ is found as $|A| - |B|$, as if every element of $B$ were taken out of $A$. Elements of $B$ that are not in $A$ have nothing to remove, so the count comes out too small.`,
        wrong: [`For $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$,`, `The size is given as $|A \\setminus B| = 4 - 3 = 1$.`],
        right: [`For $A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$,`, `Only $3$ and $4$ are in both sets, so $A \\setminus B = \\{1, 2\\}$ and $|A \\setminus B| = |A| - |A \\cap B| = 4 - 2 = 2$.`],
        why: `The alternative notation $A - B$ looks like subtraction of numbers, where every unit of the second amount is taken away.`,
        check: `List the elements of the result instead of computing its size. The size formula can even give a negative number: for $\\{1\\} \\setminus \\{2, 3\\}$ it gives $1 - 2 = -1$, while the difference is $\\{1\\}$, with $1$ element.` },
      { id: 'keeping-only-elements-in-exactly-one-set', name: `Keeping only elements in exactly one set`, errorAt: 1,
        what: `The two-set description, "elements in exactly one of $A$ or $B$", is carried over to three sets. For $A \\triangle B \\triangle C$ this drops the elements that belong to all three sets.`,
        wrong: [`With $A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$ and $C = \\{3, 5, 6\\}$,`, `The elements in exactly one set are $1, 2, 4$ and $6$, so $A \\triangle B \\triangle C$ is given as $\\{1, 2, 4, 6\\}$.`],
        right: [`With $A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$ and $C = \\{3, 5, 6\\}$,`, `$A \\triangle B = \\{1, 2, 4, 5\\}$, and $\\{1, 2, 4, 5\\} \\triangle \\{3, 5, 6\\} = \\{1, 2, 3, 4, 6\\}$. The element $3$ is removed in the first step, because it is in both $A$ and $B$, and comes back in the second, because it is in $C$ but no longer in $A \\triangle B$. The element $5$ is in $A \\triangle B$ and in $C$, so it is removed.`],
        why: `For two sets, "in exactly one" and "in an odd number" of the sets mean the same thing, so the difference shows only with three or more sets.`,
        check: `Count for each element how many of the sets contain it; the element stays when that count is odd. Here $3$ is in three sets and stays, $5$ is in two and goes. The other grouping gives the same answer: $B \\triangle C = \\{4, 6\\}$ and $\\{1, 2, 3\\} \\triangle \\{4, 6\\} = \\{1, 2, 3, 4, 6\\}$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'union', name: 'Union', sub: 'Keeps the elements that belong to $A$ or $B$, the inclusive or; its identity element is $\\emptyset$. [Union](!#1) defines it and states its laws.', pairs: [
        [{ formula: '$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$', text: 'An element that lies in both sets is taken once.' },
         { formula: '$A \\cup B = \\{1, 2, 3, 4, 5\\}$', text: 'The result for $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$.' }],
        [{ formula: '$A \\cup B = B \\cup A$', text: 'Commutative: the order of the two sets does not matter.' },
         { formula: '$(A \\cup B) \\cup C = A \\cup (B \\cup C)$', text: 'Associative: the brackets can move freely.' }],
      ] },
      { id: 'intersection', name: 'Intersection', sub: 'Keeps the elements that belong to both $A$ and $B$; its identity element is $U$. [Intersection](!#2) defines it and states its laws.', pairs: [
        [{ formula: '$A \\cap B = \\{x : x \\in A \\text{ and } x \\in B\\}$', text: 'Only the shared elements survive.' },
         { formula: '$A \\cap B = \\{3\\}$', text: 'The result for $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$.' }],
        [{ formula: '$A \\cap B = B \\cap A$', text: 'Commutative: the order of the two sets does not matter.' },
         { formula: '$(A \\cap B) \\cap C = A \\cap (B \\cap C)$', text: 'Associative: the brackets can move freely.' }],
        [{ formula: '$A \\cap B = \\emptyset$', text: 'The result when $A$ and $B$ are disjoint.' }, ''],
      ] },
      { id: 'complement', name: 'Complement', sub: "Keeps the elements of $U$ that are not in $A$, from one set only; also written $A'$, $\\overline{A}$ or $U \\setminus A$. See [complement](!#3).", pairs: [
        [{ formula: '$A^c = \\{x \\in U : x \\notin A\\}$', text: 'The complement depends on the universal set $U$.' },
         { formula: '$A^c = \\{4, 5\\}$', text: 'The result for $A = \\{1, 2, 3\\}$ in $U = \\{1, 2, 3, 4, 5\\}$.' }],
        [{ formula: '$(A^c)^c = A$', text: 'Taking the complement twice returns the original set.' }, ''],
        [{ formula: '$A \\cup A^c = U$', text: 'A set and its complement together fill the universal set.' },
         { formula: '$A \\cap A^c = \\emptyset$', text: 'A set and its complement share no element.' }],
      ] },
      { id: 'difference', name: 'Set difference', sub: 'Keeps the elements that are in $A$ but not in $B$; also written $A - B$. See [set difference](!#4).', pairs: [
        [{ formula: '$A \\setminus B = \\{x : x \\in A \\text{ and } x \\notin B\\}$', text: 'Elements are only ever taken away from $A$.' },
         { formula: '$A \\setminus B = \\{1, 2\\}, \\quad B \\setminus A = \\{4, 5\\}$', text: 'For $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$ the two orders differ, so difference is not commutative.' }],
        [{ formula: '$A \\setminus B = A \\cap B^c$', text: 'A difference is an intersection with a complement.' }, ''],
      ] },
      { id: 'symmetric', name: 'Symmetric difference', sub: 'Keeps the elements that are in exactly one of $A$ and $B$; its identity element is $\\emptyset$. See [symmetric difference](!#5).', pairs: [
        [{ formula: '$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$', text: 'What each set has that the other lacks.' },
         { formula: '$A \\triangle B = (A \\cup B) \\setminus (A \\cap B)$', text: 'The same set: the union with the overlap removed.' }],
        [{ formula: '$A \\triangle B = \\{1, 2, 4, 5\\}$', text: 'The result for $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$.' },
         { formula: '$A \\triangle A = \\emptyset$', text: 'A set leaves nothing when compared with itself.' }],
        [{ formula: '$A \\triangle B = B \\triangle A$', text: 'Commutative: the order of the two sets does not matter.' },
         { formula: '$(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$', text: 'Associative: the brackets can move freely.' }],
      ] },
    ],
  };

  return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    sectionsContent,
    introContent,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Set Operations: Union, Intersection, Complement & More | Learn Math Class",
      description: "Learn set operations: union, intersection, complement, set difference, and symmetric difference. Understand notation, properties, and how to combine sets.",
      keywords: keyWords.join(", "),
      url: "/set-theory/operations",
      name: "Set Operations"
    },
  }
}
   }
const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function SetOperationsPage({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A school wants one list of everyone in the chess club or the music club.`,
        content: [
          `The obvious move is to put the two club lists together.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `Joining the two lists end to end gives 6 names for 5 people.`,
        content: [
          ciTable('clubsTable'),
          `Cara is in both clubs. A list of everyone in either club names her once.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Pooling two collections means taking each member once, whether it is in one collection or in both.`,
        content: [
          `The word "or" here is inclusive — elements belonging to both sets are included. If $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$, then:`,
          `@academic[formula_callout:Union
$$A \\cup B = \\{1, 2, 3, 4, 5\\}$$]@`,
          `The element $3$ appears in both sets but is listed only once in the union.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [union](!/set-theory/definitions#union) of sets $A$ and $B$ is the set $A \\cup B$ of elements that belong to $A$, to $B$, or to both.`,
        formula: [
          `The union of two sets $A$ and $B$ is the set of elements that belong to $A$ or $B$ or both:`,
          `@academic[formula_callout:Union
$$A \\cup B = \\{x : x \\in A \\text{ or } x \\in B\\}$$]@`,
        ],
        footer: `So the union of the two clubs is the set of $5$ people: Ana, Ben, Cara, Dan and Eve.`,
      },
      {
        id: 'kind',
        lead: `Union behaves like addition: order and grouping do not matter, and it extends to any number of sets.`,
        content: [
          `Union is commutative and associative:`,
          <Theorem key={'thm-union-commutative'} id="union-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-union-associative'} id="union-associative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@`,
          `For multiple sets, the union extends naturally:`,
          `@academic[formula_callout:Union
$$\\bigcup_{i=1}^{n} A_i = A_1 \\cup A_2 \\cup \\cdots \\cup A_n$$]@`,
          `This contains every element that appears in at least one of the sets $A_1, A_2, \\ldots, A_n$.`,
          <div key={'unit-union'} dangerouslySetInnerHTML={{ __html: demoUnits.union }} />,
          `Everything that follows in set algebra — distributive laws, De Morgan's laws, inclusion–exclusion — begins with this simplest act of pooling two collections into one.`,
        ],
      },
      {
        id: 'caveat',
        lead: `When sets overlap, the size of the union is not the sum of the sizes.`,
        content: [
          `$|A \\cup B| = |A| + |B| - |A \\cap B|$, here $3 + 3 - 1 = 5$. The overlap is itself the next operation, [intersection](!/set-theory/operations#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers intersection, complement, set difference, symmetric difference and a summary of all five operations.`,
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
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-intersection-commutative'} id="intersection-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-associative'} id="intersection-associative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <div key={'unit-intersection'} dangerouslySetInnerHTML={{ __html: demoUnits.intersection }} />,
          `Intersection is union's natural counterpart, and the interplay between the two — each distributing over the other — drives most of the algebra ahead.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-involution-law'} id="involution-law" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
          <Theorem key={'thm-complement-law-union'} id="complement-law-union" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-complement-law-intersection'} id="complement-law-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2AfterRule3,
          <div key={'unit-complement'} dangerouslySetInnerHTML={{ __html: demoUnits.complement }} />,
          `Complementation is the only unary operation of the five, and the bridge between set algebra and logic: it is negation, drawn as a region.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-difference-not-commutative'} id="difference-not-commutative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-difference-count'} id="difference-count" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4,
          <Theorem key={'thm-difference-as-intersection'} id="difference-as-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4AfterRule5,
          <div key={'unit-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.difference }} />,
          `The identity $A \\setminus B = A \\cap B^c$ is worth internalizing — it turns every difference into an intersection, whose algebra you already know.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-symmetric-difference-two-forms'} id="symmetric-difference-two-forms" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule6,
          <Theorem key={'thm-symmetric-difference-laws'} id="symmetric-difference-laws" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule6AfterRule7,
          <div key={'unit-symmetric-difference'} dangerouslySetInnerHTML={{ __html: demoUnits.symmetricDifference }} />,
          `With symmetric difference the toolkit is complete: five operations, closed over sets, ready for the algebraic rules that organize them.`,
        ]
    },

    {
        id:'laws',
        title:sectionsContent.laws.title,
        link:sectionsContent.laws.link,
        content:[
          sectionsContent.laws.content,
          <Theorem key={'thm-union-idempotent'} id="union-idempotent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-idempotent'} id="intersection-idempotent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.laws.identity,
          <Theorem key={'thm-union-identity'} id="union-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-identity'} id="intersection-identity" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-union-annihilation'} id="union-annihilation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-annihilation'} id="intersection-annihilation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.laws.distributive,
          <Theorem key={'thm-union-distributes-over-intersection'} id="union-distributes-over-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-intersection-distributes-over-union'} id="intersection-distributes-over-union" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.laws.complements,
          <Theorem key={'thm-complement-of-universal'} id="complement-of-universal" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-complement-of-empty'} id="complement-of-empty" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.laws.deMorgan,
          <Theorem key={'thm-de-morgan-union'} id="de-morgan-union" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-de-morgan-intersection'} id="de-morgan-intersection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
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
            sheet={setTheoryNotationSheet}
            current={'/set-theory/operations'}
          />,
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
            id="set-operation-pitfalls"
            title="Common pitfalls with set operations"
            source="/set-theory/operations"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // obj6: NEW capstone — all five operations at a glance
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'formula-summary'}
            id="set-operation-formula-summary"
            title="Set operations and their laws"
            source="/set-theory/operations"
            related={{ href: '/set-theory/formulas', label: 'All set theory formulas' }}
            after={sectionsContent.obj6.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
          <DiagramFrame
            key={'set-diagram-five-operations'}
            id="five-set-operations-venn"
            title="The five operations on one Venn diagram"
            source="/set-theory/operations"
            before="The same shared example as a picture: pick an operation to shade the regions it keeps, or click regions to build a set of your own."
          >
            <SetDiagram data={fiveOperationsDiagram} variant="operations" theme={setDiagramTheme} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Operations on Sets</h1>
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
   <Sections sections={genericSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}