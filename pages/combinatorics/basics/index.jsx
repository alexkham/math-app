// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
// import React from 'react'
// import '../../pages.css'
// import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import GenericTable from '@/app/components/generic-table/GenericTable'
// import MermaidDiagram from '@/app/components/mermaid-diagram/MermaidDiagram'
// import { countingPrinciplesDiagramsData } from '@/app/api/db/diagrams/combinatorics/countingPrinciples'
// import SvgDiagram from '@/app/components/diagrams/render-svg/SvgDiagram'
// import { scenariosData } from '@/app/api/db/diagrams/combinatorics/scenarios'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import Head from 'next/head'



// export async function getStaticProps(){


//   const keyWords = [
//   'combinatorics',
//   'counting principles',
//   'permutations and combinations',
//   'combinatorics formulas',
//   'binomial coefficient',
//   'binomial theorem',
//   'inclusion exclusion',
//   'combinatorial counting',
//   'counting techniques',
//   'discrete mathematics counting',
//   'arrangements and selections',
//   'multinomial coefficient',
//   'combinatorial scenarios',
//   'counting problems'
// ]

//  const decisionMakingChart= `flowchart TD
//     A["Order matters?"]
//     A -- Yes --> B["Repetition allowed?"]
//     A -- No --> C["Objects distinct or identical?"]
    
//     B -- Yes --> D["Permutation with Repetition (#2)"]
//     B -- No --> E["Use all n items?"]
    
//     E -- No --> F["Permutation without Repetition (#3)"]
//     E -- Yes --> G["Linear or Circular?"]
    
//     G -- Linear --> H["Full Permutation (#1)"]
//     G -- Circular --> I["Circular Permutation (#4)"]
    
//     C -- Distinct --> J["Select a subset or Distribute all?"]
//     C -- Identical --> K["Empty cells allowed?"]
    
//     J -- Select --> L["Combination (#5)"]
//     J -- Distribute --> M["Labeled or Unlabeled?"]
    
//     M -- Labeled --> N["Distribution into Cells (#7)"]
//     M -- Unlabeled --> O["Partition into Groups (#6)"]
    
//     K -- Yes --> P["Weak Composition (#8)"]
//     K -- No --> Q["Strong Composition (#9)"]`


  
// const countingPrinciplesDiagram=`
// graph TD
//     A("<h3>Counting Principles in Combinatorics</h3>")
//     B("<h3>Addition Principle</h3>Count of disjoint events<br>is sum of individual counts")
//     C("<h3>Multiplication Principle</h3>Count of sequential events<br>is product of individual counts")
//     D("<h3>Permutations</h3>Ordered arrangements<br>of distinct objects")
//     E("<h3>Combinations</h3>Unordered selections<br>from a set of objects")
    
//     A -->|"Disjoint events (OR)"| B
//     A -->|"Sequential events (AND)"| C
//     C -->|"Order matters"| D
//     C -->|"Order doesn't matter"| E

//     click A "/combinatorics#counting" "Go to Combinatorics overview"
//     click B "/combinatorics#counting" "Learn about Addition Principle"
//     click C "/combinatorics#counting" "Learn about Multiplication Principle"
//     click D "/combinatorics/permutations" "Learn about Permutations"
//     click E "/combinatorics/combinations" "Learn about Combinations"
// `

//     // const combinatoricsScenariosData = {
//     //     tableTitle: 'Basic Combinatorics Scenarios',
//     //     rows: [
//     //       {
//     //         scenario: 'Permutation (Full)',
//     //         description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.'
//     //       },
//     //       {
//     //         scenario: 'Permutation with Repetition',
//     //         description: 'Arrangement of a multiset of n positions in which certain element‐types may repeat, counting each distinct linear ordering.'
//     //       },
//     //       {
//     //         scenario: 'Permutation without Repetition',
//     //         description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.'
//     //       },
//     //       {
//     //         scenario: 'Circular Permutation',
//     //         description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.'
//     //       },
//     //       {
//     //         scenario: 'Combination',
//     //         description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.'
//     //       },
//     //       {
//     //         scenario: 'Partition into Groups',
//     //         description: 'Division of n distinct elements into r unlabeled subsets, considering only which elements share the same subset and not the order or names of subsets.'
//     //       },
//     //       {
//     //         scenario: 'Distribution into Cells',
//     //         description: 'Assignment of each of n distinct elements to one of r labeled cells, producing an ordered mapping of elements to specific cells.'
//     //       },
//     //       {
//     //         scenario: 'Weak Composition',
//     //         description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.'
//     //       },
//     //       {
//     //         scenario: 'Strong Composition',
//     //         description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.'
//     //       }
//     //     ]
//     //   };
      
//   //   const combinatoricsScenariosData = {
//   //     tableTitle: 'Basic Combinatorics Scenarios',
//   //     rows: [
//   //       {
//   //         '#' : `1`,
//   //         scenario: '[Permutation (Full)](!/combinatorics/permutations#full)',
//   //         description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.',
//   //         essence: '[Permutation](!/combinatorics/permutations)'
//   //       },
//   //       {
//   //         '#': `2`,
//   //         scenario: '[Permutation with Repetition](!/combinatorics/permutations#with)',
//   //         description: 'Arrangement of a multiset of n positions in which certain element‐types may repeat, counting each distinct linear ordering.',
//   //         essence: '[Permutation](!/combinatorics/permutations)'
//   //       },
//   //       {
//   //         '#': `3`,
//   //         scenario: '[Partial Permutation without Repetition](!/combinatorics/permutations#without)',
//   //         description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.',
//   //         essence: '[Permutation](!/combinatorics/permutations)'
//   //       },
//   //       {
//   //         '#': `4`,
//   //         scenario: '[Circular Permutation](!/combinatorics/permutations#circular)',
//   //         description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.',
//   //         essence: '[Permutation](!/combinatorics/permutations)'
//   //       },
//   //       {
//   //         '#': `5`,
//   //         scenario: '[Simple Combination](!/combinatorics/combinations#combinations)',
//   //         description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.',
//   //         essence: '[Combination](!/combinatorics/combinations)'
//   //       },
//   //       {
//   //         '#': `6`,
//   //         scenario: '[Partition into Groups](!/combinatorics/combinations#partition)',
//   //         description: 'Division of n distinct elements into r unlabeled subsets, considering only which elements share the same subset and not the order or names of subsets.',
//   //         essence: '[Combination](!/combinatorics/combinations)'
//   //       },
//   //       {
//   //         '#': `7`,
//   //         scenario: '[Distribution into Cells](!/combinatorics/combinations#distribution)',
//   //         description: 'Assignment of each of n distinct elements to one of r labeled cells, producing an ordered mapping of elements to specific cells.',
//   //         essence: '[Combination](!/combinatorics/combinations)'
//   //       },
//   //       {
//   //         '#': `8`,
//   //         scenario: '[Weak Composition](!/combinatorics/combinations#weak)',
//   //         description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.',
//   //         essence: '[Combination](!/combinatorics/combinations)'
//   //       },
//   //       {
//   //         '#': `9`,
//   //         scenario: '[Strong Composition](!/combinatorics/combinations#strong)',
//   //         description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.',
//   //         essence: '[Combination](!/combinatorics/combinations)'
//   //       }
//   //     ]
//   // };
//   const combinatoricsScenariosData = {
//     tableTitle: 'Basic Combinatorics Scenarios',
//     rows: [
//       {
//         '#' : `1`,
//         scenario: '[Permutation (Full)](!/combinatorics/permutations#full)',
//         description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.',
//         essence: '[Permutation](!/combinatorics/permutations)'
//       },
//       {
//         '#': `2`,
//         scenario: '[Permutation with Identical Items](!/combinatorics/permutations#identical)',
//         description: 'Arrangement of n elements where some elements are identical, counting only distinct linear orderings.',
//         essence: '[Permutation](!/combinatorics/permutations)'
//       },
//       {
//         '#': `3`,
//         scenario: '[Partial Permutation without Repetition](!/combinatorics/permutations#without)',
//         description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.',
//         essence: '[Permutation](!/combinatorics/permutations)'
//       },
//       {
//         '#': `4`,
//         scenario: '[Permutation with Repetition](!/combinatorics/permutations#with-repetition)',
//         description: 'Arrangement of r positions chosen from n possible elements, allowing repeated use of elements in different positions.',
//         essence: '[Permutation](!/combinatorics/permutations)'
//       },
//       {
//         '#': `5`,
//         scenario: '[Circular Permutation](!/combinatorics/permutations#circular)',
//         description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.',
//         essence: '[Permutation](!/combinatorics/permutations)'
//       },
//       {
//         '#': `6`,
//         scenario: '[Simple Combination](!/combinatorics/combinations#combinations)',
//         description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.',
//         essence: '[Combination](!/combinatorics/combinations)'
//       },
//       {
//         '#': `7`,
//         scenario: '[Partition into Groups](!/combinatorics/combinations#partition)',
//         description: 'Division of n distinct elements into r unlabeled subsets, considering only which elements share the same subset and not the order or names of subsets.',
//         essence: '[Combination](!/combinatorics/combinations)'
//       },
//       {
//         '#': `8`,
//         scenario: '[Weak Composition](!/combinatorics/combinations#weak)',
//         description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.',
//         essence: '[Combination](!/combinatorics/combinations)'
//       },
//       {
//         '#': `9`,
//         scenario: '[Strong Composition](!/combinatorics/combinations#strong)',
//         description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.',
//         essence: '[Combination](!/combinatorics/combinations)'
//       },
//       {
//         '#': '10',
//         scenario: '[Distribution into Cells](!/combinatorics/combinations#distribution)',
//         description: 'Assignment of each of n distinct elements to one of r labeled cells, producing a mapping of elements to specific cells.',
//         essence: '[Combination](!/combinatorics/combinations)'
//       },
//     ]
//   };
  
    
//     const countingPrinciplesData = {
//         tableTitle: "Fundamental Counting Principles",
//         rows: [
//           {
//             feature: "Conjunction",
//             sum_addition_principle: '"OR"',
//             product_multiplication_principle: '"AND"'
//           },
//           {
//             feature: "Formula",
//             sum_addition_principle: "$m_1 + m_2 + \\cdots + m_k$",
//             product_multiplication_principle: "$m_1 \\times m_2 \\times \\cdots \\times m_k$"
//           },
//           {
//             feature: "Key Question",
//             sum_addition_principle: "How many ways to choose from different categories?",
//             product_multiplication_principle: "How many ways to complete a sequence of choices?"
//           },
//           {
//             feature: "Prerequisite",
//             sum_addition_principle: "Options must be mutually exclusive (disjoint)",
//             product_multiplication_principle: "Each step must be independent of others"
//           },
//           {
//             feature: "When to use",
//             sum_addition_principle: "Choose **one** option from several disjoint groups",
//             product_multiplication_principle: "Perform **all** steps, each with its own options"
//           },
//           {
//             feature: "Example",
//             sum_addition_principle: "3 cake flavors **OR** 4 ice-cream flavors **OR** 2 pie fillings = 3 + 4 + 2 = 9 desserts",
//             product_multiplication_principle: "5 scoop flavors **AND** 3 toppings = 5 \\times 3 = 15 cones"
//           },
//           {
//             feature: "Common feature",
//             sum_addition_principle: "Counts distinct possibilities by breaking a problem into simpler parts",
//             product_multiplication_principle: "Counts distinct possibilities by breaking a problem into simpler parts"
//           }
//         ]
//       };
      
    
// //     const sectionsContent={
  
// //       counting:{
// //         title:`2 Main Counting Principles`,
// //         content:``,
// //         before:`At its core, combinatorics rests on two “big-picture” rules from which almost every enumeration argument can be built or deduced:
     
// //         **1. Sum (Addition) Rule (“OR”)**

// // If a choice can be made by **one or another** of $k$ mutually exclusive methods—where Method 1 offers $m_1$ different options, Method 2 offers $m_2$, …, Method k offers $m_k$—then the total number of possibilities is
// // @academic[example:$m_1 + m_2 + \\cdots + m_k.$]@
// // This principle corresponds to an **“or”** situation: you pick **one OR** the other.
// //  **Example (transport):**
// //   You can travel **by bus OR by train OR by taxi**:
// //    Bus routes: 2 options
// //    Train lines: 3 options
// //    Taxi services: 4 options
// //   Total travel choices = $2 + 3 + 4 = 9$.


// // `,
// // between:`**2. Product (Multiplication) Rule (“AND”)**

// // If an outcome requires completing $k$ independent steps—where Step 1 has $m_1$ different options, Step 2 has $m_2$, …, Step k has $m_k$—and you must do **all** of them, then the total number of outcomes is
// // @academic[example:$m_1 \\times m_2 \\times \\cdots \\times m_k.$]@
// // This principle corresponds to an **“and”** situation: you choose **this AND** that.
// // **Example (meal combo):**
// //   You build a lunch by choosing a main course **AND** a drink **AND** a dessert:
// //    Mains: 3 choices
// //    Drinks: 2 choices
// //    Desserts: 4 choices
// //     Total meal combos = $3 \\times 2 \\times 4 = 24$.
    
// //     `,
// //   after:`

// // To summarize, whenever you see **“or”** you **add** disjoint counts; whenever you see **“and”** you **multiply** independent choices.

// // `,
    
    
// //       },
// //       scenarios:{
// //         title:`Basic Combinatorial Scenarios`,
// //         content:``,
// //         before:`In combinatorics, most counting problems can be classified into 9 basic templates or scenarios. Rather than approaching each problem as a unique puzzle, we can identify patterns and apply standardized methods. The following nine fundamental scenarios represent the core building blocks of combinatorial problem-solving. By recognizing which template applies to a given situation, we transform complex counting challenges into systematic applications of well-established formulas and techniques. This classification system not only simplifies problem-solving but also provides a structured framework for understanding the relationships between different types of combinatorial questions.
// //         `,
// //         after:`We may divide all those scenarios into two broad groups: [permutations](!/combinatorics/permutations) and [combinations](!/combinatorics/combinations).
// //         **Scenarios** $1–5$ **(Permutations)**:
// //          These all involve arrangements of elements where **order matters**.
// //          **Scenarios** $6–10$ **(Combinations)**:
// //          These involve selections or groupings where order **does not matter** (or where only counts per category matter).

// //         These nine scenarios form the foundation of combinatorial analysis. Each template addresses specific constraints about order, repetition, and grouping that appear repeatedly across mathematical applications. Mastering the ability to recognize which scenario applies to a problem—whether we're dealing with arrangements versus selections, labeled versus unlabeled groups, or strict versus flexible distributions—is the key to efficient combinatorial problem-solving. As you encounter new counting problems, always begin by identifying the underlying scenario, as this will immediately guide you toward the appropriate mathematical tools and formulas needed for the solution.
// //         `,
    
// //       },
    
// //       permutations_vs_combinations:{
    
// //         title:`Permutations vs Combinations`,
// //         content:``,
// //         before:`As we discussed in previous section, there are two main [counting principles](!/combinatorics#counting) in combinatorics. However, there's more depth to this framework than initially appears. When we apply the multiplication principle to solve counting problems, we encounter a crucial distinction that leads to further classification.

// // The multiplication principle handles sequential decision-making where we perform multiple steps, each with its own set of options. But within this category, we must ask a fundamental question: **"Does order matter?"** This single question divides multiplication-based problems into two distinct subcategories, each with its own mathematical approach and formulas.
// // `,
// //         after:`In cases order **does** matter—such as arranging people in a line or assigning ranks in a competition—we're dealing with [permutations](!/combinatorics/permutations). The sequence or position of elements affects the outcome, making different arrangements count as separate results.
// // When order **doesn't** matter—such as selecting team members or choosing ingredients for a recipe—we're working with [combinations](!/combinatorics/combinations). Here, we care only about which elements are chosen, not their arrangement or sequence.
// // This branching creates a clear decision tree: start with the fundamental counting principles, apply the multiplication principle for sequential choices, then determine whether the specific ordering of those choices affects your final count.`,
    
// //       },
// //       obj4:{
// //         title:``,
// //         content:``,
// //         before:``,
// //         after:``,
    
// //       },
  
  
// //       obj5:{
    
// //         title:``,
// //         content:``,
// //         before:``,
// //         after:``,
    
// //       }
    
// //     }


// // URL: /combinatorics

// const sectionsContent = {
//   obj1: {
//     title: `Counting Principles`,
//     content: `
// Five logical rules govern how counts combine:

// • **Addition rule** — when options are mutually exclusive, the counts add. $m$ ways for one method and $n$ ways for another, with no overlap, gives $m + n$ total.
// • **Multiplication rule** — when choices are sequential and independent, the counts multiply. $m$ outcomes for step 1 and $n$ outcomes for step 2 give $m \\cdot n$ combined outcomes.
// • **Complementary counting** — reframes "at least one" problems by counting their negation (the "none" case) and subtracting from the total.
// • **Double counting** — proves identities by counting the same set in two different ways and equating the two expressions.
// • **Pigeonhole principle** — guarantees that when more items are distributed than there are containers, at least one container must hold a repeat.

// The first two are foundational; the other three extend or apply them.
// `,
//     before: ``,
//     between: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Counting Principles](!/combinatorics/counting-principles) →@
// `,
//     link: '',
//   },

//   obj2: {
//     title: `When Counts Overlap: Inclusion–Exclusion`,
//     content: `
// The addition rule has a quiet requirement — the options must be mutually exclusive. The moment two sets share elements, simply adding their sizes counts the shared elements twice.

// The inclusion–exclusion principle is the systematic correction. For two sets:

// $$|A \\cup B| = |A| + |B| - |A \\cap B|.$$

// For three sets the pattern continues — add singles, subtract pairwise intersections, add the triple intersection. For $n$ sets the signs alternate down the line, with one term for every non-empty subset of the sets involved.

// The principle also has a complementary form, counting elements that belong to none of the listed sets. This is the form behind the derangement count and other "at least one" or "none" results.
// `,
//     before: ``,
//     between: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Inclusion–Exclusion](!/combinatorics/inclusion-exclusion) →@
// `,
//     link: '',
//   },

//   obj3: {
//     title: `Permutations and Combinations`,
//     content: `
// A **permutation** is an ordered arrangement of items. Arranging $n$ distinct items in a row gives $n!$ permutations — the factorial and arrangement marks are unpacked in [permutation notation](!/combinatorics/permutations#notation). Selecting and arranging $r$ items from $n$ gives

// $$P(n,r) = \\frac{n!}{(n-r)!}.$$

// Variants of the basic problem cover arrangements with repetition allowed, arrangements containing identical items, circular arrangements, and arrangements with positional constraints.

// A **combination** is an unordered selection of items. Choosing $r$ items from $n$ without regard to order gives

// $$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}.$$

// Variants cover partitioning items into groups, distributing identical items into labeled cells, and weak and strong compositions.

// All of these formulas are built from a handful of [combinatorial symbols](!/math-symbols/combinatorics) — the factorial $n!$, the arrangement count $P(n,r)$, the binomial coefficient $\\binom{n}{r}$ — each listed in the symbols reference with the [LaTeX](!/latex) code that produces it, and the [mathematical keyboard](!/keyboard) lets you type them directly.
// `,
//     before: `
// Multiplication-rule problems generate sequences of choices. A single structural question splits all such problems into two families: does the order of the choices matter? The distinction is the most consequential one in the section — every standard counting formula in combinatorics sits on one side of this divide.
// `,
//     between: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Permutations](!/combinatorics/permutations) →@  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Combinations](!/combinatorics/combinations) →@
// `,
//     link: '',
//   },

//   obj4: {
//     title: `Standard Scenarios`,
//     content: `
// Within the two families, problems reduce to ten standard templates — five permutation scenarios and five combination scenarios. Each scenario asks a distinct structural question and has a known formula. Permutation scenarios appear on the left, combination scenarios on the right, with each scenario paired with its counterpart on the opposite side.

// ## Permutation Scenarios

// • [Full permutation](!/combinatorics/permutations#full) — arrange $n$ distinct items in a row: $n!$
// • [Permutation with identical items](!/combinatorics/permutations#identical) — arrange $n$ items where $n_1, n_2, \\ldots, n_k$ are identical of each type: $\\dfrac{n!}{n_1!\\, n_2! \\cdots n_k!}$
// • [Partial permutation without repetition](!/combinatorics/permutations#without) — arrange $r$ items chosen from $n$ distinct: $\\dfrac{n!}{(n-r)!}$
// • [Permutation with repetition](!/combinatorics/permutations#with-repetition) — fill $r$ positions from $n$ choices with repetition allowed: $n^r$
// • [Circular permutation](!/combinatorics/permutations#circular) — arrange $n$ items in a circle: $(n-1)!$

// ## Combination Scenarios

// • [Simple combination](!/combinatorics/combinations#combinations) — choose $r$ items from $n$: $\\binom{n}{r}$
// • [Partition into groups](!/combinatorics/combinations#partition) — split $n$ items into labeled groups of sizes $k_1, k_2, \\ldots, k_r$: $\\binom{n}{k_1, k_2, \\ldots, k_r}$
// • [Weak composition](!/combinatorics/combinations#weak) — distribute $n$ identical items into $r$ bins, bins allowed empty: $\\binom{n+r-1}{r-1}$
// • [Strong composition](!/combinatorics/combinations#strong) — distribute $n$ identical items into $r$ bins, no bin empty: $\\binom{n-1}{r-1}$
// • [Distribution into cells](!/combinatorics/combinations#distribution) — distribute $n$ distinct items into $r$ labeled cells with specified sizes: multinomial coefficient
// `,
//     before: ``,
//     between: ``,
//     after: `
// The decision tree below traces any counting problem down to one of these ten scenarios. Starting from the basic structural questions — what is being counted, does the order matter, are repetitions allowed, are the items distinct — the tree leads to a specific scenario and the formula it uses.
// `,
//     link: '',
//   },

//   obj5: {
//     title: `The Binomial Coefficient`,
//     content: `
// The combination formula $\\binom{n}{r}$ counts how many $r$-element subsets exist in an $n$-element set. The same expression keeps appearing in other contexts — in permutation formulas, in algebraic identities, in probability distributions — so it is worth examining as a mathematical object in its own right rather than only as a counting answer.

// The coefficient satisfies relations that are not visible from the counting interpretation. The symmetry $\\binom{n}{k} = \\binom{n}{n-k}$ follows immediately from the definition. Pascal's rule,

// $$\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k},$$

// arranges all binomial coefficients into Pascal's triangle, where each interior entry is the sum of the two directly above. Further identities organize entire row sums and diagonal patterns.

// The coefficient also generalizes to the multinomial coefficient $\\binom{n}{k_1, k_2, \\ldots, k_r}$, which counts arrangements of items partitioned into multiple groups of identical types.
// `,
//     before: ``,
//     between: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Binomial Coefficient](!/combinatorics/binomial-coefficient) →@
// `,
//     link: '',
//   },

//   obj6: {
//     title: `The Binomial Theorem`,
//     content: `
// The binomial coefficient's algebraic side becomes explicit in the expansion of $(a+b)^n$. Multiplying out the product distributes into terms of the form $a^{n-k} b^k$. The number of times each such term appears equals the number of ways to choose $k$ of the $n$ factors to contribute a $b$ — which is exactly $\\binom{n}{k}$. The result is the binomial theorem:

// $$(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\, a^{n-k} b^k.$$

// The theorem generalizes — the multinomial theorem expands $(x_1 + x_2 + \\cdots + x_r)^n$ using multinomial coefficients.
// `,
//     before: ``,
//     between: ``,
//     after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Binomial Theorem](!/combinatorics/binomial-theorem) →@
// `,
//     link: '',
//   },

//   obj7: {
//     title: `Related Concepts`,
//     content: `
// • [Probability](!/probability) — counting favorable outcomes against total outcomes is the bridge from combinatorics into probability.

// • [Set Theory](!/set-theory) — the formal language of unions, intersections, and partitions on which the counting principles are stated.

// • [Algebra](!/algebra) — binomial and polynomial expansions, and the algebraic identities that arise from combinatorial counts.

// • [Linear Algebra](!/linear-algebra) — combinatorial structures appear in matrices and in permutations as transformations.
// `,
//     before: ``,
//     between: ``,
//     after: ``,
//     link: '',
//   },
// };


// const introContent = {
//     id: "intro",
//     title: "Combinatorics: The Art of Counting",
//     content: `
// Combinatorics is the branch of mathematics that deals with counting, arrangement, and selection of objects. At its core, it answers fundamental questions: "In how many ways can this be done?" and "How many possibilities exist?" This field transforms seemingly simple counting problems into powerful mathematical tools that reveal hidden patterns and structures.

// Combinatorics serves as a bridge connecting multiple mathematical disciplines. It provides the foundation for [probability](!/probability) theory, where calculating favorable outcomes requires systematic counting techniques. The field draws heavily from [set theory](!/set-theory) when dealing with collections and their intersections, while its applications extend into **graph theory** through network analysis and path counting. **Number theory** benefits from combinatorial methods in partition problems and divisibility questions, and [linear algebra](!/linear-algebra) uses combinatorial principles in matrix theory and vector spaces.

// The problems combinatorics solves range from practical applications—like determining optimal seating arrangements or analyzing computer algorithms—to abstract mathematical questions about infinite structures. Whether you're calculating lottery odds, designing efficient networks, or exploring mathematical proofs, combinatorics provides the essential counting framework.

// In this section, we'll explore the fundamental counting principles, dive into permutations and combinations, and tackle real-world combinatorial scenarios that demonstrate the power and elegance of this mathematical art.`
//   }



//   const faqQuestions = {
//   obj1: {
//     question: "What is combinatorics?",
//     answer: "Combinatorics is the branch of mathematics that deals with counting, arrangement, and selection of objects. It answers questions about how many ways something can be done, providing the foundation for probability, graph theory, number theory partitions, and many algorithmic problems."
//   },
//   obj2: {
//     question: "What are the basic counting principles?",
//     answer: "The five core counting principles are the addition rule (for mutually exclusive cases), the multiplication rule (for sequential independent steps), complementary counting, double counting, and the pigeonhole principle. Every counting formula in combinatorics is built from these rules."
//   },
//   obj3: {
//     question: "What is the difference between permutations and combinations?",
//     answer: "Permutations are ordered arrangements where sequence matters, counted by n!/(n-r)! for choosing r from n. Combinations are unordered selections where only membership matters, counted by C(n,r) = n!/(r!(n-r)!). The structural question 'does order matter' is what separates the two families."
//   },
//   obj4: {
//     question: "What is the binomial coefficient?",
//     answer: "The binomial coefficient C(n,k), read 'n choose k', equals n!/(k!(n-k)!). It counts the number of k-element subsets of an n-element set and also appears as the coefficient of a^(n-k)·b^k in the expansion of (a+b)^n. Pascal's triangle organizes all binomial coefficients into rows."
//   },
//   obj5: {
//     question: "What does the binomial theorem state?",
//     answer: "The binomial theorem states that (a+b)^n equals the sum from k=0 to n of C(n,k)·a^(n-k)·b^k. The expansion has n+1 terms, and the coefficients are exactly the entries of row n of Pascal's triangle. The multinomial theorem generalizes this to sums of more than two terms."
//   }
// }


// const schemas = {
//   learningResource: {
//     "@context": "https://schema.org",
//     "@type": "LearningResource",
//     "name": "Combinatorics Basics",
//     "description": "Combinatorics fundamentals on one page: counting principles, inclusion-exclusion, permutations, combinations, the ten standard scenarios, binomial coefficient, and the binomial theorem.",
//     "url": "https://www.learnmathclass.com/combinatorics/basics",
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
//       "name": "Combinatorics"
//     },
//     "teaches": [
//       "Five core counting principles including addition and multiplication rules",
//       "Inclusion-exclusion principle for overlapping sets",
//       "Permutations and ordered arrangement counting",
//       "Combinations and unordered selection counting",
//       "Binomial coefficient definition and identities",
//       "Binomial theorem and multinomial generalization"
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
//         "name": "Combinatorics",
//         "item": "https://www.learnmathclass.com/combinatorics"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3,
//         "name": "Basics",
//         "item": "https://www.learnmathclass.com/combinatorics/basics"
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
  
//     return {
//   props:{
//     sectionsContent,
//     introContent,
//     combinatoricsScenariosData,
//     countingPrinciplesData,
//     countingPrinciplesDiagram,
//     faqQuestions,
//     schemas,
//     seoData: {
//       title: "Combinatorics Basics: Counting Rules & Scenarios | Learn Math Class",
//       description: "Combinatorics fundamentals on one page: counting principles, inclusion-exclusion, permutations, combinations, the ten standard scenarios, binomial coefficient, and the binomial theorem.",
//       // Surfaced on the /combinatorics hub via buildSectionData extraction.
//       hubDescription: "The complete counting toolkit on one page: the five counting principles, the inclusion-exclusion correction for overlapping sets, permutations versus combinations, the ten standard counting scenarios with their formulas, and the binomial coefficient with the binomial theorem — plus the bridges into probability, set theory, and algebra.",
//       keywords: keyWords.join(", "),
//       url: "/combinatorics/basics",
//       name: "Combinatorics Basics"
//     },
//   }
// }
//     }
   
// export default function CombinatoricsBasicsPage({sectionsContent, introContent,
//   combinatoricsScenariosData, countingPrinciplesData, countingPrinciplesDiagram,
//   seoData, faqQuestions, schemas}) {


       
//   const combinatoricsSections=[
//     // {
//     //     id:'0',
//     //     title:sectionsContent.obj0.title,
//     //     link:sectionsContent.obj0.link,
//     //     content:[
//     //       sectionsContent.obj0.content,
//     //     ]
//     // },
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

  
// //     const combinatoricsSections=[
// //         {
// //             id:'counting',
// //             title:sectionsContent.counting.title,
// //             link:'',
// //             content:[
// //                <div key={'add'} id='add'></div>,
// //                 sectionsContent.counting.before,
// //                 countingPrinciplesDiagramsData["Addition Principle"].svg,
// //                 <div   key={'multi'} id='multi'></div>,
// //                 sectionsContent.counting.between,                
// //                 countingPrinciplesDiagramsData["Multiplication Principle"].svg,
// //                 sectionsContent.counting.after,
// //                 <GenericTable
// //                 key={2}
// //                 tableData={countingPrinciplesData} theme='lightBlue'
// //                 cellFontSize={'16px'}
// //                 headerFontSize={'18px'}
// //                 />,
               
               
// //             ]
// //         },
// //          {
// //             id:'permutations_vs_combinations',
// //             title:sectionsContent.permutations_vs_combinations.title,
// //             link:'',
// //             content:[
// //               sectionsContent.permutations_vs_combinations.before,
// //               <div key={'mermaid'} style={{display:'flex', alignItems:'center',justifyContent:'center',marginTop:'50px'}}>
// //                  <MermaidDiagram chartDefinition={countingPrinciplesDiagram}
// //                    width="500px"
// //                    height="300px"
// //                    scale={.9} />
// //                    </div> ,   
// //              sectionsContent.permutations_vs_combinations.after,  
// //              <div key={'perm_vs_comb'} style={{width:'100%',margin:'auto'}}>
// //                <SvgDiagram
// //    data={scenariosData["Permutations vs Combinations"]}
// //   scale={'1'}
// // //   width='1200px'
// //   layout='horizontal'
// //   splitRatio={'0.7'}
// //  />
// //  </div>, 
                 
                 
                

// //             ]
// //         },
// //         {
// //             id:'scenarios',
// //             title:sectionsContent.scenarios.title,
// //             link:'',
// //             content:[
// //               sectionsContent.scenarios.before,
// //                 <GenericTable 
// //                 key={1}
// //                 tableData={combinatoricsScenariosData} theme='lightBlue'
// //                 cellFontSize={'16px'}
// //                 headerFontSize={'18px'}/>,
// //                 sectionsContent.scenarios.after,
// //             ]
// //         },
// //         // {
// //         //     id:'',
// //         //     title:'',
// //         //     link:'',
// //         //     content:''
// //         // }
// //     ]
    

//   return (
//    <>
//    <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <meta name="viewport" content="width=device-width, initial-scale=1" />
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
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
//   />
//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
//   />
//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
//   />
// </Head>
//    {/* <GenericNavbar/> */}
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar 
//            side='right'
//            topOffset='55px' 
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//    <Breadcrumb/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Combinatorics Basics: Counting Rules and Scenarios</h1>
//    <br/>
//    <SectionTableOfContents sections={combinatoricsSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in this Section"/>
//    <br/>
//    <br/>
//    <br/>
//    <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//           backgroundColor="#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//    <br/>
//    <Sections sections={combinatoricsSections}/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }



import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
import React from 'react'
import '../../pages.css'
import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import GenericTable from '@/app/components/generic-table/GenericTable'
import MermaidDiagram from '@/app/components/mermaid-diagram/MermaidDiagram'
import { countingPrinciplesDiagramsData } from '@/app/api/db/diagrams/combinatorics/countingPrinciples'
import SvgDiagram from '@/app/components/diagrams/render-svg/SvgDiagram'
import { scenariosData } from '@/app/api/db/diagrams/combinatorics/scenarios'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import Head from 'next/head'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import pascalTriangleDiagrams from '@/app/components/combinatorics/new-visualizers/general/pascalTriangleDiagrams'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// Surfaced on the /combinatorics hub via buildSectionData extraction.
// First match wins: keep this above every other name / hubDescription.
const hubMeta = {
  name: "Combinatorics Basics",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="32" height="32" rx="4" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="1"/><text x="22" y="24" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle">+</text><text x="22" y="34" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">add</text><rect x="42" y="6" width="32" height="32" rx="4" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="1"/><text x="58" y="24" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle">&#215;</text><text x="58" y="34" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">multiply</text><rect x="6" y="42" width="32" height="32" rx="4" fill="#FDF0D5" stroke="#FAC775" stroke-width="1"/><text x="22" y="60" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">n!</text><text x="22" y="70" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">arrange</text><rect x="42" y="42" width="32" height="32" rx="4" fill="#E9F3DD" stroke="#97C459" stroke-width="1"/><text x="58" y="60" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle" font-style="italic">C</text><text x="58" y="70" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">choose</text></svg>`,
}

// SetDiagram (count) 2026-11-15: the section's example, integers 1 to 30 divisible by 2, 3 or 5.
// Term values are the page's (15, 10, 6, 5, 3, 2, 1); region sizes follow from them and add up to 30.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const threeSetCountDiagram = {
  sets: [{ id: 'A' }, { id: 'B' }, { id: 'C' }],
  regions: { A: 8, B: 4, C: 2, AB: 4, AC: 2, BC: 1, ABC: 1, '': 8 },
  regionNames: { A: 'only $A$', B: 'only $B$', C: 'only $C$', AB: '$A$ and $B$ only', AC: '$A$ and $C$ only', BC: '$B$ and $C$ only', ABC: '$A \\cap B \\cap C$' },
  terms: [
    { label: '$|A|$', sign: 1, sets: ['A'], value: 15 },
    { label: '$|B|$', sign: 1, sets: ['B'], value: 10 },
    { label: '$|C|$', sign: 1, sets: ['C'], value: 6 },
    { label: '$|A \\cap B|$', sign: -1, sets: ['A', 'B'], value: 5 },
    { label: '$|A \\cap C|$', sign: -1, sets: ['A', 'C'], value: 3 },
    { label: '$|B \\cap C|$', sign: -1, sets: ['B', 'C'], value: 2 },
    { label: '$|A \\cap B \\cap C|$', sign: 1, sets: ['A', 'B', 'C'], value: 1 },
  ],
  notes: {
    3: { label: 'After the single sets', text: 'The single sets give $15 + 10 + 6 = 31$ for only $30$ numbers: every number in an overlap has been counted more than once.' },
    6: { label: 'Stopping after the pairs', warn: true, text: '$15 + 10 + 6 - 5 - 3 - 2 = 21$ loses $30$, which is added three times and subtracted three times.' },
    7: { label: 'Every number counted once', text: 'Adding back the triple term gives $21 + 1 = 22$.' },
  },
};
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

const cm_combinatoricsPath = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"path":{"beforeLabel":"Stated in","before":[{"name":"Set Theory","href":"/set-theory","why":"unions, intersections and partitions, the language of the counting principles"}],"target":{"kicker":"This page","name":"Combinatorics basics","text":"Counting rules and standard scenarios."},"after":[{"name":"Probability","href":"/probability","why":"favorable outcomes counted against total outcomes"},{"name":"Algebra","href":"/algebra","why":"binomial and polynomial expansions and their identities"},{"name":"Linear Algebra","href":"/linear-algebra","why":"matrices, and permutations as transformations"}]}};

import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Combinatorics methods", items: [
      { skill: "Count choices made in stages", href: "/combinatorics/methods#multiplication-principle", desc: "One outcome is built from several steps, and the number of options at each step does not depend on the earlier choices: an outfit of a shirt and pants and shoes, a code digit by digit, a meal of $3 \\times 2 \\times 4$ dishes.", level: "atomic" },
      { skill: "Count choices from separate cases", href: "/combinatorics/methods#addition-principle", desc: "One outcome comes from one of several groups that share no outcomes, joined by the word **or**: one book from $5$ novels or $7$ biographies, one trip by bus or by train.", level: "atomic" },
      { skill: "Compute a factorial", href: "/combinatorics/methods#factorial", desc: "A product of all whole numbers from $n$ down to $1$ appears, or a ratio of factorials must be simplified: $6!$, $\\frac{8!}{6!}$, $0!$.", level: "atomic" },
      { skill: "Use complementary counting", href: "/combinatorics/methods/complementary-counting", desc: "Count the outcomes you do not want and subtract them from the total; the standard route for \"at least one\" questions.", level: "composite" },
      { skill: "Solve counting word problems", href: "/combinatorics/methods/counting-word-problems", desc: "Committees, license plates, seating plans and \"at least one\" questions: translate the story, pick the formula, count each stage.", level: "applied" },
    ] },
  ],
  hub: { href: "/combinatorics/methods", label: "All combinatorics methods" },
};

export async function getStaticProps(){


  const keyWords = [
  'combinatorics',
  'counting principles',
  'permutations and combinations',
  'combinatorics formulas',
  'binomial coefficient',
  'binomial theorem',
  'inclusion exclusion',
  'combinatorial counting',
  'counting techniques',
  'discrete mathematics counting',
  'arrangements and selections',
  'multinomial coefficient',
  'combinatorial scenarios',
  'counting problems'
]

 const decisionMakingChart= `flowchart TD
    A["Order matters?"]
    A -- Yes --> B["Repetition allowed?"]
    A -- No --> C["Objects distinct or identical?"]
    
    B -- Yes --> D["Permutation with Repetition (#4)"]
    B -- No --> E["Use all n items?"]
    
    E -- No --> F["Permutation without Repetition (#3)"]
    E -- Yes --> G["Linear or Circular?"]
    
    G -- Linear --> H["Full Permutation (#1)"]
    G -- Circular --> I["Circular Permutation (#5)"]
    
    C -- Distinct --> J["Select a subset or Distribute all?"]
    C -- Identical --> K["Empty cells allowed?"]
    
    J -- Select --> L["Combination (#6)"]
    J -- Distribute --> M["Group sizes fixed?"]
    
    M -- No --> N["Distribution into Cells (#10)"]
    M -- Yes --> O["Partition into Groups (#7)"]
    
    K -- Yes --> P["Weak Composition (#8)"]
    K -- No --> Q["Strong Composition (#9)"]`


  
const countingPrinciplesDiagram=`
graph TD
    A("<h3>Counting Principles in Combinatorics</h3>")
    B("<h3>Addition Principle</h3>Count of disjoint events<br>is sum of individual counts")
    C("<h3>Multiplication Principle</h3>Count of sequential events<br>is product of individual counts")
    D("<h3>Permutations</h3>Ordered arrangements<br>of distinct objects")
    E("<h3>Combinations</h3>Unordered selections<br>from a set of objects")
    
    A -->|"Disjoint events (OR)"| B
    A -->|"Sequential events (AND)"| C
    C -->|"Order matters"| D
    C -->|"Order doesn't matter"| E

    click A "/combinatorics#counting" "Go to Combinatorics overview"
    click B "/combinatorics#counting" "Learn about Addition Principle"
    click C "/combinatorics#counting" "Learn about Multiplication Principle"
    click D "/combinatorics/permutations" "Learn about Permutations"
    click E "/combinatorics/combinations" "Learn about Combinations"
`

    // const combinatoricsScenariosData = {
    //     tableTitle: 'Basic Combinatorics Scenarios',
    //     rows: [
    //       {
    //         scenario: 'Permutation (Full)',
    //         description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.'
    //       },
    //       {
    //         scenario: 'Permutation with Repetition',
    //         description: 'Arrangement of a multiset of n positions in which certain element‐types may repeat, counting each distinct linear ordering.'
    //       },
    //       {
    //         scenario: 'Permutation without Repetition',
    //         description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.'
    //       },
    //       {
    //         scenario: 'Circular Permutation',
    //         description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.'
    //       },
    //       {
    //         scenario: 'Combination',
    //         description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.'
    //       },
    //       {
    //         scenario: 'Partition into Groups',
    //         description: 'Division of n distinct elements into r unlabeled subsets, considering only which elements share the same subset and not the order or names of subsets.'
    //       },
    //       {
    //         scenario: 'Distribution into Cells',
    //         description: 'Assignment of each of n distinct elements to one of r labeled cells, producing an ordered mapping of elements to specific cells.'
    //       },
    //       {
    //         scenario: 'Weak Composition',
    //         description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.'
    //       },
    //       {
    //         scenario: 'Strong Composition',
    //         description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.'
    //       }
    //     ]
    //   };
      
  //   const combinatoricsScenariosData = {
  //     tableTitle: 'Basic Combinatorics Scenarios',
  //     rows: [
  //       {
  //         '#' : `1`,
  //         scenario: '[Permutation (Full)](!/combinatorics/permutations#full)',
  //         description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.',
  //         essence: '[Permutation](!/combinatorics/permutations)'
  //       },
  //       {
  //         '#': `2`,
  //         scenario: '[Permutation with Repetition](!/combinatorics/permutations#with)',
  //         description: 'Arrangement of a multiset of n positions in which certain element‐types may repeat, counting each distinct linear ordering.',
  //         essence: '[Permutation](!/combinatorics/permutations)'
  //       },
  //       {
  //         '#': `3`,
  //         scenario: '[Partial Permutation without Repetition](!/combinatorics/permutations#without)',
  //         description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.',
  //         essence: '[Permutation](!/combinatorics/permutations)'
  //       },
  //       {
  //         '#': `4`,
  //         scenario: '[Circular Permutation](!/combinatorics/permutations#circular)',
  //         description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.',
  //         essence: '[Permutation](!/combinatorics/permutations)'
  //       },
  //       {
  //         '#': `5`,
  //         scenario: '[Simple Combination](!/combinatorics/combinations#combinations)',
  //         description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.',
  //         essence: '[Combination](!/combinatorics/combinations)'
  //       },
  //       {
  //         '#': `6`,
  //         scenario: '[Partition into Groups](!/combinatorics/combinations#partition)',
  //         description: 'Division of n distinct elements into r unlabeled subsets, considering only which elements share the same subset and not the order or names of subsets.',
  //         essence: '[Combination](!/combinatorics/combinations)'
  //       },
  //       {
  //         '#': `7`,
  //         scenario: '[Distribution into Cells](!/combinatorics/combinations#distribution)',
  //         description: 'Assignment of each of n distinct elements to one of r labeled cells, producing an ordered mapping of elements to specific cells.',
  //         essence: '[Combination](!/combinatorics/combinations)'
  //       },
  //       {
  //         '#': `8`,
  //         scenario: '[Weak Composition](!/combinatorics/combinations#weak)',
  //         description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.',
  //         essence: '[Combination](!/combinatorics/combinations)'
  //       },
  //       {
  //         '#': `9`,
  //         scenario: '[Strong Composition](!/combinatorics/combinations#strong)',
  //         description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.',
  //         essence: '[Combination](!/combinatorics/combinations)'
  //       }
  //     ]
  // };
  const combinatoricsScenariosData = {
    tableTitle: 'Basic Combinatorics Scenarios',
    rows: [
      {
        '#' : `1`,
        scenario: '[Permutation (Full)](!/combinatorics/permutations#full)',
        description: 'Arrangement of n distinct elements into a linear sequence, with each element appearing exactly once.',
        essence: '[Permutation](!/combinatorics/permutations)'
      },
      {
        '#': `2`,
        scenario: '[Permutation with Identical Items](!/combinatorics/permutations#identical)',
        description: 'Arrangement of n elements where some elements are identical, counting only distinct linear orderings.',
        essence: '[Permutation](!/combinatorics/permutations)'
      },
      {
        '#': `3`,
        scenario: '[Partial Permutation without Repetition](!/combinatorics/permutations#without)',
        description: 'Selection of r distinct elements from a set of size n followed by their arrangement into a linear sequence, with no element reused.',
        essence: '[Permutation](!/combinatorics/permutations)'
      },
      {
        '#': `4`,
        scenario: '[Permutation with Repetition](!/combinatorics/permutations#with-repetition)',
        description: 'Arrangement of r positions chosen from n possible elements, allowing repeated use of elements in different positions.',
        essence: '[Permutation](!/combinatorics/permutations)'
      },
      {
        '#': `5`,
        scenario: '[Circular Permutation](!/combinatorics/permutations#circular)',
        description: 'Arrangement of n distinct elements around a fixed circle, where configurations differing only by rotation are considered identical.',
        essence: '[Permutation](!/combinatorics/permutations)'
      },
      {
        '#': `6`,
        scenario: '[Simple Combination](!/combinatorics/combinations#combinations)',
        description: 'Selection of an unordered subset of size r from a set of n distinct elements, with no regard to sequence.',
        essence: '[Combination](!/combinatorics/combinations)'
      },
      {
        '#': `7`,
        scenario: '[Partition into Groups](!/combinatorics/combinations#partition)',
        description: 'Division of n distinct elements into r labeled groups of given sizes, considering only which elements share the same group and not the order within groups.',
        essence: '[Combination](!/combinatorics/combinations)'
      },
      {
        '#': `8`,
        scenario: '[Weak Composition](!/combinatorics/combinations#weak)',
        description: 'Allocation of n identical units into r labeled cells, permitting some cells to receive zero units, and tracking only the counts per cell.',
        essence: '[Combination](!/combinatorics/combinations)'
      },
      {
        '#': `9`,
        scenario: '[Strong Composition](!/combinatorics/combinations#strong)',
        description: 'Allocation of n identical units into r labeled cells, requiring that every cell receives at least one unit, with only the distribution counts recorded.',
        essence: '[Combination](!/combinatorics/combinations)'
      },
      {
        '#': '10',
        scenario: '[Distribution into Cells](!/combinatorics/combinations#distribution)',
        description: 'Assignment of each of n distinct elements to one of r labeled cells, producing a mapping of elements to specific cells.',
        essence: '[Combination](!/combinatorics/combinations)'
      },
    ]
  };
  
    
    const countingPrinciplesData = {
        tableTitle: "Fundamental Counting Principles",
        rows: [
          {
            feature: "Conjunction",
            sum_addition_principle: '"OR"',
            product_multiplication_principle: '"AND"'
          },
          {
            feature: "Formula",
            sum_addition_principle: "$m_1 + m_2 + \\cdots + m_k$",
            product_multiplication_principle: "$m_1 \\times m_2 \\times \\cdots \\times m_k$"
          },
          {
            feature: "Key Question",
            sum_addition_principle: "How many ways to choose from different categories?",
            product_multiplication_principle: "How many ways to complete a sequence of choices?"
          },
          {
            feature: "Prerequisite",
            sum_addition_principle: "Options must be mutually exclusive (disjoint)",
            product_multiplication_principle: "Each step must be independent of others"
          },
          {
            feature: "When to use",
            sum_addition_principle: "Choose **one** option from several disjoint groups",
            product_multiplication_principle: "Perform **all** steps, each with its own options"
          },
          {
            feature: "Example",
            sum_addition_principle: "3 cake flavors **OR** 4 ice-cream flavors **OR** 2 pie fillings = 3 + 4 + 2 = 9 desserts",
            product_multiplication_principle: "5 scoop flavors **AND** 3 toppings = 5 \\times 3 = 15 cones"
          },
          {
            feature: "Common feature",
            sum_addition_principle: "Counts distinct possibilities by breaking a problem into simpler parts",
            product_multiplication_principle: "Counts distinct possibilities by breaking a problem into simpler parts"
          }
        ]
      };
      
    
//     const sectionsContent={
  
//       counting:{
//         title:`2 Main Counting Principles`,
//         content:``,
//         before:`At its core, combinatorics rests on two “big-picture” rules from which almost every enumeration argument can be built or deduced:
     
//         **1. Sum (Addition) Rule (“OR”)**

// If a choice can be made by **one or another** of $k$ mutually exclusive methods—where Method 1 offers $m_1$ different options, Method 2 offers $m_2$, …, Method k offers $m_k$—then the total number of possibilities is
// @academic[example:$m_1 + m_2 + \\cdots + m_k.$]@
// This principle corresponds to an **“or”** situation: you pick **one OR** the other.
//  **Example (transport):**
//   You can travel **by bus OR by train OR by taxi**:
//    Bus routes: 2 options
//    Train lines: 3 options
//    Taxi services: 4 options
//   Total travel choices = $2 + 3 + 4 = 9$.


// `,
// between:`**2. Product (Multiplication) Rule (“AND”)**

// If an outcome requires completing $k$ independent steps—where Step 1 has $m_1$ different options, Step 2 has $m_2$, …, Step k has $m_k$—and you must do **all** of them, then the total number of outcomes is
// @academic[example:$m_1 \\times m_2 \\times \\cdots \\times m_k.$]@
// This principle corresponds to an **“and”** situation: you choose **this AND** that.
// **Example (meal combo):**
//   You build a lunch by choosing a main course **AND** a drink **AND** a dessert:
//    Mains: 3 choices
//    Drinks: 2 choices
//    Desserts: 4 choices
//     Total meal combos = $3 \\times 2 \\times 4 = 24$.
    
//     `,
//   after:`

// To summarize, whenever you see **“or”** you **add** disjoint counts; whenever you see **“and”** you **multiply** independent choices.

// `,
    
    
//       },
//       scenarios:{
//         title:`Basic Combinatorial Scenarios`,
//         content:``,
//         before:`In combinatorics, most counting problems can be classified into 9 basic templates or scenarios. Rather than approaching each problem as a unique puzzle, we can identify patterns and apply standardized methods. The following nine fundamental scenarios represent the core building blocks of combinatorial problem-solving. By recognizing which template applies to a given situation, we transform complex counting challenges into systematic applications of well-established formulas and techniques. This classification system not only simplifies problem-solving but also provides a structured framework for understanding the relationships between different types of combinatorial questions.
//         `,
//         after:`We may divide all those scenarios into two broad groups: [permutations](!/combinatorics/permutations) and [combinations](!/combinatorics/combinations).
//         **Scenarios** $1–5$ **(Permutations)**:
//          These all involve arrangements of elements where **order matters**.
//          **Scenarios** $6–10$ **(Combinations)**:
//          These involve selections or groupings where order **does not matter** (or where only counts per category matter).

//         These nine scenarios form the foundation of combinatorial analysis. Each template addresses specific constraints about order, repetition, and grouping that appear repeatedly across mathematical applications. Mastering the ability to recognize which scenario applies to a problem—whether we're dealing with arrangements versus selections, labeled versus unlabeled groups, or strict versus flexible distributions—is the key to efficient combinatorial problem-solving. As you encounter new counting problems, always begin by identifying the underlying scenario, as this will immediately guide you toward the appropriate mathematical tools and formulas needed for the solution.
//         `,
    
//       },
    
//       permutations_vs_combinations:{
    
//         title:`Permutations vs Combinations`,
//         content:``,
//         before:`As we discussed in previous section, there are two main [counting principles](!/combinatorics#counting) in combinatorics. However, there's more depth to this framework than initially appears. When we apply the multiplication principle to solve counting problems, we encounter a crucial distinction that leads to further classification.

// The multiplication principle handles sequential decision-making where we perform multiple steps, each with its own set of options. But within this category, we must ask a fundamental question: **"Does order matter?"** This single question divides multiplication-based problems into two distinct subcategories, each with its own mathematical approach and formulas.
// `,
//         after:`In cases order **does** matter—such as arranging people in a line or assigning ranks in a competition—we're dealing with [permutations](!/combinatorics/permutations). The sequence or position of elements affects the outcome, making different arrangements count as separate results.
// When order **doesn't** matter—such as selecting team members or choosing ingredients for a recipe—we're working with [combinations](!/combinatorics/combinations). Here, we care only about which elements are chosen, not their arrangement or sequence.
// This branching creates a clear decision tree: start with the fundamental counting principles, apply the multiplication principle for sequential choices, then determine whether the specific ordering of those choices affects your final count.`,
    
//       },
//       obj4:{
//         title:``,
//         content:``,
//         before:``,
//         after:``,
    
//       },
  
  
//       obj5:{
    
//         title:``,
//         content:``,
//         before:``,
//         after:``,
    
//       }
    
//     }


// URL: /combinatorics

// Concept introduction (section 1, "Counting Principles") — template D,
// comparison. Running instance: 3 soups and 4 salads, "soup or salad" (7)
// against "soup and salad" (12). Old obj1 text is kept in
// sectionsContent.obj1, unused; its bullet list, pitfall aside and three
// passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciLunchTable = ciTableOpen(['lunch deal', 'how one lunch is built', 'number of lunches', 'rule']) +
  ciRow(['a soup or a salad', 'one choice from two separate groups', '3 + 4 = 7', 'addition']) +
  ciRow(['a soup and a salad', 'one choice at each of two stages', '3 · 4 = 12', 'multiplication'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj1: {
    title: `Counting Principles`,
    content: `
Five logical rules govern how counts combine:

• **Addition rule** — when options are mutually exclusive, the counts add. $m$ ways for one method and $n$ ways for another, with no overlap, gives $m + n$ total.
• **Multiplication rule** — when choices are sequential and independent, the counts multiply. $m$ outcomes for step 1 and $n$ outcomes for step 2 give $m \\cdot n$ combined outcomes.
• **Complementary counting** — reframes "at least one" problems by counting their negation (the "none" case) and subtracting from the total.
• **Double counting** — proves identities by counting the same set in two different ways and equating the two expressions.
• **Pigeonhole principle** — guarantees that when more items are distributed than there are containers, at least one container must hold a repeat.

The first two are foundational; the other three extend or apply them.

@academic[pitfall,aside:true,width:35%:Adding counts of sequential choices
Counting outfits of one shirt from $5$ and one pair of trousers from $3$ as $5 + 3 = 8$ treats the two choices as alternatives. Each shirt goes with each pair, so there are $5 \\cdot 3 = 15$ outfits.
[Read more](!#pitfall-adding-counts-of-sequential-choices)]@

Which of the two rules applies depends on how an outcome is built. When a single choice is made from one of several separate groups, the groups are alternatives and each option belongs to exactly one of them. When an outcome needs one choice at each of several stages, every option at one stage can be combined with every option at the next. The linking word in the problem often shows which structure is present: "or" joins alternatives, "and" joins stages.
`,
    before: ``,
    between: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Counting Principles](!/combinatorics/counting-principles) →@
`,
    link: '',
  },

  obj2: {
    title: `When Counts Overlap: Inclusion–Exclusion`,
    content: `
The addition rule has a quiet requirement — the options must be mutually exclusive. The moment two sets share elements, simply adding their sizes counts the shared elements twice.

The inclusion–exclusion principle is the systematic correction. For two sets:

@academic[formula_callout:Inclusion-Exclusion Principle (Two Sets)
$$|A \\cup B| = |A| + |B| - |A \\cap B|.$$
/combinatorics/formulas#inclusion-exclusion_principle_two_sets]@

@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the triple intersection
Counting $1$ to $30$ divisible by $2$, $3$ or $5$ as $15 + 10 + 6 - 5 - 3 - 2 = 21$ loses $30$, which is added three times and subtracted three times. Adding back the triple term gives $21 + 1 = 22$.
[Read more](!#pitfall-dropping-the-triple-intersection)]@

For three sets the pattern continues — add singles, subtract pairwise intersections, add the triple intersection. For $n$ sets the signs alternate down the line, with one term for every non-empty subset of the sets involved.

The principle also has a complementary form, counting elements that belong to none of the listed sets. This is the form behind the derangement count and other "at least one" or "none" results.
`,
    before: ``,
    between: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Inclusion–Exclusion](!/combinatorics/inclusion-exclusion) →@
`,
    link: '',
  },

  obj3: {
    title: `Permutations and Combinations`,
    content: `
A **permutation** is an ordered arrangement of items. Arranging $n$ distinct items in a row gives $n!$ permutations — the factorial and arrangement marks are unpacked in [permutation notation](!/combinatorics/permutations#notation). Selecting and arranging $r$ items from $n$ gives

@academic[formula_callout:Permutations and Combinations
$$P(n,r) = \\frac{n!}{(n-r)!}.$$]@

Variants of the basic problem cover arrangements with repetition allowed, arrangements containing identical items, circular arrangements, and arrangements with positional constraints.


Factorials grow faster than any exponential $c^n$. Each item added to a row multiplies the number of arrangements by the new length of the row: $5! = 120$, $10! = 3{,}628{,}800$, and $20!$ is already above $2 \\times 10^{18}$. A standard deck of cards is a row of $52$ distinct items, and every shuffle produces one of its $52!$ orders.

A **combination** is an unordered selection of items. Choosing $r$ items from $n$ without regard to order gives

@academic[formula_callout:Combination
$$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}.$$
/combinatorics/formulas#combination]@

@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Using a permutation for a selection
Counting committees of $3$ from $10$ people as $P(10,3) = 720$ treats each order of the same three members as a new committee. A committee has no order, so the count is $\\binom{10}{3} = 120$.
[Read more](!#pitfall-using-a-permutation-for-a-selection)]@

The two formulas are closely linked. Every unordered selection of $r$ items can be lined up in $r!$ different orders, so each combination stands for exactly $r!$ permutations, and $\\binom{n}{r} = \\frac{P(n,r)}{r!}$. Which count a problem needs depends on whether two outcomes with the same items in a different order are treated as different outcomes.

Variants cover partitioning items into groups, distributing identical items into labeled cells, and weak and strong compositions.

All of these formulas are built from a handful of [combinatorial symbols](!/math-symbols/combinatorics) — the factorial $n!$, the arrangement count $P(n,r)$, the binomial coefficient $\\binom{n}{r}$ — each listed in the symbols reference with the [LaTeX](!/latex) code that produces it, and the [mathematical keyboard](!/keyboard) lets you type them directly.

To evaluate the factorials in these formulas, use the [factorial calculator](!/calculators/factorial-calculator).
`,
    before: `
Multiplication-rule problems generate sequences of choices. A single structural question splits all such problems into two families: does the order of the choices matter? The distinction is the most consequential one in the section — every standard counting formula in combinatorics sits on one side of this divide.
`,
    between: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Permutations](!/combinatorics/permutations) →@  @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Combinations](!/combinatorics/combinations) →@
`,
    link: '',
  },

  obj4: {
    title: `Standard Scenarios`,
    content: `
Within the two families, problems reduce to ten standard templates — five permutation scenarios and five combination scenarios. Each scenario asks a distinct structural question and has a known formula. Permutation scenarios come first and combination scenarios after them, with each scenario paired with its counterpart on the opposite side.

## Permutation Scenarios

• [Full permutation](!/combinatorics/permutations#full) — arrange $n$ distinct items in a row: $n!$
• [Permutation with identical items](!/combinatorics/permutations#identical) — arrange $n$ items where $n_1, n_2, \\ldots, n_k$ are identical of each type: $\\dfrac{n!}{n_1!\\, n_2! \\cdots n_k!}$
• [Partial permutation without repetition](!/combinatorics/permutations#without) — arrange $r$ items chosen from $n$ distinct: $\\dfrac{n!}{(n-r)!}$
• [Permutation with repetition](!/combinatorics/permutations#with-repetition) — fill $r$ positions from $n$ choices with repetition allowed: $n^r$
• [Circular permutation](!/combinatorics/permutations#circular) — arrange $n$ items in a circle: $(n-1)!$

## Combination Scenarios

• [Simple combination](!/combinatorics/combinations#combinations) — choose $r$ items from $n$: $\\binom{n}{r}$
• [Partition into groups](!/combinatorics/combinations#partition) — split $n$ items into labeled groups of sizes $k_1, k_2, \\ldots, k_r$: $\\binom{n}{k_1, k_2, \\ldots, k_r}$
• [Weak composition](!/combinatorics/combinations#weak) — distribute $n$ identical items into $r$ bins, bins allowed empty: $\\binom{n+r-1}{r-1}$
• [Strong composition](!/combinatorics/combinations#strong) — distribute $n$ identical items into $r$ bins, no bin empty: $\\binom{n-1}{r-1}$
• [Distribution into cells](!/combinatorics/combinations#distribution) — distribute $n$ distinct items into $r$ labeled cells, cells allowed empty: $r^n$

@academic[pitfall,aside:true,width:35%:Swapping base and exponent
Counting ways to drop $3$ distinct letters into $4$ mailboxes as $3^4 = 81$ has each mailbox choosing a letter. Each letter chooses a mailbox, so the count is $4^3 = 64$.
[Read more](!#pitfall-swapping-base-and-exponent)]@

Two of the formulas above are powers, and both come from the multiplication rule. In a permutation with repetition, each of the $r$ positions is filled from the $n$ choices, giving one factor of $n$ per position. In a distribution into cells, each of the $n$ items is sent to one of the $r$ cells, giving one factor of $r$ per item.

To count arrangements and selections for your own numbers in each of these scenarios, use the [combinatorics calculator](!/combinatorics/calculator).
`,
    before: ``,
    between: ``,
    after: `
The decision tree below traces any counting problem down to one of these ten scenarios. Starting from the basic structural questions — what is being counted, does the order matter, are repetitions allowed, are the items distinct — the tree leads to a specific scenario and the formula it uses.
`,
    link: '',
  },

  obj5: {
    title: `The Binomial Coefficient`,
    content: `
The combination formula $\\binom{n}{r}$ counts how many $r$-element subsets exist in an $n$-element set. The same expression keeps appearing in other contexts — in permutation formulas, in algebraic identities, in probability distributions — so it is worth examining as a mathematical object in its own right rather than only as a counting answer.

The coefficient satisfies relations that are not visible from the counting interpretation. The symmetry $\\binom{n}{k} = \\binom{n}{n-k}$ follows immediately from the definition. Pascal's rule,

@academic[formula_callout:The Binomial Coefficient
$$\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k},$$]@

arranges all binomial coefficients into Pascal's triangle, where each interior entry is the sum of the two directly above. Further identities organize entire row sums and diagonal patterns.

The coefficient also generalizes to the multinomial coefficient $\\binom{n}{k_1, k_2, \\ldots, k_r}$, which counts arrangements of items partitioned into multiple groups of identical types.
`,
    before: ``,
    between: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Binomial Coefficient](!/combinatorics/binomial-coefficient) →@
`,
    link: '',
  },

  obj6: {
    title: `The Binomial Theorem`,
    content: `
The binomial coefficient's algebraic side becomes explicit in the expansion of $(a+b)^n$. Multiplying out the product distributes into terms of the form $a^{n-k} b^k$. The number of times each such term appears equals the number of ways to choose $k$ of the $n$ factors to contribute a $b$ — which is exactly $\\binom{n}{k}$. The result is the binomial theorem:

@academic[formula_callout:Binomial Theorem
$$(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\, a^{n-k} b^k.$$
/combinatorics/formulas#binomial_theorem]@

@academic[formulas_link:Browse all combinatorics formulas
/combinatorics/formulas]@

@academic[pitfall,aside:true,width:35%:Forgetting the power on b
Taking the $x^2$ term of $(x + 2)^4$ as $\\binom{4}{2} x^2 \\cdot 2 = 12x^2$ leaves the $2$ without its power. With $b^k = 2^2 = 4$, the term is $6 \\cdot 4\\, x^2 = 24x^2$.
[Read more](!#pitfall-forgetting-the-power-on-b)]@

Each term of the expansion has three parts: the coefficient $\\binom{n}{k}$, the power $a^{n-k}$ and the power $b^k$, with the two exponents always adding up to $n$. When $a$ or $b$ is a number, or a variable with a coefficient, its power is a number too, and it multiplies into the coefficient of the term. Only for $(x + y)^n$ are the coefficients read directly from a row of Pascal's triangle.

The theorem generalizes — the multinomial theorem expands $(x_1 + x_2 + \\cdots + x_r)^n$ using multinomial coefficients.
`,
    before: ``,
    between: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Binomial Theorem](!/combinatorics/binomial-theorem) →@
`,
    link: '',
  },

  obj7: {
    title: `Related Concepts`,
    content: `
• [Probability](!/probability) — counting favorable outcomes against total outcomes is the bridge from combinatorics into probability.

• [Set Theory](!/set-theory) — the formal language of unions, intersections, and partitions on which the counting principles are stated.

• [Algebra](!/algebra) — binomial and polynomial expansions, and the algebraic identities that arise from combinatorial counts.

• [Linear Algebra](!/linear-algebra) — combinatorial structures appear in matrices and in permutations as transformations.
`,
    before: ``,
    between: ``,
    after: ``,
    link: '',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the basic counting formulas of the page in three families, and the buttons above the cards show one family at a time. Each family has a line linking to the sections that explain it, and each formula a short note on when it applies.

The counting rules add the counts of separate options, multiply the counts of successive steps, and correct an overlap of two sets by inclusion-exclusion. The second family separates arrangements, where order matters, from selections, where it does not, and links the two counts. The last family gives the symmetry of the binomial coefficient, Pascal's rule, and the binomial theorem that expands a power of a sum.`,
    before: ``,
    after: `Most problems start with the two questions behind these families: are the choices alternatives or successive steps, and does the order of the chosen items matter? The ten standard scenarios of the page refine those questions, and each ends in a formula built from these.`,
    link: '',
  },
  obj8: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again in basic counting problems. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    between: ``,
    after: `Each slip uses the right numbers in the wrong rule. Independent choices multiply, a selection without order divides the ordered count by $r!$, the exponent counts the choices made, the triple intersection goes back in, and the binomial term raises $b$ to the power $k$. Trying a small case such as one shirt or one letter, counting the complement, or setting $x = 1$ catches each slip.`,
    link: '',
  },
  faq: {
    title: `Combinatorics FAQ`,
  },
};


const introContent = {
    id: "intro",
    title: "Combinatorics: The Art of Counting",
    content: `
Combinatorics is the branch of mathematics that deals with counting, arrangement, and selection of objects. At its core, it answers fundamental questions: "In how many ways can this be done?" and "How many possibilities exist?" This field transforms seemingly simple counting problems into powerful mathematical tools that reveal hidden patterns and structures.

Combinatorics serves as a bridge connecting multiple mathematical disciplines. It provides the foundation for [probability](!/probability) theory, where calculating favorable outcomes requires systematic counting techniques. The field draws heavily from [set theory](!/set-theory) when dealing with collections and their intersections, while its applications extend into **graph theory** through network analysis and path counting. **Number theory** benefits from combinatorial methods in partition problems and divisibility questions, and [linear algebra](!/linear-algebra) uses combinatorial principles in matrix theory and vector spaces.

The problems combinatorics solves range from practical applications—like determining optimal seating arrangements or analyzing computer algorithms—to abstract mathematical questions about infinite structures. Whether you're calculating lottery odds, designing efficient networks, or exploring mathematical proofs, combinatorics provides the essential counting framework.

In this section, we'll explore the fundamental counting principles, dive into permutations and combinations, and tackle real-world combinatorial scenarios that demonstrate the power and elegance of this mathematical art.`
  }



// FAQ pass 2026-10-31: kept the three existing questions. Added the shuffled
// deck (only in the 52! fact box) and factorial versus exponential growth (one
// sentence under "Permutations and Combinations"). Topics with their own pages
// (pigeonhole, derangements, stars and bars, Pascal's triangle) left to them.
const faqQuestions = {
  obj1: {
    question: "What is combinatorics actually used for?",
    answer: "Counting things that are too numerous to list. It underpins probability, where you need the size of a sample space, and appears throughout cryptography, network design, scheduling, and algorithm analysis. Anywhere a question asks how many arrangements, selections, or configurations exist, combinatorics supplies the method for answering it without enumeration.",
    sectionId: "1"
  },
  obj2: {
    question: "How do you tell whether order matters in a counting problem?",
    answer: "Ask whether swapping two chosen items produces a different outcome. Assigning first and second place gives different results when swapped, so order matters. Picking two people for a committee does not, since the same pair results either way. This single test decides which family of formulas applies before any arithmetic starts.",
    sectionId: "3"
  },
  obj3: {
    question: "Why are combinatorics problems hard even when the formulas are simple?",
    answer: "Because the difficulty is recognition, not calculation. The formulas are short, but choosing among them requires deciding whether order matters, whether repetition is allowed, and whether the items are distinguishable. Two problems with almost identical wording can need entirely different approaches, which is why practice focuses on classifying rather than computing.",
    sectionId: "4"
  },
  obj4: {
    question: "Has a shuffled deck of cards ever been in the same order before?",
    answer: "Almost certainly not, if the shuffle is thorough. A deck of $52$ cards has $52! \\approx 8 \\times 10^{67}$ possible orders. Even a billion shuffles a second since the Big Bang would have dealt fewer than $10^{27}$ decks, a tiny fraction of that total, so a well-shuffled deck is almost surely in an order no deck has ever had.",
    sectionId: "3"
  },
  obj5: {
    question: "Do factorials grow faster than exponentials?",
    answer: "Yes. Going from $n!$ to $(n+1)!$ multiplies by $n + 1$, while each step of $c^n$ multiplies by the same $c$, so once $n + 1$ is larger than $c$ the factorial gains at every step and must overtake. It passes $2^n$ at $n = 4$, where $24 > 16$, and $10^n$ only at $n = 25$, but it always gets there. Already $20!$ is above $2 \\times 10^{18}$.",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Combinatorics Basics",
    "description": "Combinatorics fundamentals on one page: counting principles, inclusion-exclusion, permutations, combinations, the ten standard scenarios, binomial coefficient, and the binomial theorem.",
    "url": "https://www.learnmathclass.com/combinatorics/basics",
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
      "name": "Combinatorics"
    },
    "teaches": [
      "Five core counting principles including addition and multiplication rules",
      "Inclusion-exclusion principle for overlapping sets",
      "Permutations and ordered arrangement counting",
      "Combinations and unordered selection counting",
      "Binomial coefficient definition and identities",
      "Binomial theorem and multinomial generalization"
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
        "name": "Combinatorics",
        "item": "https://www.learnmathclass.com/combinatorics"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Basics",
        "item": "https://www.learnmathclass.com/combinatorics/basics"
      }
    ]
  },

}
  

  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    lunchTable: ciLunchTable,
  };

  const demoUnits = {
    pascalRule: demoUnitFrame({
      svg: pascalTriangleDiagrams.identity,
      caption: 'C(4,2) = C(3,1) + C(3,2)',
      text: 'The highlighted entry is the sum of the two directly above it, which is Pascal&#8217;s rule read off the array instead of out of the formula. Every interior entry is built the same way, so the whole triangle can be generated from its edges of 1s without evaluating a single factorial. Focus any entry and watch its two parents light up on the',
      href: '/combinatorics/visual-tools/pascal-triangle',
      linkText: 'Pascal&#8217;s triangle visualizer',
    }),
  };

  const permCombCases = {
    prefaceTitle: 'One question first',
    preface: 'Selecting $r$ items from $n$ distinct items: whether the order of the selected items matters decides which count applies.',
    conclusionTitle: 'Variants',
    conclusion: 'Each family has variants: repetition, identical items, circular arrangements and constraints for permutations; groups, distributions and compositions for combinations.',
    parent: {
      kicker: 'Selecting r from n',
      formula: '$r$ items from $n$',
      splitBy: 'whether order matters',
    },
    cases: [
      {
        id: 'perm', condition: 'order matters',
        count: { n: 'P' },
        headline: 'Permutation',
        desc: 'an ordered arrangement; see [permutations](!/combinatorics/permutations)',
        formula: '$P(n,r) = \\dfrac{n!}{(n-r)!}$',
      },
      {
        id: 'comb', condition: 'order does not matter',
        count: { n: 'C' },
        headline: 'Combination',
        desc: 'an unordered selection',
        formula: '$\\dbinom{n}{r} = \\dfrac{n!}{r!(n-r)!}$',
      },
    ],
  };

  const scenarioOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Ten templates for counting problems',
    preface: 'Almost every counting problem matches one of ten standard scenarios. The first split is whether the order of the chosen items matters.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Find the template, then the formula',
    conclusion: 'Decide whether order matters, then whether items repeat or are identical; the matching scenario hands you the formula.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Standard counting scenarios', def: 'ten templates', children: [
        { id: 'perm', name: '[Permutation scenarios](!/combinatorics/permutations)', def: 'order matters', children: [
          { id: 'full', name: 'Full permutation', def: 'arrange n distinct items in a row', example: 'n!' },
          { id: 'ident', name: 'With identical items', def: 'n items, n₁ … nₖ of each type', example: 'n!/(n₁!…nₖ!)' },
          { id: 'partial', name: 'Partial, no repetition', def: 'arrange r chosen from n', example: 'n!/(n−r)!' },
          { id: 'rep', name: 'With repetition', def: 'fill r positions from n choices', example: 'nʳ' },
          { id: 'circ', name: 'Circular', def: 'arrange n items in a circle', example: '(n−1)!' },
        ] },
        { id: 'comb', name: '[Combination scenarios](!/combinatorics/combinations)', def: 'order does not matter', children: [
          { id: 'simple', name: 'Simple combination', def: 'choose r items from n', example: 'C(n, r)' },
          { id: 'part', name: 'Partition into groups', def: 'split n items into labeled groups', example: 'multinomial' },
          { id: 'weak', name: 'Weak composition', def: 'n identical items into r bins, empty allowed', example: 'C(n+r−1, r−1)' },
          { id: 'strong', name: 'Strong composition', def: 'n identical items into r bins, none empty', example: 'C(n−1, r−1)' },
          { id: 'dist', name: 'Distribution into cells', def: 'n distinct items into r labeled cells', example: 'rⁿ' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 6, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj8 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'adding-counts-of-sequential-choices', name: `Adding counts of sequential choices`, errorAt: 0,
        what: `An outcome is built in stages, one choice at each stage, but the counts of the stages are added as if they were alternatives. The sum counts the options at the stages, not the ways to combine them.`,
        wrong: [`An outfit is one of $5$ shirts and one of $3$ pairs of trousers, so there are $5 + 3 = 8$ outfits.`],
        right: [`Every shirt can be worn with every pair of trousers. The multiplication rule gives $5 \\cdot 3 = 15$ outfits.`],
        why: `Both rules start from the same numbers, and "5 shirts and 3 pairs of trousers" reads like a list of things to total. The addition rule fits only when exactly one option is picked from one of the groups.`,
        check: `List the outcomes for a single shirt. It already gives $3$ outfits, one with each pair of trousers, so $5$ shirts give $5$ groups of $3$.` },
      { id: 'dropping-the-triple-intersection', name: `Dropping the triple intersection`, errorAt: 0,
        what: `With three sets, the pairwise intersections are subtracted and the calculation stops there. Elements that lie in all three sets were added three times and subtracted three times, so they are no longer counted at all.`,
        wrong: [`For the numbers $1$ to $30$ divisible by $2$, $3$ or $5$, $|A| = 15$, $|B| = 10$, $|C| = 6$, $|A \\cap B| = 5$, $|A \\cap C| = 3$ and $|B \\cap C| = 2$, so the count is $15 + 10 + 6 - 5 - 3 - 2 = 21$.`],
        right: [`The triple intersection holds the multiples of $30$, so $|A \\cap B \\cap C| = 1$ and $|A \\cup B \\cup C| = 21 + 1 = 22$.`],
        why: `The two-set formula ends with a subtraction, and the three-set version is remembered as "add the sets, subtract the overlaps" without its last term.`,
        check: `Count the complement. The numbers from $1$ to $30$ divisible by none of $2$, $3$ and $5$ are $1, 7, 11, 13, 17, 19, 23, 29$. There are $8$ of them, and $30 - 8 = 22$.` },
      { id: 'using-a-permutation-for-a-selection', name: `Using a permutation for a selection`, errorAt: 0,
        what: `A problem that asks only which items are chosen is counted with $P(n,r)$, the formula for ordered arrangements. Each selection is then counted once for every order of its items.`,
        wrong: [`A committee of $3$ from $10$ people is counted as $P(10,3) = 10 \\cdot 9 \\cdot 8 = 720$.`],
        right: [`A committee has no first, second or third member, so order does not matter: $\\binom{10}{3} = \\frac{720}{3!} = \\frac{720}{6} = 120$.`],
        why: `Picking the members one after another feels like a sequence of choices, and the multiplication rule naturally produces $10 \\cdot 9 \\cdot 8$.`,
        check: `Swap two chosen items. If Ann, Ben, Cat and Cat, Ben, Ann describe the same committee, order does not matter and the ordered count must be divided by $r!$.` },
      { id: 'swapping-base-and-exponent', name: `Swapping base and exponent`, errorAt: 1,
        what: `In a power formula such as $r^n$ for a distribution into cells, the number of items and the number of cells trade places. The count then answers a different question.`,
        wrong: [`$3$ distinct letters are dropped into $4$ mailboxes, and a mailbox may stay empty.`, `The count is given as $3^4 = 81$.`],
        right: [`$3$ distinct letters are dropped into $4$ mailboxes, and a mailbox may stay empty.`, `Each of the $3$ letters chooses one of the $4$ mailboxes, so the count is $4 \\cdot 4 \\cdot 4 = 4^3 = 64$.`],
        why: `The two power formulas on the page, $n^r$ and $r^n$, look alike, and the letters $n$ and $r$ stand for different things in the two scenarios.`,
        check: `Try a single letter. It can go into any of the $4$ mailboxes, which $4^1 = 4$ gives and $1^4 = 1$ does not.` },
      { id: 'forgetting-the-power-on-b', name: `Forgetting the power on b`, errorAt: 0,
        what: `A term of the binomial expansion is written with its coefficient $\\binom{n}{k}$ and the power of the variable, but the number in the binomial is not raised to its power.`,
        wrong: [`The $x^2$ term of $(x + 2)^4$ has $k = 2$, and it is written as $\\binom{4}{2} x^2 \\cdot 2 = 6 \\cdot 2\\, x^2 = 12x^2$.`],
        right: [`The term is $\\binom{4}{2} x^2 \\cdot 2^2 = 6 \\cdot 4\\, x^2 = 24x^2$. The full expansion is $(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$.`],
        why: `In $(a + b)^n$ with letters, $b^k$ looks like bookkeeping for the variables, and when $b$ is a number its power is easy to lose.`,
        check: `Set $x = 1$. The expansion must equal $(1 + 2)^4 = 81$, and $1 + 8 + 24 + 32 + 16 = 81$; with $12x^2$ in place of $24x^2$ the sum is only $69$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'rules', name: 'Counting rules', sub: 'How counts combine, from [counting principles](!#1) and [inclusion-exclusion](!#2).', pairs: [
        [{ formula: '$m + n$', text: 'Addition rule: $m$ ways for one method and $n$ for another, with no overlap.' },
         { formula: '$m \\cdot n$', text: 'Multiplication rule: $m$ outcomes for the first step and $n$ for the second.' }],
        [{ formula: '$|A \\cup B| = |A| + |B| - |A \\cap B|$', text: 'When the options overlap, the shared elements are subtracted once.' }, ''],
      ] },
      { id: 'order', name: 'Order or no order', sub: 'Arrangements against selections, from [permutations and combinations](!#3).', pairs: [
        [{ formula: '$n!$', text: 'Arrange all $n$ distinct items in a row.' },
         { formula: '$\\displaystyle P(n,r) = \\frac{n!}{(n-r)!}$', text: 'Select and arrange $r$ of $n$ distinct items: the order matters.' }],
        [{ formula: '$\\displaystyle \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$', text: 'Choose $r$ of $n$ items when the order does not matter.' },
         { formula: '$\\displaystyle \\binom{n}{r} = \\frac{P(n,r)}{r!}$', text: 'Each selection can be lined up in $r!$ orders.' }],
      ] },
      { id: 'binomial', name: 'Binomial coefficient', sub: 'The selection count as an object of its own, from [the binomial coefficient](!#5) and [the binomial theorem](!#6).', pairs: [
        [{ formula: '$\\displaystyle \\binom{n}{k} = \\binom{n}{n-k}$', text: 'Symmetry, straight from the definition.' },
         { formula: '$\\displaystyle \\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$', text: "Pascal's rule, which builds Pascal's triangle." }],
        [{ formula: '$\\displaystyle (a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} \\, a^{n-k} b^k$', text: 'Each coefficient counts the ways to take $b$ from $k$ of the $n$ factors.' }, ''],
      ] },
    ],
  };

    return {
  props:{
    formulaSummaryData,
    pitfallData,
    scenarioOutline,
    permCombCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    combinatoricsScenariosData,
    countingPrinciplesData,
    countingPrinciplesDiagram,
    faqQuestions,
    schemas,
    seoData: {
      title: "Combinatorics Basics: Counting Rules & Scenarios | Learn Math Class",
      description: "Combinatorics fundamentals on one page: counting principles, inclusion-exclusion, permutations, combinations, the ten standard scenarios, binomial coefficient, and the binomial theorem.",
      // Surfaced on the /combinatorics hub via buildSectionData extraction.
      hubDescription: "The complete counting toolkit on one page: the five counting principles, the inclusion-exclusion correction for overlapping sets, permutations versus combinations, the ten standard counting scenarios with their formulas, and the binomial coefficient with the binomial theorem — plus the bridges into probability, set theory, and algebra.",
      keywords: keyWords.join(", "),
      url: "/combinatorics/basics",
      name: "Combinatorics Basics"
    },
  }
}
    }
   
const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

export default function CombinatoricsBasicsPage({ formulaSummaryData, pitfallData,scenarioOutline, permCombCases, sectionsContent, introContent,
  combinatoricsScenariosData, countingPrinciplesData, countingPrinciplesDiagram,
  seoData, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template D (comparison).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A lunch menu has 3 soups and 4 salads. How many different lunches are there?`,
        content: [
          `The answer depends on the deal: either a soup or a salad, or one soup and one salad together.`,
        ],
      },
      {
        id: 'compare',
        kind: 'instance',
        lead: `Side by side, "or" gives 7 lunches and "and" gives 12.`,
        content: [
          ciTable('lunchTable'),
          `With "or", each lunch is one of the $3$ soups or one of the $4$ salads. With "and", each of the $3$ soups can be paired with each of the $4$ salads.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `Alternatives add; stages multiply.`,
        content: [
          `Which of the two rules applies depends on how an outcome is built. When a single choice is made from one of several separate groups, the groups are alternatives and each option belongs to exactly one of them. When an outcome needs one choice at each of several stages, every option at one stage can be combined with every option at the next. The linking word in the problem often shows which structure is present: "or" joins alternatives, "and" joins stages.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **counting principles** are the rules for combining counts: the addition rule for mutually exclusive alternatives and the multiplication rule for successive choices, with three further rules built on these two.`,
        formula: [
          `Five logical rules govern how counts combine:`,
          `• **Addition rule** — when options are mutually exclusive, the counts add. $m$ ways for one method and $n$ ways for another, with no overlap, gives $m + n$ total.
• **Multiplication rule** — when choices are sequential and independent, the counts multiply. $m$ outcomes for step 1 and $n$ outcomes for step 2 give $m \\cdot n$ combined outcomes.
• **Complementary counting** — reframes "at least one" problems by counting their negation (the "none" case) and subtracting from the total.
• **Double counting** — proves identities by counting the same set in two different ways and equating the two expressions.
• **Pigeonhole principle** — guarantees that when more items are distributed than there are containers, at least one container must hold a repeat.`,
          `The first two are foundational; the other three extend or apply them.`,
        ],
        footer: `So "soup or salad" gives $3 + 4 = 7$ lunches and "soup and salad" gives $3 \\cdot 4 = 12$.`,
      },
      {
        id: 'kind',
        lead: `These rules are the basic tools behind every count in combinatorics.`,
        content: [
          `Permutations, combinations and the binomial coefficient, later on this page, all come from using the multiplication and addition rules over and over. Each rule is treated in full on the [counting principles](!/combinatorics/counting-principles) page.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Using the wrong rule is the commonest counting mistake.`,
        content: [
          `@academic[pitfall,aside:true,width:35%:Adding counts of sequential choices
Counting outfits of one shirt from $5$ and one pair of trousers from $3$ as $5 + 3 = 8$ treats the two choices as alternatives. Each shirt goes with each pair, so there are $5 \\cdot 3 = 15$ outfits.
[Read more](!#pitfall-adding-counts-of-sequential-choices)]@`,
          `Alternatives that overlap need a correction to the addition rule, set out in [when counts overlap](!/combinatorics/basics#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers inclusion-exclusion, permutations and combinations, standard scenarios, the binomial coefficient and the binomial theorem.`,
      },
    ],
  }


       
  const combinatoricsSections=[
    // {
    //     id:'0',
    //     title:sectionsContent.obj0.title,
    //     link:sectionsContent.obj0.link,
    //     content:[
    //       sectionsContent.obj0.content,
    //     ]
    // },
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
            key={'set-diagram-three-set-count'}
            id="overlapping-counts-term-by-term"
            title="Counting 1 to 30 by inclusion-exclusion, one term at a time"
            source="/combinatorics/basics"
            related={{ href: '/combinatorics/inclusion-exclusion', label: 'Inclusion–exclusion' }}
            before={'The numbers from $1$ to $30$ divisible by $2$, $3$ or $5$ ($A$, $B$, $C$), one term at a time. Each region shows how many numbers it holds and how many times they have been counted so far.'}
          >
            <SetDiagram data={threeSetCountDiagram} variant="count" theme={setDiagramTheme} options={{ startAt: 'start' }} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'obj3-diagram'}
            id="permutation-combination-order-cases"
            title="Permutation or combination: does order matter?"
            source="/combinatorics/basics"
          >
            <CaseSplit data={permCombCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
          `@academic[punchline:Whether order matters splits every counting formula in two: arrangements count each order, selections divide the orders out.]@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-diagram'}
            id="counting-scenarios-outline"
            title="Ten standard counting scenarios"
            source="/combinatorics/basics"
          >
            <TaxonomyOutline data={scenarioOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-pascalRule'} dangerouslySetInnerHTML={{ __html: demoUnits.pascalRule }} />,
          `Seen that way the binomial coefficient is not only an answer to a counting question but an entry in a structure, and the identities above are statements about where it sits in that structure.`,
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
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="combinatorics-basics-formula-summary"
            title="Basic counting formulas"
            source="/combinatorics/basics"
            related={{ href: '/combinatorics/formulas', label: 'All combinatorics formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-mistakes'}
            id="counting-basics-pitfalls"
            title="Common pitfalls in basic counting"
            source="/combinatorics/basics"
            after={sectionsContent.obj8.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'concept-map-combinatorics-basics-related-concepts'}
            id="combinatorics-basics-related-concepts"
            title="Related Concepts"
            source="/combinatorics/basics"
            related={false}
          >
            <ConceptMap data={cm_combinatoricsPath} variant="path" />
          </DiagramFrame>,
        ]
    },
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

  
//     const combinatoricsSections=[
//         {
//             id:'counting',
//             title:sectionsContent.counting.title,
//             link:'',
//             content:[
//                <div key={'add'} id='add'></div>,
//                 sectionsContent.counting.before,
//                 countingPrinciplesDiagramsData["Addition Principle"].svg,
//                 <div   key={'multi'} id='multi'></div>,
//                 sectionsContent.counting.between,                
//                 countingPrinciplesDiagramsData["Multiplication Principle"].svg,
//                 sectionsContent.counting.after,
//                 <GenericTable
//                 key={2}
//                 tableData={countingPrinciplesData} theme='lightBlue'
//                 cellFontSize={'16px'}
//                 headerFontSize={'18px'}
//                 />,
               
               
//             ]
//         },
//          {
//             id:'permutations_vs_combinations',
//             title:sectionsContent.permutations_vs_combinations.title,
//             link:'',
//             content:[
//               sectionsContent.permutations_vs_combinations.before,
//               <div key={'mermaid'} style={{display:'flex', alignItems:'center',justifyContent:'center',marginTop:'50px'}}>
//                  <MermaidDiagram chartDefinition={countingPrinciplesDiagram}
//                    width="500px"
//                    height="300px"
//                    scale={.9} />
//                    </div> ,   
//              sectionsContent.permutations_vs_combinations.after,  
//              <div key={'perm_vs_comb'} style={{width:'100%',margin:'auto'}}>
//                <SvgDiagram
//    data={scenariosData["Permutations vs Combinations"]}
//   scale={'1'}
// //   width='1200px'
//   layout='horizontal'
//   splitRatio={'0.7'}
//  />
//  </div>, 
                 
                 
                

//             ]
//         },
//         {
//             id:'scenarios',
//             title:sectionsContent.scenarios.title,
//             link:'',
//             content:[
//               sectionsContent.scenarios.before,
//                 <GenericTable 
//                 key={1}
//                 tableData={combinatoricsScenariosData} theme='lightBlue'
//                 cellFontSize={'16px'}
//                 headerFontSize={'18px'}/>,
//                 sectionsContent.scenarios.after,
//             ]
//         },
//         // {
//         //     id:'',
//         //     title:'',
//         //     link:'',
//         //     content:''
//         // }
//     ]
    

  return (
   <>
   <Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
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
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.learningResource) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
  />
</Head>
   {/* <GenericNavbar/> */}
   <br/>
   <br/>
   <br/>
   <br/>
    <OperaSidebar 
           side='right'
           topOffset='55px' 
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         /> 
   <Breadcrumb/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Combinatorics Basics: Counting Rules and Scenarios</h1>
   <br/>
   <SectionTableOfContents sections={combinatoricsSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section"/>
   <br/>
   <br/>
   <br/>
   <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
          backgroundColor="#f2f2f2"
          textColor="#06357a"
        />
   <br/>
   <br/>
   <Sections sections={combinatoricsSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}