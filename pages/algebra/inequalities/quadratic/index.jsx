import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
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
import inequalityVisualizerDiagrams from '@/app/components/algebra/inequalities/visualizer/inequalityVisualizerDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import renderFunctionPlotV2 from '@/app/utils/illustrations/functions/graphs/functionPlot.v2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import IntervalLine from '@/app/components/infographics/IntervalLine/IntervalLine'
import SWOTAnalysisV2 from '@/app/components/infographics/SWOTAnalysisV2/SWOTAnalysisV2'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve quadratic inequalities. The page shows the role of the discriminant and handles each case, two roots, one root or none, with the sign chart method and the parabola picture, then covers inequalities that reduce to quadratic form, with a summary of all the cases.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="30" x2="72" y2="30" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="6" x2="40" y2="50" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 5.1 L8.8 7.0 L9.6 8.8 L10.4 10.5 L11.2 12.3 L12.0 13.9 L12.8 15.5 L13.6 17.1 L14.4 18.6 L15.2 20.1 L16.0 21.5 L16.8 22.9 L17.6 24.3 L18.4 25.6 L19.2 26.8 L20.0 28.0 L20.8 29.1 L21.6 30.3 L22.4 31.3 L23.2 32.3 L24.0 33.3 L24.8 34.2 L25.6 35.1 L26.4 35.9 L27.2 36.7 L28.0 37.4 L28.8 38.1 L29.6 38.7 L30.4 39.3 L31.2 39.8 L32.0 40.3 L32.8 40.8 L33.6 41.2 L34.4 41.5 L35.2 41.8 L36.0 42.1 L36.8 42.3 L37.6 42.5 L38.4 42.6 L39.2 42.6 L40.0 42.7 L40.8 42.6 L41.6 42.6 L42.4 42.5 L43.2 42.3 L44.0 42.1 L44.8 41.8 L45.6 41.5 L46.4 41.2 L47.2 40.8 L48.0 40.3 L48.8 39.8 L49.6 39.3 L50.4 38.7 L51.2 38.1 L52.0 37.4 L52.8 36.7 L53.6 35.9 L54.4 35.1 L55.2 34.2 L56.0 33.3 L56.8 32.3 L57.6 31.3 L58.4 30.3 L59.2 29.1 L60.0 28.0 L60.8 26.8 L61.6 25.6 L62.4 24.3 L63.2 22.9 L64.0 21.5 L64.8 20.1 L65.6 18.6 L66.4 17.1 L67.2 15.5 L68.0 13.9 L68.8 12.3 L69.6 10.5 L70.4 8.8 L71.2 7.0 L72.0 5.1" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="20.0" y1="30" x2="8" y2="30" stroke="#854F0B" stroke-width="2.6" stroke-linecap="round"/><line x1="60.0" y1="30" x2="72" y2="30" stroke="#854F0B" stroke-width="2.6" stroke-linecap="round"/><text x="40" y="64" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">x&#178; &#8722; 4 &gt; 0</text><text x="40" y="76" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">outside the roots</text></svg>`,
}

const sw_negativeDiscriminant = {
  center: { name: '$\\Delta < 0$', sub: 'no real roots, one sign everywhere' },
  axes: { cols: ['the inequality asks $> 0$ (or $\\geq 0$)', 'the inequality asks $< 0$ (or $\\leq 0$)'], rows: ['$a > 0$', '$a < 0$'] },
  options: { bullets: false },
  quadrants: [
    { label: 'Positive everywhere', title: 'Every real number', tone: 'b', items: [ '$ax^2 + bx + c > 0$ is satisfied by every real number: $(-\\infty, \\infty)$.' ] },
    { label: 'Positive everywhere', title: 'No solution', tone: 'd', items: [ '$ax^2 + bx + c < 0$ has no solution.' ] },
    { label: 'Negative everywhere', title: 'No solution', tone: 'd', items: [ '$ax^2 + bx + c > 0$ has no solution.' ] },
    { label: 'Negative everywhere', title: 'Every real number', tone: 'b', items: [ '$ax^2 + bx + c < 0$ holds for all $x$.' ] }
  ],
  note: { label: 'Example', text: '$x^2 + x + 1$ has $\\Delta = 1 - 4 = -3 < 0$ and $a = 1 > 0$, so $x^2 + x + 1 > 0$ is universally true and $x^2 + x + 1 < 0$ is universally false.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'

// CaseGraph 2026-11-12: "Roots, intervals and sign by discriminant" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    general: { label: 'Discriminant', text: '$\\Delta = b^2 - 4ac$' },
    grid: {
      x0: -1.8, x1: 1.8, y0: -2.4, y1: 2.4,
      axes: [
        { id: 'd', name: '$\\Delta$', options: [
          { id: 'pos', label: '$\\Delta > 0$', sub: '2 distinct roots, 3 intervals' },
          { id: 'zero', label: '$\\Delta = 0$', sub: '1 repeated root, 2 intervals' },
          { id: 'neg', label: '$\\Delta < 0$', sub: 'no real roots, whole line' } ] },
        { id: 'a', name: '$a$', options: [
          { id: 'up', label: '$a > 0$' },
          { id: 'down', label: '$a < 0$' } ] },
        { id: 'ineq', name: 'Inequality', select: true, options: [
          { id: 'gt', label: '$> 0$', sign: 1 },
          { id: 'lt', label: '$< 0$', sign: -1 } ] },
      ],
      layout: { rows: 'd', cols: 'a' },
      cells: {
        'pos|up':   { f: (x) => x * x - 1, roots: [{ x: -1, label: 'r₁' }, { x: 1, label: 'r₂' }], intervals: [{ from: -Infinity, to: -1 }, { from: -1, to: 1 }, { from: 1, to: Infinity }], pattern: '+  −  +', solution: { gt: '$(-\\infty, r_1) \\cup (r_2, \\infty)$', lt: '$(r_1, r_2)$' } },
        'pos|down': { f: (x) => 1 - x * x, roots: [{ x: -1, label: 'r₁' }, { x: 1, label: 'r₂' }], intervals: [{ from: -Infinity, to: -1 }, { from: -1, to: 1 }, { from: 1, to: Infinity }], pattern: '−  +  −', solution: { gt: '$(r_1, r_2)$', lt: '$(-\\infty, r_1) \\cup (r_2, \\infty)$' } },
        'zero|up':   { f: (x) => x * x, roots: [{ x: 0, label: 'r' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], pattern: '+  0  +', solution: { gt: 'all $x \\neq r$', lt: '$\\varnothing$' } },
        'zero|down': { f: (x) => -x * x, roots: [{ x: 0, label: 'r' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], pattern: '−  0  −', solution: { gt: '$\\varnothing$', lt: 'all $x \\neq r$' } },
        'neg|up':   { f: (x) => x * x + 1, pattern: '+', solution: { gt: '$(-\\infty, \\infty)$', lt: '$\\varnothing$' } },
        'neg|down': { f: (x) => -x * x - 1, pattern: '−', solution: { gt: '$\\varnothing$', lt: '$(-\\infty, \\infty)$' } },
      },
    },
  };
import Procedure from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Quadratic Inequality Cases"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Discriminant","features":[{"id":"c1","name":"Roots","type":"text"},{"id":"c2","name":"Sign pattern across the line (a > 0)","type":"text"},{"id":"c3","name":"Solution to expression > 0","type":"text"},{"id":"c4","name":"Solution to expression < 0","type":"text"}],"items":[{"id":"r1","name":"Δ > 0","values":{"c1":"r₁ < r₂","c2":"+ − + (across r₁, r₂)","c3":"(−∞, r₁) ∪ (r₂, ∞)","c4":"(r₁, r₂)"}},{"id":"r2","name":"Δ = 0","values":{"c1":"r (repeated)","c2":"+ everywhere; equals 0 at r","c3":"all x ≠ r","c4":"∅ (empty)"}},{"id":"r3","name":"Δ < 0","values":{"c1":"none","c2":"+ everywhere","c3":"(−∞, ∞)","c4":"∅ (empty)"}}]};

// CaseGraph 2026-11-12: "Above or below the axis" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    grid: {
      x0: -1.8, x1: 1.8, y0: -2.4, y1: 2.4,
      axes: [
        { id: 'a', name: 'Leading coefficient', options: [
          { id: 'up', label: '$a > 0$', sub: 'opens upward' },
          { id: 'down', label: '$a < 0$', sub: 'opens downward' } ] },
        { id: 'ineq', name: 'Inequality', select: true, options: [
          { id: 'gt', label: '$> 0$', sub: 'above the $x$-axis', sign: 1 },
          { id: 'lt', label: '$< 0$', sub: 'below the $x$-axis', sign: -1 } ] },
      ],
      layout: { rows: 'a', cols: 'ineq' },
      cells: {
        up:   { f: (x) => x * x - 1, roots: [{ x: -1, label: 'r₁' }, { x: 1, label: 'r₂' }], intervals: [{ from: -Infinity, to: -1 }, { from: -1, to: 1 }, { from: 1, to: Infinity }], pattern: '+  −  +', solution: { gt: '$(-\\infty, r_1) \\cup (r_2, \\infty)$', lt: '$(r_1, r_2)$' } },
        down: { f: (x) => 1 - x * x, roots: [{ x: -1, label: 'r₁' }, { x: 1, label: 'r₂' }], intervals: [{ from: -Infinity, to: -1 }, { from: -1, to: 1 }, { from: 1, to: Infinity }], pattern: '−  +  −', solution: { gt: '$(r_1, r_2)$', lt: '$(-\\infty, r_1) \\cup (r_2, \\infty)$' } },
      },
    },
  };



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a quadratic inequality", href: "/algebra/inequalities/methods/quadratic-inequalities", desc: "Find the roots, then read the sign from the parabola or a sign chart.", level: "composite", here: "#6" },
    ] },
    { title: "More inequality methods", items: [
      { skill: "Solve a polynomial inequality", href: "/algebra/inequalities/methods/polynomial-inequalities", desc: "Factor, mark the roots, use a sign chart; even multiplicities do not change the sign.", level: "composite" },
      { skill: "Solve a rational inequality", href: "/algebra/inequalities/methods/rational-inequalities", desc: "Compare with zero, combine into one fraction, sign-chart the zeros of top and bottom.", level: "composite" },
      { skill: "Choose the right method for an inequality", href: "/algebra/inequalities/methods/which-inequality-method", desc: "A decision tree from the shape of the inequality to the method that solves it.", level: "strategy" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/inequalities/methods", label: "All inequality methods" },
};

// IntervalLine: back-substitution of the bi-quadratic example in obj8
const il_biquadratic = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', condition: '#2563EB', gold: '#B45309', goldInk: '#B45309', solution: '#B45309' },
  compound: {
    range: [-4, 4],
    cases: [
      { name: '$x^4 - 5x^2 + 4 > 0$', connective: 'or', source: '$x^4 - 5x^2 + 4 > 0$',
        rewrite: '$u = x^2$: $(u - 1)(u - 4) > 0$ $\\Rightarrow$ $u < 1$ or $u > 4$',
        conditions: [
          { label: '$x^2 < 1$', pieces: [{ from: -1, to: 1, fromIn: false, toIn: false }] },
          { label: '$x^2 > 4$', pieces: [{ from: -Infinity, to: -2, fromIn: false, toIn: false }, { from: 2, to: Infinity, fromIn: false, toIn: false }] }
        ],
        note: { label: 'Back in x', text: 'Each condition on $u$ becomes its own set of $x$ values, and either one is enough: three separate pieces, with the four boundaries $\\pm 1$ and $\\pm 2$ left out.' },
        wrongNote: { label: 'OR, not AND', text: 'No $x$ has $x^2 < 1$ and $x^2 > 4$ at once, so AND leaves nothing.' } }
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
  const { pageTheorems } = await getPageRuleData('/algebra/inequalities/quadratic')
const keyWords = [
  "quadratic inequalities",
  "solving quadratic inequalities",
  "quadratic inequality discriminant",
  "sign chart method",
  "parabola inequality",
  "ax2 + bx + c inequality",
  "quadratic inequality examples",
  "interval notation quadratic",
  "two roots inequality",
  "quadratic inequality graph",
  "positive negative quadratic",
  "reducible inequalities",
  "factored quadratic inequality",
  "leading coefficient sign"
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

// obj2 — comparison: discriminant cases and structural consequences
// Concept introduction (section 1) — template A, definition last. Running
// instance: x² < 3x + 10, the section's own demo frame (belowLine). Old obj1
// text is kept in sectionsContent.obj1, unused; its formula box and the demo
// frame with its closing line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciRaceTable = ciTableOpen(['x', 'x²', '3x + 10', 'x² smaller?']) +
  ciRow(['−10', '100', '−20', 'no']) +
  ciRow(['0', '0', '10', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['10', '100', '40', 'no'], { last: true }) +
  '</tbody></table>'
const ciFactorTable = ciTableOpen(['piece of the line', 'x + 2', 'x − 5', '(x + 2)(x − 5)']) +
  ciRow(['left of −2', '−', '−', '+']) +
  ciRow(['between −2 and 5', '+', '−', '− : the answer'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['right of 5', '+', '+', '+'], { last: true }) +
  '</tbody></table>'

const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;">Discriminant Δ = b² − 4ac</th>
      <th style="${tableHeaders.comparison} text-align: center;"># of real roots</th>
      <th style="${tableHeaders.comparison} text-align: center;"># of intervals</th>
      <th style="${tableHeaders.comparison}">Sign behavior of the quadratic</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2 distinct (r₁ &lt; r₂)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign alternates: outer regions opposite to inner</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1 repeated (r)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign of a everywhere; equals 0 only at r</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">Δ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">none</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1 (whole line)</td>
      <td style="padding: 12px 15px; color: #34495e;">sign of a everywhere; never zero</td>
    </tr>
  </tbody>
</table>
`

// obj7 — comparison: parabola direction × where it lies above/below the x-axis (assumes Δ > 0)
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Leading coefficient</th>
      <th style="${tableHeaders.comparison}">Parabola opens</th>
      <th style="${tableHeaders.comparison}">Above x-axis (expression &gt; 0)</th>
      <th style="${tableHeaders.comparison}">Below x-axis (expression &lt; 0)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">upward</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">outside the roots: (−∞, r₁) ∪ (r₂, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">between the roots: (r₁, r₂)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">downward</td>
      <td style="padding: 12px 15px; color: #34495e;">between the roots: (r₁, r₂)</td>
      <td style="padding: 12px 15px; color: #34495e;">outside the roots: (−∞, r₁) ∪ (r₂, ∞)</td>
    </tr>
  </tbody>
</table>
`

// obj9 — summary: capstone Δ × answer matrix (assumes a > 0)
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Discriminant</th>
      <th style="${tableHeaders.summary}">Roots</th>
      <th style="${tableHeaders.summary}">Sign pattern across the line (a &gt; 0)</th>
      <th style="${tableHeaders.summary}">Solution to expression &gt; 0</th>
      <th style="${tableHeaders.summary}">Solution to expression &lt; 0</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r₁ &lt; r₂</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+&nbsp;&nbsp;−&nbsp;&nbsp;+&nbsp;&nbsp;(across r₁, r₂)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−∞, r₁) ∪ (r₂, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(r₁, r₂)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Δ = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r (repeated)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">+&nbsp;&nbsp;everywhere; equals 0 at r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all x ≠ r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∅ (empty)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">Δ &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">none</td>
      <td style="padding: 12px 15px; color: #34495e;">+&nbsp;&nbsp;everywhere</td>
      <td style="padding: 12px 15px; color: #34495e;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">∅ (empty)</td>
    </tr>
  </tbody>
</table>
`


const sectionsContent = {
  obj0: {
  title: `Key Terms`,
  content: `
## Core Concepts
 
- [Quadratic Inequality](!/algebra/definitions#quadratic_inequality) — $ax^2 + bx + c > 0$; roots are boundaries, parabola determines sign regions
- [Sign Analysis](!/algebra/definitions#sign_analysis) — sign chart partitions the number line into intervals of constant sign
- [Interval Notation](!/algebra/definitions#interval_notation) — express the solution as intervals or unions
 
## From Other Categories
 
- [Discriminant](!/algebra/definitions#discriminant) — $\\Delta = b^2 - 4ac$ determines the number of boundary points`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
  obj1: {
    title: `Definition and Standard Form`,
    content: `A quadratic inequality in one variable is any inequality that can be written as

@academic[formula_callout:Definition and Standard Form
$$ax^2 + bx + c > 0$$]@

(or with $<$, $\\leq$, or $\\geq$), where $a$, $b$, $c$ are real constants and $a \\neq 0$. The expression on the left is a quadratic polynomial, and the inequality asks where that polynomial takes positive or negative values.

Every quadratic inequality can be brought into standard form by moving all terms to one side. The inequality $x^2 < 3x + 10$ becomes $x^2 - 3x - 10 < 0$ after subtracting $3x + 10$ from both sides. The right-hand side is zero, and the question reduces to determining the sign of the left-hand side across the number line.

The solution depends entirely on the roots of the corresponding [quadratic equation](!/algebra/equations/quadratic) $ax^2 + bx + c = 0$. These roots, if they exist, are the boundary points — the values where the expression changes from positive to negative or vice versa. The sign of $a$ determines which regions are positive and which are negative.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `The Role of the Discriminant`,
    content: `The discriminant $\\Delta = b^2 - 4ac$ determines how many real roots the quadratic has, and therefore how many boundary points appear on the number line. This settles the structure of the solution before any interval testing begins.

When $\\Delta > 0$, two distinct real roots $r_1 < r_2$ exist. They divide the number line into three intervals: $(-\\infty, r_1)$, $(r_1, r_2)$, and $(r_2, \\infty)$. The sign of the quadratic alternates across these intervals, and the solution is either the middle interval, the two outer intervals, or some combination depending on the inequality direction and the sign of $a$.

When $\\Delta = 0$, one repeated root $r$ exists. The quadratic factors as $a(x - r)^2$, which is a perfect square scaled by $a$. The expression equals zero at $x = r$ and has the sign of $a$ everywhere else. The number line is effectively split into two intervals with identical sign, separated by a single point of zero.

When $\\Delta < 0$, no real roots exist. The quadratic never touches zero and maintains one sign throughout the entire real line — the sign of $a$. The inequality is either satisfied everywhere or nowhere, with no intervals to analyze.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Solving When the Discriminant Is Positive`,
    content: `When $\\Delta > 0$, the two roots $r_1 < r_2$ create three intervals. The sign of the quadratic in these intervals follows a fixed pattern determined by the leading coefficient $a$.

`,
  contentAfterRule1: `

The expression dips below zero between the roots and rises above zero outside them.

@academic[pitfall,aside:true,width:35%:Multiplying by -1 without flipping the sign
Turning $-x^2 + x + 6 > 0$ into $x^2 - x - 6 > 0$ keeps the sign and gives $x < -2$ or $x > 3$. Multiplying by $-1$ flips it: $x^2 - x - 6 < 0$, so $-2 < x < 3$.
[Read more](!#pitfall-multiplying-by-1-without-flipping-the-sign)]@

If $a < 0$, the parabola opens downward. The signs are reversed: the quadratic is negative on the outer intervals and positive on the inner interval $(r_1, r_2)$. The expression rises above zero only between the roots.

@academic[example:Example
To solve $x^2 - 5x + 4 > 0$, find the roots of $x^2 - 5x + 4 = 0$. Factoring gives $(x - 1)(x - 4) = 0$, so $r_1 = 1$ and $r_2 = 4$. Since $a = 1 > 0$, the expression is positive outside the roots. The solution is $(-\\infty, 1) \\cup (4, \\infty)$.]@

To solve $x^2 - 5x + 4 \\leq 0$ instead, select the interval where the expression is non-positive: $[1, 4]$. The endpoints are included because the inequality is non-strict and the expression equals zero at the roots.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Solving When the Discriminant Is Zero`,
    content: `When $\\Delta = 0$, the quadratic has a single repeated root $r = -\\frac{b}{2a}$, and the expression factors as $a(x - r)^2$.

If $a > 0$: the expression is positive everywhere except at $x = r$, where it is zero. The inequality $ax^2 + bx + c > 0$ is satisfied by all $x \\neq r$, and the solution is $(-\\infty, r) \\cup (r, \\infty)$. The non-strict version $ax^2 + bx + c \\geq 0$ is satisfied by every real number: $(-\\infty, \\infty)$.

@academic[pitfall,aside:true,width:35%:Missing the root in a non-strict inequality
Reading $(x - 2)^2 \\leq 0$ as "a square is never negative, so no solution" drops the equality. Since $x^2 - 4x + 4 = (x - 2)^2$ equals $0$ at $x = 2$, the solution is the single point $x = 2$.
[Read more](!#pitfall-missing-the-root-in-a-non-strict-inequality)]@

If $a < 0$: the expression is negative everywhere except at $x = r$, where it is zero. The inequality $ax^2 + bx + c < 0$ is satisfied by all $x \\neq r$, and the non-strict version $ax^2 + bx + c \\leq 0$ holds for all real $x$. The inequality $ax^2 + bx + c > 0$ has no solution — a negative times a non-negative square is never positive.

@academic[example:Example
Consider $x^2 - 6x + 9 > 0$. The discriminant is $36 - 36 = 0$, and the expression factors as $(x - 3)^2$. This is positive for all $x \\neq 3$ and zero at $x = 3$. The solution is $(-\\infty, 3) \\cup (3, \\infty)$, the entire real line minus one point.]@


The same perfect square settles questions that do not look like inequalities at first. When an expression can be rewritten as a constant minus a square, $k - (x - r)^2$, it can never be larger than $k$, because the square is never negative, and it equals $k$ only at $x = r$. The claim that $k$ is the largest value is then just the inequality $(x - r)^2 \\geq 0$, the $\\Delta = 0$ case of this section with $a > 0$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Solving When the Discriminant Is Negative`,
    content: `

If $a > 0$: the expression is positive everywhere. The inequality $ax^2 + bx + c > 0$ (or $\\geq 0$) is satisfied by every real number, and the solution is $(-\\infty, \\infty)$. The inequality $ax^2 + bx + c < 0$ (or $\\leq 0$) has no solution.

If $a < 0$: the expression is negative everywhere. The inequality $ax^2 + bx + c < 0$ (or $\\leq 0$) holds for all $x$, and $ax^2 + bx + c > 0$ (or $\\geq 0$) has no solution.

@academic[pitfall,aside:true,width:35%:Reading no roots as no solution
Concluding from $\\Delta = 4 - 20 = -16$ that $x^2 + 2x + 5 > 0$ has no solution answers the equation, not the inequality. With $a = 1 > 0$ the expression is always positive, so every real $x$ is a solution.
[Read more](!#pitfall-reading-no-roots-as-no-solution)]@

@academic[example:Example
The equation $x^2 + x + 1 = 0$ has $\\Delta = 1 - 4 = -3 < 0$, and since $a = 1 > 0$, the expression $x^2 + x + 1$ is positive for every real $x$. The inequality $x^2 + x + 1 > 0$ is universally true. The inequality $x^2 + x + 1 < 0$ is universally false.]@

No sign chart is needed in this case. The absence of real roots means no critical points exist, so there is only one interval — the entire number line — and its sign is determined by $a$.


The reasoning also runs backwards. If a quadratic with $a > 0$ is known to be non-negative for every real $x$, it cannot have two distinct real roots, because it would be negative between them, so its discriminant must satisfy $\\Delta \\leq 0$. A statement about the sign of an expression at every point then becomes a single inequality between its coefficients, with no $x$ left in it.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Sign Chart Method`,
    content: `The sign chart provides a systematic alternative to reasoning from the parabola's shape. It works by tracking the sign of each linear factor across the intervals created by the roots.

For the inequality $(x - 1)(x - 4) > 0$, the roots are $r_1 = 1$ and $r_2 = 4$, creating three intervals. In the interval $(-\\infty, 1)$, both factors $x - 1$ and $x - 4$ are negative, so their product is positive. In $(1, 4)$, the factor $x - 1$ is positive while $x - 4$ is negative, so the product is negative. In $(4, \\infty)$, both factors are positive, so the product is positive. The sign chart summarizes this:

@academic[formula_callout:Sign Chart Method
$$\\begin{array}{c|ccc} & x < 1 & 1 < x < 4 & x > 4 \\\\ \\hline (x-1) & - & + & + \\\\ (x-4) & - & - & + \\\\ \\hline \\text{product} & + & - & + \\end{array}$$]@

@academic[pitfall,aside:true,width:35%:Setting each factor positive
Solving $(x + 2)(x - 3) > 0$ as $x + 2 > 0$ or $x - 3 > 0$ gives $x > -2$, which includes $x = 0$, where the product is $-6$. The product is positive when both factors share a sign: $x < -2$ or $x > 3$.
[Read more](!#pitfall-setting-each-factor-positive)]@

The solution to the $> 0$ inequality consists of the intervals where the product is positive: $(-\\infty, 1) \\cup (4, \\infty)$.`,
    afterProcedure: `When the quadratic does not factor neatly, the roots from the quadratic formula serve the same purpose. The sign chart does not require integer or rational roots — any pair of real numbers works as boundary points. The method fails only when no real roots exist ($\\Delta < 0$), in which case the sign is constant and no chart is needed.

To solve your own quadratic inequality with each step shown, use the [quadratic inequality solver](!/algebra/calculators/inequalities/quadratic).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Connection to the Parabola`,
    content: `The inequality $ax^2 + bx + c > 0$ asks a geometric question: where does the parabola $y = ax^2 + bx + c$ lie above the $x$-axis? The inequality $ax^2 + bx + c < 0$ asks where it lies below.

When $a > 0$, the parabola opens upward. It dips below the axis between its roots (if they exist) and rises above the axis outside them. The $> 0$ inequality selects the outer regions; the $< 0$ inequality selects the inner region.

When $a < 0$, the parabola opens downward. It rises above the axis between its roots and falls below outside. The $> 0$ inequality selects the inner region; the $< 0$ inequality selects the outer regions.

This geometric reading makes the sign chart unnecessary for many students — once the roots and the direction of opening are identified, the solution is visible from the shape of the curve. The sign chart is the algebraic encoding of the same information, and either approach yields identical results.

The vertex of the parabola, located at $x = -\\frac{b}{2a}$, is the point of maximum depth below the axis (when $a > 0$ and the parabola crosses the axis) or maximum height above it (when $a < 0$). Its position does not directly affect the solution set of the inequality, but it determines how far the parabola penetrates into the region of the opposite sign.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Reducible Inequalities`,
    content: `Certain inequalities of degree higher than two can be reduced to quadratic inequalities through substitution, following the same strategy used for [reducible equations](!/algebra/equations/quadratic).

@academic[example:Example
The bi-quadratic inequality $x^4 - 5x^2 + 4 > 0$ becomes $u^2 - 5u + 4 > 0$ with the substitution $u = x^2$. The quadratic factors as $(u - 1)(u - 4) > 0$, which is satisfied when $u < 1$ or $u > 4$. Back-substituting: $x^2 < 1$ gives $-1 < x < 1$, and $x^2 > 4$ gives $x < -2$ or $x > 2$. The complete solution is $(-\\infty, -2) \\cup (-1, 1) \\cup (2, \\infty)$.]@

@academic[pitfall,aside:true,width:35%:Taking only the positive square root
Turning $x^2 > 9$ into $x > 3$ loses half the answer: $x = -4$ also works, since $(-4)^2 = 16 > 9$. The solution is $x < -3$ or $x > 3$.
[Read more](!#pitfall-taking-only-the-positive-square-root)]@

The back-substitution step requires care. The condition $u = x^2$ forces $u \\geq 0$, so any solution for $u$ that is negative produces no real values of $x$. Additionally, each positive value of $u$ splits into two symmetric values $x = \\pm\\sqrt{u}$, potentially doubling the number of boundary points on the $x$-axis.

The substitution pattern extends to any inequality of the form $a[f(x)]^2 + b[f(x)] + c > 0$. Setting $u = f(x)$ reduces it to a quadratic inequality in $u$, and the solution in $u$ is translated back through the function $f$ — subject to whatever domain and range constraints $f$ imposes.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Summary of Quadratic Inequality Cases`,
    content: `All quadratic inequalities reduce to one of three structural cases determined by the discriminant $\\Delta$. The table below collects each case with the resulting sign pattern of the expression and the solutions to the strict $> 0$ and $< 0$ inequalities, assuming $a > 0$. For $a < 0$, the $> 0$ and $< 0$ solutions swap. For non-strict inequalities ($\\geq 0$ or $\\leq 0$), include the roots where the expression equals zero.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for most wrong answers to quadratic inequalities. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Three of the slips carry a habit from equations over to inequalities: taking a single square root, setting each factor positive on its own, and reading no roots as no solution. The other two lose the direction or the equality part of the sign. A single test value catches every one of them, as the checks show, and a quick sketch of the parabola, with its roots and the way it opens, explains the right answer.`,
    link: '',
  },
};


const introContent = {
  id: 'intro',
  title: `Where the Parabola Meets the Number Line`,
  content: `A quadratic inequality asks not where a parabola crosses the horizontal axis, but where it lies above or below it. The roots of the corresponding quadratic equation mark the boundaries, the leading coefficient determines which way the parabola opens, and the discriminant decides whether there are two boundaries, one, or none. The solution is always readable from the shape of the parabola, and the sign chart formalizes that reading into a systematic procedure.`,
};

// FAQ pass 2026-10-31: kept the three discriminant questions. Added the
// a > 0, discriminant <= 0 test for a never-negative quadratic (the "runs
// backwards" paragraph under the negative-discriminant section), the largest
// rectangle for a fixed perimeter (fact box, zero-discriminant section) and
// setting each factor positive (pitfall under "Sign Chart Method").
const faqQuestions = {
  obj1: {
    question: "Why is the solution to $x^2 - 6x + 9 > 0$ everything except one point?",
    answer: "Because the expression factors as $(x - 3)^2$, which is positive everywhere except at $x = 3$, where it equals zero. Zero fails a strict inequality, so that single point drops out and the answer is $(-\\infty, 3) \\cup (3, \\infty)$. Switch to $\\geq 0$ and the point returns, making the solution every real number.",
    sectionId: "4"
  },
  obj2: {
    question: "Can a quadratic inequality have no solution at all?",
    answer: "Yes, whenever the direction contradicts the sign the expression always has. With $\\Delta < 0$ and $a > 0$ the expression is positive everywhere, so $ax^2 + bx + c < 0$ is satisfied by nothing. The same happens at a double root: with $a < 0$, the expression is never positive, so $> 0$ has no solution.",
    sectionId: "5"
  },
  obj3: {
    question: "If a quadratic has no real roots, do you still need a sign chart?",
    answer: "No. Real roots are what carve the number line into intervals, so without them there is a single interval, the whole line, and one sign to determine. That sign is the sign of the leading coefficient $a$. Evaluate the discriminant, check $a$, and the answer is either all reals or nothing at all.",
    sectionId: "5"
  },
  obj4: {
    question: "How can you tell that a quadratic is never negative?",
    answer: "Check two numbers: $ax^2 + bx + c \\geq 0$ for every real $x$ exactly when $a > 0$ and $\\Delta = b^2 - 4ac \\leq 0$. With two distinct real roots the expression would dip below zero between them, so $\\Delta$ cannot be positive, and with $a < 0$ it is negative far from the vertex. For example, $x^2 + 2x + 5$ has $a = 1$ and $\\Delta = -16$, and indeed it equals $(x + 1)^2 + 4$.",
    sectionId: "5"
  },
  obj5: {
    question: "Why does a square have the largest area of any rectangle with the same perimeter?",
    answer: "Because the shortfall is a perfect square. With perimeter $20$ and one side $x$, the other side is $10 - x$, and $25 - x(10 - x) = x^2 - 10x + 25 = (x - 5)^2 \\geq 0$. So no such rectangle has area above $25$, and only $x = 5$, the $5 \\times 5$ square, reaches it. Any perimeter $P$ works the same way, with $\\frac{P}{4}$ in place of $5$.",
    sectionId: "4"
  },
  obj6: {
    question: "Can you solve $(x + 2)(x - 3) > 0$ by making each factor positive?",
    answer: "No. A product is positive when both factors share a sign, not when either one is positive. Setting $x + 2 > 0$ or $x - 3 > 0$ gives $x > -2$, which includes $x = 0$, where the product is $(2)(-3) = -6$. Both factors are positive for $x > 3$ and both negative for $x < -2$, so the solution is $(-\\infty, -2) \\cup (3, \\infty)$.",
    sectionId: "6"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Quadratic Inequalities",
    "description": "Master quadratic inequalities: discriminant cases, sign chart method, parabola interpretation, solving with two roots, one root, or no real roots, and reducible bi-quadratic inequalities.",
    "url": "https://www.learnmathclass.com/algebra/inequalities/quadratic",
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
      "name": "Quadratic Inequalities"
    },
    "teaches": [
      "Standard form ax² + bx + c > 0",
      "Discriminant determines solution structure",
      "Sign chart method for factored forms",
      "Parabola above/below x-axis interpretation",
      "Two roots, one root, and no roots cases",
      "Reducible bi-quadratic inequalities"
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
        "name": "Quadratic Inequalities",
        "item": "https://www.learnmathclass.com/algebra/inequalities/quadratic"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpQuadBelowLine = { kind: 'pieces', svgTitle: 'x^2 < 3x + 10: the parabola is below the line for -2 < x < 5', xRange: [-4, 7], yRange: [-4, 36], yStep: 4,
    pieces: [
      { fn: (x) => x * x, from: -4, to: 7, ends: [null, null], color: 'f', label: { text: 'y = x²', x: -3.6, y: 13, pos: 'e' } },
      { fn: (x) => 3 * x + 10, from: -4, to: 7, ends: [null, null], color: 'g', label: { text: 'y = 3x + 10', x: 3.2, y: 19.6, pos: 'w' } },
    ],
    points: [{ x: -2, y: 4 }, { x: 5, y: 25 }],
    notes: [{ x: -3.9, y: 32, text: 'x² below the line: −2 < x < 5', pos: 'e', color: 'r' }],
    caption: 'x² < 3x + 10, or x² − 3x − 10 < 0: solution −2 < x < 5' };
  const fpQuadTouch = { kind: 'pieces', svgTitle: '(x - 2)^2 > 0 for every x except 2', xRange: [-1, 5], yRange: [-2, 9],
    pieces: [
      { fn: (x) => (x - 2) ** 2, from: -1, to: 2, ends: [null, 'open'], color: 'f', label: { text: '(x − 2)²', x: 0.6, y: 2.0, pos: 'w' } },
      { fn: (x) => (x - 2) ** 2, from: 2, to: 5, ends: ['open', null], color: 'f' },
    ],
    notes: [{ x: 0.1, y: 8, text: '> 0: every x except 2', pos: 'e', color: 'r' }, { x: 0.1, y: 6.8, text: '≥ 0: every real x', pos: 'e', color: 'g' }],
    caption: 'Δ = 0: touches the axis once, positive everywhere else' };
  const fpBiquadIneq = { kind: 'pieces', svgTitle: 'x^4 - 5x^2 + 4 > 0 on three pieces', xRange: [-2.8, 2.8], yRange: [-3, 10],
    pieces: [{ fn: (x) => x ** 4 - 5 * x * x + 4, from: -2.8, to: 2.8, ends: [null, null], color: 'f' }],
    points: [{ x: -2, y: 0 }, { x: -1, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }],
    notes: [{ x: -2.2, y: 9, text: 'u = x²: (u − 1)(u − 4) > 0, so u < 1 or u > 4', pos: 'e', color: 'g' },
      { x: -2.2, y: 7.2, text: 'solution x < −2, −1 < x < 1, x > 2', pos: 'e', color: 'r' }],
    caption: 'x⁴ − 5x² + 4 > 0 on three pieces, found through u = x²' };

  // Concept introduction figures (section 1), one running instance: x² − 3x − 10 < 0.
  const fpCiForced = { kind: 'pieces', svgTitle: 'y = x^2 - 3x - 10 opens upward and is negative only between -2 and 5', xRange: [-4, 7], yRange: [-14, 20], yStep: 4,
    pieces: [
      { fn: (x) => x * x - 3 * x - 10, from: -4, to: 7, ends: [null, null], color: 'f', label: { text: 'y = x² − 3x − 10', x: 3.3, y: 12, pos: 'w' } },
    ],
    points: [{ x: -2, y: 0 }, { x: 5, y: 0 }],
    notes: [{ x: 1.5, y: -3.5, text: 'below 0 only here', pos: 's', color: 'r' }],
    caption: 'a = 1 > 0: opens upward, so negative only between the roots' };
  const fpCiSet = { kind: 'domainOpen', svgTitle: 'The solution set of x^2 < 3x + 10 is (-2, 5)', range: [-4, 7],
    rows: [
      { label: 'x² − 3x − 10 < 0', color: 'f', segs: [[-2, 5, true, true]], tag: { text: '(−2, 5)', x: 6 } },
    ],
    caption: 'One interval; −2 and 5 left out because the inequality is strict' };
  const fpCiCases = { kind: 'domainOpen', svgTitle: 'Same roots, opposite a: one interval or two rays', range: [-4, 7],
    rows: [
      { label: 'x² − 3x − 10 < 0   (a = 1)', color: 'f', segs: [[-2, 5, true, true]], tag: { text: '(−2, 5)', x: 6 } },
      { label: '−x² + 3x + 10 < 0   (a = −1)', color: 'r', segs: [[null, -2, false, true], [5, null, true]], tag: { text: '(−∞, −2) ∪ (5, ∞)', x: 4.4 } },
    ],
    caption: 'Same roots; the sign of a decides inside or outside' };

  const conceptIntroFigures = {
    forced: renderFunctionPlotV4(fpCiForced),
    set: renderFunctionPlotV2(fpCiSet),
    cases: renderFunctionPlotV2(fpCiCases),
    raceTable: ciRaceTable,
    factorTable: ciFactorTable,
  };

  const demoUnits = {
    positive: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['quad-two'],
      caption: '&#916; &gt; 0: the parabola dips between its two roots',
      text: 'With two roots the parabola crosses the axis twice and lies below it exactly between the crossings, so ax&#178; + bx + c &lt; 0 holds on (&#8722;2, 3) and the reverse inequality holds on the two outer rays. The leading coefficient decides which of the two patterns applies. Flip a and watch the shading invert on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    negative: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['quad-none'],
      caption: '&#916; &lt; 0: x&#178; + 4 never reaches the axis',
      text: 'The parabola floats above the axis, never touching it, so x&#178; + 4 is positive for every real x: the inequality x&#178; + 4 &lt; 0 has no solution at all, and x&#178; + 4 &gt; 0 has every real number. With no roots there are no boundaries and the sign is constant. See the empty solution set on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    belowLine: demoUnitFrame({
      svg: renderFunctionPlotV4(fpQuadBelowLine),
      caption: 'Before and after standard form',
      text: 'The section\'s x&#178; &lt; 3x + 10, with each side drawn as its own graph. The parabola dips below the line between their crossings at x = &#8722;2 and x = 5, so that stretch is the solution. Moving everything to one side gives x&#178; &#8722; 3x &#8722; 10 &lt; 0, whose roots are the same &#8722;2 and 5: rewriting in standard form changes how the question looks, not its answer.',
    }),
    touch: demoUnitFrame({
      svg: renderFunctionPlotV4(fpQuadTouch),
      caption: 'A single root that never changes the sign',
      text: 'With &#916; = 0 the quadratic is a perfect square, here (x &#8722; 2)&#178;. It touches the axis at x = 2 and is positive everywhere else. So (x &#8722; 2)&#178; &gt; 0 holds for every x except 2 (the open circle), &#8805; 0 holds for every real number, &lt; 0 never holds, and &#8804; 0 holds only at x = 2.',
    }),
    biquad: demoUnitFrame({
      svg: renderFunctionPlotV4(fpBiquadIneq),
      caption: 'A quartic inequality solved as a quadratic',
      text: 'The section\'s x&#8308; &#8722; 5x&#178; + 4 &gt; 0. With u = x&#178; it becomes (u &#8722; 1)(u &#8722; 4) &gt; 0, true for u &lt; 1 or u &gt; 4. Back in x, u &lt; 1 is &#8722;1 &lt; x &lt; 1 and u &gt; 4 is x &lt; &#8722;2 or x &gt; 2: exactly the three stretches where the curve is above the axis, with the four boundaries &#177;1 and &#177;2 excluded.',
    }),
  };

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-by-1-without-flipping-the-sign', name: `Multiplying by -1 without flipping the sign`, errorAt: 1,
        what: `The leading coefficient is negative, and the inequality is multiplied by $-1$ to make it positive, which makes factoring easier. Every term changes sign, but the inequality sign is left as it was.`,
        wrong: [`$$-x^2 + x + 6 > 0$$`, `$$\\implies x^2 - x - 6 > 0$$`, `$$\\implies (x + 2)(x - 3) > 0$$`, `$$\\implies x < -2 \\text{ or } x > 3$$`],
        right: [`$$-x^2 + x + 6 > 0$$`, `Multiplying both sides by a negative number reverses the inequality.`, `$$\\implies x^2 - x - 6 < 0$$`, `$$\\implies (x + 2)(x - 3) < 0$$`, `$$\\implies -2 < x < 3$$`],
        why: `Multiplying by $-1$ feels like tidying up the expression, and the inequality sign is forgotten as part of the same operation.`,
        check: `Test one value. $x = 0$ gives $-0 + 0 + 6 = 6 > 0$, so $0$ must be in the answer; it lies in $-2 < x < 3$ but not in the wrong answer. The shape agrees: with $a = -1 < 0$ the parabola opens downward and is positive between its roots.` },
      { id: 'missing-the-root-in-a-non-strict-inequality', name: `Missing the root in a non-strict inequality`, errorAt: 2,
        what: `When $\\Delta = 0$, the expression is a multiple of a perfect square, and the inequality includes equality. The square is treated as if it could only be positive or negative, and the point where it equals zero is lost.`,
        wrong: [`$$x^2 - 4x + 4 \\leq 0$$`, `$$\\implies (x - 2)^2 \\leq 0$$`, `And since a square is never negative, the inequality is declared to have no solution.`],
        right: [`$$x^2 - 4x + 4 \\leq 0$$`, `$$\\implies (x - 2)^2 \\leq 0$$`, `$(x - 2)^2 \\leq 0$ means $(x - 2)^2 < 0$ or $(x - 2)^2 = 0$. The first never happens; the second happens at $x = 2$. The solution is the single point $x = 2$.`],
        why: `The familiar fact that a square is never negative answers the strict question $< 0$, and the "or equal" part of $\\leq$ gets dropped.`,
        check: `Substitute the repeated root. $x = 2$ gives $4 - 8 + 4 = 0$, and $0 \\leq 0$ is true, so the solution set cannot be empty.` },
      { id: 'reading-no-roots-as-no-solution', name: `Reading no roots as no solution`, errorAt: 1,
        what: `The discriminant is negative, so the corresponding equation has no real roots, and that verdict is carried over to the inequality.`,
        wrong: [`$$x^2 + 2x + 5 > 0, \\quad \\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0$$`, `So the inequality is declared to have no solution.`],
        right: [`$$x^2 + 2x + 5 > 0, \\quad \\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16 < 0$$`, `With $\\Delta < 0$ the expression never changes sign, and its sign is the sign of $a$. Here $a = 1 > 0$, so $x^2 + 2x + 5 > 0$ for every real $x$. The solution is $(-\\infty, \\infty)$.`],
        why: `For equations, a negative discriminant does mean no real solutions, and the same verdict is applied out of habit. An inequality asks about the sign of the expression, not about where it equals zero.`,
        check: `Substitute any value. $x = 0$ gives $5 > 0$, so the solution set is not empty. Completing the square shows why it holds everywhere: $x^2 + 2x + 5 = (x + 1)^2 + 4 \\geq 4$.` },
      { id: 'setting-each-factor-positive', name: `Setting each factor positive`, errorAt: 1,
        what: `After factoring, the inequality $(x - r_1)(x - r_2) > 0$ is solved like an equation, by applying the condition to each factor separately.`,
        wrong: [`$$(x + 2)(x - 3) > 0$$`, `$$\\implies x + 2 > 0 \\text{ or } x - 3 > 0$$`, `$$\\implies x > -2$$`],
        right: [`$$(x + 2)(x - 3) > 0$$`, `A product of two factors is positive when both factors have the same sign. Both are positive when $x > 3$; both are negative when $x < -2$. The solution is $(-\\infty, -2) \\cup (3, \\infty)$.`],
        why: `The zero-product property, a product is zero when one factor is zero, is carried over to inequalities. There is no such rule for "greater than zero": a product is positive only when its factors share a sign, which is a condition on both factors at once.`,
        check: `Test one value from the wrong answer. $x = 0$ gives $(0 + 2)(0 - 3) = -6 < 0$. Values from the right answer, $x = -3$ and $x = 4$, give $(-1)(-6) = 6$ and $(6)(1) = 6$, both positive.` },
      { id: 'taking-only-the-positive-square-root', name: `Taking only the positive square root`, errorAt: 1,
        what: `After back-substitution, an inequality of the form $x^2 > p$ or $x^2 < p$ with $p > 0$ remains, and the square root is taken as if both sides were positive numbers.`,
        wrong: [`$$x^2 > 9$$`, `$$\\implies x > 3$$`],
        right: [`$$x^2 > 9$$`, `$x^2 > 9$ means $|x| > 3$, so $x < -3$ or $x > 3$. In the same way, $x^2 < 9$ means $|x| < 3$, that is $-3 < x < 3$.`],
        why: `Taking the square root of both sides is the step used for equations like $x^2 = 9$, where the $\\pm$ is easy to remember. In an inequality the negative side becomes a separate interval, and it is left out.`,
        check: `Test a negative value. $x = -4$ gives $(-4)^2 = 16 > 9$, so it belongs to the answer, yet $-4 > 3$ is false. The same test catches the $<$ case: $x < 3$ would include $x = -5$, where $25 < 9$ is false.` },
    ],
  };

  // Procedure pilot 2026-11-05: the sign chart method of obj6, step by step on the page's own (x - 1)(x - 4) > 0.
  const signChartProcedure = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$(x - 1)(x - 4) > 0$',
      rows: [
        { step: 'Find the roots', stepSub: 'They are the boundary points of the chart', example: '$r_1 = 1$, $r_2 = 4$' },
        { step: 'List the intervals the roots create', example: '$(-\\infty, 1)$, $(1, 4)$, $(4, \\infty)$' },
        { step: 'Find the sign of each linear factor in each interval', example: '$x - 1$: $-$, $+$, $+$ and $x - 4$: $-$, $-$, $+$' },
        { step: 'Multiply the signs to get the sign of the product', example: 'product: $+$, $-$, $+$' },
        { step: 'Keep the intervals whose sign matches the inequality', stepSub: 'For $> 0$, the intervals where the product is positive', example: '$(-\\infty, 1) \\cup (4, \\infty)$' },
      ],
    },
  };

  return {
  props: {
    pageTheorems,
    pitfallData,
    signChartProcedure,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj7Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Quadratic Inequalities: Sign Charts & Parabolas | Learn Math Class",
      description: "Master quadratic inequalities: discriminant cases, sign chart method, parabola interpretation, solving with two roots, one root, or no real roots, and reducible bi-quadratic inequalities.",
      keywords: keyWords.join(", "),
      url: "/algebra/inequalities/quadratic",
      name: "Quadratic Inequalities"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

   export default function QuadraticInequalitiesPage({ pageTheorems,  pitfallData, signChartProcedure,
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj7Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A square beats a line far out, but not in the middle.`,
        content: [
          `Compare $x^2$ with $3x + 10$. Far to the right the square wins easily, and far to the left too, because squaring makes negatives positive. Near zero the line is ahead. So $x^2 < 3x + 10$ holds somewhere in the middle — but guessing values will never say exactly where it starts and stops.`,
          ciTable('raceTable'),
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Working it out takes three moves.`,
        content: [
          `Move everything to one side, so the question becomes a sign: $x^2 - 3x - 10 < 0$. Factor it: $(x + 2)(x - 5) < 0$. A product is negative only when its two factors have opposite signs, and each factor changes sign at one point — $x + 2$ at $-2$, $x - 5$ at $5$.`,
          ciTable('factorTable'),
          `Only the middle piece gives a negative product, so the answer is $-2 < x < 5$. Check one value from inside and one from outside: at $x = 0$, $0 < 10$ is true; at $x = 6$, $36 < 28$ is false. At $x = 5$ both sides are $25$, which is not "smaller".`,
          <div key={'unit-belowLine'} dangerouslySetInnerHTML={{ __html: demoUnits.belowLine }} />,
          `Any inequality between two expressions can be read as one graph above or below another.`,
        ],
      },
      {
        id: 'forcing',
        lead: `Nothing in that answer was chosen; each part was forced.`,
        content: `The borders $-2$ and $5$ were forced by the equation $x^2 - 3x - 10 = 0$: they are its two roots, the only places the expression can change sign. Which side to keep was forced by the leading coefficient: $a = 1$ is positive, so the parabola opens upward, sits above the axis outside its roots and dips below only between them. Two roots and a sign — that is all the arithmetic was ever finding.`,
        visual: ciSvg('forced'),
        caption: `The dots are the roots $-2$ and $5$. Between them the upward parabola is below the axis: the "−" row of the table.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [quadratic inequality](!/algebra/definitions#quadratic_inequality) in one variable is an inequality that can be written in the form below — or with $<$, $\\leq$ or $\\geq$ — where $a$, $b$, $c$ are real constants and $a \\neq 0$.`,
        formula: `@academic[formula_callout:Definition and Standard Form
$$ax^2 + bx + c > 0$$]@`,
        footer: `Its equation counterpart: [quadratic equations](!/algebra/equations/quadratic).`,
      },
      {
        id: 'kind',
        lead: `A quadratic inequality is a statement about the sign of a quadratic, and its answer is a set.`,
        content: `It is not a number and not a function. It asks where a quadratic polynomial is positive or negative, and its answer collects those values — for our example, the interval $(-2, 5)$. Depending on the roots and on $a$, the answer can be one interval, two rays, a single point, every real number or none at all.`,
        visual: ciSvg('set'),
        caption: `The bar is the middle piece of the table; the open dots are the two roots, left out because $<$ is strict.`,
      },
      {
        id: 'caveat',
        lead: `Two things carry over to every quadratic inequality, and two were peculiar to this one.`,
        content: `What carries over: the borders are always the roots of the matching equation, and the sign of $a$ always decides between inside and outside. What was peculiar: the example had two different roots and an upward parabola. Turn the parabola over and the same roots give the opposite answer. With one repeated root, or none — $x^2 + 4 < 0$ has no solution at all — there are fewer borders or none, and the answer is a single point, everything or nothing.`,
        visual: ciSvg('cases'),
        caption: `The same roots $-2$ and $5$ with opposite $a$: an upward parabola keeps the inside, a downward one keeps the two outside rays.`,
      },
      {
        id: 'exit',
        content: `The rest of the page sorts quadratic inequalities by the discriminant — two roots, one root, no roots — then gives the sign chart method, the connection to the parabola, inequalities that reduce to quadratics, and a summary of every case.`,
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

    // obj2: prose + discriminant-cases comparison table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'case-graph-quadratic-discriminant-sign-grid'}
            id="quadratic-discriminant-sign-grid"
            title="Roots, intervals and sign by discriminant"
            source="/algebra/inequalities/quadratic"
            related={false}
            before={"One row per case of the discriminant, one column per sign of $a$. Switch the inequality to see which intervals are solutions; click a heading to focus a row or column."}
            after={"The discriminant fixes how many intervals there are; the sign of $a$ fixes the sign the quadratic keeps away from its roots."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
          `@academic[punchline:A quadratic can change sign only at a real root, and the discriminant counts those roots before any testing.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-quadratic-sign'} id="quadratic-sign" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
                  <div key={'unit-positive'} dangerouslySetInnerHTML={{ __html: demoUnits.positive }} />,
          `The two-root case is the only one where the answer is a genuine interval with two endpoints.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-touch'} dangerouslySetInnerHTML={{ __html: demoUnits.touch }} />,
          `The repeated root is the only point where a strict inequality can fail.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
                  <div key={'unit-negative'} dangerouslySetInnerHTML={{ __html: demoUnits.negative }} />,
          `A negative discriminant makes the inequality trivial one way and impossible the other.`,
          <DiagramFrame
            key={'four-sides-quadratic-inequality-negative-discriminant'}
            id="quadratic-inequality-negative-discriminant"
            title="Solving When the Discriminant Is Negative"
            source="/algebra/inequalities/quadratic"
            related={false}
          >
            <SWOTAnalysisV2 data={sw_negativeDiscriminant} />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'obj6-procedure'}
            id="sign-chart-steps"
            title="The sign chart method, step by step"
            source="/algebra/inequalities/quadratic"
            before={"The same method as a list of steps, with the example beside each one."}
          >
            <Procedure data={signChartProcedure} variant="worked" />
          </DiagramFrame>,
          sectionsContent.obj6.afterProcedure,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a quadratic inequality](!/algebra/inequalities/methods/quadratic-inequalities) →@`,
        ]
    },

    // obj7: prose + parabola-direction comparison table
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'case-graph-quadratic-parabola-side-grid'}
            id="quadratic-parabola-side-grid"
            title="Above or below the axis"
            source="/algebra/inequalities/quadratic"
            related={false}
            before={"Two roots $r_1 < r_2$: one row per way the parabola opens, one column per inequality. The gold stretch of the axis is the solution."}
            after={"Opening upward puts the outside of the roots above the axis; opening downward puts the inside there."}
          >
            <CaseGraph data={caseGraphData2} variant="grid" />
          </DiagramFrame>,
          `@academic[punchline:A quadratic inequality is a question about a parabola: its roots and the way it opens decide the answer.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-biquad'} dangerouslySetInnerHTML={{ __html: demoUnits.biquad }} />,
          `Each positive value of u yields two symmetric boundaries in x.`,
          <DiagramFrame
            key={'biquad-interval-line'}
            id="biquadratic-number-line"
            title="Back-substitution on the number line"
            source="/algebra/inequalities/quadratic"
            related={false}
            before={"The two conditions that come back from $u$, each as its own set of $x$ values, and what they give together."}
          >
            <IntervalLine data={il_biquadratic} variant="compound" />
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
            key={'feature-matrix-quadratic-summary-quadratic-inequality-cases-matrix'}
            id="quadratic-summary-quadratic-inequality-cases-matrix"
            title="Summary of Quadratic Inequality Cases"
            source="/algebra/inequalities/quadratic"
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
            id="quadratic-inequality-pitfalls"
            title="Common pitfalls in quadratic inequalities"
            source="/algebra/inequalities/quadratic"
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
        title:`Quadratic Inequalities FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Quadratic Inequalities</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/inequalities/quadratic" />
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