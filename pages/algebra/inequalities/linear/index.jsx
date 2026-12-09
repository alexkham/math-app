import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV2 from '@/app/utils/illustrations/functions/graphs/functionPlot.v2'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve linear inequalities in one variable. The page covers the standard form and notation, solving with the properties of inequality including the flip rule for negative factors, graphing the solution on a number line, compound AND and OR inequalities, fractions and decimals, special cases and literal inequalities.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="1.1" stroke-linecap="round"/><line x1="14.0" y1="30" x2="14.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="22.666666666666664" y1="30" x2="22.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="31.333333333333332" y1="30" x2="31.333333333333332" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="30" x2="40.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="48.666666666666664" y1="30" x2="48.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="57.333333333333336" y1="30" x2="57.333333333333336" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="66.0" y1="30" x2="66.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="6" y1="32" x2="44" y2="32" stroke="#854F0B" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="32" r="2.6" fill="#854F0B" stroke="#854F0B" stroke-width="1.3"/><text x="40" y="52" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">&#8722;2x &#8805; &#8722;4</text><text x="40" y="64" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">x &#8804; 2  (sign flips)</text></svg>`,
}

// FormulaSheet (card) 2026-11-19: replaces the table obj3Table (multi-step linear inequalities: step, action, example); actions and examples taken from the table.
const linearInequalityStepsCard = {
  columns: [
    { key: 'name', label: 'Step', kind: 'name' },
    { key: 'formula', label: 'Example', kind: 'formula' },
  ],
  rows: [
    { name: '1. Clear parentheses (distribute)', formula: '$3(x - 2) < 9 \\;\\to\\; 3x - 6 < 9$' },
    { name: '2. Clear fractions or decimals (multiply by LCD or $10^n$: must be positive)', formula: '$\\frac{x}{3} + 1 < 5 \\;\\to\\; \\times 3 \\;\\to\\; x + 3 < 15$' },
    { name: '3. Gather variable terms on one side', formula: '$4x - 7 \\leq 2x + 11 \\;\\to\\; 2x - 7 \\leq 11$' },
    { name: '4. Gather constants on the other side', formula: '$2x - 7 \\leq 11 \\;\\to\\; 2x \\leq 18$' },
    { name: '5. Isolate the variable: flip direction if dividing by a negative', formula: '$2x \\leq 18 \\;\\to\\; x \\leq 9$ $\\quad$ $-2x > 8 \\;\\to\\; x < -4$' },
  ],
}
import IntervalLine from '@/app/components/infographics/IntervalLine/IntervalLine'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import polyEqIneqNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-polynomials-equations-inequalities'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Linear Inequality Forms"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Form","features":[{"id":"c1","name":"Example","type":"text"},{"id":"c2","name":"Preparation step","type":"text"},{"id":"c3","name":"Then solve as","type":"text"}],"items":[{"id":"r1","name":"Single-step","values":{"c1":"3x > 12","c2":"none","c3":"apply one property of inequality"}},{"id":"r2","name":"Multi-step","values":{"c1":"4x − 7 ≤ 2x + 11","c2":"none (already simplified)","c3":"gather, then isolate"}},{"id":"r3","name":"With parentheses","values":{"c1":"5 − 3(2x + 1) ≥ 4x − 8","c2":"distribute","c3":"multi-step"}},{"id":"r4","name":"With fractions","values":{"c1":"x/3 − (x + 2)/4 > 1","c2":"multiply every term by the LCD (positive — no flip)","c3":"multi-step"}},{"id":"r5","name":"With decimals","values":{"c1":"0.4x − 1.5 ≤ 0.1x + 3","c2":"multiply by 10ⁿ to clear decimals","c3":"multi-step"}},{"id":"r6","name":"Literal","values":{"c1":"ax + b > c, solve for x","c2":"divide by a; case-split on sign of a (preserve if a > 0, reverse if a < 0)","c3":"multi-step + cases"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Special Cases"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Outcome","features":[{"id":"c1","name":"When it occurs","type":"text"},{"id":"c2","name":"Example","type":"text"},{"id":"c3","name":"Solution set","type":"text"}],"items":[{"id":"r1","name":"Always true","values":{"c1":"variable terms cancel; remaining constant statement is true","c2":"2(x + 4) > 2x + 3 → 8 > 3","c3":"(−∞, ∞) — all real numbers"}},{"id":"r2","name":"Never true","values":{"c1":"variable terms cancel; remaining constant statement is false","c2":"5(x − 1) ≤ 5x − 9 → −5 ≤ −9","c3":"∅ — empty"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Solving with the Properties of Inequality"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation on both sides","features":[{"id":"c1","name":"Direction","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"add or subtract any real number","values":{"c1":"preserved","c2":"always safe; behaves exactly like equations"}},{"id":"r2","name":"multiply or divide by a positive constant","values":{"c1":"preserved","c2":"behaves like equations"}},{"id":"r3","name":"multiply or divide by a negative constant","values":{"c1":"reversed","c2":"the defining rule: 3 < 5 becomes −3 > −5"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a linear inequality", href: "/algebra/inequalities/methods/linear-inequalities", desc: "Solve like an equation, but flip the sign when multiplying or dividing by a negative.", level: "composite", here: "#2" },
      { skill: "Solve a compound inequality", href: "/algebra/inequalities/methods/compound-inequalities", desc: "\"And\" keeps the overlap, \"or\" keeps both pieces; a three-part inequality is solved all at once.", level: "composite", here: "#5" },
    ] },
    { title: "More inequality methods", items: [
      { skill: "Solve an absolute value inequality", href: "/algebra/inequalities/methods/absolute-value-inequalities", desc: "Less than: one three-part inequality. Greater than: two pieces joined by or.", level: "composite" },
      { skill: "Choose the right method for an inequality", href: "/algebra/inequalities/methods/which-inequality-method", desc: "A decision tree from the shape of the inequality to the method that solves it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/algebra/inequalities/methods", label: "All inequality methods" },
};

// IntervalLine: the two examples of obj4, dot and bracket at the boundary point
const il_boundaryForms = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', condition: '#2563EB', gold: '#B45309', goldInk: '#B45309', solution: '#B45309' },
  notation: {
    points: { '4': 4, '9': 9 },
    range: [0, 12],
    ticks: true,
    items: [
      { from: '4', to: 'inf' },
      { from: '-inf', to: '9', toIn: true }
    ],
    infinityNote: { label: '$\\infty$ is never bracketed', text: 'The shading runs on without end, so there is no endpoint to include: the infinite side always takes a round bracket.' },
    note: { label: 'Dot and bracket', text: 'A strict sign leaves the boundary out: open dot, round bracket. A non-strict sign takes it in: solid dot, square bracket.' }
  }
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/inequalities/linear')

 const keyWords = [
  "linear inequalities",
  "solving linear inequalities",
  "one variable inequality",
  "inequality flip rule",
  "compound linear inequalities",
  "graphing linear inequalities",
  "interval notation",
  "inequality with fractions",
  "multiply negative inequality",
  "linear inequality examples",
  "ax + b inequality",
  "inequality solution set",
  "number line inequality",
  "literal inequalities"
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

// obj2 — aggregation (reference): the properties of inequality and the flip rule
// Concept introduction (section 1) — template E, widening. Running instance:
// 3x − 2 > 4, the inequality built on the equation tool's lin-steep state
// 3x − 2 = 4. Old obj1 text is kept in sectionsContent.obj1, unused.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciValuesTable = `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">x</th>
      <th style="${tableHeaders.aggregation} text-align: center;">3x − 2</th>
      <th style="${tableHeaders.aggregation} text-align: center;">greater than 4?</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="${ciCell}">0</td><td style="${ciCell}">−2</td><td style="${ciCell}">no</td></tr>
    <tr style="background: #f8f9fa;"><td style="${ciCell}">1</td><td style="${ciCell}">1</td><td style="${ciCell}">no</td></tr>
    <tr><td style="${ciCell} color: #B45309; font-weight: bold;">2</td><td style="${ciCell} color: #B45309; font-weight: bold;">4</td><td style="${ciCell} color: #B45309; font-weight: bold;">no — equal: the border</td></tr>
    <tr style="background: #f8f9fa;"><td style="${ciCell}">3</td><td style="${ciCell}">7</td><td style="${ciCell} color: #2563EB; font-weight: bold;">yes</td></tr>
    <tr><td style="${ciCell} border-bottom: none;">4</td><td style="${ciCell} border-bottom: none;">10</td><td style="${ciCell} border-bottom: none; color: #2563EB; font-weight: bold;">yes</td></tr>
  </tbody>
</table>`
const ciStepsTable = `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Step</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Equation</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Inequality</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="${ciCell} text-align: left; font-weight: bold; color: #06357a;">start</td><td style="${ciCell}">3x − 2 = 4</td><td style="${ciCell}">3x − 2 &gt; 4</td></tr>
    <tr style="background: #f8f9fa;"><td style="${ciCell} text-align: left; font-weight: bold; color: #06357a;">add 2</td><td style="${ciCell}">3x = 6</td><td style="${ciCell}">3x &gt; 6</td></tr>
    <tr><td style="${ciCell} text-align: left; font-weight: bold; color: #06357a;">divide by 3</td><td style="${ciCell}">x = 2</td><td style="${ciCell}">x &gt; 2</td></tr>
    <tr style="background: #f8f9fa;"><td style="${ciCell} border-bottom: none; text-align: left; font-weight: bold; color: #06357a;">answer</td><td style="${ciCell} border-bottom: none;">one number, 2</td><td style="${ciCell} border-bottom: none;">a ray, (2, ∞)</td></tr>
  </tbody>
</table>`

const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Operation on both sides</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Direction</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">add or subtract any real number</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always safe; behaves exactly like equations</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">multiply or divide by a positive constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">preserved</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">behaves like equations</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">multiply or divide by a negative constant</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold;">reversed</td>
      <td style="padding: 12px 15px; color: #34495e;">the defining rule: 3 &lt; 5 becomes −3 &gt; −5</td>
    </tr>
  </tbody>
</table>
`

// obj3 — aggregation (process): the multi-step procedure
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clear parentheses (distribute)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3(x − 2) &lt; 9 → 3x − 6 &lt; 9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clear fractions or decimals (multiply by LCD or 10ⁿ — must be positive)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x/3 + 1 &lt; 5 → ×3 → x + 3 &lt; 15</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather variable terms on one side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x − 7 ≤ 2x + 11 → 2x − 7 ≤ 11</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather constants on the other side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2x − 7 ≤ 11 → 2x ≤ 18</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">isolate the variable — flip direction if dividing by a negative</td>
      <td style="padding: 12px 15px; color: #34495e;">2x ≤ 18 → x ≤ 9&nbsp;&nbsp;|&nbsp;&nbsp;−2x &gt; 8 → x &lt; −4</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison: always-true vs never-true outcomes
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Outcome</th>
      <th style="${tableHeaders.comparison}">When it occurs</th>
      <th style="${tableHeaders.comparison}">Example</th>
      <th style="${tableHeaders.comparison}">Solution set</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Always true</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">variable terms cancel; remaining constant statement is true</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2(x + 4) &gt; 2x + 3 → 8 &gt; 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, ∞) — all real numbers</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Never true</td>
      <td style="padding: 12px 15px; color: #34495e;">variable terms cancel; remaining constant statement is false</td>
      <td style="padding: 12px 15px; color: #34495e;">5(x − 1) ≤ 5x − 9 → −5 ≤ −9</td>
      <td style="padding: 12px 15px; color: #34495e;">∅ — empty</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary: capstone of linear-inequality form variations
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Preparation step</th>
      <th style="${tableHeaders.summary}">Then solve as</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Single-step</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3x &gt; 12</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply one property of inequality</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multi-step</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x − 7 ≤ 2x + 11</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none (already simplified)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather, then isolate</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With parentheses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5 − 3(2x + 1) ≥ 4x − 8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With fractions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x/3 − (x + 2)/4 &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply every term by the LCD (positive — no flip)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With decimals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.4x − 1.5 ≤ 0.1x + 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply by 10ⁿ to clear decimals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Literal</td>
      <td style="padding: 12px 15px; color: #34495e;">ax + b &gt; c, solve for x</td>
      <td style="padding: 12px 15px; color: #34495e;">divide by a; case-split on sign of a (preserve if a &gt; 0, reverse if a &lt; 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">multi-step + cases</td>
    </tr>
  </tbody>
</table>
`


const sectionsContent = {
  
obj0: {
  title: `Key Terms`,
  content: `
## Core Concepts
 
- [Linear Inequality](!/algebra/definitions#linear_inequality) — $ax + b < 0$ with $a \\neq 0$; solution is always a ray
- [Inequality](!/algebra/definitions#inequality) — direction reverses when multiplying or dividing by a negative
- [Interval Notation](!/algebra/definitions#interval_notation) — open parenthesis for strict, closed bracket for non-strict
 
## Extensions
 
- [Compound Inequality](!/algebra/definitions#compound_inequality) — AND typically produces a bounded interval, OR typically produces two rays`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
 
  obj1: {
    title: `Definition and Standard Form`,
    content: `A linear inequality in one variable is any inequality that can be written as

@academic[formula_callout:Definition and Standard Form
$$ax + b < 0$$]@

(or with $>$, $\\leq$, or $\\geq$ in place of $<$), where $a$ and $b$ are real constants and $a \\neq 0$. The variable $x$ appears only to the first power — no squares, no roots, no $x$ in a denominator.

The solution is always a ray: a half-line beginning at one point and extending to infinity in one direction. The boundary point is $x = -\\frac{b}{a}$, the solution of the corresponding [linear equation](!/algebra/equations/linear) $ax + b = 0$. The inequality symbol determines which side of this boundary the solution occupies and whether the boundary itself is included.

Not every linear inequality arrives in standard form. The inequality $3x - 7 > 2x + 5$ is linear because, after collecting terms, it reduces to $x - 12 > 0$. Recognition is the same as for equations: if the variable appears only to the first power with no compositions, the inequality is linear regardless of its initial presentation.`,
    before: ``,
    after: ``,
    link: '',
  },
  notation: {
    title: `Inequality Notation`,
    lead: `What the little bar under the sign promises, which chains are legal, and the bracket rules every interval answer obeys.`,
    inherited: `Interval glyphs and their set-builder translations — [expressing domains](!/functions/domain); $\\cup$ for joined rays — [set operations](!/set-theory/operations).`,
    entries: [
      {
        id: 'four-marks',
        tex: `$<$ · $\\leq$ · $>$ · $\\geq$`,
        read: `Less than; less than or equal to; greater than; greater than or equal to`,
        means: `Two strict marks and their two closed cousins — the bar underneath is a one-stroke “or equal”. The open end always faces the larger side, so $a < b$ and $b > a$ are the same statement written from opposite ends.`,
        cases: `Strict versus inclusive decides everything downstream: whether the boundary point belongs, whether the dot is open or solid, whether the interval bracket is round or square — the full correspondence runs through **Graphing the Solution** below.`,
        alsoWritten: `$\\leqslant$ and $\\geqslant$ — the slanted-bar forms, standard in British, French, and Russian typesetting; identical in meaning.`,
        confusedWith: `$\\neq$. “Not equal” refuses equality but says nothing about order — it is not a fifth member of this family, and it cannot be graphed as a ray.`,
      },
      {
        id: 'chained-inequality',
        tex: `$-3 < 2x + 1 \\leq 7$`,
        read: `Two x plus one is greater than minus three and at most seven`,
        means: `A three-part chain is a compressed AND: both outer conditions hold at once, and every operation must be applied to all three parts, as in **Compound Linear Inequalities** below.`,
        cases: `Legal chains point one way only — both signs $<$/$\\leq$, or both $>$/$\\geq$. A mixed chain like $5 > x < 8$ is malformed: it compresses no single statement, and every style guide bans it.`,
        alsoWritten: `The uncompressed pair — $-3 < 2x+1$ and $2x+1 \\leq 7$ — which is also the only legal way to write an OR: disjunctions never chain.`,
        confusedWith: `A chain of separate comparisons read pairwise. The chain asserts **simultaneity** — it is one condition on one number, not a running commentary.`,
      },
      {
        id: 'interval-endpoints',
        tex: `$(-\\infty, 9]$`,
        read: `From minus infinity to nine, inclusive`,
        means: `Solution rays and intervals obey two bracket rules: square means the endpoint belongs, round means it does not — and $\\infty$ **always** takes a round bracket, because an unreachable end cannot belong to anything.`,
        cases: `Strict inequality → round, inclusive → square, matching the marks above. Two rays joined by OR write their union: $(-\\infty, -4) \\cup (2, \\infty)$.`,
        alsoWritten: `Reversed brackets — $\\left]-2, 3\\right]$ — the Bourbaki convention, standard in French and some European texts, where an outward-turned bracket marks the excluded end.`,
        confusedWith: `The open interval $(4, 7)$ versus the point $(4, 7)$ — identical glyphs. Context decides, which is exactly why the Bourbaki school switched to reversed brackets.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/inequalities`,
    parentLabel: `Inequalities`,
  },

  obj2: {
    title: `Solving with the Properties of Inequality`,
    content: `Two properties govern the manipulation of linear inequalities, directly paralleling the properties used for [equations](!/algebra/equations).

`,
  contentAfterRule1: `

If $x - 5 > 3$, then adding $5$ to both sides gives $x > 8$. The direction $>$ is unchanged.

@academic[pitfall,aside:true,width:35%:Flipping the sign for a negative number
Solving $3x > -12$ as $x < -4$ flips the sign because $-12$ is negative. Only the sign of the divisor matters, and $3$ is positive, so $x > -4$.
[Read more](!#pitfall-flipping-the-sign-for-a-negative-number)]@

The reversal is the entire difference between solving equations and solving inequalities. Every other step — collecting terms, distributing, clearing fractions — is mechanically identical. Missing the flip when dividing by a negative is the single most common error, and it produces the mirror image of the correct solution across the boundary point: the wrong half of the number line.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Worked Examples`,
    content: `A single-step inequality requires one operation. The inequality $3x > 12$ is solved by dividing both sides by $3$ (positive, no flip): $x > 4$. The solution in interval notation is $(4, \\infty)$.

A multi-step inequality demands the same sequence as a multi-step equation. Consider $4x - 7 \\leq 2x + 11$. Subtract $2x$ from both sides: $2x - 7 \\leq 11$. Add $7$: $2x \\leq 18$. Divide by $2$: $x \\leq 9$. The solution is $(-\\infty, 9]$.

An inequality requiring a direction flip: $-2x + 5 > 13$. Subtract $5$: $-2x > 8$. Divide by $-2$ and reverse the inequality: $x < -4$. The solution is $(-\\infty, -4)$.

@academic[pitfall,aside:true,width:35%:Keeping the sign when dividing by a negative
Dividing $-2x > 8$ by $-2$ without reversing gives $x > -4$, which includes $x = 0$, where $-2(0) + 5 = 5 > 13$ is false. Reversing gives $x < -4$.
[Read more](!#pitfall-keeping-the-sign-when-dividing-by-a-negative)]@

In that example the direction changes at exactly one step, the division by $-2$. The subtraction of $5$ before it leaves the sign as it was, and so would any addition, subtraction, or multiplication by a positive number elsewhere in the working.

A more involved example: $5 - 3(2x + 1) \\geq 4x - 8$. Distribute: $5 - 6x - 3 \\geq 4x - 8$. Simplify the left: $2 - 6x \\geq 4x - 8$. Add $6x$: $2 \\geq 10x - 8$. Add $8$: $10 \\geq 10x$. Divide by $10$: $1 \\geq x$, or equivalently $x \\leq 1$. The solution is $(-\\infty, 1]$.

To solve your own linear inequality with each step shown, use the [linear inequality solver](!/algebra/calculators/inequalities/linear).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Graphing the Solution`,
    content: `The solution to a linear inequality is represented on the number line by marking the boundary point and shading the appropriate direction.


The boundary point is where the shading starts, and the one question there is whether the point itself belongs to the solution. A strict sign ($<$ or $>$) leaves it out, and a non-strict sign ($\\leq$ or $\\geq$) takes it in. The graph shows the difference with the dot at the boundary, and interval notation shows it with the bracket: round when the point is left out, square when it is taken in.

For $x > 4$: place an open dot at $4$ (excluded because the inequality is strict) and shade to the right. The interval is $(4, \\infty)$.

For $x \\leq 9$: place a solid dot at $9$ (included because the inequality is non-strict) and shade to the left. The interval is $(-\\infty, 9]$.

@academic[fact,id:boundary-is-equation-solution:The boundary point solves the equation
Inequalities look like a separate topic from equations. $ax + b$ changes sign only where it is $0$, so the solution set of the inequality ends exactly at the root of the equation. Whether it is included depends on $<$ or $\\leq$.
---
builton: Inequality | /algebra/definitions#inequality
summary: Boundary of $ax + b < 0$: the root of $ax + b = 0$.]@

@academic[pitfall,aside:true,width:35%:Using an open dot for a non-strict sign
Drawing $x \\leq 9$ with an open dot, or writing $(-\\infty, 9)$, leaves out $x = 9$, where both sides equal $29$ and $29 \\leq 29$ holds. The answer is $(-\\infty, 9]$.
[Read more](!#pitfall-using-an-open-dot-for-a-non-strict-sign)]@

The inequality $4x - 7 \\leq 2x + 11$ has the boundary at $x = 9$, the solution of $4x - 7 = 2x + 11$. The inequality symbol tells which side to shade, and whether the dot is solid or open.

This connection is not a coincidence. The equation $ax + b = 0$ identifies the single value where the two sides of the inequality are equal. On one side of that value, $ax + b$ is positive; on the other, it is negative. The inequality selects the appropriate side.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Compound Linear Inequalities`,
    content: `A compound inequality joins two linear inequalities into a single condition. The conjunction (AND) and disjunction (OR) produce fundamentally different solution sets.

@academic[example:Example
A three-part chain like $-3 < 2x + 1 \\leq 7$ is a conjunction: both $-3 < 2x + 1$ and $2x + 1 \\leq 7$ must hold. Operations are applied to all three parts simultaneously. Subtract $1$: $-4 < 2x \\leq 6$. Divide by $2$: $-2 < x \\leq 3$. The solution is the half-open interval $(-2, 3]$.]@

@academic[pitfall,aside:true,width:35%:Changing only the middle of a chain
Subtracting $1$ from the middle alone turns $-3 < 2x + 1 \\leq 7$ into $-3 < 2x \\leq 7$, so $-\\frac{3}{2} < x \\leq \\frac{7}{2}$. All three parts change, which gives $-2 < x \\leq 3$.
[Read more](!#pitfall-changing-only-the-middle-of-a-chain)]@

The chain is solved as one statement, with $x$ in the middle part. Each step is chosen to undo something around $x$, and after the last step $x$ stands alone between two numbers that are read off directly as the endpoints of the interval.

@academic[example:Example
A disjunction like $x + 3 < -1$ or $x + 3 > 5$ requires solving each part independently. From the first: $x < -4$. From the second: $x > 2$. The solution is the union $(-\\infty, -4) \\cup (2, \\infty)$ — two separate rays with a gap between them.]@

The choice between AND and OR depends on the problem's structure. Conjunctions narrow the solution set by requiring both conditions; the result is the intersection of two rays, which is a bounded interval or empty when the rays point in opposite directions, and a single ray when they point the same way. Disjunctions broaden it by accepting either condition; the result is the union of two rays, which is two separate rays or the entire line when the rays point in opposite directions, and a single ray when they point the same way.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Inequalities with Fractions and Decimals`,
    content: `Fractional coefficients are handled exactly as in [linear equations](!/algebra/equations/linear): multiply every term on both sides by the least common denominator to clear all fractions. The critical requirement is that the LCD must be positive, which it always is when the denominators are numerical constants.

Consider $\\frac{x}{3} - \\frac{x + 2}{4} > 1$. The LCD of $3$ and $4$ is $12$. Multiplying every term by $12$:

@academic[formula_callout:Inequalities with Fractions and Decimals
$$4x - 3(x + 2) > 12$$]@

Distributing and collecting:

@academic[formula_callout:Inequalities with Fractions and Decimals
$$4x - 3x - 6 > 12$$]@
@academic[formula_callout:Inequalities with Fractions and Decimals
$$x - 6 > 12$$]@
@academic[formula_callout:Inequalities with Fractions and Decimals
$$x > 18$$]@

@academic[pitfall,aside:true,width:35%:Distributing a minus to the first term only
Opening $4x - 3(x + 2)$ as $4x - 3x + 6$ gives $x + 6 > 12$, so $x > 6$. The $-3$ multiplies both terms, $-3x - 6$, so $x - 6 > 12$ and $x > 18$.
[Read more](!#pitfall-distributing-a-minus-to-the-first-term-only)]@

The solution is $(18, \\infty)$. The multiplication by $12$ is safe because $12 > 0$, so the direction is preserved.

Decimal coefficients are cleared in the same way, by multiplying by the appropriate power of $10$.

@academic[example:Example
The inequality $0.4x - 1.5 \\leq 0.1x + 3$ becomes $4x - 15 \\leq x + 30$ after multiplying by $10$, which simplifies to $3x \\leq 45$ and then $x \\leq 15$.]@

If the variable appeared in a denominator, the inequality would no longer be linear — it would be a [rational inequality](!/algebra/inequalities/rational), requiring sign analysis rather than simple clearing.

@academic[punchline:Clearing numerical fractions or decimals multiplies by a positive number, so the direction of the inequality never changes.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Special Cases`,
    content: `@academic[fact,id:inequality-variable-cancels:When the variable cancels in an inequality
A linear inequality seems to always give a ray like $x < c$. If the $x$-terms cancel, what is left, like $0 < 5$ or $3 < -1$, does not depend on $x$. A true statement means every real number is a solution; a false one means none is.
---
builton: Inequality | /algebra/definitions#inequality
summary: A true constant comparison: all $x$; a false one: none.]@

An always-true inequality arises when the remaining statement is valid.

@academic[example:Example
The inequality $2(x + 4) > 2x + 3$ distributes to $2x + 8 > 2x + 3$. Subtracting $2x$ gives $8 > 3$, which holds regardless of $x$. Every real number satisfies the original inequality, and the solution set is $(-\\infty, \\infty)$.]@

A never-true inequality arises when the remaining statement is false.

@academic[example:Example
The inequality $5(x - 1) \\leq 5x - 9$ distributes to $5x - 5 \\leq 5x - 9$. Subtracting $5x$ gives $-5 \\leq -9$, which fails for every $x$. The solution set is empty — no real number satisfies the inequality.]@

These cases parallel the identity and contradiction outcomes in [linear equations](!/algebra/equations/linear). The mechanism is the same: the variable disappears, and the truth or falsity of the resulting constant statement determines whether the solution set is everything or nothing.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Literal Inequalities`,
    content: `A literal inequality contains multiple variables, and the task is to isolate one variable in terms of the others. The procedure follows the same rules as numerical inequalities, but with an added complication: when dividing by a variable, its sign may not be known.

Consider solving $ax + b > c$ for $x$. Subtracting $b$ gives $ax > c - b$. To divide by $a$, the sign of $a$ matters. If $a > 0$, the direction is preserved: $x > \\frac{c - b}{a}$. If $a < 0$, the direction reverses: $x < \\frac{c - b}{a}$. Both cases must be stated, because without knowing $a$, neither can be discarded.

This case-splitting does not arise in numerical inequalities, where the coefficient's sign is always visible. In literal inequalities, the answer is often conditional: the solution takes one form when a parameter is positive and another when it is negative. Stating both cases explicitly is not optional — omitting one produces an answer that is wrong half the time.

The same caution applies to multiplying by a variable expression whose sign is unknown. This is why, in more complex inequalities, sign analysis replaces direct manipulation: it avoids the need to know the sign of any expression in advance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Summary of Linear Inequality Forms`,
    content: `All linear inequalities reduce to the same standard multi-step procedure once a single preparation step is applied — and a flip when dividing by a negative. The table below collects each form, an example, the preparation that converts it to a clean multi-step inequality, and the technique that finishes it.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for most wrong answers to linear inequalities. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Two of the five slips are about the direction of the sign: it reverses when both sides are multiplied or divided by a negative number, and only then. The other three each lose a piece: the sign of the second term in a bracket, the outer parts of a chain, or the endpoint of a non-strict answer. A test value catches every one of them: take a number from the wrong answer that is not in the right one, or substitute the boundary itself, and the original inequality gives the verdict.`,
    link: '',
  },
};

const introContent = {
  id: 'intro',
  title: `One Direction, One Boundary, One Ray`,
  content: `A linear inequality in one variable is solved by the same operations that solve a linear equation — with one additional rule. Dividing or multiplying by a negative number flips the direction of the comparison. That single rule is the only point of divergence, and once it is internalized, every first-degree inequality reduces to a statement of the form $x < c$ or $x > c$, whose solution is a ray on the number line. The boundary point is always the solution of the corresponding equation, and the inequality determines which side of it to shade.`,
};


// FAQ pass 2026-10-31: kept the three notation questions. Added checking an
// answer by test values (a passage under "Definition and Standard Form"), no
// smallest solution of x > 4 (fact box under "Graphing the Solution") and the
// empty AND / whole-line OR (one paragraph under "Compound Linear Inequalities").
const faqQuestions = {
  obj1: {
    question: "Is $5 > x < 8$ a valid way to write an inequality?",
    answer: "No, it is malformed. A three-part chain compresses a single AND, so both signs must point the same way: $-3 < 2x + 1 \\leq 7$ is legal, a mixed chain is not. An OR cannot be chained at all, whatever the direction, and has to be written as two separate statements joined by the word or.",
    sectionId: "notation"
  },
  obj2: {
    question: "Does $(4, 7)$ mean an interval or a point?",
    answer: "Context alone decides, since the glyphs are identical. On a number line $(4, 7)$ is the open interval between $4$ and $7$; in the plane it is a single coordinate pair. Note that $\\infty$ always takes a round bracket, as in $(4, \\infty)$, because an endpoint you can never reach cannot belong to the set.",
    sectionId: "notation"
  },
  obj3: {
    question: "Is $\\neq$ an inequality?",
    answer: "Not in this family. The four order marks $<$, $\\leq$, $>$, $\\geq$ each rank two quantities, and the bar underneath is a one-stroke \"or equal\". By contrast $\\neq$ only refuses equality and says nothing about which side is larger, so it has no direction to solve for and cannot be graphed as a ray.",
    sectionId: "notation"
  },
  obj4: {
    question: "How do you check the answer to an inequality?",
    answer: "Test one value from each side of the boundary in the original inequality, then test the boundary itself. For $3x - 2 > 4$, $x = 3$ gives $7 > 4$, true, and $x = 0$ gives $-2 > 4$, false, so the answer $(2, \\infty)$ lies on the correct side. At $x = 2$ both sides equal $4$, and $4 > 4$ is false, so the endpoint stays out.",
    sectionId: "1"
  },
  obj5: {
    question: "Is there a smallest number greater than 4?",
    answer: "No. Whatever solution of $x > 4$ you name, the midpoint between it and $4$ is also greater than $4$ and smaller than the one you named, so the solutions never reach a first member. That is why the answer is written with a round bracket, $(4, \\infty)$, and drawn with an open dot: the shading starts at a point that no solution actually reaches.",
    sectionId: "4"
  },
  obj6: {
    question: "Can a compound inequality have no solution?",
    answer: "Yes, an AND can. Its solution is the overlap of two rays, and two rays that point away from each other without meeting, such as $x < 1$ and $x > 3$, have no overlap, so the set is empty. An OR goes the other way: two rays pointing in opposite directions that overlap, such as $x < 3$ or $x > 1$, cover the whole number line.",
    sectionId: "5"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Linear Inequalities",
    "description": "Learn to solve linear inequalities in one variable: the flip rule for negatives, graphing on number lines, compound inequalities (AND/OR), fractions, special cases, and literal inequalities.",
    "url": "https://www.learnmathclass.com/algebra/inequalities/linear",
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
      "name": "Linear Inequalities"
    },
    "teaches": [
      "Standard form ax + b < 0 and solutions as rays",
      "Addition and multiplication properties of inequalities",
      "Flipping inequality when dividing by negatives",
      "Graphing solutions on number lines",
      "Compound inequalities (AND and OR)",
      "Clearing fractions and decimals",
      "Special cases (always true, never true)",
      "Literal inequalities with parameters"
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
        "name": "Inequalities",
        "item": "https://www.learnmathclass.com/algebra/inequalities"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Linear Inequalities",
        "item": "https://www.learnmathclass.com/algebra/inequalities/linear"
      }
    ]
  },
}


  const fpLinBoundary = { kind: 'pieces', svgTitle: '4x - 7 <= 2x + 11: the lines meet at x = 9 and the solution is x <= 9', xRange: [0, 14], yRange: [-10, 50], yStep: 10,
    pieces: [
      { fn: (x) => 4 * x - 7, from: 0, to: 14, ends: [null, null], color: 'f', label: { text: '4x − 7', x: 13, y: 45, pos: 'w' } },
      { fn: (x) => 2 * x + 11, from: 0, to: 14, ends: [null, null], color: 'g', label: { text: '2x + 11', x: 13, y: 33, pos: 's' } },
    ],
    vlines: [{ x: 9, label: 'x = 9' }],
    points: [{ x: 9, y: 29 }],
    notes: [{ x: 0.3, y: 40, text: 'left of 9: 4x − 7 is below 2x + 11', pos: 'e', color: 'f' },
      { x: 0.3, y: 34, text: 'solution x ≤ 9, that is (−∞, 9]', pos: 'e', color: 'r' }],
    caption: 'The boundary solves the equation; the inequality picks a side' };
  const fpLinCompound = { kind: 'domainOpen', svgTitle: 'AND gives (-2, 3]; OR gives two rays', range: [-6, 6],
    rows: [
      { label: '−3 < 2x + 1 ≤ 7  (AND)', color: 'f', segs: [[-2, 3, true, false]], tag: { text: '(−2, 3]', x: 4.5 } },
      { label: 'x + 3 < −1 or x + 3 > 5  (OR)', color: 'r', segs: [[null, -4, false, true], [2, null, true]], tag: { text: '(−∞, −4) ∪ (2, ∞)', x: 4.3 } },
    ],
    caption: 'AND keeps the overlap, one interval; OR keeps either, two rays' };

  // Concept introduction figures (section 1), one running instance: 3x − 2 > 4.
  const fpCiWall = { kind: 'pieces', svgTitle: '3x - 2 is above 4 exactly when x > 2', xRange: [-1, 5], yRange: [-6, 14], yStep: 2,
    pieces: [
      { fn: (x) => 3 * x - 2, from: 2, to: 5, ends: ['open', null], color: 'f', ghost: [[-1, 2]], label: { text: 'y = 3x − 2', x: 3.6, y: 8.8, pos: 'nw' } },
      { fn: () => 4, from: -1, to: 5, ends: [null, null], color: 'g', label: { text: 'y = 4', x: 4.3, y: 4, pos: 's' } },
    ],
    vlines: [{ x: 2, label: 'x = 2' }],
    notes: [{ x: 2.2, y: -3, text: 'x > 2: line above 4', pos: 'e', color: 'r' }],
    caption: 'Above the level y = 4 exactly where x is greater than 2' };
  const fpCiRay = { kind: 'domainOpen', svgTitle: 'The solution set of 3x - 2 > 4 is the ray (2, infinity)', range: [-2, 6],
    rows: [
      { label: '3x − 2 > 4', color: 'f', segs: [[2, null, true]], tag: { text: '(2, ∞)', x: 4 } },
    ],
    caption: 'Every x greater than 2; the border itself left out' };
  const fpCiFlip = { kind: 'pieces', svgTitle: '-3x + 2 is below -4 exactly when x > 2', xRange: [-1, 5], yRange: [-14, 6], yStep: 2,
    pieces: [
      { fn: (x) => -3 * x + 2, from: 2, to: 5, ends: ['open', null], color: 'f', ghost: [[-1, 2]], label: { text: 'y = −3x + 2', x: 3.5, y: -8.5, pos: 'ne' } },
      { fn: () => -4, from: -1, to: 5, ends: [null, null], color: 'g', label: { text: 'y = −4', x: 4.3, y: -4, pos: 'n' } },
    ],
    vlines: [{ x: 2, label: 'x = 2' }],
    notes: [{ x: 2.2, y: 3, text: 'x > 2: line below −4', pos: 'e', color: 'r' }],
    caption: 'The same answer, x > 2, though the sign now reads <' };

  const conceptIntroFigures = {
    equation: equationVisualizerDiagrams['lin-steep'],
    wall: renderFunctionPlotV4(fpCiWall),
    ray: renderFunctionPlotV2(fpCiRay),
    flip: renderFunctionPlotV4(fpCiFlip),
    valuesTable: ciValuesTable,
    stepsTable: ciStepsTable,
  };

  const demoUnits = {
    boundary: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLinBoundary),
      caption: 'Where the boundary comes from',
      text: 'The section\'s 4x &#8722; 7 &#8804; 2x + 11, with each side drawn as a line. They cross at x = 9, the solution of the equation 4x &#8722; 7 = 2x + 11: that is the boundary point. To the left of 9 the steeper line 4x &#8722; 7 is below the other, so the inequality holds there; the crossing itself counts because the inequality is non-strict. The solution is (&#8722;&#8734;, 9].',
    }),
    compound: demoUnitFrame({
      svg: renderFunctionPlotV2(fpLinCompound),
      caption: 'AND versus OR on the number line',
      text: 'The section\'s two compound inequalities. The chain &#8722;3 &lt; 2x + 1 &#8804; 7 needs both parts at once, which leaves the overlap &#8722;2 &lt; x &#8804; 3: open at &#8722;2, closed at 3. The disjunction x + 3 &lt; &#8722;1 or x + 3 &gt; 5 needs only one part, which leaves two separate rays, x &lt; &#8722;4 and x &gt; 2, with the gap between them excluded.',
    }),
  };

  const literalInequalityCases = {
    prefaceTitle: 'Why the answer splits',
    preface: 'Solving $ax + b > c$ for $x$: subtracting $b$ gives $ax > c - b$. To divide by $a$, its sign matters, and in a literal inequality that sign may not be known.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Both cases must be stated, because without knowing $a$ neither can be discarded. Omitting one produces an answer that is wrong half the time.',
    parent: {
      kicker: 'Literal inequality',
      formula: '$ax > c - b$',
      splitBy: 'the sign of $a$',
    },
    cases: [
      {
        id: 'positive', condition: '$a > 0$',
        count: { n: '+' },
        headline: 'Direction preserved',
        formula: '$x > \\dfrac{c - b}{a}$',
      },
      {
        id: 'negative', condition: '$a < 0$',
        count: { n: '−' },
        headline: 'Direction reverses',
        formula: '$x < \\dfrac{c - b}{a}$',
      },
    ],
  };

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'flipping-the-sign-for-a-negative-number', name: `Flipping the sign for a negative number`, errorAt: 1,
        what: `The division is by a positive coefficient, but a negative number elsewhere in the inequality, here on the right side, is taken as the signal to reverse the direction.`,
        wrong: [`$$3x > -12$$`, `$$\\implies x < -4$$`],
        right: [`$$3x > -12$$`, `The divisor $3$ is positive, so the direction is kept.`, `$$\\implies x > \\frac{-12}{3} = -4$$`, `The solution is $(-4, \\infty)$.`],
        why: `The flip rule is remembered as "negative means flip", without the part that says which number has to be negative: the one both sides are multiplied or divided by.`,
        check: `Test one value from each answer. $x = 0$ lies in the right answer and gives $0 > -12$, true. $x = -5$ lies in the wrong answer and gives $-15 > -12$, false.` },
      { id: 'keeping-the-sign-when-dividing-by-a-negative', name: `Keeping the sign when dividing by a negative`, errorAt: 2,
        what: `Both sides are divided by a negative coefficient, and the inequality sign is copied unchanged, as it would be in an equation.`,
        wrong: [`$$-2x + 5 > 13$$`, `$$\\implies -2x > 8$$`, `$$\\implies x > -4$$`],
        right: [`$$-2x + 5 > 13$$`, `$$\\implies -2x > 8$$`, `Dividing by $-2$ reverses the sign.`, `$$\\implies x < -4$$`, `The solution is $(-\\infty, -4)$.`],
        why: `Every other step of the working is the same as for an equation, so the one step that differs is done out of habit.`,
        check: `Test one value on each side of the boundary $-4$. $x = -5$ gives $-2(-5) + 5 = 15 > 13$, true. $x = 0$ gives $5 > 13$, false. The solutions lie to the left of $-4$.` },
      { id: 'using-an-open-dot-for-a-non-strict-sign', name: `Using an open dot for a non-strict sign`, errorAt: 0,
        what: `The boundary of a non-strict inequality ($\\leq$ or $\\geq$) is drawn as an open dot or written with a round bracket, so the point where both sides are equal drops out of the answer.`,
        wrong: [`$x \\leq 9$ is graphed with an open dot at $9$ and written as $(-\\infty, 9)$.`],
        right: [`The bar under $\\leq$ allows equality, so $9$ belongs to the answer. The graph has a solid dot at $9$ with shading to the left, and the interval is $(-\\infty, 9]$.`],
        why: `The boundary is found by solving an equation, and the separate question of whether it belongs is skipped when the dot is drawn.`,
        check: `Substitute the boundary into the original inequality. $x = 9$ gives $4(9) - 7 = 29$ and $2(9) + 11 = 29$, and $29 \\leq 29$ is true, so $9$ is in the answer. With a strict sign, $29 < 29$ would be false and the dot would be open.` },
      { id: 'changing-only-the-middle-of-a-chain', name: `Changing only the middle of a chain`, errorAt: 1,
        what: `In a three-part chain, an operation is applied to the middle part, where $x$ is, and the two outer bounds are left as they were.`,
        wrong: [`$$-3 < 2x + 1 \\leq 7$$`, `$$\\implies -3 < 2x \\leq 7$$`, `$$\\implies -\\frac{3}{2} < x \\leq \\frac{7}{2}$$`],
        right: [`$$-3 < 2x + 1 \\leq 7$$`, `Subtract $1$ from all three parts, then divide all three by $2$.`, `$$-4 < 2x \\leq 6$$`, `$$\\implies -2 < x \\leq 3$$`, `The solution is $(-2, 3]$.`],
        why: `The attention is on isolating $x$, and the outer numbers look like fixed limits rather than sides of the inequality.`,
        check: `Test an endpoint of the answer. $x = \\frac{7}{2}$ gives $2\\left(\\frac{7}{2}\\right) + 1 = 8$, and $8 \\leq 7$ is false. The right endpoint $x = 3$ gives $7 \\leq 7$, true.` },
      { id: 'distributing-a-minus-to-the-first-term-only', name: `Distributing a minus to the first term only`, errorAt: 1,
        what: `After the fractions are cleared, the bracket in $-3(x + 2)$ is opened and the second term keeps its plus sign, as if the $-3$ reached only the $x$.`,
        wrong: [`$$4x - 3(x + 2) > 12$$`, `$$\\implies 4x - 3x + 6 > 12$$`, `$$\\implies x > 6$$`],
        right: [`$$4x - 3(x + 2) > 12$$`, `The $-3$ multiplies both terms, and $-3 \\cdot 2 = -6$.`, `$$4x - 3x - 6 > 12$$`, `$$\\implies x - 6 > 12$$`, `$$\\implies x > 18$$`, `The solution is $(18, \\infty)$.`],
        why: `The minus sign in front of $\\frac{x + 2}{4}$ covers the whole numerator, and once the fraction bar is gone that is no longer visible.`,
        check: `Test a value from the wrong answer that lies outside the right one. $x = 10$ gives $\\frac{10}{3} - \\frac{12}{4} = \\frac{1}{3}$, which is not greater than $1$. A value from the right answer, $x = 24$, gives $8 - \\frac{26}{4} = \\frac{3}{2} > 1$.` },
    ],
  };

   return {
  props: {
    pageTheorems,
    pitfallData,
    literalInequalityCases,
    sectionsContent,
    introContent,
    obj2Table,
    obj3Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Linear Inequalities: Solving & Graphing Step by Step | Learn Math Class",
      description: "Learn to solve linear inequalities in one variable: the flip rule for negatives, graphing on number lines, compound inequalities (AND/OR), fractions, special cases, and literal inequalities.",
      keywords: keyWords.join(", "),
      url: "/algebra/inequalities/linear",
      name: "Linear Inequalities"
    },
  }
}
   }


   const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function LinearInequalitiesPage({ pageTheorems,  pitfallData,literalInequalityCases, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj3Table,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures,
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `You can already solve a linear equation.`,
        content: `The equation $3x - 2 = 4$ has exactly one answer. Add $2$ to both sides, divide by $3$, and $x = 2$. The graph shows why there is only one: the line $y = 3x - 2$ reaches the level $4$ at a single point and never returns to it.`,
        visual: ciSvg('equation'),
        caption: `The line $y = 3x - 2$ meets the level $n = 4$ once, at $x = 2$: the one answer of $3x - 2 = 4$. The same state is on the [equation visualizer](!/algebra/visual-tools/equation).`,
      },
      {
        id: 'wall',
        kind: 'instance',
        lead: `The equation cannot say where the left side is bigger.`,
        content: [
          `Change the question: for which $x$ is $3x - 2$ greater than $4$? The equation's method finds $x = 2$ and stops there. Trying values shows that $2$ is not the answer but the border between two kinds of value.`,
          ciTable('valuesTable'),
          `Every value above $2$ works, every value below fails, and $2$ itself fails because $4 > 4$ is false. The answer is not one number. It is everything to the right of $2$, and no equation can write that down.`,
        ],
        visual: ciSvg('wall'),
        caption: `The solid part of the line is where $3x - 2$ is above the level $4$ — the "yes" rows of the table. The open dot at $x = 2$ is the "equal" row: on the level, not above it.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [linear inequality](!/algebra/definitions#linear_inequality) in one variable is an inequality that can be written in the form below, with $<$ or any of $>$, $\\leq$, $\\geq$, where $a$ and $b$ are real constants and $a \\neq 0$.`,
        formula: `@academic[formula_callout:Definition and Standard Form
$$ax + b < 0$$]@`,
        footer: `The equation it widens: [linear equations](!/algebra/equations/linear).`,
      },
      {
        id: 'kind',
        lead: `A linear inequality is a statement about x, and its answer is a set.`,
        content: `It is not a number and not a function. Like an equation, it is a sentence that is true for some values of $x$ and false for others, and solving it means collecting the values that make it true. For $3x - 2 > 4$ that collection is the ray $(2, \\infty)$: a half-line that starts at the border and runs off to infinity. Every linear inequality has a ray for its answer.`,
        visual: ciSvg('ray'),
        caption: `The open dot at $2$ is the border, left out because $4 > 4$ is false. The arrow is "every $x$ greater than $2$" from the table.`,
      },
      {
        id: 'survives',
        lead: `Every move that solves the equation still works.`,
        content: [
          `Solve the equation and the inequality side by side and the steps are the same.`,
          ciTable('stepsTable'),
          `The border is always the answer of the matching equation $ax + b = 0$, which is $x = -\\frac{b}{a}$. In standard form our inequality is $3x - 6 > 0$, and $-\\frac{-6}{3} = 2$. Telling a linear inequality apart also works as for equations: $3x - 7 > 2x + 5$ is linear, because collecting terms turns it into $x - 12 > 0$.`,
        ],
      },
      {
        id: 'caveat',
        tone: 'break',
        lead: `One move changes: multiplying or dividing by a negative number reverses the sign.`,
        content: `Multiply both sides of $3x - 2 > 4$ by $-1$. The values of $x$ that work stay the same, but the statement now reads $-3x + 2 < -4$. Solving it, subtract $2$ to get $-3x < -6$, then divide by $-3$: the sign flips back, and $x > 2$. Keep the sign instead and the result is $x < 2$, exactly the wrong half of the line. The other loss is the check: the answer is no longer one number to substitute. Test one value from each side of the border instead — $x = 3$ gives $7 > 4$, true; $x = 0$ gives $-2 > 4$, false.`,
        visual: ciSvg('flip'),
        caption: `The line $y = -3x + 2$ falls, so it is below the level $-4$ to the right of $2$: the same ray as before, written with $<$.`,
      },
      {
        id: 'exit',
        content: `The rest of the page works with this one idea: the two properties of inequality and the flip, worked examples, graphing the ray, compound inequalities joined by AND and OR, fractions and decimals, the special cases where $a = 0$ and there is no border at all, and literal inequalities.`,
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
          sectionsContent.obj0.after,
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
        id:'notation',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={polyEqIneqNotationSheet}
            current={'/algebra/inequalities/linear'}
          />,
        ]
    },

    // obj2: prose + properties / flip-rule reference table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-inequality-operations'} id="inequality-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-linear-solving-properties-inequality-matrix'}
            id="linear-solving-properties-inequality-matrix"
            title="Solving with the Properties of Inequality"
            source="/algebra/inequalities/linear"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          `@academic[punchline:An inequality is solved like an equation, except that multiplying or dividing by a negative number reverses its direction.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a linear inequality](!/algebra/inequalities/methods/linear-inequalities) →@`,
        ]
    },

    // obj3: prose + 5-step multi-step procedure table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'formula-sheet-linear-inequality-five-steps'}
            id="linear-inequality-five-steps"
            title="Solving a Linear Inequality in Five Steps"
            source="/algebra/inequalities/linear"
            related={false}
          >
            <FormulaSheet data={linearInequalityStepsCard} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-boundary'} dangerouslySetInnerHTML={{ __html: demoUnits.boundary }} />,
          `The equation finds the boundary; one test value or the inequality symbol finds the side.`,
          <DiagramFrame
            key={'boundary-interval-line'}
            id="boundary-dot-and-bracket"
            title="Dot and bracket at the boundary"
            source="/algebra/inequalities/linear"
            related={false}
            before={"The two examples above. Click the dot to include or exclude the boundary point and watch the bracket follow."}
          >
            <IntervalLine data={il_boundaryForms} variant="notation" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-compound'} dangerouslySetInnerHTML={{ __html: demoUnits.compound }} />,
          `An AND of two rays pointing the wrong way is empty; an OR of overlapping rays is the whole line.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a compound inequality](!/algebra/inequalities/methods/compound-inequalities) →@`,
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

    // obj7: prose + always/never comparison table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-linear-special-cases-matrix-2'}
            id="linear-special-cases-matrix-2"
            title="Special Cases"
            source="/algebra/inequalities/linear"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Once the variable cancels, the inequality is a plain true-or-false statement: its solution set is every real number or none.]@`,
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
            id="literal-inequality-sign-cases"
            title="Literal inequalities: the sign of the coefficient"
            source="/algebra/inequalities/linear"
          >
            <CaseSplit data={literalInequalityCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },

    // obj9: NEW capstone with summary table
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-linear-summary-linear-inequality-forms-matrix'}
            id="linear-summary-linear-inequality-forms-matrix"
            title="Summary of Linear Inequality Forms"
            source="/algebra/inequalities/linear"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-mistakes'}
            id="linear-inequality-pitfalls"
            title="Common pitfalls in linear inequalities"
            source="/algebra/inequalities/linear"
            after={sectionsContent.obj10.after}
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
        title:`Linear Inequalities FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Inequalities</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/inequalities/linear" />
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