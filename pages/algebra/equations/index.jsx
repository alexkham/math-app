import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "What an equation is and how its solutions behave. The page covers solutions and solution sets, conditional equations, identities and contradictions, equivalent equations, then surveys the algebraic types: linear, quadratic, polynomial, rational and absolute value equations, with a summary of all of them.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="18" x2="40" y2="56" stroke="#185FA5" stroke-width="1.3" stroke-linecap="round"/><polygon points="34,60 46,60 40,54" fill="#185FA5"/><line x1="14" y1="24" x2="66" y2="24" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round"/><line x1="14" y1="24" x2="14" y2="34" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><line x1="66" y1="24" x2="66" y2="34" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><rect x="4" y="34" width="20" height="9" rx="2" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><rect x="56" y="34" width="20" height="9" rx="2" fill="#FDF0D5" stroke="#854F0B" stroke-width="0.9"/><text x="14" y="40.6" font-family="Georgia,serif" font-size="5" fill="#042C53" text-anchor="middle">2x + 1</text><text x="66" y="41" font-family="Georgia,serif" font-size="6.5" fill="#042C53" text-anchor="middle">7</text><text x="40" y="74" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">both sides stay equal</text></svg>`,
}

// CaseGraph 2026-11-12: "Real roots by discriminant" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    general: { label: 'Discriminant', text: '$\\Delta = b^2 - 4ac$' },
    grid: {
      x0: -1.8, x1: 1.8, y0: -1.6, y1: 2.4,
      axes: [
        { id: 'd', name: '$\\Delta$', options: [
          { id: 'pos', label: '$\\Delta > 0$' },
          { id: 'zero', label: '$\\Delta = 0$' },
          { id: 'neg', label: '$\\Delta < 0$' } ] },
        { id: 'r', name: 'Real roots', options: [
          { id: 'r', label: 'Real roots' } ] },
      ],
      layout: { rows: 'd', cols: 'r' },
      cells: {
        'pos|r':  { f: (x) => x * x - 1, roots: [{ x: -1, label: '' }, { x: 1, label: '' }], intervals: [{ from: -Infinity, to: -1 }, { from: -1, to: 1 }, { from: 1, to: Infinity }], solution: 'two distinct real roots' },
        'zero|r': { f: (x) => x * x, roots: [{ x: 0, label: '' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: 'one repeated real root' },
        'neg|r':  { f: (x) => x * x + 1, solution: 'no real roots; two complex conjugate roots' },
      },
    },
  };
import TheoremCard from '@/app/components/infographics/TheoremCard/TheoremCard'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Algebraic Equation Types"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Class","features":[{"id":"c1","name":"General form","type":"text"},{"id":"c2","name":"Max real solutions","type":"text"},{"id":"c3","name":"Primary technique","type":"text"}],"items":[{"id":"r1","name":"[Linear](!/algebra/equations/linear)","values":{"c1":"ax + b = 0","c2":"1","c3":"isolate the variable"}},{"id":"r2","name":"[Quadratic](!/algebra/equations/quadratic)","values":{"c1":"ax² + bx + c = 0","c2":"2","c3":"quadratic formula / discriminant"}},{"id":"r3","name":"[Polynomial (degree n)](!/algebra/equations/polynomial)","values":{"c1":"aₙxⁿ + ⋯ + a₀ = 0","c2":"n","c3":"rational roots + division"}},{"id":"r4","name":"[Rational](!/algebra/equations/rational)","values":{"c1":"fractions with variable denominators","c2":"degree-dependent","c3":"clear denominators, verify"}},{"id":"r5","name":"[Absolute value](!/algebra/equations/absolute-value)","values":{"c1":"|f(x)| = k","c2":"case-dependent","c3":"split into cases"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj11Table ("Equations Beyond Algebra"); converted from the table's own cells.
const fm_obj11Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Key technique","type":"text"}],"items":[{"id":"r1","name":"[Exponential](!/algebra/powers/exponential-equations)","values":{"c1":"unknown in exponent (e.g. 2ˣ = 16)","c2":"match bases or apply logarithms"}},{"id":"r2","name":"[Logarithmic](!/algebra/logarithms/equations)","values":{"c1":"unknown inside log (e.g. log₂(x+3) = 5)","c2":"convert to exponential form"}},{"id":"r3","name":"[Radical](!/algebra/roots/equations)","values":{"c1":"unknown under root (e.g. √(x+5) = x−1)","c2":"isolate, raise to power, verify"}},{"id":"r4","name":"[Systems (linear)](!/linear-algebra/linear-systems)","values":{"c1":"multiple equations, multiple unknowns","c2":"Gaussian elimination, matrix methods"}},{"id":"r5","name":"Trigonometric","values":{"c1":"unknown inside sin, cos, tan, …","c2":"periodicity → infinitely many solutions"}},{"id":"r6","name":"Differential","values":{"c1":"function and its derivatives","c2":"calculus methods"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Types of Equations by Solution Behavior"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"True for","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"[Conditional](!/algebra/definitions#conditional_equation)","values":{"c1":"specific values only","c2":"5x − 3 = 12 → x = 3"}},{"id":"r2","name":"[Identity](!/algebra/definitions#identity)","values":{"c1":"all permissible values","c2":"2(x + 1) = 2x + 2"}},{"id":"r3","name":"[Contradiction](!/algebra/definitions#contradiction)","values":{"c1":"no value","c2":"x + 1 = x + 3"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Equivalent Equations"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation","features":[{"id":"c1","name":"Reversible?","type":"verdict"},{"id":"c2","name":"Risk","type":"text"}],"items":[{"id":"r1","name":"Add or subtract same quantity on both sides","values":{"c1":"yes","c2":"none"}},{"id":"r2","name":"Multiply or divide both sides by nonzero constant","values":{"c1":"yes","c2":"none"}},{"id":"r3","name":"Multiply both sides by an expression containing the variable","values":{"c1":"no","c2":"may introduce [extraneous solutions](!/algebra/definitions#extraneous_solution)"}},{"id":"r4","name":"Square both sides","values":{"c1":"no","c2":"may introduce extraneous solutions"}}]};

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Equation methods", items: [
      { skill: "Move a term to the other side", href: "/algebra/equations/methods#addition-property", desc: "A number or term is added to or subtracted from the unknown: $x - 7 = 12$, $x + 3 = -5$, $2x + 5 = x + 9$.", level: "atomic" },
      { skill: "Solve an absolute value equation", href: "/algebra/equations/methods/absolute-value-equations", desc: "Isolate the bars, split into two cases, solve each, check.", level: "composite" },
      { skill: "Solve a linear equation", href: "/algebra/equations/methods/linear-equations", desc: "Simplify each side, collect the unknown on one side, then isolate it.", level: "composite" },
      { skill: "Solve a linear equation with fractions", href: "/algebra/equations/methods/linear-equations-with-fractions", desc: "Multiply every term by the least common denominator, then solve the whole-number equation.", level: "composite" },
      { skill: "Solve a literal equation for a variable", href: "/algebra/equations/methods/literal-equations", desc: "Rearrange a formula for one letter, treating every other letter as a number.", level: "composite" },
      { skill: "Solve a polynomial equation", href: "/algebra/equations/methods/polynomial-equations", desc: "Factor out what you can, find a rational root, divide it out, repeat until quadratic.", level: "composite" },
      { skill: "Use the discriminant", href: "/algebra/equations/methods/discriminant", desc: "Compute $b^2 - 4ac$ to count and classify the roots without solving.", level: "composite" },
      { skill: "Find all complex roots of a polynomial", href: "/complex-numbers/methods/polynomial-complex-roots", desc: "Expect $n$ roots, peel off a real root or a conjugate pair by division, and solve the last quadratic over the complex numbers.", level: "composite" },
      { skill: "Solve a rational equation", href: "/algebra/equations/methods/rational-equations", desc: "Note the excluded values, multiply by the LCD, solve, then reject excluded answers.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/equations/methods", label: "All equation methods" },
};

// Hierarchy 2026-11-15: replaces the table obj5Table ("Algebraic Equations": degree → name); degrees, names and links taken from the table.
const degreeNamesTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }
const equationDegreeNames = {
  levels: [
    { id: 'd1', rank: 'degree 1', name: '[Linear](!/algebra/equations/linear)', symbol: '$x$' },
    { id: 'd2', rank: 'degree 2', name: '[Quadratic](!/algebra/equations/quadratic)', symbol: '$x^2$' },
    { id: 'd3', rank: 'degree 3', name: 'Cubic', symbol: '$x^3$' },
    { id: 'd4', rank: 'degree 4', name: 'Quartic', symbol: '$x^4$' },
    { id: 'd5', rank: 'degree 5', name: 'Quintic', symbol: '$x^5$' },
    { id: 'd6', rank: 'degree 6', name: 'Sextic', symbol: '$x^6$' },
  ],
  base: { start: 'lowest degree', middle: 'highest power of the unknown', end: 'higher degree' },
}

// CaseSplit 2026-11-15: replaces the table obj10Table ("Absolute Value Equations": cases of |f(x)| = k); cases and results taken from the table, the example from the section text.
const absValueEquationCasesTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }
const absValueEquationCases = {
  parent: {
    kicker: 'Absolute value equation',
    formula: '$|f(x)| = k$',
    splitBy: 'the sign of $k$',
  },
  cases: [
    {
      id: 'positive', condition: '$k > 0$',
      count: { n: '2' },
      headline: 'Two cases',
      formula: '$f(x) = k$ or $f(x) = -k$',
      example: '$|x - 2| = 5$',
      picture: '$x = 7$ or $x = -3$',
    },
    {
      id: 'zero', condition: '$k = 0$',
      count: { n: '1' },
      headline: 'One equation',
      formula: '$f(x) = 0$',
    },
    {
      id: 'negative', condition: '$k < 0$',
      count: { n: '0' },
      headline: 'No solution',
      desc: 'distance is never negative',
    },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/equations')
const keyWords = [
  "equations",
  "solving equations",
  "algebraic equations",
  "solution set",
  "equivalent equations",
  "linear equations",
  "quadratic equations",
  "polynomial equations",
  "rational equations",
  "absolute value equations",
  "extraneous solutions",
  "equation types",
  "conditional equation",
  "identity equation",
  "equation degree"
]


// ---------- TABLES ----------
// Shared cell snippets (kept inline for clarity)
// Link style: inherit cell color + underline
const linkStyle = 'color: inherit; text-decoration: underline;'


// obj3 — aggregation: equation types by solution behavior
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 60%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">True for</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#conditional_equation" style="${linkStyle}">Conditional</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">specific values only</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">5x − 3 = 12 → x = 3</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#identity" style="${linkStyle}">Identity</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all permissible values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2(x + 1) = 2x + 2</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/definitions#contradiction" style="${linkStyle}">Contradiction</a></td>
      <td style="padding: 12px 15px; color: #34495e;">no value</td>
      <td style="padding: 12px 15px; color: #34495e;">x + 1 = x + 3</td>
    </tr>
  </tbody>
</table>
`


// obj4 — comparison: reversible vs non-reversible operations
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Operation</th>
      <th style="${tableHeaders.comparison} text-align: center;">Reversible?</th>
      <th style="${tableHeaders.comparison}">Risk</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Add or subtract same quantity on both sides</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiply or divide both sides by nonzero constant</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multiply both sides by an expression containing the variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may introduce <a href="/algebra/definitions#extraneous_solution" style="${linkStyle}">extraneous solutions</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Square both sides</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #34495e;">may introduce extraneous solutions</td>
    </tr>
  </tbody>
</table>
`


// obj5 — aggregation: degree → name
const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 50%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Degree</th>
      <th style="${tableHeaders.aggregation}">Name</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/equations/linear" style="${linkStyle}">Linear</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/equations/quadratic" style="${linkStyle}">Quadratic</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Cubic</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Quartic</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Quintic</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; color: #34495e;">Sextic</td>
    </tr>
  </tbody>
</table>
`


// obj7 — comparison: discriminant cases
const obj7DiscriminantTable = `
<table class="styled-table" style="border-collapse: collapse; width: 65%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;"><a href="/algebra/definitions#discriminant" style="color: white; text-decoration: underline;">Discriminant</a> Δ = b² − 4ac</th>
      <th style="${tableHeaders.comparison}">Real roots</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two distinct real roots</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one repeated real root</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">Δ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">no real roots; two complex conjugate roots</td>
    </tr>
  </tbody>
</table>
`


// obj10 — comparison: absolute value equation cases
const obj10Table = `
<table class="styled-table" style="border-collapse: collapse; width: 60%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;">k in |f(x)| = k</th>
      <th style="${tableHeaders.comparison}">Solutions</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">k &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = k or f(x) = −k</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">k = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) = 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">k &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">no solution</td>
    </tr>
  </tbody>
</table>
`


// obj11 — aggregation: equations beyond algebra
const obj11Table = `
<table class="styled-table" style="border-collapse: collapse; width: 80%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Type</th>
      <th style="${tableHeaders.aggregation}">Form</th>
      <th style="${tableHeaders.aggregation}">Key technique</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/exponential-equations" style="${linkStyle}">Exponential</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unknown in exponent (e.g. 2ˣ = 16)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">match bases or apply logarithms</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/logarithms/equations" style="${linkStyle}">Logarithmic</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unknown inside log (e.g. log₂(x+3) = 5)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">convert to exponential form</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/roots/equations" style="${linkStyle}">Radical</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unknown under root (e.g. √(x+5) = x−1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate, raise to power, verify</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/linear-algebra/linear-systems" style="${linkStyle}">Systems (linear)</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiple equations, multiple unknowns</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Gaussian elimination, matrix methods</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Trigonometric</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unknown inside sin, cos, tan, …</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">periodicity → infinitely many solutions</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Differential</td>
      <td style="padding: 12px 15px; color: #34495e;">function and its derivatives</td>
      <td style="padding: 12px 15px; color: #34495e;">calculus methods</td>
    </tr>
  </tbody>
</table>
`


// obj12 — summary: capstone of algebraic equation types
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 85%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Class</th>
      <th style="${tableHeaders.summary}">General form</th>
      <th style="${tableHeaders.summary} text-align: center;">Max real solutions</th>
      <th style="${tableHeaders.summary}">Primary technique</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/equations/linear" style="${linkStyle}">Linear</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax + b = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate the variable</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/equations/quadratic" style="${linkStyle}">Quadratic</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax² + bx + c = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula / discriminant</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/equations/polynomial" style="${linkStyle}">Polynomial (degree n)</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aₙxⁿ + ⋯ + a₀ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">n</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rational roots + division</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/equations/rational" style="${linkStyle}">Rational</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">fractions with variable denominators</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">degree-dependent</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clear denominators, verify</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/equations/absolute-value" style="${linkStyle}">Absolute value</a></td>
      <td style="padding: 12px 15px; color: #34495e;">|f(x)| = k</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">case-dependent</td>
      <td style="padding: 12px 15px; color: #34495e;">split into cases</td>
    </tr>
  </tbody>
</table>
`


// ---------- SECTIONS ----------

// Concept introduction (section 1, "What an Equation Is") — template G,
// exclusion. Running instance: 2x + 1 = 9, among six lines of mathematics.
// Old obj1 text is kept in sectionsContent.obj1, unused; its three paragraphs
// and the oneValue demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciCandTable = ciTableOpen(['line', 'written']) +
  ciRow(['A', '3 + 4 = 7']) +
  ciRow(['B', '3 + 4 = 8'], { shade: true }) +
  ciRow(['C', '2x + 1']) +
  ciRow(['D', '2x + 1 = 9'], { shade: true }) +
  ciRow(['E', 'x + x = 2x']) +
  ciRow(['F', '2x + 1 > 9'], { shade: true, last: true }) +
  '</tbody></table>'
const ciSortTable = ciTableOpen(['line', 'two sides joined by =?', 'what it claims', 'equation?']) +
  ciRow(['A: 3 + 4 = 7', 'yes', 'true, always', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['B: 3 + 4 = 8', 'yes', 'false, always', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['C: 2x + 1', 'no', 'nothing: it is a quantity', 'no']) +
  ciRow(['D: 2x + 1 = 9', 'yes', 'true only when x = 4', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['E: x + x = 2x', 'yes', 'true for every x', 'yes'], { color: '#2563EB', cols: [3] }) +
  ciRow(['F: 2x + 1 > 9', 'no, joined by >', 'a comparison, not an equality', 'no'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

obj0: {
    title: `Key Terms`,
    content: `
## Equations and Expressions

- [Equation](!/algebra/definitions#equation) — a statement that two expressions are equal, joined by the $=$ sign
- [Expression](!/algebra/definitions#expression) — a mathematical phrase combining numbers, variables, and operations, with no equality sign
- [Variable](!/algebra/definitions#variable) — a symbol (typically $x$, $y$, $z$) representing an unknown or changing quantity

## Solutions

- [Solution](!/algebra/definitions#solution) — a value of the variable that makes both sides of an equation equal
- [Solution set](!/algebra/definitions#solution_set) — the collection of all solutions to an equation
- [Extraneous solution](!/algebra/definitions#extraneous_solution) — a value that emerges during solving but does not satisfy the original equation

## Equation Classification

- [Conditional equation](!/algebra/definitions#conditional_equation) — true only for specific values of the variable
- [Identity](!/algebra/definitions#identity) — true for all permissible values of the variable
- [Contradiction](!/algebra/definitions#contradiction) — true for no value of the variable
- [Equivalent equations](!/algebra/definitions#equivalent_equations) — equations that share the same solution set
- [Algebraic equation](!/algebra/definitions#algebraic_equation) — built from variables, constants, and the operations $+$, $-$, $\\times$, $\\div$, and integer powers
- [Degree of an equation](!/algebra/definitions#degree_of_an_equation) — the highest power of the variable after simplification
- [Standard form](!/algebra/definitions#standard_form) — all terms on one side, ordered by descending powers, equal to zero

## Supporting Concepts

- [Coefficient](!/algebra/definitions#coefficient) — the numerical factor multiplying a variable or power of a variable
- [Discriminant](!/algebra/definitions#discriminant) — the quantity $\\Delta = b^2 - 4ac$ in a quadratic equation, determining the number and type of solutions
- [Domain restriction](!/algebra/definitions#domain_restriction) — a value excluded because it causes division by zero or undefined operations
- [Absolute value](!/algebra/definitions#absolute_value) — the distance of a number from zero on the number line, always non-negative

## Formulas

- [Quadratic Formula](!/algebra/formulas#quadratic_formula) — $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$
- [Discriminant](!/algebra/formulas#discriminant) — $\\Delta = b^2 - 4ac$
- [Square Root Property](!/algebra/formulas#square_root_property) — $x^2 = p \\implies x = \\pm\\sqrt{p}$
- [Completing the Square](!/algebra/formulas#completing_the_square) — $x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\frac{b^2}{4}$
- [Absolute Value Equation](!/algebra/formulas#absolute_value_equation) — $|p| = b \\implies p = b \\text{ or } p = -b$
- [Absolute Value Inequalities](!/algebra/formulas#absolute_value_inequalities) — $|p| < b \\implies -b < p < b$
- [Vieta's Formulas (Quadratic)](!/algebra/formulas#vietas_formulas_quadratic) — $x_1 + x_2 = -\\frac{b}{a}$
- [Vieta's Formulas (General)](!/algebra/formulas#vietas_formulas_general) — $r_1 + r_2 + \\cdots + r_n = -\\frac{a_{n-1}}{a_n}$
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },


obj1: {
    title: `What an Equation Is`,
    content: `An equation consists of two expressions joined by an equality sign. The expression to the left of $=$ is the left-hand side, and the expression to the right is the right-hand side. Together they form a single assertion: whatever the left side evaluates to, the right side evaluates to the same thing.

The statement $3 + 4 = 7$ is an equation that is unconditionally true. The statement $3 + 4 = 8$ is an equation that is unconditionally false. Neither of these involves an unknown — they are simply claims about arithmetic facts. The equations that drive algebra are different: they contain one or more unknowns (typically denoted $x$, $y$, $z$), and their truth depends on what values those unknowns take. The equation $2x + 1 = 9$ is true when $x = 4$ and false for every other value of $x$.

An expression like $2x + 1$ is not an equation. It has no equality sign and makes no claim. It can be evaluated, simplified, or factored, but it cannot be "solved" because there is no condition to satisfy. The distinction matters: solving requires an equation, not just an expression.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Solutions and Solution Sets`,
    content: `A solution to an equation is a value of the unknown that makes both sides equal. When $x = 4$ is substituted into $2x + 1 = 9$, the left side becomes $2(4) + 1 = 9$, which matches the right side. The value $x = 4$ satisfies the equation.

The solution set is the collection of all values that satisfy the equation. Some equations have a single solution, others have several, and some have infinitely many. The solution set of $x^2 = 4$ is $\\{-2, 2\\}$ because both values produce $4$ when squared. The solution set of $x^2 = -1$ over the real numbers is empty — no real number squared gives $-1$.

Set-builder notation provides a compact way to describe solution sets: $\\{x \\in \\mathbb{R} : 2x + 1 = 9\\}$ reads "the set of all real numbers $x$ such that $2x + 1 = 9$." For the equation above, this set contains only the element $4$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Types of Equations by Solution Behavior`,
    content: `Every equation in one variable falls into one of three categories based on how its solution set behaves.

A conditional equation is true for particular values and false for the rest. Most equations encountered in practice are conditional: $5x - 3 = 12$ holds only when $x = 3$, and $x^2 - 5x + 6 = 0$ holds only when $x = 2$ or $x = 3$. The task of "solving" an equation almost always refers to finding the solutions of a conditional equation.

An identity is true for every permissible value of the variable. The equation $2(x + 1) = 2x + 2$ holds regardless of what $x$ is, because both sides are algebraically identical after expansion. Identities are not solved — they are verified. They express structural facts about expressions rather than constraints on unknowns.

A contradiction is true for no value of the variable. The equation $x + 1 = x + 3$ simplifies to $1 = 3$, a false statement independent of $x$. No substitution can rescue it. The solution set is empty.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Equivalent Equations`,
    content: `Two equations are equivalent when they share the same solution set. The equations $2x = 10$ and $x = 5$ are equivalent because every value satisfying one satisfies the other. Solving an equation amounts to transforming it, step by step, into a simpler equivalent equation from which the solution is obvious.

`,
  contentAfterRule1: `

These reversible operations are the backbone of algebraic manipulation.

@academic[pitfall,aside:true,width:35%:Dividing by the variable
Dividing $x^2 = 3x$ by $x$ gives $x = 3$ and loses $x = 0$, where both sides equal $0$. Moving every term to one side, $x(x - 3) = 0$, gives $x = 0$ or $x = 3$.
[Read more](!#pitfall-dividing-by-the-variable)]@

Other operations carry risk. Multiplying both sides by an expression containing the variable may introduce values that were not solutions of the original equation. Squaring both sides can do the same. The equation $x = 3$ has one solution, but squaring gives $x^2 = 9$, whose solution set $\\{-3, 3\\}$ is larger. The extra value $x = -3$ is an extraneous solution — it satisfies the transformed equation but not the original. Any solving method that involves a non-reversible step demands verification: every candidate must be substituted back into the original equation to confirm it is genuine.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Algebraic Equations`,
    content: `An algebraic equation is built entirely from variables, constants, and the operations of addition, subtraction, multiplication, division, and raising to integer powers. No transcendental functions — no sines, no logarithms, no exponentials with variable exponents — appear in a purely algebraic equation.

The degree of an algebraic equation is the highest power of the unknown that appears after the equation is cleared of fractions and simplified. Degree determines both the complexity of the equation and the maximum number of solutions it can have. A first-degree equation is called linear, a second-degree equation is quadratic, a third-degree equation is cubic, a fourth-degree equation is quartic, and the pattern continues with quintic, sextic, and so on.

Algebraic equations form the core of this section. Each degree class has its own structure, its own solving techniques, and in some cases its own dedicated formulas. The pages below treat the major classes individually, beginning with the simplest and progressing through increasingly complex types.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Linear Equations`,
    content: `A [linear equation](!/algebra/equations/linear) in one variable takes the form $ax + b = 0$ where $a \\neq 0$. The variable appears only to the first power, and the equation has exactly one solution: $x = -\\frac{b}{a}$. There are no special cases regarding the number of solutions — as long as $a$ is nonzero, a unique answer exists.

Solving a linear equation requires nothing beyond the properties of equality: isolate the variable by undoing the operations applied to it, working in reverse order. When the equation involves parentheses, the [distributive property](!/arithmetic/properties#5) clears them first. When fractions appear with numerical denominators, multiplying through by the least common denominator converts the equation to integer coefficients without changing its type. The mechanics are straightforward, but they establish the logical framework — preserving equivalence through reversible operations — that every other equation type builds upon.

@academic[pitfall,aside:true,width:35%:Reading 0 = 0 as x = 0
Simplifying $2(x + 1) = 2x + 2$ to $0 = 0$ and writing $x = 0$ reports a single solution. The statement $0 = 0$ no longer contains $x$ and is always true, so the solution set is all of $\\mathbb{R}$.
[Read more](!#pitfall-reading-0-0-as-x-0)]@

The structure breaks only when the variable terms cancel entirely during simplification. If the remaining statement is true (like $0 = 0$), the original equation is an identity. If it is false (like $0 = 5$), the equation is a contradiction. These edge cases aside, first-degree equations are the most predictable objects in algebra.`,
    before: ``,
    after: ``,
    link: '/algebra/equations/linear',
  },

  obj7: {
    title: `Quadratic Equations`,
    content: `A [quadratic equation](!/algebra/equations/quadratic) has the form $ax^2 + bx + c = 0$ with $a \\neq 0$. The presence of $x^2$ introduces a fundamental shift: the equation can have two solutions, one solution, or — over the real numbers — no solutions at all. The quantity $\\Delta = b^2 - 4ac$, called the discriminant, settles the question without solving. When $\\Delta$ is positive, two distinct real roots exist. When $\\Delta$ equals zero, a single repeated root appears. When $\\Delta$ is negative, no real roots exist, though two complex conjugate roots do.

Three solving methods cover all cases. Factoring works when the quadratic decomposes into a product of two binomials with rational coefficients, but not every quadratic factors neatly. Completing the square works universally by rewriting the left side as a perfect square, and this technique is what produces the quadratic formula:`,
  contentAfterRule2: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[pitfall,aside:true,width:35%:Dropping the sign of b
For $x^2 - 5x + 6 = 0$, writing $-b$ as $-5$ gives $x = \\frac{-5 \\pm 1}{2}$, that is $-2$ and $-3$. Here $b = -5$, so $-b = 5$ and $x = \\frac{5 \\pm 1}{2}$: $x = 3$ or $x = 2$.
[Read more](!#pitfall-dropping-the-sign-of-b)]@

The formula accepts any coefficients and delivers the roots directly, making it the default tool when factoring is not immediate. Vieta's formulas offer a complementary perspective: the sum of the two roots equals $-\\frac{b}{a}$ and their product equals $\\frac{c}{a}$, connecting solutions back to the coefficients that generated them.

To work through a specific equation, the [quadratic equation solver](!/algebra/calculators/equations/quadratic) computes the discriminant, applies the quadratic formula and graphs the parabola step by step.`,
    before: ``,
    after: ``,
    link: '/algebra/equations/quadratic',
  },

  obj8: {
    title: `Polynomial Equations`,
    content: `A [polynomial equation](!/algebra/equations/polynomial) of degree $n$ has the general form $a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$ with $a_n \\neq 0$. The Fundamental Theorem of Algebra guarantees exactly $n$ roots in $\\mathbb{C}$ when counted with multiplicity, but finding those roots grows sharply harder as the degree increases.

For cubics and quartics, closed-form solutions exist — Cardano's formula for degree three and Ferrari's method for degree four — though both are cumbersome and rarely used in practice.

`,
  contentAfterRule3: `

Specific equations beyond degree four may still yield to factoring, the rational root theorem, or substitution tricks, but there is no universal algebraic recipe.

The practical strategy for polynomial equations of any degree begins with the [rational root theorem](!/algebra/polynomials/rules): test the finite list of candidate rational roots, and each confirmed root reduces the degree by one through polynomial division. Once the degree drops to two, the quadratic formula finishes the job. When no rational roots exist, numerical methods provide approximations to any desired accuracy.

For equations up to degree four, the [polynomial equation solver](!/algebra/calculators/equations/polynomial) runs this strategy step by step: rational root candidates, synthetic division, and a numerical fallback for irrational roots.`,
    before: ``,
    after: ``,
    link: '/algebra/equations/polynomial',
  },

  obj9: {
    title: `Rational Equations`,
    content: `A [rational equation](!/algebra/equations/rational) contains at least one fraction whose denominator involves the variable. The equation $\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$ is rational because $x$ appears below the fraction bar, and the values $x = 1$ and $x = -4$ must be excluded before any solving begins — substituting either would produce division by zero.

The standard technique is to multiply both sides by the least common denominator of all fractions, clearing every denominator in one step. What remains is a polynomial equation, solvable by the methods of earlier sections. The catch is that this multiplication is not always reversible: if the LCD equals zero at some value of $x$, that value may emerge as a solution of the polynomial equation even though it was never in the domain of the original. These extraneous solutions must be filtered out by checking each candidate against the domain restrictions.

The risk of extraneous solutions is not a minor technicality — it is the defining feature of rational equations. Every solution procedure must end with verification. A candidate that zeros out any denominator in the original equation is rejected, regardless of how cleanly it emerged from the algebra.`,
    before: ``,
    after: ``,
    link: '/algebra/equations/rational',
  },

  obj10: {
    title: `Absolute Value Equations`,
    content: `An [absolute value equation](!/algebra/equations/absolute-value) involves the absolute value function $|f(x)|$ applied to an expression containing the unknown. The absolute value of a number is its distance from zero, so $|f(x)| = k$ asks: where is $f(x)$ exactly $k$ units from zero? When $k > 0$, the answer splits into two cases — $f(x) = k$ and $f(x) = -k$ — each generating its own equation to solve. When $k = 0$, a single equation $f(x) = 0$ remains. When $k < 0$, no solution exists because distance is never negative.

@academic[pitfall,aside:true,width:35%:Forgetting the negative case
Solving $|x - 2| = 5$ as $x - 2 = 5$ gives only $x = 7$. The case $x - 2 = -5$ adds $x = -3$, and $|-3 - 2| = 5$ as well, so both $x = 7$ and $x = -3$ are solutions.
[Read more](!#pitfall-forgetting-the-negative-case)]@

This case-splitting approach extends to more complex configurations. The equation $|f(x)| = |g(x)|$ decomposes into $f(x) = g(x)$ and $f(x) = -g(x)$. Equations with multiple absolute value terms require identifying the critical points where each expression inside $|\\;|$ changes sign, then solving on each interval separately using the piecewise definition. The geometric reading — absolute value as distance on the number line — often provides a faster route to the answer than purely mechanical case analysis.`,
    before: ``,
    after: ``,
    link: '/algebra/equations/absolute-value',
  },

  obj11: {
    title: `Equations Beyond Algebra`,
    content: `Equations arise throughout mathematics, and many types fall outside the algebraic family because they involve operations or functions that algebra alone cannot handle. Each of these types has a dedicated treatment elsewhere on this site, and the links below point to those pages.

[Exponential equations](!/algebra/powers/exponential-equations) place the unknown in the exponent: $2^x = 16$ or $3^{2x-1} = 5$. When the bases can be matched, the exponents are set equal directly. When they cannot, logarithms provide the bridge.

[Logarithmic equations](!/algebra/logarithms/equations) contain the unknown inside a logarithm: $\\log_2(x + 3) = 5$. Converting to exponential form — $x + 3 = 2^5$ — is the standard first move. Domain restrictions apply because logarithms are defined only for positive arguments.

[Radical equations](!/algebra/roots/equations) involve the unknown under a root sign: $\\sqrt{x + 5} = x - 1$. Isolating the radical and raising both sides to the appropriate power removes the root but may introduce extraneous solutions, making verification mandatory.

[Systems of linear equations](!/linear-algebra/linear-systems) involve multiple linear equations with multiple unknowns solved simultaneously. Gaussian elimination, matrix methods, and determinant-based formulas handle these systematically.

**Trigonometric equations** contain the unknown inside trigonometric functions like $\\sin$, $\\cos$, or $\\tan$. The periodic nature of these functions typically produces infinitely many solutions.

**Differential equations** relate a function to its derivatives. They belong to calculus and arise whenever a quantity is defined by its rate of change rather than its value directly.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Summary of Algebraic Equation Types`,
    content: `The table below collects the five algebraic equation classes covered on this page. For each class, it shows the canonical form, the maximum number of real solutions, and the primary technique used to solve it. Use it as a reference card.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj13: {
    title: `Common Pitfalls`,
    content: `Five mistakes cause most wrong answers in the equation types on this page. Four of them are marked where they happen in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Two of the slips lose solutions: dividing by $x$ drops $x = 0$, and taking only the positive case of $|x - 2| = 5$ drops $x = -3$. One keeps a false solution, because squaring can add a root that the original equation rejects. The other two misread a line of working: $0 = 0$ means that every $x$ is a solution, and $-b$ for $b = -5$ is $5$. Substituting the candidates, and the values the working left out, back into the original equation catches every one of them.`,
    link: '',
  },

};

 const introContent = {
  id: 'intro',
  title: `The Language of Mathematical Conditions`,
  content: `An equation is a statement that two mathematical expressions have the same value. Unlike an expression, which simply represents a quantity, an equation makes a claim — one that may be true, false, or true only under certain conditions. Determining when and whether that claim holds is the central problem of algebra, and nearly every branch of mathematics defines its own family of equations. This section treats equations as a subject in their own right: what they are, how they behave, and how the algebraic types are classified and solved.`,
};




const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Equations",
    "description": "Complete guide to equations: definitions, solution sets, equation types (conditional, identity, contradiction), equivalent equations, and solving linear, quadratic, polynomial, rational, and absolute value equations.",
    "url": "https://www.learnmathclass.com/algebra/equations",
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
      "name": "Equations"
    },
    "teaches": [
      "Definition of equations vs expressions",
      "Solutions and solution sets",
      "Conditional equations, identities, contradictions",
      "Equivalent equations and extraneous solutions",
      "Equation degree and classification",
      "Linear, quadratic, polynomial equations",
      "Rational and absolute value equations"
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
      }
    ]
  },
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const rationalLhs = (x) => 3 / (x - 1) + 2 / (x + 4);
  const fpRationalExcluded = { kind: 'pieces', svgTitle: '3/(x - 1) + 2/(x + 4) = 1: x = 1 and x = -4 excluded, solutions 1 plus or minus sqrt 15', xRange: [-8, 8], yRange: [-4, 6],
    pieces: [
      { fn: rationalLhs, from: -8, to: -4.002, ends: [null, null], color: 'f' },
      { fn: rationalLhs, from: -3.998, to: 0.998, ends: [null, null], color: 'f' },
      { fn: rationalLhs, from: 1.002, to: 8, ends: [null, null], color: 'f', label: { text: '3/(x − 1) + 2/(x + 4)', x: 2.2, y: 4.5, pos: 'e' } },
      { fn: () => 1, from: -8, to: 8, ends: [null, null], color: 'g', label: { text: 'y = 1', x: 7.5, y: 1, pos: 'n' } },
    ],
    vlines: [{ x: -4 }, { x: 1 }],
    notes: [{ x: -4, y: 5.6, text: 'x = −4 excluded', pos: 'w' }, { x: 1, y: 5.6, text: 'x = 1 excluded', pos: 'w' }],
    points: [{ x: 1 - Math.sqrt(15), y: 1, label: 'x = 1 − √15', pos: 'ne' }, { x: 1 + Math.sqrt(15), y: 1, label: 'x = 1 + √15', pos: 'sw' }],
    caption: 'Rule out x = 1 and x = −4 first; y = 1 is met at x = 1 ± √15' };

  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    linear: demoUnitFrame({
      svg: equationVisualizerDiagrams['lin-steep'],
      caption: '3x &#8722; 2 = 4: one crossing',
      text: 'The line y = 3x &#8722; 2 meets the level y = 4 exactly once, at x = 2, and the marker sits on that crossing: a linear equation has one solution because a non-horizontal line crosses any level exactly once. Change the slope or the level and the single crossing simply moves. Drag the level line on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    quadratic: demoUnitFrame({
      svg: equationVisualizerDiagrams['quad-two'],
      caption: 'x&#178; &#8722; 4 = 0: two crossings',
      text: 'The parabola meets the axis at x = &#8722;2 and x = 2, so the equation has two real solutions; raise the level above the vertex and the crossings vanish, set it on the vertex and they merge into one. The number of solutions is the number of times the curve meets the line, which is what the discriminant counts. Slide the level through the vertex on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    polynomial: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-three'],
      caption: 'x&#179; &#8722; 3x = 0: three crossings',
      text: 'The cubic crosses the axis three times, at &#8722;&#8730;3, 0 and &#8730;3, the maximum a degree-three equation allows; shift the level up and one crossing at a time disappears until a single one remains, never none, because a cubic always crosses every level. Degree bounds the count, shape decides it. Move the level and count the marbles on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    absolute: demoUnitFrame({
      svg: equationVisualizerDiagrams['abs-two'],
      caption: '|x| = 3: the V crosses the level twice',
      text: 'The V-shaped graph of |x| meets the level y = 3 at x = &#8722;3 and x = 3: the two cases of the case-splitting method are the two arms of the V. Lower the level to 0 and the crossings merge at the corner; lower it further and there are none. Watch the two solutions appear and disappear on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    oneValue: demoUnitFrame({
      svg: equationVisualizerDiagrams['lin-basic'],
      caption: 'x = 3: true at one input, false everywhere else',
      text: 'The left side x is drawn as a curve and the right side 3 as a level; the equation asserts that they are equal, and that happens at exactly one input, where the curve crosses the level. At every other x the two sides differ, so the statement is false there. Move the marble along the axis and try other equations on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    emptySet: demoUnitFrame({
      svg: equationVisualizerDiagrams['quad-none'],
      caption: 'x&#178; + 4 = 0: the empty solution set',
      text: 'The curve x&#178; + 4 never comes down to the level 0, so no real input makes the two sides equal: the solution set over &#8477; is empty, just as for the section\'s x&#178; = &#8722;1. Lower the curve until it touches or crosses the level, and the set gains one or two members, as x&#178; = 4 has {&#8722;2, 2}. Try it on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    rationalExcluded: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRationalExcluded),
      caption: 'Excluded values first, solutions second',
      text: 'The section\'s equation 3/(x &#8722; 1) + 2/(x + 4) = 1. Its left side is undefined at x = 1 and x = &#8722;4, where the graph breaks at the dashed lines; those inputs are ruled out before solving. Clearing denominators gives x&#178; &#8722; 2x &#8722; 14 = 0, so x = 1 &#177; &#8730;15, and neither is an excluded value: both are the points where the curve meets y = 1.',
    }),
  };

  const equationFamilyTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Five algebraic equation families',
    preface: 'Each family below has its own form, its own count of solutions, and its own method. Two of them come with a check that cannot be skipped. Open an item for the longer explanation.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Verify where the method can mislead',
    conclusion: 'Linear and quadratic equations need no checking beyond arithmetic. Rational equations must be checked against their excluded values, and absolute value equations split into cases that each need solving.',
    root: { name: 'Algebraic equations', sub: '5 families' },
    children: [
      { id: 'linear', name: '[Linear](!/algebra/equations/linear)', symbol: '$ax + b = 0$', items: [
        { label: 'Solutions', text: 'exactly one: $x = -b/a$' },
        { label: 'Method', text: 'isolate the variable',
          details: 'Undo the operations applied to the variable in reverse order. Parentheses are cleared with the distributive property; numerical denominators are cleared by multiplying through by the least common denominator.' },
        { label: 'Edge case', text: 'variable cancels',
          details: 'If the remaining statement is true, like $0 = 0$, the equation is an identity. If it is false, like $0 = 5$, it is a contradiction.' },
      ] },
      { id: 'quadratic', name: '[Quadratic](!/algebra/equations/quadratic)', symbol: '$ax^2 + bx + c = 0$', items: [
        { label: 'Solutions', text: '2, 1 or none over $\\mathbb{R}$',
          details: 'The discriminant $\\Delta = b^2 - 4ac$ decides: two real roots when $\\Delta > 0$, one repeated root when $\\Delta = 0$, none when $\\Delta < 0$ (two complex conjugate roots instead).' },
        { label: 'Method', text: 'factor, complete the square, or the formula',
          details: 'Factoring works when the quadratic splits into binomials with rational coefficients. Completing the square always works and produces the quadratic formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.' },
      ] },
      { id: 'polynomial', name: '[Polynomial](!/algebra/equations/polynomial)', symbol: '$a_n x^n + \\cdots + a_0 = 0$', items: [
        { label: 'Solutions', text: 'exactly $n$ in $\\mathbb{C}$, with multiplicity' },
        { label: 'Method', text: 'rational roots, then divide',
          details: 'Test the candidate rational roots; each confirmed root lowers the degree by one. At degree two the quadratic formula finishes. With no rational roots, numerical methods approximate.' },
        { label: 'Limit', text: 'no general formula from degree 5',
          details: 'Cardano (degree 3) and Ferrari (degree 4) give closed forms. The Abel–Ruffini theorem rules out a general radical formula for degree five and higher.' },
      ] },
      { id: 'rational', name: '[Rational](!/algebra/equations/rational)', symbol: '$P(x)/Q(x)$', flag: true, warn: 'Exclude every zero of a denominator', items: [
        { label: 'Method', text: 'multiply by the LCD',
          details: 'Clearing every denominator in one step leaves a polynomial equation, solvable by the methods of the earlier families.' },
        { label: 'Then', text: 'check each candidate',
          details: 'Multiplying by the LCD is not always reversible, so it can create extraneous solutions. A candidate that makes any original denominator zero is rejected.' },
      ] },
      { id: 'abs', name: '[Absolute value](!/algebra/equations/absolute-value)', symbol: '$|f(x)| = k$', flag: true, warn: 'No solution when $k < 0$', items: [
        { label: '$k > 0$', text: '$f(x) = k$ or $f(x) = -k$' },
        { label: '$k = 0$', text: '$f(x) = 0$' },
        { label: 'More terms', text: 'split at critical points',
          details: 'With several absolute values, find where each inside expression changes sign and solve on each interval with the piecewise definition. $|f(x)| = |g(x)|$ splits into $f(x) = g(x)$ and $f(x) = -g(x)$.' },
      ] },
    ],
    legend: [{ label: 'equation family' }, { label: 'a restriction applies', tone: 'warn' }],
  };

  const beyondAlgebraTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Equations beyond the algebraic families',
    preface: 'Once the unknown sits in an exponent, inside a logarithm, under a root or across several equations, new methods take over.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Same goal, new tools',
    conclusion: 'Each kind still asks for every value that makes the statement true; the tools change with where the unknown hides.',
    root: { name: 'Equations beyond algebra', sub: '6 kinds' },
    children: [
      { id: 'exp', name: '[Exponential](!/algebra/powers/exponential-equations)', items: [ { label: 'Unknown', text: 'in the exponent' }, { label: 'Method', text: 'match bases, otherwise take logs' } ] },
      { id: 'log', name: '[Logarithmic](!/algebra/logarithms/equations)', items: [ { label: 'Unknown', text: 'inside a log' }, { label: 'Method', text: 'convert to exponential form' } ], flag: true, warn: 'argument must be positive' },
      { id: 'rad', name: '[Radical](!/algebra/roots/equations)', items: [ { label: 'Unknown', text: 'under a root' }, { label: 'Method', text: 'isolate, then raise to a power' } ], flag: true, warn: 'check for extraneous roots' },
      { id: 'sys', name: '[Linear systems](!/linear-algebra/linear-systems)', items: [ { label: 'Unknowns', text: 'several at once' }, { label: 'Method', text: 'Gaussian elimination or matrices' } ] },
      { id: 'trig', name: 'Trigonometric', items: [ { label: 'Feature', text: 'periodic: infinitely many solutions' } ] },
      { id: 'diff', name: 'Differential', items: [ { label: 'Relates', text: 'a function to its derivatives' } ] },
    ],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Overview-only
  // questions: the false line B in "What an Equation Is", the empty solution
  // set of x^2 = -1, the reversible-steps table under Equivalent Equations,
  // the algebraic-equation definition against 2^x = 16, and the summary
  // table's open counts for rational and absolute value equations.
  const faqQuestions = {
    obj1: {
      question: "Is a false statement like $3 + 4 = 8$ still an equation?",
      answer: "Yes. Being an equation is a matter of form: two expressions joined by $=$. The line $3 + 4 = 8$ has that form, so it is an equation, just a false one. An equation can be always true, like $3 + 4 = 7$, always false, like $3 + 4 = 8$, or true only for some values of the unknown, like $2x + 1 = 9$ at $x = 4$. By contrast, $2x + 1 > 9$ is not an equation: it compares sizes with $>$, so it is an inequality.",
      sectionId: "1"
    },
    obj2: {
      question: "Does $x^2 = -1$ have a solution?",
      answer: "Not over the real numbers. No real number squared gives $-1$, so the solution set over $\\mathbb{R}$ is empty, and an empty solution set is a complete answer, not a failure to solve. The answer depends on the number system: over the complex numbers, $x^2 = -1$ has the two solutions $i$ and $-i$. This is why a quadratic with a negative discriminant has no real roots but two complex conjugate roots.",
      sectionId: "2"
    },
    obj3: {
      question: "Which equations need their solutions checked?",
      answer: "Any equation solved with a step that cannot be undone. Adding or subtracting the same quantity, and multiplying or dividing by a nonzero constant, keep the solution set. Multiplying by an expression that contains the variable, as when clearing the denominators of a rational equation, and squaring both sides, as in a radical equation, can add extraneous solutions, so every candidate goes back into the original equation. Dividing by the variable does the opposite: $x^2 = 3x$ divided by $x$ loses $x = 0$.",
      sectionId: "4"
    },
    obj4: {
      question: "Is $2^x = 16$ an algebraic equation?",
      answer: "No. An algebraic equation uses only addition, subtraction, multiplication, division and integer powers of the unknown, so the unknown can be a base but never an exponent. In $2^x = 16$ the unknown is the exponent, which makes it an exponential equation, solved by matching bases ($16 = 2^4$, so $x = 4$) or with logarithms. Logarithmic and trigonometric equations fall outside the algebraic family for the same reason: the unknown sits inside a function that algebra alone cannot undo.",
      sectionId: "5"
    },
    obj5: {
      question: "How many solutions can a rational or absolute value equation have?",
      answer: "It depends on what the equation contains, which is why the summary table gives no fixed maximum. Clearing the denominators of a rational equation leaves a polynomial equation, so unless the variable cancels out entirely, that polynomial's degree caps the count, minus any candidate that is an excluded value: $\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$ becomes $x^2 - 2x - 14 = 0$ and keeps both roots $1 \\pm \\sqrt{15}$. An equation $|f(x)| = k$ with $k > 0$ splits into $f(x) = k$ and $f(x) = -k$, so it has up to two solutions when $f$ is linear and up to four when $f$ is quadratic.",
      sectionId: "12"
    }
  }

  // MistakeFix batch 5, 2026-11-02: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj13 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'dividing-by-the-variable', name: `Dividing by the variable`, errorAt: 1,
        what: `Both sides of an equation share a factor that contains the unknown, and the factor is cancelled by dividing both sides by it.`,
        wrong: [`$$x^2 = 3x$$`, `$$\\implies x = 3$$`],
        right: [`$$x^2 = 3x$$`, `Move every term to one side and factor.`, `$$x^2 - 3x = 0$$`, `$$\\implies x(x - 3) = 0$$`, `$$\\implies x = 0 \\text{ or } x = 3$$`],
        why: `Dividing by a constant is always safe, and dividing by $x$ looks like the same step. But when $x = 0$ it is a division by zero, so the solution $x = 0$ is thrown away without notice.`,
        check: `Substitute $x = 0$ into the original equation. Both sides give $0$, so it is a solution the wrong working lost.` },
      { id: 'skipping-the-check-after-squaring', name: `Skipping the check after squaring`, errorAt: 1,
        what: `A radical equation is squared to remove the root, and every solution of the squared equation is reported as an answer.`,
        wrong: [`$$\\sqrt{x + 5} = x - 1$$`, `$$\\implies x + 5 = x^2 - 2x + 1$$`, `$$\\implies x^2 - 3x - 4 = 0$$`, `$$\\implies x = 4 \\text{ or } x = -1$$`],
        right: [`$$\\sqrt{x + 5} = x - 1$$`, `Squaring is not reversible, so each candidate goes back into the original equation. For $x = 4$, $\\sqrt{9} = 3$ and $4 - 1 = 3$, which match. For $x = -1$, $\\sqrt{4} = 2$ but $-1 - 1 = -2$, which do not. The only solution is $x = 4$.`],
        why: `The squared equation is an ordinary quadratic, and its two clean roots look final. Squaring also accepts values where the two sides are opposites, since $2^2 = (-2)^2$.`,
        check: `Substitute every candidate into the original equation, not into the squared one.` },
      { id: 'reading-0-0-as-x-0', name: `Reading 0 = 0 as x = 0`, errorAt: 1,
        what: `The variable terms cancel while simplifying, the statement $0 = 0$ is left, and it is read as the answer $x = 0$.`,
        wrong: [`$$2(x + 1) = 2x + 2$$`, `$$\\implies 2x + 2 = 2x + 2$$`, `$$\\implies 0 = 0$$`, `$$\\implies x = 0$$`],
        right: [`$$2(x + 1) = 2x + 2$$`, `$0 = 0$ contains no $x$ and is true, so the original equation holds for every value of $x$. It is an identity, and the solution set is $\\mathbb{R}$.`],
        why: `Most solving ends with a line of the form $x = \\ldots$, and a lone $0$ on the last line looks like the value of $x$.`,
        check: `Substitute a value other than $0$. For $x = 5$, both sides give $12$, so $x = 0$ is not the only solution.` },
      { id: 'dropping-the-sign-of-b', name: `Dropping the sign of b`, errorAt: 0,
        what: `The quadratic formula is used with a negative coefficient $b$, and $-b$ is written with the wrong sign.`,
        wrong: [`For $x^2 - 5x + 6 = 0$, with $a = 1$, $b = -5$, $c = 6$ and $\\Delta = 25 - 24 = 1$,
$$x = \\frac{-5 \\pm 1}{2}$$`, `$$\\implies x = -2 \\text{ or } x = -3$$`],
        right: [`$-b = -(-5) = 5$, so
$$x = \\frac{5 \\pm 1}{2}$$`, `$$\\implies x = 3 \\text{ or } x = 2$$`],
        why: `The minus sign in front of $b$ in the formula and the minus sign inside $b$ itself are easy to merge into one, especially when $b$ is copied straight from the equation.`,
        check: `Substitute a root. $x = -2$ gives $4 + 10 + 6 = 20$, not $0$; $x = 2$ gives $4 - 10 + 6 = 0$. By Vieta's formulas the roots must also add up to $-\\frac{b}{a} = 5$.` },
      { id: 'forgetting-the-negative-case', name: `Forgetting the negative case`, errorAt: 1,
        what: `An absolute value equation $|f(x)| = k$ with $k > 0$ is solved by dropping the bars, so only the case $f(x) = k$ is solved.`,
        wrong: [`$$|x - 2| = 5$$`, `$$\\implies x - 2 = 5$$`, `$$\\implies x = 7$$`],
        right: [`$$|x - 2| = 5$$`, `Both cases are needed.`, `$$x - 2 = 5 \\implies x = 7$$
$$x - 2 = -5 \\implies x = -3$$`],
        why: `The bars look like a pair of brackets, and removing them seems harmless. But a number and its opposite have the same absolute value, so each value of $k$ comes from two values of $f(x)$.`,
        check: `Use the distance reading. $|x - 2| = 5$ asks for the points at distance $5$ from $2$ on the number line, and there are two of them, $7$ and $-3$.` },
    ],
  };
  // TheoremCard data (abel-ruffini-converse); every fact is from the section text
  const abelRuffiniConverse = {
    header: { kicker: 'Polynomial equations', title: 'The Abel–Ruffini Theorem', lede: 'A hard boundary at degree five.' },
    theorem: {
      says: 'No general formula built from radicals and arithmetic can solve every polynomial equation of degree five or higher.',
      not: 'Equations of degree five or higher cannot be solved.',
      counter: {
        label: 'Reading "no general formula" as "no solution"',
        wrong: 'The equation is a quintic, so its roots cannot be found.',
        right: 'Specific equations may still yield to factoring, the rational root theorem or substitution tricks; each confirmed root lowers the degree by one, and numerical methods approximate the rest to any accuracy.',
      },
      scope: '**Below degree five:** closed forms exist, Cardano’s formula for cubics and Ferrari’s method for quartics, cumbersome and rarely used. The Fundamental Theorem of Algebra still guarantees exactly $n$ complex roots.',
    },
  };


   return {
  props: {
    pageTheorems,
      abelRuffiniConverse,
    pitfallData,
    faqQuestions,
    beyondAlgebraTree,
    equationFamilyTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj4Table,
    obj5Table,
    obj7DiscriminantTable,
    obj10Table,
    obj11Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Equations: Types, Solutions & Solving Methods | Learn Math Class",
      description: "Complete guide to equations: definitions, solution sets, equation types (conditional, identity, contradiction), equivalent equations, and solving linear, quadratic, polynomial, rational, and absolute value equations.",
      keywords: keyWords.join(", "),
      url: "/algebra/equations",
      name: "Equations"
    },
  }
}
   }


const theoremTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function EquationsPage({ pageTheorems, abelRuffiniConverse,  pitfallData,faqQuestions, beyondAlgebraTree, equationFamilyTree,
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj4Table,
  obj5Table,
  obj7DiscriminantTable,
  obj10Table,
  obj11Table,
  summaryTable,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six lines of mathematics, all built from the same few symbols. Which of them are equations?`,
        content: [
          `Some contain an unknown, some do not; some look like statements, some like formulas. On the page they are easy to confuse.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Four are equations — A, B, D and E — whether true, false or true only sometimes; C and F are not.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `C has no equals sign, so it claims nothing; F has a sign, but the wrong one. A false line like B still counts.`,
        content: [
          `An expression like $2x + 1$ is not an equation. It has no equality sign and makes no claim. It can be evaluated, simplified, or factored, but it cannot be "solved" because there is no condition to satisfy. The distinction matters: solving requires an equation, not just an expression.`,
          `$2x + 1 > 9$ makes a claim too, but it compares sizes instead of asserting sameness — it is an inequality. And B is an equation even though it is false: being an equation is about the form of the claim, not about whether the claim holds.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: two expressions joined by an equals sign, asserting that they have the same value.`,
        content: [
          `Think of a balance scale: an equation says the two pans weigh the same. Whether the scale actually balances is a separate question.`,
          `An equation consists of two expressions joined by an equality sign. The expression to the left of $=$ is the left-hand side, and the expression to the right is the right-hand side. Together they form a single assertion: whatever the left side evaluates to, the right side evaluates to the same thing.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [equation](!/algebra/definitions#equation) is a statement that two expressions are equal, written with the equality sign $=$ between them.`,
        footer: `So $2x + 1 = 9$ is an equation; $2x + 1$ on its own and $2x + 1 > 9$ are not.`,
      },
      {
        id: 'kind',
        lead: `An equation is a claim: always true, always false, or true only for certain values of the unknown.`,
        content: [
          `The statement $3 + 4 = 7$ is an equation that is unconditionally true. The statement $3 + 4 = 8$ is an equation that is unconditionally false. Neither of these involves an unknown — they are simply claims about arithmetic facts. The equations that drive algebra are different: they contain one or more unknowns (typically denoted $x$, $y$, $z$), and their truth depends on what values those unknowns take. The equation $2x + 1 = 9$ is true when $x = 4$ and false for every other value of $x$.`,
          <div key={'unit-oneValue'} dangerouslySetInnerHTML={{ __html: demoUnits.oneValue }} />,
          `Solving an equation means finding every input at which its assertion is true.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected lines are not useless: each belongs to its own toolkit.`,
        content: `An expression like $2x + 1$ is simplified, factored or evaluated, but never solved. An inequality like $2x + 1 > 9$ is solved too, with an answer that is usually a whole range of values — the subject of the [inequalities](!/algebra/inequalities) pages. For equations, the next section on [solutions and solution sets](!/algebra/equations#2) says what "solved" means.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers solutions and solution sets, types of equations by how many solutions they have, equivalent equations, and the main families of algebraic equations.`,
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
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <div key={'unit-emptySet'} dangerouslySetInnerHTML={{ __html: demoUnits.emptySet }} />,
          `An empty solution set is still an answer: the equation has no solutions in that number system.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-equations-types-equations-solution-behavior-matrix'}
            id="equations-types-equations-solution-behavior-matrix"
            title="Types of Equations by Solution Behavior"
            source="/algebra/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-equivalent-equation-operations'} id="equivalent-equation-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-equations-equivalent-equations-matrix'}
            id="equations-equivalent-equations-matrix"
            title="Equivalent Equations"
            source="/algebra/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@academic[punchline:Reversible steps preserve the solution set; after any step that cannot be undone, check every candidate in the original equation.]@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'hierarchy-equations-degree-names'}
            id="equation-degree-names"
            title="Names of Equations by Degree"
            source="/algebra/equations"
            related={false}
          >
            <Hierarchy data={equationDegreeNames} variant="staircase" exportable={false} theme={degreeNamesTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
                  <div key={'unit-linear'} dangerouslySetInnerHTML={{ __html: demoUnits.linear }} />,
          `One unknown, one power, one crossing: that is the whole theory of the linear case.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-quadratic-formula'} id="quadratic-formula" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
          <DiagramFrame
            key={'case-graph-equations-quadratic-discriminant-grid'}
            id="equations-quadratic-discriminant-grid"
            title="Real roots by discriminant"
            source="/algebra/equations"
            related={false}
            before={"One row per case of the discriminant: the parabola $y = ax^2 + bx + c$ (drawn with $a > 0$) and where it meets the $x$-axis."}
            after={"The real roots are where the parabola meets the axis, so the discriminant counts crossings before anything is solved."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
                  <div key={'unit-quadratic'} dangerouslySetInnerHTML={{ __html: demoUnits.quadratic }} />,
          `The discriminant is the algebraic name for how the level line sits relative to the vertex.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-abel-ruffini'} id="abel-ruffini" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule3,
                  <div key={'unit-polynomial'} dangerouslySetInnerHTML={{ __html: demoUnits.polynomial }} />,
          `The Fundamental Theorem counts complex roots; the picture shows how many of them are real.`,
          <DiagramFrame
            key={'obj8-theorem'}
            id="abel-ruffini-converse"
            title="Abel–Ruffini: what it does not say"
            source="/algebra/equations"
            before={`The theorem closes one door at degree five. The card shows which door, and which stay open.`}
            after={`No universal recipe, but still a strategy: rational root candidates, division, and a numerical fallback.`}
          >
            <TheoremCard data={abelRuffiniConverse} variant="converse" theme={theoremTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-rationalExcluded'} dangerouslySetInnerHTML={{ __html: demoUnits.rationalExcluded }} />,
          `Any candidate that lands on an excluded value is extraneous and must be discarded.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'case-split-equations-absolute-value-cases'}
            id="equations-absolute-value-cases"
            title="Cases of an Absolute Value Equation"
            source="/algebra/equations"
            related={false}
          >
            <CaseSplit data={absValueEquationCases} variant="poster" proseStyle="cards" theme={absValueEquationCasesTheme} />
          </DiagramFrame>,
                  <div key={'unit-absolute'} dangerouslySetInnerHTML={{ __html: demoUnits.absolute }} />,
          `Each arm of the V is one of the two linear equations the case split produces.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-equations-equations-beyond-algebra-matrix'}
            id="equations-equations-beyond-algebra-matrix"
            title="Equations Beyond Algebra"
            source="/algebra/equations"
            related={false}
          >
            <FeatureMatrix data={fm_obj11Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj11-diagram'}
            id="equations-beyond-algebra-tree"
            title="Equations beyond algebra"
            source="/algebra/equations"
          >
            <TopDownTree data={beyondAlgebraTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-equations-summary-algebraic-equation-types-matrix'}
            id="equations-summary-algebraic-equation-types-matrix"
            title="Summary of Algebraic Equation Types"
            source="/algebra/equations"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-diagram'}
            id="equation-families-tree"
            title="Five families of algebraic equations"
            source="/algebra/equations"
          >
            <TopDownTree data={equationFamilyTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'obj13-mistakes'}
            id="equation-pitfalls"
            title="Common pitfalls in solving equations"
            source="/algebra/equations"
            after={sectionsContent.obj13.after}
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
        title:`Equations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents
     sections={genericSections}
     showSecondaryNav={true}
     secondaryNavMode="children"
     secondaryNavTitle="More in this Section"
   />
   <LessonLinks url="/algebra/equations" />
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