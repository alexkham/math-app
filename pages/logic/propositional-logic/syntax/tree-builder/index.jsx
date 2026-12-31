

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
// import React from 'react'
// import Head from 'next/head'
// import '../../../../pages.css'
// import PropositionTreeBuilder from '@/app/components/logic-calculator/proposition-tree/PropositionTreeBuilder'
// import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'

// export async function getStaticProps() {
//   const keyWords = [
//     'propositional logic', 'propositional calculus', 'sentential logic',
//     'propositional logic syntax', 'logic syntax', 'syntax', 'syntax tree'
//   ]

//   const pageTitle = "Proposition Analyzer & Tree Builder | Learn Math Class"
//   const pageDescription = "Interactive proposition analyzer and syntax tree builder for propositional logic. Parse logical expressions and visualize their syntactic structure with step-by-step analysis."
//   const canonicalUrl = 'https://www.learnmathclass.com/logic/propositional-logic/syntax/tree-builder'
//   const lastModified = new Date().toISOString()

//   const structuredData = {
//     "@context": "https://schema.org",
//     "@type": "WebApplication",
//     "name": "Proposition Analyzer & Tree Builder",
//     "description": pageDescription,
//     "url": canonicalUrl,
//     "applicationCategory": "EducationalApplication",
//     "operatingSystem": "Web Browser",
//     "keywords": keyWords.join(", "),
//     "dateModified": lastModified,
//     "inLanguage": "en-US",
//     "author": {
//       "@type": "Organization",
//       "name": "Learn Math Class"
//     }
//   }

//   const breadcrumbData = {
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
//         "name": "Logic",
//         "item": "https://www.learnmathclass.com/logic"
//       },
//       {
//         "@type": "ListItem",
//         "position": 3, 
//         "name": "Propositional Logic",
//         "item": "https://www.learnmathclass.com/logic/propositional-logic"
//       },
//       {
//         "@type": "ListItem",
//         "position": 4,
//         "name": "Syntax", 
//         "item": "https://www.learnmathclass.com/logic/propositional-logic/syntax"
//       },
//       {
//         "@type": "ListItem",
//         "position": 5,
//         "name": "Tree Builder",
//         "item": "https://www.learnmathclass.com/logic/propositional-logic/syntax/tree-builder"
//       }
//     ]
//   }

//   return {
//     props: {
//       keyWords,
//       pageTitle,
//       pageDescription,
//       structuredData,
//       breadcrumbData,
//       canonicalUrl
//     }
//   }
// }

// export default function TreeBuilderPage({ 
//   keyWords, 
//   pageTitle, 
//   pageDescription, 
//   structuredData, 
//   breadcrumbData, 
//   canonicalUrl 
// }) {
//   return (
//     <>
//       <Head>
//         <title>{pageTitle}</title>
//         <meta name="description" content={pageDescription} />
//         <meta name="keywords" content={keyWords.join(', ')} />
//         <link rel="canonical" href={canonicalUrl} />
        
//         <meta property="og:type" content="website" />
//         <meta property="og:title" content={pageTitle} />
//         <meta property="og:description" content={pageDescription} />
//         <meta property="og:url" content={canonicalUrl} />
//         <meta property="og:site_name" content="Learn Math Class" />
        
//         <meta name="robots" content="index, follow" />
        
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
//         />

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
//         />
//       </Head>
// {/* 
//       <GenericNavbar/> */}
//       <br/>
//       <br/>
//       <br/>
//       <br/>
//       <OperaSidebar
//         side='right'
//         topOffset='55px'
//         sidebarWidth='45px'
//         panelWidth='200px'
//         iconColor='white'
//         panelBackgroundColor='#f2f2f2'
//       />
//       <Breadcrumb/>
//       <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
//         Proposition Analyzer & Tree Builder
//       </h1>
      
//       <PropositionTreeBuilder/>
      
//       <br/>
//       <br/>
//       <br/>
//       {/* <ScrollUpButton/> */}
//     </>
//   )
// }

import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar'
import React from 'react'
import Head from 'next/head'
import '../../../../pages.css'
import PropositionTreeBuilder from '@/app/components/logic-calculator/proposition-tree/PropositionTreeBuilder'
import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import propositionTreeDiagrams from '@/app/components/logic-calculator/proposition-tree/propositionTreeDiagrams'
import { processContent } from '@/app/utils/contentProcessor'

export async function getStaticProps() {

  const keyWords = [
    'logic syntax tree builder',
    'syntax tree generator logic',
    'proposition analyzer',
    'syntax tree builder',
    'propositional logic tool',
    'truth table generator',
    'logical expression parser',
    'proposition tree diagram',
    'logic syntax tree',
    'propositional calculus calculator',
    'truth table calculator',
    'logical connectives tool',
    'tautology checker',
    'contradiction detector',
    'interactive logic analyzer',
    'proposition truth value',
    'logical operators calculator'
  ]

  const sectionsContent = {

    obj1: {
      title: `Getting Started with the Analyzer`,
      content: `The Proposition Analyzer loads with a default expression so you can see its output immediately. The input field at the top accepts any well-formed **propositional logic** formula built from variables A through Z and standard logical connectives.

Type directly into the input field or use the on-screen keyboard to construct your expression. The analyzer processes input in real time, generating both a syntax tree and a truth table as you type. If your expression contains a syntax error, a descriptive message appears below the input field explaining what went wrong.

Try modifying the default expression or click the clear button to start from scratch. Begin with simple formulas like a single implication before building more complex nested expressions with multiple operators and parentheses.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Using the On-Screen Keyboard`,
      content: `The keyboard is divided into two rows. The top row contains propositional variables A through Z. Click any variable button to insert it at the current cursor position in the input field, not just at the end.

The bottom row holds six logical operator buttons plus parentheses. Hover over any operator to see a tooltip with its full name and a brief description of its behavior:

$\\wedge$ (AND) requires both operands to be true. $\\vee$ (OR) requires at least one. $\\neg$ (NOT) reverses the truth value of a single operand. $\\to$ (IMPLIES) models the if-then relationship. $\\leftrightarrow$ (EQUIVALENT) checks whether both sides share the same truth value. $\\oplus$ (XOR) is true when exactly one operand is true.

Parentheses control grouping and override the default operator precedence. Wrapping a sub-expression in parentheses forces the analyzer to evaluate it first, regardless of the connectives involved.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `Understanding the Syntax Tree Display`,
      content: `The syntax tree section renders a hierarchical diagram of your parsed expression. The root node at the top represents the main connective, which is the last operator evaluated when computing the overall truth value.

Each internal node displays the sub-expression it governs along with its operator. Branches descend from each operator to its operands. Leaf nodes at the bottom are individual propositional variables.

@academic[pitfall,aside:true,width:35%:Putting the negation at the root
Reading $\\neg P \\wedge Q$ as $\\neg (P \\wedge Q)$ puts $\\neg$ at the root, but the analyzer's root is $\\wedge$, with $\\neg$ above $P$ alone. At $P = T$, $Q = F$ the misread formula is T, while $\\neg P \\wedge Q$ is F.
[Read more](!#9)]@

Reading the tree from top to bottom reveals evaluation order: the deepest nodes are evaluated first, and results propagate upward until the root produces the final truth value. This structure mirrors the recursive definition of well-formed formulas in **propositional logic** and makes operator precedence visually explicit.

For a negation node, only one branch descends because negation is a unary operator. All other connectives are binary operators and produce two branches, one for the left operand and one for the right.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Reading the Truth Table`,
      content: `The truth table lists every possible combination of truth values for the variables in your expression. Each row assigns true (T) or false (F) to every variable, and the final column shows the result of evaluating the entire proposition under that assignment.

Columns are arranged with individual variables on the left and the complete expression on the right. True cells and false cells are color-coded so you can scan results at a glance.

Above the table, a badge automatically classifies the proposition. **Tautology** means the result is true in every row. **Contradiction** means the result is false in every row. **Contingent** means the result depends on the variable assignment. This classification is one of the most useful outputs for checking logical equivalences and verifying arguments.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Tautologies, Contradictions, and Contingencies`,
      content: `A **tautology** is a formula that is true under every possible truth assignment. Classic examples include the law of excluded middle, $P \\vee \\neg P$, and the expression $(P \\to Q) \\leftrightarrow (\\neg P \\vee Q)$. Enter either of these into the analyzer to see the tautology badge appear.

A **contradiction** is the opposite: a formula that is false under every assignment. The simplest contradiction is $P \\wedge \\neg P$. Contradictions are important because any argument whose premises lead to a contradiction contains an inconsistency.

@academic[pitfall,aside:true,width:35%:Reading not a tautology as a contradiction
Calling $P \\to Q$ a contradiction because it is not a tautology overlooks the row $P = F$, $Q = F$, where it is T. It is F only at $P = T$, $Q = F$, so $P \\to Q$ is contingent.
[Read more](!#9)]@

A **contingent** proposition is neither a tautology nor a contradiction. Its truth value changes depending on the assignment. Most everyday logical statements are contingent. Recognizing which category a formula falls into is a fundamental task in **propositional calculus** and is used extensively in proof techniques, circuit design, and automated reasoning.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Input Controls and History`,
      content: `Four control buttons sit alongside the input field. The copy button places the current expression on your clipboard so you can paste it into notes or another tool. A brief checkmark confirms successful copying.

The undo button steps back through your editing history one change at a time. Every keystroke and keyboard-button insertion is recorded, so you can retrace your steps if an edit introduces an error.

The clear button resets the input field to an empty string, giving you a blank slate. This also adds an entry to the history, so you can undo a clear if you change your mind.

The analyze button forces a fresh parse and rebuild of the syntax tree and truth table. Although the analyzer already updates in real time as you type, clicking analyze can be useful after pasting an expression from an external source.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `What Is a Syntax Tree in Logic?`,
      content: `

A syntax tree, also called a parse tree or formation tree, is a data structure that represents the grammatical structure of a well-formed formula. In **propositional logic**, every compound proposition can be decomposed into a tree whose internal nodes are logical connectives and whose leaves are atomic propositions.

The tree captures exactly how sub-expressions nest inside one another. Two formulas that look similar as strings, such as $P \\wedge Q \\vee R$ versus $P \\wedge (Q \\vee R)$, produce different trees because their main connectives differ. The tree therefore disambiguates expressions that would otherwise be ambiguous without explicit parentheses.

Syntax trees are foundational in computer science as well. Compilers and interpreters build analogous structures, called abstract syntax trees, when parsing programming languages. Understanding parse trees in logic provides a direct bridge to these computational applications.

@academic[punchline:What a formula says is fixed by its tree, not by how its symbols happen to line up.]@`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `Logical Connectives and Operator Precedence`,
      content: `The analyzer follows a standard precedence hierarchy when parentheses are absent. Negation ($\\neg$) binds most tightly with the highest precedence. The binary connectives AND ($\\wedge$), OR ($\\vee$), and XOR ($\\oplus$) share the next level. Implication ($\\to$) and biconditional ($\\leftrightarrow$) have the lowest precedence and are evaluated last.

When two operators share the same precedence level, the analyzer resolves them left to right. For instance, $P \\wedge Q \\wedge R$ is parsed as $(P \\wedge Q) \\wedge R$.

@academic[pitfall,aside:true,width:35%:Dropping the parentheses in a chain of implications
Typing $P \\to Q \\to R$ for $P \\to (Q \\to R)$, as if grouping never mattered, gives the analyzer's $(P \\to Q) \\to R$. At $P = F$, $Q = T$, $R = F$ the intended formula is T and the parsed one is F.
[Read more](!#9)]@

Explicit parentheses always override these defaults. If you are unsure how your expression will be parsed, add parentheses around the sub-expression you want evaluated first. The resulting syntax tree will confirm whether the grouping matches your intention.

Understanding precedence is essential for writing unambiguous logical formulas, especially in formal proofs and digital circuit specifications where incorrect grouping leads to entirely different truth conditions.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Common Errors and Troubleshooting`,
      content: `The most frequent error is mismatched parentheses. Every opening parenthesis must have a corresponding closing parenthesis. The analyzer reports this with a clear error message so you can locate the mismatch.

Placing a negation symbol after a variable instead of before it, such as typing $P\\neg$ rather than $\\neg P$, also triggers an error. Negation is a prefix operator and must always precede its operand.

Unknown characters produce an error identifying the offending token and its position. Only uppercase letters A through Z, the six operator symbols, parentheses, and spaces are accepted.

If two binary operators appear next to each other without an operand between them, the parser cannot build a valid tree and will report an invalid expression. Make sure every binary connective has exactly one operand on each side.

When an error appears, read the message carefully. It usually points to the exact position in the input where parsing failed, making it straightforward to correct the issue.

Three further slips produce no error message at all: the analyzer accepts the formula and the mistake lies in how it is read or typed. Each is marked where it happens in the sections above.

**Putting the negation at the root**

A formula such as $\\neg P \\wedge Q$ is read as the negation of the whole conjunction. The $\\neg$ is taken to govern everything after it, so the main connective is misidentified and the truth values come out wrong.

Wrong working: read $\\neg P \\wedge Q$ as $\\neg (P \\wedge Q)$. At $P = T$, $Q = F$, $P \\wedge Q$ is F, so $\\neg (P \\wedge Q)$ is T, and the formula is called true in this row.

Right working: negation binds most tightly, so $\\neg$ applies to $P$ alone and the main connective is $\\wedge$. At $P = T$, $Q = F$, $\\neg P$ is F and $Q$ is F, so $\\neg P \\wedge Q$ is F.

Why it happens: in everyday speech "not" often covers a whole phrase, and the formula is read like a sentence instead of by the precedence rules.

How to check: look at the root of the syntax tree. If the root is $\\wedge$ and the negation node sits above a single leaf, the $\\neg$ covers only that variable. To negate the conjunction, type $\\neg (P \\wedge Q)$.

**Reading not a tautology as a contradiction**

When the badge does not say Tautology, the formula is taken to be always false. A formula that fails in one row can still be true in the others.

Wrong working: $P \\to Q$ is F at $P = T$, $Q = F$, so it is not a tautology, and it is then called a contradiction.

Right working: list all four rows. $P \\to Q$ is T at $P = T$, $Q = T$, at $P = F$, $Q = T$ and at $P = F$, $Q = F$, and F only at $P = T$, $Q = F$. It is true in some rows and false in one, so it is contingent.

Why it happens: tautology and contradiction are learned as a pair of opposites, and the third case, a contingent formula, is forgotten.

How to check: look for one row where the result is T and one where it is F. If both exist, the formula is contingent; it is a contradiction only when every row is F.

**Dropping the parentheses in a chain of implications**

Because $P \\wedge Q \\wedge R$ means the same with either grouping, the parentheses in $P \\to (Q \\to R)$ are left out. Implication does not regroup freely, and the analyzer groups a chain from the left.

Wrong working: type $P \\to Q \\to R$ meaning $P \\to (Q \\to R)$. The analyzer builds $(P \\to Q) \\to R$. At $P = F$, $Q = T$, $R = F$, $P \\to Q$ is T and $R$ is F, so $(P \\to Q) \\to R$ is F.

Right working: type $P \\to (Q \\to R)$. In the same row $Q \\to R$ is F and $P$ is F, so $P \\to (Q \\to R)$ is T. The two groupings give different results.

Why it happens: grouping does not matter for $\\wedge$, $\\vee$ and $\\oplus$, so it is assumed not to matter for $\\to$ either. Many textbooks also group a chain of implications from the right, the opposite of the analyzer's left-to-right rule.

How to check: look at the root of the syntax tree. For $P \\to (Q \\to R)$ the root's left branch must be the single leaf $P$; if the left branch is $P \\to Q$, the grouping is the other one.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts and Tools`,
      content: `**[Propositional logic syntax](!/logic/propositional-logic/syntax)** is the formal grammar that defines which strings count as well-formed formulas. This analyzer applies those rules automatically during parsing.

**[Truth tables](!/logic/truth-tables)** are the standard method for determining the truth value of compound propositions. The table generated here covers all $2^n$ rows for $n$ distinct variables.

**[Tautologies and contradictions](!/logic/propositional-logic/semantics)** play central roles in formal proof systems, where identifying logically valid formulas is a prerequisite for constructing sound arguments.

**[Logical equivalence](!/logic/propositional-logic/semantics/equivalences)** can be tested by entering two expressions connected with the biconditional operator and checking whether the result is a tautology.

**[Laws of propositional logic](!/logic/propositional-logic/laws)** such as De Morgan's laws and distribution rewrite a formula without changing its truth table. Enter both sides of a law here to see two different trees with the same last column.

**[Normal forms](!/logic/propositional-logic/syntax/normal-forms)** are the two standard shapes, conjunctive and disjunctive, that every formula can be rewritten into. Their trees are flat: one connective on top, the other below it.

**[Logic definitions](!/logic/definitions)** lists the terms used on this page, from well-formed formula to main connective.

**Digital logic design** uses the same connectives to model logic gates. AND, OR, NOT, and XOR gates correspond directly to the operators available in this tool, making it useful for verifying simple circuit behavior.`,
      before: ``,
      after: ``,
      link: '',
    },

  }

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Logic Syntax Tree Builder & Truth Table Generator",
      "description": "Type a propositional logic formula and get its syntax tree and full truth table at once. Shows if it is a tautology, a contradiction or contingent. Free.",
      "url": "https://www.learnmathclass.com/logic/propositional-logic/syntax/tree-builder",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Real-time propositional logic parsing with error detection",
        "Interactive syntax tree visualization with hierarchical node display",
        "Automatic truth table generation for all variable combinations",
        "Tautology, contradiction, and contingency classification",
        "On-screen keyboard with 26 variables and 6 logical operators",
        "Expression history with undo and clipboard copy support"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": keyWords.join(", ")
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
          "name": "Logic",
          "item": "https://www.learnmathclass.com/logic"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Propositional Logic",
          "item": "https://www.learnmathclass.com/logic/propositional-logic"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Logic Syntax Tree Builder",
          "item": "https://www.learnmathclass.com/logic/propositional-logic/syntax/tree-builder"
        }
      ]
    },
  }

  // ── How-to block: one instruction per control, in screen order. Each ends
  //    with an anchor link to its usage section (how-to mesh).
  const instructions = [
    'Type a formula in the box, with capital letters for the variables. The tree and the table are rebuilt on every keystroke. [Learn more about getting started](!#1)',
    'Use the three small buttons beside the box to copy the formula, undo the last change or clear the box. **Analyze** rebuilds the result. [Learn more about the input controls](!#6)',
    'Click the keys on the right to insert a letter or a connective at the cursor: and, or, implies, if and only if, exclusive or, not, and the two parentheses. [Learn more about the on-screen keyboard](!#2)',
    'Read the blue note under the box. It names the kind of formula you entered. [Learn more about the note](!#the-note-under-the-formula)',
    'Read the syntax tree from the top down. The top box is the whole formula, and each box splits into the parts its main connective joins. [Learn more about the syntax tree](!#3)',
    'Read the truth table on the right: one row for each assignment of true and false to the variables, with the value of the formula in the last column. [Learn more about the truth table](!#4)',
    'Check the badge beside the words Truth Table: Tautology, Contradiction or Contingent. [Learn more about the three classes](!#5)',
    'If a red message appears under the box, the formula is not well formed and no tree is drawn. [Learn more about errors](!#9)',
  ];

  // ── Per-result notes shown in the tool, under the formula box (prop `notes`).
  const notes = {
    empty: 'The box is empty. Type a formula such as P → Q, or click the keys on the right. [Learn more about getting started](!#1) · [The on-screen keyboard](!#2)',
    error: 'This is not a well-formed formula yet, so there is no tree and no table. [Learn more about errors](!#9) · [Connectives and precedence](!#8)',
    tautology: 'A tautology: the last column of the table is true in every row. [Learn more about a tautology](!#a-tautology) · [The three classes](!#5)',
    contradiction: 'A contradiction: the last column of the table is false in every row. [Learn more about a contradiction](!#a-contradiction) · [The three classes](!#5)',
    contingent: 'A contingent formula: true in some rows of the table and false in others. [Learn more about a contingent formula](!#a-contingent-formula) · [The three classes](!#5)',
  };

  // ── Frozen states of the tool, framed (Line 1). No link: this is the tool's own page.
  const stateUnits = {
    contingent: demoUnitFrame({ svg: propositionTreeDiagrams.contingent, caption: '(P → Q) ∧ (¬P ∨ Q), frozen',
      text: 'The top box splits at the ∧ into two halves, and each half splits again. ¬P gets a box of its own above P. The table has one F, in the row where P is true and Q is false, so the badge reads Contingent.' }),
    tautology: demoUnitFrame({ svg: propositionTreeDiagrams.tautology, caption: 'P ∨ ¬P, frozen',
      text: 'One variable, so the table has two rows. In each row one side of the ∨ is true: P itself, or ¬P. The last column is T both times and the badge reads Tautology.' }),
    contradiction: demoUnitFrame({ svg: propositionTreeDiagrams.contradiction, caption: 'P ∧ ¬P, frozen',
      text: 'The same tree shape as P ∨ ¬P, with ∧ in the top box. The two sides can never be true together, so the last column is F both times and the badge reads Contradiction.' }),
  };

  /* Animated demos (ToolDemoPlayer v3) against the real PropositionTreeBuilder,
     which opens on (P → Q) ∧ (¬P ∨ Q). Targets: '#propositionInput' = the formula
     box, keyboard keys and the ✕ / ↩ buttons by their text. */
  const demos = {
    '1': {
      title: 'Typing a formula',
      script: [
        { say: `TYPE P → Q
Tree: one blue box, two green leaves.
Table: 4 rows. Badge: Contingent.`, at: 'br' },
        { set: '#propositionInput', value: 'P → Q' },
        { wait: 2600 },
        { say: `TYPE P ∨ ¬P
¬P gets its own box.
Last column all T. Badge: Tautology.`, at: 'br' },
        { set: '#propositionInput', value: 'P ∨ ¬P' },
        { wait: 2600 },
        { say: `TYPE P ∧ ¬P
Same tree shape, ∧ on top.
Last column all F. Badge: Contradiction.`, at: 'br' },
        { set: '#propositionInput', value: 'P ∧ ¬P' },
        { wait: 2600 },
        { say: `TYPE (P → Q) ∧ (Q → R)
Three variables.
Table grows to 8 rows.`, at: 'bl' },
        { set: '#propositionInput', value: '(P → Q) ∧ (Q → R)' },
        { wait: 2800 },
        { say: `TYPE (P ∧ Q
Red message: mismatched parentheses.
No tree. No table.`, at: 'br' },
        { set: '#propositionInput', value: '(P ∧ Q' },
        { wait: 2600 },
      ],
    },
    '2': {
      title: 'Building a formula with the keys',
      script: [
        { say: `TAP ✕
Box cleared. Red message.
No tree, no table.`, at: 'bl' },
        { click: { button: '✕', exact: true } },
        { wait: 2000 },
        { say: `TAP P
One green box.
Table: 2 rows.`, at: 'bl' },
        { click: { button: 'P', exact: true } },
        { wait: 2200 },
        { say: `TAP →
Formula incomplete.
Red message. Tree gone.`, at: 'bl' },
        { click: { button: '→', exact: true } },
        { wait: 2400 },
        { say: `TAP Q
P → Q is complete.
Tree and 4-row table are back.`, at: 'bl' },
        { click: { button: 'Q', exact: true } },
        { wait: 2400 },
        { say: `TAP ↩
Undo: back to P →.
Red message returns.`, at: 'bl' },
        { click: { button: '↩', exact: true } },
        { wait: 2400 },
      ],
    },
  };

  // Sections added on 2026-12-30. They carry their own ids; the ten numbered
  // sections above keep the ids 1 to 10.
  const extraSections = {
    note: {
      title: `The Note Under the Formula`,
      content: `A blue note under the formula box sums up the result in one sentence. It has five versions.

- **Empty box.** Nothing to analyze yet.
- **Not well formed.** The formula has an error, so there is no tree and no table.
- **Tautology.** True in every row.
- **Contradiction.** False in every row.
- **Contingent.** True in some rows, false in others.

The last three repeat the badge beside the truth table and link to a frozen example of each: [a tautology](!#a-tautology), [a contradiction](!#a-contradiction) and [a contingent formula](!#a-contingent-formula). The error note links to [common errors](!#9).`,
    },
    contingent: {
      title: `A Contingent Formula`,
      content: `The tool opens on $(P \\to Q) \\land (\\neg P \\lor Q)$. Its table mixes T and F, so it is contingent.`,
      after: `Read the tree first. The main connective is the $\\land$ in the middle, so the top box splits into $(P \\to Q)$ and $(\\neg P \\lor Q)$. Each of those splits once more. The negation $\\neg P$ is a box with a single child.

Now the table. The formula is false in exactly one row: $P$ true and $Q$ false. That is the one row where $P \\to Q$ fails. In fact both halves say the same thing, because $P \\to Q$ and $\\neg P \\lor Q$ are [logically equivalent](!/logic/propositional-logic/semantics/equivalences).

The row where an implication fails is treated in [truth tables of implications](!/logic/truth-tables/implications). To draw a tree like this one on paper, follow [how to draw a parse tree](!/logic/methods/parse-tree).

Most formulas you type will be contingent. See [the three classes](!#5).`,
    },
    tautology: {
      title: `A Tautology`,
      content: `Type $P \\lor \\neg P$. The badge turns green and reads Tautology.`,
      after: `The table has two rows, one for each value of $P$. When $P$ is true the left side of the $\\lor$ is true. When $P$ is false the right side is. Either way the whole formula is true.

A tautology is true because of its form, not because of what $P$ says. This one is the law of excluded middle. Another to try is $(P \\land Q) \\to P$, with four rows that are all T.

To test whether two formulas are equivalent, join them with $\\leftrightarrow$ and look for this badge. The steps by hand are in [how to check whether a formula is a tautology](!/logic/methods/tautology-check), and the standard examples are collected under [tautologies](!/logic/truth-tables/tautologies).`,
    },
    contradiction: {
      title: `A Contradiction`,
      content: `Type $P \\land \\neg P$. The badge turns red and reads Contradiction.`,
      after: `The tree has the same shape as the tree of $P \\lor \\neg P$. Only the connective in the top box differs, and that is enough to flip every row of the table from T to F.

A conjunction needs both sides true. $P$ and $\\neg P$ never are, so the formula is false in both rows.

A contradiction is the negation of a tautology. Put $\\neg$ and a pair of parentheses around this formula, $\\neg(P \\land \\neg P)$, and the badge turns back to Tautology. The meaning of each class is in [semantics](!/logic/propositional-logic/semantics). More examples are under [contradictions](!/logic/truth-tables/contradictions), and the method by hand is [how to check whether a formula is a contradiction](!/logic/methods/contradiction-check).`,
    },
  };

  return {
    props: {
      sectionsContent,
      extraSections,
      instructions,
      notes,
      stateUnits,
      demos,
      schemas,
      seoData: {
        title: "Logic Syntax Tree Builder & Truth Table Generator | Learn Math Class",
        description: "Type a propositional logic formula and get its syntax tree and full truth table at once. Shows if it is a tautology, a contradiction or contingent. Free.",
        keywords: keyWords.join(", "),
        url: "/logic/propositional-logic/syntax/tree-builder",
        name: "Logic Syntax Tree Builder & Truth Table Generator"
      },
    }
  }
}

export default function PropositionTreeBuilderPage({
  seoData,
  sectionsContent,
  extraSections,
  instructions,
  notes,
  stateUnits,
  demos,
  schemas
}) {

  // Animated demo of the real tool, placed at the top of a usage section.
  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      minHeight={498}
      renderText={processContent}
    >
      {/* Fixed minimum height: the tool is 689 to 810 px tall depending on the
          formula, and the demo frame followed it and jumped between steps. */}
      <div style={{ minHeight: '830px' }}>
        <PropositionTreeBuilder notes={notes}/>
      </div>
    </ToolDemoPlayer>
  )

  // The ten original sections keep their numbered ids (other pages link to them).
  const numbered = Object.keys(sectionsContent).map((key, index) => {
    const id = `${index + 1}`
    return {
      id,
      title: sectionsContent[key].title,
      link: sectionsContent[key].link,
      content: demos[id] ? [demo(id), sectionsContent[key].content] : [sectionsContent[key].content]
    }
  })
  // state section: prose, frozen picture, closing prose (a picture never closes a section)
  const stateRow = (key, id) => ({
    id,
    title: extraSections[key].title,
    link: '',
    content: [
      extraSections[key].content,
      <div key={`u-${key}`} dangerouslySetInnerHTML={{ __html: stateUnits[key] }} />,
      extraSections[key].after,
    ],
  })
  const genericSections = [
    ...numbered.slice(0, 6),
    { id: 'the-note-under-the-formula', title: extraSections.note.title, link: '', content: [extraSections.note.content] },
    stateRow('contingent', 'a-contingent-formula'),
    stateRow('tautology', 'a-tautology'),
    stateRow('contradiction', 'a-contradiction'),
    ...numbered.slice(6),
  ]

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
        Logic Syntax Tree Builder and Truth Table Generator
      </h1>
      <div style={{width:'80%', margin:'16px auto 20px'}}>
        <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
      </div>

      <MobileFit>
      <PropositionTreeBuilder notes={notes}/>
      </MobileFit>

      <br/>
      <SectionTableOfContents sections={genericSections}/>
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