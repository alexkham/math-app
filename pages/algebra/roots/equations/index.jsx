import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import IntervalLine from '@/app/components/infographics/IntervalLine/IntervalLine'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve equations with radicals. The page gives the basic strategy, explains why isolating the radical comes first and why squaring creates extraneous solutions, then handles two radicals, radicals on both sides, cube roots and higher, radical inequalities and the final check.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="20" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">&#8730;(x + 3) = x &#8722; 3</text><text x="40" y="36" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">square both sides</text><text x="40" y="50" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">x = 6</text><text x="40" y="66" font-family="Georgia,serif" font-size="6" fill="#854F0B" text-anchor="middle">check: x = 1 is extraneous</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Why Extraneous Solutions Appear"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Cause","features":[{"id":"c1","name":"Mechanism","type":"text"},{"id":"c2","name":"Where to watch for it","type":"text"}],"items":[{"id":"r1","name":"Squaring is not reversible","values":{"c1":"both v and −v square to v²; sign information is lost","c2":"any even-power step on an equation involving a radical"}},{"id":"r2","name":"Principal root cannot be negative","values":{"c1":"√(expression) ≥ 0 always for even index — see [properties](!/algebra/roots/properties)","c2":"equations of the form √(…) = (negative quantity); squaring hides the impossibility"}},{"id":"r3","name":"Domain violation after squaring","values":{"c1":"candidate makes the original radicand negative for an even-index radical","c2":"even-index equations with linear or quadratic radicands"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Configurations at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Configuration","features":[{"id":"c1","name":"Example","type":"text"},{"id":"c2","name":"Approach","type":"text"},{"id":"c3","name":"Extraneous risk","type":"text"}],"items":[{"id":"r1","name":"Single isolated even-index radical","values":{"c1":"√(x − 2) = 5","c2":"square once, solve, check","c3":"yes — check required"}},{"id":"r2","name":"Single radical with extra term","values":{"c1":"√x + 3 = 7","c2":"isolate the radical first, then square","c3":"yes — check required"}},{"id":"r3","name":"Two radicals (one side or split)","values":{"c1":"√(x + 5) − √x = 1","c2":"isolate one radical, square, isolate the remaining radical, square again","c3":"yes — check required"}},{"id":"r4","name":"One radical each side, even index","values":{"c1":"√(2x + 3) = √(x + 7)","c2":"square directly, solve, check","c3":"low — check only that both radicands are non-negative"}},{"id":"r5","name":"Odd-index radical","values":{"c1":"∛(x − 2) = 4","c2":"cube both sides, solve","c3":"rare — odd roots preserve sign, but still check"}},{"id":"r6","name":"Radical inequality","values":{"c1":"√(x − 2) ≤ 4","c2":"isolate, square, AND apply the radicand-domain restriction; intersect","c3":"handled by domain intersection"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a radical equation", href: "/algebra/methods/radical-equations", desc: "Isolate the root, raise both sides to the index, solve, then check for extraneous solutions.", level: "composite", here: "#2" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Simplify a radical", href: "/algebra/methods/simplify-radicals", desc: "Factor out every perfect power from under the root, with numbers and with variables.", level: "composite" },
      { skill: "Add, subtract, multiply and divide radicals", href: "/algebra/methods/radical-operations", desc: "Simplify first, then combine like radicals; multiply and divide roots with the same index.", level: "composite" },
      { skill: "Solve an exponential equation by matching bases", href: "/algebra/methods/exponential-equations-same-base", desc: "Write both sides as powers of one base, then set the exponents equal.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

// IntervalLine: the two radical inequalities of obj9
const il_radicalIneq = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', condition: '#2563EB', gold: '#B45309', goldInk: '#B45309', solution: '#B45309' },
  compound: {
    range: [-2, 20],
    wrongNote: { label: 'The domain is not optional', text: 'OR would admit values of $x$ where the square root does not exist, or where the inequality fails.' },
    cases: [
      { name: '$\\sqrt{x} > 3$', connective: 'and', source: '$\\sqrt{x} > 3$',
        rewrite: 'square: $x > 9$; domain: $x \\geq 0$',
        conditions: [{ label: '$x > 9$', op: '>', value: 9 }, { label: '$x \\geq 0$', op: '>=', value: 0 }],
        note: { label: 'The domain is already satisfied', text: 'Every $x > 9$ is non-negative, so the overlap is $x > 9$.' } },
      { name: '$\\sqrt{x - 2} \\leq 4$', connective: 'and', source: '$\\sqrt{x - 2} \\leq 4$',
        rewrite: 'square: $x \\leq 18$; domain: $x \\geq 2$',
        conditions: [{ label: '$x \\leq 18$', op: '<=', value: 18 }, { label: '$x \\geq 2$', op: '>=', value: 2 }],
        note: { label: 'The domain closes the interval', text: 'Without $x \\geq 2$ the answer would wrongly admit every $x \\leq 18$.' } }
    ]
  }
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/roots/equations')
const keyWords = [
  "radical equations",
  "solve radical equations",
  "extraneous solutions",
  "square root equations",
  "how to solve radical equations",
  "isolate the radical",
  "squaring both sides",
  "cube root equations",
  "radical equation examples",
  "check extraneous solutions",
  "equations with square roots",
  "two radicals equation",
  "radical inequalities",
  "solving equations with radicals",
  "eliminate radical"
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

// obj2 — aggregation (process): the 4-step basic solving strategy
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Example: &nbsp; √(x − 2) + 4 = 9</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate the radical on one side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x − 2) = 5</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">raise both sides to the power matching the index</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x − 2 = 25</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve the resulting equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 27</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; color: #34495e;">check all candidate solutions in the original equation</td>
      <td style="padding: 12px 15px; color: #34495e;">√25 + 4 = 5 + 4 = 9 &nbsp; ✓</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation (cause-effect): why extraneous solutions appear
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Cause</th>
      <th style="${tableHeaders.aggregation}">Mechanism</th>
      <th style="${tableHeaders.aggregation}">Where to watch for it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Squaring is not reversible</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both v and −v square to v²; sign information is lost</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any even-power step on an equation involving a radical</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Principal root cannot be negative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(expression) ≥ 0 always for even index — see <a href="/algebra/roots/properties" style="${linkStyle}">properties</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equations of the form √(…) = (negative quantity); squaring hides the impossibility</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Domain violation after squaring</td>
      <td style="padding: 12px 15px; color: #34495e;">candidate makes the original radicand negative for an even-index radical</td>
      <td style="padding: 12px 15px; color: #34495e;">even-index equations with linear or quadratic radicands</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary: equation configurations at a glance
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Configuration</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Approach</th>
      <th style="${tableHeaders.summary}">Extraneous risk</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single isolated even-index radical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x − 2) = 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square once, solve, check</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — check required</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single radical with extra term</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√x + 3 = 7</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate the radical first, then square</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — check required</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two radicals (one side or split)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(x + 5) − √x = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate one radical, square, isolate the remaining radical, square again</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">yes — check required</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">One radical each side, even index</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">√(2x + 3) = √(x + 7)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">square directly, solve, check</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">low — check only that both radicands are non-negative</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Odd-index radical</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∛(x − 2) = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cube both sides, solve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rare — odd roots preserve sign, but still check</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Radical inequality</td>
      <td style="padding: 12px 15px; color: #34495e;">√(x − 2) ≤ 4</td>
      <td style="padding: 12px 15px; color: #34495e;">isolate, square, AND apply the radicand-domain restriction; intersect</td>
      <td style="padding: 12px 15px; color: #34495e;">handled by domain intersection</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "What is a Radical Equation") — template
// G, exclusion. Running instance: six equations A–F, three of them radical
// equations (the formula boxes' three). Old obj1 text is kept in
// sectionsContent.obj1, unused; its three formula boxes and three passages
// are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['equation', 'under the root sign', 'is x under it?', 'radical equation?']) +
  ciRow(['A', 'x', 'yes', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B', '2 — √2 is just a number, about 1.414', 'no', 'no'], { shade: true }) +
  ciRow(['C', 'x + 3', 'yes', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['D', 'no root sign at all', 'no', 'no'], { shade: true }) +
  ciRow(['E', '2x − 1 (a cube root)', 'yes', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F', '9 — √9 is just 3, so this is 3 + x = 7', 'no', 'no'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
  title: `Key Terms`,
  content: `
## Equation Concepts
 
- [Radical Equation](!/algebra/definitions#radical_equation) — an equation in which the variable appears under a radical sign
- [Extraneous Solution](!/algebra/definitions#extraneous_solution) — a value that satisfies the transformed equation but not the original, introduced by squaring or other non-reversible steps
- [Principal Root](!/algebra/definitions#principal_root) — the radical always returns a non-negative value for even indices, which is why negative outputs signal extraneous solutions`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

  obj1: {
    title: `What is a Radical Equation`,
    content: `A radical equation contains a variable under a radical sign.

@academic[formula_callout:What is a Radical Equation
$$\\sqrt{x} = 5$$]@

@academic[formula_callout:What is a Radical Equation
$$\\sqrt{x + 3} = x - 1$$]@

@academic[formula_callout:What is a Radical Equation
$$\\sqrt[3]{2x - 1} = 3$$]@

The variable may appear only under the radical, or both under and outside. It may appear under multiple radicals. Each configuration requires slightly different handling, but the core strategy remains: isolate and eliminate.

Radical equations differ from expressions involving radicals with known values. Here the radicand contains the unknown, making the radical an obstacle to finding $x$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Basic Strategy`,
    content: `The fundamental approach has four steps.

Isolate the radical on one side of the equation.

Raise both sides to the power that matches the index.

Solve the resulting equation.

Check all solutions in the original equation.

@academic[formula_callout:Basic Strategy
$$\\sqrt{x} = 7$$]@

The radical is already isolated. Square both sides:

@academic[formula_callout:Basic Strategy
$$x = 49$$]@

Check: $\\sqrt{49} = 7$. Valid.

@academic[formula_callout:Basic Strategy
$$\\sqrt{x - 2} + 4 = 9$$]@

Isolate first: $\\sqrt{x - 2} = 5$

Square: $x - 2 = 25$

Solve: $x = 27$

Check: $\\sqrt{27 - 2} + 4 = \\sqrt{25} + 4 = 5 + 4 = 9$. Valid.

To solve your own radical equation with each step shown, use the [radical equation solver](!/algebra/calculators/equations/radical).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Why Isolation Comes First`,
    content: `Squaring before isolating creates unnecessary complications.

Consider $\\sqrt{x} + 3 = 7$ handled incorrectly:

@academic[formula_callout:Why Isolation Comes First
$$(\\sqrt{x} + 3)^2 = 49$$]@

@academic[formula_callout:Why Isolation Comes First
$$x + 6\\sqrt{x} + 9 = 49$$]@

The radical remains. The equation is now harder, not easier.

Correct approach — isolate first:

@academic[formula_callout:Why Isolation Comes First
$$\\sqrt{x} = 4$$]@

@academic[formula_callout:Why Isolation Comes First
$$x = 16$$]@

Check: $\\sqrt{16} + 3 = 4 + 3 = 7$. Valid.

Isolation ensures that raising to a power actually eliminates the radical. The techniques from [operations](!/algebra/roots/operations) show what happens when binomials containing radicals are squared — the radical often survives unless isolated first.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Extraneous Solutions`,
    content: ``,
  contentAfterRule1: `

@academic[formula_callout:Extraneous Solutions
$$\\sqrt{x} = -3$$]@

Squaring gives $x = 9$. But $\\sqrt{9} = 3 \\neq -3$.

The original equation has no solution. The principal square root is never negative — a consequence of the [properties of radicals](!/algebra/roots/properties). Squaring erased the negative sign and created a spurious answer.

Another example:

@academic[formula_callout:Extraneous Solutions
$$\\sqrt{x + 5} = x - 1$$]@

Square: $x + 5 = x^2 - 2x + 1$

Rearrange: $x^2 - 3x - 4 = 0$

Factor: $(x - 4)(x + 1) = 0$

Candidates: $x = 4$ and $x = -1$

Check $x = 4$: $\\sqrt{9} = 3$ and $4 - 1 = 3$. Valid.

Check $x = -1$: $\\sqrt{4} = 2$ and $-1 - 1 = -2$. Invalid — $2 \\neq -2$.

Only $x = 4$ solves the original equation. The value $x = -1$ is extraneous.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Why Extraneous Solutions Appear`,
    content: `Squaring is not a reversible operation. Both $5$ and $-5$ square to $25$. When an equation is squared, information about sign is lost.


If the original equation requires a radical to equal a negative value, squaring hides this impossibility. The squared equation accepts values that the original rejects.

Similarly, if the original equation has domain restrictions — the radicand must be non-negative for even roots — squaring may produce solutions outside this domain.

Extraneous solutions are not errors in algebra. They are artifacts of an irreversible operation. The check step is not optional; it is part of the solution process.

Odd-index equations rarely produce extraneous solutions because odd roots accept all real numbers and preserve sign. But checking remains good practice.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Equations with Two Radicals`,
    content: `When two radicals appear, isolate one and square. Then isolate the remaining radical and square again.


Squaring twice works for every equation of this kind, though each round adds terms to keep track of. In the example below, the radicands $x + 5$ and $x$ differ only by the constant $5$, and the left side is a difference of their square roots: the same shape that appears when a denominator is rationalized.

@academic[formula_callout:Equations with Two Radicals
$$\\sqrt{x + 5} - \\sqrt{x} = 1$$]@

Isolate one radical:

@academic[formula_callout:Equations with Two Radicals
$$\\sqrt{x + 5} = \\sqrt{x} + 1$$]@

Square both sides:

@academic[formula_callout:Equations with Two Radicals
$$x + 5 = x + 2\\sqrt{x} + 1$$]@

Simplify:

@academic[formula_callout:Equations with Two Radicals
$$4 = 2\\sqrt{x}$$]@

@academic[formula_callout:Equations with Two Radicals
$$\\sqrt{x} = 2$$]@

@academic[formula_callout:Equations with Two Radicals
$$x = 4$$]@

Check: $\\sqrt{9} - \\sqrt{4} = 3 - 2 = 1$. Valid.

@academic[pitfall,aside:true,width:35%:Squaring term by term
Squaring each term, $(\\sqrt{x} + 1)^2 = x + 1$, turns the equation into $x + 5 = x + 1$, that is $5 = 1$, so it seems to have no solution. The middle term is needed: $x + 5 = x + 2\\sqrt{x} + 1$ leads to $x = 4$.
[Read more](!#pitfall-squaring-term-by-term)]@

The first squaring did not eliminate all radicals — a radical remained from expanding $(\\sqrt{x} + 1)^2$ using techniques from [operations](!/algebra/roots/operations). A second isolation and squaring completed the process.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Equations with Radicals on Both Sides`,
    content: `When each side has a single radical, square directly.

@academic[formula_callout:Equations with Radicals on Both Sides
$$\\sqrt{2x + 3} = \\sqrt{x + 7}$$]@

Square:

@academic[formula_callout:Equations with Radicals on Both Sides
$$2x + 3 = x + 7$$]@

@academic[formula_callout:Equations with Radicals on Both Sides
$$x = 4$$]@

Check: $\\sqrt{11} = \\sqrt{11}$. Valid.

In this configuration squaring cannot mix up signs, because both sides are principal roots, both non-negative — but a candidate can still make the radicands negative, so the domain check remains.

More complex cases:

@academic[formula_callout:Equations with Radicals on Both Sides
$$\\sqrt{3x + 1} = \\sqrt{x - 1} + 2$$]@

Isolate before squaring:

@academic[formula_callout:Equations with Radicals on Both Sides
$$\\sqrt{3x + 1} - 2 = \\sqrt{x - 1}$$]@

Square:

@academic[formula_callout:Equations with Radicals on Both Sides
$$3x + 1 - 4\\sqrt{3x + 1} + 4 = x - 1$$]@

@academic[formula_callout:Equations with Radicals on Both Sides
$$2x + 6 = 4\\sqrt{3x + 1}$$]@

@academic[formula_callout:Equations with Radicals on Both Sides
$$x + 3 = 2\\sqrt{3x + 1}$$]@

Square again and solve. Check all candidates.

@academic[pitfall,aside:true,width:35%:Skipping the check when both sides are radicals
Squaring $\\sqrt{x - 5} = \\sqrt{2x - 9}$ gives $x - 5 = 2x - 9$, so $x = 4$, and the answer is accepted unchecked. At $x = 4$ both radicands equal $-1$, so neither side exists: the equation has no solution.
[Read more](!#pitfall-skipping-the-check-when-both-sides-are-radicals)]@

In both configurations, squaring once or twice turns the radicals into ordinary expressions, and the equation that remains is solved like any other linear or quadratic equation. The candidates it produces still belong to the original equation. There, each square root is defined only where its radicand is non-negative, and each side must take the same value.

@academic[punchline:Squaring removes the radicals, not their conditions: every radicand under an even root must stay non-negative.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Cube Roots and Higher`,
    content: `Odd-index equations follow the same process but raise to the appropriate power.

@academic[formula_callout:Cube Roots and Higher
$$\\sqrt[3]{x - 2} = 4$$]@

Cube both sides:

@academic[formula_callout:Cube Roots and Higher
$$x - 2 = 64$$]@

@academic[formula_callout:Cube Roots and Higher
$$x = 66$$]@

Check: $\\sqrt[3]{64} = 4$. Valid.

@academic[formula_callout:Cube Roots and Higher
$$\\sqrt[3]{2x + 1} = \\sqrt[3]{x - 3}$$]@

Cube:

@academic[formula_callout:Cube Roots and Higher
$$2x + 1 = x - 3$$]@

@academic[formula_callout:Cube Roots and Higher
$$x = -4$$]@

Check: $\\sqrt[3]{-7} = \\sqrt[3]{-7}$. Valid.

Odd-index radicals handle negative radicands naturally, as explained in [properties](!/algebra/roots/properties). Extraneous solutions are rare because cubing preserves sign and no principal root convention restricts outputs.

Fourth roots, sixth roots, and other even-index equations behave like square root equations — domain restrictions apply and extraneous solutions can arise.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Radical Inequalities`,
    content: `Inequalities involving radicals require attention to domain.

@academic[formula_callout:Radical Inequalities
$$\\sqrt{x} > 3$$]@

Square: $x > 9$

But also: the radicand must satisfy $x \\geq 0$ for the square root to exist.

Intersection: $x > 9$. The domain restriction $x \\geq 0$ is automatically satisfied.

@academic[formula_callout:Radical Inequalities
$$\\sqrt{x - 2} \\leq 4$$]@

Square: $x - 2 \\leq 16$, so $x \\leq 18$

Domain: $x - 2 \\geq 0$, so $x \\geq 2$

Intersection: $2 \\leq x \\leq 18$.

For inequalities, squaring keeps the direction when both sides are non-negative; with a negative side it can go either way, as $-1 < 2$ gives $1 < 4$ but $-3 < 2$ gives $9 > 4$. Since principal roots are non-negative, squaring inequalities involving isolated radicals typically preserves direction.

The [properties](!/algebra/roots/properties) page details domain restrictions. Full treatment of inequalities extends beyond radical equations into broader inequality techniques.

To solve your own radical inequality with each step shown, use the [radical inequality solver](!/algebra/calculators/inequalities/radical).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Verification Process`,
    content: `Every solution must be substituted into the original equation.

Substitute the candidate value for the variable.

Simplify both sides independently.

Compare: if they match, the solution is valid. If not, it is extraneous.

This step cannot be skipped. It is part of solving radical equations, not merely a check on arithmetic.

@academic[formula_callout:Verification Process
$$\\sqrt{2x + 1} = x - 1$$]@

After solving, suppose candidates are $x = 4$ and $x = 0$.

Check $x = 4$: $\\sqrt{9} = 3$ and $4 - 1 = 3$. Match. Valid.

Check $x = 0$: $\\sqrt{1} = 1$ and $0 - 1 = -1$. No match. Extraneous.

Solution: $x = 4$ only.

@academic[pitfall,aside:true,width:35%:Checking in the squared equation
Substituting $x = 0$ into the squared equation $2x + 1 = (x - 1)^2$ gives $1 = 1$, so $x = 0$ looks valid. In the original, $\\sqrt{1} = 1$ but $0 - 1 = -1$, so $x = 4$ is the only solution.
[Read more](!#pitfall-checking-in-the-squared-equation)]@

Verification protects against extraneous solutions introduced by squaring and against domain violations where radicands become negative.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Configurations at a Glance`,
    content: `The configurations covered in the sections above collect into a single reference. Each row gives a configuration, an example, the solving approach, and whether extraneous solutions are likely — useful as a quick check when faced with a new radical equation and as a reminder of when verification is essential versus merely good practice.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for many wrong answers to radical equations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Squaring is the step that causes trouble in every case. It must be applied to whole sides, so a sum is squared with its middle term, and it can create solutions that the original equation does not have. That is why every candidate is substituted into the original equation, the very first line, with each radical evaluated as a principal root and each radicand checked for its sign.`,
    link: '',
  },

}

const introContent = {
  id: "intro",
  title: "Variables Under the Radical",
  content: `When the unknown hides under a radical sign, standard algebraic techniques fall short. The radical must be eliminated — typically by raising both sides to a power. But this process can create solutions that do not satisfy the original equation.

Solving radical equations requires both algebraic manipulation and verification. Every candidate solution must be checked.`
}


// FAQ pass 2026-10-31: kept the four existing questions. Added checking in
// the squared equation (the "Common Pitfalls" walk-through), the endless
// radical that equals 2 (fact box under "Why Extraneous Solutions Appear")
// and the one-conjugate shortcut (fact box under "Equations with Two
// Radicals"); no heading asks them.
const faqQuestions = {
  obj1: {
    question: "When can you skip checking for extraneous solutions?",
    answer: "Fully in one configuration, and almost in a second. Odd-index equations are safe, since cubing preserves sign and no principal root convention restricts the output: $\\sqrt[3]{2x + 1} = \\sqrt[3]{x - 3}$ gives $x = -4$, which holds. A single radical equal to a single radical of the same even index needs only a domain check: the candidate must make both radicands non-negative, since $\\sqrt{x - 5} = \\sqrt{2x - 9}$ gives $x = 4$, where both radicands are $-1$. Everything else with an even index must be verified.",
    sectionId: "10"
  },
  obj2: {
    question: "How do you know whether you will have to square twice?",
    answer: "Look at what sits beside each radical. If both sides hold a single radical and nothing else, one squaring clears them, so $\\sqrt{2x + 3} = \\sqrt{x + 7}$ becomes $2x + 3 = x + 7$. But when a radical stands next to a constant or a second radical, squaring produces a cross term that still contains a root, so you isolate the survivor and square again.",
    sectionId: "6"
  },
  obj3: {
    question: "Why does a radical inequality need a domain check as well as squaring?",
    answer: "Because squaring and the radicand each impose a condition, and the answer is their intersection. For $\\sqrt{x - 2} \\leq 4$, squaring gives $x \\leq 18$, while the radicand requires $x - 2 \\geq 0$, so $x \\geq 2$. The solution is $2 \\leq x \\leq 18$. Skipping the domain half admits values where the radical has no real value.",
    sectionId: "9"
  },
  obj4: {
    question: "Does squaring an inequality flip its direction?",
    answer: "Only if you square something negative, and an isolated principal root never is. Because square roots return non-negative values, squaring an inequality with the radical alone on one side preserves the direction: $\\sqrt{x} > 3$ becomes $x > 9$. The flip rule you remember comes from multiplying by a negative number, which is a different situation.",
    sectionId: "9"
  },
  obj5: {
    question: "Why can't you check answers in the squared equation?",
    answer: "Because every candidate passes there automatically. The candidates were found by solving the squared equation, so substituting them back into it can only confirm them. For $\\sqrt{2x + 1} = x - 1$, squaring gives $2x + 1 = (x - 1)^2$ with roots $x = 0$ and $x = 4$, and both satisfy it. Only the original equation rejects $x = 0$: there $\\sqrt{1} = 1$, while $0 - 1 = -1$.",
    sectionId: "pitfalls"
  },
  obj6: {
    question: "What does $\\sqrt{2 + \\sqrt{2 + \\sqrt{2 + \\cdots}}}$ equal?",
    answer: "Exactly $2$. Call the value $x$: the part under the outer root is again $2 + x$, so $x = \\sqrt{2 + x}$. Squaring gives $x^2 - x - 2 = 0$, which factors as $(x - 2)(x + 1) = 0$. The candidate $-1$ is extraneous, because a square root is never negative, which leaves $x = 2$, and indeed $\\sqrt{2 + 2} = 2$.",
    sectionId: "5"
  },
  obj7: {
    question: "Can you solve $\\sqrt{x + 5} - \\sqrt{x} = 1$ without squaring twice?",
    answer: "Yes, with one conjugate. Multiplying $\\sqrt{x + 5} - \\sqrt{x}$ by $\\sqrt{x + 5} + \\sqrt{x}$ gives $(x + 5) - x = 5$, so if the difference is $1$, the sum must be $5$. Adding the two equations gives $2\\sqrt{x + 5} = 6$, so $x + 5 = 9$ and $x = 4$, which checks: $3 - 2 = 1$. The shortcut works because the two radicands differ only by a constant.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Radical Equations",
    "description": "Learn to solve radical equations: isolate radicals, square both sides, handle extraneous solutions, solve equations with multiple radicals, and verify all answers.",
    "url": "https://www.learnmathclass.com/algebra/roots/equations",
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
      "name": "Radical Equations"
    },
    "teaches": [
      "Definition of radical equations",
      "Four-step solving strategy",
      "Why isolation comes first",
      "Understanding extraneous solutions",
      "Equations with two radicals",
      "Cube root and higher-index equations",
      "Radical inequalities",
      "Verification process",
      "Reference of radical equation configurations and their solving approaches"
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
        "name": "Algebra",
        "item": "https://www.learnmathclass.com/algebra"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Roots",
        "item": "https://www.learnmathclass.com/algebra/roots"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Radical Equations",
        "item": "https://www.learnmathclass.com/algebra/roots/equations"
      }
    ]
  }
}



  const fpExtraneous = { kind: 'pieces', svgTitle: 'sqrt(x+5) = x - 1 meets only at x = 4; x = -1 lies on the negative branch that squaring adds', xRange: [-6, 7], yRange: [-4, 6],
    pieces: [
      { fn: (x) => -Math.sqrt(x + 5), from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-5, 7]], label: { text: 'y = −√(x+5)', x: 2, y: -Math.sqrt(7), pos: 'ne' } },
      { fn: (x) => Math.sqrt(x + 5), from: -5, to: 7, ends: ['closed', null], color: 'f', label: { text: 'y = √(x+5)', x: -4, y: 1, pos: 'se' } },
      { fn: (x) => x - 1, from: -2, to: 7, ends: [null, null], color: 'g', label: { text: 'y = x − 1', x: 5.5, y: 4.5, pos: 'w' } },
    ],
    points: [{ x: 4, y: 3, label: 'x = 4: 3 = 3', pos: 'nw' }, { x: -1, y: -2 }, { x: -1, y: 2, label: '√4 = 2', pos: 'n' }],
    notes: [{ x: -5.8, y: -3.6, text: 'x = −1 sits on the −√ branch: extraneous', pos: 'e', color: 'r' }],
    caption: 'Only x = 4 is a crossing; x = −1 meets the −√ branch instead' };
  const fpRadicalIneq = { kind: 'pieces', svgTitle: 'sqrt(x - 2) <= 4 holds exactly for 2 <= x <= 18', xRange: [0, 22], yRange: [-1, 6], xStep: 2,
    pieces: [
      { fn: () => 4, from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0, 22]], label: { text: 'y = 4', x: 6, y: 4, pos: 'n' } },
      { fn: (x) => Math.sqrt(x - 2), from: 18, to: 22, ends: [null, null], color: 'f' },
      { fn: (x) => Math.sqrt(x - 2), from: 2, to: 18, ends: ['closed', 'closed'], color: 'f', label: { text: 'y = √(x − 2)', x: 8, y: Math.sqrt(6), pos: 'se' } },
    ],
        vlines: [{ x: 18 }],
    notes: [{ x: 0.4, y: 5.4, text: 'solution 2 ≤ x ≤ 18: curve exists and stays ≤ 4', pos: 'e', color: 'r' }, { x: 0.4, y: -0.6, text: 'x < 2: √ undefined', pos: 'e' }, { x: 2.3, y: 0.35, text: 'x = 2', pos: 'e' }, { x: 17.6, y: 4.4, text: '(18, 4)', pos: 'w' }],
    caption: '√(x − 2) ≤ 4 needs x ≥ 2 (domain) and x ≤ 18 (squared)' };
  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    extraneous: demoUnitFrame({
      svg: renderFunctionPlotV4(fpExtraneous),
      caption: 'Where the extraneous root comes from',
      text: 'The section&#8217;s &#8730;(x + 5) = x &#8722; 1 drawn as two graphs. The curve and the line cross once, at x = 4, where both sides equal 3. Squaring also accepts points where &#8722;&#8730;(x + 5) = x &#8722; 1, the dashed branch, and that is where x = &#8722;1 comes from: there the radical is &#8730;4 = 2 while the right side is &#8722;2.',
    }),
    radicalIneq: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRadicalIneq),
      caption: 'Two conditions, one interval',
      text: 'The section&#8217;s &#8730;(x &#8722; 2) &#8804; 4. The curve starts at x = 2, where the radicand is 0; to the left of it there is no square root at all. It rises and reaches the level 4 at x = 18. The solution is the stretch where the curve exists and is not above the dashed line: 2 &#8804; x &#8804; 18.',
    }),
  };

  const radicalEquationCases = {
    prefaceTitle: 'Same process, different risks',
    preface: 'Radical equations are solved by raising both sides to the index. Whether that step can create false answers depends on whether the index is odd or even.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Check every candidate in the original equation when the index is even; see [properties](!/algebra/roots/properties) for why odd roots handle negative radicands.',
    parent: {
      kicker: 'Radical equation',
      formula: '$\\sqrt[n]{f(x)} = g(x)$',
      splitBy: 'whether the index $n$ is odd or even',
    },
    cases: [
      {
        id: 'odd', condition: 'odd index',
        count: { n: '✓' },
        headline: 'Extraneous solutions are rare',
        desc: 'negative radicands are handled naturally; cubing preserves sign',
        example: '$\\sqrt[3]{x - 2} = 4 \\Rightarrow x = 66$',
      },
      {
        id: 'even', condition: 'even index',
        count: { n: '!' },
        headline: 'Extraneous solutions can arise',
        desc: 'fourth, sixth and other even roots behave like square roots: domain restrictions apply',
      },
    ],
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'squaring-term-by-term', name: `Squaring term by term`, errorAt: 1,
        what: `One side is a sum that contains a radical, and it is squared one term at a time, as if $(a + b)^2$ were $a^2 + b^2$.`,
        wrong: [`$$\\sqrt{x + 5} = \\sqrt{x} + 1$$`, `$$\\implies x + 5 = x + 1$$`, `$$\\implies 5 = 1$$`, `The contradiction suggests that the equation has no solution.`],
        right: [`$$\\sqrt{x + 5} = \\sqrt{x} + 1$$`, `The square of a sum keeps its middle term.`, `$$(\\sqrt{x} + 1)^2 = x + 2\\sqrt{x} + 1$$`, `$$x + 5 = x + 2\\sqrt{x} + 1$$`, `$$\\implies 4 = 2\\sqrt{x}$$`, `$$\\implies \\sqrt{x} = 2$$`, `$$\\implies x = 4$$`],
        why: `Squaring a single radical simply removes the root sign, and the same move is then applied to each term of a sum.`,
        check: `Try the expansion with numbers. $(3 + 1)^2 = 16$, while $3^2 + 1^2 = 10$. And $x = 4$ does satisfy the original equation: $\\sqrt{9} - \\sqrt{4} = 3 - 2 = 1$.` },
      { id: 'skipping-the-check-when-both-sides-are-radicals', name: `Skipping the check when both sides are radicals`, errorAt: 3,
        what: `With one square root on each side, squaring gives a linear equation at once. Both sides are non-negative, so no sign is lost, and the check gets skipped. The radicands, however, can still be negative.`,
        wrong: [`$$\\sqrt{x - 5} = \\sqrt{2x - 9}$$`, `$$\\implies x - 5 = 2x - 9$$`, `$$\\implies x = 4$$`, `The answer $x = 4$ is accepted without substitution.`],
        right: [`$$\\sqrt{x - 5} = \\sqrt{2x - 9}$$`, `$$\\implies x - 5 = 2x - 9$$`, `$$\\implies x = 4$$`, `Substitute $x = 4$ into the original. The radicands are $4 - 5 = -1$ and $2 \\cdot 4 - 9 = -1$, so neither $\\sqrt{-1}$ is a real number. The equation has no solution. The domain shows the same thing: $x - 5 \\geq 0$ and $2x - 9 \\geq 0$ require $x \\geq 5$, and $4$ lies outside it.`],
        why: `The argument "both sides are principal roots, so both are non-negative" rules out one kind of extraneous solution, and it is taken to rule out all of them.`,
        check: `When substituting, evaluate each radicand first. If any radicand under an even root is negative, the candidate is rejected.` },
      { id: 'checking-in-the-squared-equation', name: `Checking in the squared equation`, errorAt: 4,
        what: `The candidates are substituted into the equation obtained after squaring, instead of into the original equation.`,
        wrong: [`$$\\sqrt{2x + 1} = x - 1$$`, `$$\\implies 2x + 1 = x^2 - 2x + 1$$`, `$$\\implies x^2 - 4x = 0$$`, `$$\\implies x = 0 \\text{ or } x = 4$$`, `Checked in $2x + 1 = (x - 1)^2$: $x = 0$ gives $1 = 1$ and $x = 4$ gives $9 = 9$, so both are kept.`],
        right: [`$$\\sqrt{2x + 1} = x - 1$$`, `$$\\implies 2x + 1 = x^2 - 2x + 1$$`, `$$\\implies x^2 - 4x = 0$$`, `$$\\implies x = 0 \\text{ or } x = 4$$`, `Checked in the original. $x = 0$ gives $\\sqrt{1} = 1$ on the left and $0 - 1 = -1$ on the right, so it is rejected. $x = 4$ gives $\\sqrt{9} = 3$ and $4 - 1 = 3$, so it is kept. The solution is $x = 4$ only.`],
        why: `The squared equation is the last one written down and the easiest to evaluate. But every candidate satisfies it automatically, since that is the equation it was solved from, so a check there cannot reject anything.`,
        check: `Substitute into the very first line of the problem, before any squaring, and compare the two sides with the radical evaluated as a principal root.` },
    ],
  };

  // Procedure rollout 2026-11-14: The four steps on one equation (obj2).
  const radicalBasicSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\sqrt{x - 2} + 4 = 9$',
      rows: [
        { step: 'Isolate the radical on one side', example: '$\\sqrt{x - 2} = 5$' },
        { step: 'Raise both sides to the power that matches the index', example: '$x - 2 = 25$' },
        { step: 'Solve the resulting equation', example: '$x = 27$' },
        { check: true, step: 'Check the solution in the original equation', example: '$\\sqrt{27 - 2} + 4 = 5 + 4 = 9$' },
      ],
    },
  };

  const twoRadicalSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\sqrt{x + 5} - \\sqrt{x} = 1$',
      rows: [
        { step: 'Isolate one radical', example: '$\\sqrt{x + 5} = \\sqrt{x} + 1$' },
        { step: 'Square both sides', example: '$x + 5 = x + 2\\sqrt{x} + 1$' },
        { step: 'Isolate the remaining radical', example: '$\\sqrt{x} = 2$' },
        { step: 'Square again', example: '$x = 4$' },
        { check: true, step: 'Check the solution in the original equation', example: '$\\sqrt{9} - \\sqrt{4} = 3 - 2 = 1$' },
      ],
    },
  };

return {
  props: {
    pageTheorems,
    twoRadicalSteps,
    radicalBasicSteps,
    pitfallData,
    radicalEquationCases,
    sectionsContent,
    introContent,
    obj2Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Radical Equations: Solve & Check for Extraneous Solutions | Learn Math Class",
      description: "Learn to solve radical equations: isolate radicals, square both sides, handle extraneous solutions, solve equations with multiple radicals, and verify all answers.",
      keywords: keyWords.join(", "),
      url: "/algebra/roots/equations",
      name: "Radical Equations",
      
    },
  }
}
   }


const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function RootEquationsPage({ pageTheorems,  twoRadicalSteps, radicalBasicSteps, pitfallData,radicalEquationCases, seoData, sectionsContent, introContent, obj2Table, obj5Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six equations, most of them with a root sign. Which of them are radical equations?`,
        content: [
          `A: $\\sqrt{x} = 5$ $\\quad$ B: $x\\sqrt{2} = 6$ $\\quad$ C: $\\sqrt{x + 3} = x - 1$ $\\quad$ D: $x^2 = 9$ $\\quad$ E: $\\sqrt[3]{2x - 1} = 3$ $\\quad$ F: $\\sqrt{9} + x = 7$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Looking under each root sign settles it: in A, C and E the unknown sits under the radical; in B, D and F it does not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `B and F have root signs, but only around known numbers — √2 and √9 are just numbers, and the equations are ordinary linear ones.`,
        content: [
          `Radical equations differ from expressions involving radicals with known values. Here the radicand contains the unknown, making the radical an obstacle to finding $x$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [radical equation](!/algebra/definitions#radical_equation) is an equation in which the variable appears under a radical sign.`,
        formula: [
          `A radical equation contains a variable under a radical sign.`,
          `@academic[formula_callout:What is a Radical Equation
$$\\sqrt{x} = 5$$]@`,
          `@academic[formula_callout:What is a Radical Equation
$$\\sqrt{x + 3} = x - 1$$]@`,
          `@academic[formula_callout:What is a Radical Equation
$$\\sqrt[3]{2x - 1} = 3$$]@`,
        ],
        footer: `So A, C and E are radical equations; B, D and F are not.`,
      },
      {
        id: 'kind',
        lead: `Radical equations come in several shapes, and one strategy handles them all.`,
        content: [
          `The variable may appear only under the radical, or both under and outside. It may appear under multiple radicals. Each configuration requires slightly different handling, but the core strategy remains: isolate and eliminate.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Getting rid of the radical can add answers that do not solve the original equation.`,
        content: `Squaring both sides of $\\sqrt{x} = -2$ gives $x = 4$, but $\\sqrt{4} = 2$, not $-2$. Every answer has to be checked in the original equation, as [extraneous solutions](!/algebra/roots/equations#4) explains.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the basic strategy, why isolation comes first, extraneous solutions, equations with two radicals or radicals on both sides, cube roots and higher, radical inequalities, and verification.`,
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
          <DiagramFrame
            key={'obj2-procedure'}
            id="radical-equation-basic-steps"
            title="The four steps on one equation"
            source="/algebra/roots/equations"
            before={"The basic strategy on the second equation of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={radicalBasicSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a radical equation](!/algebra/methods/radical-equations) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-squaring-may-add-solutions'} id="squaring-may-add-solutions" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <div key={'unit-extraneous'} dangerouslySetInnerHTML={{ __html: demoUnits.extraneous }} />,
          `Squaring cannot tell √(x + 5) from −√(x + 5); only the check can.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-equations-why-extraneous-solutions-appear-matrix'}
            id="equations-why-extraneous-solutions-appear-matrix"
            title="Why Extraneous Solutions Appear"
            source="/algebra/roots/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:Squaring forgets signs, so the squared equation can accept answers the original equation rejects.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame key={'obj6-procedure'} id="two-radical-equation-steps" title="Squaring twice on one equation"
            source="/algebra/roots/equations" related={false}
            before={"The equation of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={twoRadicalSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'obj8-diagram'}
            id="radical-equation-index-cases"
            title="Radical equations: odd or even index"
            source="/algebra/roots/equations"
          >
            <CaseSplit data={radicalEquationCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-radicalIneq'} dangerouslySetInnerHTML={{ __html: demoUnits.radicalIneq }} />,
          `Dropping the domain condition would wrongly admit every x ≤ 18.`,
          <DiagramFrame
            key={'radicalIneq-interval-line'}
            id="radical-inequalities-number-line"
            title="Squared condition and domain on the number line"
            source="/algebra/roots/equations"
            related={false}
            before={"Both examples as two conditions: what squaring gives, what the radicand allows, and the part they share."}
          >
            <IntervalLine data={il_radicalIneq} variant="compound" />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-equations-configurations-at-glance-matrix'}
            id="equations-configurations-at-glance-matrix"
            title="Configurations at a Glance"
            source="/algebra/roots/equations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="radical-equation-pitfalls"
            title="Common pitfalls in radical equations"
            source="/algebra/roots/equations"
            after={sectionsContent.obj12.after}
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
        title:`Radical Equations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Radical Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/roots/equations" />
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