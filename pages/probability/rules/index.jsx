// Surfaced on the /probability hub via buildSectionData extraction.
// Kept at the very top: first match wins, and commented-out code below
// contains apostrophes that corrupt extraction further down the file.
const hubMeta = {
  name: 'Rules of Probability',
  hubDescription: 'The working toolkit of probability: axiomatic bounds, complement and difference rules, addition and inclusion-exclusion, multiplication and chain rules, the law of total probability, and the Bayes theorem — each stated formally and illustrated.',
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="64" rx="4" fill="#ffffff" stroke="#185FA5" stroke-width="1.2"/><rect x="8" y="8" width="4" height="64" fill="#185FA5"/><rect x="16" y="13" width="24.0" height="8" rx="2" fill="#185FA5"/><text x="28.0" y="19" font-family="Georgia,serif" font-size="4.8" fill="#ffffff" text-anchor="middle" font-weight="700">RULES</text><text x="42" y="36" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="middle" font-style="italic">P(A&#7580;) = 1 &#8722; P(A)</text><text x="42" y="50" font-family="Georgia,serif" font-size="5.8" fill="#042C53" text-anchor="middle" font-style="italic">P(A&#8745;B) = P(A)P(B|A)</text><line x1="16" y1="58" x2="66" y2="58" stroke="#B5D4F4" stroke-width="0.8" stroke-linecap="round"/><text x="41" y="67" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle">complement, addition</text></svg>`,
}

// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb';
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar';
// import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar';
// import React from 'react'
// import '../../pages.css'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents';
// import IntroSection from '@/app/components/page-components/section/IntroContentSection';
// import Sections from '@/app/components/page-components/section/Sections';
// import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton';
// import ExpandableTable from '@/app/components/generic-table/ExpandableTable';
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'



// export async function getStaticProps(){


//     const keyWords=[
//         'probability rules','probability laws','probability','bayes rule',
//         'bayes rule in probability'
//     ]
   


//     const probabilityRulesData = {
//         "Basic Axiomatic Properties": [
//           {
//             id: 1,
//             rule: "Non-negativity & Bounds",
//             formula: "$0 \\le P(A) \\le 1$",
//             explanation: "The probability of any event lies between 0 and 1, inclusive."
//           },
//           {
//             id: 2,
//             rule: "Empty-Set Rule",
//             formula: "$P(\\varnothing) = 0$",
//             explanation: "The probability of the empty event (impossible outcome) is zero."
//           }
//         ],
      
//         "Set-Operation Rules": [
//           {
//             id: 3,
//             rule: "Complement Rule",
//             formula: "$P(A^c) = 1 - P(A)$",
//             explanation: "The probability of the complement of A equals one minus the probability of A."
//           },
//           {
//             id: 4,
//             rule: "Difference Rule",
//             formula: "$P(A \\setminus B) = P(A) - P(A \\cap B)$",
//             explanation: "The probability of A excluding B equals the probability of A minus the probability of A and B."
//           },
//           {
//             id: 5,
//             rule: "Subset Absorption",
//             formula: "If $B \\subseteq A$, then $P(A \\cap B) = P(B)$ and $P(A \\cup B) = P(A)$",
//             explanation: "If B is contained in A, the intersection has B’s probability and the union has A’s."
//           },
//           {
//             id: 6,
//             rule: "Complement Absorption",
//             formula: "If $A \\subseteq B^c$, then $P(A \\cap B^c) = P(A)$ and $P(A \\cup B^c) = P(B^c)$",
//             explanation: "When A lies entirely outside B, intersection yields A and union yields the complement of B."
//           },
//           {
//             id: 7,
//             rule: "Mutual Exclusivity",
//             formula: "If $A \\cap B = \\varnothing$, then $P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$",
//             explanation: "Disjoint events have zero probability of occurring together, and their union is the sum of probabilities."
//           }
//         ],
      
//         "Additive & Inequality Rules": [
//           {
//             id: 8,
//             rule: "Addition Rule",
//             formula: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
//             explanation: "The probability of A or B equals the sum minus the overlap."
//           },
//           {
//             id: 9,
//             rule: "Inclusion–Exclusion Principle",
//             formula: "$P\\bigl(\\bigcup_{i=1}^n A_i\\bigr) = \\sum_i P(A_i)\n  - \\sum_{i<j}P(A_i \\cap A_j) + \\cdots + (-1)^{n-1}P\\bigl(\\bigcap_{i=1}^n A_i\\bigr)$",
//             explanation: "General formula for the probability of a union of n events, correcting for over-counted overlaps."
//           },
//           {
//             id: 10,
//             rule: "Monotonicity & Boole’s Inequality",
//             formula: "If $A \\subseteq B$, then $P(A) \\le P(B)$; and $P\\bigl(\\bigcup_i A_i\\bigr) \\le \\sum_i P(A_i)$",
//             explanation: "Probabilities respect subset ordering, and the probability of any union is at most the sum of individual probabilities."
//           }
//         ],
      
//         "Multiplicative & Conditional Rules": [
//           {
//             id: 11,
//             rule: "Multiplication & Chain Rules",
//             formula: "$P(A \\cap B) = P(B)\\,P(A \\mid B)$;\n  $P\\bigl(\\bigcap_{i=1}^n A_i\\bigr) = \\prod_{i=1}^n P\\bigl(A_i \\mid A_1 \\cap \\cdots \\cap A_{i-1}\\bigr)$",
//             explanation: "Compute joint probabilities via conditional probabilities, extended through the chain rule."
//           },
//           {
//             id: 12,
//             rule: "Law of Total Probability",
//             formula: "$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$",
//             explanation: "Expresses P(A) as a weighted sum over a partition of the sample space."
//           },
//           {
//             id: 13,
//             rule: "Bayes’ Theorem",
//             formula: "$P(B_j \\mid A) = \\dfrac{P(A \\mid B_j)\\,P(B_j)}{\\sum_i P(A \\mid B_i)\\,P(B_i)}$",
//             explanation: "Relates the reverse conditional probability to the forward conditional probability and priors."
//           }
//         ]
//       };
      
    
//     const sectionsContent={

//       obj0: {
//   title: `Key Terms`,
//   content: `
// - [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — events with $A \\cap B = \\emptyset$, simplifying the addition rule
// - [Independent Events](!/probability/definitions#independent_events) — events where $P(A \\cap B) = P(A) \\cdot P(B)$
// - [Complement of a Set](!/probability/definitions#complement_of_set) — $A^c$, with $P(A^c) = 1 - P(A)$
// - [Union of Sets](!/probability/definitions#union_of_sets) — $A \\cup B$, the event in the addition rule
// - [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, the event in the multiplication rule
// - [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, used in the multiplication rule`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },
  
//       basic:{
//         title:`Basic Axiomatic Properties`,
//         content:``,
//         before:``,
//         after:``,
    
    
//       },
//       set:{
//         title:`Set-Operation Rules`,
//         content:``,
//         before:``,
//         after:``,
    
//       },
    
//       additive:{
    
//         title:`Additive & Inequality Rules`,
//         content:``,
//         before:``,
//         after:``,
    
//       },
//       multy:{
//         title:`Multiplicative & Conditional Rules`,
//         content:``,
//         before:``,
//         after:``,
    
//       },
  
  
//     //   obj5:{
    
//     //     title:``,
//     //     content:``,
//     //     before:``,
//     //     after:``,
    
//     //   }
    
//     }


//     const introContent = {
//         id: "intro",
//         title: "Welcome to the Rules of Probability.",
//         content: `Grounded in the three [axioms](!/probability#axioms) of probability—non-negativity, normalization and finite additivity—this section translates those foundational principles into practical tools. You’ll begin by revisiting the [basic axiomatic properties](!/probability/rules#basic) before moving on to [set-operation rules](!/probability/rules#set) (complements, differences and absorption), [additive rules](!/probability/rules#additive) (addition, inclusion–exclusion and Boole’s inequality) and [multiplicative rules](!/probability/rules#multy) (chain rule, law of total probability and Bayes’ theorem). Each law here is built on the axioms to ensure consistency and rigor. In upcoming chapters, you’ll see how these rules power classical (combinatorial) models, discrete and continuous distributions, conditional probability and independence, Bayesian inference, expectation and variance, limit theorems and stochastic processes. Keep this axiomatic framework in mind as your roadmap through the broader probability theory landscape.
// `
//       }
  
//       return {
//         props:{
//           sectionsContent,
//           introContent,
//           probabilityRulesData
          
//         }
//       }
//     }
    

// export default function ProbabilityRulesPage({ sectionsContent,
//     introContent,
//     probabilityRulesData}) {

  

//     // const probabilityRulesData = {
//     //     "Basic Axiomatic Properties": [
//     //       {
//     //         id: 1,
//     //         rule: "Non-negativity & Bounds",
//     //         formula: "$0 \\le P(A) \\le 1$",
//     //         explanation: "The probability of any event lies between 0 and 1, inclusive."
//     //       },
//     //       {
//     //         id: 2,
//     //         rule: "Empty-Set Rule",
//     //         formula: "$P(\\varnothing) = 0$",
//     //         explanation: "The probability of the empty event (impossible outcome) is zero."
//     //       }
//     //     ],
      
//     //     "Set-Operation Rules": [
//     //       {
//     //         id: 3,
//     //         rule: "Complement Rule",
//     //         formula: "$P(A^c) = 1 - P(A)$",
//     //         explanation: "The probability of the complement of A equals one minus the probability of A."
//     //       },
//     //       {
//     //         id: 4,
//     //         rule: "Difference Rule",
//     //         formula: "$P(A \\setminus B) = P(A) - P(A \\cap B)$",
//     //         explanation: "The probability of A excluding B equals the probability of A minus the probability of A and B."
//     //       },
//     //       {
//     //         id: 5,
//     //         rule: "Subset Absorption",
//     //         formula: "If $B \\subseteq A$, then $P(A \\cap B) = P(B)$ and $P(A \\cup B) = P(A)$",
//     //         explanation: "If B is contained in A, the intersection has B’s probability and the union has A’s."
//     //       },
//     //       {
//     //         id: 6,
//     //         rule: "Complement Absorption",
//     //         formula: "If $A \\subseteq B^c$, then $P(A \\cap B^c) = P(A)$ and $P(A \\cup B^c) = P(B^c)$",
//     //         explanation: "When A lies entirely outside B, intersection yields A and union yields the complement of B."
//     //       },
//     //       {
//     //         id: 7,
//     //         rule: "Mutual Exclusivity",
//     //         formula: "If $A \\cap B = \\varnothing$, then $P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$",
//     //         explanation: "Disjoint events have zero probability of occurring together, and their union is the sum of probabilities."
//     //       }
//     //     ],
      
//     //     "Additive & Inequality Rules": [
//     //       {
//     //         id: 8,
//     //         rule: "Addition Rule",
//     //         formula: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
//     //         explanation: "The probability of A or B equals the sum minus the overlap."
//     //       },
//     //       {
//     //         id: 9,
//     //         rule: "Inclusion–Exclusion Principle",
//     //         formula: "$P\\bigl(\\bigcup_{i=1}^n A_i\\bigr) = \\sum_i P(A_i)\n  - \\sum_{i<j}P(A_i \\cap A_j) + \\cdots + (-1)^{n-1}P\\bigl(\\bigcap_{i=1}^n A_i\\bigr)$",
//     //         explanation: "General formula for the probability of a union of n events, correcting for over-counted overlaps."
//     //       },
//     //       {
//     //         id: 10,
//     //         rule: "Monotonicity & Boole’s Inequality",
//     //         formula: "If $A \\subseteq B$, then $P(A) \\le P(B)$; and $P\\bigl(\\bigcup_i A_i\\bigr) \\le \\sum_i P(A_i)$",
//     //         explanation: "Probabilities respect subset ordering, and the probability of any union is at most the sum of individual probabilities."
//     //       }
//     //     ],
      
//     //     "Multiplicative & Conditional Rules": [
//     //       {
//     //         id: 11,
//     //         rule: "Multiplication & Chain Rules",
//     //         formula: "$P(A \\cap B) = P(B)\\,P(A \\mid B)$;\n  $P\\bigl(\\bigcap_{i=1}^n A_i\\bigr) = \\prod_{i=1}^n P\\bigl(A_i \\mid A_1 \\cap \\cdots \\cap A_{i-1}\\bigr)$",
//     //         explanation: "Compute joint probabilities via conditional probabilities, extended through the chain rule."
//     //       },
//     //       {
//     //         id: 12,
//     //         rule: "Law of Total Probability",
//     //         formula: "$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$",
//     //         explanation: "Expresses P(A) as a weighted sum over a partition of the sample space."
//     //       },
//     //       {
//     //         id: 13,
//     //         rule: "Bayes’ Theorem",
//     //         formula: "$P(B_j \\mid A) = \\dfrac{P(A \\mid B_j)\\,P(B_j)}{\\sum_i P(A \\mid B_i)\\,P(B_i)}$",
//     //         explanation: "Relates the reverse conditional probability to the forward conditional probability and priors."
//     //       }
//     //     ]
//     //   };
      


//       const probabilityRulesSections=[
//          {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
//         ]
//     },
//         {
//             id:'basic',
//             title:sectionsContent.basic.title,
//             link:'',
//             content:[
//                 // <ExpandableTable/>

//                 <div key={11} style={{marginLeft:'50px',marginRight:'50px'}}>
//                 <ExpandableTable key={21}
//                 data={probabilityRulesData[sectionsContent.basic.title]}
//                  displayColumns={ ["rule", "formula", "explanation"]}
//                  copyableFields={["formula"]}
//                  includedFields={ ["rule", "formula", "explanation"]} />
//                  </div> ,
//             ]
//         },
//         {
//             id:'set',
//             title:sectionsContent.set.title,
//             link:'',
//             content:[
//                 <div key={12} style={{marginLeft:'50px',marginRight:'50px'}}>
//                 <ExpandableTable key={22}
//                 data={probabilityRulesData[sectionsContent.set.title]}
//                  displayColumns={ ["rule", "formula", "explanation"]}
//                  copyableFields={["formula"]}
//                  includedFields={ ["rule", "formula", "explanation"]} />
//                  </div> ,
//             ]
//         },
//         {
//             id:'additive',
//             title:sectionsContent.additive.title,
//             link:'',
//             content:[
//                 <div key={13} style={{marginLeft:'50px',marginRight:'50px'}}>
//                 <ExpandableTable key={23}
//                 data={probabilityRulesData[sectionsContent.additive.title]}
//                  displayColumns={ ["rule", "formula", "explanation"]}
//                  copyableFields={["formula"]}
//                  includedFields={ ["rule", "formula", "explanation"]} />
//                  </div> ,
//             ]
//         },
//         {
//             id:'multy',
//             title:sectionsContent.multy.title,
//             link:'',
//             content:[
//                 <div key={14} style={{marginLeft:'50px',marginRight:'50px'}}>
//                 <ExpandableTable key={24}
//                 data={probabilityRulesData[sectionsContent.multy.title]}
//                  displayColumns={ ["rule", "formula", "explanation"]}
//                  copyableFields={["formula"]}
//                  includedFields={ ["rule", "formula", "explanation"]} />
//                  </div> ,
//             ]
//         }
//     ]
    
    
   
    

//   return (
//     <>
//     {/* <GenericNavbar/> */}
//     <br/>
//     <br/>
//     <br/>
//     <br/>
//     <OperaSidebar 
//            side='right'
//            topOffset='55px' 
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//     <Breadcrumb/>
//     <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rules of Probability</h1>
//     <br/>
//     <SectionTableOfContents
//     sections={probabilityRulesSections}/>
//     <br/>
//     <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//           backgroundColor="#f2f2f2"
//           textColor="#06357a"
//         />
//     <br/>
//       <KeyTermsCard
//       id="0"
//       title={sectionsContent.obj0.title}
//       content={sectionsContent.obj0.content}
//       after={sectionsContent.obj0.after}
//       variant="light"
//     />
//     <br/>
//     <Sections
//     sections={probabilityRulesSections.slice(1)}/>
//     <br/>
// {/* <ScrollUpButton/> */}
//     <br/>
    
    
    
//     </>
//   )
// }



// tables-optimized: v4 | 2026-05-22 | 1 table (summary capstone — decision matrix by use case)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb';
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar';
import GenericNavbar from '@/app/components/nav-bar2/GenericNavbar';
import React from 'react'
import '../../pages.css'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents';
import IntroSection from '@/app/components/page-components/section/IntroContentSection';
import Sections from '@/app/components/page-components/section/Sections';
import ScrollUpButton from '@/app/components/scroll-up-button/ScrollUpButton';
import ExpandableTable from '@/app/components/generic-table/ExpandableTable';
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderOutcomeGrid from '@/app/utils/illustrations/probability/outcomes/outcomeGrid'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Quick Lookup: Which Rule to Use"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Goal","features":[{"id":"c1","name":"Rule","type":"text"},{"id":"c2","name":"Formula","type":"text"}],"items":[{"id":"r1","name":"Get P(A$^{c}$) from P(A)","values":{"c1":"Complement Rule","c2":"P(A$^{c}$) = 1 − P(A)"}},{"id":"r2","name":"Get P(A ∪ B) with general overlap","values":{"c1":"Addition Rule","c2":"P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"}},{"id":"r3","name":"Get P(A ∪ B) when A, B are disjoint","values":{"c1":"Mutual Exclusivity","c2":"P(A ∪ B) = P(A) + P(B)"}},{"id":"r4","name":"Get P of a union of n events","values":{"c1":"Inclusion–Exclusion","c2":"alternating sums of pairwise, triple, … intersections"}},{"id":"r5","name":"Bound P(∪ Aᵢ) from above","values":{"c1":"Boole's Inequality","c2":"P(∪ Aᵢ) ≤ &Sigma; P(Aᵢ)"}},{"id":"r6","name":"Get P(A ∩ B) for general events","values":{"c1":"Multiplication Rule","c2":"P(A ∩ B) = P(B) · P(A | B)"}},{"id":"r7","name":"Get P(A) from a partition {Bᵢ}","values":{"c1":"Law of Total Probability","c2":"P(A) = &Sigma;ᵢ P(A | Bᵢ) · P(Bᵢ)"}},{"id":"r8","name":"Reverse a conditional probability","values":{"c1":"Bayes' Theorem","c2":"P(B | A) = P(A | B) · P(B) / P(A)"}},{"id":"r9","name":"Compare P(A) and P(B) when A ⊆ B","values":{"c1":"Monotonicity","c2":"A ⊆ B ⇒ P(A) ≤ P(B)"}}]};
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// SetDiagram (count) 2026-11-15: the page's three-event example, a number from 1 to 30 with A, B, C = divisible by 2, 3, 5.
// Term values are the page's (15, 10, 6, 5, 3, 2, 1); region sizes follow from them and add up to 30.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const threeEventCountDiagram = {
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
    3: { label: 'After the single terms', text: 'The single terms give $15 + 10 + 6 = 31$ for only $30$ numbers: every number in an overlap has been counted more than once.' },
    6: { label: 'Leaving out the triple intersection', warn: true, text: 'Stopping after the pairwise terms gives $\\frac{15 + 10 + 6 - 5 - 3 - 2}{30} = \\frac{7}{10}$. The number $30$ lies in all three events: it was added three times and subtracted three times, so it is not counted.' },
    7: { label: 'Every outcome counted once', text: 'Adding back $P(A \\cap B \\cap C) = \\frac{1}{30}$ gives $\\frac{22}{30} = \\frac{11}{15}$.' },
  },
  probability: { title: 'Running total out of 30', total: 30, note: 'With all seven terms added this is $P(A \\cup B \\cup C) = \\frac{22}{30} = \\frac{11}{15}$.' },
};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Probability methods", items: [
      { skill: "Find a probability with the complement rule", href: "/probability/methods#complement-rule", desc: "The event is easier to describe by what does not happen: \"at least one\", \"not all\", \"no six\".", level: "atomic" },
      { skill: "Find the probability of A or B", href: "/probability/methods#addition-rule", desc: "The question says \"or\": a heart or a king, an even number or a number above $4$, rain or wind.", level: "atomic" },
      { skill: "Find the probability of A and B for independent events", href: "/probability/methods#multiplication-rule-independent", desc: "The question says \"and\" and one event has no effect on the other: two dice, repeated coin tosses, draws with replacement.", level: "atomic" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
      { skill: "Find the probability of A and B for dependent events", href: "/probability/methods/multiplication-rule-dependent", desc: "Multiply the first probability by the second one, worked out after the first has happened.", level: "composite" },
      { skill: "Use the law of total probability", href: "/probability/methods/total-probability", desc: "Split into cases, find the chance of the event in each case, weight by the case and add.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps(){


    const keyWords=[
        'probability rules','probability laws','probability','bayes rule',
        'bayes rule in probability'
    ]

    const linkStyle = 'color: inherit; text-decoration: underline;'

    // ---------- v4 SUMMARY CAPSTONE ----------
    // Decision matrix: reorganizes the rules by reader goal, complementing the
    // four category-keyed ExpandableTables above.
    const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Goal</th>
      <th style="${tableHeaders.summary}">Rule</th>
      <th style="${tableHeaders.summary}">Formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P(A<sup>c</sup>) from P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Complement Rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A<sup>c</sup>) = 1 &minus; P(A)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P(A &cup; B) with general overlap</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Addition Rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A &cup; B) = P(A) + P(B) &minus; P(A &cap; B)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P(A &cup; B) when A, B are disjoint</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Mutual Exclusivity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A &cup; B) = P(A) + P(B)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P of a union of n events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Inclusion&ndash;Exclusion</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">alternating sums of pairwise, triple, &hellip; intersections</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bound P(&cup; A<sub>i</sub>) from above</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Boole&apos;s Inequality</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(&cup; A<sub>i</sub>) &le; &Sigma; P(A<sub>i</sub>)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P(A &cap; B) for general events</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Multiplication Rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A &cap; B) = P(B) &middot; P(A | B)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Get P(A) from a partition {B<sub>i</sub>}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Law of Total Probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = &Sigma;<sub>i</sub> P(A | B<sub>i</sub>) &middot; P(B<sub>i</sub>)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reverse a conditional probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Bayes&apos; Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(B | A) = P(A | B) &middot; P(B) / P(A)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Compare P(A) and P(B) when A &sube; B</td>
      <td style="padding: 12px 15px; color: #34495e;">Monotonicity</td>
      <td style="padding: 12px 15px; color: #34495e;">A &sube; B &rArr; P(A) &le; P(B)</td>
    </tr>
  </tbody>
</table>
`


    const probabilityRulesData = {
        "Basic Axiomatic Properties": [
          {
            id: 1,
            rule: "Non-negativity & Bounds",
            formula: "$0 \\le P(A) \\le 1$",
            explanation: "The probability of any event lies between 0 and 1, inclusive."
          },
          {
            id: 2,
            rule: "Empty-Set Rule",
            formula: "$P(\\varnothing) = 0$",
            explanation: "The probability of the empty event (impossible outcome) is zero."
          }
        ],
      
        "Set-Operation Rules": [
          {
            id: 3,
            rule: "Complement Rule",
            formula: "$P(A^c) = 1 - P(A)$",
            explanation: "The probability of the complement of A equals one minus the probability of A."
          },
          {
            id: 4,
            rule: "Difference Rule",
            formula: "$P(A \\setminus B) = P(A) - P(A \\cap B)$",
            explanation: "The probability of A excluding B equals the probability of A minus the probability of A and B."
          },
          {
            id: 5,
            rule: "Subset Absorption",
            formula: "If $B \\subseteq A$, then $P(A \\cap B) = P(B)$ and $P(A \\cup B) = P(A)$",
            explanation: "If B is contained in A, the intersection has B’s probability and the union has A’s."
          },
          {
            id: 6,
            rule: "Complement Absorption",
            formula: "If $A \\subseteq B^c$, then $P(A \\cap B^c) = P(A)$ and $P(A \\cup B^c) = P(B^c)$",
            explanation: "When A lies entirely outside B, intersection yields A and union yields the complement of B."
          },
          {
            id: 7,
            rule: "Mutual Exclusivity",
            formula: "If $A \\cap B = \\varnothing$, then $P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$",
            explanation: "Disjoint events have zero probability of occurring together, and their union is the sum of probabilities."
          }
        ],
      
        "Additive & Inequality Rules": [
          {
            id: 8,
            rule: "Addition Rule",
            formula: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
            explanation: "The probability of A or B equals the sum minus the overlap."
          },
          {
            id: 9,
            rule: "Inclusion–Exclusion Principle",
            formula: "$P\\bigl(\\bigcup_{i=1}^n A_i\\bigr) = \\sum_i P(A_i)\n  - \\sum_{i<j}P(A_i \\cap A_j) + \\cdots + (-1)^{n-1}P\\bigl(\\bigcap_{i=1}^n A_i\\bigr)$",
            explanation: "General formula for the probability of a union of n events, correcting for over-counted overlaps."
          },
          {
            id: 10,
            rule: "Monotonicity & Boole’s Inequality",
            formula: "If $A \\subseteq B$, then $P(A) \\le P(B)$; and $P\\bigl(\\bigcup_i A_i\\bigr) \\le \\sum_i P(A_i)$",
            explanation: "Probabilities respect subset ordering, and the probability of any union is at most the sum of individual probabilities."
          }
        ],
      
        "Multiplicative & Conditional Rules": [
          {
            id: 11,
            rule: "Multiplication & Chain Rules",
            formula: "$P(A \\cap B) = P(B)\\,P(A \\mid B)$;\n  $P\\bigl(\\bigcap_{i=1}^n A_i\\bigr) = \\prod_{i=1}^n P\\bigl(A_i \\mid A_1 \\cap \\cdots \\cap A_{i-1}\\bigr)$",
            explanation: "Compute joint probabilities via conditional probabilities, extended through the chain rule."
          },
          {
            id: 12,
            rule: "Law of Total Probability",
            formula: "$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$",
            explanation: "Expresses P(A) as a weighted sum over a partition of the sample space."
          },
          {
            id: 13,
            rule: "Bayes’ Theorem",
            formula: "$P(B_j \\mid A) = \\dfrac{P(A \\mid B_j)\\,P(B_j)}{\\sum_i P(A \\mid B_i)\\,P(B_i)}$",
            explanation: "Relates the reverse conditional probability to the forward conditional probability and priors."
          }
        ]
      };
      
    
    const sectionsContent={

      obj0: {
  title: `Key Terms`,
  content: `
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — events with $A \\cap B = \\emptyset$, simplifying the addition rule
- [Independent Events](!/probability/definitions#independent_events) — events where $P(A \\cap B) = P(A) \\cdot P(B)$
- [Complement of a Set](!/probability/definitions#complement_of_set) — $A^c$, with $P(A^c) = 1 - P(A)$
- [Union of Sets](!/probability/definitions#union_of_sets) — $A \\cup B$, the event in the addition rule
- [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, the event in the multiplication rule
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, used in the multiplication rule`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
  
      basic:{
        title:`Basic Axiomatic Properties`,
        content:``,
        before:``,
        after:``,
    
    
      },
      set:{
        title:`Set-Operation Rules`,
        content:``,
        before:``,
        after:``,
    
      },
    
      additive:{
    
        title:`Additive & Inequality Rules`,
        content:``,
        before:``,
        after:``,
    
      },
      multy:{
        title:`Multiplicative & Conditional Rules`,
        content:``,
        before:``,
        after:``,
    
      },

      summary:{
        title:`Quick Lookup: Which Rule to Use`,
        content:`The four categories above organize the rules by their mechanical type — axiomatic, set-operation, additive, and multiplicative. In practice, however, the question a reader brings to this page tends to run in the opposite direction: given a probability problem, which rule applies? The table below reorganizes the most-used rules by the kind of question they answer, providing a one-line guide from a reader's goal to the appropriate rule and its formula.`,
        before:``,
        after:``,
      },

      pitfalls:{
        title:`Common Pitfalls`,
        content:`Each of the four mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
        before:``,
        after: `Each slip leaves out something the rules account for. Inclusion–exclusion for three events adds the triple intersection back; the chance of at least one success is $1 - P(\\text{no success})$, not a sum; $P(A \\mid B)$ differs from $P(B \\mid A)$; and in draws without replacement each probability is conditioned on the earlier draws. Counting the complement, counting inside the condition, or counting ordered pairs catches each slip.`,
      },
  
  
    //   obj5:{
    
    //     title:``,
    //     content:``,
    //     before:``,
    //     after:``,
    
    //   }
    
    }


    const introContent = {
        id: "intro",
        title: "Welcome to the Rules of Probability.",
        content: `Grounded in the three [axioms](!/probability#axioms) of probability—non-negativity, normalization and countable additivity—this section translates those foundational principles into practical tools. You’ll begin by revisiting the [basic axiomatic properties](!/probability/rules#basic) before moving on to [set-operation rules](!/probability/rules#set) (complements, differences and absorption), [additive rules](!/probability/rules#additive) (addition, inclusion–exclusion and Boole’s inequality) and [multiplicative rules](!/probability/rules#multy) (chain rule, law of total probability and Bayes’ theorem). Each law here is built on the axioms to ensure consistency and rigor. In upcoming chapters, you’ll see how these rules power classical (combinatorial) models, discrete and continuous distributions, conditional probability and independence, Bayesian inference, expectation and variance, limit theorems and stochastic processes. Keep this axiomatic framework in mind as your roadmap through the broader probability theory landscape.
`
      }
  
  const ogAddRule = { kind: 'dice', svgTitle: 'Two dice: first die 6 has 6 outcomes, doubles has 6, they share only (6,6), so P(A or B) = 6/36 + 6/36 - 1/36 = 11/36',
    events: [{ label: 'A: first die 6', test: (a) => a === 6, color: 'f' }, { label: 'B: doubles', test: (a, b) => a === b, color: 'r' }],
    notes: [{ text: 'shared cell: (6,6)', color: 'g' }, { text: 'P(A ∪ B) = 6/36 + 6/36' }, { text: '− 1/36 = 11/36', color: 'r' }, { text: '(6,6) counted once' }],
    caption: 'The addition rule: subtract the overlap counted twice' };
  const demoUnits = {
    addRule: demoUnitFrame({
      svg: renderOutcomeGrid(ogAddRule),
      caption: 'The addition rule on two dice',
      text: 'A, first die 6, is the blue bottom row: 6 outcomes. B, doubles, is the amber diagonal: 6 outcomes. Adding 6/36 + 6/36 counts the corner (6,6) twice, because it is in both. Subtracting P(A &#8745; B) = 1/36 once leaves the 11 distinct outcomes of A &#8746; B: P(A &#8746; B) = 11/36.',
    }),
  };

  // DecisionMaker + DecisionWalker (summary): probability-rule-decision
  const probabilityRuleDecision = {
    header: {
      kicker: 'probability rules',
      title: 'Which rule?',
      lede: 'Start from what the problem asks for; unions need one more question.',
    },
    start: 'want',
    nodes: {
      want: { question: 'What is wanted?', hint: 'the probability of …', answers: [
        { label: 'complement', to: 'complement' },
        { label: 'union', to: 'union' },
        { label: 'intersection', to: 'multiplication' },
        { label: 'by cases', to: 'total' },
        { label: 'reversed', to: 'bayes' },
        { label: 'compare', to: 'monotonicity' },
      ] },
      union: { question: 'Which kind of union?', answers: [
        { label: 'disjoint', to: 'mutex' },
        { label: 'overlap', to: 'addition' },
        { label: 'n events', to: 'ie' },
        { label: 'bound', to: 'boole' },
      ] },
    },
    outcomes: {
      complement: { title: 'Complement rule', action: '$P(A^c) = 1 - P(A)$', link: { label: 'Set-operation rules', href: '/probability/rules#set' } },
      mutex: { title: 'Mutual exclusivity', action: '$P(A \\cup B) = P(A) + P(B)$', link: { label: 'Set-operation rules', href: '/probability/rules#set' } },
      addition: { title: 'Addition rule', action: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', link: { label: 'Additive rules', href: '/probability/rules#additive' } },
      ie: { title: 'Inclusion–exclusion', action: 'alternating sums of pairwise, triple, … intersections', link: { label: 'Additive rules', href: '/probability/rules#additive' } },
      boole: { title: "Boole's inequality", action: 'an upper bound: P(∪ Aᵢ) ≤ Σ P(Aᵢ)', link: { label: 'Additive rules', href: '/probability/rules#additive' } },
      multiplication: { title: 'Multiplication rule', action: '$P(A \\cap B) = P(B)\\,P(A \\mid B)$', link: { label: 'Multiplicative rules', href: '/probability/rules#multy' } },
      total: { title: 'Law of total probability', action: 'over a partition {Bᵢ}: P(A) = Σ P(A | Bᵢ) P(Bᵢ)', link: { label: 'Multiplicative rules', href: '/probability/rules#multy' } },
      bayes: { title: "Bayes' theorem", action: '$P(B \\mid A) = P(A \\mid B)\\,P(B) / P(A)$', link: { label: 'Multiplicative rules', href: '/probability/rules#multy' } },
      monotonicity: { title: 'Monotonicity', action: 'when A ⊆ B: P(A) ≤ P(B)', link: { label: 'Additive rules', href: '/probability/rules#additive' } },
    },
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the de Mere fact box, the two-dice figure,
  // and the triple-intersection and adding-the-chances pitfalls (all under
  // Additive & Inequality Rules), and the note under the swapping-the-condition
  // pitfall that the two forms of the multiplication rule give the Bayes theorem.
  const faqQuestions = {
    obj1: {
      question: "Why is one six in four rolls more likely than a double six in 24 rolls?",
      answer: "Because the chance of at least one hit does not grow in proportion to the number of tries. Gamblers expected equal odds, since $\\frac{4}{6} = \\frac{24}{36}$, but those sums only bound the probabilities from above. The complement rule gives the true values: $1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0.518$ for a six in $4$ rolls of one die, and $1 - \\left(\\frac{35}{36}\\right)^{24} \\approx 0.491$ for a double six in $24$ rolls of two dice. This puzzle of the Chevalier de Méré reached Pascal in 1654.",
      sectionId: "additive"
    },
    obj2: {
      question: "Do you need the triple intersection in inclusion–exclusion?",
      answer: "Yes, with three events the formula ends with $+\\,P(A \\cap B \\cap C)$. An outcome in all three events is added by the three single terms and removed by the three pairwise ones, so without the last term it is not counted at all. Draw a number from $1$ to $30$, with $A$, $B$, $C$ = divisible by $2$, $3$, $5$: stopping after the pairwise terms gives $\\frac{21}{30}$, and adding back the number $30$ gives the correct $\\frac{22}{30} = \\frac{11}{15}$.",
      sectionId: "additive"
    },
    obj3: {
      question: "When does adding probabilities only give an upper bound?",
      answer: "Whenever the events can happen together. Boole's inequality says $P\\left(\\bigcup_i A_i\\right) \\le \\sum_i P(A_i)$, with equality only when no two of the events overlap. Adding $\\frac{1}{6}$ for each of four die rolls gives $\\frac{2}{3}$ for at least one six, while the true value is $\\frac{671}{1296} \\approx 0.518$. With seven rolls the sum reaches $\\frac{7}{6}$, more than any probability can be.",
      sectionId: "additive"
    },
    obj4: {
      question: "What is the probability that the first die is a six or the two dice match?",
      answer: "$\\frac{11}{36}$. The first die shows $6$ in $6$ of the $36$ outcomes, and a double comes up in another $6$. Adding $\\frac{6}{36} + \\frac{6}{36}$ counts the outcome $(6,6)$ twice, since it belongs to both events, so the addition rule subtracts $P(A \\cap B) = \\frac{1}{36}$ once: $\\frac{6 + 6 - 1}{36} = \\frac{11}{36}$.",
      sectionId: "additive"
    },
    obj5: {
      question: "How does the multiplication rule lead to the Bayes theorem?",
      answer: "The rule can start from either event: $P(A \\cap B) = P(A)\\,P(B \\mid A) = P(B)\\,P(A \\mid B)$. Setting the two forms equal and dividing by $P(A)$ gives $P(B \\mid A) = \\frac{P(A \\mid B)\\,P(B)}{P(A)}$. For one card, with $K$ = king and $F$ = face card, $P(F \\mid K) = 1$ turns into $P(K \\mid F) = \\frac{1 \\cdot \\frac{4}{52}}{\\frac{12}{52}} = \\frac{1}{3}$.",
      sectionId: "multy"
    }
  }

  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'leaving-out-the-triple-intersection', name: `Leaving out the triple intersection`, errorAt: 0,
        what: `The probability of a union of three events is found by inclusion–exclusion, but the work stops after the pairwise intersections are subtracted. Outcomes that lie in all three events then drop out of the count completely.`,
        wrong: [`A number is drawn at random from $1$ to $30$; $A$ = divisible by $2$, $B$ = divisible by $3$, $C$ = divisible by $5$.`, `$$P(A \\cup B \\cup C)$$
$$= \\frac{15}{30} + \\frac{10}{30} + \\frac{6}{30}$$
$$- \\frac{5}{30} - \\frac{3}{30} - \\frac{2}{30}$$
$$= \\frac{21}{30} = \\frac{7}{10}$$`],
        right: [`The number $30$ lies in all three events, so $P(A \\cap B \\cap C) = \\frac{1}{30}$ is added back.`, `$$P(A \\cup B \\cup C) = \\frac{21}{30} + \\frac{1}{30} = \\frac{22}{30}$$
$$= \\frac{11}{15}$$`],
        why: `With two events the formula ends after a single subtraction, and the pattern "add the single terms, subtract the overlaps" is carried over to three events unchanged.`,
        check: `Count the complement directly. The numbers from $1$ to $30$ divisible by none of $2$, $3$, $5$ are $1, 7, 11, 13, 17, 19, 23, 29$, eight of them, so the union holds $30 - 8 = 22$ numbers.` },
      { id: 'adding-the-chances-for-at-least-one', name: `Adding the chances for at least one`, errorAt: 0,
        what: `To find the chance of at least one success over several trials, the success probabilities of the single trials are added. That treats the trials as disjoint events, although several of them can succeed together.`,
        wrong: [`Four rolls of a fair die.`, `$$P(\\text{at least one six}) = \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6}$$
$$= \\frac{2}{3}$$`],
        right: [`The complement of "at least one six" is "no six in four rolls", which has probability $\\left(\\frac{5}{6}\\right)^4$.`, `$$P(\\text{at least one six}) = 1 - \\left(\\frac{5}{6}\\right)^4$$
$$= 1 - \\frac{625}{1296} = \\frac{671}{1296} \\approx 0.518$$`],
        why: `Each roll does add some chance of a six, and the addition rule for disjoint events is the first rule learned for "or". By Boole's inequality, the sum is only an upper bound for the union.`,
        check: `Raise the number of rolls. With seven rolls the sum gives $\\frac{7}{6}$, more than $1$, which no probability can be. The complement rule gives $1 - \\left(\\frac{5}{6}\\right)^7 \\approx 0.721$.` },
      { id: 'swapping-the-condition', name: `Swapping the condition`, errorAt: 1,
        what: `The question asks for $P(A \\mid B)$, but the known value $P(B \\mid A)$ is used in its place. The two conditional probabilities are in general different numbers.`,
        wrong: [`One card is drawn from a standard deck; $K$ = king, $F$ = face card (jack, queen or king).`, `Every king is a face card, so $P(F \\mid K) = 1$, and this is given as the answer:
$$P(K \\mid F) = 1$$`],
        right: [`One card is drawn from a standard deck; $K$ = king, $F$ = face card (jack, queen or king).`, `The Bayes theorem turns the condition around.`, `$$P(K \\mid F) = \\frac{P(F \\mid K)\\,P(K)}{P(F)}$$
$$= \\frac{1 \\cdot \\frac{4}{52}}{\\frac{12}{52}} = \\frac{4}{12} = \\frac{1}{3}$$`],
        why: `In words, "a face card given a king" and "a king given a face card" sound alike, and in symbols the two differ only in the order of the letters.`,
        check: `Count inside the condition. Of the $12$ face cards, $4$ are kings, so $P(K \\mid F) = \\frac{4}{12}$; of the $4$ kings, all $4$ are face cards, so $P(F \\mid K) = 1$.` },
      { id: 'multiplying-unconditional-probabilities', name: `Multiplying unconditional probabilities`, errorAt: 0,
        what: `The probability that several events happen in sequence is found by multiplying their single probabilities, although the earlier events change the probabilities of the later ones. The plain product $P(A)\\,P(B)$ holds only for independent events.`,
        wrong: [`Two cards are drawn without replacement; both should be aces.`, `$$P(\\text{both aces}) = \\frac{4}{52} \\cdot \\frac{4}{52} = \\frac{1}{169}$$`],
        right: [`After a first ace, $3$ aces remain among $51$ cards.`, `$$P(\\text{both aces}) = P(A_1)\\,P(A_2 \\mid A_1)$$
$$= \\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{12}{2652} = \\frac{1}{221}$$`],
        why: `On its own, the second card is an ace with probability $\\frac{4}{52}$, just like the first, so the product looks natural. The chain rule needs the probability for the second card given what the first card was.`,
        check: `Count ordered pairs directly. There are $52 \\cdot 51 = 2652$ ordered pairs of different cards and $4 \\cdot 3 = 12$ of them are two aces, so the probability is $\\frac{12}{2652} = \\frac{1}{221}$.` },
    ],
  };

      return {
        props:{
    pitfallData,
    faqQuestions,
    probabilityRuleDecision,
          sectionsContent,
          introContent,
          probabilityRulesData,
          summaryTable,
          demoUnits,
        }
      }
    }
    

export default function ProbabilityRulesPage({ pitfallData,probabilityRuleDecision,  sectionsContent,
    introContent,
    probabilityRulesData,
    summaryTable, demoUnits, faqQuestions }) {

  
    const tableWrapStyle = { margin: '20px auto', width: '100%' }

    // const probabilityRulesData = {
    //     "Basic Axiomatic Properties": [
    //       {
    //         id: 1,
    //         rule: "Non-negativity & Bounds",
    //         formula: "$0 \\le P(A) \\le 1$",
    //         explanation: "The probability of any event lies between 0 and 1, inclusive."
    //       },
    //       {
    //         id: 2,
    //         rule: "Empty-Set Rule",
    //         formula: "$P(\\varnothing) = 0$",
    //         explanation: "The probability of the empty event (impossible outcome) is zero."
    //       }
    //     ],
      
    //     "Set-Operation Rules": [
    //       {
    //         id: 3,
    //         rule: "Complement Rule",
    //         formula: "$P(A^c) = 1 - P(A)$",
    //         explanation: "The probability of the complement of A equals one minus the probability of A."
    //       },
    //       {
    //         id: 4,
    //         rule: "Difference Rule",
    //         formula: "$P(A \\setminus B) = P(A) - P(A \\cap B)$",
    //         explanation: "The probability of A excluding B equals the probability of A minus the probability of A and B."
    //       },
    //       {
    //         id: 5,
    //         rule: "Subset Absorption",
    //         formula: "If $B \\subseteq A$, then $P(A \\cap B) = P(B)$ and $P(A \\cup B) = P(A)$",
    //         explanation: "If B is contained in A, the intersection has B’s probability and the union has A’s."
    //       },
    //       {
    //         id: 6,
    //         rule: "Complement Absorption",
    //         formula: "If $A \\subseteq B^c$, then $P(A \\cap B^c) = P(A)$ and $P(A \\cup B^c) = P(B^c)$",
    //         explanation: "When A lies entirely outside B, intersection yields A and union yields the complement of B."
    //       },
    //       {
    //         id: 7,
    //         rule: "Mutual Exclusivity",
    //         formula: "If $A \\cap B = \\varnothing$, then $P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$",
    //         explanation: "Disjoint events have zero probability of occurring together, and their union is the sum of probabilities."
    //       }
    //     ],
      
    //     "Additive & Inequality Rules": [
    //       {
    //         id: 8,
    //         rule: "Addition Rule",
    //         formula: "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
    //         explanation: "The probability of A or B equals the sum minus the overlap."
    //       },
    //       {
    //         id: 9,
    //         rule: "Inclusion–Exclusion Principle",
    //         formula: "$P\\bigl(\\bigcup_{i=1}^n A_i\\bigr) = \\sum_i P(A_i)\n  - \\sum_{i<j}P(A_i \\cap A_j) + \\cdots + (-1)^{n-1}P\\bigl(\\bigcap_{i=1}^n A_i\\bigr)$",
    //         explanation: "General formula for the probability of a union of n events, correcting for over-counted overlaps."
    //       },
    //       {
    //         id: 10,
    //         rule: "Monotonicity & Boole’s Inequality",
    //         formula: "If $A \\subseteq B$, then $P(A) \\le P(B)$; and $P\\bigl(\\bigcup_i A_i\\bigr) \\le \\sum_i P(A_i)$",
    //         explanation: "Probabilities respect subset ordering, and the probability of any union is at most the sum of individual probabilities."
    //       }
    //     ],
      
    //     "Multiplicative & Conditional Rules": [
    //       {
    //         id: 11,
    //         rule: "Multiplication & Chain Rules",
    //         formula: "$P(A \\cap B) = P(B)\\,P(A \\mid B)$;\n  $P\\bigl(\\bigcap_{i=1}^n A_i\\bigr) = \\prod_{i=1}^n P\\bigl(A_i \\mid A_1 \\cap \\cdots \\cap A_{i-1}\\bigr)$",
    //         explanation: "Compute joint probabilities via conditional probabilities, extended through the chain rule."
    //       },
    //       {
    //         id: 12,
    //         rule: "Law of Total Probability",
    //         formula: "$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$",
    //         explanation: "Expresses P(A) as a weighted sum over a partition of the sample space."
    //       },
    //       {
    //         id: 13,
    //         rule: "Bayes’ Theorem",
    //         formula: "$P(B_j \\mid A) = \\dfrac{P(A \\mid B_j)\\,P(B_j)}{\\sum_i P(A \\mid B_i)\\,P(B_i)}$",
    //         explanation: "Relates the reverse conditional probability to the forward conditional probability and priors."
    //       }
    //     ]
    //   };
      


      const probabilityRulesSections=[
         {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
          sectionsContent.obj0.after,
        ]
    },
        {
            id:'basic',
            title:sectionsContent.basic.title,
            link:'',
            content:[
                // <ExpandableTable/>

                <div key={11} style={{marginLeft:'50px',marginRight:'50px'}}>
                <ExpandableTable key={21}
                data={probabilityRulesData[sectionsContent.basic.title]}
                 displayColumns={ ["rule", "formula", "explanation"]}
                 copyableFields={["formula"]}
                 includedFields={ ["rule", "formula", "explanation"]} />
                 </div> ,
            ]
        },
        {
            id:'set',
            title:sectionsContent.set.title,
            link:'',
            content:[
                <div key={12} style={{marginLeft:'50px',marginRight:'50px'}}>
                <ExpandableTable key={22}
                data={probabilityRulesData[sectionsContent.set.title]}
                 displayColumns={ ["rule", "formula", "explanation"]}
                 copyableFields={["formula"]}
                 includedFields={ ["rule", "formula", "explanation"]} />
                 </div> ,
            ]
        },
        {
            id:'additive',
            title:sectionsContent.additive.title,
            link:'',
            content:[
                <div key={13} style={{marginLeft:'50px',marginRight:'50px'}}>
                <ExpandableTable key={23}
                data={probabilityRulesData[sectionsContent.additive.title]}
                 displayColumns={ ["rule", "formula", "explanation"]}
                 copyableFields={["formula"]}
                 includedFields={ ["rule", "formula", "explanation"]} />
                 </div> ,
                  <div key={'unit-addRule'} dangerouslySetInnerHTML={{ __html: demoUnits.addRule }} />,
            `For disjoint events the overlap is empty and the rule reduces to P(A) + P(B).`,
            `
The additive rules, stated formally:

@academic[formula_callout:Complement Rule
$$P(A^c) = 1 - P(A)$$
/probability/formulas#complement_rule]@


The complement rule is most useful when an event is awkward to describe directly but its opposite is simple. "At least one six in several rolls of a die" covers many cases: one six, two sixes, and so on up to a six on every roll. Its complement, "no six at all", is a single case, and for $n$ independent rolls its probability is the product $\\left(\\frac{5}{6}\\right)^n$. The same method works for any target and any number of trials, for example a double six when two dice are rolled together, with $\\frac{35}{36}$ in place of $\\frac{5}{6}$.

@academic[formula_callout:Monotonicity Rule
$$A \\subseteq B \\implies P(A) \\leq P(B)$$
/probability/formulas#monotonicity_rule]@

@academic[formula_callout:Difference Rule
$$P(A \\setminus B) = P(A) - P(A \\cap B)$$
/probability/formulas#difference_rule]@

@academic[formula_callout:Addition Rule
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
/probability/formulas#addition_rule]@

@academic[formula_callout:Inclusion-Exclusion Principle
$$P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) - P(B \\cap C) + P(A \\cap B \\cap C)$$
/probability/formulas#inclusion-exclusion_principle]@

@academic[pitfall,aside:true,width:35%:Leaving out the triple intersection
For a number drawn from $1$ to $30$, with $A$, $B$, $C$ = divisible by $2$, $3$, $5$, stopping after the pairwise terms gives $\\frac{15 + 10 + 6 - 5 - 3 - 2}{30} = \\frac{7}{10}$. Adding back $P(A \\cap B \\cap C) = \\frac{1}{30}$ gives $\\frac{22}{30} = \\frac{11}{15}$.
[Read more](!#pitfall-leaving-out-the-triple-intersection)]@

With three events, the single terms count every outcome in an overlap more than once, and the pairwise intersections are subtracted to correct this. An outcome that lies in all three events is touched by all six of these terms: three single terms and three pairwise ones. The final term of the formula, with its plus sign, decides how often such an outcome is counted in the end.

@academic[formula_callout:Boole's Inequality
$$P\\!\\left(\\bigcup_{i=1}^{n} A_i\\right) \\leq \\sum_{i=1}^{n} P(A_i)$$
/probability/formulas#booles_inequality]@

@academic[pitfall,aside:true,width:35%:Adding the chances for at least one
Adding $\\frac{1}{6}$ for each of four die rolls gives $P(\\text{at least one six}) = \\frac{4}{6} = \\frac{2}{3}$, but several rolls can show a six together. By the complement rule, $1 - \\left(\\frac{5}{6}\\right)^4 = \\frac{671}{1296} \\approx 0.518$.
[Read more](!#pitfall-adding-the-chances-for-at-least-one)]@

Boole's inequality bounds the probability of a union by the sum of the single probabilities, and the bound is reached only when no two of the events can happen together. Questions of the form "at least one" over repeated trials, such as at least one six in several rolls of a die, ask for exactly such a union, with one event for each trial.

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
            <DiagramFrame
              key={'set-diagram-three-event-count'}
              id="inclusion-exclusion-three-events-count"
              title="Inclusion-exclusion for three events, one term at a time"
              source="/probability/rules"
              related={false}
              before={'The three-event example above, a number drawn from $1$ to $30$ with $A$, $B$, $C$ = divisible by $2$, $3$, $5$, one term at a time. Each region shows how many numbers it holds and how many times they have been counted so far.'}
            >
              <SetDiagram data={threeEventCountDiagram} variant="count" theme={setDiagramTheme} options={{ startAt: 'start' }} />
            </DiagramFrame>,
            `@academic[punchline:Probabilities add only over disjoint pieces; wherever events overlap, the shared part must be corrected for.]@`,
            ]
        },
        {
            id:'multy',
            title:sectionsContent.multy.title,
            link:'',
            content:[
                <div key={14} style={{marginLeft:'50px',marginRight:'50px'}}>
                <ExpandableTable key={24}
                data={probabilityRulesData[sectionsContent.multy.title]}
                 displayColumns={ ["rule", "formula", "explanation"]}
                 copyableFields={["formula"]}
                 includedFields={ ["rule", "formula", "explanation"]} />
                 </div> ,
            `
The multiplicative rules, stated formally:

@academic[formula_callout:Multiplication Rule
$$P(A \\cap B) = P(A)\\,P(B \\mid A) = P(B)\\,P(A \\mid B)$$
/probability/formulas#multiplication_rule]@

@academic[pitfall,aside:true,width:35%:Swapping the condition
For one card, with $K$ = king and $F$ = face card, taking $P(K \\mid F)$ to equal $P(F \\mid K) = 1$ says every face card is a king. The Bayes theorem gives $P(K \\mid F) = \\frac{1 \\cdot \\frac{4}{52}}{\\frac{12}{52}} = \\frac{1}{3}$.
[Read more](!#pitfall-swapping-the-condition)]@

The multiplication rule can be written starting from either event: $P(A)\\,P(B \\mid A)$ and $P(B)\\,P(A \\mid B)$ are two routes to the same joint probability. Setting them equal and dividing by $P(A)$ is how the Bayes theorem in the table above is obtained, and it is the tool for turning a conditional probability around.

@academic[formula_callout:Chain Rule
$$P(A_1 \\cap A_2 \\cap \\cdots \\cap A_n) = P(A_1)\\,P(A_2 \\mid A_1)\\,P(A_3 \\mid A_1 \\cap A_2) \\cdots P(A_n \\mid A_1 \\cap \\cdots \\cap A_{n-1})$$
/probability/formulas#chain_rule]@

@academic[pitfall,aside:true,width:35%:Multiplying unconditional probabilities
Drawing two cards without replacement, $P(\\text{both aces}) = \\frac{4}{52} \\cdot \\frac{4}{52} = \\frac{1}{169}$ ignores that the first ace leaves $3$ aces among $51$ cards. The chain rule gives $\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}$.
[Read more](!#pitfall-multiplying-unconditional-probabilities)]@

Each factor in the chain rule is conditioned on everything that came before it. In sequential experiments, such as drawing cards from a deck without putting them back, the earlier draws change what is left, and with it the probabilities for the later draws.

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
            ]
        },
        {
            id:'summary',
            title:sectionsContent.summary.title,
            link:'',
            content:[
                sectionsContent.summary.content,
                <DiagramFrameV2
                  key={'feature-matrix-rules-quick-lookup-which-rule-matrix'}
                  id="rules-quick-lookup-which-rule-matrix"
                  title="Quick Lookup: Which Rule to Use"
                  source="/probability/rules"
                  related={false}
                >
                  <FeatureMatrix data={fm_summaryTable} />
                </DiagramFrameV2>,
                `The same nine rules, sorted by the question to ask about the problem rather than listed side by side.`,
                <DiagramFrameV2
                  key={'summary-decision'}
                  id="probability-rule-decision"
                  title="Which probability rule?"
                  source="/probability/rules"
                >
                  <DecisionBox data={probabilityRuleDecision} variant="tree" />
                </DiagramFrameV2>,
                `Unions are the one branch that needs a second look: the plain sum $P(A) + P(B)$ is exact only for disjoint events. With overlap it must be corrected, or kept only as an upper bound, which is Boole's inequality. The [pitfalls](!#pitfalls) below show what happens when that correction is left out.`,
            ]
        },
        {
            id:'pitfalls',
            title:sectionsContent.pitfalls.title,
            link:'',
            content:[
                sectionsContent.pitfalls.content,
                <DiagramFrame
                  key={'pitfalls-mistakes'}
                  id="probability-rule-pitfalls"
                  title="Common pitfalls with the probability rules"
                  source="/probability/rules"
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
            id:'faq',
            title:`Rules of Probability FAQ`,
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
    ]
    
    
   
    

  return (
    <>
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
    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rules of Probability</h1>
    <br/>
    <SectionTableOfContents
    sections={probabilityRulesSections}/>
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
      <KeyTermsCard
      id="0"
      title={sectionsContent.obj0.title}
      content={sectionsContent.obj0.content}
      after={sectionsContent.obj0.after}
      variant="light"
    />
    <br/>
    <Sections
    sections={probabilityRulesSections.slice(1)}/>
    <br/>
{/* <ScrollUpButton/> */}
    <br/>
    
    
    
    </>
  )
}