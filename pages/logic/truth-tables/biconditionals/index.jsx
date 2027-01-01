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
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderVennRegions from '@/app/utils/illustrations/logic/venn/vennRegions'
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="6" width="60" height="62" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1.1"/><rect x="10.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="20.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">p</text><rect x="30.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="40.0" y="14" font-family="Georgia,serif" font-size="6.5" fill="#ffffff" text-anchor="middle" font-weight="700">q</text><rect x="50.0" y="6" width="20.0" height="11" fill="#185FA5"/><text x="60.0" y="14" font-family="Georgia,serif" font-size="5.6" fill="#ffffff" text-anchor="middle" font-weight="700">p&#8596;q</text><rect x="10.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="17.0" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="17.0" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="25.775" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><rect x="10.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="30.0" y="29.8" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="29.8" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="38.525" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="42.5" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">T</text><rect x="50.0" y="42.5" width="20.0" height="12.8" fill="#FDF0D5" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="51.275" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-weight="700">F</text><rect x="10.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="20.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="30.0" y="55.2" width="20.0" height="12.8" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.5"/><text x="40.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">F</text><rect x="50.0" y="55.2" width="20.0" height="12.8" fill="#E9F3DD" stroke="#B5D4F4" stroke-width="0.5"/><text x="60.0" y="64.025" font-family="Georgia,serif" font-size="6.5" fill="#27500A" text-anchor="middle" font-weight="700">T</text><text x="40" y="76" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">p &#8596; q</text></svg>`,
}


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Build a truth table", href: "/logic/methods/truth-table", desc: "List all $2^n$ rows, add one column per subformula from the inside out, and fill each column with the rule of its connective.", level: "composite", here: "#3" },
      { skill: "Write the converse, inverse and contrapositive", href: "/logic/methods/converse-inverse-contrapositive", desc: "Swap the parts for the converse, negate both for the inverse, do both for the contrapositive; only the contrapositive keeps the meaning.", level: "composite", here: "#8" },
    ] },
    { title: "More logic methods", items: [
      { skill: "Push a negation into a bracket", href: "/logic/methods#de-morgan", desc: "A negation stands in front of a bracket joined by $\\land$ or $\\lor$: $\\neg(P \\land Q)$, $\\neg(P \\lor \\neg Q)$, $\\neg(\\neg P \\lor Q)$.", level: "atomic" },
      { skill: "Remove a double negation", href: "/logic/methods#double-negation", desc: "Two negations act on the same formula, often after De Morgan's law or a contrapositive: $\\neg\\neg P$, $\\neg\\neg(P \\land \\neg Q)$, $\\neg Q \\to \\neg\\neg P$.", level: "atomic" },
      { skill: "Check whether a formula is a tautology", href: "/logic/methods/tautology-check", desc: "Show a formula is true in every row: build its truth table, or assume one row makes it false and reach a clash.", level: "composite" },
      { skill: "Negate a conditional statement", href: "/logic/methods/negate-implication", desc: "The negation of $P \\to Q$ is $P \\land \\neg Q$: keep the condition, deny the conclusion, and join them with and.", level: "composite" },
    ] },
  ],
  hub: { href: "/logic/methods", label: "All logic methods" },
};

const THEOREM_COMPONENTS = { TruthTable: RuleTruthTable }

export default function BiconditionalsTruthTablesPage({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,demoUnits, conceptIntroFigures, keyWords, biconditionalExplanations, menuItems, seoData, faqQuestions, schemas, sectionsContent }) {

    const biconditionalOperators = {
        'P ↔ Q': { 
          symbol: 'P ↔ Q', 
          func: (a, b) => (a && b) || (!a && !b),
          variables: 2,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: 'Q → P', func: (a, b) => !b || a },
            { symbol: '(P → Q) ∧ (Q → P)', func: (a, b) => (!a || b) && (!b || a) }
          ]
        },
        '(P ↔ Q) ↔ (¬P ↔ ¬Q)': { 
          symbol: '(P ↔ Q) ↔ (¬P ↔ ¬Q)', 
          func: (a, b) => ((a && b) || (!a && !b)) === ((!a && !b) || (a && b)),
          variables: 2,
          subExpressions: [
            { symbol: 'P ↔ Q', func: (a, b) => (a && b) || (!a && !b) },
            { symbol: '¬P', func: (a, b) => !a },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '¬P ↔ ¬Q', func: (a, b) => (!a && !b) || (a && b) }
          ]
        },
        '(P ↔ Q) ↔ ((P → Q) ∧ (Q → P))': { 
          symbol: '(P ↔ Q) ↔ ((P → Q) ∧ (Q → P))', 
          func: (a, b) => ((a && b) || (!a && !b)) === ((!a || b) && (!b || a)),
          variables: 2,
          subExpressions: [
            { symbol: 'P ↔ Q', func: (a, b) => (a && b) || (!a && !b) },
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: 'Q → P', func: (a, b) => !b || a },
            { symbol: '(P → Q) ∧ (Q → P)', func: (a, b) => (!a || b) && (!b || a) }
          ]
        },
        '((P ↔ Q) ∧ (Q ↔ R)) → (P ↔ R)': { 
          symbol: '((P ↔ Q) ∧ (Q ↔ R)) → (P ↔ R)', 
          func: (a, b, c) => !(((a && b) || (!a && !b)) && ((b && c) || (!b && !c))) || ((a && c) || (!a && !c)),
          variables: 3,
          subExpressions: [
            { symbol: 'P ↔ Q', func: (a, b, c) => (a && b) || (!a && !b) },
            { symbol: 'Q ↔ R', func: (a, b, c) => (b && c) || (!b && !c) },
            { symbol: '(P ↔ Q) ∧ (Q ↔ R)', func: (a, b, c) => ((a && b) || (!a && !b)) && ((b && c) || (!b && !c)) },
            { symbol: 'P ↔ R', func: (a, b, c) => (a && c) || (!a && !c) }
          ]
        },
        '(P ↔ Q) → ((P → Q) ∧ (Q → P))': { 
          symbol: '(P ↔ Q) → ((P → Q) ∧ (Q → P))', 
          func: (a, b) => !((a && b) || (!a && !b)) || ((!a || b) && (!b || a)),
          variables: 2,
          subExpressions: [
            { symbol: 'P ↔ Q', func: (a, b) => (a && b) || (!a && !b) },
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: 'Q → P', func: (a, b) => !b || a },
            { symbol: '(P → Q) ∧ (Q → P)', func: (a, b) => (!a || b) && (!b || a) }
          ]
        },
        '(P → Q) ↔ (¬Q → ¬P)': { 
          symbol: '(P → Q) ↔ (¬Q → ¬P)', 
          func: (a, b) => (!a || b) === (!(!b) || !a),
          variables: 2,
          subExpressions: [
            { symbol: 'P → Q', func: (a, b) => !a || b },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '¬P', func: (a, b) => !a },
            { symbol: '¬Q → ¬P', func: (a, b) => !(!b) || !a }
          ]
        },
        'P ↔ ¬¬P': { 
          symbol: 'P ↔ ¬¬P', 
          func: (a) => a === !!a,
          variables: 1,
          subExpressions: [
            { symbol: '¬P', func: (a) => !a },
            { symbol: '¬¬P', func: (a) => !!a }
          ]
        },
        '(P ∧ Q) ↔ ¬(¬P ∨ ¬Q)': { 
          symbol: '(P ∧ Q) ↔ ¬(¬P ∨ ¬Q)', 
          func: (a, b) => (a && b) === !(!a || !b),
          variables: 2,
          subExpressions: [
            { symbol: 'P ∧ Q', func: (a, b) => a && b },
            { symbol: '¬P', func: (a, b) => !a },
            { symbol: '¬Q', func: (a, b) => !b },
            { symbol: '¬P ∨ ¬Q', func: (a, b) => !a || !b },
            { symbol: '¬(¬P ∨ ¬Q)', func: (a, b) => !(!a || !b) }
          ]
        }
      };

    const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

    // Section 1 concept introduction — template I (naming).
    const conceptIntro = {
      beats: [
        {
          id: 'intuition',
          lead: `You already use statements that tie two facts together so tightly that neither can hold alone.`,
          content: [
            `"The lamp is lit exactly when the switch is on" rules out a lit lamp with the switch off, and a dark lamp with the switch on. Either both facts hold or neither does.`,
          ],
        },
        {
          id: 'example',
          kind: 'instance',
          lead: `The same tie turns up in arithmetic, in geometry and in everyday life.`,
          content: [
            `Each statement joins two parts, and in each one the parts stand or fall together.`,
            ciTable('placesTable'),
          ],
        },
        {
          id: 'shared',
          lead: `What they share: the whole statement is true exactly when its two parts have the same truth value.`,
          content: [
            `Both true: fine. Both false: also fine — an odd number with an odd last digit does not break the rule. Only a mismatch, one part true and the other false, makes the statement false.`,
            ciTable('iffTable'),
          ],
        },
        {
          id: 'definition',
          kind: 'definition',
          statement: `The [biconditional](!/logic/definitions#biconditional) $P \\leftrightarrow Q$, read "P if and only if Q", is the connective that is true exactly when $P$ and $Q$ have the same truth value.`,
          footer: `So "n is even ↔ the last digit of n is even" is a biconditional: true for every whole number n.`,
        },
        {
          id: 'kind',
          lead: `It is one of the five connectives: it builds a new formula from two, with its own truth table.`,
          content: [
            `The biconditional P ↔ Q (read "P if and only if Q") is a compound proposition that is true exactly when P and Q have the same truth value — both true or both false. It is false when they differ.`,
            `@academic[pitfall,aside:true,width:35%:Reading P ↔ Q as both true
Taking P ↔ Q to mean "P and Q are both true" marks the FF row F, which is the table of P ∧ Q. At P = F, Q = F, P ∧ Q is F but P ↔ Q is T, because the two values match.
[Read more](!#pitfall-reading-p-q-as-both-true)]@`,
            `The truth table for P ↔ Q has two true rows (TT and FF) and two false rows (TF and FT). This symmetric structure reflects the fact that the biconditional treats P and Q identically — P ↔ Q is the same as Q ↔ P.`,
          ],
        },
        {
          id: 'caveat',
          lead: `What the name buys: one symbol that carries two implications at once.`,
          content: [
            `The biconditional is equivalent to the conjunction of two [conditionals](!/logic/truth-tables/implications): P ↔ Q ≡ (P → Q) ∧ (Q → P). This means P is both sufficient and necessary for Q. In mathematics, "if and only if" (abbreviated iff) signals that a definition or characterization is being given — the two sides are interchangeable.`,
            `So proving a biconditional always means proving two things, and once proved it lets either side replace the other. The next section, [biconditionals and logical equivalence](!/logic/truth-tables/biconditionals#2), shows when that replacement is guaranteed.`,
          ],
        },
        {
          id: 'exit',
          content: `The rest of the page builds the truth tables of the basic biconditional and of the biconditional laws: negation, mutual implication, transitivity, decomposition, the contrapositive, double negation and De Morgan's law.`,
        },
      ],
    }

    const genericSections = [
      {
        id: '1',
        title: sectionsContent.obj1.title,
        link: sectionsContent.obj1.link,
        content: [<ConceptIntro key={'obj1-intro'} data={conceptIntro} />]
      },
      {
        id: '2',
        title: sectionsContent.obj2.title,
        link: sectionsContent.obj2.link,
        content: [
          sectionsContent.obj2.content,
          <Theorem key={'thm-biconditional-tautology-equivalence'} id="biconditional-tautology-equivalence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule5,
        ]
      },
      {
        id: '3',
        title: sectionsContent.obj3.title,
        link: sectionsContent.obj3.link,
        content: [
          sectionsContent.obj3.content,
          <div key={'unit-biconditionalRegions'} dangerouslySetInnerHTML={{ __html: demoUnits.biconditionalRegions }} />,
          `Shading the two crescents instead gives ¬(P ↔ Q), exclusive or.`,
          `@academic[punchline:A biconditional asks only whether two statements agree, never whether either of them is true.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to build a truth table](!/logic/methods/truth-table) →@`,
        ]
      },
      {
        id: '4',
        title: sectionsContent.obj4.title,
        link: sectionsContent.obj4.link,
        content: [
          sectionsContent.obj4.content,
          <Theorem key={'thm-negation-preserves-equivalence'} id="negation-preserves-equivalence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule4,
          <DiagramFrame
            key={'proof-steps-biconditional-negation-preservation-proof'}
            id="biconditional-negation-preservation-proof"
            title="Why negating both sides keeps the equivalence"
            source="/logic/truth-tables/biconditionals"
            related={false}
            before={"The direct proof above, split into its two cases: P and Q both true, or both false."}
            after={"Negation flips both values together, so values that matched before still match after."}
          >
            <ProofSteps data={proofStepsData} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj4.afterProof,
        ]
      },
      {
        id: '5',
        title: sectionsContent.obj5.title,
        link: sectionsContent.obj5.link,
        content: [
          sectionsContent.obj5.content,
          <Theorem key={'thm-biconditional-two-implications'} id="biconditional-two-implications" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
        ]
      },
      {
        id: '6',
        title: sectionsContent.obj6.title,
        link: sectionsContent.obj6.link,
        content: [
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'proof-steps-biconditional-transitivity-proof'}
            id="biconditional-transitivity-proof"
            title="Why equivalence is transitive"
            source="/logic/truth-tables/biconditionals"
            related={false}
            before={"The reasoning above in three lines: each biconditional says two letters share a truth value."}
            after={"Q is the shared middle letter: it ties the value of P to the value of R."}
          >
            <ProofSteps data={proofStepsData2} variant="chain" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProof,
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
          <Theorem key={'thm-contrapositive-equivalence'} id="contrapositive-equivalence" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule2,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to write the converse, inverse and contrapositive](!/logic/methods/converse-inverse-contrapositive) →@`]
      },
      {
        id: '9',
        title: sectionsContent.obj9.title,
        link: sectionsContent.obj9.link,
        content: [
          sectionsContent.obj9.content,
          <Theorem key={'thm-double-negation'} id="double-negation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule1,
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
          id:'formula-summary',
          title:sectionsContent.formulaSummary.title,
          link:sectionsContent.formulaSummary.link,
          content:[
            sectionsContent.formulaSummary.content,
            <DiagramFrame
              key={'formula-summary'}
              id="biconditional-formula-summary"
              title="Biconditional formulas"
              source="/logic/truth-tables/biconditionals"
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
            id="biconditional-pitfalls"
            title="Common pitfalls with biconditionals"
            source="/logic/truth-tables/biconditionals"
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Biconditional Truth Tables: The Logical Biconditional P ↔ Q</h1> 

      <br/>
      <div style={{display: 'grid', gridTemplateColumns: '200px 1fr', gap: '0px', alignItems: 'start', paddingTop: '30px'}}>
        <div style={{marginTop: '40px'}}>
          <VerticalButtonGroup items={menuItems} width="200px" />
        </div>
        <TruthTable operators={biconditionalOperators} explanations={biconditionalExplanations}/>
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
  const { pageTheorems } = await getPageRuleData('/logic/truth-tables/biconditionals')
  const keyWords = [
    'biconditional truth table',
    'logical biconditional',
    'double implication',
    'P if and only if Q',
    'biconditional operator',
    'logical equivalence truth table',
    'iff truth table',
    'biconditional tautology',
    'mutual implication',
    'contrapositive equivalence',
    'De Morgan biconditional',
    'double negation equivalence',
    'propositional logic biconditional',
    'biconditional examples'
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
      title: "Tautologies",
      link: "/logic/truth-tables/tautologies"
    },
    {
      title: "Contradictions",
      link: "/logic/truth-tables/contradictions"
    },
  ]

  const biconditionalExplanations = {
    'P ↔ Q': {
      text: "This formula represents the most basic biconditional relationship in propositional logic. It states that P and Q must have the same truth value - both true or both false. The biconditional is equivalent to the conjunction of two [implications](!/logic/truth-tables/implications) (P→Q) ∧ (Q→P), demonstrating that logical equivalence requires mutual implication. This fundamental relation is used to establish definitions and equivalences in formal logical systems.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#3" }
      ]
    },
    '(P ↔ Q) ↔ (¬P ↔ ¬Q)': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) demonstrates that a biconditional relationship is preserved under negation. If P is equivalent to Q, then not-P is equivalent to not-Q, and vice versa. This illustrates an important symmetry in classical logic, showing that logical equivalence is preserved when we negate both sides of an equivalence. The expression is true for all possible truth values of P and Q, confirming its status as a [tautology](!/logic/propositional-logic/semantics/tautology).",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#4" }
      ]
    },
    '(P ↔ Q) ↔ ((P → Q) ∧ (Q → P))': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) demonstrates that logical equivalence (↔) can be expressed as the conjunction of two implications. If P is equivalent to Q, then P implies Q and Q implies P. This formal representation of biconditional logic is foundational in mathematical proofs and logical analysis, establishing that equivalence requires mutual implication in both directions.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#5" }
      ]
    },
    '((P ↔ Q) ∧ (Q ↔ R)) → (P ↔ R)': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) illustrates the transitivity property of logical equivalence. If P is equivalent to Q, and Q is equivalent to R, then P must be equivalent to R. This principle is central to constructing chains of equivalent statements in formal proofs and mathematical reasoning. The formula is valid for all possible combinations of truth values, confirming its status as a fundamental logical truth.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#6" }
      ]
    },
    '(P ↔ Q) → ((P → Q) ∧ (Q → P))': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) demonstrates that logical equivalence (↔) implies the conjunction of two implications. If P is equivalent to Q, then P implies Q and Q implies P. This formal representation of biconditional logic is foundational in mathematical proofs and logical analysis, establishing that equivalence requires mutual implication in both directions.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#7" }
      ]
    },
    '(P → Q) ↔ (¬Q → ¬P)': {
      text: "This expression demonstrates that a conditional statement is logically equivalent to its contrapositive. The formula is a [tautology](!/logic/propositional-logic/semantics/tautology) that is true in all cases and is foundational in classical logic and mathematical proof strategies. The equivalence allows one to prove a statement by proving its contrapositive, which is often simpler or more direct. This principle is frequently used in indirect proofs and logical reasoning.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#8" }
      ]
    },
    'P ↔ ¬¬P': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) illustrates the double negation principle in classical logic. It states that a proposition P is logically equivalent to its double negation (not not P). This principle distinguishes classical logic from intuitionistic logic, where double negation elimination is not universally accepted. The formula is true for all possible truth values of P, confirming its status as a fundamental logical truth.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#9" }
      ]
    },
    '(P ∧ Q) ↔ ¬(¬P ∨ ¬Q)': {
      text: "This [tautology](!/logic/propositional-logic/semantics/tautology) expresses one of De Morgan's laws in the form of a biconditional. It demonstrates that the conjunction of two propositions is logically equivalent to the negation of the disjunction of their negations. This equivalence is fundamental in simplifying logical expressions and is widely used in circuit design, formal proofs, and mathematical reasoning. The formula is valid for all possible combinations of truth values.",
      links: [
        { title: "Generate Your Own Logical Expressions and See the Truth Tables", link: "/logic/truth-tables" },
        { title: "Check our logic equivalence validator", link: "/logic/propositional-logic/semantics/equivalence-validator" },
        { title: "Read Full Explanation", link: "/logic/truth-tables/biconditionals#10" }
      ]
    }
  };

  // Concept introduction (section 1, "What Is a Biconditional?") — template I,
  // naming. Running instance: P ↔ Q, recognised in three everyday "exactly
  // when" statements. Old obj1 text is kept in sectionsContent.obj1, unused;
  // its three paragraphs and pitfall aside are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciPlacesTable = ciTableOpen(['statement', 'first part', 'second part', 'can one hold without the other?']) +
    ciRow(['a whole number is even exactly when its last digit is even', 'n is even', 'last digit even', 'no']) +
    ciRow(['a triangle is equilateral exactly when all its angles are 60°', 'equilateral', 'all angles 60°', 'no'], { shade: true }) +
    ciRow(['the lamp is lit exactly when the switch is on', 'lamp lit', 'switch on', 'no'], { last: true }) +
    '</tbody></table>'
  const ciIffTable = ciTableOpen(['P', 'Q', 'P ↔ Q', 'the two parts']) +
    ciRow(['T', 'T', 'T', 'agree'], { color: '#2563EB', cols: [2] }) +
    ciRow(['T', 'F', 'F', 'differ'], { shade: true }) +
    ciRow(['F', 'T', 'F', 'differ']) +
    ciRow(['F', 'F', 'T', 'agree'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent = {
    obj1: {
      title: `What Is a Biconditional?`,
      content: `The biconditional P ↔ Q (read "P if and only if Q") is a compound proposition that is true exactly when P and Q have the same truth value — both true or both false. It is false when they differ.

The biconditional is equivalent to the conjunction of two conditionals: P ↔ Q ≡ (P → Q) ∧ (Q → P). This means P is both sufficient and necessary for Q. In mathematics, "if and only if" (abbreviated iff) signals that a definition or characterization is being given — the two sides are interchangeable.

@academic[pitfall,aside:true,width:35%:Reading P ↔ Q as both true
Taking P ↔ Q to mean "P and Q are both true" marks the FF row F, which is the table of P ∧ Q. At P = F, Q = F, P ∧ Q is F but P ↔ Q is T, because the two values match.
[Read more](!#pitfall-reading-p-q-as-both-true)]@

The truth table for P ↔ Q has two true rows (TT and FF) and two false rows (TF and FT). This symmetric structure reflects the fact that the biconditional treats P and Q identically — P ↔ Q is the same as Q ↔ P.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj2: {
      title: `Biconditionals and Logical Equivalence`,
      content: ``,
  contentAfterRule5: `

[Logical equivalence](!/logic/propositional-logic/semantics/equivalences) means the two formulas have identical truth tables: they agree on every possible input.

@academic[pitfall,aside:true,width:35%:Checking only some rows
Seeing (P → Q) ↔ (Q → P) come out T at P = Q = T and at P = Q = F suggests that P → Q and Q → P are equivalent. At P = T, Q = F it is F, so they are not: only a biconditional that is T in all four rows gives an equivalence.
[Read more](!#pitfall-checking-only-some-rows)]@

Many of the formulas on this page are [tautological](!/logic/truth-tables/tautologies) biconditionals. For example, (P ↔ Q) ↔ ((P → Q) ∧ (Q → P)) is true in every row, confirming that "if and only if" and "mutual [implication](!/logic/propositional-logic/semantics/implication)" mean exactly the same thing.

Key properties of the biconditional include symmetry (P ↔ Q ≡ Q ↔ P), transitivity (if P ↔ Q and Q ↔ R then P ↔ R), and preservation under negation ((P ↔ Q) ↔ (¬P ↔ ¬Q)). These properties make the biconditional the natural connective for expressing equivalences in formal systems.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj3: {
      title: `P ↔ Q: The Biconditional Statement`,
      content: `P ↔ Q is the fundamental biconditional. It asserts that P and Q share the same truth value. When both are true, the biconditional is true. When both are false, it is also true. When they differ, it is false.

The decomposition P ↔ Q ≡ (P → Q) ∧ (Q → P) shows that the biconditional requires mutual [implication](!/logic/propositional-logic/semantics/implication): P implies Q (the "only if" direction) and Q implies P (the "if" direction). This is why "if and only if" proofs in mathematics always have two parts — one for each direction.

The biconditional can also be expressed using other connectives: P ↔ Q ≡ (P ∧ Q) ∨ (¬P ∧ ¬Q), which directly states that either both hold or neither does.

The logical biconditional P ↔ Q is also called a biconditional statement, a double implication or a bi-implication. It is read "P if and only if Q" (P iff Q). Row by row: T ↔ T = T, T ↔ F = F, F ↔ T = F, F ↔ F = T. A biconditional statement is true exactly when the conditional P → Q and its converse Q → P are both true.

The negation of P ↔ Q is the exclusive or P ⊕ Q: true when the two values differ. So (P ⊕ Q) ∧ (P ↔ Q) is a [contradiction](!/logic/propositional-logic/semantics/contradiction): no row makes both parts true.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj4: {
      title: `(P ↔ Q) ↔ (¬P ↔ ¬Q): Negation Preservation`,
      content: `This [tautology](!/logic/propositional-logic/semantics/tautology) states that if P is equivalent to Q, then ¬P is equivalent to ¬Q — and conversely.

`,
  contentAfterRule4: `

@academic[pitfall,aside:true,width:35%:Negating both sides of a biconditional
Taking ¬P ↔ ¬Q as the negation of P ↔ Q fails at P = Q = T: there ¬(P ↔ Q) is F but ¬P ↔ ¬Q is T. Negating one side gives the negation: ¬(P ↔ Q) ≡ P ↔ ¬Q.
[Read more](!#pitfall-negating-both-sides-of-a-biconditional)]@

The proof is direct: P ↔ Q means P and Q have the same truth value. If both are true, then ¬P and ¬Q are both false — still matching. If both are false, then ¬P and ¬Q are both true — still matching. In either case ¬P ↔ ¬Q holds.`,
      afterProof: `This symmetry under negation is a distinctive feature of the biconditional. It does not hold for the conditional: P → Q is not equivalent to ¬P → ¬Q (that would be the inverse, which is a common logical fallacy).`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj5: {
      title: `(P ↔ Q) ↔ ((P → Q) ∧ (Q → P)): Mutual Implication`,
      content: `This [tautology](!/logic/propositional-logic/semantics/tautology) formally establishes that the biconditional is identical to the conjunction of both directions of [implication](!/logic/propositional-logic/semantics/implication).

`,
  contentAfterRule3: `

@academic[pitfall,aside:true,width:35%:Proving only one direction
Showing P → Q and concluding P ↔ Q misses the row P = F, Q = T: there P → Q is T but P ↔ Q is F. The biconditional also needs Q → P, which is exactly what fails in that row.
[Read more](!#pitfall-proving-only-one-direction)]@

This equivalence is the standard definition of the biconditional in many logic textbooks. It also provides the standard proof strategy for biconditional statements: prove the forward direction (P → Q) and the backward direction (Q → P) separately.

The truth table confirms that both sides agree in all four rows. When P and Q match (TT or FF), both implications hold and the biconditional is true. When they differ (TF or FT), one implication fails and both the conjunction and the biconditional are false.

@academic[punchline:An if-and-only-if claim is two implications in one, and proving it means proving both.]@`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj6: {
      title: `((P ↔ Q) ∧ (Q ↔ R)) → (P ↔ R): Transitivity`,
      content: `This [tautology](!/logic/propositional-logic/semantics/tautology) establishes that logical equivalence is transitive: if P is equivalent to Q and Q is equivalent to R, then P is equivalent to R.


The reasoning is straightforward. P ↔ Q means P and Q share a truth value. Q ↔ R means Q and R share a truth value. Therefore P and R share a truth value, giving P ↔ R.`,
      afterProof: `Transitivity allows chaining equivalences in proofs: if you show A ↔ B, then B ↔ C, then C ↔ D, you can conclude A ↔ D. This is one of the most common proof patterns in mathematics — simplifying a complex statement step by step through a chain of equivalent forms.

Such a chain is a list of separate claims, A ↔ B, B ↔ C and C ↔ D, joined by "and". Writing the letters in one line with the connective repeated, as in P ↔ Q ↔ R, makes a single formula instead, and that formula has to be read from its own truth table, not as a list.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj7: {
      title: `(P ↔ Q) → ((P → Q) ∧ (Q → P)): Decomposition`,
      content: `This [tautology](!/logic/propositional-logic/semantics/tautology) states that the biconditional implies mutual [implication](!/logic/propositional-logic/semantics/implication). If P ↔ Q holds, then both P → Q and Q → P hold. This is one direction of the full equivalence established in section 5.

The formula is vacuously true whenever P ↔ Q is false (the antecedent fails), and directly true whenever P ↔ Q holds (since the biconditional forces both implications).

While section 5 shows the biconditional is the conjunction of both implications (a biconditional equivalence), this formula shows only the forward direction (an implication). Both are tautologies, but they express different strengths of the same underlying relationship.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj8: {
      title: `(P → Q) ↔ (¬Q → ¬P): Contrapositive Equivalence`,
      content: ``,
  contentAfterRule2: `

P → Q and ¬Q → ¬P have identical truth tables — they are true and false in exactly the same rows.

The [contrapositive](!/logic/truth-tables/implications#8) equivalence is one of the most important results in propositional logic and one of the most used tools in mathematical proof. To prove "if P then Q," it is often easier to prove "if not Q then not P" — the two statements are logically identical.

Note that this is a biconditional [tautology](!/logic/propositional-logic/semantics/tautology): both directions hold. The conditional implies its contrapositive, and the contrapositive implies the original conditional. This is stronger than the converse or inverse relationships, which are not equivalent to the original.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj9: {
      title: `P ↔ ¬¬P: Double Negation`,
      content: ``,
  contentAfterRule1: `

Negating a proposition twice returns it to its original truth value.

The truth table is trivial: when P is true, ¬P is false and ¬¬P is true — matching P. When P is false, ¬P is true and ¬¬P is false — again matching P.


Double negation elimination (from ¬¬P infer P) is accepted in classical logic but not in intuitionistic logic, where proving ¬¬P does not constructively establish P. This distinction is fundamental to the philosophy of mathematics and the debate between classical and constructive foundations.

Intuitionistic logic does keep the opposite step, from P infer ¬¬P: once P is established, any claim that P leads to a contradiction is refuted. What it refuses is only the removal of a double negation, and it accepts contraposition, from P → Q infer ¬Q → ¬P.`,
      before: ``,
      after: ``,
      link: ``,
    },
    obj10: {
      title: `(P ∧ Q) ↔ ¬(¬P ∨ ¬Q): De Morgan&apos;s Law`,
      content: `This [tautology](!/logic/propositional-logic/semantics/tautology) expresses De Morgan&apos;s first law as a biconditional: the conjunction P ∧ Q is equivalent to the negation of the disjunction of the negations, ¬(¬P ∨ ¬Q).

@academic[pitfall,aside:true,width:35%:Keeping the connective in De Morgan's law
Passing the outer negation of ¬(¬P ∨ ¬Q) to each part and keeping the ∨ gives P ∨ Q. At P = T, Q = F, ¬(¬P ∨ ¬Q) is F but P ∨ Q is T. The negation flips the connective: ¬(¬P ∨ ¬Q) ≡ P ∧ Q.
[Read more](!#pitfall-keeping-the-connective-in-de-morgan-s-law)]@

Reading it plainly: "P and Q" is the same as "it is not the case that not-P or not-Q." If both P and Q hold, then neither ¬P nor ¬Q holds, so their disjunction is false and its negation is true. If either P or Q fails, the corresponding negation is true, the disjunction is true, and its negation is false.

De Morgan&apos;s laws (the second being P ∨ Q ↔ ¬(¬P ∧ ¬Q)) are essential tools in simplifying logical expressions, designing digital circuits, and converting between conjunctive and disjunctive normal forms.`,
      before: ``,
      after: ``,
      link: ``,
    },
    formulaSummary: {
      title: `Formula Summary`,
      content: `This summary gathers the formulas of the page in one place, in the order the sections present them. Each row gives the name of a formula with a line on where it comes from and a link to its section, the formula itself, and what it says in plain words.

The first two rows rewrite the biconditional: its two sides can change places, and it holds when both sides are true or both are false. Then come the tautologies of the sections: negation preservation, mutual implication, transitivity and its one-way decomposition, the contrapositive equivalence, double negation and De Morgan's law.`,
      before: ``,
      after: `Each formula is confirmed the same way, row by row: a tautology is true in every row, and the two sides of an equivalence agree in every row. In proofs, mutual implication does the most work, splitting an if-and-only-if claim into its two directions.`,
      link: '',
    },
    pitfalls: {
      title: `Common Pitfalls`,
      content: `Five slips account for many wrong answers on biconditional truth tables. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `Four of the slips misread when $P \\leftrightarrow Q$ is true: it holds when $P$ and $Q$ have the same value, it must be checked in every row, it is negated on one side only, and proving it needs both directions. The fifth keeps the connective when the negation moves inside, where De Morgan's law swaps $\\lor$ and $\\land$. Testing a row where $P$ and $Q$ differ, or listing every row, catches each slip.`,
      link: ``,
    },
    faq: {
      title: `Biconditionals FAQ`,
    },
  }

  // FAQ pass: cut six questions whose own section h2 names the topic with a
  // defining first line (biconditional, mutual implication, contrapositive
  // tautology, transitivity, De Morgan, double negation) — the last four are
  // also phrasings with no search demand. Kept the truth-table and iff
  // questions (both buried mid-paragraph); invented necessary-vs-sufficient
  // from obj1's second paragraph.
  const faqQuestions = {
    obj1: {
      question: "What is the truth table for P ↔ Q?",
      answer: "P ↔ Q is true when both P and Q are true, or when both are false. It is false when P and Q have different truth values. This gives two true rows (TT, FF) and two false rows (TF, FT) in a two-variable truth table. See it row by row in the [truth table generator](!/logic/truth-tables).",
      sectionId: "3"
    },
    obj2: {
      question: "What does 'if and only if' mean in logic?",
      answer: "'If and only if' (abbreviated iff) expresses a biconditional. 'P if and only if Q' means P implies Q and Q implies P: the two sides always share a truth value and are interchangeable. Because both directions are claimed, proving an iff statement takes two parts — forward and backward. Mathematical definitions are implicitly iff statements.",
      sectionId: "1"
    },
    obj3: {
      question: "What is the difference between a necessary and a sufficient condition?",
      answer: "In the conditional P → Q, the truth of P is sufficient for the truth of Q — P guarantees Q. In the same conditional, Q is necessary for P: P cannot hold without Q. A biconditional P ↔ Q says each side is both necessary and sufficient for the other, which is why it is read 'P if and only if Q.'",
      sectionId: "1"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Biconditional Truth Tables",
      "description": "Explore biconditional (↔) truth tables with interactive calculator. Learn logical equivalence, mutual implication, contrapositive, De Morgan's law, double negation, and transitivity of biconditionals.",
      "url": "https://www.learnmathclass.com/logic/truth-tables/biconditionals",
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
        "name": "Biconditional Truth Tables"
      },
      "teaches": [
        "Biconditional (if and only if) truth values",
        "Equivalence of biconditional and mutual implication",
        "Contrapositive equivalence as a tautology",
        "Transitivity of logical equivalence",
        "De Morgan's law as a biconditional",
        "Double negation principle in classical logic"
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
          "name": "Biconditional Truth Tables",
          "item": "https://www.learnmathclass.com/logic/truth-tables/biconditionals"
        }
      ]
    }
  }

  const vrBiconditional = { kind: 'two', id: 'vrBic', test: (p, q) => p === q, formula: 'P ↔ Q', svgTitle: 'P if and only if Q: the overlap and the region outside both circles are shaded, the two crescents are not', caption: 'True when P and Q agree: both, or neither' };
  const conceptIntroFigures = {
    placesTable: ciPlacesTable,
    iffTable: ciIffTable,
  };

  const demoUnits = {
    biconditionalRegions: demoUnitFrame({
      svg: renderVennRegions(vrBiconditional),
      caption: 'P &#8596; Q: both, or neither',
      text: 'Circle P holds the assignments where P is true, circle Q those where Q is true. P &#8596; Q is true where the two agree: in the overlap, where both are true, and outside both circles, where both are false. The two crescents, where exactly one of them is true, stay empty. These are the TT and FF rows of the truth table; the empty crescents are its TF and FT rows.',
    }),
  };

  // MistakeFix batch 11, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-p-q-as-both-true', name: `Reading P ↔ Q as both true`, errorAt: 0,
        what: `The biconditional is read as a claim that P and Q both hold, as if "P if and only if Q" meant "P and Q". The row where both are false is then marked F, and the column that comes out belongs to a different connective.`,
        wrong: [`P ↔ Q is true when P and Q are true, so for (P, Q) equal to (T, T), (T, F), (F, T), (F, F) the column reads T, F, F, F.`],
        right: [`P ↔ Q is true when P and Q have the same truth value. In the row (F, F) the values match, so the column reads T, F, F, T. The column T, F, F, F is the table of P ∧ Q, which differs from P ↔ Q exactly in the row (F, F).`],
        why: `Everyday "if and only if" sentences are usually about the case where both parts happen, so the case where neither happens is overlooked. The phrase "both true or both false" is remembered without its second half.`,
        check: `Count the T rows. P ↔ Q has two, TT and FF; a column with a single T, in the TT row, is P ∧ Q.` },
      { id: 'checking-only-some-rows', name: `Checking only some rows`, errorAt: 0,
        what: `A biconditional between two formulas is evaluated in a few rows, it comes out true there, and the two formulas are declared equivalent. Equivalence needs the biconditional to be true in every row.`,
        wrong: [`For (P → Q) ↔ (Q → P), take P = Q = T: both implications are T, so the biconditional is T. Take P = Q = F: both implications are T again. So P → Q ≡ Q → P.`],
        right: [`Two variables give four rows. For (P, Q) equal to (T, T), (T, F), (F, T), (F, F), P → Q takes T, F, T, T and Q → P takes T, T, F, T, so the biconditional takes T, F, F, T. It is not a tautology, and P → Q is not equivalent to its converse Q → P.`],
        why: `The rows where P and Q have the same value are the easiest to evaluate, and in those rows a formula and its converse always agree, because swapping P and Q changes nothing when they are equal.`,
        check: `List all the rows before deciding, four for two variables and eight for three, and look for a single F in the final column. One F is enough to rule out the equivalence.` },
      { id: 'negating-both-sides-of-a-biconditional', name: `Negating both sides of a biconditional`, errorAt: 0,
        what: `To negate P ↔ Q, the negation is placed on both sides, giving ¬P ↔ ¬Q. Section 4 shows that this formula is equivalent to P ↔ Q itself, so it cannot be its negation.`,
        wrong: [`¬(P ↔ Q) ≡ ¬P ↔ ¬Q.`],
        right: [`At P = Q = T, P ↔ Q is T, so ¬(P ↔ Q) is F, while ¬P ↔ ¬Q is F ↔ F, which is T. The negation goes on one side only: ¬(P ↔ Q) ≡ P ↔ ¬Q ≡ ¬P ↔ Q, true exactly when P and Q differ, which is the exclusive or.`],
        why: `The negation is distributed over the biconditional like a minus sign multiplied into a bracket. Negation preservation, (P ↔ Q) ↔ (¬P ↔ ¬Q), says precisely that the two negations cancel out.`,
        check: `The negation must be F wherever P ↔ Q is T. Test P = Q = T: ¬P ↔ ¬Q is T there, so it is not the negation.` },
      { id: 'proving-only-one-direction', name: `Proving only one direction`, errorAt: 1,
        what: `An "if and only if" statement is proved by showing one implication, usually P → Q, and the proof stops there. One implication still allows a row in which the biconditional is false.`,
        wrong: [`If x = 2, then x² = 4.`, `So x = 2 if and only if x² = 4.`],
        right: [`If x = 2, then x² = 4.`, `P → Q rules out only the row P = T, Q = F. In the row P = F, Q = T, P → Q is T but P ↔ Q is F, because Q → P is T → F, which is F. In the example, x = −2 gives x² = 4 while x = 2 is false, so the backward direction fails and the biconditional is false. Only P → Q and Q → P together rule out both mixed rows: P ↔ Q ≡ (P → Q) ∧ (Q → P).`],
        why: `The forward direction is often the interesting one, and the backward direction feels as if it should follow automatically. It does not: P → Q is T in three rows, P ↔ Q only in two.`,
        check: `An "if and only if" proof has two parts, one for each arrow. Before finishing, look for the part that starts from Q and arrives at P.` },
      { id: 'keeping-the-connective-in-de-morgan-s-law', name: `Keeping the connective in De Morgan's law`, errorAt: 0,
        what: `To simplify ¬(¬P ∨ ¬Q), the outer negation is passed to each part, but the ∨ between the parts is kept. The result is a different formula.`,
        wrong: [`¬(¬P ∨ ¬Q) ≡ ¬¬P ∨ ¬¬Q ≡ P ∨ Q.`],
        right: [`At P = T, Q = F, ¬P ∨ ¬Q is F ∨ T, which is T, so ¬(¬P ∨ ¬Q) is F, while P ∨ Q is T. De Morgan's law changes the connective: ¬(¬P ∨ ¬Q) ≡ ¬¬P ∧ ¬¬Q ≡ P ∧ Q, which is F in that row, as it should be.`],
        why: `The negation is treated like a minus sign, as in −(a + b) = −a + (−b), where the operation between the terms keeps its form. In words, "not (not P or not Q)" gets heard as "P or Q".`,
        check: `Test a row where P and Q differ, such as P = T, Q = F. The original and the rewritten formula must have the same value there.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it says' },
    ],
    rows: [
      { name: 'Symmetry', formula: '$P \\leftrightarrow Q \\equiv Q \\leftrightarrow P$', says: 'the two sides can change places',
        sub: 'One of the key properties in [biconditionals and logical equivalence](!#2); the biconditional treats $P$ and $Q$ the same way.' },
      { name: 'Both or neither', formula: '$P \\leftrightarrow Q \\equiv (P \\land Q) \\lor (\\neg P \\land \\neg Q)$', says: 'true when both sides hold or neither does',
        sub: 'The biconditional written with other connectives, from [the basic biconditional](!#3).' },
      { name: 'Negation preservation', formula: '$(P \\leftrightarrow Q) \\leftrightarrow (\\neg P \\leftrightarrow \\neg Q)$', says: 'negating both sides keeps the equivalence',
        sub: 'Shown in [negation preservation](!#4); it does not hold for the conditional, where negating both parts gives the inverse.' },
      { name: 'Mutual implication', formula: '$(P \\leftrightarrow Q) \\leftrightarrow ((P \\to Q) \\land (Q \\to P))$', says: 'the biconditional is both implications at once',
        sub: 'The standard definition in [mutual implication](!#5), and the reason an if-and-only-if proof has two directions.' },
      { name: 'Transitivity', formula: '$((P \\leftrightarrow Q) \\land (Q \\leftrightarrow R)) \\to (P \\leftrightarrow R)$', says: 'equivalences chain from one end to the other',
        sub: 'From [transitivity](!#6), the rule behind proofs that pass through a chain of equivalent forms.' },
      { name: 'Decomposition', formula: '$(P \\leftrightarrow Q) \\to ((P \\to Q) \\land (Q \\to P))$', says: 'the biconditional gives each implication',
        sub: 'Only the forward direction of mutual implication, as [decomposition](!#7) explains.' },
      { name: 'Contrapositive equivalence', formula: '$(P \\to Q) \\leftrightarrow (\\neg Q \\to \\neg P)$', says: 'a conditional and its contrapositive agree in every row',
        sub: 'From [contrapositive equivalence](!#8), the basis of proof by contrapositive.' },
      { name: 'Double negation', formula: '$P \\leftrightarrow \\neg\\neg P$', says: 'negating twice returns the original value',
        sub: 'Shown in [double negation](!#9); intuitionistic logic does not accept removing a double negation.' },
      { name: "De Morgan's law", formula: '$(P \\land Q) \\leftrightarrow \\neg(\\neg P \\lor \\neg Q)$', says: 'a conjunction is the negation of a disjunction of negations',
        sub: "The first law, from [De Morgan's law](!#10); the second is $P \\lor Q \\leftrightarrow \\neg(\\neg P \\land \\neg Q)$." },
    ],
  };

  // ProofSteps 2026-11-08: "Why negating both sides keeps the equivalence" (chain), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '(P ↔ Q) ↔ (¬P ↔ ¬Q)' },
    steps: [
      { math: 'P ↔ Q', tag: 'given', why: 'P and Q have the same truth value' },
      { math: 'P = Q = T:  ¬P = ¬Q = F', tag: 'case 1', why: 'If both are true, ¬P and ¬Q are both false — still matching' },
      { math: 'P = Q = F:  ¬P = ¬Q = T', tag: 'case 2', key: true, why: 'If both are false, ¬P and ¬Q are both true — still matching' },
    ],
    conclusion: { text: '¬P ↔ ¬Q holds in either case' },
  };

  // ProofSteps 2026-11-08: "Why equivalence is transitive" (chain), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: '((P ↔ Q) ∧ (Q ↔ R)) → (P ↔ R)' },
    steps: [
      { math: 'P ↔ Q', tag: 'given', why: 'P and Q share a truth value' },
      { math: 'Q ↔ R', tag: 'given', why: 'Q and R share a truth value' },
      { math: 'P ↔ R', key: true, why: 'Therefore P and R share a truth value' },
    ],
    conclusion: { text: 'Logical equivalence is transitive' },
  };

  return {
    props: {
      pageTheorems,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
      demoUnits,
      conceptIntroFigures,
      keyWords,
      biconditionalExplanations,
      menuItems,
      sectionsContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Biconditional Truth Tables: Logic ↔ Guide | Learn Math Class",
        description: "Explore biconditional (↔) truth tables with interactive calculator. Learn logical equivalence, mutual implication, contrapositive, De Morgan's law, double negation, and transitivity of biconditionals.",
        keywords: keyWords.join(", "),
        url: "/logic/truth-tables/biconditionals",
        name: "Biconditional Truth Tables"
      },
    }
  }
}