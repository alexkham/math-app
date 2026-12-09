
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Linear equations, the foundation of all equation solving. The page covers the standard form ax + b = 0 and the properties of equality, single-step and multi-step solving, equations with parentheses, fractions and decimals, special cases with no solution or infinitely many, and literal equations and formulas.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="18" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2x + 3 = 11</text><text x="40" y="32" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">2x = 8</text><text x="40" y="46" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">x = 4</text><text x="40" y="68" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">undo step by step</text></svg>`,
}

// FormulaSheet (card) 2026-11-19: replaces the table obj3Table (multi-step linear equations: step, action, example); actions and examples taken from the table.
const linearEquationStepsCard = {
  columns: [
    { key: 'name', label: 'Step', kind: 'name' },
    { key: 'formula', label: 'Example', kind: 'formula' },
  ],
  rows: [
    { name: '1. Clear parentheses (distribute)', formula: '$3(x - 2) \\;\\to\\; 3x - 6$' },
    { name: '2. Clear fractions or decimals (multiply by LCD or power of 10)', formula: '$\\frac{x}{3} + 1 = 5 \\;\\to\\; \\times 3 \\;\\to\\; x + 3 = 15$' },
    { name: '3. Gather variable terms on one side', formula: '$4x - 7 = 2x + 11 \\;\\to\\; 2x - 7 = 11$' },
    { name: '4. Gather constants on the other side', formula: '$2x - 7 = 11 \\;\\to\\; 2x = 18$' },
    { name: '5. Isolate the variable', formula: '$2x = 18 \\;\\to\\; x = 9$' },
  ],
}
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Linear Equation Forms"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Form","features":[{"id":"c1","name":"Example","type":"text"},{"id":"c2","name":"Preparation step","type":"text"},{"id":"c3","name":"Then solve as","type":"text"}],"items":[{"id":"r1","name":"Single-step","values":{"c1":"x − 9 = 4","c2":"none","c3":"apply one property of equality"}},{"id":"r2","name":"Multi-step","values":{"c1":"4x − 7 = 2x + 11","c2":"none (already simplified)","c3":"gather, then isolate"}},{"id":"r3","name":"With parentheses","values":{"c1":"3(2x − 5) = 4x + 1","c2":"distribute","c3":"multi-step"}},{"id":"r4","name":"With fractions","values":{"c1":"x/3 + (x−2)/4 = 5","c2":"multiply every term by the LCD","c3":"multi-step"}},{"id":"r5","name":"With decimals","values":{"c1":"0.3x + 1.25 = 0.8x − 0.5","c2":"multiply by 10ⁿ to clear decimals","c3":"multi-step"}},{"id":"r6","name":"Literal","values":{"c1":"A = P(1 + rt), solve for r","c2":"treat other letters as constants","c3":"multi-step"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Special Cases"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Outcome","features":[{"id":"c1","name":"When it occurs","type":"text"},{"id":"c2","name":"Solution set","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"[Conditional](!/algebra/definitions#conditional_equation)","values":{"c1":"a ≠ 0 after simplification","c2":"one value: x = −b/a","c3":"2x = 18 → x = 9"}},{"id":"r2","name":"[Identity](!/algebra/definitions#identity)","values":{"c1":"variable terms cancel, true constant remains","c2":"all real numbers","c3":"2(x + 3) = 2x + 6 → 6 = 6"}},{"id":"r3","name":"[Contradiction](!/algebra/definitions#contradiction)","values":{"c1":"variable terms cancel, false constant remains","c2":"empty","c3":"3(x + 1) = 3x + 8 → 3 = 8"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Properties of Equality"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Operation","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"Addition","values":{"c1":"add or subtract the same quantity on both sides","c2":"preserves the solution set"}},{"id":"r2","name":"Multiplication","values":{"c1":"multiply or divide both sides by a nonzero constant","c2":"multiplier ≠ 0 essential — multiplying by 0 destroys the equation"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a linear equation", href: "/algebra/equations/methods/linear-equations", desc: "Simplify each side, collect the unknown on one side, then isolate it.", level: "composite", here: "#3" },
      { skill: "Solve a linear equation with fractions", href: "/algebra/equations/methods/linear-equations-with-fractions", desc: "Multiply every term by the least common denominator, then solve the whole-number equation.", level: "composite", here: "#5" },
      { skill: "Solve a literal equation for a variable", href: "/algebra/equations/methods/literal-equations", desc: "Rearrange a formula for one letter, treating every other letter as a number.", level: "composite", here: "#8" },
    ] },
    { title: "More equation methods", items: [
      { skill: "Solve age problems", href: "/algebra/equations/methods/age-problems", desc: "Ages now, in the past and in the future: everyone gains the same number of years.", level: "applied" },
      { skill: "Move a term to the other side", href: "/algebra/equations/methods#addition-property", desc: "A number or term is added to or subtracted from the unknown: $x - 7 = 12$, $x + 3 = -5$, $2x + 5 = x + 9$.", level: "atomic" },
      { skill: "Remove a coefficient", href: "/algebra/equations/methods#multiplication-property", desc: "The unknown is multiplied or divided by a number: $-4x = 20$, $\\frac{x}{3} = 5$, $\\frac{2}{3}x = 8$.", level: "atomic" },
      { skill: "Solve a system of equations by elimination", href: "/algebra/equations/methods/systems-elimination", desc: "Scale the equations so one variable has opposite coefficients, then add.", level: "composite" },
      { skill: "Solve mixture problems", href: "/algebra/equations/methods/mixture-problems", desc: "Solutions, blends and investments: one equation for the amount, one for the content.", level: "applied" },
      { skill: "Solve distance, rate and time problems", href: "/algebra/equations/methods/distance-rate-time-problems", desc: "Trains, cars, boats in a current: one d = rt line per traveller, linked by the story.", level: "applied" },
      { skill: "Solve a system of equations by substitution", href: "/algebra/equations/methods/systems-substitution", desc: "Solve one equation for one variable and substitute it into the other.", level: "composite" },
      { skill: "Solve a rational equation", href: "/algebra/equations/methods/rational-equations", desc: "Note the excluded values, multiply by the LCD, solve, then reject excluded answers.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/equations/methods", label: "All equation methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/equations/linear')
const keyWords = [
  "linear equations",
  "solving linear equations",
  "first degree equations",
  "ax + b = 0",
  "properties of equality",
  "multi-step equations",
  "equations with fractions",
  "equations with decimals",
  "equations with parentheses",
  "literal equations",
  "identity equation",
  "contradiction equation",
  "clearing fractions",
  "isolate the variable"
]

const linkStyle = 'color: inherit; text-decoration: underline;'


// ---------- TABLES ----------

// obj2 — aggregation (reference): properties of equality
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Operation</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Addition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">add or subtract the same quantity on both sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">preserves the solution set</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiplication</td>
      <td style="padding: 12px 15px; color: #34495e;">multiply or divide both sides by a nonzero constant</td>
      <td style="padding: 12px 15px; color: #34495e;">multiplier ≠ 0 essential — multiplying by 0 destroys the equation</td>
    </tr>
  </tbody>
</table>
`


// obj3 — aggregation (process): multi-step solving procedure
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3(x − 2) → 3x − 6</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clear fractions or decimals (multiply by LCD or power of 10)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x/3 + 1 = 5 → ×3 → x + 3 = 15</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather variable terms on one side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x − 7 = 2x + 11 → 2x − 7 = 11</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather constants on the other side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2x − 7 = 11 → 2x = 18</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; color: #34495e;">isolate the variable</td>
      <td style="padding: 12px 15px; color: #34495e;">2x = 18 → x = 9</td>
    </tr>
  </tbody>
</table>
`


// obj7 — comparison: conditional / identity / contradiction
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Outcome</th>
      <th style="${tableHeaders.comparison}">When it occurs</th>
      <th style="${tableHeaders.comparison}">Solution set</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#conditional_equation" style="${linkStyle}">Conditional</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0 after simplification</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one value: x = −b/a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2x = 18 → x = 9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#identity" style="${linkStyle}">Identity</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">variable terms cancel, true constant remains</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2(x + 3) = 2x + 6 → 6 = 6</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#contradiction" style="${linkStyle}">Contradiction</a></td>
      <td style="padding: 12px 15px; color: #34495e;">variable terms cancel, false constant remains</td>
      <td style="padding: 12px 15px; color: #34495e;">empty</td>
      <td style="padding: 12px 15px; color: #34495e;">3(x + 1) = 3x + 8 → 3 = 8</td>
    </tr>
  </tbody>
</table>
`


// obj9 — summary: capstone of equation form variations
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
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x − 9 = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply one property of equality</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multi-step</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">4x − 7 = 2x + 11</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none (already simplified)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">gather, then isolate</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With parentheses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">3(2x − 5) = 4x + 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">distribute</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With fractions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x/3 + (x−2)/4 = 5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply every term by the LCD</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">With decimals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.3x + 1.25 = 0.8x − 0.5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiply by 10ⁿ to clear decimals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multi-step</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Literal</td>
      <td style="padding: 12px 15px; color: #34495e;">A = P(1 + rt), solve for r</td>
      <td style="padding: 12px 15px; color: #34495e;">treat other letters as constants</td>
      <td style="padding: 12px 15px; color: #34495e;">multi-step</td>
    </tr>
  </tbody>
</table>
`


// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition and Standard Form") —
// template G, exclusion. Running instance: six equations A–F, three of them
// linear, including the section's 3x − 7 = 2x + 5 and x/4 + 1 = 3. Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box, theorem box,
// four passages and the standard demo frame with its line are carried in
// unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSortTable = ciTableOpen(['equation', 'after collecting terms', 'how x appears', 'linear?']) +
  ciRow(['A', 'x − 12 = 0', 'to the first power', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B', 'x/4 − 2 = 0', 'to the first power — 4 is a number', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['C', 'x² − 9 = 0', 'squared', 'no']) +
  ciRow(['D', '2/x − 6 = 0', 'in a denominator', 'no'], { shade: true }) +
  ciRow(['E', '2x − 10 = 0', 'to the first power', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F', '√x − 4 = 0', 'under a root', 'no'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

obj0: {
  title: `Key Terms`,
  content: `
## Equation Basics

- [Equation](!/algebra/definitions#equation) — a statement that two expressions are equal
- [Solution](!/algebra/definitions#solution) — the value of the variable that makes both sides equal
- [Variable](!/algebra/definitions#variable) — the unknown quantity being solved for

## Classification

- [Degree of an Equation](!/algebra/definitions#degree_of_an_equation) — linear equations have degree $1$
- [Standard Form](!/algebra/definitions#standard_form) — $ax + b = 0$
- [Coefficient](!/algebra/definitions#coefficient) — the numerical factor $a$ multiplying the variable
- [Conditional Equation](!/algebra/definitions#conditional_equation) — has exactly one solution when $a \\neq 0$
- [Identity](!/algebra/definitions#identity) — arises when variable terms cancel leaving a true statement
- [Contradiction](!/algebra/definitions#contradiction) — arises when variable terms cancel leaving a false statement
- [Equivalent Equations](!/algebra/definitions#equivalent_equations) — solving produces a chain of equivalent equations`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
  obj1: {
    title: `Definition and Standard Form`,
    content: `A linear equation in one variable is any equation that can be written as

@academic[formula_callout:Definition and Standard Form
$$ax + b = 0$$]@

where $a$ and $b$ are real constants and $a \\neq 0$. The variable $x$ appears only to the first power — no $x^2$, no $\\sqrt{x}$, no $x$ in a denominator. The word "linear" reflects the geometric fact that the graph of $y = ax + b$ is a straight line, and the solution of $ax + b = 0$ is the point where that line crosses the horizontal axis.

Not every linear equation arrives in standard form. The equation $3x - 7 = 2x + 5$ is linear because, after collecting terms, it reduces to $x - 12 = 0$. The equation $\\frac{x}{4} + 1 = 3$ is also linear — the fraction involves only a numerical denominator, not a variable one. Recognition matters: any equation where the variable appears solely to the first power, with no products or compositions involving the variable, is linear regardless of how it is initially presented.

The solution is immediate from standard form. Subtracting $b$ and dividing by $a$ gives $x = -\\frac{b}{a}$.

`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Properties of Equality`,
    content: `Solving a linear equation means transforming it into an equivalent equation where the variable stands alone. Two properties of equality make this possible, and they are the only tools required.

`,
  contentAfterRule1: `

If $x + 5 = 12$, then subtracting $5$ from both sides gives $x = 7$. The solution set has not changed — it has only become visible. This property works because equality is preserved when identical operations are applied symmetrically.

If $3x = 21$, then dividing both sides by $3$ gives $x = 7$. The restriction to nonzero multipliers is critical: multiplying both sides by zero collapses every equation to $0 = 0$, destroying all information about the original solution.

These two properties generate every valid algebraic step in the solution of a linear equation. Combining them in sequence — first clearing additive terms, then clearing the coefficient of $x$ — isolates the variable systematically.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Solving Single-Step and Multi-Step Equations`,
    content: `
A single-step equation requires exactly one application of the properties of equality. The equation $x - 9 = 4$ is solved by adding $9$ to both sides, yielding $x = 13$. The equation $-5x = 40$ is solved by dividing both sides by $-5$, yielding $x = -8$. In each case, one operation undoes the one operation binding the variable.

Multi-step equations demand a sequence of operations. Consider $4x - 7 = 2x + 11$. The variable appears on both sides and constants are mixed in. The strategy proceeds in stages: gather all variable terms on one side and all constant terms on the other, then isolate the variable.

@academic[formula_callout:Solving Single-Step and Multi-Step Equations
$$4x - 7 = 2x + 11$$]@

Subtract $2x$ from both sides:

@academic[formula_callout:Solving Single-Step and Multi-Step Equations
$$2x - 7 = 11$$]@

Add $7$ to both sides:

@academic[formula_callout:Solving Single-Step and Multi-Step Equations
$$2x = 18$$]@

Divide both sides by $2$:

@academic[formula_callout:Solving Single-Step and Multi-Step Equations
$$x = 9$$]@

@academic[pitfall,aside:true,width:35%:Moving a term without changing its sign
Carrying $-7$ across unchanged turns $2x - 7 = 11$ into $2x = 11 - 7 = 4$, so $x = 2$. Adding $7$ to both sides gives $2x = 18$ and $x = 9$.
[Read more](!#pitfall-moving-a-term-without-changing-its-sign)]@

The order of these steps is flexible — subtracting $2x$ first or adding $7$ first both reach the same result — but the underlying logic is rigid: every step must preserve equivalence, and each step must bring the equation closer to the form $x = \\text{value}$.

To solve your own linear equation with each step shown, use the [linear equation solver](!/algebra/calculators/equations/linear).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Equations with Parentheses`,
    content: `When an equation contains parentheses, the [distributive property](!/arithmetic/properties#5) clears them before any collecting or isolating takes place. The equation $3(2x - 5) = 4x + 1$ begins with distribution on the left:

@academic[formula_callout:Equations with Parentheses
$$6x - 15 = 4x + 1$$]@

From here, the procedure is identical to any multi-step equation. Subtract $4x$ from both sides to get $2x - 15 = 1$, add $15$ to get $2x = 16$, and divide by $2$ to reach $x = 8$.

Nested parentheses require working from the innermost grouping outward.

@academic[example:Example
The equation $2[3(x + 1) - 4] = 10$ simplifies as follows: first distribute the $3$ inside the brackets to get $2[3x + 3 - 4] = 10$, then simplify inside the brackets to $2[3x - 1] = 10$, then distribute the $2$ to obtain $6x - 2 = 10$, and finally solve to get $x = 2$.]@

A persistent source of error is the negative sign preceding parentheses. In the expression $-(x + 4)$, the negative distributes to every term inside, producing $-x - 4$. Writing $-x + 4$ instead is one of the most common algebraic mistakes, and it changes the solution entirely.

@academic[pitfall,aside:true,width:35%:Distributing a minus sign to the first term only
Opening $5x - (2x + 4) = 11$ as $5x - 2x + 4 = 11$ gives $3x = 7$, so $x = \\frac{7}{3}$. Both terms change sign: $5x - 2x - 4 = 11$, so $x = 5$.
[Read more](!#pitfall-distributing-a-minus-sign-to-the-first-term-only)]@

Subtracting a whole bracket is where this matters in practice. In $5x - (2x + 4) = 11$, the bracket is removed first and its terms are combined with $5x$; only then do the usual steps of collecting and isolating begin. Substituting the result into the original equation, with the bracket still in place, confirms the value of $x$.

@academic[punchline:Parentheses add one step, not a new method: distribute fully, signs included, then solve as usual.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Equations with Fractions`,
    content: `Fractional coefficients do not change the type of an equation, but they complicate arithmetic. Clearing all fractions at once simplifies the process. The technique is to multiply every term on both sides by the least common denominator of all fractions present.

Consider the equation $\\frac{x}{3} + \\frac{x - 2}{4} = 5$. The LCD of $3$ and $4$ is $12$. Multiplying every term by $12$ gives:

@academic[formula_callout:Equations with Fractions
$$4x + 3(x - 2) = 60$$]@

Distributing and collecting:

@academic[formula_callout:Equations with Fractions
$$4x + 3x - 6 = 60$$]@
@academic[formula_callout:Equations with Fractions
$$7x = 66$$]@
@academic[formula_callout:Equations with Fractions
$$x = \\frac{66}{7}$$]@

@academic[pitfall,aside:true,width:35%:Multiplying only the fractions by the LCD
Multiplying the two fractions by $12$ but leaving the $5$ gives $4x + 3(x - 2) = 5$, so $x = \\frac{11}{7}$. The $5$ becomes $60$ too, and $x = \\frac{66}{7}$.
[Read more](!#pitfall-multiplying-only-the-fractions-by-the-lcd)]@

The multiplication by $12$ is valid because $12$ is a nonzero constant — it does not depend on $x$. The solution set is preserved exactly. After clearing, the equation is a standard multi-step linear equation with integer coefficients.

A crucial distinction separates these equations from [rational equations](!/algebra/equations/rational).

@academic[fact,id:clearing-numeric-denominators-safe:Clearing number denominators is safe
Clearing fractions in rational equations can add false solutions, so it might seem risky here too. Multiplying both sides by the common denominator, a nonzero number, gives an equivalent equation. Only denominators containing the variable can create extraneous solutions.
---
builton: Equivalent equations | /algebra/definitions#equivalent_equations
summary: Multiplying by a nonzero number keeps the solutions.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Equations with Decimals`,
    content: `Decimal coefficients are fractions in disguise, and the same clearing strategy applies. Multiplying both sides by an appropriate power of $10$ converts every coefficient to an integer.

The equation $0.3x + 1.25 = 0.8x - 0.5$ has decimals extending to the hundredths place. Multiplying every term by $100$ produces:

@academic[formula_callout:Equations with Decimals
$$30x + 125 = 80x - 50$$]@

Collecting variable terms on the right and constants on the left:

@academic[formula_callout:Equations with Decimals
$$175 = 50x$$]@
@academic[formula_callout:Equations with Decimals
$$x = \\frac{175}{50} = \\frac{7}{2}$$]@

The choice of multiplier depends on the finest decimal present. If the most decimal places in any coefficient is one, multiply by $10$. If two, multiply by $100$. This is equivalent to rewriting each decimal as a fraction and clearing denominators, compressed into a single step.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Special Cases`,
    content: `The procedure for solving a linear equation assumes that the variable survives the simplification process. When it does not, two outcomes are possible, and neither produces a finite solution set.

An identity arises when simplification eliminates the variable and leaves a true numerical statement.

@academic[example:Example
The equation $2(x + 3) = 2x + 6$ distributes to $2x + 6 = 2x + 6$. Subtracting $2x$ from both sides gives $6 = 6$, which is true regardless of $x$. Every real number satisfies the original equation, and the solution set is $\\mathbb{R}$.]@

The equation was not conditional — it was a restatement of an algebraic identity.

A contradiction arises when simplification eliminates the variable and leaves a false numerical statement.

@academic[example:Example
The equation $3(x + 1) = 3x + 8$ distributes to $3x + 3 = 3x + 8$. Subtracting $3x$ from both sides gives $3 = 8$, which is false for every value of $x$. No real number satisfies the equation, and the solution set is empty.]@

@academic[fact,id:linear-no-or-all-solutions:When the variable cancels
Every linear-looking equation seems to have exactly one solution. If the $x$-terms cancel, what remains is a statement without $x$. A false one such as $0 = 5$ means no solution; a true one such as $0 = 0$ means every real number is a solution.
---
builton: Identity | /algebra/definitions#identity
builton: Contradiction | /algebra/definitions#contradiction
summary: $0 = c$: no solution ($c \\neq 0$) or every $x$ ($c = 0$).]@

@academic[pitfall,aside:true,width:35%:Taking an identity for no solution
Reading $6 = 6$ as no solution, because $x$ has cancelled, discards every answer. $2(x + 3) = 2x + 6$ holds for every $x$, for example $x = 1$ gives $8 = 8$. The solution set is $\\mathbb{R}$.
[Read more](!#pitfall-taking-an-identity-for-no-solution)]@

In both examples the working ends on a line with no $x$ in it, after the same distribute-and-subtract steps used throughout the page. The answer is then a whole solution set rather than a single number, so it is written as $\\mathbb{R}$ or as the empty set instead of $x = \\text{value}$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Literal Equations and Formulas`,
    content: `A literal equation contains multiple variables, and the task is to solve for one of them in terms of the others. The same properties of equality apply — the only difference is that the "constants" being manipulated are themselves variables.

Consider the equation $d = rt$, which relates distance, rate, and time. Solving for $t$ means isolating it on one side. Dividing both sides by $r$ (assuming $r \\neq 0$) gives $t = \\frac{d}{r}$. The variable $r$ is treated as a nonzero constant throughout, just as a numerical coefficient would be.

More involved formulas demand the same multi-step approach used for numerical linear equations. To isolate $r$ in the formula $A = P(1 + rt)$, begin by dividing both sides by $P$:

@academic[formula_callout:Literal Equations and Formulas
$$\\frac{A}{P} = 1 + rt$$]@

Subtract $1$:

@academic[formula_callout:Literal Equations and Formulas
$$\\frac{A}{P} - 1 = rt$$]@

Divide by $t$:

@academic[formula_callout:Literal Equations and Formulas
$$r = \\frac{1}{t}\\left(\\frac{A}{P} - 1\\right)$$]@

Each step is a reversible operation that preserves equivalence, applied to letters instead of numbers. The logic is identical to solving $7 = 2(1 + 3x)$ — only the symbols differ.

To rearrange a formula for any variable with each step shown, use the [literal equation solver](!/algebra/calculators/equations/literal).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Summary of Linear Equation Forms`,
    content: `The forms covered above all reduce to the same standard multi-step procedure once a single preparation step is applied. The table below collects each form, an example, the preparation that converts it to a clean multi-step equation, and the technique that finishes it.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Common Pitfalls`,
    content: `Four mistakes account for most wrong answers to linear equations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Three of the four slips turn the equation into a different one: a sign is lost when a term moves, a minus reaches only part of a bracket, or the clearing step skips the term on the right. Substituting the answer into the original equation exposes each of them, because the two sides stop agreeing. The fourth is a slip in reading the result: when the variable cancels, a true statement such as $6 = 6$ means every number is a solution, and only a false one such as $3 = 8$ means none.`,
    link: '',
  },
};


 const introContent = {
  id: 'intro',
  title: `First-Degree Equations and the Foundation of Solving`,
  content: `A linear equation in one variable is the simplest type of algebraic equation: the unknown appears only to the first power, and — provided the coefficient is nonzero — exactly one solution exists. The methods used to solve linear equations are elementary, but they are not trivial. Every technique for handling more complex equations relies on the same core logic: transform the equation into a simpler equivalent form by applying reversible operations. Mastering that logic here makes everything that follows possible.`,
};


// FAQ pass 2026-10-31: kept the three existing questions. Added why the
// equation is called linear (one sentence under "Definition and Standard
// Form"), numeric denominators against variable ones (the rule box under
// "Equations with Fractions"), where the word algebra comes from (fact box
// under "Solving Single-Step and Multi-Step Equations") and choosing 10 or
// 100 to clear decimals (one sentence under "Equations with Decimals").
const faqQuestions = {
  obj1: {
    question: "What does it mean when the variable disappears while solving?",
    answer: "The constants left behind decide. If they agree, as when $2(x + 3) = 2x + 6$ reduces to $6 = 6$, the equation was an identity and every real number solves it. If they clash, as when $3(x + 1) = 3x + 8$ reduces to $3 = 8$, it is a contradiction and nothing solves it. Cancelling variables is not an error.",
    sectionId: "7"
  },
  obj2: {
    question: "Why can't you multiply both sides by zero?",
    answer: "Because it destroys the information you are trying to extract. Multiplying by zero turns any equation into $0 = 0$, which is true for every value of the variable, so the original solution vanishes rather than being preserved. The multiplication property of equality holds for any nonzero constant precisely to rule this out.",
    sectionId: "2"
  },
  obj3: {
    question: "Why is $-(x + 4)$ equal to $-x - 4$ rather than $-x + 4$?",
    answer: "Because the minus sign is a factor of $-1$ distributed across the whole bracket, reaching every term inside rather than only the first. So $-(x + 4) = -x - 4$, and likewise $-(x - 4) = -x + 4$. Getting the second term's sign wrong changes the solution outright, which makes this one of the most common algebra errors.",
    sectionId: "4"
  },
  obj4: {
    question: "Why is it called a linear equation?",
    answer: "Because of its graph. The standard form $ax + b = 0$ comes from the expression $ax + b$, and $y = ax + b$ is a straight line. Solving the equation finds where that line crosses the $x$-axis, at $x = -\\frac{b}{a}$; for $-x + 5 = 0$ the crossing is $x = 5$. The condition $a \\neq 0$ keeps the line from being horizontal, which is why exactly one crossing exists.",
    sectionId: "1"
  },
  obj5: {
    question: "Is an equation with fractions still linear?",
    answer: "Yes, as long as every denominator is a number. In $\\frac{x}{4} + 1 = 3$ the $4$ is a constant, so multiplying through by it gives $x + 4 = 12$, an ordinary linear equation with solution $x = 8$. Once $x$ itself sits in a denominator, as in $\\frac{2}{x} = 6$, the equation is [rational](!/algebra/equations/rational) instead, and clearing that denominator brings domain restrictions and the chance of extraneous solutions.",
    sectionId: "5"
  },
  obj6: {
    question: "Where does the word algebra come from?",
    answer: "From al-jabr, Arabic for restoring, in al-Khwarizmi's ninth-century book on equations. The word named one move: a subtracted term is removed from one side by adding it to both sides, as when $x - 9 = 4$ becomes $x = 13$. That move is the addition property of equality, still the first tool used to solve a linear equation.",
    sectionId: "3"
  },
  obj7: {
    question: "Do you multiply by 10 or 100 to clear decimals?",
    answer: "It depends on the decimal with the most places: one place needs $10$, two places need $100$. In $0.3x + 1.25 = 0.8x - 0.5$ the $1.25$ has two places, so multiplying every term by $100$ gives $30x + 125 = 80x - 50$, all integers, and then $x = \\frac{7}{2}$. Multiplying by $10$ would leave $12.5$ behind.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Linear Equations",
    "description": "Master linear equations: standard form ax + b = 0, properties of equality, multi-step solving, equations with parentheses, fractions, decimals, special cases (identities and contradictions), and literal equations.",
    "url": "https://www.learnmathclass.com/algebra/equations/linear",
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
      "name": "Linear Equations"
    },
    "teaches": [
      "Standard form ax + b = 0",
      "Addition and multiplication properties of equality",
      "Multi-step equation solving",
      "Clearing parentheses with distribution",
      "Clearing fractions with LCD",
      "Identity and contradiction recognition",
      "Literal equations and formulas"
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
        "name": "Equations",
        "item": "https://www.learnmathclass.com/algebra/equations"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Linear Equations",
        "item": "https://www.learnmathclass.com/algebra/equations/linear"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    sortTable: ciSortTable,
  };

  const demoUnits = {
    standard: demoUnitFrame({
      svg: equationVisualizerDiagrams['lin-negative'],
      caption: '&#8722;x + 5 = 0: the line crosses the axis at x = 5',
      text: 'The standard form ax + b = 0 asks where the line y = ax + b meets the x-axis, and for &#8722;x + 5 that is x = 5, the single marked crossing. The condition a &#8800; 0 is what keeps the line from being horizontal, which is what guarantees the crossing exists. Tilt the line by changing a on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    special: demoUnitFrame({
      svg: equationVisualizerDiagrams['lin-constant'],
      caption: '2 = 3: a horizontal line that never reaches the level',
      text: 'When the variable cancels the left side is a constant, a horizontal line, and either it coincides with the level line, every x a solution, or, as here with 2 = 3, it runs parallel below it and there is no solution at all. No crossing, no marble. Compare the two degenerate cases on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
  };

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'moving-a-term-without-changing-its-sign', name: `Moving a term without changing its sign`, errorAt: 1,
        what: `A constant is carried to the other side of the equation, but its sign is left as it was. "Moving" a term is shorthand for adding or subtracting it on both sides, and the shorthand hides which of the two was used.`,
        wrong: [`$$2x - 7 = 11$$`, `$$\\implies 2x = 11 - 7 = 4$$`, `$$\\implies x = 2$$`],
        right: [`$$2x - 7 = 11$$`, `Add $7$ to both sides.`, `$$2x - 7 + 7 = 11 + 7$$`, `$$\\implies 2x = 18$$`, `$$\\implies x = 9$$`],
        why: `The phrase "move it to the other side" says where the term goes but not what happens to it, so the addition property is replaced by a picture of the term jumping across the equals sign.`,
        check: `Substitute into the original equation $4x - 7 = 2x + 11$. $x = 2$ gives $1$ on the left and $15$ on the right. $x = 9$ gives $29$ on both sides.` },
      { id: 'distributing-a-minus-sign-to-the-first-term-only', name: `Distributing a minus sign to the first term only`, errorAt: 1,
        what: `A bracket with a minus sign in front of it is opened, and only the first term inside changes sign.`,
        wrong: [`$$5x - (2x + 4) = 11$$`, `$$\\implies 5x - 2x + 4 = 11$$`, `$$\\implies 3x = 7$$`, `$$\\implies x = \\frac{7}{3}$$`],
        right: [`$$5x - (2x + 4) = 11$$`, `The minus sign is a factor of $-1$ for the whole bracket, so $-(2x + 4) = -2x - 4$.`, `$$5x - 2x - 4 = 11$$`, `$$\\implies 3x = 15$$`, `$$\\implies x = 5$$`],
        why: `The minus sign is written right next to the first term, so it looks as though it belongs to that term alone.`,
        check: `Substitute with the bracket still in place. $x = 5$ gives $25 - (10 + 4) = 11$. $x = \\frac{7}{3}$ gives $\\frac{35}{3} - \\frac{26}{3} = 3$, not $11$.` },
      { id: 'multiplying-only-the-fractions-by-the-lcd', name: `Multiplying only the fractions by the LCD`, errorAt: 1,
        what: `To clear the fractions, each fraction is multiplied by the LCD, but the whole-number term on the other side is left as it was. The two sides are then multiplied by different numbers, and the equation changes.`,
        wrong: [`$$\\frac{x}{3} + \\frac{x - 2}{4} = 5$$`, `$$\\implies 4x + 3(x - 2) = 5$$`, `$$\\implies 7x = 11$$`, `$$\\implies x = \\frac{11}{7}$$`],
        right: [`$$\\frac{x}{3} + \\frac{x - 2}{4} = 5$$`, `Multiply every term on both sides, including the $5$, by $12$.`, `$$4x + 3(x - 2) = 60$$`, `$$\\implies 7x - 6 = 60$$`, `$$\\implies 7x = 66$$`, `$$\\implies x = \\frac{66}{7}$$`],
        why: `The attention is on the denominators, so a term without one seems to need nothing.`,
        check: `Substitute into the original equation. $x = \\frac{66}{7}$ gives $\\frac{22}{7} + \\frac{13}{7} = 5$. $x = \\frac{11}{7}$ gives $\\frac{5}{12}$ on the left, exactly $12$ times too small.` },
      { id: 'taking-an-identity-for-no-solution', name: `Taking an identity for no solution`, errorAt: 3,
        what: `The variable terms cancel, and the disappearance of $x$ is taken to mean that no number solves the equation.`,
        wrong: [`$$2(x + 3) = 2x + 6$$`, `$$\\implies 2x + 6 = 2x + 6$$`, `$$\\implies 6 = 6$$`, `$$\\implies \\text{no solution}$$`],
        right: [`$$2(x + 3) = 2x + 6$$`, `$$\\implies 2x + 6 = 2x + 6$$`, `$$\\implies 6 = 6$$`, `$6 = 6$ is true and contains no $x$, so it is true whatever $x$ is. The solution set is $\\mathbb{R}$. "No solution" belongs to a false statement such as the $3 = 8$ of $3(x + 1) = 3x + 8$.`],
        why: `In a conditional equation the working ends with $x = \\text{value}$, so a last line without $x$ looks like a dead end rather than an answer.`,
        check: `Substitute any two numbers. $x = 1$ gives $8 = 8$; $x = -10$ gives $-14 = -14$.` },
    ],
  };

  // Procedure rollout 2026-11-14: An equation with parentheses, step by step (obj4).
  const parenthesesSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$3(2x - 5) = 4x + 1$',
      rows: [
        { step: 'Distribute to clear the parentheses', example: '$6x - 15 = 4x + 1$' },
        { step: 'Collect the variable terms on one side', stepSub: 'Subtract $4x$ from both sides', example: '$2x - 15 = 1$' },
        { step: 'Collect the constants on the other side', stepSub: 'Add $15$ to both sides', example: '$2x = 16$' },
        { step: 'Divide by the coefficient', example: '$x = 8$' },
        { check: true, step: 'Check in the original equation', example: '$3(16 - 5) = 33$ and $4 \\cdot 8 + 1 = 33$' },
      ],
    },
  };

  const multiStepSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$4x - 7 = 2x + 11$',
      rows: [
        { step: 'Gather the variable terms on one side', stepSub: 'Subtract $2x$ from both sides', example: '$2x - 7 = 11$' },
        { step: 'Gather the constant terms on the other side', stepSub: 'Add $7$ to both sides', example: '$2x = 18$' },
        { step: 'Isolate the variable', stepSub: 'Divide both sides by $2$', example: '$x = 9$' },
      ],
    },
  };

  return {
  props: {
    pageTheorems,
    multiStepSteps,
    parenthesesSteps,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj3Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Linear Equations: Solving First-Degree Equations | Learn Math Class",
      description: "Master linear equations: standard form ax + b = 0, properties of equality, multi-step solving, equations with parentheses, fractions, decimals, special cases (identities and contradictions), and literal equations.",
      keywords: keyWords.join(", "),
      url: "/algebra/equations/linear",
      name: "Linear Equations"
    },
  }
}
   }


const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function LinearEquationsPage({ pageTheorems,  multiStepSteps, parenthesesSteps, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj3Table,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six equations in one unknown. Which of them belong to the simplest family of equations?`,
        content: [
          `A: $3x - 7 = 2x + 5$ $\\quad$ B: $\\frac{x}{4} + 1 = 3$ $\\quad$ C: $x^2 = 9$ $\\quad$ D: $\\frac{2}{x} = 6$ $\\quad$ E: $5(x - 2) = 3x$ $\\quad$ F: $\\sqrt{x} = 4$`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Collecting everything on one side settles it: in A, B and E, x appears only to the first power; in C, D and F it does not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `C, D and F involve x in some other way: squared, in a denominator, or under a root.`,
        content: [
          `Not every linear equation arrives in standard form. The equation $3x - 7 = 2x + 5$ is linear because, after collecting terms, it reduces to $x - 12 = 0$. The equation $\\frac{x}{4} + 1 = 3$ is also linear — the fraction involves only a numerical denominator, not a variable one. Recognition matters: any equation where the variable appears solely to the first power, with no products or compositions involving the variable, is linear regardless of how it is initially presented.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **linear equation** in one variable is an equation that can be rewritten as $ax + b = 0$ with $a \\neq 0$, so that $x$ appears only to the first power.`,
        formula: [
          `A linear equation in one variable is any equation that can be written as`,
          `@academic[formula_callout:Definition and Standard Form
$$ax + b = 0$$]@`,
          `where $a$ and $b$ are real constants and $a \\neq 0$. The variable $x$ appears only to the first power — no $x^2$, no $\\sqrt{x}$, no $x$ in a denominator. The word "linear" reflects the geometric fact that the graph of $y = ax + b$ is a straight line, and the solution of $ax + b = 0$ is the point where that line crosses the horizontal axis.`,
        ],
        footer: `So A, B and E are linear equations; C, D and F are not.`,
      },
      {
        id: 'kind',
        lead: `Every linear equation has exactly one solution, x = −b/a — the point where a straight line crosses the axis.`,
        content: [
          `The solution is immediate from standard form. Subtracting $b$ and dividing by $a$ gives $x = -\\frac{b}{a}$.`,
          `This single value is the only solution, and it always exists when $a \\neq 0$. Linear equations never produce two solutions, infinitely many solutions, or no solutions — as long as the coefficient of $x$ is genuinely nonzero.`,
          <div key={'unit-standard'} dangerouslySetInnerHTML={{ __html: demoUnits.standard }} />,
          `Solving is the algebra that locates this crossing without drawing it.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The definition needs a ≠ 0: when the x terms cancel, something different happens.`,
        content: `$3x + 1 = 3x + 4$ collapses to $1 = 4$ and has no solution, while $2x + 6 = 2(x + 3)$ holds for every $x$. These cases are treated in [special cases](!/algebra/equations/linear#7).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the properties of equality, solving single-step and multi-step equations, equations with parentheses, fractions and decimals, special cases, and literal equations.`,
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
          <Theorem key={'thm-linear-unique-solution'} id="linear-unique-solution" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-equivalent-equation-operations'} id="equivalent-equation-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-linear-properties-equality-matrix'}
            id="linear-properties-equality-matrix"
            title="Properties of Equality"
            source="/algebra/equations/linear"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          `@academic[punchline:Each legal step does the same thing to both sides, so the solution set never changes; it only comes into view.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'formula-sheet-linear-equation-five-steps'}
            id="linear-equation-five-steps"
            title="Solving a Linear Equation in Five Steps"
            source="/algebra/equations/linear"
            related={false}
          >
            <FormulaSheet data={linearEquationStepsCard} variant="card" />
          </DiagramFrame>,
          <DiagramFrame key={'obj3-procedure'} id="multi-step-equation-steps" title="The stages on one equation"
            source="/algebra/equations/linear" related={false}
            before={"The multi-step equation of this section, one stage at a time. Press Next to carry out each stage."}>
            <ProcedureV2 data={multiStepSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a linear equation](!/algebra/equations/methods/linear-equations) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-procedure'}
            id="parentheses-equation-steps"
            title="An equation with parentheses, step by step"
            source="/algebra/equations/linear"
            before={"The first equation of this section, from distribution to the answer. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={parenthesesSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a linear equation with fractions](!/algebra/equations/methods/linear-equations-with-fractions) →@`,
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
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-linear-special-cases-matrix'}
            id="linear-special-cases-matrix"
            title="Special Cases"
            source="/algebra/equations/linear"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
                  <div key={'unit-special'} dangerouslySetInnerHTML={{ __html: demoUnits.special }} />,
          `Both outcomes are legitimate answers, and the picture shows why neither is a mistake.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a literal equation for a variable](!/algebra/equations/methods/literal-equations) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-linear-summary-linear-equation-forms-matrix'}
            id="linear-summary-linear-equation-forms-matrix"
            title="Summary of Linear Equation Forms"
            source="/algebra/equations/linear"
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
            id="linear-equation-pitfalls"
            title="Common pitfalls in linear equations"
            source="/algebra/equations/linear"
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
        title:`Linear Equations FAQ`,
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
    <OperaSidebar
           side='right'
           sidebarWidth='45px'
           panelWidth='200px'
           iconColor='white'
           panelBackgroundColor='#f2f2f2'
         />
   <Breadcrumb/>
   <br/>
   <br/>
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Linear Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents
     sections={genericSections}
     showSecondaryNav={true}
     secondaryNavMode="siblings"
     secondaryNavTitle="More in this Section"
   />
   <LessonLinks url="/algebra/equations/linear" />
   <br/>
   <br/>
   <br/>
    <IntroSection
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
          backgroundColor='#f9fafb'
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
   </>
  )
}