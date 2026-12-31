
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Head from 'next/head'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import '../../pages.css'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'

// MistakeFix batch 11, 2026-11-03: the "Common Pitfalls" entries, moved word for word into the MistakeFix data (trace layout).
const pitfallData = {
  mistakes: [
    { id: 'checking-the-members-one-at-a-time', name: `Checking the members one at a time`, errorAt: 1,
      what: `A set is tested for consistency by looking at each proposition separately: every member can be made true by some row, so the set is called consistent. Consistency asks for one row that makes all members true together.`,
      wrong: [`For $\\{P \\lor Q, \\neg P, \\neg Q\\}$, $P \\lor Q$ is T at $P = T$, $\\neg P$ is T at $P = F$, and $\\neg Q$ is T at $Q = F$.`, `Each member is satisfiable, so the set is called consistent.`],
      right: [`For $\\{P \\lor Q, \\neg P, \\neg Q\\}$, $P \\lor Q$ is T at $P = T$, $\\neg P$ is T at $P = F$, and $\\neg Q$ is T at $Q = F$.`, `$\\neg P$ and $\\neg Q$ are both T only in the row $P = F$, $Q = F$. In that row $P \\lor Q$ is F. No row makes all three members T, so the set is inconsistent.`],
      why: `Each member is checked against its own best row, and the rows are never compared. The definition speaks of all members being true at the same time, and that phrase is easy to skip.`,
      check: `Write one truth table with a column for every member and look for a single row with T in all of them. If the conjunction of the members is a contradiction, as $(P \\lor Q) \\land \\neg P \\land \\neg Q$ is, the set is inconsistent.` },
    { id: 'reversing-the-entailment', name: `Reversing the entailment`, errorAt: 1,
      what: `Having shown $P \\models Q$, the learner treats it as also giving $Q \\models P$. Entailment, like the conditional, has a direction; it holds both ways only when $P$ and $Q$ are equivalent.`,
      wrong: [`In every row where $P$ is T, $P \\lor Q$ is T, so $P \\models P \\lor Q$.`, `Therefore $P \\lor Q \\models P$ as well.`],
      right: [`In every row where $P$ is T, $P \\lor Q$ is T, so $P \\models P \\lor Q$.`, `Test $P \\lor Q \\models P$ on the rows where $P \\lor Q$ is T, which are $(T, T)$, $(T, F)$ and $(F, T)$ for $(P, Q)$. In the row $P = F$, $Q = T$, $P \\lor Q$ is T and $P$ is F, so $P \\lor Q \\nvDash P$.`],
      why: `"follows from" is heard as "goes together with", and entailment is mixed up with equivalence, $P \\equiv Q$, which does work in both directions.`,
      check: `Reverse the claim and run the same row test; one row where the new premise is T and the new conclusion is F settles it. $P \\models Q$ and $Q \\models P$ hold together exactly when $P \\equiv Q$.` },
    { id: 'reading-invalid-as-always-false', name: `Reading invalid as always false`, errorAt: 1,
      what: `"Invalid" is read as "false", so an invalid formula is treated as a contradiction. Invalid only means not true in every interpretation; most invalid formulas are contingencies, true in some rows and false in others.`,
      wrong: [`$P \\to Q$ is not a tautology, since it is F at $P = T$, $Q = F$.`, `So it is invalid, therefore always false and unsatisfiable.`],
      right: [`$P \\to Q$ is not a tautology, since it is F at $P = T$, $Q = F$.`, `For $(P, Q)$ equal to $(T, T)$, $(T, F)$, $(F, T)$, $(F, F)$, the formula $P \\to Q$ takes the values T, F, T, T. One F makes it invalid; three T values make it satisfiable. It is a contingency.`],
      why: `In everyday speech "invalid" sounds like "wrong", and the pairs valid/invalid and satisfiable/unsatisfiable are mixed up. They split the formulas at different places: invalid covers contingencies and contradictions, unsatisfiable covers contradictions only.`,
      check: `Find one row where the formula is T. If such a row exists, the formula is satisfiable and cannot be a contradiction, whether or not it is valid.` },
    { id: 'taking-the-inverse-for-the-contrapositive', name: `Taking the inverse for the contrapositive`, errorAt: 0,
      what: `Asked for the contrapositive of $A \\to B$, the learner negates both parts but keeps their order, writing $\\neg A \\to \\neg B$. That formula is the inverse, and it is not equivalent to $A \\to B$.`,
      wrong: [`$A \\to B$ is "if it rains, the ground is wet". Its contrapositive is taken to be "if it does not rain, the ground is not wet", that is $\\neg A \\to \\neg B$.`],
      right: [`Negate both parts and swap them, giving $\\neg B \\to \\neg A$, "if the ground is not wet, it does not rain". Axiom A3, $(\\neg B \\to \\neg A) \\to (A \\to B)$, has this form. In the row $A = F$, $B = T$, the formula $A \\to B$ is T while $\\neg A \\to \\neg B$ is $T \\to F$, which is F.`],
      why: `Negating each part looks like the whole change, and the swap is easy to forget. The inverse $\\neg A \\to \\neg B$ is the contrapositive of the converse $B \\to A$, so it is equivalent to the converse, not to the original.`,
      check: `Compare the two formulas in the row where the original antecedent is F and the original consequent is T. $A \\to B$ is T there, and a correct contrapositive must be T there too.` },
    { id: 'affirming-the-consequent', name: `Affirming the consequent`, errorAt: 0,
      what: `Modus ponens is applied backwards: from the implication $A \\to B$ and its consequent $B$, the antecedent $A$ is derived. The rule only allows the step from $A$ and $A \\to B$ to $B$.`,
      wrong: [`Line 1 is $A \\to B$ (premise), line 2 is $B$ (premise), and line 3 is $A$, by modus ponens from lines 1 and 2.`],
      right: [`Modus ponens needs the antecedent as a line of the proof. With $A \\to B$ and $A$ on earlier lines, it gives $B$. From $A \\to B$ and $B$ nothing about $A$ follows: in the row $A = F$, $B = T$ both premises are T and $A$ is F.`],
      why: `The extra line $B$ is matched with the implication as if either of its two parts would do. Everyday arguments such as "the ground is wet, so it rained" make the backward step feel natural.`,
      check: `Before citing modus ponens, confirm that one of the cited lines is exactly the part before the arrow of the other. If the cited line is the part after the arrow, the step is not modus ponens.` },
  ],
};
const pitfallClosing = `Each slip stretches a definition past what it says. A set is consistent only if one row makes every member true at once, $P \\models P \\lor Q$ does not reverse, an invalid formula can still be true in most rows, the contrapositive of $A \\to B$ negates and swaps its parts, and modus ponens needs the part before the arrow, not the part after it. Building one truth table for the whole claim, or checking which line a rule cites, catches each slip.`;


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Logic methods", items: [
      { skill: "Build a truth table", href: "/logic/methods/truth-table", desc: "List all $2^n$ rows, add one column per subformula from the inside out, and fill each column with the rule of its connective.", level: "composite" },
      { skill: "Check whether a formula is a tautology", href: "/logic/methods/tautology-check", desc: "Show a formula is true in every row: build its truth table, or assume one row makes it false and reach a clash.", level: "composite" },
      { skill: "Negate a conditional statement", href: "/logic/methods/negate-implication", desc: "The negation of $P \\to Q$ is $P \\land \\neg Q$: keep the condition, deny the conclusion, and join them with and.", level: "composite" },
      { skill: "Simplify a logical expression", href: "/logic/methods/simplify-propositions", desc: "Remove arrows, push negations onto letters, then factor and collapse with the complement, identity and absorption laws.", level: "composite" },
      { skill: "Push a negation into a bracket", href: "/logic/methods#de-morgan", desc: "A negation stands in front of a bracket joined by $\\land$ or $\\lor$: $\\neg(P \\land Q)$, $\\neg(P \\lor \\neg Q)$, $\\neg(\\neg P \\lor Q)$.", level: "atomic" },
    ] },
  ],
  hub: { href: "/logic/methods", label: "All logic methods" },
};

export default function PropositionalLogicPage({ keyWords, introContent, propositionalLogicSections, faqQuestions }) {

  // faq: rendered component — must be built here, not in getStaticProps
  // (this page's sections array is created in getStaticProps, so the JSX
  // entry is appended on the client side of the props boundary)
  const allSections = [
    // the pitfall section gets its MistakeFix diagram here, since getStaticProps cannot hold JSX
    ...propositionalLogicSections.map((s) => s.id === 'pitfalls' ? { ...s, content: [
      s.content,
      <DiagramFrame
        key={'pitfalls-mistakes'}
        id="propositional-logic-pitfalls"
        title="Common pitfalls in propositional logic"
        source="/logic/propositional-logic"
        after={pitfallClosing}
      >
        <MistakeFix data={pitfallData} variant="trace" />
      </DiagramFrame>,
    ] } : s),
    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    {
      id: 'faq',
      title: `Propositional Logic FAQ`,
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
        <title>Propositional Logic | Learn Math Class</title>
        <meta name="description" content="Learn about propositional logic, including syntax, semantics, equivalences, inference rules, normal forms, and proof techniques." />
        <meta name="keywords" content={keyWords.join(', ')} />
        <link rel="canonical" href="https://www.learnmathclass.com/logic/propositional-logic" />
        <meta property="og:title" content="Propositional Logic | Learn Math Class" />
        <meta property="og:description" content="Learn about propositional logic, its rules, laws and applications in mathematics and computer science." />
        <meta property="og:url" content="https://www.learnmathclass.com/logic/propositional-logic" />
        <meta property="og:type" content="website" />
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Propositional Logic</h1>
      <SectionTableOfContents sections={allSections}
       showSecondaryNav={true}
       secondaryNavMode="children"  // or "siblings"
       secondaryNavTitle="More in this Section" />
      <br/>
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
      <Sections sections={allSections}/>
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  )
}

// This function gets called at build time to make the page statically generated
export async function getStaticProps() {
  // Surfaced on the /logic hub via buildSectionData extraction.
  const hubMeta = {
    name: 'Propositional Logic',
    hubDescription: 'The formal system for statements that are either true or false: syntax and connectives, truth-table semantics with tautologies and contradictions, logical laws and equivalences, inference rules, normal forms, and proof techniques — the foundation every richer logical system builds on.',
    svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="12" r="7" fill="#185FA5" stroke="#185FA5" stroke-width="1.2"/><text x="40" y="15" font-family="Georgia,serif" font-size="8" fill="#ffffff" text-anchor="middle" font-weight="700">&#8594;</text><line x1="35" y1="17" x2="24" y2="30" stroke="#B5D4F4" stroke-width="1.2" stroke-linecap="round"/><line x1="45" y1="17" x2="56" y2="30" stroke="#B5D4F4" stroke-width="1.2" stroke-linecap="round"/><circle cx="22" cy="34" r="7" fill="#E6F1FB" stroke="#185FA5" stroke-width="1.2"/><text x="22" y="37" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle">&#8743;</text><circle cx="58" cy="34" r="7" fill="#FDF0D5" stroke="#854F0B" stroke-width="1.2"/><text x="58" y="37.5" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">q</text><line x1="18" y1="39" x2="12" y2="52" stroke="#B5D4F4" stroke-width="1.2" stroke-linecap="round"/><line x1="26" y1="39" x2="32" y2="52" stroke="#B5D4F4" stroke-width="1.2" stroke-linecap="round"/><circle cx="12" cy="55" r="6" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><text x="12" y="58" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">p</text><circle cx="32" cy="55" r="6" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><text x="32" y="58" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">q</text><text x="40" y="75" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">(p &#8743; q) &#8594; q</text></svg>`,
  }

  const keyWords = ['propositional logic', 'propositional calculus', 'sentential logic'];

  const introContent = {
    id: 'intro',
    title: 'Propositional Logic: An Overview',
    content: 
`Propositional logic examines statements that are either true or false, focusing on how these are combined using operators. It forms a foundational sub-field of mathematical logic alongside first-order logic, higher-order logic, and others. This formal system represents and analyzes statements with definite truth values.
**Syntax** defines the formal structure with propositions and logical connectives. 
**Semantics** determines truth values using truth tables, identifying tautologies and contradictions.
**Equivalences** include laws like De Morgan's and distributive laws for simplification.
**Inference Rules** such as modus ponens enable step-by-step proofs.
**Normal Forms** provide standard representation methods like CNF and DNF.
**Proof Techniques** include contradiction and direct proof methods to validate arguments.
This logical system finds applications across mathematics, computer science (circuit design, program verification), artificial intelligence (knowledge representation), philosophy, and many other fields.`
  }

  const propositionalLogicSections = [
    {
      id: "laws",
      title: "Basic laws of Propositional Logic",
      link: '/logic/propositional-logic/laws',
      content:        
`### Understanding Propositional Logic Laws

Propositional logic provides a powerful framework for formal reasoning, and at its core are several fundamental laws that help us manipulate logical expressions. 
On this [page](!/logic/propositional-logic/laws) we aggregated a summary of these laws and rules.
They may be  grouped into families based on their logical functions:
     **Basic Operators**: Identity, Domination, and Idempotent laws establish how basic operations behave with constants and themselves
     **Structural Laws**: Commutative, Associative, and Distributive laws govern how expressions can be rearranged
     **Transformation Rules**: Double Negation, De Morgan's Laws, and Absorption laws help convert between different logical forms
      **Semantic Principles**: Negation laws represent fundamental truths about contradictions and the law of excluded middle
      **Implications**: Contrapositive and Conditional laws help reason through logical implications
     **Special Operators**: Exclusive OR laws define the behavior of XOR operations
     **Advanced Principles**: Resolution, Monotonicity, and Peirce's Law provide powerful tools for formal proofs
Each law is presented with its formal notation, a plain-language explanation, and its relevant topic area (such as Equivalences, Semantics, Normal Forms, or Proof Techniques). This organization makes it easier to find specific laws when constructing proofs or simplifying expressions.
Whether you're working on simplifying complex logical statements, converting expressions to normal forms, or building formal proofs, these laws provide the essential toolkit for manipulating propositional logic expressions with confidence and precision.`
    },
    {
      id:'syntax',
      title:'Syntax ',
      content:[`The syntax of propositional logic establishes the formal rules for constructing well-formed formulas—similar to how grammar determines what constitutes a valid sentence in natural language. Unlike semantics, which concerns itself with truth and meaning, syntax focuses purely on form and structure. It defines the alphabet of symbols, the valid combinations of these symbols, and the rules for building increasingly complex expressions, all without reference to what these expressions might represent in the real world. Syntax answers the fundamental question: "Is this a properly formed logical statement?" regardless of whether that statement is true, false, or meaningful.
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg width="810" height="528" viewBox="0 0 810 528" style="fill:none;margin: 0 auto;stroke:none;fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style class="text-font-style fontImports" data-font-family="Roboto">@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&amp;display=block');</style><g id="items" style="isolation: isolate"><g id="blend" style="mix-blend-mode: normal"><g id="g-root-sy_5_cu_18gy98lcaj28-fill" data-item-order="-71449" transform="translate(463.24951171875, 343.755859375)"><g id="sy_5_cu_18gy98lcaj28-fill" stroke="none" fill="#de58a9"><g><path d="M 21.3646 112.332C 20.3601 99.7068 16.3302 87.9343 10 77.7392L 103.3361 10C 123.34 39.3254 135.429 74.4805 136.529 112.391L 21.3646 112.332Z"></path></g></g></g><g id="g-root-sy_4_cu_mah7phcaia1-fill" data-item-order="-71445" transform="translate(427, 271)"><g id="sy_4_cu_mah7phcaia1-fill" stroke="none" fill="#7f64ea"><g><path d="M 39.4485 141.169C 31.5362 131.856 21.4613 124.437 10 119.689L 45.5779 10C 80.4046 22.4662 110.58 44.7084 132.798 73.42L 39.4485 141.169Z"></path></g></g></g><g id="g-root-sy_3_cu_4jtoatcahhe-fill" data-item-order="-71441" transform="translate(343.9873046875, 260)"><g id="sy_3_cu_4jtoatcahhe-fill" stroke="none" fill="#1eabda"><g><path d="M 82.0987 127.265C 76.1178 125.785 69.8631 125 63.425 125C 57.2918 125 51.3251 125.712 45.6029 127.059L 10 17.6761C 27.1074 12.6796 45.2033 10 63.925 10C 82.578 10 100.6097 12.6599 117.662 17.6212L 82.0987 127.265Z"></path></g></g></g><g id="g-root-sy_2_cu_1q9h7wlcaiv7-fill" data-item-order="-71437" transform="translate(245.9755859375, 271.24609375)"><g id="sy_2_cu_1q9h7wlcaiv7-fill" stroke="none" fill="#92bd39"><g><path d="M 132.608 119.293C 120.996 123.949 110.773 131.333 102.7324 140.654L 10 73.3525C 32.1782 44.6923 62.2858 22.4785 97.034 10L 132.608 119.293Z"></path></g></g></g><g id="g-root-sy_1_cu_1cyn6mdcahac-fill" data-item-order="-71433" transform="translate(206, 343.935546875)"><g id="sy_1_cu_1cyn6mdcahac-fill" stroke="none" fill="#3cc583"><g><path d="M 135.837 77.2402C 129.34 87.5284 125.197 99.4516 124.165 112.253L 10 112.195C 11.1361 74.3591 23.2184 39.2747 43.1883 10L 135.837 77.2402Z"></path></g></g></g><g id="g-root-tx_guidelin_1lw5m4lcg4r0-fill" data-item-order="0" transform="translate(554, 218)"><g id="tx_guidelin_1lw5m4lcg4r0-fill" stroke="none" fill="#443e5c"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="35.8" y="31" dominant-baseline="ideographic">Guidelines for </tspan><tspan x="22.7" y="49" dominant-baseline="ideographic">constructing valid </tspan><tspan x="15.98" y="67" dominant-baseline="ideographic">logical expressions.</tspan></text></g></g></g><g id="g-root-ic_row_v6qp1hcg4ci-fill" data-item-order="0" transform="translate(506, 386)"></g><g id="g-root-tx_symbolst_4nkithcg4r2-fill" data-item-order="0" transform="translate(86, 218)"><g id="tx_symbolst_4nkithcg4r2-fill" stroke="none" fill="#424736"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="17.6" y="31" dominant-baseline="ideographic">Symbols that combine </tspan><tspan x="35.46" y="49" dominant-baseline="ideographic">or modify atomic </tspan><tspan x="60.24" y="67" dominant-baseline="ideographic">propositions.</tspan></text></g></g></g><g id="g-root-tx_formatio_9mfydcg4jl-fill" data-item-order="0" transform="translate(548, 182)"><g id="tx_formatio_9mfydcg4jl-fill" stroke="none" fill="#443e5c"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="14.33" y="34" dominant-baseline="ideographic">Formation Rules</tspan></text></g></g></g><g id="g-root-tx_validand_v9v2h1cg4r1-fill" data-item-order="0" transform="translate(326, 170)"><g id="tx_validand_v9v2h1cg4r1-fill" stroke="none" fill="#32444a"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="13.2" y="28" dominant-baseline="ideographic">Valid and structured </tspan><tspan x="14.12" y="46" dominant-baseline="ideographic">logical expressions.</tspan></text></g></g></g><g id="g-root-ic_word_dju05hcbwn4-fill" data-item-order="0" transform="translate(374, 290)"></g><g id="g-root-ic_cond_qtf39hcbw1z-fill" data-item-order="0" transform="translate(290, 314)"></g><g id="g-root-ic_1_qnsthhceqkp-fill" data-item-order="0" transform="translate(458, 314)"></g><g id="g-root-tx_atomicfo_hs5wedbv1tw-fill" data-item-order="0" transform="translate(14, 338)"><g id="tx_atomicfo_hs5wedbv1tw-fill" stroke="none" fill="#374840"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="17.37" y="34" dominant-baseline="ideographic">Atomic Propositions</tspan></text></g></g></g><g id="g-root-tx_logicalc_zitft1bv2mj-fill" data-item-order="0" transform="translate(110, 158)"><g id="tx_logicalc_zitft1bv2mj-fill" stroke="none" fill="#424736"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="37.38" y="34" dominant-baseline="ideographic">Logical </tspan><tspan x="14.42" y="58" dominant-baseline="ideographic">Connectives</tspan></text></g></g></g><g id="g-root-tx_wellform_1lz9zk5cg5xe-fill" data-item-order="0" transform="translate(332.076171875, 110)"><g id="tx_wellform_1lz9zk5cg5xe-fill" stroke="none" fill="#32444a"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="17.7" y="34" dominant-baseline="ideographic">Well-formed </tspan><tspan x="31.42" y="58" dominant-baseline="ideographic">Formulas</tspan></text></g></g></g><g id="g-root-tx_parenthe_qvwzlxcg4jk-fill" data-item-order="0" transform="translate(638, 338)"><g id="tx_parenthe_qvwzlxcg4jk-fill" stroke="none" fill="#573e4d"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="13.62" y="34" dominant-baseline="ideographic">Parentheses</tspan></text></g></g></g><g id="g-root-tx_thebasic_1d2e151cg4jz-fill" data-item-order="0" transform="translate(32, 374)"><g id="tx_thebasic_1d2e151cg4jz-fill" stroke="none" fill="#374840"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="13.52" y="31" dominant-baseline="ideographic">The basic building </tspan><tspan x="19.65" y="49" dominant-baseline="ideographic">blocks of logical </tspan><tspan x="34.31" y="67" dominant-baseline="ideographic">statements.</tspan></text></g></g></g><g id="g-root-tx_toolsfor_dhc3t1cg4y3-fill" data-item-order="0" transform="translate(620, 373.607421875)"><g id="tx_toolsfor_dhc3t1cg4y3-fill" stroke="none" fill="#573e4d"><g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="15.33" y="31" dominant-baseline="ideographic">Tools for maintaining </tspan><tspan x="27.73" y="49" dominant-baseline="ideographic">clarity in complex </tspan><tspan x="20.12" y="67" dominant-baseline="ideographic">logical expressions.</tspan></text></g></g></g><g id="g-root-ic_1_90w4lhcbw92-fill" data-item-order="0" transform="translate(242, 386)"></g><g id="g-root-ic_stra_14306dhcai31-fill" data-item-order="0" transform="translate(362, 398)"></g><g id="g-root-tx_masterin_4gpe11bv3et-fill" data-item-order="0" transform="translate(110, 38)"><g id="tx_masterin_4gpe11bv3et-fill" stroke="none" fill="#484848"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="140.91" y="34" dominant-baseline="ideographic">Propositional Logic Syntax </tspan></text></g></g></g><g id="g-root-sy_5_cu_18gy98lcaj28-stroke" data-item-order="-71449" transform="translate(463.24951171875, 343.755859375)"><g id="sy_5_cu_18gy98lcaj28-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 21.3646 112.3316C 20.3601 99.7068 16.3302 87.9343 10 77.7392L 103.3361 10C 123.3401 39.3254 135.4294 74.4805 136.5293 112.3908L 21.3646 112.3316Z"></path></g></g></g><g id="g-root-sy_4_cu_mah7phcaia1-stroke" data-item-order="-71445" transform="translate(427, 271)"><g id="sy_4_cu_mah7phcaia1-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 39.4485 141.1687C 31.5362 131.8557 21.4613 124.4372 10 119.6894L 45.5779 10C 80.4046 22.4662 110.58 44.7084 132.7976 73.42L 39.4485 141.1687Z"></path></g></g></g><g id="g-root-sy_3_cu_4jtoatcahhe-stroke" data-item-order="-71441" transform="translate(343.9873046875, 260)"><g id="sy_3_cu_4jtoatcahhe-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 82.0987 127.2646C 76.1178 125.785 69.8631 125 63.425 125C 57.2918 125 51.3251 125.7124 45.6029 127.0591L 10 17.6761C 27.1074 12.6796 45.2033 10 63.925 10C 82.578 10 100.6097 12.6599 117.6616 17.6212L 82.0987 127.2646Z"></path></g></g></g><g id="g-root-sy_2_cu_1q9h7wlcaiv7-stroke" data-item-order="-71437" transform="translate(245.9755859375, 271.24609375)"><g id="sy_2_cu_1q9h7wlcaiv7-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 132.6076 119.2926C 120.9962 123.9486 110.7733 131.3334 102.7324 140.6537L 10 73.3525C 32.1782 44.6923 62.2858 22.4785 97.034 10L 132.6076 119.2926Z"></path></g></g></g><g id="g-root-sy_1_cu_1cyn6mdcahac-stroke" data-item-order="-71433" transform="translate(206, 343.935546875)"><g id="sy_1_cu_1cyn6mdcahac-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 135.8367 77.2402C 129.3397 87.5284 125.197 99.4516 124.1653 112.2533L 10 112.1946C 11.1361 74.3591 23.2184 39.2747 43.1883 10L 135.8367 77.2402Z"></path></g></g></g><g id="g-root-tx_guidelin_1lw5m4lcg4r0-stroke" data-item-order="0" transform="translate(554, 218)"></g><g id="g-root-ic_row_v6qp1hcg4ci-stroke" data-item-order="0" transform="translate(506, 386)"><g id="ic_row_v6qp1hcg4ci-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 56 42.800201L 27 42.800201L 27 24.80018L 56 24.80018M 36 18.79986L 36 11.999878L 56 11.999878M 36 48.800201L 36 56.000198L 56 56.000198M 10 10M 12 29.99988L 20 37.999802M 20 29.99988L 12 37.999802"></path></g></g></g><g id="g-root-tx_symbolst_4nkithcg4r2-stroke" data-item-order="0" transform="translate(86, 218)"></g><g id="g-root-tx_formatio_9mfydcg4jl-stroke" data-item-order="0" transform="translate(548, 182)"></g><g id="g-root-tx_validand_v9v2h1cg4r1-stroke" data-item-order="0" transform="translate(326, 170)"></g><g id="g-root-ic_word_dju05hcbwn4-stroke" data-item-order="0" transform="translate(374, 290)"><g id="ic_word_dju05hcbwn4-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 23 46L 23 52C 23 53.104568 23.895432 54 25 54L 55 54C 56.104568 54 57 53.104568 57 52L 57 16C 57 14.895431 56.104568 14 55 14L 25 14C 23.895432 14 23 14.895431 23 16L 23 22M 35 34L 57 34M 35 24L 57 24M 35 44L 57 44M 13 22L 33 22C 33 22 35 22 35 24L 35 44C 35 44 35 46 33 46L 13 46C 13 46 11 46 11 44L 11 24C 11 24 11 22 13 22M 16 28L 19 40L 23 28L 27 40L 30 28"></path></g></g></g><g id="g-root-ic_cond_qtf39hcbw1z-stroke" data-item-order="0" transform="translate(290, 314)"><g id="ic_cond_qtf39hcbw1z-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 10 10M 34.031998 47.5L 22.706001 39.5L 34.031998 31.5L 45.228001 39.5L 34.031998 47.5ZM 34.031998 31.5L 34.031998 13.526M 45.228001 39.5L 54.952 39.5C 55.495327 39.49947 56.016552 39.715069 56.400742 40.099258C 56.784931 40.483452 57.000534 41.004677 57 41.548L 57 54.473999M 22.706001 39.5L 13.048 39.5C 12.504674 39.49947 11.983448 39.715069 11.599258 40.099258C 11.215069 40.483452 10.999469 41.004677 11 41.548L 11 54.473999M 45.032001 29.556L 55.032001 19.556M 55.032001 29.556L 45.032001 19.556M 13.032 25.556L 16.944 29.556L 24.944 19.556"></path></g></g></g><g id="g-root-ic_1_qnsthhceqkp-stroke" data-item-order="0" transform="translate(458, 314)"><g id="ic_1_qnsthhceqkp-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 37 20L 37 13C 37 11.895431 36.104568 11 35 11L 13 11C 11.895431 11 11 11.895431 11 13L 11 55C 11 56.104568 11.895431 57 13 57L 35 57C 36.104568 57 37 56.104568 37 55L 37 48M 57 34L 19 34M 47 44L 57 34L 47 24"></path></g></g></g><g id="g-root-tx_atomicfo_hs5wedbv1tw-stroke" data-item-order="0" transform="translate(14, 338)"></g><g id="g-root-tx_logicalc_zitft1bv2mj-stroke" data-item-order="0" transform="translate(110, 158)"></g><g id="g-root-tx_wellform_1lz9zk5cg5xe-stroke" data-item-order="0" transform="translate(332.076171875, 110)"></g><g id="g-root-tx_parenthe_qvwzlxcg4jk-stroke" data-item-order="0" transform="translate(638, 338)"></g><g id="g-root-tx_thebasic_1d2e151cg4jz-stroke" data-item-order="0" transform="translate(32, 374)"></g><g id="g-root-tx_toolsfor_dhc3t1cg4y3-stroke" data-item-order="0" transform="translate(620, 373.607421875)"></g><g id="g-root-ic_1_90w4lhcbw92-stroke" data-item-order="0" transform="translate(242, 386)"><g id="ic_1_90w4lhcbw92-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 11 34C 11 46.702549 21.297451 57 34 57C 46.702549 57 57 46.702549 57 34C 57 21.297451 46.702549 11 34 11C 21.297451 11 11 21.297451 11 34M 31.5 34C 31.5 35.380714 32.619289 36.5 34 36.5C 35.380714 36.5 36.5 35.380714 36.5 34C 36.5 32.619289 35.380714 31.5 34 31.5C 32.619289 31.5 31.5 32.619289 31.5 34M 26.384001 34C 26.383682 43.613583 29.793575 51.407318 34 51.407318C 38.206429 51.407318 41.616318 43.613583 41.616001 34C 41.616318 24.386417 38.206429 16.592684 34 16.592684C 29.793575 16.592684 26.383682 24.386417 26.384001 34M 30.19261 40.595039C 38.518059 45.402107 46.972576 46.345921 49.075787 42.703049C 51.179001 39.060181 46.134377 32.210258 37.808609 27.40374C 29.483162 22.596674 21.028645 21.652859 18.92543 25.295731C 16.822218 28.938602 21.866844 35.788525 30.19261 40.595039M 18.926571 42.703609C 21.028805 46.347221 29.483185 45.40406 37.80909 40.597095C 46.134998 35.790131 51.178993 28.940004 49.074646 25.297611C 46.972412 21.653996 38.518036 22.597158 30.192125 27.404123C 21.866219 32.21109 16.822226 39.061218 18.926571 42.703609"></path></g></g></g><g id="g-root-ic_stra_14306dhcai31-stroke" data-item-order="0" transform="translate(362, 398)"><g id="ic_stra_14306dhcai31-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#484848" stroke-width="2"><g><path d="M 13 70C 13 74.970566 17.029438 79 22 79C 26.970562 79 31 74.970566 31 70C 31 65.029442 26.970562 61 22 61C 17.029438 61 13 65.029442 13 70M 37 61L 55 61L 55 79L 37 79ZM 70 61L 61 79L 79 79L 70 61ZM 50.5 46L 41.5 46M 55 29.5C 54.858925 24.589056 50.910942 20.641069 45.999996 20.5C 41.089054 20.641069 37.141068 24.589056 36.999996 29.499998C 37.067497 32.620064 38.778767 35.472179 41.5 37L 41.5 40L 50.5 40L 50.5 37C 53.221233 35.472179 54.932503 32.620064 55 29.5ZM 22 61L 22 53.5C 22 52.671574 22.671572 52 23.5 52L 68.5 52C 69.32843 52 70 52.671574 70 53.5L 70 61M 46 46L 46 61M 46 13L 46 16M 57.670002 17.83L 55.540001 19.959999M 62.5 28L 59.5 28M 34.329998 17.83L 36.459999 19.959999M 29.5 28L 32.5 28"></path></g></g></g><g id="g-root-tx_masterin_4gpe11bv3et-stroke" data-item-order="0" transform="translate(110, 38)"></g></g></g></svg>
`,
`Propositional logic syntax is built from **atomic propositions** (e.g., 'P', 'Q', 'R') — the indivisible units of meaning. These are combined using **logical connectives** such as '¬', '∧', '∨', '→', and '↔', which form more complex expressions. A **well-formed formula (WFF)** is any expression built according to the **formation rules**, which define how formulas can be recursively constructed from simpler components. **Parentheses** are essential for maintaining clarity, especially when multiple connectives are involved, ensuring expressions are structurally unambiguous.

In addition to these core concepts, [syntax trees](!/logic/propositional-logic/syntax/tree-builder) are used to visually represent the hierarchical structure of formulas, and **structural induction** is a key proof method for demonstrating properties of formulas (e.g., that all formulas have finite depth). These tools help validate and analyze the form of logical statements without reference to their truth value — staying fully within the domain of syntax.
`,
],
// Propositions (atomic formulas): e.g., P, Q, R

// Logical Connectives: ¬, ∧, ∨, →, ↔

// Well-formed formulas (WFFs): Built from propositions and connectives

// Formation rules: Define how to recursively build valid formulas

// Parentheses: Ensure unambiguous structure
      link:'/logic/propositional-logic/syntax'

    },
             {
            id:'semantics',
            title:'Semantics',
            link:'/logic/propositional-logic/semantics',
            content:[`In propositional logic, semantics refers to the study of the meaning of logical formulas. While syntax concerns itself with the formal structure and the rules for constructing well-formed formulas (WFFs), semantics addresses how these formulas are interpreted and how their truth-values are determined within a given model. The semantic analysis of logic allows us to rigorously define concepts such as truth, satisfiability, validity, and logical equivalence, which are central to formal reasoning.
              
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg width="858" height="874" viewBox="0 0 1158 1174" style="fill:none;margin-left:170px; stroke:none;fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style class="text-font-style fontImports" data-font-family="Roboto">@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&amp;display=block');</style><g id="items" style="isolation: isolate"><g id="blend" style="mix-blend-mode: normal"><g id="g-root-sy_7_cu_8zmaru14kdtky-fill" data-item-order="-222907" transform="translate(253.0966796875, 218)"><g id="sy_7_cu_8zmaru14kdtky-fill" stroke="none" fill="#7f64ea"><g><path d="M 178.903 10L 178.919 10L 178.935 94L 178.903 94C 164.789 94 151.193 96.2151 138.443 100.3166L 154.252 133.195C 142.381 136.34 131.412 141.702 121.815 148.811L 106.0076 115.936C 94.5018 123.572 84.2624 132.964 75.6716 143.729L 10 91.3479C 49.5782 41.7676 110.531 10 178.903 10Z"></path></g></g></g><g id="g-root-sy_6_cu_qs59fu14kdtdv-fill" data-item-order="-222903" transform="translate(205.9990234375, 299.34765625)"><g id="sy_6_cu_qs59fu14kdtdv-fill" stroke="none" fill="#de58a9"><g><path d="M 10 144.652C 10 161.165 11.8529 177.244 15.362 192.695L 97.2658 173.963C 95.1284 164.536 94 154.726 94 144.652C 94 140.727 94.1713 136.842 94.5069 133.003L 130.063 141.147C 130.51 128.698 133.327 116.853 138.077 106.0501L 102.5165 97.9057C 107.4157 84.971 114.289 73.0068 122.768 62.381L 57.0968 10C 27.6205 46.9255 10 93.7311 10 144.652Z"></path></g></g></g><g id="g-root-sy_5_cu_4lo7wq14kdslo-fill" data-item-order="-222899" transform="translate(211.36337280273438, 463.3115234375)"><g id="sy_5_cu_4lo7wq14kdslo-fill" stroke="none" fill="#1eabda"><g><path d="M 10 28.7314C 24.7048 93.4743 68.4931 147.167 126.901 175.345L 163.353 99.6446C 150.86 93.6173 139.462 85.68 129.537 76.2116L 158.068 53.5005C 148.933 45.6436 141.293 36.097 135.633 25.3457L 107.1004 48.0582C 100.1733 36.4092 94.9881 23.6034 91.9038 10L 10 28.7314Z"></path></g></g></g><g id="g-root-sy_4_cu_1lw4qh614kdrlx-fill" data-item-order="-222895" transform="translate(328.2635803222656, 528.315673828125)"><g id="sy_4_cu_1lw4qh614kdrlx-fill" stroke="none" fill="#e55753"><g><path d="M 103.7363 11.6848C 109.8887 11.6848 115.906 11.106 121.736 10L 121.736 46.4674C 135.637 44.5721 148.849 40.5126 161.022 34.6396L 197.481 110.337C 169.127 124.017 137.327 131.684 103.7366 131.684C 70.1491 131.684 38.3521 124.018 10 110.34L 46.452 34.6402C 58.6245 40.5128 71.8362 44.572 85.7363 46.4674L 85.7363 10C 91.5668 11.106 97.584 11.6848 103.7363 11.6848Z"></path></g></g></g><g id="g-root-sy_3_cu_18ko83u14kdt6u-fill" data-item-order="-222891" transform="translate(479.2861328125, 463.3720703125)"><g id="sy_3_cu_18ko83u14kdt6u-fill" stroke="none" fill="#92bd39"><g><path d="M 46.4586 175.28C 104.8521 147.106 148.632 93.4308 163.344 28.7069L 81.4349 10C 78.3382 23.6278 73.1329 36.4542 66.1802 48.1181L 37.67 25.375C 31.9991 36.1198 24.3494 45.6586 15.2061 53.5063L 43.714 76.2476C 33.8131 85.673 22.45 93.5766 10 99.5831L 46.4586 175.28Z"></path></g></g></g><g id="g-root-sy_2_cu_me76kq14kdsen-fill" data-item-order="-222887" transform="translate(509.9638671875, 299.3173828125)"><g id="sy_2_cu_me76kq14kdsen-fill" stroke="none" fill="#e0cb15"><g><path d="M 138.037 144.681C 138.037 161.207 136.181 177.299 132.667 192.761L 50.7573 174.054C 52.9037 164.608 54.037 154.777 54.037 144.681C 54.037 140.803 53.8698 136.964 53.5421 133.17L 17.977 141.277C 17.543 128.826 14.7381 116.979 10 106.1714L 45.5695 98.0641C 40.6613 85.0644 33.76 73.0429 25.2383 62.3722L 90.9169 10C 120.407 46.93 138.037 93.7469 138.037 144.681Z"></path></g></g></g><g id="g-root-sy_1_cu_1qd76ru14kdszs-fill" data-item-order="-222883" transform="translate(422.0164794921875, 218)"><g id="sy_1_cu_1qd76ru14kdszs-fill" stroke="none" fill="#3cc583"><g><path d="M 10 10C 78.3523 10.005 139.288 41.7588 178.864 91.3183L 113.185 143.69C 104.6292 132.977 94.4402 123.626 82.995 116.013L 67.1533 148.871C 57.5637 141.751 46.6003 136.378 34.7334 133.22L 50.5766 100.3592C 37.7978 96.2336 24.1672 94.0034 10.0162 94L 10 10Z"></path></g></g></g><g id="g-root-sy_0_cu_18mjnd614kds75-fill" data-item-order="-222879" transform="translate(326, 338)"><g id="sy_0_cu_18mjnd614kds75-fill" stroke="none" fill="#666666"><g><path d="M 202 106C 202 159.019 159.019 202 106 202C 52.9807 202 10 159.019 10 106C 10 52.9807 52.9807 10 106 10C 159.019 10 202 52.9807 202 106Z"></path></g></g></g><g id="g-root-ic_bala_588p614kks94-fill" data-item-order="0" transform="translate(470, 254)"></g><g id="g-root-ic_2_5upsa14kgkxu-fill" data-item-order="0" transform="translate(326, 254)"></g><g id="g-root-tx_logicali_1hckdu214kglxi-fill" data-item-order="0" transform="translate(44, 314)"><g id="tx_logicali_1hckdu214kglxi-fill" stroke="none" fill="#de58a9"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="31.38" y="34" dominant-baseline="ideographic">Logical </tspan><tspan x="13.65" y="58" dominant-baseline="ideographic">Implication</tspan></text></g></g></g><g id="g-root-tx_assignin_91hq1614kf5zd-fill" data-item-order="0" transform="translate(518, 134)"><g id="tx_assignin_91hq1614kf5zd-fill" stroke="none" fill="#374840"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="12.09" y="34" dominant-baseline="ideographic">Assigning truth </tspan><tspan x="39.54" y="58" dominant-baseline="ideographic">values to </tspan><tspan x="23.91" y="82" dominant-baseline="ideographic">propositions</tspan></text></g></g></g><g id="g-root-tx_models_1um5gy214kglcb-fill" data-item-order="0" transform="translate(710, 326)"><g id="tx_models_1um5gy214kglcb-fill" stroke="none" fill="#e0cb15"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="12.79" y="34" dominant-baseline="ideographic">Models</tspan></text></g></g></g><g id="g-root-tx_onepropo_m7bymi14kf85g-fill" data-item-order="0" transform="translate(14, 362)"><g id="tx_onepropo_m7bymi14kf85g-fill" stroke="none" fill="#573e4d"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="20.89" y="34" dominant-baseline="ideographic">One proposition </tspan><tspan x="16.78" y="58" dominant-baseline="ideographic">guaranteeing the </tspan><tspan x="22.29" y="82" dominant-baseline="ideographic">truth of another</tspan></text></g></g></g><g id="g-root-ic_1_zqwn4a14kgkjn-fill" data-item-order="0" transform="translate(230, 374)"></g><g id="g-root-ic_3_de6uq214kkutr-fill" data-item-order="0" transform="translate(566, 374)"></g><g id="g-root-tx_interpre_18issui14kf8cg-fill" data-item-order="0" transform="translate(668, 362)"><g id="tx_interpre_18issui14kf8cg-fill" stroke="none" fill="#46432d"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="22.78" y="34" dominant-baseline="ideographic">Interpretations </tspan><tspan x="43.55" y="58" dominant-baseline="ideographic">that make </tspan><tspan x="12.43" y="82" dominant-baseline="ideographic">propositions true</tspan></text></g></g></g><g id="g-root-ic_orga_1d0hq8a14kf6ki-fill" data-item-order="0" transform="translate(374, 386)"></g><g id="g-root-tx_proposit_htdvre14kf766-fill" data-item-order="0" transform="translate(332, 710)"><g id="tx_proposit_htdvre14kf766-fill" stroke="none" fill="#543a3a"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="42.31" y="34" dominant-baseline="ideographic">Propositions </tspan><tspan x="43.68" y="58" dominant-baseline="ideographic">always false </tspan><tspan x="16.88" y="82" dominant-baseline="ideographic">regardless of truth </tspan><tspan x="69.99" y="106" dominant-baseline="ideographic">values</tspan></text></g></g></g><g id="g-root-tx_truthass_v7cah614kgnbd-fill" data-item-order="0" transform="translate(524, 86)"><g id="tx_truthass_v7cah614kgnbd-fill" stroke="none" fill="#3cc583"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="51.89" y="34" dominant-baseline="ideographic">Truth </tspan><tspan x="16.85" y="58" dominant-baseline="ideographic">Assignments</tspan></text></g></g></g><g id="g-root-ic_2_v7cah614ki0p8-fill" data-item-order="0" transform="translate(266, 518)"></g><g id="g-root-tx_logicale_humtxm14kgmq7-fill" data-item-order="0" transform="translate(194, 86)"><g id="tx_logicale_humtxm14kgmq7-fill" stroke="none" fill="#7f64ea"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="37.38" y="34" dominant-baseline="ideographic">Logical </tspan><tspan x="15.97" y="58" dominant-baseline="ideographic">Equivalence</tspan></text></g></g></g><g id="g-root-ic_corr_4l1qtm14kje32-fill" data-item-order="0" transform="translate(530, 518)"></g><g id="g-root-tx_satisfia_8xqvii14kgm4l-fill" data-item-order="0" transform="translate(74, 554)"><g id="tx_satisfia_8xqvii14kgm4l-fill" stroke="none" fill="#1eabda"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="13.89" y="34" dominant-baseline="ideographic">Satisfiability</tspan></text></g></g></g><g id="g-root-tx_tautolog_1up9udm14kgmio-fill" data-item-order="0" transform="translate(650, 554)"><g id="tx_tautolog_1up9udm14kgmio-fill" stroke="none" fill="#92bd39"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="17.5" y="34" dominant-baseline="ideographic">Tautologies</tspan></text></g></g></g><g id="g-root-tx_proposit_1hbbfnu14kf6dh-fill" data-item-order="0" transform="translate(50, 590)"><g id="tx_proposit_1hbbfnu14kf6dh-fill" stroke="none" fill="#32444a"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="15.42" y="34" dominant-baseline="ideographic">Propositions that </tspan><tspan x="14.3" y="58" dominant-baseline="ideographic">can be true under </tspan><tspan x="43.33" y="82" dominant-baseline="ideographic">some truth </tspan><tspan x="34.34" y="106" dominant-baseline="ideographic">assignments</tspan></text></g></g></g><g id="g-root-ic_24px_1hgxpfu14ki1vx-fill" data-item-order="0" transform="translate(398, 583)"></g><g id="g-root-tx_proposit_zlwufe14kf6z3-fill" data-item-order="0" transform="translate(620, 590)"><g id="tx_proposit_zlwufe14kf6z3-fill" stroke="none" fill="#424736"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="42.31" y="34" dominant-baseline="ideographic">Propositions </tspan><tspan x="48.02" y="58" dominant-baseline="ideographic">always true </tspan><tspan x="16.88" y="82" dominant-baseline="ideographic">regardless of truth </tspan><tspan x="69.99" y="106" dominant-baseline="ideographic">values</tspan></text></g></g></g><g id="g-root-tx_contradi_13zuxai14kglcc-fill" data-item-order="0" transform="translate(350, 674)"><g id="tx_contradi_13zuxai14kglcc-fill" stroke="none" fill="#e55753"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="16.07" y="34" dominant-baseline="ideographic">Contradictions</tspan></text></g></g></g><g id="g-root-tx_coresema_i093pm14kds76-fill" data-item-order="0" transform="translate(206, 38)"><g id="tx_coresema_i093pm14kds76-fill" stroke="none" fill="#484848"><g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="14.64" y="34" dominant-baseline="ideographic">Core Semantic Concepts in Propositional Logic</tspan></text></g></g></g><g id="g-root-tx_proposit_1hjflsa14kdssr-fill" data-item-order="0" transform="translate(170, 134)"><g id="tx_proposit_1hjflsa14kdssr-fill" stroke="none" fill="#443e5c"><g><text style="font: 20px Roboto, sans-serif; white-space: pre;" font-size="20px" font-family="Roboto, sans-serif"><tspan x="14.24" y="34" dominant-baseline="ideographic">Propositions with </tspan><tspan x="30.61" y="58" dominant-baseline="ideographic">identical truth </tspan><tspan x="22.51" y="82" dominant-baseline="ideographic">values under all </tspan><tspan x="34.39" y="106" dominant-baseline="ideographic">assignments</tspan></text></g></g></g><g id="g-root-sy_7_cu_8zmaru14kdtky-stroke" data-item-order="-222907" transform="translate(253.0966796875, 218)"><g id="sy_7_cu_8zmaru14kdtky-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 178.9034 10L 178.9191 10L 178.9352 94L 178.9034 94C 164.7895 94 151.193 96.2151 138.4426 100.3166L 154.2517 133.1951C 142.3807 136.34 131.4118 141.7021 121.8152 148.8113L 106.0076 115.9364C 94.5018 123.572 84.2624 132.9637 75.6716 143.7289L 10 91.3479C 49.5782 41.7676 110.5309 10 178.9034 10Z"></path></g></g></g><g id="g-root-sy_6_cu_qs59fu14kdtdv-stroke" data-item-order="-222903" transform="translate(205.9990234375, 299.34765625)"><g id="sy_6_cu_qs59fu14kdtdv-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 10 144.6523C 10 161.1647 11.8529 177.2443 15.362 192.6945L 97.2658 173.9632C 95.1284 164.5361 94 154.726 94 144.6523C 94 140.727 94.1713 136.8416 94.5069 133.0034L 130.0628 141.1468C 130.5098 128.6979 133.327 116.8531 138.077 106.0501L 102.5165 97.9057C 107.4157 84.971 114.2889 73.0068 122.7685 62.381L 57.0968 10C 27.6205 46.9255 10 93.7311 10 144.6523Z"></path></g></g></g><g id="g-root-sy_5_cu_4lo7wq14kdslo-stroke" data-item-order="-222899" transform="translate(211.36337280273438, 463.3115234375)"><g id="sy_5_cu_4lo7wq14kdslo-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 10 28.7314C 24.7048 93.4743 68.4931 147.1666 126.9012 175.3446L 163.3532 99.6446C 150.8601 93.6173 139.4616 85.68 129.5366 76.2116L 158.0679 53.5005C 148.9331 45.6436 141.2932 36.097 135.6334 25.3457L 107.1004 48.0582C 100.1733 36.4092 94.9881 23.6034 91.9038 10L 10 28.7314Z"></path></g></g></g><g id="g-root-sy_4_cu_1lw4qh614kdrlx-stroke" data-item-order="-222895" transform="translate(328.2635803222656, 528.315673828125)"><g id="sy_4_cu_1lw4qh614kdrlx-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 103.7363 11.6848C 109.8887 11.6848 115.9058 11.106 121.7363 10L 121.7363 46.4674C 135.6371 44.5721 148.8494 40.5126 161.0224 34.6396L 197.481 110.3365C 169.1269 124.0169 137.3272 131.6844 103.7366 131.6844C 70.1491 131.6844 38.3521 124.0183 10 110.3403L 46.452 34.6402C 58.6245 40.5128 71.8362 44.572 85.7363 46.4674L 85.7363 10C 91.5668 11.106 97.584 11.6848 103.7363 11.6848ZM 103.974 215.6844L 103.5001 215.6844"></path></g></g></g><g id="g-root-sy_3_cu_18ko83u14kdt6u-stroke" data-item-order="-222891" transform="translate(479.2861328125, 463.3720703125)"><g id="sy_3_cu_18ko83u14kdt6u-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 46.4586 175.28C 104.8521 147.1064 148.6319 93.4308 163.3443 28.7069L 81.4349 10C 78.3382 23.6278 73.1329 36.4542 66.1802 48.1181L 37.67 25.375C 31.9991 36.1198 24.3494 45.6586 15.2061 53.5063L 43.714 76.2476C 33.8131 85.673 22.45 93.5766 10 99.5831L 46.4586 175.28Z"></path></g></g></g><g id="g-root-sy_2_cu_me76kq14kdsen-stroke" data-item-order="-222887" transform="translate(509.9638671875, 299.3173828125)"><g id="sy_2_cu_me76kq14kdsen-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 138.037 144.6815C 138.037 161.2069 136.1813 177.299 132.6667 192.7605L 50.7573 174.0536C 52.9037 164.6078 54.037 154.777 54.037 144.6815C 54.037 140.803 53.8698 136.9637 53.5421 133.1702L 17.977 141.2765C 17.543 128.8262 14.7381 116.9787 10 106.1714L 45.5695 98.0641C 40.6613 85.0644 33.76 73.0429 25.2383 62.3722L 90.9169 10C 120.4073 46.93 138.037 93.7469 138.037 144.6815Z"></path></g></g></g><g id="g-root-sy_1_cu_1qd76ru14kdszs-stroke" data-item-order="-222883" transform="translate(422.0164794921875, 218)"><g id="sy_1_cu_1qd76ru14kdszs-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 10 10C 78.3523 10.005 139.2878 41.7588 178.8635 91.3183L 113.1849 143.6905C 104.6292 132.9773 94.4402 123.6258 82.995 116.0131L 67.1533 148.8712C 57.5637 141.7514 46.6003 136.3777 34.7334 133.2202L 50.5766 100.3592C 37.7978 96.2336 24.1672 94.0034 10.0162 94L 10 10Z"></path></g></g></g><g id="g-root-sy_0_cu_18mjnd614kds75-stroke" data-item-order="-222879" transform="translate(326, 338)"><g id="sy_0_cu_18mjnd614kds75-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 202 106C 202 159.0193 159.0193 202 106 202C 52.9807 202 10 159.0193 10 106C 10 52.9807 52.9807 10 106 10C 159.0193 10 202 52.9807 202 106Z"></path></g></g></g><g id="g-root-ic_bala_588p614kks94-stroke" data-item-order="0" transform="translate(470, 254)"><g id="ic_bala_588p614kks94-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 13 57L 13 35C 13 33.895432 13.895431 33 15 33L 53 33C 54.104568 33 55 33.895432 55 35L 55 57M 21 39L 46 39M 34 37L 34 57M 29 57L 39 57M 10 10M 21 49L 24 39L 27 49M 28 49C 28 51.209141 26.209139 53 24 53C 21.790861 53 20 51.209141 20 49ZM 41 49L 44 39L 47 49M 48 49C 48 51.209141 46.209141 53 44 53C 41.790863 53 40 51.209141 40 49ZM 43.799999 33C 41.9217 29.315577 38.135582 26.995998 34 26.995998C 29.864422 26.995998 26.078304 29.315577 24.200001 33M 27.5 17.5C 27.5 21.089851 30.410151 24 34 24C 37.589851 24 40.5 21.089851 40.5 17.5C 40.5 13.91015 37.589851 11 34 11C 30.410151 11 27.5 13.91015 27.5 17.5Z"></path></g></g></g><g id="g-root-ic_2_5upsa14kgkxu-stroke" data-item-order="0" transform="translate(326, 254)"><g id="ic_2_5upsa14kgkxu-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 11 34C 10.997505 41.906059 17.405937 48.316513 25.312 48.316513C 33.218063 48.316513 39.626495 41.906059 39.624001 34C 39.626495 26.093937 33.218063 19.683483 25.312 19.683483C 17.405937 19.683483 10.997505 26.093937 11 34M 28.375999 34C 28.373505 41.906059 34.781937 48.316513 42.688 48.316513C 50.594063 48.316513 57.002495 41.906059 57 34C 57.002495 26.093937 50.594063 19.683483 42.688 19.683483C 34.781937 19.683483 28.373505 26.093937 28.375999 34M 20.237999 47.383999L 47.206001 20.416M 11.388 37.323997L 28.634001 20.077999M 39.169998 47.875999L 56.563999 30.482M 29.288 28.974001L 14.684 43.577999M 52.807999 23.880001L 39.190002 37.498001"></path></g></g></g><g id="g-root-tx_logicali_1hckdu214kglxi-stroke" data-item-order="0" transform="translate(44, 314)"></g><g id="g-root-tx_assignin_91hq1614kf5zd-stroke" data-item-order="0" transform="translate(518, 134)"></g><g id="g-root-tx_models_1um5gy214kglcb-stroke" data-item-order="0" transform="translate(710, 326)"></g><g id="g-root-tx_onepropo_m7bymi14kf85g-stroke" data-item-order="0" transform="translate(14, 362)"></g><g id="g-root-ic_1_zqwn4a14kgkjn-stroke" data-item-order="0" transform="translate(230, 374)"><g id="ic_1_zqwn4a14kgkjn-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 30 15.5C 30 17.985281 27.985281 20 25.5 20L 16.5 20C 14.014719 20 12 17.985281 12 15.5C 12 13.014719 14.014719 11 16.5 11L 25.5 11C 27.985281 11 30 13.014719 30 15.5ZM 21 38L 11 32.466L 21 26L 31 32L 21 38ZM 21 26L 21 20M 21 38L 21 44.756001M 43 27L 57 27L 57 37L 43 37ZM 30.444 32L 42.712002 32M 50 37L 50 41.956001C 49.998898 43.084415 49.084415 43.998898 47.956001 44L 36 44M 15 51C 15 54.313709 17.686291 57 21 57C 24.313709 57 27 54.313709 27 51C 27 47.686295 24.313709 45 21 45C 17.686291 45 15 47.686295 15 51"></path></g></g></g><g id="g-root-ic_3_de6uq214kkutr-stroke" data-item-order="0" transform="translate(566, 374)"><g id="ic_3_de6uq214kkutr-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 12.562 36.23C 12.563679 26.40909 19.371765 17.900902 28.953245 15.745562C 38.534729 13.59022 48.330441 18.363407 52.537548 27.237556C 56.744652 36.11171 54.239456 46.716579 46.506001 52.77M 46.436001 44.77L 46.433998 52.77L 55.438 52.77M 23.434 36.23L 33.562 36.23L 39.354 43.467999"></path></g></g></g><g id="g-root-tx_interpre_18issui14kf8cg-stroke" data-item-order="0" transform="translate(668, 362)"></g><g id="g-root-ic_orga_1d0hq8a14kf6ki-stroke" data-item-order="0" transform="translate(374, 386)"><g id="ic_orga_1d0hq8a14kf6ki-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 10 10M 46.375 58L 31.625 58M 99.375198 45L 49.375 45C 47.718159 45 46.375 46.343159 46.375 48L 46.375 68C 46.375 69.656799 47.718159 71 49.375 71L 99.375198 71C 101.031998 71 102.375198 69.656799 102.375198 68L 102.375198 48C 102.375198 46.343159 101.031998 45 99.375198 45ZM 22.625 67C 27.59556 67 31.625 62.970402 31.625 58C 31.625 53.029598 27.59556 49 22.625 49C 17.65444 49 13.625 53.029598 13.625 58C 13.625 62.970402 17.65444 67 22.625 67Z"></path></g></g></g><g id="g-root-tx_proposit_htdvre14kf766-stroke" data-item-order="0" transform="translate(332, 710)"></g><g id="g-root-tx_truthass_v7cah614kgnbd-stroke" data-item-order="0" transform="translate(524, 86)"></g><g id="g-root-ic_2_v7cah614ki0p8-stroke" data-item-order="0" transform="translate(266, 518)"><g id="ic_2_v7cah614ki0p8-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 11 26.743999L 15 26.743999C 16.104568 26.743999 17 27.639431 17 28.743999L 17 52.743999C 17 53.848568 16.104568 54.743999 15 54.743999L 11 54.743999M 17 48.743999C 31.677999 56.195999 30.962 55.214001 43.529999 55.214001C 48.793999 55.214001 51.445999 51.784 52.993999 46.757999L 52.993999 46.726002L 56.807999 33.926003L 56.807999 33.902C 57.173473 32.693687 56.947109 31.383759 56.19733 30.368172C 55.447552 29.352585 54.262356 28.750532 53 28.743999L 43.200001 28.743999C 41.959175 28.744074 40.788578 28.168299 40.031242 27.185404C 39.273903 26.202511 39.015591 24.923801 39.332001 23.723999L 41.096001 17.035999C 41.518055 15.430897 40.728928 13.754107 39.223091 13.056303C 37.717247 12.358499 35.927795 12.84038 34.976002 14.200001L 25.200001 28.049999C 24.450623 29.112122 23.231873 29.743874 21.931999 29.743999L 17 29.743999"></path></g></g></g><g id="g-root-tx_logicale_humtxm14kgmq7-stroke" data-item-order="0" transform="translate(194, 86)"></g><g id="g-root-ic_corr_4l1qtm14kje32-stroke" data-item-order="0" transform="translate(530, 518)"><g id="ic_corr_4l1qtm14kje32-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 15 45L 15 39M 27 45L 27 39M 15 45L 27 45M 21 57L 21 49M 21 28L 21 38M 26 57L 27 45L 31 45L 31 38C 31 32.477154 26.522848 28 21 28C 15.477153 28 11 32.477154 11 38L 11 45L 15 45L 16 57ZM 14 18C 14 21.865993 17.134007 25 21 25C 24.865993 25 28 21.865993 28 18C 28 14.134007 24.865993 11 21 11C 17.134007 11 14 14.134007 14 18ZM 14.8 14.756001C 17.020029 16.842838 19.953133 18.003202 23 18C 24.696709 18.002375 26.37451 17.64377 27.922001 16.948M 37 45L 53 45C 55.209141 45 57 43.209141 57 41L 57 15C 57 12.790861 55.209141 11 53 11L 30 11M 38 29L 42.139999 32.737999C 42.355804 32.932678 42.645634 33.023838 42.934025 32.98774C 43.222416 32.951645 43.480835 32.791862 43.641998 32.549999L 50 23"></path></g></g></g><g id="g-root-tx_satisfia_8xqvii14kgm4l-stroke" data-item-order="0" transform="translate(74, 554)"></g><g id="g-root-tx_tautolog_1up9udm14kgmio-stroke" data-item-order="0" transform="translate(650, 554)"></g><g id="g-root-tx_proposit_1hbbfnu14kf6dh-stroke" data-item-order="0" transform="translate(50, 590)"></g><g id="g-root-ic_24px_1hgxpfu14ki1vx-stroke" data-item-order="0" transform="translate(398, 583)"><g id="ic_24px_1hgxpfu14ki1vx-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="2"><g><path d="M 12 57L 24.992481 49.575802C 25.61562 49.219799 26.0002 48.556999 26.0002 47.839401L 26.0002 44M 26.0002 44L 20.894539 33.788799C 20.40056 32.8008 19.19924 32.400398 18.211281 32.894402L 12 36M 26.0002 44L 26.0002 44C 27.921101 44 29.7633 43.237 31.121599 41.878601L 32.333401 40.666599C 33.4006 39.5994 34 38.152199 34 36.6432L 34 23.131859M 21.000141 34L 26.23774 15.66864C 26.7236 13.96818 27.900841 12.5497 29.48266 11.758802L 29.643881 11.67819C 31.3664 10.816986 33.443199 11.772344 33.910202 13.64062L 33.910202 13.64062C 33.969803 13.8793 34 14.1244 34 14.37044L 34 23.131859M 28.00024 29L 28.00024 23.944401C 28.00024 23.4123 28.14176 22.88978 28.410299 22.430401L 28.410299 22.430401C 29.568541 20.449139 32.431999 20.4492 33.59 22.430519L 34 23.131859M 56 57L 43.007599 49.575802C 42.384399 49.219799 41.999802 48.556999 41.999802 47.839401L 41.999802 44M 41.999802 44L 47.1054 33.788799C 47.5994 32.8008 48.8008 32.400398 49.788799 32.894402L 56 36M 41.999802 44L 41.999802 44C 40.079002 44 38.236603 43.237 36.878403 41.878601L 35.666599 40.666599C 34.5994 39.5994 34 38.152199 34 36.6432L 34 23.131859M 46.999802 34L 41.762199 15.66864C 41.276398 13.96818 40.099197 12.5497 38.517403 11.758802L 38.356201 11.67819C 36.633598 10.816986 34.556801 11.772344 34.089798 13.64062L 34.089798 13.64062C 34.030197 13.8793 34 14.1244 34 14.37044L 34 23.131859M 39.999802 29L 39.999802 23.944401C 39.999802 23.4123 39.8582 22.88978 39.5896 22.430401L 39.5896 22.430401C 38.4314 20.449139 35.568001 20.4492 34.41 22.430519L 34 23.131859"></path></g></g></g><g id="g-root-tx_proposit_zlwufe14kf6z3-stroke" data-item-order="0" transform="translate(620, 590)"></g><g id="g-root-tx_contradi_13zuxai14kglcc-stroke" data-item-order="0" transform="translate(350, 674)"></g><g id="g-root-tx_coresema_i093pm14kds76-stroke" data-item-order="0" transform="translate(206, 38)"></g><g id="g-root-tx_proposit_1hjflsa14kdssr-stroke" data-item-order="0" transform="translate(170, 134)"></g></g></g></svg>
              `
              ,
             
              
              `
              Truth values: T (true), F (false)
              
              Interpretations / Models: Assignments of truth values to variables
              
              Truth tables: Show truth values under all possible interpretations
              
              Semantic equivalence: e.g., P → Q ≡ ¬P ∨ Q
              
              Tautology / Contradiction / Contingency
              
              Model: An interpretation where a formula is true
              
              Satisfiability: Whether a formula is true in some interpretation`
                           

            ]
          },
          {
            id:'properties',
            title:'Properties of Propositions',
            content:`Propositions in classical logic have several important properties. 
            Here are a few key ones:
## 1.Logical Equivalence:

Two propositions $P$ and $Q$ are logically equivalent (denoted $P≡Q$) if they have the same truth value in every possible interpretation.
@academic[example:Example
\t\t\t\t\t\t$P∨Q≡Q∨P$
(Commutativity of disjunction)]@
Read more about [equivalence](!/logic/propositional-logic/semantics/equivalences).
## 2.Consistency & Inconsistency:

A set of propositions is consistent if it is possible for all of them to be true at the same time.
A set of propositions is inconsistent if they cannot all be true simultaneously (i.e., they lead to a contradiction).
@academic[example:Example
The set {"It is raining", "It is not raining"} is inconsistent.
The set {"It is raining", "The ground is wet"} is consistent.]@
@academic[pitfall,aside:true,width:35%:Checking the members one at a time
Each of $P \\lor Q$, $\\neg P$, $\\neg Q$ is satisfiable on its own, yet the set is not consistent: $\\neg P$ and $\\neg Q$ force $P = Q = F$, where $P \\lor Q$ is F. No row makes all three true, so the set is inconsistent.
[Read more](!#pitfall-checking-the-members-one-at-a-time)]@
To test a set for consistency, list every interpretation of its variables and evaluate all members of the set in each one. The set is consistent exactly when at least one row shows T for every member at once. A single such row is enough, and if there is none, the set is inconsistent.
## 3.Implication (Entailment / Logical Consequence):

A proposition $Q$ is a logical consequence of $P$ (denoted $P⊨Q$ — the [double turnstile](!/logic/propositional-logic/semantics/tautology#notation), one of the standard [logic symbols](!/math-symbols/math-logic)) if whenever $P$ is true, $Q$ must also be true.
@academic[example:Example
\t\t\t\t\t\t$P=$ "It is raining."
\t\t\t\t\t\t$Q=$ "It is raining or it is snowing."
Whenever $P$ is true, $Q$ is true as well, so $Q$ logically follows from $P$. By contrast, "The ground is wet" does not follow from $P$ by logic alone: it is a fact about the world, not about the form of the sentences.]@
@academic[pitfall,aside:true,width:35%:Reversing the entailment
From $P \\models P \\lor Q$, concluding $P \\lor Q \\models P$ fails at the row $P = F$, $Q = T$, where $P \\lor Q$ is T and $P$ is F. The entailment holds in one direction only.
[Read more](!#pitfall-reversing-the-entailment)]@
To check a claim $P \\models Q$, go through the interpretations in which $P$ is true and confirm that $Q$ is true in each of them. Rows in which $P$ is false place no demand on $Q$, so they can be skipped. The two propositions play different roles: $P$ selects the rows, and $Q$ is tested in them.
Read more about logical [implications](!/logic/propositional-logic/semantics/implication).
## 4. Independence:

A proposition is independent of another if neither one logically determines the truth value of the other.
@academic[example:Example
"It is raining" and "The stock market is up" are independent because knowing one does not tell us anything about the other.]@
## 5.Validity & Invalidity:

A proposition is valid if it is true in all possible interpretations (i.e., a [tautology](!/logic/propositional-logic/semantics/tautology)).
A proposition is invalid if it is not true in all interpretations (i.e., it is either a [contingency or a contradiction](!/logic/propositional-logic/semantics/contradiction)).

@academic[pitfall,aside:true,width:35%:Reading invalid as always false
Calling $P \\to Q$ always false because it is invalid ignores the row $P = F$, $Q = F$, where it is T. Invalid only means false in at least one row (here $P = T$, $Q = F$); $P \\to Q$ is a contingency and is satisfiable.
[Read more](!#pitfall-reading-invalid-as-always-false)]@
Validity is an important concept in logic because valid statements are universally true, meaning they hold regardless of the truth values of their components.

## 6.Satisfiability & Unsatisfiability:

A proposition is satisfiable if there is at least one interpretation where it is true (i.e., a [tautology or a contingency](!/logic/propositional-logic/semantics/tautology)).
A proposition is unsatisfiable if it is false in all possible interpretations (i.e., a [contradiction](!/logic/propositional-logic/semantics/contradiction)).
            `
          },
          {
            id:'proofs',
            title:`Proof System`,
            content:`
## Hilbert Proof System in Propositional Logic

## A. Axioms (3 Schemas)

### A1: **A → (B → A)**
**Self-evidence axiom**: Any proposition implies that any other proposition implies the first one. This captures the idea that if something is true, it remains true regardless of what other assumptions you make.

### A2: **(A → (B → C)) → ((A → B) → (A → C))**
**Distribution axiom**: If A implies that B implies C, and A also implies B, then A must imply C directly. This enables chain reasoning and logical distribution.

### A3: **(¬B → ¬A) → (A → B)**
**Contrapositive axiom**: If the negation of B implies the negation of A, then A implies B. It gives one direction of the equivalence between a statement and its contrapositive; the other direction, from "A implies B" to "not B implies not A", is provable from the axioms.

@academic[pitfall,aside:true,width:35%:Taking the inverse for the contrapositive
Writing $\\neg A \\to \\neg B$ as the contrapositive of $A \\to B$ fails at the row $A = F$, $B = T$: there $A \\to B$ is T but $\\neg A \\to \\neg B$ is F. The contrapositive is $\\neg B \\to \\neg A$, which matches $A \\to B$ in every row.
[Read more](!#pitfall-taking-the-inverse-for-the-contrapositive)]@
In A3 the two letters change places as they gain their negations: $B$, the consequent of the conclusion $A \\to B$, stands negated before the arrow in the hypothesis, and $A$ stands negated after it. With $A$ = "it rains" and $B$ = "the ground is wet", the hypothesis reads "if the ground is not wet, then it does not rain", and the conclusion reads "if it rains, the ground is wet".

## B. Premises

### Definition
Premises are the starting assumptions in a proof. They serve as the foundation from which conclusions are derived.

### Types:
1. **Logical premises**: The axiom schemas above, universally valid
2. **Domain premises**: Specific assumptions given for a particular proof
3. **Temporary premises**: Assumptions made for conditional or indirect proofs

### Role in proofs:
Premises establish the initial truth conditions. All subsequent steps must follow logically from these starting points using valid inference rules.

## C. Inference Rules

### Modus Ponens (MP)
**Rule**: From A and A → B, derive B
**Purpose**: The only inference rule needed in pure Hilbert systems. It allows you to detach the consequent of an implication when you have both the implication and its antecedent.

### Substitution (Implicit)
**Rule**: Replace variables in axiom schemas with any well-formed formulas
**Purpose**: Generates specific instances of the general axiom patterns for use in particular proofs.

### Proof Construction
@academic[pitfall,aside:true,width:35%:Affirming the consequent
Deriving $A$ from $A \\to B$ and $B$ is not modus ponens: at the row $A = F$, $B = T$ both premises are T while $A$ is F. Modus ponens needs the antecedent $A$, and then gives $B$.
[Read more](!#pitfall-affirming-the-consequent)]@
A proof is a finite sequence of formulas where each formula is either:
- A premise (axiom or assumption)
- Derived from previous formulas by Modus Ponens

The system is complete (proves all tautologies) and sound (proves only tautologies).

Even a formula as plain as $A \\to A$ is not an axiom here, so it has to be derived. Every line of the derivation must be an instance of A1, A2 or A3, or follow from two earlier lines by modus ponens; nothing else may be written down, however obvious it looks.


A proof in this system may be long, but checking it is mechanical. Each line is compared with the three axiom patterns, or with two earlier lines and the shape of modus ponens. No idea of what the formulas mean is needed for the check, which is why such proofs can be verified by a computer.

@academic[punchline:Three axiom patterns and one rule are enough to prove every tautology, and nothing but tautologies.]@`
          }
          ,{
            id:'pitfalls',
            title:'Common Pitfalls',
            content:`Five slips account for many wrong answers on the topics of this page. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`
          }
   
        

           //     {
        //     id:'',
        //     title:'',
        //     content:``
        //   },
  ]

  // Four questions written from scratch — this hub page had no faqQuestions.
  // They target content no dedicated page owns: the Hilbert system and the
  // soundness/completeness line (proofs section), logical consequence
  // (properties #3), and "what is a proposition" (implicit in the intro;
  // logic/definitions has a version but renders no FAQ block). Consistency
  // was skipped to avoid duplicating the inconsistent-premises answer on
  // /logic/truth-tables/contradictions.
  // FAQ pass 2026-10-31: kept the four questions. Added invalid versus always
  // false (pitfall box under Validity & Invalidity, no heading asks it) and
  // the five-line derivation of A → A (fact box under Proof Construction).
  // Consistency still skipped, as above.
  const faqQuestions = {
    obj1: {
      question: "What is a proposition in logic?",
      answer: "A proposition is a declarative statement that is either true or false — it has exactly one definite truth value, even if we do not know which. 'It is raining' and '7 is prime' are propositions; questions, commands, and exclamations are not, since they cannot be assigned a truth value. Propositional logic studies how such statements combine through connectives like AND, OR, and NOT.",
      sectionId: "properties"
    },
    obj2: {
      question: "What is logical consequence in propositional logic?",
      answer: "A proposition Q is a logical consequence of P, written P ⊨ Q, when every interpretation that makes P true also makes Q true — the truth of P guarantees the truth of Q. Unlike the connective P → Q, which is a formula that may be true or false, entailment is a claim about all interpretations at once. With several premises, Γ ⊨ Q means every model of the premises satisfies Q.",
      sectionId: "properties"
    },
    obj3: {
      question: "What is a Hilbert proof system?",
      answer: "A Hilbert system derives theorems from a minimal fixed base: three axiom schemas — A → (B → A), (A → (B → C)) → ((A → B) → (A → C)), and (¬B → ¬A) → (A → B) — plus one inference rule, modus ponens. A proof is a finite sequence of formulas, each an axiom instance, a premise, or a modus ponens result. The system proves exactly the tautologies.",
      sectionId: "proofs"
    },
    obj4: {
      question: "What is the difference between soundness and completeness?",
      answer: "Soundness says a proof system proves only true things: every formula it derives is valid. Completeness says it proves all of them: every valid formula has a derivation. Together they guarantee that the syntactic notion 'provable' (⊢) and the semantic notion 'valid' (⊨) pick out exactly the same formulas. The two turnstiles are catalogued in [tautology notation](!/logic/propositional-logic/semantics/tautology#notation).",
      sectionId: "proofs"
    },
    obj5: {
      question: "Does invalid mean always false in logic?",
      answer: "No. Invalid only means the formula is false in at least one row of its truth table, while a contradiction is false in every row. Most invalid formulas are contingencies: $P \\to Q$ is invalid because it is F at $P = T$, $Q = F$, yet it is T in the other three rows, so it is satisfiable. Invalid covers contingencies and contradictions; unsatisfiable covers contradictions only.",
      sectionId: "properties"
    },
    obj6: {
      question: "How do you prove A → A in a Hilbert system?",
      answer: "In five lines, since $A \\to A$ is not an axiom. Take the A2 instance $(A \\to ((A \\to A) \\to A)) \\to ((A \\to (A \\to A)) \\to (A \\to A))$ and the A1 instance $A \\to ((A \\to A) \\to A)$; modus ponens gives $(A \\to (A \\to A)) \\to (A \\to A)$. The A1 instance $A \\to (A \\to A)$ and modus ponens once more give $A \\to A$.",
      sectionId: "proofs"
    }
  }

  return {
    props: {
      keyWords,
      introContent,
      propositionalLogicSections,
      faqQuestions
    },
    // Optional: revalidate the page after a certain period (in seconds)
    revalidate: 86400 // Regenerate once per day
  }
}