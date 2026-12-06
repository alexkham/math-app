import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar' 
import '../../../pages.css'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Sections from '@/app/components/page-components/section/Sections'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Head from 'next/head'
import { createContentHtml } from '@/app/utils/utils-functions'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How truth values give meaning to formulas. The page covers truth assignments and how a formula is evaluated, contingencies, tautologies and contradictions, logical equivalence and logical implication, with interactive tools for checking them and the common pitfalls.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="28" height="26" rx="3" fill="#E6F1FB" stroke="#B5D4F4" stroke-width="0.9"/><text x="22" y="21" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">p = T</text><text x="22" y="31" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle" font-style="italic">q = F</text><line x1="38" y1="23" x2="48" y2="23" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round"/><polygon points="48,20 48,26 52,23" fill="#185FA5"/><rect x="54" y="12" width="20" height="22" rx="3" fill="#E9F3DD" stroke="#97C459" stroke-width="0.9"/><text x="64" y="27" font-family="Georgia,serif" font-size="11" fill="#27500A" text-anchor="middle" font-weight="700">T</text><text x="40" y="52" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">p &#8744; q</text><text x="40" y="66" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">truth values give meaning</text></svg>`,
}

// MistakeFix batch 11, 2026-11-03: the "Common Pitfalls" entries, moved word for word into the MistakeFix data (trace layout).
const pitfallData = {
  mistakes: [
    { id: 'checking-only-some-rows', name: `Checking only some rows`, errorAt: 1,
      what: `Two formulas are tested for equivalence on a few rows only, and because they agree there, they are called equivalent. Equivalence asks for the same truth value in every row of the truth table, so a single row where they differ settles the question.`,
      wrong: [`For $p \\to q$ and $q \\to p$, the row $p = T$, $q = T$ gives T and T, and the row $p = F$, $q = F$ gives T and T.`, `The formulas agree in both rows, so they are called equivalent.`],
      right: [`For $p \\to q$ and $q \\to p$, the row $p = T$, $q = T$ gives T and T, and the row $p = F$, $q = F$ gives T and T.`, `List all four rows for $(p, q)$, namely $(T, T)$, $(T, F)$, $(F, T)$, $(F, F)$. The column of $p \\to q$ is T, F, T, T and the column of $q \\to p$ is T, T, F, T. The columns differ in the rows $(T, F)$ and $(F, T)$, so $p \\to q \\not\\equiv q \\to p$.`],
      why: `The rows where both variables have the same value are the first ones that come to mind, and there the two formulas look alike. The rows with mixed values are exactly the ones that tell them apart.`,
      check: `Count the rows before comparing: $2^n$ rows for $n$ variables. Equivalence holds only if the two columns match in all of them, which is the same as the biconditional of the two formulas being a tautology.` },
    { id: 'treating-not-always-true-as-always-false', name: `Treating not always true as always false`, errorAt: 1,
      what: `A formula that is not a tautology is put straight into the contradiction category. Not being always true only means being false in at least one row; the formula may still be true in other rows, and then it is a contingency.`,
      wrong: [`$p \\land q$ is F at $p = T$, $q = F$, at $p = F$, $q = T$ and at $p = F$, $q = F$.`, `It is not a tautology, so it is called a contradiction and unsatisfiable.`],
      right: [`$p \\land q$ is F at $p = T$, $q = F$, at $p = F$, $q = T$ and at $p = F$, $q = F$.`, `The column of $p \\land q$ for $(T, T)$, $(T, F)$, $(F, T)$, $(F, F)$ is T, F, F, F. The single T in the row $p = T$, $q = T$ makes it satisfiable, and the three F values make it not a tautology. It is a contingency.`],
      why: `Tautology and contradiction are presented as a pair of opposites, so the middle category is easy to forget. A column that is mostly F also looks like a column that is all F.`,
      check: `Look for one row with T and one row with F. If both exist, the formula is a contingency; only a column with no T at all marks a contradiction.` },
  ],
};
const pitfallClosing = `Both slips stop the truth table early. An equivalence must hold in all $2^n$ rows, and a formula that is not a tautology is a contradiction only if no row at all makes it true. Counting the rows first, then looking for one T and one F, catches both.`;


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Logic methods", items: [
      { skill: "Build a truth table", href: "/logic/methods/truth-table", desc: "List all $2^n$ rows, add one column per subformula from the inside out, and fill each column with the rule of its connective.", level: "composite" },
      { skill: "Check whether a formula is a tautology", href: "/logic/methods/tautology-check", desc: "Show a formula is true in every row: build its truth table, or assume one row makes it false and reach a clash.", level: "composite" },
      { skill: "Check whether a formula is a contradiction", href: "/logic/methods/contradiction-check", desc: "Show a formula is false in every row with a truth table, or reduce it with the laws to a clash of the form $A \\land \\neg A$.", level: "composite" },
      { skill: "Rewrite an implication without the arrow", href: "/logic/methods#implication-equivalence", desc: "An arrow has to go before you can use De Morgan, distribute, or reach a normal form: $P \\to Q$, $(P \\land Q) \\to R$, $\\neg P \\to Q$.", level: "atomic" },
    ] },
  ],
  hub: { href: "/logic/methods", label: "All logic methods" },
};

export async function getStaticProps() {
 const { default: logicFormulasList } = await import('@/app/api/db/formulas/logic/logicFormulasList')
 const { default: logicTermsList } = await import('@/app/api/db/definitions/logic/logicDefinitions')

 const sectionContent = {
   formulas: {
     title: '{{FORMULAS_SECTION_TITLE}}',
     description: '{{FORMULAS_SECTION_DESCRIPTION}}',
     leftContentHtml: createContentHtml({
       description: '{{FORMULAS_CONTENT_DESCRIPTION}}',
       linkText: '{{VIEW_ALL_FORMULAS_TEXT}}',
       height: '350px',
       backgroundColor: 'none',
     }),
     layout: 'horizontal',
   },
   definitions: {
     title: '{{DEFINITIONS_SECTION_TITLE}}', 
     description: '{{DEFINITIONS_SECTION_DESCRIPTION}}',
     rightContentHtml: createContentHtml({
       description: '{{DEFINITIONS_CONTENT_DESCRIPTION}}',
       linkText: '{{VIEW_ALL_DEFINITIONS_TEXT}}',
       height: '350px',
       backgroundColor: 'none',
     }),
     layout: 'horizontal'
   },
   propositional_logic:{
    title:'{{PROPOSITIONAL_LOGIC_TITLE}}',
    intro: '{{PROPOSITIONAL_LOGIC_INTRO}}',
    list:[
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_1}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_2}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_3}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_4}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_5}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_6}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_7}}',
     '{{PROPOSITIONAL_LOGIC_LIST_ITEM_8}}',
    ],
    conclusion:'{{PROPOSITIONAL_LOGIC_CONCLUSION}}'
   },
   symbols:{
    title:'{{SYMBOLS_SECTION_TITLE}}',
    link:'{{SYMBOLS_SECTION_LINK}}',
    description:'{{SYMBOLS_SECTION_DESCRIPTION}}'
   }
 }

 const introContent = {
   id: "intro",
   title: "Introduction to Semantics in Propositional Logic",
   content: `The semantics of propositional logic concerns the meaning of logical expressions—specifically, how their truth values are determined under different interpretations. This page introduces the foundational semantic concepts necessary to evaluate, categorize, and reason about logical formulas.

You will begin by exploring the truth-functional nature of propositional logic: how the truth value of a compound proposition is derived from its components. From there, the page discusses how propositions can be classified as tautologies (always true), contradictions (always false), or contingent (true in some cases, false in others).

You will also examine logical equivalences, which identify when two expressions always yield the same truth value, and are fundamental to simplifying and transforming logical formulas.

A dedicated section on logical implication explains conditional statements like "$p \\rightarrow q$" in both syntactic and semantic terms. Common misconceptions, properties of implication, and its use in proofs are addressed clearly.

Each section is supported by examples, truth tables, and conceptual explanations designed to connect formal definitions to intuitive reasoning. Together, these topics form a complete picture of how meaning is assigned to logical statements in propositional systems.

`
 }

 const keyWords = [
   'propositional logic semantics',
   'truth values',
   'truth assignment',
   'tautology',
   'contradiction',
   'contingency',
   'logical equivalence',
   'logical implication',
   'truth tables'
 ]

 const canonicalUrl = 'https://www.learnmathclass.com/logic/propositional-logic/semantics'
 const lastModified = new Date().toISOString()

 const pageTitle = "Propositional Logic Semantics: Truth Values, Tautologies, Equivalence | Learn Math Class"
 const pageDescription = "Semantics of propositional logic: how truth values are assigned, tautologies, contradictions and contingencies, logical equivalence and logical implication."

 const structuredData = {
   "@context": "https://schema.org",
   "@type": "WebPage",
   "name": "Propositional Logic Semantics",
   "description": pageDescription,
   "keywords": keyWords.join(", "),
   "url": canonicalUrl,
   "dateModified": lastModified,
   "inLanguage": "en-US",
   "mainEntity": {
     "@type": "Article",
     "name": "Propositional Logic Semantics",
     "dateModified": lastModified,
     "author": {
       "@type": "Organization",
       "name": "www.learnmathclass.com"
     }
   }
 }

 // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
 // so only what this page holds and no child page asks: the row count and the
 // sixty-letters fact box and the checking-only-some-rows pitfall under Logical
 // Equivalences, and the search paragraph and the NP-complete fact box under
 // Contingency, Tautology or Contradiction.
 const faqQuestions = {
   obj1: {
     question: "How many rows does a truth table have?",
     answer: "$2^n$ for a formula with $n$ letters, since each letter can be T or F independently of the others: two letters give $4$ rows and three give $8$. Every new letter doubles the count, so $30$ letters already give $2^{30} = 1{,}073{,}741{,}824$ rows, and $60$ letters give more than $10^{18}$. Checked at a million rows a second, that table would take about $36{,}500$ years.",
     sectionId: "equivalences"
   },
   obj2: {
     question: "Are two formulas equivalent if they agree on a few rows?",
     answer: "No. Equivalence needs the same truth value in every one of the $2^n$ rows, and one row where they differ settles it. $p \\to q$ and $q \\to p$ agree at $p = q = T$ and at $p = q = F$, but at $p = T$, $q = F$ the first is F and the second is T. Their full columns, T, F, T, T against T, T, F, T, differ in two rows. Two formulas are equivalent exactly when their biconditional is a tautology.",
     sectionId: "equivalences"
   },
   obj3: {
     question: "Why is it easier to show a formula is satisfiable than unsatisfiable?",
     answer: "Because the first needs one row and the second needs every row. A single assignment that makes the formula T proves it satisfiable, and once found, that row is checked in moments: for $p \\land q$, the row $p = T$, $q = T$ is enough. Proving a formula unsatisfiable means showing that all $2^n$ rows come out F, and the number of rows doubles with each new letter.",
     sectionId: "contigency"
   },
   obj4: {
     question: "What was the first NP-complete problem?",
     answer: "Satisfiability: deciding whether a propositional formula is true in at least one row of its truth table. Stephen Cook proved it NP-complete in 1971. A fast method for it would give a fast method for every problem whose answers can be checked quickly, and none is known. Trying every row is not fast: a formula with $n$ letters has $2^n$ rows.",
     sectionId: "contigency"
   }
 }

 return {
   props: {
     faqQuestions,
     sectionContent,
     logicFormulasList,
     logicTermsList,
     pageTitle,
     pageDescription,
     introContent,
     structuredData,
     keyWords,
     canonicalUrl,
     lastModified
   }
 }
}

export default function LogicPage({
 faqQuestions,
 sectionContent,
 logicFormulasList,
 logicTermsList,
 pageTitle,
 pageDescription,
 introContent,
 structuredData,
 keyWords,
 canonicalUrl,
 lastModified
}) {

  const tools = [
    {
      title: "{{TOOL_1_TITLE}}",
      description: "{{TOOL_1_DESCRIPTION}}",
      // image: "{{TOOL_1_IMAGE_PATH}}",
      link: "{{TOOL_1_LINK}}"
    },
    {
      title: "{{TOOL_2_TITLE}}",
      description: "{{TOOL_2_DESCRIPTION}}",
      // image: "{{TOOL_2_IMAGE_PATH}}",
      link: "{{TOOL_2_LINK}}"
    },
    // Additional tools can be added here
  ]

// Concept introduction (section "contigency", "Contingency, Tautology or
// Contradiction") — template A, definition last. Running instance: the
// truth-table columns of p ∨ ¬p, p ∧ ¬p, p ∨ q and p ∧ q. Every passage,
// both boxes and the category diagram of the old section are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciColumnTable = ciTableOpen(['formula', 'p = T, q = T', 'p = T, q = F', 'p = F, q = T', 'p = F, q = F', 'column']) +
  ciRow(['p ∨ ¬p', 'T', 'T', 'T', 'T', 'all T']) +
  ciRow(['p ∧ ¬p', 'F', 'F', 'F', 'F', 'all F'], { shade: true }) +
  ciRow(['p ∨ q', 'T', 'T', 'T', 'F', 'mixed']) +
  ciRow(['p ∧ q', 'T', 'F', 'F', 'F', 'mixed'], { shade: true, last: true, color: '#2563EB', cols: [5] }) +
  '</tbody></table>'

const conceptIntro = {
  beats: [
    {
      id: 'intuition',
      lead: `Some formulas are true whatever their letters stand for, some can never be true, and most depend on the facts.`,
      content: [
        `In classical **propositional logic**, every proposition falls into **one of three categories** based on its truth value across all possible interpretations:`,
      ],
    },
    {
      id: 'example',
      kind: 'instance',
      lead: `The truth-table column of a formula shows which of the three it is.`,
      content: [
        <div key={'ci-columnTable'} dangerouslySetInnerHTML={{ __html: ciColumnTable }} />,
        `Only the whole column decides. $p \\land q$ is F in three rows, but it is T in the first one, so it is not always false.`,
      ],
    },
    {
      id: 'pattern',
      lead: `All T, all F, or a mixture — there is no fourth possibility.`,
      content: [
        `**These three categories exhaust all possibilities** for a proposition in classical logic. Every proposition must be one of these.`,
      ],
    },
    {
      id: 'definition',
      kind: 'definition',
      statement: `A proposition is a [tautology](!/logic/definitions#tautology) when it is true in every row of its truth table, a [contradiction](!/logic/definitions#contradiction) when it is false in every row, and a [contingency](!/logic/definitions#contingency) when it is true in some rows and false in others.`,
      formula: [
        `To place a formula in one of the three categories, evaluate it in every row of its truth table and look at the whole column of results. A column with T in every row marks a tautology, and a column with F in every row marks a contradiction. Any mixture of T and F, however uneven, marks a contingency.`,
      ],
      footer: `So $p \\lor \\neg p$ is a tautology, $p \\land \\neg p$ is a contradiction, and $p \\lor q$ and $p \\land q$ are contingencies.`,
    },
    {
      id: 'kind',
      lead: `Each category matches a property: tautologies are valid, contradictions are unsatisfiable, contingencies are satisfiable.`,
      content: [
        `## 1. [Tautology](!/logic/propositional-logic/semantics/tautology) 
A proposition that is **always true**, no matter what.
@academic[example:Example
\t\t\t\t\t\t$p \\lor \\neg p$
("Either it will rain or it won’t"—this is always true.)]@
**Validity and Tautologies**
A proposition is valid if it is true in all possible interpretations—in other words, if it is a [tautology](!/logic/propositional-logic/semantics/tautology).
If a proposition is valid, it means there is no possible scenario where it is false.

\t\t\t\t\t\t$p∨¬p$
(Law of the Excluded Middle) is valid because it’s always true.`,
        `## 2. [Contradiction](!/logic/propositional-logic/semantics/contradiction) 
A proposition that is **always false**, no matter what. 
@academic[example:Example
\t\t\t\t\t\t$p \\land \\neg p$   
("It is raining and it is not raining"—this is never true.)]@
**Unsatisfiability and Contradictions**
A proposition is unsatisfiable if it is false in every possible interpretation—which means it is a contradiction.

$p∧¬p$ is unsatisfiable because there is no way to make it true.`,
        `## 3. **Contingency** 
A proposition that is **sometimes true and sometimes false**, depending on the values of its variables. Example:  

\t\t\t\t\t\t$p \\lor q$   
(If **p** is "It will rain" and **q** is "It will snow," this can be true or false depending on the weather.)
**Satisfiability and Contingencies**
A proposition is satisfiable if there is at least one interpretation where it is true. Otherwise it would be a [contradiction](!/logic/propositional-logic/semantics/contradiction).
A contingent proposition (one that is sometimes true and sometimes false) is always satisfiable because it has at least one true case.

$p∨q$ is satisfiable because it’s true in cases where either $p$ or $q$ is true.`,
        `<svg width="680" height="616" viewBox="0 0 880 716" style="fill:none;margin-left:200px; stroke:none;fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;
" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style class="text-font-style fontImports" data-font-family="Roboto">@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&amp;display=block');</style><g id="items" style="isolation: isolate"><g id="blend" style="mix-blend-mode: normal"><g id="g-root-cp_3_g-3_8x5a5q17m6kg1-fill" data-item-order="-367190" transform="translate(182, 87)"><g id="cp_3_g-3_8x5a5q17m6kg1-fill" stroke="none" fill="url(#gradient-ffed4b-499785973)"><g><path d="M 130 10C 157.015 10 181.944 18.9267 202 33.9912C 231.147 55.8842 250 90.7404 250 130C 250 134.944 249.701 139.818 249.12 144.605C 234.654 138.422 218.727 135 202 135C 185.273 135 169.346 138.422 154.88 144.605C 116.304 161.091 88.1202 197.206 82.8798 240.395C 40.0287 222.081 10 179.547 10 130C 10 63.7258 63.7258 10 130 10Z"></path></g></g></g><g id="g-root-cp_2_g-2_1lrsalq17m6jgr-fill" data-item-order="-367186" transform="translate(254, 221.60498046875)"><g id="cp_2_g-2_1lrsalq17m6jgr-fill" stroke="none" fill="url(#gradient-fe8884-413551779)"><g><path d="M 202 115.395C 218.727 115.395 234.654 111.973 249.12 105.7903C 249.701 110.577 250 115.451 250 120.395C 250 186.669 196.274 240.395 130 240.395C 63.7258 240.395 10 186.669 10 120.395C 10 115.451 10.299 110.577 10.8798 105.7903C 16.1202 62.6008 44.3044 26.4865 82.8798 10C 86.9114 43.2278 104.5236 72.2679 130 91.4039C 150.056 106.4685 174.985 115.395 202 115.395Z"></path></g></g></g><g id="g-root-cp_1_g-1_18gy9bi17m6hvx-fill" data-item-order="-367182" transform="translate(374, 87.00100708007812)"><defs><linearGradient id="gradient-ffed4b-499785973" x2="0" y2="1"><stop offset="0" stop-color="#fff282"></stop><stop offset="1" stop-color="#ffe714"></stop></linearGradient><linearGradient id="gradient-fe8884-413551779" x2="0" y2="1"><stop offset="0" stop-color="#ffa6a3"></stop><stop offset="1" stop-color="#fd6a65"></stop></linearGradient><linearGradient id="gradient-64edab-240055791" x2="0" y2="1"><stop offset="0" stop-color="#83fac1"></stop><stop offset="1" stop-color="#44e095"></stop></linearGradient></defs><g id="cp_1_g-1_18gy9bi17m6hvx-fill" stroke="none" fill="url(#gradient-64edab-240055791)"><g><path d="M 57.1202 144.605C 57.701 139.818 58 134.944 58 130C 58 90.7404 39.1467 55.8842 10 33.9912C 30.0559 18.9267 54.9855 10 82 10C 148.274 10 202 63.7258 202 130C 202 179.547 171.971 222.081 129.12 240.395C 114.654 246.578 98.7267 250 82 250C 54.9855 250 30.0559 241.073 10 226.009C 35.4764 206.873 53.0885 177.833 57.1202 144.605Z"></path></g></g></g><g id="g-root-tx_understa_v5hqy617m6jgv-fill" data-item-order="0" transform="translate(164, 38)"><g id="tx_understa_v5hqy617m6jgv-fill" stroke="none" fill="#484848"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="16.1" y="34" dominant-baseline="ideographic">Understanding Propositional Logic Categories</tspan></text></g></g></g><g id="g-root-tx_continge_mah7se17m6hvk-fill" data-item-order="0" transform="translate(14, 140)"><g id="tx_continge_mah7se17m6hvk-fill" stroke="none" fill="#e0cb15"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="15.21" y="34" dominant-baseline="ideographic">Contingency</tspan></text></g></g></g><g id="g-root-ic_warn_1lvj54e17m6hhi-fill" data-item-order="0" transform="translate(266, 135)"></g><g id="g-root-tx_tautolog_1ltnpv217m6ih6-fill" data-item-order="0" transform="translate(590, 140)"><g id="tx_tautolog_1ltnpv217m6ih6-fill" stroke="none" fill="#3cc583"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="12" y="34" dominant-baseline="ideographic">Tautology</tspan></text></g></g></g><g id="g-root-tx_proposit_8z0pf217m6jgh-fill" data-item-order="0" transform="translate(14, 176)"><g id="tx_proposit_8z0pf217m6jgh-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="25.58" y="28" dominant-baseline="ideographic">Propositions that </tspan><tspan x="11.88" y="46" dominant-baseline="ideographic">can be true or false</tspan></text></g></g></g><g id="g-root-ic_disp_4o6zzi17m7x1c-fill" data-item-order="0" transform="translate(458, 183)"></g><g id="g-root-tx_proposit_18i77hq17m6k23-fill" data-item-order="0" transform="translate(590, 176)"><g id="tx_proposit_18i77hq17m6k23-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="12" y="28" dominant-baseline="ideographic">Propositions that are </tspan><tspan x="12" y="46" dominant-baseline="ideographic">always true</tspan></text></g></g></g><g id="g-root-ic_grou_meuje617m6kg7-fill" data-item-order="0" transform="translate(327, 339)"></g><g id="g-root-tx_contradi_hvwnu617m6k24-fill" data-item-order="0" transform="translate(302, 476)"><g id="tx_contradi_hvwnu617m6k24-fill" stroke="none" fill="#e55753"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="15.2" y="34" dominant-baseline="ideographic">Contradiction</tspan></text></g></g></g><g id="g-root-tx_proposit_594fi17m6j9h-fill" data-item-order="0" transform="translate(302, 512)"><g id="tx_proposit_594fi17m6j9h-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="17.45" y="28" dominant-baseline="ideographic">Propositions that are </tspan><tspan x="45.84" y="46" dominant-baseline="ideographic">always false</tspan></text></g></g></g><g id="g-root-cp_3_g-3_8x5a5q17m6kg1-stroke" data-item-order="-367190" transform="translate(182, 87)"><g id="cp_3_g-3_8x5a5q17m6kg1-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 130 10C 157.0145 10 181.9442 18.9267 202 33.9912C 231.1467 55.8842 250 90.7404 250 130C 250 134.9438 249.701 139.8178 249.1202 144.6049C 234.6541 138.4223 218.7267 135 202 135C 185.2733 135 169.3459 138.4223 154.8798 144.6049C 116.3044 161.0914 88.1202 197.2057 82.8798 240.3952C 40.0287 222.0813 10 179.5475 10 130C 10 63.7258 63.7258 10 130 10Z"></path></g></g></g><g id="g-root-cp_2_g-2_1lrsalq17m6jgr-stroke" data-item-order="-367186" transform="translate(254, 221.60498046875)"><g id="cp_2_g-2_1lrsalq17m6jgr-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 202 115.3951C 218.7267 115.3951 234.6541 111.9729 249.1202 105.7903C 249.701 110.5774 250 115.4513 250 120.3951C 250 186.6693 196.2742 240.3951 130 240.3951C 63.7258 240.3951 10 186.6693 10 120.3951C 10 115.4513 10.299 110.5774 10.8798 105.7903C 16.1202 62.6008 44.3044 26.4865 82.8798 10C 86.9114 43.2278 104.5236 72.2679 130 91.4039C 150.0558 106.4685 174.9855 115.3951 202 115.3951Z"></path></g></g></g><g id="g-root-cp_1_g-1_18gy9bi17m6hvx-stroke" data-item-order="-367182" transform="translate(374, 87.00100708007812)"><g id="cp_1_g-1_18gy9bi17m6hvx-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 57.1202 144.6049C 57.701 139.8178 58 134.9438 58 130C 58 90.7404 39.1467 55.8842 10 33.9912C 30.0559 18.9267 54.9855 10 82 10C 148.2742 10 202 63.7258 202 130C 202 179.5475 171.9713 222.0813 129.1202 240.3952C 114.6541 246.5777 98.7267 250 82 250C 54.9855 250 30.0559 241.0733 10 226.0088C 35.4764 206.8727 53.0885 177.8327 57.1202 144.6049Z"></path></g></g></g><g id="g-root-tx_understa_v5hqy617m6jgv-stroke" data-item-order="0" transform="translate(164, 38)"></g><g id="g-root-tx_continge_mah7se17m6hvk-stroke" data-item-order="0" transform="translate(14, 140)"></g><g id="g-root-ic_warn_1lvj54e17m6hhi-stroke" data-item-order="0" transform="translate(266, 135)"><g id="ic_warn_1lvj54e17m6hhi-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 11.5 11.5L 11.5 56.5M 42.5 11.5L 42.5 26.5M 26.5 11.5L 26.5 16.5M 26.5 38.5L 26.5 43.5M 26.5 51.5L 26.5 56.5M 18.900021 56.5L 18.900021 41.299999C 18.900021 39.099998 19.69998 37.099998 21.29998 35.700001L 36.5 20.5M 30.700001 20.5L 36.5 20.5L 36.5 26.1M 44.799999 50.699799C 45.200001 50.699799 45.599998 51.0998 45.599998 51.499802C 45.599998 51.899799 45.200001 52.299801 44.799999 52.299801M 44.800201 50.699799C 44.4002 50.699799 44.000401 51.0998 44.000401 51.499802C 44.000401 51.899799 44.4002 52.299801 44.800201 52.299801M 44.799999 45.699799L 44.799999 42.699799M 46.300201 34.299801C 45.9002 33.699799 45.300201 33.299801 44.700199 33.299801C 44.100201 33.299801 43.299999 33.699799 43.099998 34.299801L 33.300201 54.299801C 33.300201 54.299801 33.099998 54.699799 33.099998 54.899799C 33.099998 55.699799 33.9002 56.499802 34.700199 56.499802L 54.900002 56.499802C 55.700001 56.499802 56.500198 55.699799 56.500198 54.899799C 56.500198 54.699799 56.300201 54.299801 56.300201 54.299801L 46.300201 34.299801Z"></path></g></g></g><g id="g-root-tx_tautolog_1ltnpv217m6ih6-stroke" data-item-order="0" transform="translate(590, 140)"></g><g id="g-root-tx_proposit_8z0pf217m6jgh-stroke" data-item-order="0" transform="translate(14, 176)"></g><g id="g-root-ic_disp_4o6zzi17m7x1c-stroke" data-item-order="0" transform="translate(458, 183)"><g id="ic_disp_4o6zzi17m7x1c-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 12.89996 21.299801L 12.89996 36.299801M 12.89996 45.299801C 12.34768 45.299801 11.899964 44.852001 11.899964 44.299801C 11.899964 43.747601 12.34768 43.299801 12.89996 43.299801M 12.90002 45.299801C 13.4523 45.299801 13.90002 44.852001 13.90002 44.299801C 13.90002 43.747601 13.4523 43.299801 12.90002 43.299801M 28.899981 43.299801C 26.29998 40.499802 24.89994 36.499802 25.499939 32.299801C 25.69994 29.6998 26.89996 27.299801 28.299959 25.299801M 50.700001 25.8999C 52.5 28.499901 53.5 31.899799 53.099998 35.499802C 52.700001 38.899799 51.099998 41.899799 48.700001 44.0998M 10 10M 49.099998 31.4998L 50.299999 25.299801L 56.099998 27.69982M 10 10M 49.099998 31.4998L 50.299999 25.299801L 56.099998 27.69982M 10 10M 22.89996 41.299999L 28.89996 43.499802L 29.699961 37.0998M 10 10M 34 27.17478L 37.4958 13.19136C 37.676598 12.46852 38.326 11.961426 39.071198 11.961426L 39.071198 11.961426C 39.8162 11.961426 40.465599 12.46852 40.6464 13.19136L 44.1422 27.17478M 35.267799 22.103661L 42.874401 22.103661M 10 10M 39.8494 40.2994L 39.8494 55.2202M 10 10M 36.119202 44.029598L 36.314201 44.029598C 38.266602 44.029598 39.8494 42.4468 39.8494 40.494202L 39.8494 40.2994M 10 10M 43.579601 55.220001L 36.119202 55.220001"></path></g></g></g><g id="g-root-tx_proposit_18i77hq17m6k23-stroke" data-item-order="0" transform="translate(590, 176)"></g><g id="g-root-ic_grou_meuje617m6kg7-stroke" data-item-order="0" transform="translate(327, 339)"><g id="ic_grou_meuje617m6kg7-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 16.5 49C 13.73858 49 11.5 46.761398 11.5 44C 11.5 41.238602 13.73858 39 16.5 39C 19.261421 39 21.5 41.238602 21.5 44C 21.5 46.761398 19.261421 49 16.5 49ZM 25.06134 55.993599C 23.587421 53.0336 20.5312 51 17 51C 14.928761 51 13.02094 51.6996 11.5 52.875599M 51.5 49C 54.261398 49 56.5 46.761398 56.5 44C 56.5 41.238602 54.261398 39 51.5 39C 48.738602 39 46.5 41.238602 46.5 44C 46.5 46.761398 48.738602 49 51.5 49ZM 42.9384 55.993599C 44.412399 53.0336 47.468601 51 50.999802 51C 53.070999 51 54.978802 51.6996 56.499802 52.875599M 34 49C 37.865997 49 41 45.866001 41 42C 41 38.134003 37.865997 35 34 35C 30.134001 35 27 38.134003 27 42C 27 45.866001 30.134001 49 34 49ZM 24.63184 56.5C 26.83102 53.756599 30.2104 52 33.999802 52C 37.789398 52 41.1688 53.756599 43.368 56.5M 10 10M 26 11.5L 42 27.5M 10 10M 26 27.5L 42 11.5"></path></g></g></g><g id="g-root-tx_contradi_hvwnu617m6k24-stroke" data-item-order="0" transform="translate(302, 476)"></g><g id="g-root-tx_proposit_594fi17m6j9h-stroke" data-item-order="0" transform="translate(302, 512)"></g></g></g></svg>`,
      ],
    },
    {
      id: 'caveat',
      lead: `Not always true does not mean always false — and proving "never true" takes every row.`,
      content: [
        `@academic[pitfall,aside:true,width:35%:Treating not always true as always false
Calling $p \\land q$ a contradiction because it is F in three of its four rows ignores the row $p = T$, $q = T$, where it is T. Not a tautology only means F in at least one row; $p \\land q$ is a contingency.
[Read more](!#pitfall-treating-not-always-true-as-always-false)]@`,
        `Sorting a formula into its category is a search over assignments. A single row with T is enough to show that a formula is satisfiable, and that row is checked in moments once it has been found. Showing that a formula is unsatisfiable is harder: every one of the $2^n$ rows has to come out F, and the number of rows doubles with each new variable.`,
      ],
    },
    {
      id: 'exit',
      content: `The rest of the page covers [logical implication](!/logic/propositional-logic/semantics#implication) and common pitfalls.`,
    },
  ],
}

 const logicSections = [
  {
    id:'equivalences',
    title:"Logical Equivalences",
    link:'/logic/propositional-logic/semantics/equivalences',
    content:`Logical equivalence is a relation between two statements in propositional logic that have the same truth value for every combination of truth values of their individual components.
   If two propositions $A$ and $B$ are logically equivalent, we write:$A≡B$.      
This means that for every possible truth assignment,$A$ and $B$ yield the same truth value.
@academic[pitfall,aside:true,width:35%:Checking only some rows
Calling $p \\to q$ and $q \\to p$ equivalent because they agree at $p = q = T$ and $p = q = F$ misses the row $p = T$, $q = F$, where $p \\to q$ is F and $q \\to p$ is T. One differing row is enough, so they are not equivalent.
[Read more](!#pitfall-checking-only-some-rows)]@
To test two formulas for equivalence, build one truth table with a column for each formula and compare the two columns row by row. With $n$ variables the table has $2^n$ rows, so two variables give four rows and three variables give eight. The verdict depends on all of these rows taken together, not on any single one of them.
Logical equivalences form the foundation of [propositional logic laws](!/logic/propositional-logic#laws). Many logical laws are logical equivalences that help us simplify, manipulate, or prove logical expressions.
However, not all logical equivalences are laws. Some are specific derivations that are still true but are not considered "fundamental" enough to be named as laws.

Logical equivalences are essential in **mathematical logic**, shaping both **syntax** and **semantics**. Syntactically, they allow transformations between logically identical formulas, crucial for **normal forms** like CNF and DNF. Semantically, they ensure truth preservation across interpretations, making them fundamental in [truth tables](!/logic/truth-tables) and **model theory**. In **proof techniques**, equivalences justify valid transformations within formal systems, aiding in **inferences** and **proof simplifications**. By bridging **truth conditions** with **formal derivations**, logical equivalences unify reasoning in propositional logic, predicate logic, and beyond.
Check our [equivalence validator](!/logic/propositional-logic/semantics/equivalence-validator) tool to polish your practical understanding of logical equivalences.

`
  },
  {
    id:'contigency',
    title:'Contingency, Tautology or Contradiction',
    content:[
      <ConceptIntro key={'contigency-intro'} data={conceptIntro} />,
    ],
    contentOld:`In classical **propositional logic**, every proposition falls into **one of three categories** based on its truth value across all possible interpretations:

## 1. [Tautology](!/logic/propositional-logic/semantics/tautology) 
A proposition that is **always true**, no matter what.
@academic[example:Example
\t\t\t\t\t\t$p \\lor \\neg p$
("Either it will rain or it won’t"—this is always true.)]@
**Validity and Tautologies**
A proposition is valid if it is true in all possible interpretations—in other words, if it is a [tautology](!/logic/propositional-logic/semantics/tautology).
If a proposition is valid, it means there is no possible scenario where it is false.

\t\t\t\t\t\t$p∨¬p$
(Law of the Excluded Middle) is valid because it’s always true.

## 2. [Contradiction](!/logic/propositional-logic/semantics/contradiction) 
A proposition that is **always false**, no matter what. 
@academic[example:Example
\t\t\t\t\t\t$p \\land \\neg p$   
("It is raining and it is not raining"—this is never true.)]@
**Unsatisfiability and Contradictions**
A proposition is unsatisfiable if it is false in every possible interpretation—which means it is a contradiction.

$p∧¬p$ is unsatisfiable because there is no way to make it true.

## 3. **Contingency** 
A proposition that is **sometimes true and sometimes false**, depending on the values of its variables. Example:  

\t\t\t\t\t\t$p \\lor q$   
(If **p** is "It will rain" and **q** is "It will snow," this can be true or false depending on the weather.)
**Satisfiability and Contingencies**
A proposition is satisfiable if there is at least one interpretation where it is true. Otherwise it would be a [contradiction](!/logic/propositional-logic/semantics/contradiction).
A contingent proposition (one that is sometimes true and sometimes false) is always satisfiable because it has at least one true case.

$p∨q$ is satisfiable because it’s true in cases where either $p$ or $q$ is true.

@academic[pitfall,aside:true,width:35%:Treating not always true as always false
Calling $p \\land q$ a contradiction because it is F in three of its four rows ignores the row $p = T$, $q = T$, where it is T. Not a tautology only means F in at least one row; $p \\land q$ is a contingency.
[Read more](!#pitfall-treating-not-always-true-as-always-false)]@
To place a formula in one of the three categories, evaluate it in every row of its truth table and look at the whole column of results. A column with T in every row marks a tautology, and a column with F in every row marks a contradiction. Any mixture of T and F, however uneven, marks a contingency.

**These three categories exhaust all possibilities** for a proposition in classical logic. Every proposition must be one of these. 


Sorting a formula into its category is a search over assignments. A single row with T is enough to show that a formula is satisfiable, and that row is checked in moments once it has been found. Showing that a formula is unsatisfiable is harder: every one of the $2^n$ rows has to come out F, and the number of rows doubles with each new variable.



<svg width="680" height="616" viewBox="0 0 880 716" style="fill:none;margin-left:200px; stroke:none;fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;
" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style class="text-font-style fontImports" data-font-family="Roboto">@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&amp;display=block');</style><g id="items" style="isolation: isolate"><g id="blend" style="mix-blend-mode: normal"><g id="g-root-cp_3_g-3_8x5a5q17m6kg1-fill" data-item-order="-367190" transform="translate(182, 87)"><g id="cp_3_g-3_8x5a5q17m6kg1-fill" stroke="none" fill="url(#gradient-ffed4b-499785973)"><g><path d="M 130 10C 157.015 10 181.944 18.9267 202 33.9912C 231.147 55.8842 250 90.7404 250 130C 250 134.944 249.701 139.818 249.12 144.605C 234.654 138.422 218.727 135 202 135C 185.273 135 169.346 138.422 154.88 144.605C 116.304 161.091 88.1202 197.206 82.8798 240.395C 40.0287 222.081 10 179.547 10 130C 10 63.7258 63.7258 10 130 10Z"></path></g></g></g><g id="g-root-cp_2_g-2_1lrsalq17m6jgr-fill" data-item-order="-367186" transform="translate(254, 221.60498046875)"><g id="cp_2_g-2_1lrsalq17m6jgr-fill" stroke="none" fill="url(#gradient-fe8884-413551779)"><g><path d="M 202 115.395C 218.727 115.395 234.654 111.973 249.12 105.7903C 249.701 110.577 250 115.451 250 120.395C 250 186.669 196.274 240.395 130 240.395C 63.7258 240.395 10 186.669 10 120.395C 10 115.451 10.299 110.577 10.8798 105.7903C 16.1202 62.6008 44.3044 26.4865 82.8798 10C 86.9114 43.2278 104.5236 72.2679 130 91.4039C 150.056 106.4685 174.985 115.395 202 115.395Z"></path></g></g></g><g id="g-root-cp_1_g-1_18gy9bi17m6hvx-fill" data-item-order="-367182" transform="translate(374, 87.00100708007812)"><defs><linearGradient id="gradient-ffed4b-499785973" x2="0" y2="1"><stop offset="0" stop-color="#fff282"></stop><stop offset="1" stop-color="#ffe714"></stop></linearGradient><linearGradient id="gradient-fe8884-413551779" x2="0" y2="1"><stop offset="0" stop-color="#ffa6a3"></stop><stop offset="1" stop-color="#fd6a65"></stop></linearGradient><linearGradient id="gradient-64edab-240055791" x2="0" y2="1"><stop offset="0" stop-color="#83fac1"></stop><stop offset="1" stop-color="#44e095"></stop></linearGradient></defs><g id="cp_1_g-1_18gy9bi17m6hvx-fill" stroke="none" fill="url(#gradient-64edab-240055791)"><g><path d="M 57.1202 144.605C 57.701 139.818 58 134.944 58 130C 58 90.7404 39.1467 55.8842 10 33.9912C 30.0559 18.9267 54.9855 10 82 10C 148.274 10 202 63.7258 202 130C 202 179.547 171.971 222.081 129.12 240.395C 114.654 246.578 98.7267 250 82 250C 54.9855 250 30.0559 241.073 10 226.009C 35.4764 206.873 53.0885 177.833 57.1202 144.605Z"></path></g></g></g><g id="g-root-tx_understa_v5hqy617m6jgv-fill" data-item-order="0" transform="translate(164, 38)"><g id="tx_understa_v5hqy617m6jgv-fill" stroke="none" fill="#484848"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="16.1" y="34" dominant-baseline="ideographic">Understanding Propositional Logic Categories</tspan></text></g></g></g><g id="g-root-tx_continge_mah7se17m6hvk-fill" data-item-order="0" transform="translate(14, 140)"><g id="tx_continge_mah7se17m6hvk-fill" stroke="none" fill="#e0cb15"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="15.21" y="34" dominant-baseline="ideographic">Contingency</tspan></text></g></g></g><g id="g-root-ic_warn_1lvj54e17m6hhi-fill" data-item-order="0" transform="translate(266, 135)"></g><g id="g-root-tx_tautolog_1ltnpv217m6ih6-fill" data-item-order="0" transform="translate(590, 140)"><g id="tx_tautolog_1ltnpv217m6ih6-fill" stroke="none" fill="#3cc583"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="12" y="34" dominant-baseline="ideographic">Tautology</tspan></text></g></g></g><g id="g-root-tx_proposit_8z0pf217m6jgh-fill" data-item-order="0" transform="translate(14, 176)"><g id="tx_proposit_8z0pf217m6jgh-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="25.58" y="28" dominant-baseline="ideographic">Propositions that </tspan><tspan x="11.88" y="46" dominant-baseline="ideographic">can be true or false</tspan></text></g></g></g><g id="g-root-ic_disp_4o6zzi17m7x1c-fill" data-item-order="0" transform="translate(458, 183)"></g><g id="g-root-tx_proposit_18i77hq17m6k23-fill" data-item-order="0" transform="translate(590, 176)"><g id="tx_proposit_18i77hq17m6k23-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="12" y="28" dominant-baseline="ideographic">Propositions that are </tspan><tspan x="12" y="46" dominant-baseline="ideographic">always true</tspan></text></g></g></g><g id="g-root-ic_grou_meuje617m6kg7-fill" data-item-order="0" transform="translate(327, 339)"></g><g id="g-root-tx_contradi_hvwnu617m6k24-fill" data-item-order="0" transform="translate(302, 476)"><g id="tx_contradi_hvwnu617m6k24-fill" stroke="none" fill="#e55753"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="15.2" y="34" dominant-baseline="ideographic">Contradiction</tspan></text></g></g></g><g id="g-root-tx_proposit_594fi17m6j9h-fill" data-item-order="0" transform="translate(302, 512)"><g id="tx_proposit_594fi17m6j9h-fill" stroke="none" fill="#484848"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="17.45" y="28" dominant-baseline="ideographic">Propositions that are </tspan><tspan x="45.84" y="46" dominant-baseline="ideographic">always false</tspan></text></g></g></g><g id="g-root-cp_3_g-3_8x5a5q17m6kg1-stroke" data-item-order="-367190" transform="translate(182, 87)"><g id="cp_3_g-3_8x5a5q17m6kg1-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 130 10C 157.0145 10 181.9442 18.9267 202 33.9912C 231.1467 55.8842 250 90.7404 250 130C 250 134.9438 249.701 139.8178 249.1202 144.6049C 234.6541 138.4223 218.7267 135 202 135C 185.2733 135 169.3459 138.4223 154.8798 144.6049C 116.3044 161.0914 88.1202 197.2057 82.8798 240.3952C 40.0287 222.0813 10 179.5475 10 130C 10 63.7258 63.7258 10 130 10Z"></path></g></g></g><g id="g-root-cp_2_g-2_1lrsalq17m6jgr-stroke" data-item-order="-367186" transform="translate(254, 221.60498046875)"><g id="cp_2_g-2_1lrsalq17m6jgr-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 202 115.3951C 218.7267 115.3951 234.6541 111.9729 249.1202 105.7903C 249.701 110.5774 250 115.4513 250 120.3951C 250 186.6693 196.2742 240.3951 130 240.3951C 63.7258 240.3951 10 186.6693 10 120.3951C 10 115.4513 10.299 110.5774 10.8798 105.7903C 16.1202 62.6008 44.3044 26.4865 82.8798 10C 86.9114 43.2278 104.5236 72.2679 130 91.4039C 150.0558 106.4685 174.9855 115.3951 202 115.3951Z"></path></g></g></g><g id="g-root-cp_1_g-1_18gy9bi17m6hvx-stroke" data-item-order="-367182" transform="translate(374, 87.00100708007812)"><g id="cp_1_g-1_18gy9bi17m6hvx-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 57.1202 144.6049C 57.701 139.8178 58 134.9438 58 130C 58 90.7404 39.1467 55.8842 10 33.9912C 30.0559 18.9267 54.9855 10 82 10C 148.2742 10 202 63.7258 202 130C 202 179.5475 171.9713 222.0813 129.1202 240.3952C 114.6541 246.5777 98.7267 250 82 250C 54.9855 250 30.0559 241.0733 10 226.0088C 35.4764 206.8727 53.0885 177.8327 57.1202 144.6049Z"></path></g></g></g><g id="g-root-tx_understa_v5hqy617m6jgv-stroke" data-item-order="0" transform="translate(164, 38)"></g><g id="g-root-tx_continge_mah7se17m6hvk-stroke" data-item-order="0" transform="translate(14, 140)"></g><g id="g-root-ic_warn_1lvj54e17m6hhi-stroke" data-item-order="0" transform="translate(266, 135)"><g id="ic_warn_1lvj54e17m6hhi-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 11.5 11.5L 11.5 56.5M 42.5 11.5L 42.5 26.5M 26.5 11.5L 26.5 16.5M 26.5 38.5L 26.5 43.5M 26.5 51.5L 26.5 56.5M 18.900021 56.5L 18.900021 41.299999C 18.900021 39.099998 19.69998 37.099998 21.29998 35.700001L 36.5 20.5M 30.700001 20.5L 36.5 20.5L 36.5 26.1M 44.799999 50.699799C 45.200001 50.699799 45.599998 51.0998 45.599998 51.499802C 45.599998 51.899799 45.200001 52.299801 44.799999 52.299801M 44.800201 50.699799C 44.4002 50.699799 44.000401 51.0998 44.000401 51.499802C 44.000401 51.899799 44.4002 52.299801 44.800201 52.299801M 44.799999 45.699799L 44.799999 42.699799M 46.300201 34.299801C 45.9002 33.699799 45.300201 33.299801 44.700199 33.299801C 44.100201 33.299801 43.299999 33.699799 43.099998 34.299801L 33.300201 54.299801C 33.300201 54.299801 33.099998 54.699799 33.099998 54.899799C 33.099998 55.699799 33.9002 56.499802 34.700199 56.499802L 54.900002 56.499802C 55.700001 56.499802 56.500198 55.699799 56.500198 54.899799C 56.500198 54.699799 56.300201 54.299801 56.300201 54.299801L 46.300201 34.299801Z"></path></g></g></g><g id="g-root-tx_tautolog_1ltnpv217m6ih6-stroke" data-item-order="0" transform="translate(590, 140)"></g><g id="g-root-tx_proposit_8z0pf217m6jgh-stroke" data-item-order="0" transform="translate(14, 176)"></g><g id="g-root-ic_disp_4o6zzi17m7x1c-stroke" data-item-order="0" transform="translate(458, 183)"><g id="ic_disp_4o6zzi17m7x1c-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 12.89996 21.299801L 12.89996 36.299801M 12.89996 45.299801C 12.34768 45.299801 11.899964 44.852001 11.899964 44.299801C 11.899964 43.747601 12.34768 43.299801 12.89996 43.299801M 12.90002 45.299801C 13.4523 45.299801 13.90002 44.852001 13.90002 44.299801C 13.90002 43.747601 13.4523 43.299801 12.90002 43.299801M 28.899981 43.299801C 26.29998 40.499802 24.89994 36.499802 25.499939 32.299801C 25.69994 29.6998 26.89996 27.299801 28.299959 25.299801M 50.700001 25.8999C 52.5 28.499901 53.5 31.899799 53.099998 35.499802C 52.700001 38.899799 51.099998 41.899799 48.700001 44.0998M 10 10M 49.099998 31.4998L 50.299999 25.299801L 56.099998 27.69982M 10 10M 49.099998 31.4998L 50.299999 25.299801L 56.099998 27.69982M 10 10M 22.89996 41.299999L 28.89996 43.499802L 29.699961 37.0998M 10 10M 34 27.17478L 37.4958 13.19136C 37.676598 12.46852 38.326 11.961426 39.071198 11.961426L 39.071198 11.961426C 39.8162 11.961426 40.465599 12.46852 40.6464 13.19136L 44.1422 27.17478M 35.267799 22.103661L 42.874401 22.103661M 10 10M 39.8494 40.2994L 39.8494 55.2202M 10 10M 36.119202 44.029598L 36.314201 44.029598C 38.266602 44.029598 39.8494 42.4468 39.8494 40.494202L 39.8494 40.2994M 10 10M 43.579601 55.220001L 36.119202 55.220001"></path></g></g></g><g id="g-root-tx_proposit_18i77hq17m6k23-stroke" data-item-order="0" transform="translate(590, 176)"></g><g id="g-root-ic_grou_meuje617m6kg7-stroke" data-item-order="0" transform="translate(327, 339)"><g id="ic_grou_meuje617m6kg7-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 16.5 49C 13.73858 49 11.5 46.761398 11.5 44C 11.5 41.238602 13.73858 39 16.5 39C 19.261421 39 21.5 41.238602 21.5 44C 21.5 46.761398 19.261421 49 16.5 49ZM 25.06134 55.993599C 23.587421 53.0336 20.5312 51 17 51C 14.928761 51 13.02094 51.6996 11.5 52.875599M 51.5 49C 54.261398 49 56.5 46.761398 56.5 44C 56.5 41.238602 54.261398 39 51.5 39C 48.738602 39 46.5 41.238602 46.5 44C 46.5 46.761398 48.738602 49 51.5 49ZM 42.9384 55.993599C 44.412399 53.0336 47.468601 51 50.999802 51C 53.070999 51 54.978802 51.6996 56.499802 52.875599M 34 49C 37.865997 49 41 45.866001 41 42C 41 38.134003 37.865997 35 34 35C 30.134001 35 27 38.134003 27 42C 27 45.866001 30.134001 49 34 49ZM 24.63184 56.5C 26.83102 53.756599 30.2104 52 33.999802 52C 37.789398 52 41.1688 53.756599 43.368 56.5M 10 10M 26 11.5L 42 27.5M 10 10M 26 27.5L 42 11.5"></path></g></g></g><g id="g-root-tx_contradi_hvwnu617m6k24-stroke" data-item-order="0" transform="translate(302, 476)"></g><g id="g-root-tx_proposit_594fi17m6j9h-stroke" data-item-order="0" transform="translate(302, 512)"></g></g></g></svg>


`
  },

  {
    id: 'implication',
    title: 'Logical Implication',
    link: '/logic/propositional-logic/semantics/implication',
    content: `Logical [implication](!/logic/propositional-logic/semantics/implication) is a core semantic construct in propositional logic, expressing conditional relationships between propositions. The implication page introduces the formal definition of implication ($p \\rightarrow q$), along with common notation styles used in logic and mathematics.
  
  A [truth table](!/logic/propositional-logic/semantics/implication#truth_table) illustrates how implication behaves under all combinations of truth values for its components. From there, several key properties are discussed, including reflexivity, transitivity, contraposition, and the equivalence to the disjunction form ($\\neg p \\lor q$). These properties are essential for both understanding logical behavior and applying simplification techniques in formal proofs.
  
  To aid learners, the page also addresses common misconceptions—such as the counterintuitive truth of implications with false antecedents—and provides clarification on why implication is not a symmetric relationship.
  
  Finally, the practical role of [implication](!/logic/propositional-logic/semantics/implication) in proof strategies is outlined, emphasizing its use in direct reasoning, contrapositive arguments, and proofs by contradiction. Altogether, this resource provides a well-rounded foundation for understanding how conditional statements function within the semantic framework of propositional logic.`
  },
  {
    id:'pitfalls',
    title:'Common Pitfalls',
    content:[
      `Two slips account for many wrong answers on the topics of this page. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      <DiagramFrame
        key={'pitfalls-mistakes'}
        id="semantics-pitfalls"
        title="Common pitfalls in semantics"
        source="/logic/propositional-logic/semantics"
        after={pitfallClosing}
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
      title:`Semantics FAQ`,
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
  }

  //  {
  //    id: 'formulas',
  //    title: sectionContent.formulas.title,
  //    link:'/logic/formulas',
  //    content: [
  //      {
  //        content: sectionContent.formulas.leftContentHtml,
  //        layout: 'horizontal',
  //        position: 'left',
  //        width: 1.5
  //      },
  //      {
  //        content: <VerticalScrollingFormulaWidget
  //          key="formula-widget"
  //          formulaData={logicFormulasList}
  //          moreFormulasLink='/logic/formulas'
  //        />,
  //        layout: 'horizontal',
  //        position: 'right',
  //        width: 2
  //      }
  //    ]
  //  },
  //  {
  //    id: 'definitions',
  //    title: sectionContent.definitions.title,
  //    link:'/logic/definitions',
  //    content: [
  //      {
  //        content: <VerticalScrollingFormulaWidget
  //          key="definitions-widget" 
  //          formulaData={logicTermsList}
  //          moreFormulasLink='/logic/definitions'
  //          type='definition'
  //        />,
  //        layout: 'horizontal',
  //        position: 'left',
  //        width: 2
  //      },
  //      {
  //        content: sectionContent.definitions.rightContentHtml,
  //        layout: 'horizontal',
  //        position: 'right',
  //        width: 1.5
  //      }
  //    ]
  //  },
  //  {
  //   id: 'propositional_logic',
  //   title: sectionContent.propositional_logic.title,
  //   link:'/logic/propositional-logic',
  //   content: [
  //     sectionContent.propositional_logic.intro,
  //     `\n**It includes**:`,
  //     <MyList
  //     key={1}
  //     data={sectionContent.propositional_logic.list}
  //     boxed={true} color={'yellow'} compact={true} type={'dot'} width={'700px'}/>,
  //     sectionContent.propositional_logic.conclusion
  //   ] 
  //  },
 
  // {
  //   id: 'tools',
  //   title: 'Tools',
  //   content: [
  //     {
  //       content: <div>
  //         <ToolsSlider tools={tools} key={'slider'}/>
  //       </div>,
  //       layout: 'horizontal',
  //       position: 'center',
  //       width: 8
  //     }
  //   ]
  // },
  // {
  //   id: 'symbols',
  //   title: sectionContent.symbols.title,
  //   link: sectionContent.symbols.link,
  //   content: [
  //     {
  //       content: sectionContent.symbols.description,
  //       layout: 'horizontal',
  //       position: 'center',
  //       width: 8
  //     }
  //   ]
  // }
 ]

 return (
   <>
     <Head>
       <title>{pageTitle}</title>
       <meta name="description" content={pageDescription} />
       <meta name="keywords" content={keyWords.join(", ")} />
       <link rel="canonical" href={canonicalUrl} />
       <script
         type="application/ld+json"
         dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
    
     <main>
       <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
         Semantics
       </h1>
       <SectionTableOfContents sections={logicSections}
       showSecondaryNav={true}
       secondaryNavMode="children"
       secondaryNavTitle="More in this Section" 
       />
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
       <Sections sections={logicSections}/>
       <br/>
       <br/>
       <br/>
       {/* <ScrollUpButton/> */}
     </main>
   </>
 )
}