import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import RuleTruthTable from '@/app/components/page-components/rules/pictures/TruthTable'
import Head from 'next/head'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import TruthTable from '@/app/components/logic-calculator/truth-tables/TruthTable'
import '../../../pages.css'
import VerticalButtonGroup from '@/app/components/vertical-buttons/VerticalButtonGroup'

import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "A contradiction is a formula that is false in every row of its truth table. The page shows the law of non-contradiction P ∧ ¬P and ten more contradiction patterns as interactive truth tables, from inconsistent implications to conflicting equivalences, and explains their role in proof by contradiction.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="62" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><rect x="10.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="20.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">p</text><rect x="30.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="40.0" y="14" font-family="Georgia,serif" font-size="5.6" fill="#ffffff" text-anchor="middle" font-weight="700">&#172;p</text><rect x="50.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="60.0" y="14" font-family="Georgia,serif" font-size="5.6" fill="#ffffff" text-anchor="middle" font-weight="700">p&#8743;&#172;p</text><rect x="10.0" y="17.0" width="20.0" height="25.5" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="32.15" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="17.0" width="20.0" height="25.5" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="32.15" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="17.0" width="20.0" height="25.5" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="32.15" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="42.5" width="20.0" height="25.5" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="57.65" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="42.5" width="20.0" height="25.5" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="57.65" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="42.5" width="20.0" height="25.5" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="57.65" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">always false</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Check whether a formula is a contradiction", href: "/logic/methods/contradiction-check", desc: "Show a formula is false in every row with a truth table, or reduce it with the laws to a clash of the form $A \\land \\neg A$.", level: "composite", here: "#1" },
    ] },
    { title: "More logic methods", items: [
      { skill: "Check whether a formula is a tautology", href: "/logic/methods/tautology-check", desc: "Show a formula is true in every row: build its truth table, or assume one row makes it false and reach a clash.", level: "composite" },
      { skill: "Build a truth table", href: "/logic/methods/truth-table", desc: "List all $2^n$ rows, add one column per subformula from the inside out, and fill each column with the rule of its connective.", level: "composite" },
      { skill: "Simplify a logical expression", href: "/logic/methods/simplify-propositions", desc: "Remove arrows, push negations onto letters, then factor and collapse with the complement, identity and absorption laws.", level: "composite" },
    ] },
  ],
  hub: { href: "/logic/methods", label: "All logic methods" },
};

const THEOREM_COMPONENTS = { TruthTable: RuleTruthTable }

export default function ContradictionsTruthTablesPage({ pageTheorems,  proofStepsData, pitfallData, keyWords, contradictionExplanations, menuItems, seoData, faqQuestions, schemas, sectionsContent, deniedDisjunctionBeforeAfter, negatedImplicationSteps }) {

    const contradictionOperators = {
        'P ∧ ¬P': { 
          symbol: 'P ∧ ¬P', 
          func: (a) => a && !a,
          variables: 1,
          subExpressions: [
            { symbol: '¬P', func: (a) => !a }
          ]
        },
        '(P → Q) ∧ (P → ¬Q) ∧ P': { 
          symbol: '(P → Q) ∧ (P → ¬Q) ∧ P', 
          func: (a, b) => (!a || b) && (!a || !b) && a,
          variables: 2,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: 'P → ¬Q', func: (a, b) => !a || !b },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '(P → Q) ∧ (P → ¬Q)', func: (a, b) => (!a || b) && (!a || !b) }
          ]
        },
        '(P ∨ Q) ∧ ¬P ∧ ¬Q': { 
          symbol: '(P ∨ Q) ∧ ¬P ∧ ¬Q', 
          func: (a, b) => (a || b) && !a && !b,
          variables: 2,
          subExpressions: [
            { symbol: 'P ∨ Q', func: (a, b) => a || b },
            { symbol: '¬P', func: (a, b) => !a },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '¬P ∧ ¬Q', func: (a, b) => !a && !b }
          ]
        },
        'P ↔ ¬P': { 
          symbol: 'P ↔ ¬P', 
          func: (a) => a === !a,
          variables: 1,
          subExpressions: [
            { symbol: '¬P', func: (a) => !a }
          ]
        },
        '(P ∧ Q) ∧ (¬P ∨ ¬Q)': { 
          symbol: '(P ∧ Q) ∧ (¬P ∨ ¬Q)', 
          func: (a, b) => (a && b) && (!a || !b),
          variables: 2,
          subExpressions: [
            { symbol: 'P ∧ Q', func: (a, b) => a && b },
            { symbol: '¬P', func: (a, b) => !a },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '¬P ∨ ¬Q', func: (a, b) => !a || !b }
          ]
        },
        '(P → Q) ∧ (Q → R) ∧ P ∧ ¬R': { 
          symbol: '(P → Q) ∧ (Q → R) ∧ P ∧ ¬R', 
          func: (a, b, c) => (!a || b) && (!b || c) && a && !c,
          variables: 3,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b, c) => !a || b },
            { symbol: 'Q → R', func: (a, b, c) => !b || c },
            { symbol: '¬R', func: (a, b, c) => !c },
            { symbol: '(P → Q) ∧ (Q → R)', func: (a, b, c) => (!a || b) && (!b || c) }
          ]
        },
        '(P → Q) ∧ (Q → R) ∧ ¬R ∧ P': { 
          symbol: '(P → Q) ∧ (Q → R) ∧ ¬R ∧ P', 
          func: (a, b, c) => (!a || b) && (!b || c) && !c && a,
          variables: 3,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b, c) => !a || b },
            { symbol: 'Q → R', func: (a, b, c) => !b || c },
            { symbol: '¬R', func: (a, b, c) => !c },
            { symbol: '(P → Q) ∧ (Q → R)', func: (a, b, c) => (!a || b) && (!b || c) }
          ]
        },
        '(P ↔ Q) ∧ (P ↔ ¬Q)': { 
          symbol: '(P ↔ Q) ∧ (P ↔ ¬Q)', 
          func: (a, b) => (a === b) && (a === !b),
          variables: 2,
          subExpressions: [
            { symbol: 'P ↔ Q', func: (a, b) => a === b },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: 'P ↔ ¬Q', func: (a, b) => a === !b }
          ]
        },
        '(P ∧ Q) ∧ (P ∧ ¬Q)': { 
          symbol: '(P ∧ Q) ∧ (P ∧ ¬Q)', 
          func: (a, b) => (a && b) && (a && !b),
          variables: 2,
          subExpressions: [
            { symbol: 'P ∧ Q', func: (a, b) => a && b },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: 'P ∧ ¬Q', func: (a, b) => a && !b }
          ]
        },
        '(¬(P → Q)) ∧ (P ∧ Q)': { 
          symbol: '(¬(P → Q)) ∧ (P ∧ Q)', 
          func: (a, b) => !((!a || b)) && (a && b),
          variables: 2,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: '¬(P → Q)', func: (a, b) => !((!a || b)) },
            { symbol: 'P ∧ Q', func: (a, b) => a && b }
          ]
        }
      };

    const genericSections = [
      {
        id: '1',
        title: sectionsContent.obj1.title,
        link: sectionsContent.obj1.link,
        content: [
          sectionsContent.obj1.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to check whether a formula is a contradiction](!/logic/methods/contradiction-check) →@`]
      },
      {
        id: '2',
        title: sectionsContent.obj2.title,
        link: sectionsContent.obj2.link,
        content: [
          sectionsContent.obj2.content,
          <Theorem key={'thm-principle-of-explosion'} id="principle-of-explosion" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
        ]
      },
      {
        id: '3',
        title: sectionsContent.obj3.title,
        link: sectionsContent.obj3.link,
        content: [
          sectionsContent.obj3.content,
          <Theorem key={'thm-non-contradiction'} id="non-contradiction" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
      },
      {
        id: '4',
        title: sectionsContent.obj4.title,
        link: sectionsContent.obj4.link,
        content: [
          sectionsContent.obj4.content,
        ]
      },
      {
        id: '5',
        title: sectionsContent.obj5.title,
        link: sectionsContent.obj5.link,
        content: [
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'obj5-diagram'}
            id="denied-disjunction-before-after"
            title="(P ∨ Q) ∧ ¬P ∧ ¬Q reduced to X ∧ ¬X"
            source="/logic/truth-tables/contradictions"
            before={"The section's formula in its two forms. Compare which one shows the contradiction at a glance."}
            after={"Because De Morgan's law is an equivalence, the two formulas agree in every row of the truth table, so the verdict for X ∧ ¬X carries over: the original formula is a contradiction too."}
          >
            <BeforeAfter
              data={deniedDisjunctionBeforeAfter}
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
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
        ]
      },
      {
        id: '8',
        title: sectionsContent.obj8.title,
        link: sectionsContent.obj8.link,
        content: [
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'proof-steps-broken-implication-chain-contradiction-proof'}
            id="broken-implication-chain-contradiction-proof"
            title="Following the cascade to a clash"
            source="/logic/truth-tables/contradictions"
            related={false}
            before={"The cascade above, one forced value per line, starting from the letter the formula asserts."}
            after={"Each arrow pushes the truth one link further, until it reaches the letter the formula denies."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj8.afterProof,
        ]
      },
      {
        id: '9',
        title: sectionsContent.obj9.title,
        link: sectionsContent.obj9.link,
        content: [
          sectionsContent.obj9.content,
        ]
      },
      {
        id: '10',
        title: sectionsContent.obj10.title,
        link: sectionsContent.obj10.link,
        content: [
          sectionsContent.obj10.content,
        ]
      },
      {
        id: '11',
        title: sectionsContent.obj11.title,
        link: sectionsContent.obj11.link,
        content: [
          sectionsContent.obj11.content,
        ]
      },
      {
        id: '12',
        title: sectionsContent.obj12.title,
        link: sectionsContent.obj12.link,
        content: [
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-diagram'}
            id="negated-implication-steps"
            title="(¬(P → Q)) ∧ (P ∧ Q) reduced to ⊥"
            source="/logic/truth-tables/contradictions"
            before={"The section's reduction, one equivalence at a time. Watch Q meet ¬Q."}
            after={"Every step is an equivalence, so the original formula is false in every row: it is unsatisfiable. The P that survives the regrouping makes no difference once it is conjoined with ⊥."}
          >
            <BeforeAfter
              data={negatedImplicationSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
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
            id="contradiction-pitfalls"
            title="Common pitfalls with contradictions"
            source="/logic/truth-tables/contradictions"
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Contradictions Truth Tables</h1> 

      <br/>
      <div style={{display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0px', alignItems: 'start', paddingTop: '30px'}}>
        <div style={{marginTop: '40px'}}>
          <VerticalButtonGroup items={menuItems} width="200px" />
        </div>
        <TruthTable operators={contradictionOperators} explanations={contradictionExplanations}/>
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
  const { pageTheorems } = await getPageRuleData('/logic/truth-tables/contradictions')
  const keyWords = [
    'contradiction truth table',
    'logical contradiction',
    'P and not P',
    'unsatisfiable formula',
    'contradiction examples logic',
    'law of non-contradiction',
    'contradictory propositions',
    'always false formula',
    'inconsistent premises logic',
    'contradiction proof',
    'propositional logic contradiction',
    'self-contradictory statement',
    'contradiction vs tautology',
    'logical impossibility'
  ]

  const menuItems = [
    {
      title: "Basic Propositions",
      link: "/logic/truth-tables"
    },
    {
      title: "Implications",
      link: "/logic/truth-tables/implications"
    },
    {
      title: "Biconditionals",
      link: "/logic/truth-tables/biconditionals"
    },
    {
      title: "Tautologies",
      link: "/logic/truth-tables/tautologies"
    },
  ]

  const contradictionExplanations = {
    'P ∧ ¬P': {
      text: "This represents the simplest [contradiction](!/logic/propositional-logic/semantics/contradiction) in logic: a proposition and its negation cannot both be true simultaneously. This form is sometimes called the law of non-contradiction and is a fundamental principle in classical logic. No matter what truth value is assigned to P, the formula evaluates to false because a statement cannot be both true and false at the same time.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#3" }
      ]
    },
    '(P → Q) ∧ (P → ¬Q) ∧ P': {
      text: "This formula creates a [contradiction](!/logic/propositional-logic/semantics/contradiction) by asserting that P implies both Q and not-Q, while also asserting that P is true. When P is true, the implications force Q to be both true and false simultaneously, which is impossible. This contradiction demonstrates how inconsistent premises lead to logical impossibility.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#4" }
      ]
    },
    '(P ∨ Q) ∧ ¬P ∧ ¬Q': {
      text: "This [contradiction](!/logic/propositional-logic/semantics/contradiction) asserts that either P or Q must be true (through the disjunction P∨Q), while simultaneously claiming that both P and Q are false (through the conjunctions with ¬P and ¬Q). These claims directly contradict each other, making the entire formula unsatisfiable under any assignment of truth values.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#5" }
      ]
    },
    'P ↔ ¬P': {
      text: "This formula states that P has the same truth value as its own negation, which is impossible. For the biconditional to be true, P and ¬P would need to have the same truth value. However, P and ¬P always have opposite truth values by definition, making this formula a [contradiction](!/logic/propositional-logic/semantics/contradiction) in all possible interpretations.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#6" }
      ]
    },
    '(P ∧ Q) ∧ (¬P ∨ ¬Q)': {
      text: "This [contradiction](!/logic/propositional-logic/semantics/contradiction) first asserts that both P and Q are true, then claims that at least one of them is false. These claims are mutually exclusive. The formula can be rewritten using De Morgan's laws to show that it's equivalent to claiming that P∧Q∧¬(P∧Q), which is clearly contradictory.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#7" }
      ]
    },
    '(P → Q) ∧ (Q → R) ∧ P ∧ ¬R': {
      text: "This formula creates a [contradiction](!/logic/propositional-logic/semantics/contradiction) through a chain of implications. It states that P implies Q, and Q implies R, while asserting that P is true and R is false. Following the chain: if P is true, then Q must be true; if Q is true, then R must be true. But the formula also claims R is false, creating an irreconcilable contradiction.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#8" }
      ]
    },
    '(P → Q) ∧ (Q → R) ∧ ¬R ∧ P': {
      text: "Similar to the previous [contradiction](!/logic/propositional-logic/semantics/contradiction), this formula establishes a chain of implications from P to R, while simultaneously asserting that P is true and R is false. The chain of implications forces R to be true when P is true, directly contradicting the claim that R is false.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#9" }
      ]
    },
    '(P ↔ Q) ∧ (P ↔ ¬Q)': {
      text: "This [contradiction](!/logic/propositional-logic/semantics/contradiction) asserts that P is logically equivalent to both Q and not-Q. This would require Q and not-Q to have the same truth value, which is impossible. The formula forces P to simultaneously equal both a statement and its negation, creating an irreconcilable logical conflict.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#10" }
      ]
    },
    '(P ∧ Q) ∧ (P ∧ ¬Q)': {
      text: "This formula directly contradicts itself by claiming that Q is both true and false while P is true. The first conjunction asserts that P and Q are both true, while the second conjunction claims that P is true and Q is false. Since Q cannot be simultaneously true and false, this formula is a [contradiction](!/logic/propositional-logic/semantics/contradiction).",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#11" }
      ]
    },
    '(¬(P → Q)) ∧ (P ∧ Q)': {
      text: "This [contradiction](!/logic/propositional-logic/semantics/contradiction) arises from the definition of material implication. The negation of (P→Q) is true only when P is true and Q is false. However, the second part of the formula asserts that both P and Q are true. These conditions cannot be satisfied simultaneously, making the formula a contradiction.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/contradictions#12" }
      ]
    }
  };

  const sectionsContent = {
    obj1: {
      title: `What Is a Contradiction?`,
      content: `A [contradiction](!/logic/propositional-logic/semantics/contradiction) is a compound proposition that is false under every possible assignment of truth values to its variables. No matter what combination of true and false you assign, the formula always evaluates to false. In a truth table, the final column contains only F values.

@academic[pitfall,aside:true,width:35%:Calling a contingent formula a contradiction
Seeing an F in the column of P → Q and calling it a contradiction stops too early: P → Q is F only at P = T, Q = F and T in the other three rows. A contradiction is F in every row; P → Q is contingent.
[Read more](!#pitfall-calling-a-contingent-formula-a-contradiction)]@

Contradictions are also called unsatisfiable formulas — there is no interpretation that makes them true. They are the logical opposite of [tautologies](!/logic/propositional-logic/semantics/tautology): the negation of a contradiction is a tautology, and the negation of a tautology is a contradiction.

The simplest contradiction is P ∧ ¬P — a proposition and its negation conjoined. This expresses the law of non-contradiction, one of the three classical laws of thought. More complex contradictions arise from inconsistent sets of premises, broken implication chains, and conflicting equivalences.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj2: {
      title: `Contradictions in Proofs and Reasoning`,
      content: `
Contradictions are not just logical curiosities — they are a powerful proof tool. Proof by [contradiction](!/logic/propositional-logic/semantics/contradiction) (reductio ad absurdum) works by assuming the negation of the desired conclusion and showing that this assumption leads to a contradiction. Since contradictions cannot be true, the assumption must be false, and the original statement must be true.

Contradictions also serve as a diagnostic tool for consistency. If a set of premises conjoined produces a contradiction, the premises are mutually inconsistent — they cannot all be true simultaneously. Identifying the source of the contradiction reveals which premises conflict.

`,
  contentAfterRule1: `

This makes contradictions maximally dangerous in a logical system: a single contradiction makes the entire system trivially provable and therefore useless.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj3: {
      title: `P ∧ ¬P: The Law of Non-Contradiction`,
      content: `P ∧ ¬P is the simplest possible [contradiction](!/logic/propositional-logic/semantics/contradiction): it asserts that a proposition P is both true and false at the same time. The truth table has only two rows, and both evaluate to false.

When P is true, ¬P is false, so the conjunction is false. When P is false, ¬P is true, but P itself is false, so the conjunction is again false. There is no escape — the formula is unsatisfiable.

The law of non-contradiction (that P ∧ ¬P is always false) is one of the foundational principles of classical logic. Together with the law of excluded middle (P ∨ ¬P is always true) and the law of identity, it forms the three classical laws of thought attributed to Aristotle.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj4: {
      title: `(P → Q) ∧ (P → ¬Q) ∧ P: Inconsistent Implications`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) arises from asserting three mutually inconsistent claims: P implies Q, P implies ¬Q, and P is true.

@academic[pitfall,aside:true,width:35%:Treating P → Q and P → ¬Q as contradictory
Taking P → Q and P → ¬Q to contradict each other overlooks the rows with P = F, where both are T. Together they are equivalent to ¬P, not to a contradiction; the formula here is always F only because it also asserts P.
[Read more](!#pitfall-treating-p-q-and-p-q-as-contradictory)]@

When P is true, the first [implication](!/logic/propositional-logic/semantics/implication) forces Q to be true. But the second implication forces Q to be false. Q cannot be both true and false, so no truth assignment satisfies all three conjuncts.

When P is false, both implications are vacuously true, but the third conjunct (P itself) is false, making the whole conjunction false. Either way, the formula is false.

This pattern illustrates a general principle: if a set of premises forces a variable to take contradictory values, the premises are inconsistent.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj5: {
      title: `(P ∨ Q) ∧ ¬P ∧ ¬Q: Denied Disjunction`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) asserts a disjunction (at least one of P or Q is true) while simultaneously denying both disjuncts (P is false and Q is false).

The disjunction P ∨ Q requires at least one of its components to be true. But ¬P and ¬Q together assert that both are false. These requirements are mutually exclusive — if both P and Q are false, the disjunction P ∨ Q is false, contradicting the first conjunct.

By De Morgan&apos;s law, ¬P ∧ ¬Q is equivalent to ¬(P ∨ Q). So the formula reduces to (P ∨ Q) ∧ ¬(P ∨ Q), which is the basic contradiction pattern X ∧ ¬X.

@academic[pitfall,aside:true,width:35%:Keeping the connective in De Morgan's law
Rewriting ¬P ∧ ¬Q as ¬(P ∧ Q) turns the formula into (P ∨ Q) ∧ ¬(P ∧ Q), which is T at P = T, Q = F, so it is not a contradiction. De Morgan's law flips the connective: ¬P ∧ ¬Q ≡ ¬(P ∨ Q).
[Read more](!#pitfall-keeping-the-connective-in-de-morgan-s-law)]@

Reducing a formula to the pattern X ∧ ¬X is a quick way to recognise a contradiction without writing out the whole truth table. Each step of the reduction has to be an equivalence, so that the new formula agrees with the old one in every row. Only then does the verdict for X ∧ ¬X carry over to the formula the reduction started from.

@academic[punchline:Reach X ∧ ¬X through equivalences alone, and the contradiction is proved without writing a single row.]@`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj6: {
      title: `P ↔ ¬P: Self-Contradictory Equivalence`,
      content: `The [biconditional](!/logic/truth-tables/biconditionals) P ↔ ¬P asserts that P and its negation have the same truth value. But by definition, P and ¬P always have opposite truth values — when one is true, the other is false.

When P is true, ¬P is false, and the biconditional T ↔ F evaluates to false. When P is false, ¬P is true, and F ↔ T evaluates to false. Both rows are false — this is a [contradiction](!/logic/propositional-logic/semantics/contradiction).

Compare this with the tautology P ↔ ¬¬P (double negation), where the two sides always agree. Here the two sides always disagree, producing the opposite result.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj7: {
      title: `(P ∧ Q) ∧ (¬P ∨ ¬Q): Conjunction Meets De Morgan`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) asserts that both P and Q are true (via P ∧ Q) while also asserting that at least one of them is false (via ¬P ∨ ¬Q).

By De Morgan&apos;s law, ¬P ∨ ¬Q is equivalent to ¬(P ∧ Q). So the formula is equivalent to (P ∧ Q) ∧ ¬(P ∧ Q) — the basic contradiction pattern X ∧ ¬X where X = P ∧ Q.

The truth table has four rows, and the result is false in all of them. In the only row where P ∧ Q is true (T, T), ¬P ∨ ¬Q is false. In all other rows, P ∧ Q is already false.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj8: {
      title: `(P → Q) ∧ (Q → R) ∧ P ∧ ¬R: Broken Implication Chain`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) constructs a chain of [implications](!/logic/propositional-logic/semantics/implication) (P → Q → R) while asserting the start of the chain (P is true) and denying its end (R is false).


The chain forces a cascade: P is true, so Q must be true (by P → Q). Q is true, so R must be true (by Q → R). But the formula also asserts ¬R — R is false. This is irreconcilable.`,
      afterProof: `The truth table has eight rows (three variables), and all evaluate to false. This pattern generalizes: any implication chain P → Q₁ → Q₂ → ··· → Qₙ combined with P ∧ ¬Qₙ is a contradiction, because the chain forces Qₙ to be true while ¬Qₙ asserts it is false.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj9: {
      title: `(P → Q) ∧ (Q → R) ∧ ¬R ∧ P: Reordered Chain Contradiction`,
      content: `This formula is logically identical to the previous one — the conjuncts ¬R and P are simply reordered. Conjunction is commutative: the order of conjuncts does not affect the truth value.

The [contradiction](!/logic/propositional-logic/semantics/contradiction) arises for exactly the same reason: the implication chain P → Q → R forces R to be true when P is true, but ¬R asserts R is false. Both formulas are included to illustrate that reordering conjuncts does not resolve inconsistency.

In practice, recognizing that two seemingly different formulas are logically equivalent (differing only in conjunct order) is an important skill in logical analysis and proof checking.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj10: {
      title: `(P ↔ Q) ∧ (P ↔ ¬Q): Conflicting Equivalences`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) asserts that P is equivalent to Q and also equivalent to ¬Q. If P ↔ Q holds, then P and Q have the same truth value. If P ↔ ¬Q also holds, then P and ¬Q have the same truth value. But Q and ¬Q always differ, so P cannot match both.

When P and Q are both true: P ↔ Q is true, but P ↔ ¬Q becomes T ↔ F = false. When P is true and Q is false: P ↔ Q becomes T ↔ F = false. Every row fails at least one [biconditional](!/logic/truth-tables/biconditionals).

This pattern generalizes: asserting equivalence with both a proposition and its negation is always contradictory.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj11: {
      title: `(P ∧ Q) ∧ (P ∧ ¬Q): Asserting Q and ¬Q`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) directly asserts Q and ¬Q simultaneously (under the assumption that P is true). The first conjunct says P and Q are both true. The second says P is true and Q is false.

Extracting Q from the first conjunct and ¬Q from the second gives Q ∧ ¬Q — the basic contradiction. The presence of P in both conjuncts is a red herring; the real conflict is between Q and ¬Q.

The formula can be rewritten as P ∧ (Q ∧ ¬Q) by factoring out P. Since Q ∧ ¬Q is always false, the entire conjunction is always false regardless of P.

@academic[punchline:One contradiction inside a conjunction sinks the whole conjunction, whatever else is conjoined beside it.]@`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj12: {
      title: `(¬(P → Q)) ∧ (P ∧ Q): Negated Implication Conflict`,
      content: `This [contradiction](!/logic/propositional-logic/semantics/contradiction) exploits the definition of material [implication](!/logic/propositional-logic/semantics/implication). The negation ¬(P → Q) is true only when P is true and Q is false (since P → Q ≡ ¬P ∨ Q, its negation is P ∧ ¬Q).

@academic[pitfall,aside:true,width:35%:Negating an implication into an implication
Writing ¬(P → Q) as P → ¬Q fails at P = F, Q = T: there ¬(P → Q) is F but P → ¬Q is T. The negation is a conjunction, ¬(P → Q) ≡ P ∧ ¬Q.
[Read more](!#pitfall-negating-an-implication-into-an-implication)]@

But the second conjunct P ∧ Q asserts that both P and Q are true. The first conjunct requires Q to be false; the second requires Q to be true. These conditions are mutually exclusive.

The formula reduces to (P ∧ ¬Q) ∧ (P ∧ Q) = P ∧ (¬Q ∧ Q) = P ∧ ⊥ = ⊥, where ⊥ is the symbol for the proposition that is false outright — the mirror of ⊤, and the reason anything conjoined with it collapses. The mark is set out in [contradiction notation](!/logic/propositional-logic/semantics/contradiction#notation). The conflict between Q and ¬Q makes the formula unsatisfiable.`,
      before: ``,
      after: ``,
      link: ``,
    },
    pitfalls: {
      title: `Common Pitfalls`,
      content: `Four slips account for many wrong answers when formulas are tested for contradiction. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Each slip calls a formula always false too soon, or rewrites it into a different formula. A contradiction has no T in its final column, so one F row only shows that the formula is not a tautology; $(P \\to Q) \\land (P \\to \\neg Q)$ is T whenever $P$ is F; De Morgan's law turns $\\neg P \\land \\neg Q$ into $\\neg(P \\lor Q)$; and the negation of $P \\to Q$ is $P \\land \\neg Q$. Reading the whole final column, or testing the rows where $P$ is F, catches each slip.`,
      link: ``,
    },
    faq: {
      title: `Contradictions FAQ`,
    },
  }

  // FAQ pass: cut "what is a contradiction" and "law of non-contradiction"
  // (case A — own h2s answer them), "how are contradictions used in proofs"
  // (obj2 heading + opening answers it; the semantics/contradiction page owns
  // proof by contradiction) and the P ↔ ¬P question (no search demand).
  // Kept four rewritten; invented the explosion question from obj2's buried
  // third paragraph.
  const faqQuestions = {
    obj1: {
      question: "How do you identify a contradiction in a truth table?",
      answer: "A formula is a contradiction if the final column of its truth table contains only false values — every row, without exception. One false row among true ones only makes the formula contingent, not contradictory. Build the table for any candidate formula in the [truth table generator](!/logic/truth-tables) and inspect the final column.",
      sectionId: "1"
    },
    obj2: {
      question: "What is the difference between a contradiction and a tautology?",
      answer: "A tautology is true under every truth assignment; a contradiction is false under every truth assignment. In a truth table, a tautology's final column contains only T values and a contradiction's only F values. The two are exact opposites: negating a tautology yields a contradiction, and negating a contradiction yields a tautology.",
      sectionId: "1"
    },
    obj3: {
      question: "Can inconsistent premises produce a contradiction?",
      answer: "Yes. When premises are mutually inconsistent — such as P → Q, P → ¬Q, and P asserted together — their conjunction is a contradiction: no truth assignment satisfies them all. This gives a practical consistency test: conjoin the premises and check the truth table. If every row is false, the premise set is inconsistent and at least two of them conflict.",
      sectionId: "4"
    },
    obj4: {
      question: "What does it mean for a formula to be unsatisfiable?",
      answer: "An unsatisfiable formula has no truth assignment that makes it true — every row of its truth table is false. Unsatisfiable and contradiction name the same property. A satisfiable formula, by contrast, is true under at least one assignment; a formula that is true under all of them is a tautology.",
      sectionId: "1"
    },
    obj5: {
      question: "What is the principle of explosion?",
      answer: "The principle of explosion (ex falso quodlibet) states that from a contradiction, anything can be derived: once both P and ¬P are accepted, every statement whatever becomes provable. This is why contradictions are fatal to a formal system — a single one makes the system trivial, since it can no longer distinguish true claims from false ones.",
      sectionId: "2"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Contradiction Truth Tables",
      "description": "Explore contradiction truth tables with interactive calculator. Learn why P ∧ ¬P is always false, identify unsatisfiable formulas, and understand proof by contradiction and inconsistent premises.",
      "url": "https://www.learnmathclass.com/logic/truth-tables/contradictions",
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
        "name": "Contradiction Truth Tables"
      },
      "teaches": [
        "Contradictions as always-false formulas",
        "The law of non-contradiction (P ∧ ¬P)",
        "Identifying contradictions via truth tables",
        "Contradictions from inconsistent premises",
        "Implication chains leading to contradictions",
        "Relationship between contradictions and tautologies"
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
          "name": "Contradiction Truth Tables",
          "item": "https://www.learnmathclass.com/logic/truth-tables/contradictions"
        }
      ]
    }
  }

  // BeforeAfter (obj5): the denied disjunction rewritten by De Morgan's law into the pattern X ∧ ¬X
  const deniedDisjunctionBeforeAfter = {
    header: {
      kicker: 'Contradictions',
      title: 'Reducing to X ∧ ¬X',
      lede: 'Reach X ∧ ¬X through equivalences alone, and the contradiction is proved without writing a single row.',
    },
    before: {
      form: 'Disjunction with both parts denied',
      expr: '$(P \\lor Q) \\land \\neg P \\land \\neg Q$',
      meta: 'At least one of P or Q, yet P false and Q false',
    },
    after: {
      form: 'Pattern X ∧ ¬X',
      expr: '$(P \\lor Q) \\land \\neg(P \\lor Q)$',
      meta: 'With X = P ∨ Q: the basic contradiction pattern',
    },
    operation: {
      name: "De Morgan's law",
      desc: '¬P ∧ ¬Q ≡ ¬(P ∨ Q)',
      detailsLabel: 'Flip the connective',
      detailsTitle: '',
      details: 'Keeping the connective gives ¬(P ∧ Q) instead, and (P ∨ Q) ∧ ¬(P ∧ Q) is true at P = T, Q = F, so it is not a contradiction. De Morgan\'s law turns ∧ into ∨.',
    },
    notes: [
      { id: 'changed', badge: 'What changed',
        body: 'The two separate denials ¬P and ¬Q merged into one negation of the whole disjunction.' },
      { id: 'stayed', badge: 'What stayed', tone: 'warm',
        body: 'The truth value in every row: each step is an equivalence.' },
    ],
  };

  // BeforeAfter (obj12): the negated implication conflict reduced step by step to ⊥
  const negatedImplicationSteps = {
    header: {
      kicker: 'Contradictions',
      title: 'Reducing to ⊥',
      lede: 'The first conjunct requires Q to be false, the second requires Q to be true. The reduction makes the conflict explicit.',
    },
    steps: [
      { id: 'start', label: 'Negated implication', stamp: 'Before', expr: '$\\neg(P \\to Q) \\land (P \\land Q)$',
        move: { label: 'Negate the implication', note: 'P → Q ≡ ¬P ∨ Q, so ¬(P → Q) ≡ P ∧ ¬Q' } },
      { id: 'conjunctions', label: 'Two conjunctions', expr: '$(P \\land \\neg Q) \\land (P \\land Q)$',
        move: { label: 'Regroup', note: 'P twice is just P; put ¬Q next to Q' } },
      { id: 'conflict', label: 'Q against ¬Q', expr: '$P \\land (\\neg Q \\land Q)$',
        move: { label: 'A statement and its negation', note: '¬Q ∧ Q is false outright: ⊥' } },
      { id: 'bottom', label: 'Conjoined with ⊥', expr: '$P \\land \\bot$',
        move: { label: 'Anything ∧ ⊥ collapses', note: 'P ∧ ⊥ = ⊥' } },
      { id: 'false', label: 'False outright', stamp: 'After', expr: '$\\bot$',
        detailsLabel: 'Not P → ¬Q',
        detailsTitle: '',
        details: 'Writing ¬(P → Q) as P → ¬Q fails at P = F, Q = T: there ¬(P → Q) is F but P → ¬Q is T. The negation of an implication is a conjunction, P ∧ ¬Q.' },
    ],
  };

  // MistakeFix batch 11, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'calling-a-contingent-formula-a-contradiction', name: `Calling a contingent formula a contradiction`, errorAt: 0,
        what: `A formula is found to be false in one or two rows of its truth table, and it is called a contradiction. A contradiction is false in every row; a formula that is false in some rows and true in others is contingent.`,
        wrong: [`P → Q is F at P = T, Q = F, so P → Q is a contradiction.`],
        right: [`For (P, Q) equal to (T, T), (T, F), (F, T), (F, F), P → Q takes T, F, T, T. Three rows are T, so the formula is satisfiable and not a contradiction. Because of its F row it is not a tautology either: it is contingent.`],
        why: `The F row is the memorable one, and the three ways a formula can behave, always T, always F or mixed, get collapsed into two. "Not a tautology" is heard as "a contradiction".`,
        check: `Read the whole final column. A contradiction has no T at all; a single T makes the formula satisfiable.` },
      { id: 'treating-p-q-and-p-q-as-contradictory', name: `Treating P → Q and P → ¬Q as contradictory`, errorAt: 0,
        what: `Two implications with the same antecedent and opposite consequents look as if they cannot both hold, so their conjunction is taken to be a contradiction. They clash only when the antecedent is true.`,
        wrong: [`P → Q says P gives Q, P → ¬Q says P gives ¬Q, and Q and ¬Q cannot both be true, so (P → Q) ∧ (P → ¬Q) is always F.`],
        right: [`For (P, Q) equal to (T, T), (T, F), (F, T), (F, F), P → Q takes T, F, T, T and P → ¬Q takes F, T, T, T, so the conjunction takes F, F, T, T. It is true in both rows with P = F and is equivalent to ¬P. The formula in section 4 is a contradiction only because it adds the third conjunct P, which is F in exactly those rows.`],
        why: `In everyday speech, "if it rains, the ground is wet" and "if it rains, the ground is not wet" sound incompatible, because the listener pictures rain. On a dry day both are vacuously true.`,
        check: `Test the rows where the shared antecedent is false. If the conjunction is T there, it is satisfiable; the two implications together only say that the antecedent is false.` },
      { id: 'keeping-the-connective-in-de-morgan-s-law', name: `Keeping the connective in De Morgan's law`, errorAt: 0,
        what: `In the reduction of (P ∨ Q) ∧ ¬P ∧ ¬Q to the pattern X ∧ ¬X, the part ¬P ∧ ¬Q is rewritten by pulling the negation outside, but the ∧ is kept. The rewritten formula is no longer equivalent to the original.`,
        wrong: [`¬P ∧ ¬Q ≡ ¬(P ∧ Q), so the formula becomes (P ∨ Q) ∧ ¬(P ∧ Q).`],
        right: [`At P = T, Q = F, ¬P ∧ ¬Q is F ∧ T, which is F, while ¬(P ∧ Q) is ¬F, which is T, so the rewrite is not an equivalence. The wrong formula (P ∨ Q) ∧ ¬(P ∧ Q) is T in that row: it is the exclusive or, not a contradiction. De Morgan's law changes the connective: ¬P ∧ ¬Q ≡ ¬(P ∨ Q), and the formula becomes (P ∨ Q) ∧ ¬(P ∨ Q), which is F in every row.`],
        why: `The negation is moved out like a common factor taken out of a bracket, with the operation between the terms left as it was. In words, "neither P nor Q" gets confused with "not both P and Q".`,
        check: `Test a row where P and Q differ. "Neither P nor Q" is F there, while "not both" is T, so a rewrite that turns one into the other changes the value.` },
      { id: 'negating-an-implication-into-an-implication', name: `Negating an implication into an implication`, errorAt: 0,
        what: `To negate "if P, then Q", the negation is moved onto the consequent and the arrow is kept, giving P → ¬Q. That is another implication, not the negation.`,
        wrong: [`¬(P → Q) ≡ P → ¬Q, so the formula in section 12 would become (P → ¬Q) ∧ (P ∧ Q).`],
        right: [`At P = F, Q = T, P → Q is T, so ¬(P → Q) is F, but P → ¬Q is F → F, which is T. With material implication and De Morgan's law, ¬(P → Q) ≡ ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q, which is T only at P = T, Q = F.`],
        why: `"it is not the case that if P then Q" sounds like a claim about what happens when P holds, so the "if" is kept. The negation of a conditional describes the single row where the conditional fails.`,
        check: `The negation must be T exactly where P → Q is F, which is only the row P = T, Q = F. P → ¬Q is T in both rows with P = F, so it fails the test.` },
    ],
  };

  // ProofSteps 2026-11-08: "Following the cascade to a clash" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '(P → Q) ∧ (Q → R) ∧ P ∧ ¬R is false in every row' },
    steps: [
      { math: 'P = T', tag: 'asserted', why: 'The formula asserts the start of the chain' },
      { math: 'Q = T', why: 'P is true, so Q must be true by P → Q' },
      { math: 'R = T', tag: 'forced', why: 'Q is true, so R must be true by Q → R' },
      { math: 'R = F', key: true, why: 'The formula also asserts ¬R: R is false' },
    ],
    conclusion: { text: 'R cannot be both: the formula is a contradiction' },
  };

  return {
    props: {
      pageTheorems,
    proofStepsData,
    pitfallData,
      keyWords,
      contradictionExplanations,
      deniedDisjunctionBeforeAfter,
      negatedImplicationSteps,
      menuItems,
      sectionsContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Contradiction Truth Tables: Always False | Learn Math Class",
        description: "Explore contradiction truth tables with interactive calculator. Learn why P ∧ ¬P is always false, identify unsatisfiable formulas, and understand proof by contradiction and inconsistent premises.",
        keywords: keyWords.join(", "),
        url: "/logic/truth-tables/contradictions",
        name: "Contradiction Truth Tables"
      },
    }
  }
}