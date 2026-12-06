

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){
// const keyWords = [
//   "set relationships",
//   "equal sets",
//   "equivalent sets",
//   "disjoint sets",
//   "overlapping sets",
//   "partition of a set",
//   "mutually exclusive sets",
//   "pairwise disjoint",
//   "equal vs equivalent sets",
//   "sets with same cardinality",
//   "set equality proof",
//   "partition definition",
//   "sets no common elements",
//   "how sets relate"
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

//   // obj6 — summary: capstone of the five relationship types
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Relationship</th>
//       <th style="${tableHeaders.summary}">Defining condition</th>
//       <th style="${tableHeaders.summary}">Example</th>
//       <th style="${tableHeaders.summary}">Key distinguishing fact</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equal sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same elements: &nbsp;∀x &nbsp;(x ∈ A ⇔ x ∈ B)</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} = {3, 1, 2}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proved by mutual <a href="/set-theory/subsets" style="${linkStyle}">subset</a> containment &nbsp;(A ⊆ B and B ⊆ A)</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equivalent sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same <a href="/set-theory/cardinality" style="${linkStyle}">cardinality</a>: &nbsp;|A| = |B|</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{a, b, c} ~ {1, 2, 3}; &nbsp;ℕ ~ ℤ</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equal ⇒ equivalent, but not the other way around</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Disjoint sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no common elements: &nbsp;A ∩ B = ∅</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} and {4, 5, 6}; &nbsp;evens and odds</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">called &quot;mutually exclusive&quot; in <a href="/probability/events" style="${linkStyle}">probability</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overlapping sets</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B ≠ ∅, &nbsp;A ⊄ B, &nbsp;B ⊄ A</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} and {2, 3, 4}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both A \\ B and B \\ A are non-empty &nbsp;(lens-shaped Venn intersection)</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Partition &nbsp;(of S)</td>
//       <td style="padding: 12px 15px; color: #34495e;">non-empty, pairwise disjoint subsets whose union = S</td>
//       <td style="padding: 12px 15px; color: #34495e;">{evens, odds} of ℤ; &nbsp;residue classes mod n</td>
//       <td style="padding: 12px 15px; color: #34495e;">every element of S belongs to exactly one piece</td>
//     </tr>
//   </tbody>
// </table>
// `

// //   const sectionsContent = {
// //     obj0: {
// //   title: `Key Terms`,
// //   content: `
// // - [Equal Sets](!/set-theory/definitions#equal_sets) — sets containing exactly the same elements
// // - [Equivalent Sets](!/set-theory/definitions#equivalent_sets) — sets with the same cardinality
// // - [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — sets with no common elements
// // - [Overlapping Sets](!/set-theory/definitions#overlapping_sets) — sets sharing at least one element
// // - [Partition](!/set-theory/definitions#partition) — non-overlapping subsets that cover the whole set
// // - [Subset](!/set-theory/definitions#subset) — equality is proved via mutual subset containment`,
// //   before: ``,
// //   after: `
// // @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
// //   link: '',
// // },
 
// //   obj1: {
// //     title: `Equal Sets`,
// //     content: `
// // Two sets $A$ and $B$ are equal if they contain exactly the same elements:

// // $$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$$

// // Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition does not matter: $\\{1, 2, 2, 3\\} = \\{1, 2, 3\\}$. Only membership determines equality.

// // The standard method for proving two sets are equal is to show mutual [subset](!/set-theory/subsets) containment:

// // $$A = B \\iff (A \\subseteq B) \\land (B \\subseteq A)$$

// // This reduces the problem to two subset proofs: show every element of $A$ belongs to $B$, then show every element of $B$ belongs to $A$.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj2: {
// //     title: `Equivalent Sets`,
// //     content: `
// // Two sets are equivalent if they have the same [cardinality](!/set-theory/cardinality):

// // $$|A| = |B|$$

// // This means a bijection exists between $A$ and $B$ — a one-to-one correspondence pairing each element of $A$ with exactly one element of $B$.

// // Equal sets are always equivalent: if $A = B$, then certainly $|A| = |B|$. However, equivalent sets need not be equal.

// // The sets $\\{a, b, c\\}$ and $\\{1, 2, 3\\}$ are equivalent (both have cardinality $3$) but not equal (they contain different elements). The sets $\\mathbb{N}$ and $\\mathbb{Z}$ are equivalent (both countably infinite) but not equal ($\\mathbb{Z}$ contains negative integers).
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj3: {
// //     title: `Disjoint Sets`,
// //     content: `
// // Two sets are disjoint if they have no elements in common:

// // $$A \\cap B = \\emptyset$$

// // The sets $\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$ are disjoint. The set of even integers and the set of odd integers are disjoint.

// // For a collection of more than two sets, the sets are pairwise disjoint if every pair is disjoint:

// // $$A_i \\cap A_j = \\emptyset \\quad \\text{for all } i \\neq j$$

// // Pairwise disjoint sets have no overlap whatsoever — no element belongs to more than one set in the collection.

// // In [probability](!/probability/events), disjoint events are called mutually exclusive: if one occurs, the others cannot.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj4: {
// //     title: `Overlapping Sets`,
// //     content: `
// // Two sets overlap if they share at least one element but neither is a [subset](!/set-theory/subsets) of the other:

// // $$A \\cap B \\neq \\emptyset \\quad \\text{and} \\quad A \\not\\subseteq B \\quad \\text{and} \\quad B \\not\\subseteq A$$

// // This means each set contains elements the other lacks, yet they also have common elements.

// // The sets $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: they share $2$ and $3$, but $1$ belongs only to the first and $4$ belongs only to the second.

// // In a [Venn diagram](!/set-theory/venn-diagrams), overlapping sets appear as circles that intersect but neither contains the other. The lens-shaped intersection region is non-empty, and both the $A \\setminus B$ and $B \\setminus A$ regions are also non-empty.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj5: {
// //     title: `Partitions`,
// //     content: `
// // A partition of a set $S$ is a collection of non-empty, pairwise disjoint subsets whose union equals $S$:

// // $$\\{A_1, A_2, \\ldots, A_n\\} \\text{ partitions } S \\iff \\begin{cases} A_i \\neq \\emptyset & \\text{for all } i \\\\ A_i \\cap A_j = \\emptyset & \\text{for } i \\neq j \\\\ A_1 \\cup A_2 \\cup \\cdots \\cup A_n = S \\end{cases}$$

// // Every element of $S$ belongs to exactly one subset in the partition.

// // Examples:

// // - $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$ partitions $\\{1, 2, 3, 4, 5\\}$

// // - The sets of even and odd integers partition $\\mathbb{Z}$

// // - Residue classes modulo $n$ partition $\\mathbb{Z}$ into $n$ subsets

// // Partitions arise naturally in classification problems and connect to equivalence relations. The [law of total probability](!/probability/total-probability) relies on partitions: if events $B_1, B_2, \\ldots, B_n$ partition the sample space, probabilities can be computed by summing over the partition.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// //   obj6: {
// //     title: `Summary: How Sets Relate`,
// //     content: `
// // The five relationships introduced above describe the main ways sets can be related to one another — from identity, through size equivalence, through varying degrees of overlap, to the multi-set case of partitioning. The capstone table below collects them all with the defining condition, a worked example, and the key fact that distinguishes each relationship from the others.
// //     `,
// //     before: ``,
// //     after: ``,
// //     link: '',
// //   },
// // };



// // ---------- SECTIONS ----------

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
// - [Equal Sets](!/set-theory/definitions#equal_sets) — sets containing exactly the same elements
// - [Equivalent Sets](!/set-theory/definitions#equivalent_sets) — sets with the same cardinality
// - [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — sets with no common elements
// - [Overlapping Sets](!/set-theory/definitions#overlapping_sets) — sets sharing at least one element
// - [Partition](!/set-theory/definitions#partition) — non-overlapping subsets that cover the whole set
// - [Subset](!/set-theory/definitions#subset) — equality is proved via mutual subset containment`,
//     before: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//     link: '',
//   },

//   obj1: {
//     title: `Equal Sets`,
//     content: `
// Two sets $A$ and $B$ are equal if they contain exactly the same elements:

// $$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$$

// The two [logic symbols](!/math-symbols/math-logic) in this criterion read naturally: $\\forall$ means 'for all' and $\\iff$ means 'if and only if'.

// Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition does not matter: $\\{1, 2, 2, 3\\} = \\{1, 2, 3\\}$. Only membership determines equality.

// The standard method for proving two sets are equal is to show mutual [subset](!/set-theory/subsets) containment:

// @academic[formula_callout:Set Equality Criterion
// $$A = B \\iff (A \\subseteq B) \\land (B \\subseteq A)$$
// /set-theory/formulas#set_equality_criterion]@

// @academic[formulas_link:Browse all set theory formulas
// /set-theory/formulas]@

// This reduces the problem to two subset proofs: show every element of $A$ belongs to $B$, then show every element of $B$ belongs to $A$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Equivalent Sets`,
//     content: `
// Two sets are equivalent if they have the same [cardinality](!/set-theory/cardinality):

// $$|A| = |B|$$

// This means a bijection exists between $A$ and $B$ — a one-to-one correspondence pairing each element of $A$ with exactly one element of $B$.

// Equal sets are always equivalent: if $A = B$, then certainly $|A| = |B|$. However, equivalent sets need not be equal.

// The sets $\\{a, b, c\\}$ and $\\{1, 2, 3\\}$ are equivalent (both have cardinality $3$) but not equal (they contain different elements). The sets $\\mathbb{N}$ and $\\mathbb{Z}$ are equivalent (both countably infinite) but not equal ($\\mathbb{Z}$ contains negative integers).
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Disjoint Sets`,
//     content: `
// Two sets are disjoint if they have no elements in common:

// $$A \\cap B = \\emptyset$$

// The sets $\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$ are disjoint. The set of even integers and the set of odd integers are disjoint.

// For a collection of more than two sets, the sets are pairwise disjoint if every pair is disjoint:

// $$A_i \\cap A_j = \\emptyset \\quad \\text{for all } i \\neq j$$

// Pairwise disjoint sets have no overlap whatsoever — no element belongs to more than one set in the collection.

// In [probability](!/probability/events), disjoint events are called mutually exclusive: if one occurs, the others cannot.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Overlapping Sets`,
//     content: `
// Two sets overlap if they share at least one element but neither is a [subset](!/set-theory/subsets) of the other:

// $$A \\cap B \\neq \\emptyset \\quad \\text{and} \\quad A \\not\\subseteq B \\quad \\text{and} \\quad B \\not\\subseteq A$$

// This means each set contains elements the other lacks, yet they also have common elements.

// The sets $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: they share $2$ and $3$, but $1$ belongs only to the first and $4$ belongs only to the second.

// In a [Venn diagram](!/set-theory/venn-diagrams), overlapping sets appear as circles that intersect but neither contains the other. The lens-shaped intersection region is non-empty, and both the $A \\setminus B$ and $B \\setminus A$ regions are also non-empty.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Partitions`,
//     content: `
// A partition of a set $S$ is a collection of non-empty, pairwise disjoint subsets whose union equals $S$:

// $$\\{A_1, A_2, \\ldots, A_n\\} \\text{ partitions } S \\iff \\begin{cases} A_i \\neq \\emptyset & \\text{for all } i \\\\ A_i \\cap A_j = \\emptyset & \\text{for } i \\neq j \\\\ A_1 \\cup A_2 \\cup \\cdots \\cup A_n = S \\end{cases}$$

// Every element of $S$ belongs to exactly one subset in the partition.

// Examples:

// - $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$ partitions $\\{1, 2, 3, 4, 5\\}$

// - The sets of even and odd integers partition $\\mathbb{Z}$

// - Residue classes modulo $n$ partition $\\mathbb{Z}$ into $n$ subsets

// Partitions arise naturally in classification problems and connect to equivalence relations. The [law of total probability](!/probability/total-probability) relies on partitions: if events $B_1, B_2, \\ldots, B_n$ partition the sample space, probabilities can be computed by summing over the partition.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Summary: How Sets Relate`,
//     content: `
// The five relationships introduced above describe the main ways sets can be related to one another — from identity, through size equivalence, through varying degrees of overlap, to the multi-set case of partitioning. The capstone table below collects them all with the defining condition, a worked example, and the key fact that distinguishes each relationship from the others.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };




//  const introContent = {
//   id: "intro",
//   title: `How Sets Compare and Connect`,
//   content: `
// Beyond [subset](!/set-theory/subsets) containment, sets can relate to one another in several ways. Two sets may be equal, equivalent in size, disjoint, or overlapping. Understanding these relationships clarifies how collections compare and interact, and leads to the concept of a partition — a way of dividing a set into non-overlapping pieces.
//   `,
// };

// const faqQuestions = {
//   obj1: {
//     question: "When are two sets equal?",
//     answer: "Two sets are equal if they contain exactly the same elements. Order and repetition don't matter — only membership. Prove equality by showing A ⊆ B and B ⊆ A.",
//     sectionId: "1"
//   },
//   obj2: {
//     question: "What is the difference between equal and equivalent sets?",
//     answer: "Equal sets have identical elements. Equivalent sets have the same cardinality (size) but may contain different elements. Equal implies equivalent, but not vice versa.",
//     sectionId: "2"
//   },
//   obj3: {
//     question: "What are disjoint sets?",
//     answer: "Two sets are disjoint if they share no elements — their intersection is empty: A ∩ B = ∅. In probability, disjoint events are called mutually exclusive.",
//     sectionId: "3"
//   },
//   obj4: {
//     question: "What does pairwise disjoint mean?",
//     answer: "A collection of sets is pairwise disjoint if every pair has empty intersection: Aᵢ ∩ Aⱼ = ∅ for all i ≠ j. No element belongs to more than one set.",
//     sectionId: "3"
//   },
//   obj5: {
//     question: "What are overlapping sets?",
//     answer: "Sets overlap when they share at least one element but neither is a subset of the other. Each contains elements the other lacks, yet their intersection is non-empty.",
//     sectionId: "4"
//   },
//   obj6: {
//     question: "What is a partition of a set?",
//     answer: "A partition divides a set S into non-empty, pairwise disjoint subsets whose union equals S. Every element of S belongs to exactly one subset in the partition.",
//     sectionId: "5"
//   },
//   obj7: {
//     question: "How do you prove two sets are equal?",
//     answer: "Show mutual subset containment: prove every element of A belongs to B, then prove every element of B belongs to A. This establishes A = B.",
//     sectionId: "1"
//   },
//   obj8: {
//     question: "Can equivalent sets have different elements?",
//     answer: "Yes. Equivalent sets only need the same cardinality. For example, {a, b, c} and {1, 2, 3} are equivalent (both size 3) but not equal (different elements).",
//     sectionId: "2"
//   },
//   obj9: {
//     question: "How are partitions used in probability?",
//     answer: "If events B₁, B₂, ..., Bₙ partition the sample space, the law of total probability lets you compute P(A) by summing P(A|Bᵢ)P(Bᵢ) over the partition.",
//     sectionId: "5"
//   },
//   obj10: {
//     question: "What is an example of a partition?",
//     answer: "The even and odd integers partition ℤ. Residue classes modulo n partition ℤ into n subsets. Each integer belongs to exactly one class.",
//     sectionId: "5"
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Set Relationships",
//     "description": "Learn how sets relate: equal sets, equivalent sets, disjoint and overlapping sets, and partitions. Understand set equality proofs and pairwise disjoint collections.",
//     "url": "https://www.learnmathclass.com/set-theory/relationships",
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
//       "name": "Set Relationships"
//     },
//     "teaches": [
//       "Equal sets and equality proofs",
//       "Equivalent sets and cardinality",
//       "Disjoint and pairwise disjoint sets",
//       "Overlapping sets",
//       "Partitions of a set"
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
//         "name": "Relationships",
//         "item": "https://www.learnmathclass.com/set-theory/relationships"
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
//     summaryTable,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Set Relationships: Equal, Equivalent, Disjoint & Partitions | Learn Math Class",
//       description: "Learn how sets relate: equal sets, equivalent sets, disjoint and overlapping sets, and partitions. Understand set equality proofs and pairwise disjoint collections.",
//       keywords: keyWords.join(", "),
//       url: "/set-theory/relationships",
//       name: "Set Relationships"
//     },
//   }
// }
//    }


 

// export default function SetRelationshipsPage({seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas}) {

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

//     // obj6: NEW capstone — how sets relate at a glance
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
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Page Title</h1>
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
//       <KeyTermsCard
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
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import twoSetsVennDiagrams from '@/app/components/venn-diagrams/twoSetsVennDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderSetElements from '@/app/utils/illustrations/set-theory/relationships/setElements'
import renderSetElementsV2 from '@/app/utils/illustrations/set-theory/relationships/setElements.v2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How two sets can relate: equal sets, equivalent sets with the same size, disjoint sets, overlapping sets and partitions. The page explains each relationship with examples, how to prove that two sets are equal, and when a collection of sets is pairwise disjoint.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="22" r="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><circle cx="30" cy="22" r="8" fill="#E9F3DD" stroke="#27500A" stroke-width="1"/><text x="22" y="40" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">disjoint</text><circle cx="52" cy="22" r="8" fill="#E6F1FB" stroke="#185FA5" stroke-width="1"/><circle cx="62" cy="22" r="8" fill="#E9F3DD" stroke="#27500A" stroke-width="1"/><path d="M57 15.8 A8 8 0 0 1 57 28.2 A8 8 0 0 1 57 15.8 Z" fill="#FAC775"/><circle cx="52" cy="22" r="8" fill="none" stroke="#185FA5" stroke-width="1"/><circle cx="62" cy="22" r="8" fill="none" stroke="#27500A" stroke-width="1"/><text x="57" y="40" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">overlapping</text><rect x="16" y="48" width="48" height="20" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1"/><line x1="32" y1="48" x2="32" y2="68" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><line x1="48" y1="48" x2="48" y2="68" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><rect x="16.5" y="48.5" width="15" height="19" fill="#E6F1FB"/><rect x="32.5" y="48.5" width="15" height="19" fill="#E9F3DD"/><rect x="48.5" y="48.5" width="15" height="19" fill="#FDF0D5"/><rect x="16" y="48" width="48" height="20" rx="3" fill="none" stroke="#185FA5" stroke-width="1"/><line x1="32" y1="48" x2="32" y2="68" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><line x1="48" y1="48" x2="48" y2="68" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><text x="40" y="76" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">partition</text></svg>`,
}

// SetDiagram (relations) 2026-11-15: the page's five relationships as pictures. Conditions, examples and facts are the ones in formulaSummaryData.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const howSetsRelateDiagram = {
  relations: [
    { kind: 'equal', name: 'Equal sets', condition: '$A = B$', definition: 'the same elements: $A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$',
      example: '$\\{1, 2, 3\\} = \\{3, 1, 2\\}$', fact: 'proved by mutual subset containment, $A \\subseteq B$ and $B \\subseteq A$' },
    { kind: 'equivalent', name: 'Equivalent sets', condition: '$|A| = |B|$', definition: 'the same cardinality, $|A| = |B|$, written $A \\sim B$',
      example: '$\\{a, b, c\\} \\sim \\{1, 2, 3\\}$; $\\mathbb{N} \\sim \\mathbb{Z}$', fact: 'equal sets are always equivalent, but not the other way around' },
    { kind: 'disjoint', name: 'Disjoint sets', condition: '$A \\cap B = \\emptyset$', definition: 'no common elements: $A \\cap B = \\emptyset$',
      example: '$\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$; the evens and the odds', fact: 'in probability such sets are called mutually exclusive' },
    { kind: 'overlap', name: 'Overlapping sets', condition: '$A \\cap B \\neq \\emptyset$', definition: '$A \\cap B \\neq \\emptyset$, $A \\not\\subseteq B$ and $B \\not\\subseteq A$',
      example: '$\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$', fact: 'both $A \\setminus B$ and $B \\setminus A$ are non-empty' },
    { kind: 'partition', name: 'Partition of $S$', condition: 'the pieces cover $S$ once', definition: 'non-empty, pairwise disjoint subsets whose union is $S$',
      example: 'the evens and the odds of $\\mathbb{Z}$; the residue classes mod $n$', fact: 'every element of $S$ belongs to exactly one piece' },
  ],
};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Prove a set identity", href: "/set-theory/methods/prove-set-identities", desc: "Prove that two set expressions are equal: show each side is a subset of the other, or rewrite one side with the laws of set algebra.", level: "composite", here: "#1" },
    ] },
    { title: "More set theory methods", items: [
      { skill: "Check whether one set is a subset of another", href: "/set-theory/methods/subset-check", desc: "Test $A \\subseteq B$ element by element: every element of $A$ must be in $B$; for a proper subset, $B$ also needs an element outside $A$.", level: "composite" },
      { skill: "Fill a two-set Venn diagram", href: "/set-theory/methods/venn-two-sets", desc: "Place elements or counts in the four regions of a two-set Venn diagram: the overlap first, then each set alone, then the outside.", level: "composite" },
      { skill: "Fill a three-set Venn diagram", href: "/set-theory/methods/venn-three-sets", desc: "Fill the eight regions of a three-set Venn diagram from the center out: all three, the pair-only regions, each set alone, then the outside.", level: "composite" },
    ] },
  ],
  hub: { href: "/set-theory/methods", label: "All set theory methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/set-theory/relationships')
const keyWords = [
  "set relationships",
  "equal sets",
  "equivalent sets",
  "disjoint sets",
  "overlapping sets",
  "partition of a set",
  "mutually exclusive sets",
  "pairwise disjoint",
  "equal vs equivalent sets",
  "sets with same cardinality",
  "set equality proof",
  "partition definition",
  "sets no common elements",
  "how sets relate"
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

  // obj6 — summary: capstone of the five relationship types
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Relationship</th>
      <th style="${tableHeaders.summary}">Defining condition</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Key distinguishing fact</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equal sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same elements: &nbsp;∀x &nbsp;(x ∈ A ⇔ x ∈ B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} = {3, 1, 2}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">proved by mutual <a href="/set-theory/subsets" style="${linkStyle}">subset</a> containment &nbsp;(A ⊆ B and B ⊆ A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equivalent sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same <a href="/set-theory/cardinality" style="${linkStyle}">cardinality</a>: &nbsp;|A| = |B|, written A ~ B</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{a, b, c} ~ {1, 2, 3}; &nbsp;ℕ ~ ℤ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equal ⇒ equivalent, but not the other way around</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Disjoint sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no common elements: &nbsp;A ∩ B = ∅</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} and {4, 5, 6}; &nbsp;evens and odds</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">called &quot;mutually exclusive&quot; in <a href="/probability/events" style="${linkStyle}">probability</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Overlapping sets</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">A ∩ B ≠ ∅, &nbsp;A ⊄ B, &nbsp;B ⊄ A</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{1, 2, 3} and {2, 3, 4}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both A \\ B and B \\ A are non-empty &nbsp;(lens-shaped Venn intersection)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Partition &nbsp;(of S)</td>
      <td style="padding: 12px 15px; color: #34495e;">non-empty, pairwise disjoint subsets whose union = S</td>
      <td style="padding: 12px 15px; color: #34495e;">{evens, odds} of ℤ; &nbsp;residue classes mod n</td>
      <td style="padding: 12px 15px; color: #34495e;">every element of S belongs to exactly one piece</td>
    </tr>
  </tbody>
</table>
`

//   const sectionsContent = {
//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Equal Sets](!/set-theory/definitions#equal_sets) — sets containing exactly the same elements
// - [Equivalent Sets](!/set-theory/definitions#equivalent_sets) — sets with the same cardinality
// - [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — sets with no common elements
// - [Overlapping Sets](!/set-theory/definitions#overlapping_sets) — sets sharing at least one element
// - [Partition](!/set-theory/definitions#partition) — non-overlapping subsets that cover the whole set
// - [Subset](!/set-theory/definitions#subset) — equality is proved via mutual subset containment`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
//   link: '',
// },
 
//   obj1: {
//     title: `Equal Sets`,
//     content: `
// Two sets $A$ and $B$ are equal if they contain exactly the same elements:

// $$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$$

// Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition does not matter: $\\{1, 2, 2, 3\\} = \\{1, 2, 3\\}$. Only membership determines equality.

// The standard method for proving two sets are equal is to show mutual [subset](!/set-theory/subsets) containment:

// $$A = B \\iff (A \\subseteq B) \\land (B \\subseteq A)$$

// This reduces the problem to two subset proofs: show every element of $A$ belongs to $B$, then show every element of $B$ belongs to $A$.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj2: {
//     title: `Equivalent Sets`,
//     content: `
// Two sets are equivalent if they have the same [cardinality](!/set-theory/cardinality):

// $$|A| = |B|$$

// This means a bijection exists between $A$ and $B$ — a one-to-one correspondence pairing each element of $A$ with exactly one element of $B$.

// Equal sets are always equivalent: if $A = B$, then certainly $|A| = |B|$. However, equivalent sets need not be equal.

// The sets $\\{a, b, c\\}$ and $\\{1, 2, 3\\}$ are equivalent (both have cardinality $3$) but not equal (they contain different elements). The sets $\\mathbb{N}$ and $\\mathbb{Z}$ are equivalent (both countably infinite) but not equal ($\\mathbb{Z}$ contains negative integers).
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj3: {
//     title: `Disjoint Sets`,
//     content: `
// Two sets are disjoint if they have no elements in common:

// $$A \\cap B = \\emptyset$$

// The sets $\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$ are disjoint. The set of even integers and the set of odd integers are disjoint.

// For a collection of more than two sets, the sets are pairwise disjoint if every pair is disjoint:

// $$A_i \\cap A_j = \\emptyset \\quad \\text{for all } i \\neq j$$

// Pairwise disjoint sets have no overlap whatsoever — no element belongs to more than one set in the collection.

// In [probability](!/probability/events), disjoint events are called mutually exclusive: if one occurs, the others cannot.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj4: {
//     title: `Overlapping Sets`,
//     content: `
// Two sets overlap if they share at least one element but neither is a [subset](!/set-theory/subsets) of the other:

// $$A \\cap B \\neq \\emptyset \\quad \\text{and} \\quad A \\not\\subseteq B \\quad \\text{and} \\quad B \\not\\subseteq A$$

// This means each set contains elements the other lacks, yet they also have common elements.

// The sets $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: they share $2$ and $3$, but $1$ belongs only to the first and $4$ belongs only to the second.

// In a [Venn diagram](!/set-theory/venn-diagrams), overlapping sets appear as circles that intersect but neither contains the other. The lens-shaped intersection region is non-empty, and both the $A \\setminus B$ and $B \\setminus A$ regions are also non-empty.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj5: {
//     title: `Partitions`,
//     content: `
// A partition of a set $S$ is a collection of non-empty, pairwise disjoint subsets whose union equals $S$:

// $$\\{A_1, A_2, \\ldots, A_n\\} \\text{ partitions } S \\iff \\begin{cases} A_i \\neq \\emptyset & \\text{for all } i \\\\ A_i \\cap A_j = \\emptyset & \\text{for } i \\neq j \\\\ A_1 \\cup A_2 \\cup \\cdots \\cup A_n = S \\end{cases}$$

// Every element of $S$ belongs to exactly one subset in the partition.

// Examples:

// - $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$ partitions $\\{1, 2, 3, 4, 5\\}$

// - The sets of even and odd integers partition $\\mathbb{Z}$

// - Residue classes modulo $n$ partition $\\mathbb{Z}$ into $n$ subsets

// Partitions arise naturally in classification problems and connect to equivalence relations. The [law of total probability](!/probability/total-probability) relies on partitions: if events $B_1, B_2, \\ldots, B_n$ partition the sample space, probabilities can be computed by summing over the partition.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
//   obj6: {
//     title: `Summary: How Sets Relate`,
//     content: `
// The five relationships introduced above describe the main ways sets can be related to one another — from identity, through size equivalence, through varying degrees of overlap, to the multi-set case of partitioning. The capstone table below collects them all with the defining condition, a worked example, and the key fact that distinguishes each relationship from the others.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };



// ---------- SECTIONS ----------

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
//   obj6: {
//     title: `Summary: All Five Operations at a Glance`,
//     content: `
// The five operations introduced above share a uniform structure: each consumes one or two sets and returns a new set, defined by a precise membership condition. The capstone table below collects them all in one place — every operation with its notation, its membership rule, the result on a single worked example ($A = \\{1, 2, 3\\}$, $B = \\{3, 4, 5\\}$, $U = \\{1, 2, 3, 4, 5\\}$), and its key algebraic properties.
//     `,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };



// ---------- SECTIONS ----------

// Concept introduction (section 1, "Equal Sets") — template F, several
// descriptions shown to agree. Running instance: five ways of writing the set
// of 1, 2 and 3, against {1, 2, 3, 4}. Old obj1 text is kept in
// sectionsContent.obj1, unused; its seven passages, two formula boxes, link,
// pitfall, example, the equalSets demo frame and its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciWritingsTable = ciTableOpen(['written as', 'members', 'the same set as {1, 2, 3}?']) +
  ciRow(['{1, 2, 3}', '1, 2, 3', 'yes']) +
  ciRow(['{3, 1, 2}', '1, 2, 3', 'yes'], { shade: true }) +
  ciRow(['{1, 2, 2, 3}', '1, 2, 3', 'yes']) +
  ciRow(['{x ∈ ℤ : 0 &lt; x &lt; 4}', '1, 2, 3', 'yes'], { shade: true }) +
  ciRow(['{1, 2, 3, 4}', '1, 2, 3, 4', 'no'], { last: true, color: '#a4243b', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
    title: `Key Terms`,
    content: `
- [Equal Sets](!/set-theory/definitions#equal_sets) — sets containing exactly the same elements
- [Equivalent Sets](!/set-theory/definitions#equivalent_sets) — sets with the same cardinality
- [Disjoint Sets](!/set-theory/definitions#disjoint_sets) — sets with no common elements
- [Overlapping Sets](!/set-theory/definitions#overlapping_sets) — sets sharing at least one element
- [Partition](!/set-theory/definitions#partition) — non-overlapping subsets that cover the whole set
- [Subset](!/set-theory/definitions#subset) — equality is proved via mutual subset containment`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Set Theory Definitions](!/set-theory/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `Equal Sets`,
    content: `
Two sets $A$ and $B$ are equal if they contain exactly the same elements:

@academic[formula_callout:Equal Sets
$$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$$]@

The two [logic symbols](!/math-symbols/math-logic) in this criterion read naturally: $\\forall$ means 'for all' and $\\iff$ means 'if and only if'.

Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition does not matter: $\\{1, 2, 2, 3\\} = \\{1, 2, 3\\}$. Only membership determines equality.

The standard method for proving two sets are equal is to show mutual [subset](!/set-theory/subsets) containment:

@academic[formula_callout:Set Equality Criterion
$$A = B \\iff (A \\subseteq B) \\land (B \\subseteq A)$$
/set-theory/formulas#set_equality_criterion]@

@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@

This reduces the problem to two subset proofs: show every element of $A$ belongs to $B$, then show every element of $B$ belongs to $A$.

@academic[pitfall,aside:true,width:35%:Proving only one inclusion
Showing $A \\subseteq B$ for $A = \\{1, 2\\}$ and $B = \\{1, 2, 3\\}$ and stopping there would conclude $A = B$, yet $3 \\in B$ and $3 \\notin A$. Equality needs $B \\subseteq A$ as well, and here it fails.
[Read more](!#pitfall-proving-only-one-inclusion)]@

Each direction is a separate argument that starts from an arbitrary element.

@academic[example:Example
For $A = \\{x \\in \\mathbb{Z} : x^2 = 1\\}$ and $B = \\{-1, 1\\}$, the first direction takes $x \\in A$, solves $x^2 = 1$ and finds $x = 1$ or $x = -1$, so $x \\in B$. The second direction takes each element of $B$ and checks it: $(-1)^2 = 1$ and $1^2 = 1$, so both lie in $A$.]@
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Equivalent Sets`,
    content: `
Two sets are equivalent if they have the same [cardinality](!/set-theory/cardinality):

@academic[formula_callout:Equivalent Sets
$$|A| = |B|$$]@

This means a bijection exists between $A$ and $B$ — a one-to-one correspondence pairing each element of $A$ with exactly one element of $B$.

`,
  contentAfterRule1: `

However, equivalent sets need not be equal.

The sets $\\{a, b, c\\}$ and $\\{1, 2, 3\\}$ are equivalent (both have cardinality $3$) but not equal (they contain different elements). The sets $\\mathbb{N}$ and $\\mathbb{Z}$ are equivalent (both countably infinite) but not equal ($\\mathbb{Z}$ contains negative integers).

@academic[pitfall,aside:true,width:35%:Judging size by containment
Concluding $|\\mathbb{N}| < |\\mathbb{Z}|$ because $\\mathbb{N} \\subsetneq \\mathbb{Z}$ applies a rule that holds only for finite sets. Listing $\\mathbb{Z}$ as $0, 1, -1, 2, -2, \\ldots$ pairs it term by term with $\\mathbb{N}$, so $|\\mathbb{N}| = |\\mathbb{Z}|$.
[Read more](!#pitfall-judging-size-by-containment)]@

For finite sets, cardinality is found by counting, and a proper subset always has fewer elements than the set containing it: $\\{1, 2\\}$ has two, $\\{1, 2, 3\\}$ has three. For infinite sets the counting never ends, so equivalence is decided only by whether a bijection exists. The pair $\\mathbb{N}$ and $\\mathbb{Z}$ is the standard test case: every natural number is an integer, and $\\mathbb{Z}$ also contains the negative integers.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Disjoint Sets`,
    content: `
Two sets are disjoint if they have no elements in common:

@academic[formula_callout:Disjoint Sets
$$A \\cap B = \\emptyset$$]@

The sets $\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$ are disjoint. The set of even integers and the set of odd integers are disjoint.

For a collection of more than two sets, the sets are pairwise disjoint if every pair is disjoint:

@academic[formula_callout:Disjoint Sets
$$A_i \\cap A_j = \\emptyset \\quad \\text{for all } i \\neq j$$]@

@academic[pitfall,aside:true,width:35%:Checking only the common intersection
For $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ and $C = \\{4\\}$, finding $A \\cap B \\cap C = \\emptyset$ and calling the sets pairwise disjoint misses $A \\cap B = \\{2\\}$. The three sets are not pairwise disjoint.
[Read more](!#pitfall-checking-only-the-common-intersection)]@

Pairwise disjoint sets have no overlap whatsoever — no element belongs to more than one set in the collection.

For three sets $A_1$, $A_2$ and $A_3$ the condition means three separate intersections: $A_1 \\cap A_2$, $A_1 \\cap A_3$ and $A_2 \\cap A_3$. A collection of $n$ sets has $\\binom{n}{2}$ such pairs, and each pair is one instance of the condition $A_i \\cap A_j = \\emptyset$.

In [probability](!/probability/events), disjoint events are called mutually exclusive: if one occurs, the others cannot.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Overlapping Sets`,
    content: `
Two sets overlap if they share at least one element but neither is a [subset](!/set-theory/subsets) of the other:

@academic[formula_callout:Overlapping Sets
$$A \\cap B \\neq \\emptyset \\quad \\text{and} \\quad A \\not\\subseteq B \\quad \\text{and} \\quad B \\not\\subseteq A$$]@

This means each set contains elements the other lacks, yet they also have common elements.

The sets $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: they share $2$ and $3$, but $1$ belongs only to the first and $4$ belongs only to the second.

@academic[pitfall,aside:true,width:35%:Calling nested sets overlapping
Calling $\\{1, 2\\}$ and $\\{1, 2, 3\\}$ overlapping because they share $1$ and $2$ misses that $\\{1, 2\\} \\setminus \\{1, 2, 3\\} = \\emptyset$. The first set is a subset of the second, so the sets are nested, not overlapping.
[Read more](!#pitfall-calling-nested-sets-overlapping)]@

In a [Venn diagram](!/set-theory/venn-diagrams), overlapping sets appear as circles that intersect but neither contains the other. The lens-shaped intersection region is non-empty, and both the $A \\setminus B$ and $B \\setminus A$ regions are also non-empty.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Partitions`,
    content: `
A partition of a set $S$ is a collection of non-empty, pairwise disjoint subsets whose union equals $S$:

@academic[formula_callout:Partitions
$$\\{A_1, A_2, \\ldots, A_n\\} \\text{ partitions } S \\iff \\begin{cases} A_i \\neq \\emptyset & \\text{for all } i \\\\ A_i \\cap A_j = \\emptyset & \\text{for } i \\neq j \\\\ A_1 \\cup A_2 \\cup \\cdots \\cup A_n = S \\end{cases}$$]@

`,
  contentAfterRule2: `

Examples:

- $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$ partitions $\\{1, 2, 3, 4, 5\\}$

- The sets of even and odd integers partition $\\mathbb{Z}$

- Residue classes modulo $n$ partition $\\mathbb{Z}$ into $n$ subsets

@academic[pitfall,aside:true,width:35%:Allowing an empty block
Accepting $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}, \\emptyset\\}$ as a partition of $\\{1, 2, 3, 4, 5\\}$ checks only disjointness and the union, which both hold. The block $\\emptyset$ breaks $A_i \\neq \\emptyset$, so the collection is not a partition.
[Read more](!#pitfall-allowing-an-empty-block)]@

To test a proposed collection, each of the three conditions is checked on its own.

@academic[example:Example
In the first example, the blocks $\\{1, 3\\}$, $\\{2, 4\\}$ and $\\{5\\}$ each contain at least one element, no two of them share an element, and together they contain $1$, $2$, $3$, $4$ and $5$. All three conditions hold, so the collection is a partition.]@

Partitions arise naturally in classification problems and connect to equivalence relations. The [law of total probability](!/probability/total-probability) relies on partitions: if events $B_1, B_2, \\ldots, B_n$ partition the sample space, probabilities can be computed by summing over the partition.


Even small sets have more partitions than a first glance suggests. The set $\\{1, 2\\}$ has two: $\\{\\{1, 2\\}\\}$, with a single block, and $\\{\\{1\\}, \\{2\\}\\}$, with two singletons. The set $\\{1, 2, 3\\}$ has five: one with a single block, three that split off one element, such as $\\{\\{1\\}, \\{2, 3\\}\\}$, and one made of three singletons. For the five-element set of the first example, the partition $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$ is only one of many. Each new element can join any block already formed or start a block of its own, so the number of partitions grows quickly with the size of the set.
    `,
    before: ``,
    after: ``,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up often when sets are compared. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip checks less than the definition asks for. Equality needs both inclusions, pairwise disjoint needs every pair to share nothing, overlapping sets must each have elements the other lacks as well as elements in common, a partition needs every block to be non-empty, and for infinite sets size is compared by a bijection, not by containment. Going through the definition clause by clause, or looking for a bijection, catches each of them.`,
    link: '',
  },
  faq: {
    title: `Set Relationships FAQ`,
  },
  obj6: {
    title: `Summary: How Sets Relate`,
    content: `This summary sets the five relationships of the page side by side, one card each. Every card gives the name of the relationship, its defining condition, a short example and a line on the fact that tells it apart from the others, with a link to the section that explains it.

Equal sets have the same elements and are proved equal by showing that each is a subset of the other. Equivalent sets only have the same size, so equal sets are always equivalent but not the reverse. Disjoint sets share nothing, which probability calls mutually exclusive. Overlapping sets share something while each keeps elements of its own, and a partition cuts a set into non-empty pieces that do not overlap.`,
    formulaSheetAfter: `To decide which relationship holds, check the conditions one at a time: the same elements, the same size, nothing in common, or a shared part with something left over on each side. A partition asks for all three of its conditions at once, and a single empty piece breaks it.`,
    before: ``,
    after: ``,
    link: '',
  }
};




 const introContent = {
  id: "intro",
  title: `How Sets Compare and Connect`,
  content: `
Beyond [subset](!/set-theory/subsets) containment, sets can relate to one another in several ways. Two sets may be equal, equivalent in size, disjoint, or overlapping. Understanding these relationships clarifies how collections compare and interact, and leads to the concept of a partition — a way of dividing a set into non-overlapping pieces.
  `,
};

// Five questions. Those restating a section heading were cut. This page owns
// the disjoint-sets question for the whole section.
// FAQ pass 2026-10-31: kept the five. Added nested sets versus overlapping
// sets (pitfall under "Overlapping Sets"), the empty block in a partition
// (pitfall under "Partitions") and how many partitions a small set has (the
// Genji-ko fact box and the counts after it). Same size as a proper part is
// left to /set-theory/cardinality, which owns it under "Infinite Sets".
const faqQuestions = {
  obj1: {
    question: "What is the difference between equal and equivalent sets?",
    answer: "Equal sets contain exactly the same elements. Equivalent sets merely have the same size, so their elements can differ entirely. {a, b, c} and {1, 2, 3} are equivalent but not equal. Every pair of equal sets is equivalent, but the reverse fails. Equivalence is settled by [cardinality](!/set-theory/cardinality), equality by membership.",
    sectionId: "2"
  },
  obj2: {
    question: "What are disjoint sets?",
    answer: "Two sets are disjoint when they share no elements, so their intersection is empty. The even and odd integers are disjoint, as are {1, 2, 3} and {4, 5, 6}. In [probability](!/probability/events) the same condition is called mutually exclusive: if one event happens, the other cannot. Disjointness is a property of the pair, not of either set alone.",
    sectionId: "3"
  },
  obj3: {
    question: "What does pairwise disjoint mean?",
    answer: "A collection of three or more sets is pairwise disjoint when every possible pair of them is disjoint. Checking only that all the sets share no common element is not enough: three sets can have empty triple intersection while two of them still overlap. Pairwise disjoint is the stronger condition and the one partitions require.",
    sectionId: "3"
  },
  obj4: {
    question: "How do you prove two sets are equal?",
    answer: "Show containment in both directions. Prove that every element of A belongs to B, then prove that every element of B belongs to A. Together these give A ⊆ B and B ⊆ A, which forces A = B. This double-inclusion method turns one equality claim into two [subset](!/set-theory/subsets) proofs and is the standard technique.",
    sectionId: "1"
  },
  obj5: {
    question: "What is a partition of a set?",
    answer: "A partition splits a set into non-empty pieces that are pairwise disjoint and together cover everything, so each element lands in exactly one piece. The even and odd integers partition the integers; residue classes mod n partition them into n pieces. The [law of total probability](!/probability/total-probability) is built directly on this idea.",
    sectionId: "5"
  },
  obj6: {
    question: "Do a set and its subset count as overlapping sets?",
    answer: "No, they are nested. Overlapping sets share at least one element, and each also has an element the other lacks. The sets $\\{1, 2\\}$ and $\\{1, 2, 3\\}$ share $1$ and $2$, but $\\{1, 2\\} \\setminus \\{1, 2, 3\\} = \\emptyset$, so the first lies inside the second. By contrast $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: their differences are $\\{1\\}$ and $\\{4\\}$, and their intersection $\\{2, 3\\}$ is non-empty.",
    sectionId: "4"
  },
  obj7: {
    question: "Can a partition include the empty set?",
    answer: "No. Every block of a partition must be non-empty. The empty set slips past the other two tests, since it shares nothing with any block and adds nothing to the union, so $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}, \\emptyset\\}$ looks like a partition of $\\{1, 2, 3, 4, 5\\}$. The non-empty condition rules it out; removing $\\emptyset$ leaves the genuine partition $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$.",
    sectionId: "5"
  },
  obj8: {
    question: "How many ways can a set be partitioned?",
    answer: "More than a first glance suggests. The set $\\{1, 2\\}$ has $2$ partitions, $\\{1, 2, 3\\}$ has $5$, a four-element set has $15$, and a five-element set has $52$. The counts grow quickly because each new element can join any block already formed or start a block of its own. The $52$ partitions of five elements are the answers of the Japanese incense game Genji-kō, each named after a chapter of The Tale of Genji.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Set Relationships",
    "description": "Learn how sets relate: equal sets, equivalent sets, disjoint and overlapping sets, and partitions. Understand set equality proofs and pairwise disjoint collections.",
    "url": "https://www.learnmathclass.com/set-theory/relationships",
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
      "name": "Set Relationships"
    },
    "teaches": [
      "Equal sets and equality proofs",
      "Equivalent sets and cardinality",
      "Disjoint and pairwise disjoint sets",
      "Overlapping sets",
      "Partitions of a set"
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
        "name": "Relationships",
        "item": "https://www.learnmathclass.com/set-theory/relationships"
      }
    ]
  },

}

 

  const VENN_TOOL = '/set-theory/visual-tools/two-sets-basic-venn';
  // Authored figures for the two concepts no set-theory tool demonstrates.
  // setElements draws them; these are data only. Package doc beside the renderer.
  const seEquivalence = {style: { primary: '#2563EB', primaryLight: '#E3ECFD', secondary: '#06357A', secondaryLight: '#DCE4F0', result: '#B45309', resultFill: '#FDF3E3', text: '#1E3A5F' }, 
    kind: 'pairing', width: 560, height: 290,
    svgTitle: 'Equivalence is decided by pairing elements off, not by comparing them',
    panels: [
      { leftName: 'A', rightName: 'B', left: ['a', 'b', 'c'], right: ['1', '2', '3'],
        pairs: [[0, 0], [1, 1], [2, 2]], verdict: 'paired off: |A| = |B|', ok: true },
      { leftName: 'A', rightName: 'C', left: ['a', 'b', 'c'], right: ['1', '2'],
        pairs: [[0, 0], [1, 1]], verdict: 'one left over: |A| \u2260 |C|', ok: false },
    ],
  };
  const sePartition = {style: { primary: '#2563EB', primaryLight: '#E3ECFD', secondary: '#06357A', secondaryLight: '#DCE4F0', result: '#B45309', resultFill: '#FDF3E3', text: '#1E3A5F' }, 
    kind: 'partition', width: 520, height: 280,
    svgTitle: 'A partition cuts a set into blocks that cover it with no overlap',
    setLabel: 'S = {1, 2, 3, 4, 5}',
    blocks: [
      { items: ['1', '3'], label: '{1, 3}' },
      { items: ['2', '4'], label: '{2, 4}' },
      { items: ['5'], label: '{5}' },
    ],
    note: 'every element in exactly one block \u2014 no gaps, no overlaps',
  };

  const conceptIntroFigures = {
    writingsTable: ciWritingsTable,
  };

  const demoUnits = {
    equalSets: demoUnitFrame({
      svg: twoSetsVennDiagrams.equalSets,
      caption: 'A = B, frozen',
      text: 'The two circles coincide completely &#8212; one drawn solid for A, one dashed for B &#8212; because equal sets occupy exactly the same region: every element of one is an element of the other. Compare this against every other relationship on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    disjoint: demoUnitFrame({
      svg: twoSetsVennDiagrams.disjoint,
      caption: 'A &#8745; B = &#8709;, frozen',
      text: 'The circles pull completely apart: no overlap region exists, because no element belongs to both sets. Slide between disjoint, overlapping, and nested configurations on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    overlapping: demoUnitFrame({
      svg: twoSetsVennDiagrams.intersection,
      caption: 'Overlapping sets, frozen',
      text: 'The shaded lens is non-empty &#8212; the shared elements &#8212; while both crescents keep elements of their own: the definition of overlap, drawn. Explore how the lens grows and shrinks as sets change on the',
      href: VENN_TOOL,
      linkText: 'two-set Venn explorer',
    }),
    equivalence: demoUnitFrame({
      svg: renderSetElementsV2(seEquivalence),
      caption: 'Pairing off, and failing to',
      text: 'On the left the two sets share no elements at all, yet every element of <em>A</em> finds exactly one partner in <em>B</em> &#8212; so they are equivalent without being equal. On the right one element of <em>A</em> is left with nowhere to go, and that single leftover is enough to make the sets inequivalent.',
    }),
    partition: demoUnitFrame({
      svg: renderSetElements(sePartition),
      caption: 'Three blocks that fill the set',
      text: 'The three blocks sit side by side inside <em>S</em> without touching, so no element can belong to two of them; together they leave no element of <em>S</em> outside. Those two facts &#8212; no overlap, no gap &#8212; are the whole definition of a partition.',
    }),
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'proving-only-one-inclusion', name: `Proving only one inclusion`, errorAt: 1,
        what: `To prove $A = B$, one subset relation is shown and the proof stops there. One inclusion only says that one set lies inside the other; the second set can still have extra elements.`,
        wrong: [`For $A = \\{1, 2\\}$ and $B = \\{1, 2, 3\\}$,`, `Both $1$ and $2$ are in $B$, so $A \\subseteq B$, and the conclusion $A = B$ is drawn.`],
        right: [`For $A = \\{1, 2\\}$ and $B = \\{1, 2, 3\\}$,`, `Check the other direction too. The element $3$ is in $B$ but not in $A$, so $B \\not\\subseteq A$ and $A \\neq B$. For $A = \\{x \\in \\mathbb{Z} : x^2 = 1\\}$ and $B = \\{-1, 1\\}$ both directions hold, and only then $A = B$.`],
        why: `The first direction usually carries the real work, such as solving an equation or unpacking a definition, and the second looks too obvious to write down.`,
        check: `After the proof, ask whether every element of $B$ has been shown to lie in $A$. If no argument covers that direction, the proof shows only $A \\subseteq B$.` },
      { id: 'judging-size-by-containment', name: `Judging size by containment`, errorAt: 0,
        what: `Because $\\mathbb{N}$ is a proper subset of $\\mathbb{Z}$, it is taken to have fewer elements. That rule holds for finite sets but fails for infinite ones.`,
        wrong: [`Every natural number is an integer, and $-1$ is an integer that is not natural, so $\\mathbb{N} \\subsetneq \\mathbb{Z}$ and therefore $|\\mathbb{N}| < |\\mathbb{Z}|$.`],
        right: [`List the integers as $0, 1, -1, 2, -2, 3, -3, \\ldots$ and pair them in order with the natural numbers. Every integer appears exactly once in the list, so the pairing is a bijection and $|\\mathbb{N}| = |\\mathbb{Z}|$.`],
        why: `For finite sets a proper subset is always smaller, and that experience is carried over to infinite sets without a check.`,
        check: `For infinite sets, look for a bijection instead of comparing by containment. The even natural numbers are another test case: they form a proper subset of $\\mathbb{N}$, yet $n \\mapsto 2n$ pairs them one to one with $\\mathbb{N}$.` },
      { id: 'checking-only-the-common-intersection', name: `Checking only the common intersection`, errorAt: 1,
        what: `To test whether three or more sets are pairwise disjoint, only the intersection of all of them is checked. An empty common intersection does not stop two of the sets from sharing elements.`,
        wrong: [`For $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ and $C = \\{4\\}$, $A \\cap B \\cap C = \\emptyset$,`, `So the sets are called pairwise disjoint.`],
        right: [`For $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ and $C = \\{4\\}$, $A \\cap B \\cap C = \\emptyset$,`, `Check each pair: $A \\cap B = \\{2\\}$, $A \\cap C = \\emptyset$ and $B \\cap C = \\emptyset$. The first pair shares $2$, so the sets are not pairwise disjoint.`],
        why: `For two sets, the common intersection and the only pair are the same thing, so "no common element" and "pairwise disjoint" mean the same. With three or more sets they come apart.`,
        check: `Test each of the $\\binom{n}{2}$ pairs; for three sets that is three intersections. Equivalently, look for any element that appears in two of the sets.` },
      { id: 'calling-nested-sets-overlapping', name: `Calling nested sets overlapping`, errorAt: 0,
        what: `Two sets that share elements are called overlapping without checking the other two conditions. When one set lies inside the other, they share elements but are nested.`,
        wrong: [`$\\{1, 2\\} \\cap \\{1, 2, 3\\} = \\{1, 2\\} \\neq \\emptyset$, so the sets are called overlapping.`],
        right: [`The definition also needs $A \\not\\subseteq B$ and $B \\not\\subseteq A$. Here $\\{1, 2\\} \\setminus \\{1, 2, 3\\} = \\emptyset$, so $\\{1, 2\\} \\subseteq \\{1, 2, 3\\}$ and the sets are nested, not overlapping. By contrast, $\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$ overlap: their differences are $\\{1\\}$ and $\\{4\\}$.`],
        why: `In everyday language, overlap just means having something in common, and the subset conditions are easy to drop.`,
        check: `Compute $A \\cap B$, $A \\setminus B$ and $B \\setminus A$. The sets overlap only when all three are non-empty.` },
      { id: 'allowing-an-empty-block', name: `Allowing an empty block`, errorAt: 0,
        what: `A proposed partition is checked for disjointness and for its union, and the condition that every block is non-empty is skipped. The empty set passes the other two tests, so it slips in.`,
        wrong: [`In $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}, \\emptyset\\}$ the blocks are pairwise disjoint, since $\\emptyset$ shares nothing with any set, and their union is $\\{1, 2, 3, 4, 5\\}$, so the collection is called a partition of $\\{1, 2, 3, 4, 5\\}$.`],
        right: [`The definition requires $A_i \\neq \\emptyset$ for every block. The block $\\emptyset$ fails this, so the collection is not a partition; removing it leaves the partition $\\{\\{1, 3\\}, \\{2, 4\\}, \\{5\\}\\}$.`],
        why: `The empty set changes neither the union nor the disjointness, so it looks harmless, and the non-empty condition is the easiest of the three to forget.`,
        check: `Go through the blocks one by one and name an element of each. A block with no element to name is empty and does not belong in a partition.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Equal sets', formula: '$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$', example: '$\\{1, 2, 3\\} = \\{3, 1, 2\\}$',
        text: 'The same elements, in any order. Equality is proved by mutual [subset](!/set-theory/subsets) containment, $A \\subseteq B$ and $B \\subseteq A$, as [equal sets](!#1) shows.' },
      { name: 'Equivalent sets', formula: '$|A| = |B|$', example: '$\\{a, b, c\\} \\sim \\{1, 2, 3\\}, \\quad \\mathbb{N} \\sim \\mathbb{Z}$',
        text: 'The same [cardinality](!/set-theory/cardinality), written $A \\sim B$. Equal sets are always equivalent, but not the other way around ([equivalent sets](!#2)).' },
      { name: 'Disjoint sets', formula: '$A \\cap B = \\emptyset$', example: '$\\{1, 2, 3\\}$ and $\\{4, 5, 6\\}$; the evens and the odds',
        text: 'No common elements; for more sets, $A_i \\cap A_j = \\emptyset$ for every pair. In [probability](!/probability/events) such sets are called mutually exclusive, as [disjoint sets](!#3) notes.' },
      { name: 'Overlapping sets', formula: '$A \\cap B \\neq \\emptyset \\quad \\text{and} \\quad A \\not\\subseteq B \\quad \\text{and} \\quad B \\not\\subseteq A$', example: '$\\{1, 2, 3\\}$ and $\\{2, 3, 4\\}$',
        text: 'Both $A \\setminus B$ and $B \\setminus A$ are non-empty: the circles meet in a lens-shaped region of the Venn diagram, as [overlapping sets](!#4) shows.' },
      { name: 'Partition of S', formula: '$A_1 \\cup A_2 \\cup \\cdots \\cup A_n = S$', restriction: '$A_i \\neq \\emptyset$ for all $i$; $A_i \\cap A_j = \\emptyset$ for $i \\neq j$', example: 'the evens and the odds of $\\mathbb{Z}$; the residue classes mod $n$',
        text: 'The sets $A_1, A_2, \\ldots, A_n$ partition $S$: non-empty, pairwise disjoint subsets whose union is $S$, so every element of $S$ belongs to exactly one piece ([partitions](!#5)).' },
    ],
  };

  return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Set Relationships: Equal, Equivalent, Disjoint & Partitions | Learn Math Class",
      description: "Learn how sets relate: equal sets, equivalent sets, disjoint and overlapping sets, and partitions. Understand set equality proofs and pairwise disjoint collections.",
      keywords: keyWords.join(", "),
      url: "/set-theory/relationships",
      name: "Set Relationships"
    },
  }
}
   }


 

const THEOREM_COMPONENTS = { MatrixSteps, VennRegions }

export default function SetRelationshipsPage({ pageTheorems,  formulaSummaryData, pitfallData,demoUnits, seoData, sectionsContent, introContent, summaryTable, faqQuestions, schemas, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `{1, 2, 3}, {3, 1, 2} and "the whole numbers between 0 and 4" look different on the page. Are they different sets?`,
        content: [
          `Compare what each one contains, not how it is written.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Four ways of writing, one collection of members.`,
        content: [
          ciTable('writingsTable'),
          `Order, repetition and the style of description change from row to row; the members $1$, $2$ and $3$ do not. The last row adds a member, and that alone makes it a different set.`,
        ],
      },
      {
        id: 'agree',
        lead: `Only membership counts.`,
        content: [
          `Order does not matter: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$. Repetition does not matter: $\\{1, 2, 2, 3\\} = \\{1, 2, 3\\}$. Only membership determines equality.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `Two sets are [equal](!/set-theory/definitions#equal_sets) when they have exactly the same elements.`,
        formula: [
          `Two sets $A$ and $B$ are equal if they contain exactly the same elements:`,
          `@academic[formula_callout:Equal Sets
$$A = B \\iff \\forall x\\,(x \\in A \\iff x \\in B)$$]@`,
          `The two [logic symbols](!/math-symbols/math-logic) in this criterion read naturally: $\\forall$ means 'for all' and $\\iff$ means 'if and only if'.`,
        ],
        footer: `So $\\{1, 2, 3\\} = \\{3, 1, 2\\} = \\{x \\in \\mathbb{Z} : 0 < x < 4\\}$, but $\\{1, 2, 3\\} \\neq \\{1, 2, 3, 4\\}$.`,
      },
      {
        id: 'kind',
        lead: `Equality is proved one direction at a time: each set inside the other.`,
        content: [
          `The standard method for proving two sets are equal is to show mutual [subset](!/set-theory/subsets) containment:`,
          <Theorem key={'thm-subset-properties'} id="subset-properties" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `@academic[formulas_link:Browse all set theory formulas
/set-theory/formulas]@`,
          `This reduces the problem to two subset proofs: show every element of $A$ belongs to $B$, then show every element of $B$ belongs to $A$.`,
          `Each direction is a separate argument that starts from an arbitrary element.`,
          `@academic[example:Example
For $A = \\{x \\in \\mathbb{Z} : x^2 = 1\\}$ and $B = \\{-1, 1\\}$, the first direction takes $x \\in A$, solves $x^2 = 1$ and finds $x = 1$ or $x = -1$, so $x \\in B$. The second direction takes each element of $B$ and checks it: $(-1)^2 = 1$ and $1^2 = 1$, so both lie in $A$.]@`,
          <div key={'unit-equal-sets'} dangerouslySetInnerHTML={{ __html: demoUnits.equalSets }} />,
          `Equality is the strictest of all set relationships — everything that follows on this page relaxes it in one direction or another.`,
        ],
      },
      {
        id: 'caveat',
        lead: `One inclusion is not enough.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Proving only one inclusion
Showing $A \\subseteq B$ for $A = \\{1, 2\\}$ and $B = \\{1, 2, 3\\}$ and stopping there would conclude $A = B$, yet $3 \\in B$ and $3 \\notin A$. Equality needs $B \\subseteq A$ as well, and here it fails.
[Read more](!#pitfall-proving-only-one-inclusion)]@`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers equivalent, disjoint and overlapping sets, partitions, and a summary of how sets relate.`,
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
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to prove a set identity](!/set-theory/methods/prove-set-identities) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-equal-sets-equivalent'} id="equal-sets-equivalent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <div key={'unit-equivalence'} dangerouslySetInnerHTML={{ __html: demoUnits.equivalence }} />,
          `For infinite sets the same pairing test still works, which is how $\\mathbb{N}$ and $\\mathbb{Z}$ turn out to be equivalent.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <div key={'unit-disjoint'} dangerouslySetInnerHTML={{ __html: demoUnits.disjoint }} />,
          `Disjointness is the opposite extreme from equality: no shared elements at all — a condition important enough that probability gives it its own name.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-overlapping'} dangerouslySetInnerHTML={{ __html: demoUnits.overlapping }} />,
          `Overlap is the general case between the two extremes — and the configuration where the set operations of union, intersection, and difference all produce genuinely distinct results.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-partition-unique-block'} id="partition-unique-block" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule2,
          <div key={'unit-partition'} dangerouslySetInnerHTML={{ __html: demoUnits.partition }} />,
          `Remove any one block, or let two blocks share an element, and the collection stops being a partition.`,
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
            id="set-relationship-pitfalls"
            title="Common pitfalls with set relationships"
            source="/set-theory/relationships"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj6: NEW capstone — how sets relate at a glance
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'formula-summary'}
            id="set-relationship-formula-summary"
            title="How sets relate"
            source="/set-theory/relationships"
            related={{ href: '/set-theory/formulas', label: 'All set theory formulas' }}
            after={sectionsContent.obj6.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
          </DiagramFrame>,
          <DiagramFrame
            key={'set-diagram-how-sets-relate'}
            id="how-sets-relate-pictures"
            title="The five relationships as pictures"
            source="/set-theory/relationships"
            before="The same five relationships as pictures. Click a card to see its defining condition, an example and the fact that sets it apart."
          >
            <SetDiagram data={howSetsRelateDiagram} variant="relations" theme={setDiagramTheme} />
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Relationship between Sets</h1>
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
  
   </>
  )
}