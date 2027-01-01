import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import RuleTruthTable from '@/app/components/page-components/rules/pictures/TruthTable'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import TruthTable from '@/app/components/logic-calculator/truth-tables/TruthTable'
import '../../../pages.css'
import VerticalButtonGroup from '@/app/components/vertical-buttons/VerticalButtonGroup'
import Head from 'next/head'

import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Interactive truth tables for the conditional P → Q and its related forms: converse, inverse, contrapositive and the negated versions. The page shows which forms are equivalent, which common inferences are fallacies, and how the contrapositive is used in proofs.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="62" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><rect x="10.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="20.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">p</text><rect x="30.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="40.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">q</text><rect x="50.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="60.0" y="14" font-family="Georgia,serif" font-size="5.6" fill="#ffffff" text-anchor="middle" font-weight="700">p&#8594;q</text><rect x="10.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="17.0" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><rect x="10.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="29.8" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="42.5" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><rect x="10.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="55.2" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">p &#8594; q</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Build a truth table", href: "/logic/methods/truth-table", desc: "List all $2^n$ rows, add one column per subformula from the inside out, and fill each column with the rule of its connective.", level: "composite", here: "#1" },
      { skill: "Write the converse, inverse and contrapositive", href: "/logic/methods/converse-inverse-contrapositive", desc: "Swap the parts for the converse, negate both for the inverse, do both for the contrapositive; only the contrapositive keeps the meaning.", level: "composite", here: "#2" },
      { skill: "Negate a conditional statement", href: "/logic/methods/negate-implication", desc: "The negation of $P \\to Q$ is $P \\land \\neg Q$: keep the condition, deny the conclusion, and join them with and.", level: "composite", here: "#3" },
    ] },
    { title: "More logic methods", items: [
      { skill: "Rewrite an implication without the arrow", href: "/logic/methods#implication-equivalence", desc: "An arrow has to go before you can use De Morgan, distribute, or reach a normal form: $P \\to Q$, $(P \\land Q) \\to R$, $\\neg P \\to Q$.", level: "atomic" },
      { skill: "Check whether a formula is a tautology", href: "/logic/methods/tautology-check", desc: "Show a formula is true in every row: build its truth table, or assume one row makes it false and reach a clash.", level: "composite" },
    ] },
  ],
  hub: { href: "/logic/methods", label: "All logic methods" },
};

const THEOREM_COMPONENTS = { TruthTable: RuleTruthTable }

export default function ImplicationsTruthTablesPage({ pageTheorems,  formulaSummaryData, pitfallData,conditionalFormTree, contrapositiveBeforeAfter, demoUnits,  seoData, keyWords, implicationExplanations, menuItems, sectionsContent, faqQuestions, schemas }) {

    const implicationOperators = {
        'P→Q': { symbol: 'P→Q', func: (a, b) => !a || b },
        'Q→P': { symbol: 'Q→P', func: (a, b) => !b || a },
        '¬P→Q': { symbol: '¬P→Q', func: (a, b) => a || b },
        'P→¬Q': { symbol: 'P→¬Q', func: (a, b) => !a || !b },
        '¬P→¬Q': { symbol: '¬P→¬Q', func: (a, b) => a || !b },
        '¬Q→¬P': { symbol: '¬Q→¬P', func: (a, b) => b || !a }
      };

    const genericSections = [
      {
        id: '1',
        title: sectionsContent.obj1.title,
        link: sectionsContent.obj1.link,
        content: [
          sectionsContent.obj1.content,
          <Theorem key={'thm-false-hypothesis-conditional'} id="false-hypothesis-conditional" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj1.contentAfterRule4,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to build a truth table](!/logic/methods/truth-table) →@`]
      },
      {
        id: '2',
        title: sectionsContent.obj2.title,
        link: sectionsContent.obj2.link,
        content: [
          sectionsContent.obj2.content,
          <div key={'unit-conditionalSquare'} dangerouslySetInnerHTML={{ __html: demoUnits.conditionalSquare }} />,
          `Proving ¬Q → ¬P proves P → Q; proving Q → P proves nothing about it.`,
          <DiagramFrame
            key={'obj2-diagram'}
            id="conditional-forms-tree"
            title="Converse, inverse and contrapositive"
            source="/logic/truth-tables/implications"
          >
            <TopDownTree data={conditionalFormTree} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to write the converse, inverse and contrapositive](!/logic/methods/converse-inverse-contrapositive) →@`,
        ]
      },
      {
        id: '3',
        title: sectionsContent.obj3.title,
        link: sectionsContent.obj3.link,
        content: [
          sectionsContent.obj3.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to negate a conditional statement](!/logic/methods/negate-implication) →@`]
      },
      {
        id: '4',
        title: sectionsContent.obj4.title,
        link: sectionsContent.obj4.link,
        content: [
          sectionsContent.obj4.content,
          <Theorem key={'thm-converse-not-equivalent'} id="converse-not-equivalent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
        ]
      },
      {
        id: '5',
        title: sectionsContent.obj5.title,
        link: sectionsContent.obj5.link,
        content: [
          sectionsContent.obj5.content,
        ]
      },
      {
        id: '6',
        title: sectionsContent.obj6.title,
        link: sectionsContent.obj6.link,
        content: [
          sectionsContent.obj6.content,
        ]
      },
      {
        id: '7',
        title: sectionsContent.obj7.title,
        link: sectionsContent.obj7.link,
        content: [
          sectionsContent.obj7.content,
          <Theorem key={'thm-inverse-not-equivalent'} id="inverse-not-equivalent" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule3,
        ]
      },
      {
        id: '8',
        title: sectionsContent.obj8.title,
        link: sectionsContent.obj8.link,
        content: [
          sectionsContent.obj8.content,
          <Theorem key={'thm-contrapositive-equivalence'} id="contrapositive-equivalence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule1,
          <DiagramFrame
            key={'obj8-diagram'}
            id="contrapositive-before-after"
            title="The contrapositive of “if n² is even, then n is even”"
            source="/logic/truth-tables/implications"
            before={"The section's proof example in its two forms. Compare which one is easier to prove."}
            after={"Proving the right panel proves the left one: the two statements have identical truth tables, false only when the condition holds and the conclusion fails."}
          >
            <BeforeAfter
              data={contrapositiveBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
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
              id="implication-formula-summary"
              title="Conditional forms"
              source="/logic/truth-tables/implications"
              related={{ href: '/logic/formulas', label: 'All logic formulas' }}
              after={sectionsContent.formulaSummary.after}
            >
              <FormulaSheet data={formulaSummaryData} variant="card" />
            </DiagramFrame>,
          ]
      },
      {
        id: 'pitfalls',
        title: sectionsContent.pitfalls.title,
        link: sectionsContent.pitfalls.link,
        content: [
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="implication-pitfalls"
            title="Common pitfalls with implications"
            source="/logic/truth-tables/implications"
            after={sectionsContent.pitfalls.after}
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
        id: 'faq',
        title: sectionsContent.faq.title,
        link: ``,
        content: [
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
      <br/>
      <br/>
      <br/>
      <br/>
      <Breadcrumb/>
      <OperaSidebar 
          side='right'
          sidebarWidth='45px'
          panelWidth='300px'
          iconColor='white'
          panelBackgroundColor='#f2f2f2'/> 
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Implication Truth Tables</h1> 

      <br/>
      <div style={{display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0px', alignItems: 'start', paddingTop: '30px'}}>
        <div style={{marginTop: '40px'}}>
          <VerticalButtonGroup items={menuItems} width="200px" />
        </div>
        <TruthTable operators={implicationOperators} explanations={implicationExplanations}/>
      </div>
      <br/>
      <SectionTableOfContents sections={genericSections}
        showSecondaryNav={true}
        secondaryNavMode="siblings"
        secondaryNavTitle="More in this Section"
      />
      <br/>
      <Sections sections={genericSections}/>
      <br/> 
      <br/>
    </>
  )
}

export async function getStaticProps() {
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/logic/truth-tables/implications')
  const keyWords = [
    'implication truth table',
    'logical implication',
    'material conditional',
    'P implies Q',
    'contrapositive logic',
    'converse implication',
    'inverse implication',
    'negated antecedent',
    'negated consequent',
    'if then logic',
    'propositional logic implication',
    'implication equivalence',
    'conditional statement truth table',
    'contrapositive proof'
  ]

  const menuItems = [
    {
      title: "Basic Propositions",
      link: "/logic/truth-tables"
    },
    {
      title: "Biconditionals",
      link: "/logic/truth-tables/biconditionals"
    },
    {
      title: "Tautologies",
      link: "/logic/truth-tables/tautologies"
    },
    {
      title: "Contradictions",
      link: "/logic/truth-tables/contradictions"
    },
  ]
  
  const implicationExplanations = {
    'P→Q': {
      text: "Material [implication](!/logic/propositional-logic/semantics/implication) P→Q (if P then Q) is defined as ¬P∨Q in propositional logic. Truth table follows from this definition: [implication](!/logic/propositional-logic/semantics/implication) is false only when antecedent P is true and consequent Q is false. This reflects logical consequence - when premise holds, conclusion must follow. In terms of truth values: T→F = F, while all other combinations yield T. Formula: P→Q ≡ ¬P∨Q demonstrates equivalence between [implication](!/logic/propositional-logic/semantics/implication) and disjunction with negated antecedent.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#3" }
      ]
    },
    'Q→P': {
      text: "Converse [implication](!/logic/propositional-logic/semantics/implication) Q→P (if Q then P) reverses antecedent and consequent. While P→Q means &quot;if P then Q&quot;, Q→P expresses &quot;if Q then P&quot;. These are not logically equivalent as shown by different truth tables. The converse demonstrates [implication](!/logic/propositional-logic/semantics/implication)&apos;s asymmetry - a key principle in propositional logic. Formula: Q→P ≡ ¬Q∨P. Understanding converse helps identify logical fallacies in argumentation.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#4" }
      ]
    },
    '¬P→Q': {
      text: "Negated antecedent [implication](!/logic/propositional-logic/semantics/implication) ¬P→Q means 'if not P then Q'. This form shows how negating premise affects logical relationship. Formula: ¬P→Q ≡ P∨Q (by material [implication](!/logic/propositional-logic/semantics/implication) definition and double negation). Truth table reveals: when P is false (¬P is true), Q must be true for valid [implication](!/logic/propositional-logic/semantics/implication). Common in proof by contradiction where we assume negation of premise.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#5" }
      ]
    },
    'P→¬Q': {
      text: "Negated consequent [implication](!/logic/propositional-logic/semantics/implication) P→¬Q means &quot;if P then not Q&quot;. Formula: P→¬Q ≡ ¬P∨¬Q. Truth table shows this form&apos;s use in expressing negative conclusions from positive premises. Critical in exclusive relationships where one condition precludes another. Common in mathematical proofs showing mutual exclusivity.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#6" }
      ]
    },
    '¬P→¬Q': {
      text: "Inverse [implication](!/logic/propositional-logic/semantics/implication) ¬P→¬Q means &quot;if not P then not Q&quot;. Formula: ¬P→¬Q ≡ P∨¬Q. Not equivalent to original P→Q, demonstrating how negation placement fundamentally alters logical relationships. Truth table shows distinct behavior from basic [implication](!/logic/propositional-logic/semantics/implication). Not to be confused with the contrapositive ¬Q→¬P, which is equivalent to P→Q.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#7" }
      ]
    },
    '¬Q→¬P': {
      text: "Contrapositive ¬Q→¬P is logically equivalent to original [implication](!/logic/propositional-logic/semantics/implication) P→Q. Formula: ¬Q→¬P ≡ Q∨¬P ≡ ¬P∨Q ≡ P→Q. Truth table proves this equivalence. Fundamental theorem in propositional logic: statement is logically equivalent to its contrapositive. Essential in proof techniques where proving contrapositive is easier than direct proof.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/implications#8" }
      ]
    }
  };

  const sectionsContent = {
    obj1: {
      title: `What Is a Logical Implication?`,
      content: `
A logical [implication](!/logic/propositional-logic/semantics/implication) is a compound proposition of the form P → Q, read "if P then Q." The proposition P is the antecedent (or hypothesis) and Q is the consequent (or conclusion). The implication asserts that whenever P is true, Q must also be true.

The material conditional is false in exactly one case: when the antecedent is true and the consequent is false. In every other case — including when the antecedent is false — the implication is true. This is the defining property of material implication in classical logic, and it is equivalent to the disjunction ¬P ∨ Q.

The "vacuous truth" cases — where P is false and the implication is true regardless of Q — are often counterintuitive at first but are essential for consistency in formal logic.

`,
  contentAfterRule4: `

@academic[pitfall,aside:true,width:35%:Making P → Q false when P is false
Marking P → Q as F in the row P = F, Q = T, because the "if" part did not happen, gives the column of P ↔ Q instead. In that row P → Q is T; its only F row is P = T, Q = F.
[Read more](!#pitfall-making-p-q-false-when-p-is-false)]@

Filling in the column for P → Q means going through the four rows one by one. In the two rows with P = T, the conditional is put to the test, and its value is simply the value of Q. In the two rows with P = F, the hypothesis does not hold, and the value of Q is never tested against it.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj2: {
      title: `Related Forms: Converse, Inverse, and Contrapositive`,
      content: `Every implication P → Q gives rise to three related conditionals:

• **[Converse](!/logic/truth-tables/implications#4)**: Q → P — reverses the direction. Not logically equivalent to P → Q.

• **[Inverse](!/logic/truth-tables/implications#7)**: ¬P → ¬Q — negates both antecedent and consequent. Not logically equivalent to P → Q.

• **[Contrapositive](!/logic/truth-tables/implications#8)**: ¬Q → ¬P — reverses and negates. [Logically equivalent](!/logic/propositional-logic/semantics/equivalences) to P → Q.

The contrapositive equivalence (P → Q ≡ ¬Q → ¬P) is one of the most important results in propositional logic. It is the basis of proof by contrapositive: to prove "if P then Q," it suffices to prove "if not Q then not P." The converse and inverse, while related to each other (each is the contrapositive of the other), are not equivalent to the original implication, and neither follows from it.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj3: {
      title: `P → Q: If P Then Q (P Implies Q)`,
      content: `The material [implication](!/logic/propositional-logic/semantics/implication) P → Q is the foundational conditional in propositional logic. It is defined by the equivalence P → Q ≡ ¬P ∨ Q: the implication is true whenever P is false or Q is true (or both).

@academic[pitfall,aside:true,width:35%:Negating Q instead of P
Rewriting P → Q as P ∨ ¬Q fails at P = F, Q = T: there P → Q is T but P ∨ ¬Q is F. P ∨ ¬Q is the converse Q → P; the negation goes on the antecedent, P → Q ≡ ¬P ∨ Q.
[Read more](!#pitfall-negating-q-instead-of-p)]@

The only falsifying assignment is P = T, Q = F. This single false row captures the core idea of logical consequence — a true premise cannot lead to a false conclusion.

Material implication is used throughout mathematics to express theorems, definitions, and inference rules. Every mathematical theorem of the form "if hypothesis then conclusion" is a material conditional. The [truth table](!/logic/truth-tables) for P → Q has three true rows and one false row.

P → Q is read in several ways: "if P then Q", "P implies Q", "P only if Q" and "Q if P". All of them have the same truth table. Row by row: T → T = T, T → F = F, F → T = T, F → F = T.

The negation of P → Q is P ∧ ¬Q, the one case in which it fails. So (P → Q) ∧ (P ∧ ¬Q) is a [contradiction](!/logic/propositional-logic/semantics/contradiction): no row makes both parts true.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj4: {
      title: `Q → P: The Converse`,
      content: `The converse Q → P reverses the roles of antecedent and consequent. If the original [implication](!/logic/propositional-logic/semantics/implication) says "if it rains then the ground is wet," the converse says "if the ground is wet then it rained."

`,
  contentAfterRule2: `

The converse is false when Q is true and P is false — the opposite falsifying case from the original.

A common logical error is confusing an implication with its converse: assuming that because P → Q is true, Q → P must also be true. The truth tables on this page show precisely why this reasoning fails. However, when both P → Q and Q → P hold, the result is the [biconditional](!/logic/truth-tables/biconditionals) P ↔ Q.

@academic[punchline:An implication runs one way only: knowing P → Q says nothing about Q → P.]@`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj5: {
      title: `¬P → Q: Negated Antecedent`,
      content: `
The [implication](!/logic/propositional-logic/semantics/implication) ¬P → Q reads "if not P then Q." By material implication, ¬P → Q ≡ ¬(¬P) ∨ Q ≡ P ∨ Q. So the negated-antecedent implication is equivalent to a simple disjunction.

This form appears in reasoning where the absence of one condition guarantees another. For example, "if I don&apos;t take the bus, I walk" expresses ¬P → Q where P = "take the bus" and Q = "walk."

The equivalence ¬P → Q ≡ P ∨ Q is useful in simplifying logical expressions and in converting between implicational and disjunctive normal forms.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj6: {
      title: `P → ¬Q: Negated Consequent`,
      content: `The [implication](!/logic/propositional-logic/semantics/implication) P → ¬Q reads "if P then not Q." By material implication, P → ¬Q ≡ ¬P ∨ ¬Q. This is the negation of the conjunction P ∧ Q by De Morgan&apos;s law: asserting P → ¬Q is the same as denying that P and Q are both true.

@academic[pitfall,aside:true,width:35%:Reading P → ¬Q as the negation of P → Q
Taking P → ¬Q to mean "P → Q is false" fails at P = F: there P → Q and P → ¬Q are both T, whatever Q is. The negation of P → Q is P ∧ ¬Q, true only at P = T, Q = F.
[Read more](!#pitfall-reading-p-q-as-the-negation-of-p-q)]@

This form expresses mutual exclusivity under a condition: if P holds, then Q cannot. It appears in mathematical proofs where establishing one property rules out another.

The truth table shows that P → ¬Q is false only when both P and Q are true — exactly the case the formula is designed to exclude.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj7: {
      title: `¬P → ¬Q: The Inverse`,
      content: `The inverse ¬P → ¬Q reads "if not P then not Q." By material implication, ¬P → ¬Q ≡ P ∨ ¬Q.

`,
  contentAfterRule3: `

However, the inverse is logically equivalent to the converse Q → P. This follows from the contrapositive relationship: the contrapositive of Q → P is ¬P → ¬Q, and contrapositives are always equivalent.

The inverse is false when P is false and Q is true. Confusing the inverse with the original implication is a common logical error called denying the antecedent: "P → Q is true and P is false, therefore Q is false" — this does not follow.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj8: {
      title: `¬Q → ¬P: The Contrapositive`,
      content: ``,
  contentAfterRule1: `

Their truth tables are identical: both are false only when P is true and Q is false (equivalently, when ¬Q is true and ¬P is false). So (P → Q) ↔ (¬Q → ¬P) is true in every row: it is a [tautology](!/logic/truth-tables/tautologies).

@academic[pitfall,aside:true,width:35%:Negating without reversing
Forming the contrapositive by negating both parts but keeping their order gives the inverse ¬P → ¬Q, which differs from P → Q at P = F, Q = T: P → Q is T, ¬P → ¬Q is F. The parts must also swap: ¬Q → ¬P.
[Read more](!#pitfall-negating-without-reversing)]@

The equivalence P → Q ≡ ¬Q → ¬P is one of the most used results in mathematical proof. Proof by contrapositive works by proving ¬Q → ¬P instead of P → Q directly, which is often easier when the negated forms are simpler to work with.

For example, to prove "if n² is even then n is even," it is simpler to prove the contrapositive: "if n is odd then n² is odd." The [truth table](!/logic/truth-tables) confirms that these two statements are logically identical.

@academic[punchline:A statement and its contrapositive are one claim in two forms, so prove whichever is easier.]@`,
      before: ``,
      after: ``,
      link: ``,
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary sets the six conditionals of the page side by side, in the order of their sections. Each row names a conditional with a line on how it relates to the original implication and a link to its section, gives the equivalent form the page states for it, and shows the single assignment of truth values that makes it false.

The original implication comes first, followed by the converse, the two forms with one negated part, the inverse and the contrapositive. The equivalent forms show which conditionals agree: the contrapositive matches the original, and the inverse matches the converse.`,
      before: ``,
      after: `Each of these conditionals is false in exactly one row, so the quickest check of a rewrite is to find that row and confirm the new form is false there and nowhere else. Two forms with the same false row are the same claim.`,
      link: '',
    },
    pitfalls: {
      title: `Common Pitfalls`,
      content: `Four slips account for many wrong answers when implications are evaluated, rewritten or used in proofs. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Each slip loses track of the one row that makes $P \\to Q$ false, $P = T$ and $Q = F$. A false hypothesis makes the conditional true, so $P \\to Q \\equiv \\neg P \\lor Q$; its negation is $P \\land \\neg Q$, not $P \\to \\neg Q$; and the contrapositive $\\neg Q \\to \\neg P$ both negates and reverses. Checking that a rewritten form is F in exactly that row catches each slip.`,
      link: ``,
    },
    faq: {
      title: `Implications FAQ`,
    },
  }

  // FAQ pass: cut "what is an implication" (h2 asks it verbatim), contrapositive
  // and inverse (symbol h2s whose first lines answer directly), and the P → ¬Q
  // question (no search demand). Kept converse and vacuous truth; invented the
  // two fallacy questions from content buried in obj4 and obj7.
  const faqQuestions = {
    obj1: {
      question: "What is the difference between an implication and its converse?",
      answer: "The converse of P → Q is Q → P — the antecedent and consequent switch places. The two are not logically equivalent: P → Q is false only when P is true and Q is false, while Q → P is false only when Q is true and P is false. When both hold together they combine into the biconditional P ↔ Q. Compare their tables in the [truth table generator](!/logic/truth-tables).",
      sectionId: "4"
    },
    obj2: {
      question: "Why is an implication true when the antecedent is false?",
      answer: "When P is false, P → Q is counted as vacuously true regardless of Q. An implication only promises something about cases where its premise holds; a false hypothesis cannot break that promise. For example, \"if it rains, I take an umbrella\" is not violated on a dry day. The convention keeps formal logic consistent.",
      sectionId: "1"
    },
    obj3: {
      question: "What is affirming the consequent?",
      answer: "Affirming the consequent is the fallacy of concluding P from P → Q and Q: \"if it rains the ground is wet; the ground is wet; therefore it rained.\" The reasoning fails because Q can be true for other reasons — a true implication says nothing about what follows when only its conclusion is known. It amounts to mistaking an implication for its converse.",
      sectionId: "4"
    },
    obj4: {
      question: "What is denying the antecedent?",
      answer: "Denying the antecedent is the fallacy of concluding ¬Q from P → Q and ¬P: \"if it rains the ground is wet; it did not rain; therefore the ground is dry.\" The conclusion does not follow — the ground could be wet from a sprinkler. The error treats an implication as if it were its inverse ¬P → ¬Q, which is not equivalent to it.",
      sectionId: "7"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Implications Truth Tables",
      "description": "Interactive truth tables for logical implications: material conditional P→Q, converse, inverse, contrapositive, and negated forms. Learn equivalences, fallacies, and proof strategies.",
      "url": "https://www.learnmathclass.com/logic/truth-tables/implications",
      "inLanguage": "en-US",
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Logical Implication Truth Tables"
      },
      "teaches": [
        "Material implication P → Q and its truth table",
        "Converse, inverse, and contrapositive relationships",
        "Contrapositive equivalence and proof by contrapositive",
        "Negated antecedent and negated consequent forms",
        "Common logical fallacies: affirming the consequent, denying the antecedent",
        "Equivalences between implications and disjunctions"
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
          "name": "Logic",
          "item": "https://www.learnmathclass.com/logic"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Truth Tables",
          "item": "https://www.learnmathclass.com/logic/truth-tables"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Implications Truth Tables",
          "item": "https://www.learnmathclass.com/logic/truth-tables/implications"
        }
      ]
    }
  }

  const sqP = { tl: [1, 3], tr: [5, 3], bl: [1, 1], br: [5, 1] };
  const sqLine = (a, b, c) => { const [x1, y1] = sqP[a], [x2, y2] = sqP[b]; if (x1 === x2) return { fn: (x) => Math.min(y1, y2) + (x - x1) * 1e6, from: x1, to: x1 + Math.abs(y1 - y2) / 1e6, ends: [null, null], color: c }; return { fn: (x) => y1 + (y2 - y1) * (x - x1) / (x2 - x1), from: Math.min(x1, x2), to: Math.max(x1, x2), ends: [null, null], color: c }; };
  const sqDot = (k, c) => ({ fn: () => sqP[k][1], from: sqP[k][0], to: sqP[k][0], ends: ['closed', 'closed'], color: c });
  const fpConditionalSquare = { kind: 'pieces', svgTitle: 'The four conditionals at the corners of a square: P to Q and its contrapositive not-Q to not-P are equivalent, and so are the converse Q to P and the inverse not-P to not-Q', xRange: [0.2, 6.6], yRange: [0.3, 3.9], xStep: 20, yStep: 20, xLetter: ' ', yLetter: ' ',
    pieces: [sqLine('tl', 'tr', 'g'), sqLine('tl', 'bl', 'g'), sqLine('bl', 'br', 'g'), sqLine('tr', 'br', 'g'), sqLine('tl', 'br', 'r'), sqLine('tr', 'bl', 'r'), sqDot('tl', 'f'), sqDot('tr', 'g'), sqDot('bl', 'g'), sqDot('br', 'f')],
    notes: [{ x: 1, y: 3, text: 'P → Q', pos: 'n', color: 'f' }, { x: 5, y: 3, text: 'Q → P', pos: 'n', color: 'g' }, { x: 1, y: 1, text: '¬P → ¬Q', pos: 's', color: 'g' }, { x: 5, y: 1, text: '¬Q → ¬P', pos: 's', color: 'f' },
      { x: 3, y: 3, text: 'converse', pos: 'n', color: 'g' }, { x: 3, y: 1, text: 'converse', pos: 's', color: 'g' }, { x: 1, y: 2, text: 'inverse', pos: 'e', color: 'g' }, { x: 5, y: 2, text: 'inverse', pos: 'w', color: 'g' },
      { x: 3, y: 3.55, text: 'diagonals: contrapositive pairs, ≡', pos: 'n', color: 'r' }],
    caption: 'Amber diagonals join equivalent forms; navy sides do not' };
  const demoUnits = {
    conditionalSquare: demoUnitFrame({
      svg: renderFunctionPlotV4(fpConditionalSquare),
      caption: 'The four related conditionals',
      text: 'Each corner is one conditional built from P and Q. The navy sides join forms that are not equivalent: the converse swaps the two sides of the arrow and the inverse negates both. The amber diagonals join contrapositives, which reverse and negate together: P &#8594; Q &#8801; &#172;Q &#8594; &#172;P, and the converse is likewise equivalent to the inverse. Compare all four columns on the',
      href: '/logic/truth-tables',
      linkText: 'truth table calculator',
    }),
  };

  const conditionalFormTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Three relatives of a conditional',
    preface: 'Reversing or negating the parts of $P \\to Q$ gives three new conditionals. Only one of them says the same thing.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Only the contrapositive is safe',
    conclusion: 'The contrapositive is logically equivalent to the original, which is why proof by contrapositive works. The converse and the inverse are not.',
    root: { name: 'P → Q', sub: 'the original conditional' },
    children: [
      { id: 'conv', name: 'Converse', symbol: '$Q \\to P$', items: [ { label: 'Does', text: 'reverses the direction' } ], flag: true, warn: 'not equivalent' },
      { id: 'inv', name: 'Inverse', symbol: '$\\neg P \\to \\neg Q$', items: [ { label: 'Does', text: 'negates both parts' } ], flag: true, warn: 'not equivalent' },
      { id: 'contra', name: 'Contrapositive', symbol: '$\\neg Q \\to \\neg P$', items: [ { label: 'Does', text: 'reverses and negates' }, { label: 'Status', text: 'equivalent to $P \\to Q$' } ] },
    ],
    legend: [{ label: 'equivalent' }, { label: 'not equivalent', tone: 'warn' }],
  };

  // BeforeAfter (obj8): the section's proof example rewritten as its contrapositive
  const contrapositiveBeforeAfter = {
    header: {
      kicker: 'The contrapositive',
      title: 'One claim in two forms',
      lede: 'A statement and its contrapositive are one claim in two forms, so prove whichever is easier.',
    },
    before: {
      form: 'Statement P → Q',
      expr: 'If n² is even, then n is even',
      meta: 'The statement to prove',
    },
    after: {
      form: 'Contrapositive ¬Q → ¬P',
      expr: 'If n is odd, then n² is odd',
      meta: 'Simpler to prove: the negated forms are easier to work with',
    },
    operation: {
      name: 'Take the contrapositive',
      desc: 'negate both parts and swap them',
      detailsLabel: 'Swap, not just negate',
      detailsTitle: '',
      details: 'Negating both parts but keeping their order gives the inverse ¬P → ¬Q, which differs from P → Q at P = F, Q = T. The parts must also swap: ¬Q → ¬P.',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'Both parts were negated, and the condition and the conclusion traded places.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The claim: P → Q ≡ ¬Q → ¬P, with identical truth tables.' },
    ],
  };

  // MistakeFix batch 11, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'making-p-q-false-when-p-is-false', name: `Making P → Q false when P is false`, errorAt: 0,
        what: `When the antecedent is false, the conditional is felt to have "not happened", and it is marked F. The column that results is not the column of P → Q.`,
        wrong: [`Take the rows (P, Q) = (T, T), (T, F), (F, T), (F, F). Mark P → Q as T and F in the first two rows, then F in the row (F, T) because P did not happen, and T in the row (F, F) because both parts agree. The column T, F, F, T is the column of the biconditional P ↔ Q.`],
        right: [`P → Q ≡ ¬P ∨ Q. In the row (F, T), ¬P is T, so ¬P ∨ Q is T. In the row (F, F), ¬P is again T, so ¬P ∨ Q is T. The column is T, F, T, T, with a single F at P = T, Q = F.`],
        why: `In everyday speech "if" is often heard as "if and only if". "If you finish your homework, you can go out" suggests that otherwise you cannot, and that extra promise is read into P → Q.`,
        check: `A conditional is F only when the hypothesis holds and the conclusion fails. Count the F entries in the column: P → Q has exactly one.` },
      { id: 'negating-q-instead-of-p', name: `Negating Q instead of P`, errorAt: 0,
        what: `When P → Q is turned into a disjunction, the negation is put on the consequent instead of the antecedent, giving P ∨ ¬Q. That formula has a different truth table.`,
        wrong: [`P → Q ≡ P ∨ ¬Q. At P = F, Q = T this gives F ∨ F, which is F.`],
        right: [`P → Q ≡ ¬P ∨ Q. At P = F, Q = T this gives T ∨ T, which is T, matching P → Q, which is T because its antecedent is false. The formula P ∨ ¬Q is ¬Q ∨ P, the disjunction form of the converse Q → P.`],
        why: `The pattern "one part negated, joined by or" is remembered without the detail of which part carries the negation.`,
        check: `The disjunction must be F only at P = T, Q = F. There ¬P ∨ Q gives F ∨ F, which is F, while P ∨ ¬Q gives T ∨ T, which is T, so P ∨ ¬Q fails the test.` },
      { id: 'reading-p-q-as-the-negation-of-p-q', name: `Reading P → ¬Q as the negation of P → Q`, errorAt: 0,
        what: `To say that "if P then Q" is false, the negation is moved onto the consequent and the arrow is kept. The result, P → ¬Q, is another implication, and like P → Q it is true in every row where P is false.`,
        wrong: [`¬(P → Q) ≡ P → ¬Q, so the denial of "if it rains, the ground is wet" would be "if it rains, the ground is not wet".`],
        right: [`¬(P → Q) ≡ ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q. At P = F, Q = T, the formula P → Q is T, so its negation must be F. P ∧ ¬Q is F there, but P → ¬Q is F → F, which is T. The denial is "it rains and the ground is not wet".`],
        why: `In speech, "it is not true that if it rains the ground is wet" sounds like a claim about what happens when it rains, so the "if" is kept.`,
        check: `A formula and its negation have opposite values in every row. P → Q and P → ¬Q are both T in the two rows with P = F, so neither is the negation of the other.` },
      { id: 'negating-without-reversing', name: `Negating without reversing`, errorAt: 0,
        what: `To form the contrapositive of P → Q, both parts are negated but left in their original order, giving ¬P → ¬Q. That is the inverse, which is not equivalent to P → Q.`,
        wrong: [`With P = "n² is even" and Q = "n is even", the contrapositive is written as "if n² is odd then n is odd", which is ¬P → ¬Q. Proving it proves the inverse, and so the converse "if n is even then n² is even", not the original statement.`],
        right: [`Negate and swap: ¬Q → ¬P, "if n is odd then n² is odd". For (P, Q) = (T, T), (T, F), (F, T), (F, F), the formula ¬Q → ¬P takes the values T, F, T, T, the same as P → Q. The inverse ¬P → ¬Q takes T, T, F, T: at P = F, Q = T it is T → F, which is F, while P → Q is T.`],
        why: `"negate" is remembered and "reverse" is forgotten. The inverse also looks closer to the original, with the parts still in their familiar places.`,
        check: `The contrapositive must be F in the same row as the original, P = T, Q = F. There ¬Q → ¬P is T → F, which is F, as required; ¬P → ¬Q is F → T, which is T, so it is not the contrapositive.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Conditional', kind: 'name' },
      { key: 'formula', label: 'Equivalent form', kind: 'formula' },
      { key: 'fails', label: 'False only when' },
    ],
    rows: [
      { name: 'Material implication', formula: '$P \\to Q \\equiv \\neg P \\lor Q$', fails: '$P = T$, $Q = F$',
        sub: 'The defining equivalence of [material implication](!#3): true whenever $P$ is false or $Q$ is true.' },
      { name: 'Converse', formula: '$Q \\to P \\equiv P \\lor \\neg Q$', fails: '$P = F$, $Q = T$',
        sub: 'Swaps the two parts, so it is not equivalent to $P \\to Q$, as [the converse](!#4) shows.' },
      { name: 'Negated antecedent', formula: '$\\neg P \\to Q \\equiv P \\lor Q$', fails: '$P = F$, $Q = F$',
        sub: 'By material implication, the [negated antecedent](!#5) form is a plain disjunction.' },
      { name: 'Negated consequent', formula: '$P \\to \\neg Q \\equiv \\neg P \\lor \\neg Q$', fails: '$P = T$, $Q = T$',
        sub: "By De Morgan's law it denies that $P$ and $Q$ are both true, as [the negated consequent](!#6) explains." },
      { name: 'Inverse', formula: '$\\neg P \\to \\neg Q \\equiv P \\lor \\neg Q$', fails: '$P = F$, $Q = T$',
        sub: 'Equivalent to the converse $Q \\to P$ but not to $P \\to Q$, as [the inverse](!#7) shows.' },
      { name: 'Contrapositive', formula: '$\\neg Q \\to \\neg P \\equiv P \\to Q$', fails: '$P = T$, $Q = F$',
        sub: 'Negates and swaps both parts; [the contrapositive](!#8) is the one form that agrees with $P \\to Q$.' },
    ],
  };

  return {
    props: {
      pageTheorems,
    formulaSummaryData,
    pitfallData,
    conditionalFormTree,
    contrapositiveBeforeAfter,
      demoUnits,
      keyWords,
      implicationExplanations,
      menuItems,
      sectionsContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Implication Truth Tables: P→Q & Forms | Learn Math Class",
        description: "Interactive truth tables for logical implications: material conditional P→Q, converse, inverse, contrapositive, and negated forms. Learn equivalences, fallacies, and proof strategies.",
        keywords: keyWords.join(", "),
        url: "/logic/truth-tables/implications",
        name: "Implications Truth Tables"
      },
    }
  }
}