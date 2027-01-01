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
import inequalityVisualizerDiagrams from '@/app/components/algebra/inequalities/visualizer/inequalityVisualizerDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import renderFunctionPlotV2 from '@/app/utils/illustrations/functions/graphs/functionPlot.v2'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve inequalities and write the answer. The page covers solution sets, interval notation and the number line, the properties of inequalities, compound and equivalent inequalities, sign analysis, and the methods for linear, quadratic, polynomial, rational and absolute value inequalities.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="1.1" stroke-linecap="round"/><line x1="14.0" y1="30" x2="14.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="22.666666666666664" y1="30" x2="22.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="31.333333333333332" y1="30" x2="31.333333333333332" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40.0" y1="30" x2="40.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="48.666666666666664" y1="30" x2="48.666666666666664" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="57.333333333333336" y1="30" x2="57.333333333333336" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="66.0" y1="30" x2="66.0" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="30" y1="32" x2="74" y2="32" stroke="#854F0B" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="32" r="2.6" fill="#ffffff" stroke="#854F0B" stroke-width="1.3"/><text x="30" y="22" font-family="Georgia,serif" font-size="7" fill="#042C53" text-anchor="middle">2</text><text x="40" y="54" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">x &gt; 2</text><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">answers as intervals</text></svg>`,
}

const tx_inequalitiesBeyondAlgebra = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  tree: {
    root: { name: 'Inequalities beyond algebra', sub: 'they involve transcendental functions' },
    branches: [
      { leaves: [
        { name: '[Exponential inequalities](!/algebra/powers/exponential-inequalities)', condition: 'The variable is in the exponent. A base above $1$ preserves the direction; a base between $0$ and $1$ reverses it.', example: '$2^x > 8$ gives $x > 3$' },
        { name: '[Logarithmic inequalities](!/algebra/logarithms/inequalities)', condition: 'The variable is inside a logarithm. The argument must be positive, which adds a domain restriction.', example: '$\\log_2(x - 1) < 3$ gives $x - 1 < 2^3$, with $x > 1$' },
        { name: 'Trigonometric inequalities', condition: 'The variable is inside trigonometric functions. Periodicity typically produces infinitely many disjoint solution intervals, one per period.' }
      ] }
    ]
  }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'
import ConceptCompare from '@/app/components/infographics/ConceptCompare/ConceptCompare'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import polyEqIneqNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-polynomials-equations-inequalities'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'

// CaseGraph 2026-11-12: "What happens at each kind of critical point" (grid), from the page's own text and the table it replaces. Holds functions, so it lives here, not in getStaticProps.
const caseGraphData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    grid: {
      x0: -1.8, x1: 1.8, y0: -2.4, y1: 2.4,
      axes: [
        { id: 'cp', name: 'Critical point', options: [
          { id: 'odd', label: 'numerator zero', sub: 'odd multiplicity: sign changes (crossing)' },
          { id: 'even', label: 'numerator zero', sub: 'even multiplicity: sign stays (tangent / bounce)' },
          { id: 'den', label: 'denominator zero', sub: 'discontinuity; expression undefined' } ] },
        { id: 'kind', name: 'Inequality', select: true, options: [
          { id: 'strict', label: 'Strict', sub: '$<$, $>$', sign: 1 },
          { id: 'non', label: 'Non-strict', sub: '$\\leq$, $\\geq$', sign: 1, closed: true } ] },
      ],
      layout: { rows: 'cp', cols: 'kind' },
      cells: {
        odd:  { f: (x) => x, roots: [{ x: 0, label: '' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: { strict: 'point excluded', non: 'point included' } },
        even: { f: (x) => x * x, roots: [{ x: 0, label: '' }], intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: { strict: 'point excluded', non: 'point included' } },
        den:  { f: (x) => 0.5 / x, intervals: [{ from: -Infinity, to: 0 }, { from: 0, to: Infinity }], solution: { strict: 'point excluded', non: 'point excluded' } },
      },
    },
  };
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Algebraic Inequality Types"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Canonical form","type":"text"},{"id":"c2","name":"Solution shape","type":"text"},{"id":"c3","name":"Primary technique","type":"text"}],"items":[{"id":"r1","name":"[Linear](!/algebra/inequalities/linear)","values":{"c1":"ax + b < 0 (a ≠ 0)","c2":"single ray","c3":"isolate the variable; flip direction when dividing by a negative"}},{"id":"r2","name":"[Quadratic](!/algebra/inequalities/quadratic)","values":{"c1":"ax² + bx + c < 0","c2":"interval, two rays, all reals, or empty","c3":"discriminant Δ + sign chart, or read off the parabola"}},{"id":"r3","name":"[Polynomial](!/algebra/inequalities/polynomial)","values":{"c1":"P(x) < 0, deg ≥ 3","c2":"union of intervals","c3":"sign chart on the factored form, tracking root multiplicity"}},{"id":"r4","name":"[Rational](!/algebra/inequalities/rational)","values":{"c1":"P(x) ⁄ Q(x) < 0","c2":"union of intervals, excluding zeros of Q","c3":"sign chart on the factored form; never cross-multiply"}},{"id":"r5","name":"[Absolute value](!/algebra/inequalities/absolute-value)","values":{"c1":"|f(x)| < k or |f(x)| > k","c2":"bounded interval, or two rays","c3":"convert to a compound inequality (AND for <, OR for >)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj13Table ("Absolute Value Inequalities"); converted from the table's own cells.
const fm_obj13Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Form","features":[{"id":"c1","name":"Geometric meaning","type":"text"},{"id":"c2","name":"Converts to","type":"text"},{"id":"c3","name":"Solution shape","type":"text"},{"id":"c4","name":"Example","type":"text"}],"items":[{"id":"r1","name":"|f(x)| < k (k > 0)","values":{"c1":"f(x) within k of zero","c2":"−k < f(x) < k (AND)","c3":"bounded interval","c4":"|2x − 3| < 5 → (−1, 4)"}},{"id":"r2","name":"|f(x)| > k (k > 0)","values":{"c1":"f(x) more than k from zero","c2":"f(x) < −k or f(x) > k (OR)","c3":"two disjoint rays","c4":"|x + 1| ≥ 4 → (−∞, −5] ∪ [3, ∞)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Compound Inequalities"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Type","features":[{"id":"c1","name":"Logical condition","type":"text"},{"id":"c2","name":"Set operation","type":"text"},{"id":"c3","name":"Solution shape","type":"text"},{"id":"c4","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Conjunction (AND)","values":{"c1":"both must hold","c2":"intersection","c3":"bounded interval","c4":"−3 < x < 5 → (−3, 5)"}},{"id":"r2","name":"Disjunction (OR)","values":{"c1":"at least one holds","c2":"union","c3":"two disjoint rays","c4":"x < −1 or x > 4 → (−∞, −1) ∪ (4, ∞)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Properties of Inequalities"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Operation on both sides","features":[{"id":"c1","name":"Direction","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"add or subtract any real number","values":{"c1":"preserved","c2":"always safe; behaves exactly like equations"}},{"id":"r2","name":"multiply or divide by a positive constant","values":{"c1":"preserved","c2":"behaves like equations"}},{"id":"r3","name":"multiply or divide by a negative constant","values":{"c1":"reversed","c2":"the defining rule: 3 < 5 becomes −3 > −5"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Number Line Representation"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Interval","features":[{"id":"c1","name":"Meaning","type":"text"},{"id":"c2","name":"Endpoints","type":"text"},{"id":"c3","name":"Number line","type":"text"}],"items":[{"id":"r1","name":"(a, b)","values":{"c1":"a < x < b","c2":"both excluded","c3":"open dots at a and b, shaded between"}},{"id":"r2","name":"[a, b]","values":{"c1":"a ≤ x ≤ b","c2":"both included","c3":"solid dots at a and b, shaded between"}},{"id":"r3","name":"[a, b)","values":{"c1":"a ≤ x < b","c2":"a included, b excluded","c3":"solid dot at a, open dot at b"}},{"id":"r4","name":"(a, b]","values":{"c1":"a < x ≤ b","c2":"a excluded, b included","c3":"open dot at a, solid dot at b"}},{"id":"r5","name":"(a, ∞)","values":{"c1":"x > a","c2":"a excluded; ∞ never bracketed","c3":"open dot at a, shading extends right"}},{"id":"r6","name":"(−∞, a]","values":{"c1":"x ≤ a","c2":"a included; −∞ never bracketed","c3":"solid dot at a, shading extends left"}},{"id":"r7","name":"(−∞, ∞)","values":{"c1":"all real numbers","c2":"no endpoints","c3":"entire line shaded"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a compound inequality", href: "/algebra/inequalities/methods/compound-inequalities", desc: "\"And\" keeps the overlap, \"or\" keeps both pieces; a three-part inequality is solved all at once.", level: "composite", here: "#6" },
      { skill: "Solve a linear inequality", href: "/algebra/inequalities/methods/linear-inequalities", desc: "Solve like an equation, but flip the sign when multiplying or dividing by a negative.", level: "composite", here: "#9" },
      { skill: "Solve a quadratic inequality", href: "/algebra/inequalities/methods/quadratic-inequalities", desc: "Find the roots, then read the sign from the parabola or a sign chart.", level: "composite", here: "#10" },
      { skill: "Solve a polynomial inequality", href: "/algebra/inequalities/methods/polynomial-inequalities", desc: "Factor, mark the roots, use a sign chart; even multiplicities do not change the sign.", level: "composite", here: "#11" },
      { skill: "Solve a rational inequality", href: "/algebra/inequalities/methods/rational-inequalities", desc: "Compare with zero, combine into one fraction, sign-chart the zeros of top and bottom.", level: "composite", here: "#12" },
      { skill: "Solve an absolute value inequality", href: "/algebra/inequalities/methods/absolute-value-inequalities", desc: "Less than: one three-part inequality. Greater than: two pieces joined by or.", level: "composite", here: "#13" },
      { skill: "Choose the right method for an inequality", href: "/algebra/inequalities/methods/which-inequality-method", desc: "A decision tree from the shape of the inequality to the method that solves it.", level: "strategy", here: "#15" },
    ] },
    { title: "More inequality methods", items: [
      { skill: "Write a solution in interval notation", href: "/algebra/inequalities/methods#interval-notation", desc: "An inequality solution to be written as a set: $x > 2$, $-1 \\le x < 4$, $x \\le 0$ or $x > 3$.", level: "atomic" },
      { skill: "Multiply or divide an inequality by a negative number", href: "/algebra/inequalities/methods#flip-sign-rule", desc: "The unknown has a negative coefficient that must be divided away: $-2x \\le 6$, $-\\frac{x}{3} > 1$.", level: "atomic" },
    ] },
    { title: "Algebra methods", items: [
      { skill: "Solve an exponential inequality", href: "/algebra/methods/exponential-inequalities", desc: "Match bases and compare exponents; flip the sign when the base is between 0 and 1.", level: "composite" },
      { skill: "Solve a logarithmic inequality", href: "/algebra/methods/logarithmic-inequalities", desc: "Remove the logs keeping or flipping the direction by the base, then intersect with the domain.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/inequalities/methods", label: "All inequality methods" },
};

// ConceptCompare (table) 2026-11-15: replaces the table obj1Table (the four inequality symbols); every cell taken from the table.
const inequalitySymbolsTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' }
const inequalitySymbolsCompare = {
  concepts: [
    { id: 'lt', name: '$<$', values: { meaning: 'strictly less than', strict: 'strict', end: 'excluded — open dot, parenthesis' } },
    { id: 'gt', name: '$>$', values: { meaning: 'strictly greater than', strict: 'strict', end: 'excluded — open dot, parenthesis' } },
    { id: 'le', name: '$\\leq$', values: { meaning: 'less than or equal to', strict: 'non-strict', end: 'included — solid dot, bracket' } },
    { id: 'ge', name: '$\\geq$', values: { meaning: 'greater than or equal to', strict: 'non-strict', end: 'included — solid dot, bracket' } },
  ],
  aspects: [
    { id: 'meaning', label: 'Meaning' },
    { id: 'strict', label: 'Strictness' },
    { id: 'end', label: 'Endpoint behavior' },
  ],
  aspectsLabel: 'Symbol',
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/inequalities')
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/algebra/inequalities')
const keyWords = [
  "inequalities",
  "solving inequalities",
  "inequality symbols",
  "interval notation",
  "compound inequalities",
  "sign analysis",
  "linear inequalities",
  "quadratic inequalities",
  "polynomial inequalities",
  "rational inequalities",
  "absolute value inequalities",
  "solution set",
  "number line graph inequality",
  "inequality properties"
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

// obj1 — aggregation (reference): the four inequality symbols
const obj1Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Symbol</th>
      <th style="${tableHeaders.aggregation}">Meaning</th>
      <th style="${tableHeaders.aggregation}">Strictness</th>
      <th style="${tableHeaders.aggregation}">Endpoint behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center; font-size: 18px;">&lt;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly less than</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strict</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">excluded — open dot, parenthesis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center; font-size: 18px;">&gt;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly greater than</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strict</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">excluded — open dot, parenthesis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center; font-size: 18px;">≤</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">less than or equal to</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">non-strict</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">included — solid dot, bracket</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center; font-size: 18px;">≥</td>
      <td style="padding: 12px 15px; color: #34495e;">greater than or equal to</td>
      <td style="padding: 12px 15px; color: #34495e;">non-strict</td>
      <td style="padding: 12px 15px; color: #34495e;">included — solid dot, bracket</td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1) — template E, widening. Running instance:
// (x + 2)(x − 3) < 0, the inequality tool's quad-two state. Old obj1 text is
// kept in sectionsContent.obj1, unused; obj1Table is kept as is in the caveat.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center; white-space: nowrap;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciValuesTable = ciTableOpen(['x', '(x + 2)(x − 3)', 'negative?']) +
  ciRow(['−3', '6', 'no']) +
  ciRow(['−2', '0', 'no — zero: a border'], { shade: true, color: '#B45309' }) +
  ciRow(['−1', '−4', 'yes'], { color: '#2563EB' }) +
  ciRow(['0', '−6', 'yes'], { shade: true, color: '#2563EB' }) +
  ciRow(['1', '−6', 'yes'], { color: '#2563EB' }) +
  ciRow(['2', '−4', 'yes'], { shade: true, color: '#2563EB' }) +
  ciRow(['3', '0', 'no — zero: a border'], { color: '#B45309' }) +
  ciRow(['4', '6', 'no'], { shade: true, last: true }) +
  '</tbody></table>'
const ciPiecesTable = ciTableOpen(['piece of the line', 'test value', '(x + 2)(x − 3)', 'negative?']) +
  ciRow(['left of −2', '−3', '6', 'no']) +
  ciRow(['between −2 and 3', '0', '−6', 'yes'], { shade: true, color: '#2563EB' }) +
  ciRow(['right of 3', '4', '6', 'no'], { last: true }) +
  '</tbody></table>'

// obj4 — aggregation (reference): interval notation + number line representation (merged from obj3 + obj4)
const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Interval</th>
      <th style="${tableHeaders.aggregation}">Meaning</th>
      <th style="${tableHeaders.aggregation}">Endpoints</th>
      <th style="${tableHeaders.aggregation}">Number line</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; x &lt; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both excluded</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">open dots at a and b, shaded between</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">[a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≤ x ≤ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both included</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solid dots at a and b, shaded between</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">[a, b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≤ x &lt; b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a included, b excluded</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solid dot at a, open dot at b</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a &lt; x ≤ b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a excluded, b included</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">open dot at a, solid dot at b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(a, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x &gt; a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a excluded; ∞ never bracketed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">open dot at a, shading extends right</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(−∞, a]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x ≤ a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a included; −∞ never bracketed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solid dot at a, shading extends left</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(−∞, ∞)</td>
      <td style="padding: 12px 15px; color: #34495e;">all real numbers</td>
      <td style="padding: 12px 15px; color: #34495e;">no endpoints</td>
      <td style="padding: 12px 15px; color: #34495e;">entire line shaded</td>
    </tr>
  </tbody>
</table>
`

// obj5 — aggregation (reference): properties of inequalities
const obj5Table = `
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

// obj6 — comparison: AND vs OR
const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Type</th>
      <th style="${tableHeaders.comparison}">Logical condition</th>
      <th style="${tableHeaders.comparison}">Set operation</th>
      <th style="${tableHeaders.comparison}">Solution shape</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Conjunction (AND)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both must hold</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">intersection</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bounded interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−3 &lt; x &lt; 5 → (−3, 5)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Disjunction (OR)</td>
      <td style="padding: 12px 15px; color: #34495e;">at least one holds</td>
      <td style="padding: 12px 15px; color: #34495e;">union</td>
      <td style="padding: 12px 15px; color: #34495e;">two disjoint rays</td>
      <td style="padding: 12px 15px; color: #34495e;">x &lt; −1 or x &gt; 4 → (−∞, −1) ∪ (4, ∞)</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation (reference): critical points, sign behavior, inclusion under strict/non-strict
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Critical point</th>
      <th style="${tableHeaders.aggregation}">Sign behavior</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Strict (&lt;, &gt;)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Non-strict (≤, ≥)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">numerator zero, odd multiplicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign changes (crossing)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">numerator zero, even multiplicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign stays (tangent / bounce)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">denominator zero</td>
      <td style="padding: 12px 15px; color: #34495e;">discontinuity; expression undefined</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
    </tr>
  </tbody>
</table>
`

// obj13 — comparison: absolute value < vs >
const obj13Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Form</th>
      <th style="${tableHeaders.comparison}">Geometric meaning</th>
      <th style="${tableHeaders.comparison}">Converts to</th>
      <th style="${tableHeaders.comparison}">Solution shape</th>
      <th style="${tableHeaders.comparison}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">|f(x)| &lt; k&nbsp;&nbsp;(k &gt; 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) within k of zero</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−k &lt; f(x) &lt; k&nbsp;&nbsp;(AND)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bounded interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">|2x − 3| &lt; 5 → (−1, 4)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">|f(x)| &gt; k&nbsp;&nbsp;(k &gt; 0)</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) more than k from zero</td>
      <td style="padding: 12px 15px; color: #34495e;">f(x) &lt; −k or f(x) &gt; k&nbsp;&nbsp;(OR)</td>
      <td style="padding: 12px 15px; color: #34495e;">two disjoint rays</td>
      <td style="padding: 12px 15px; color: #34495e;">|x + 1| ≥ 4 → (−∞, −5] ∪ [3, ∞)</td>
    </tr>
  </tbody>
</table>
`

// obj15 — summary: capstone of the five algebraic inequality types
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Type</th>
      <th style="${tableHeaders.summary}">Canonical form</th>
      <th style="${tableHeaders.summary}">Solution shape</th>
      <th style="${tableHeaders.summary}">Primary technique</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/inequalities/linear" style="${linkStyle}">Linear</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax + b &lt; 0&nbsp;&nbsp;(a ≠ 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single ray</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">isolate the variable; flip direction when dividing by a negative</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/inequalities/quadratic" style="${linkStyle}">Quadratic</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ax² + bx + c &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">interval, two rays, all reals, or empty</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">discriminant Δ + sign chart, or read off the parabola</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/inequalities/polynomial" style="${linkStyle}">Polynomial</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(x) &lt; 0,&nbsp;&nbsp;deg ≥ 3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">union of intervals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign chart on the factored form, tracking root multiplicity</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/inequalities/rational" style="${linkStyle}">Rational</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(x) ⁄ Q(x) &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">union of intervals, excluding zeros of Q</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign chart on the factored form; never cross-multiply</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/algebra/inequalities/absolute-value" style="${linkStyle}">Absolute value</a></td>
      <td style="padding: 12px 15px; color: #34495e;">|f(x)| &lt; k&nbsp;&nbsp;or&nbsp;&nbsp;|f(x)| &gt; k</td>
      <td style="padding: 12px 15px; color: #34495e;">bounded interval, or two rays</td>
      <td style="padding: 12px 15px; color: #34495e;">convert to a compound inequality (AND for &lt;, OR for &gt;)</td>
    </tr>
  </tbody>
</table>
`

 
const sectionsContent = {
  
obj0: {
  title: `Key Terms`,
  content: `
## Core Concepts
 
- [Inequality](!/algebra/definitions#inequality) — a comparison using $<$, $>$, $\\leq$, or $\\geq$; solution is typically an interval
- [Interval Notation](!/algebra/definitions#interval_notation) — parentheses for excluded endpoints, brackets for included, $\\infty$ always parenthesized
- [Compound Inequality](!/algebra/definitions#compound_inequality) — two inequalities joined by AND (intersection) or OR (union)
 
## Methods
 
- [Sign Analysis](!/algebra/definitions#sign_analysis) — partition the number line at roots and undefined points, test each interval
- [Critical Point](!/algebra/definitions#critical_point) — a value where the expression equals zero or is undefined
 
## Inequality Types
 
- [Linear Inequality](!/algebra/definitions#linear_inequality) — degree $1$, solution is a single ray
- [Quadratic Inequality](!/algebra/definitions#quadratic_inequality) — degree $2$, solved via discriminant and sign chart
- [Polynomial Inequality](!/algebra/definitions#polynomial_inequality) — degree $\\geq 3$, sign chart with multiplicity
- [Rational Inequality](!/algebra/definitions#rational_inequality) — variable in denominator, two kinds of critical points
- [Absolute Value Inequality](!/algebra/definitions#absolute_value_inequality) — converts to a compound inequality via distance interpretation`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
  obj1: {
    title: `What an Inequality Is`,
    content: `An inequality is a mathematical statement that compares two expressions using one of four symbols. The symbol $<$ means "is strictly less than," $>$ means "is strictly greater than," $\\leq$ means "is less than or equal to," and $\\geq$ means "is greater than or equal to." The statement $3 < 7$ is an inequality that is unconditionally true. The statement $5 > 9$ is unconditionally false.

The inequalities that concern algebra contain unknowns. The statement $2x + 1 > 5$ is true for some values of $x$ and false for others. Finding all values that make it true — its solution set — is the central task.

A strict inequality ($<$ or $>$) excludes the boundary: $x > 3$ does not include $x = 3$. A non-strict (or weak) inequality ($\\leq$ or $\\geq$) includes it: $x \\geq 3$ does include $x = 3$. The distinction matters at boundary points and shows up consistently in whether endpoints are open or closed in the solution.

An [equation](!/algebra/equations) asks where two expressions are equal. An inequality asks where one dominates the other. The techniques overlap substantially, but the answer to an inequality is almost always a region rather than a point.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Solutions and Solution Sets`,
    content: `A solution to an inequality is any value of the variable that makes the statement true. The inequality $x > 3$ is satisfied by $x = 4$, by $x = 3.01$, by $x = 1000$, and by every other real number greater than $3$. Unlike most equations, which have finitely many solutions, inequalities typically have infinitely many.

The solution set collects all solutions into one object. For $x > 3$, the solution set is the entire portion of the number line to the right of $3$. For $x^2 < 9$, the solution set is all $x$ between $-3$ and $3$. These are continuous stretches, not isolated values.

@academic[pitfall,aside:true,width:35%:Taking square roots as in an equation
Reducing $x^2 < 9$ to $x < 3$ keeps values like $x = -5$, where $x^2 = 25$. Both $-3$ and $3$ bound the set, so the answer is $-3 < x < 3$.
[Read more](!#pitfall-taking-square-roots-as-in-an-equation)]@

The inequality $x^2 < 9$ is a condition on the square of $x$, not on $x$ itself. Squaring gives the same result for a number and its opposite, so $-3$ and $3$ sit at the same height, $9$, and the boundary of the solution set has a point on each side of $0$.

Set-builder notation provides a formal way to write solution sets: $\\{x \\in \\mathbb{R} : x > 3\\}$ reads "the set of all real numbers $x$ such that $x$ is greater than $3$." This notation works for any inequality, no matter how complex the condition. In practice, interval notation (covered in the next section) is more compact and more commonly used.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title:`Interval Notation`,
    lead:`Brackets and parentheses that turn a condition on $x$ into a set on the number line — the bracket shape says whether each endpoint belongs. All are catalogued among the [algebra symbols](!/math-symbols/algebra).`,
    inherited:`The inequality signs $<$, $\\leq$, $>$, $\\geq$ themselves come from [linear inequality notation](!/algebra/inequalities/linear#notation).`,
    entries:[
      {
        id:'open-interval',
        tex:`$(a, b)$`,
        read:`the open interval from a to b`,
        means:`All real numbers strictly between $a$ and $b$: every $x$ with $a < x < b$. A parenthesis leaves its endpoint out.`,
        cases:`Half-open intervals mix the two ends: $[a, b)$ includes $a$ but excludes $b$; $(a, b]$ excludes $a$ but includes $b$.`,
      },
      {
        id:'closed-interval',
        tex:`$[a, b]$`,
        read:`the closed interval from a to b`,
        means:`All $x$ with $a \\leq x \\leq b$ — the endpoints included. A square bracket keeps its endpoint in.`,
      },
      {
        id:'unbounded',
        tex:`$(a, \\infty)$ · $(-\\infty, a]$`,
        read:`from a to infinity; from minus infinity to a`,
        means:`Intervals that run on without end: $(a, \\infty)$ is all $x > a$, $(-\\infty, a]$ is all $x \\leq a$, and $(-\\infty, \\infty)$ is the whole real line.`,
        confusedWith:`A bracket on infinity. $\\infty$ is not a number and is never paired with a square bracket — $[a, \\infty]$ is meaningless, because infinity cannot be reached or included.`,
      },
      {
        id:'interval-union',
        tex:`$\\cup$`,
        read:`union — together with`,
        means:`Joins disconnected pieces into one solution set: $x < -2$ or $x > 5$ is $(-\\infty, -2) \\cup (5, \\infty)$.`,
      },
    ],
    symbolsHref:`/math-symbols/algebra`,
    symbolsLabel:`All algebra symbols`,
    parentHref:`/algebra`,
    parentLabel:`Algebra`,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Number Line Representation`,
    content: `A number line graph makes the solution set visible. The boundary points are marked, and the region where the inequality holds is shaded.

A solid dot at a boundary point signals inclusion — the point itself satisfies the inequality. This corresponds to $\\leq$ or $\\geq$ and to a square bracket in interval notation. An open dot signals exclusion — the boundary is approached but not reached. This corresponds to $<$ or $>$ and to a parenthesis.

For the inequality $x \\geq -1$, the graph shows a solid dot at $-1$ with shading extending to the right toward $\\infty$. For $-2 < x \\leq 5$, the graph shows an open dot at $-2$, a solid dot at $5$, and shading between them. For $x < -3$ or $x > 4$, two separate shaded regions appear, with open dots at $-3$ and $4$.

The number line is a direct translation of interval notation into geometry. Every interval $[a, b]$, $(a, b)$, $(-\\infty, a)$, or union of intervals has a corresponding picture, and reading the picture back produces the interval notation.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Properties of Inequalities`,
    content: `The rules for transforming inequalities parallel those for [equations](!/algebra/equations), with one critical difference.

Adding or subtracting the same quantity on both sides preserves the direction of the inequality. If $a < b$, then $a + c < b + c$ for any real number $c$. This property works identically to its equation counterpart and causes no complications.

Multiplying or dividing both sides by a positive number also preserves the direction. If $a < b$ and $c > 0$, then $ac < bc$. Again, no surprises.

Multiplying or dividing both sides by a negative number reverses the direction. If $a < b$ and $c < 0$, then $ac > bc$. The inequality flips. This is the single rule that distinguishes inequality manipulation from equation manipulation. Forgetting the flip is the most common error in inequality solving.


The reason for the reversal is arithmetic: $3 < 5$, but multiplying both sides by $-1$ gives $-3$ and $-5$, and $-3 > -5$. Negation mirrors the number line, swapping the relative positions of two values.

Transitivity provides a chain rule: if $a < b$ and $b < c$, then $a < c$. This property justifies writing compound inequalities like $1 < x < 7$ as a single chain rather than two separate statements.

Squaring both sides is unreliable because squaring is not a monotone operation — it treats positive and negative inputs differently. The inequality $-5 < 2$ is true, but $(-5)^2 = 25 > 4 = 2^2$. Squaring can reverse, preserve, or destroy an inequality depending on the signs of both sides.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Compound Inequalities`,
    content: `A compound inequality combines two inequality conditions into one statement. The two types — conjunction and disjunction — produce very different solution sets.

A conjunction (AND) requires both conditions to hold simultaneously. The compound inequality $-3 < x$ AND $x < 5$ is typically written as a chain: $-3 < x < 5$. The solution is the intersection of the two individual solution sets — the overlap. Geometrically, it is the region where both shadings coincide on the number line. For $-3 < x < 5$, the solution is the open interval $(-3, 5)$.

A disjunction (OR) requires at least one condition to hold. The compound inequality $x < -1$ OR $x > 4$ has a solution set that is the union of two rays: $(-\\infty, -1) \\cup (4, \\infty)$. Any value satisfying either condition qualifies.

@academic[example:Example
Three-part chains like $2 \\leq 3x - 1 < 8$ are conjunctions in disguise. They are solved by applying operations to all three parts at once: add $1$ to get $3 \\leq 3x < 9$, then divide by $3$ to get $1 \\leq x < 3$. The solution is the half-open interval $[1, 3)$.]@

The distinction between AND and OR is structural, not cosmetic. AND narrows the solution set (intersection), OR expands it (union). Confusing the two changes the answer entirely.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Equivalent Inequalities`,
    content: `Two inequalities are equivalent when they have the same solution set. The inequalities $2x > 6$ and $x > 3$ are equivalent — every value satisfying one satisfies the other. Solving an inequality means transforming it, step by step, into a simpler equivalent inequality whose solution set is transparent.

`,
  contentAfterRule1: `

These are reversible operations that preserve both the solution set and the direction of the inequality.

Operations that risk breaking equivalence include multiplying or dividing by an expression whose sign depends on the variable. The inequality $\\frac{x}{x - 1} > 0$ cannot be cleared by multiplying both sides by $(x - 1)$ without knowing whether $x - 1$ is positive or negative — the direction of the inequality would depend on the answer. This is why sign analysis, rather than algebraic clearing, is the standard method for non-linear inequalities.

Squaring both sides is another non-equivalence-preserving operation. It may enlarge the solution set (introducing extraneous solutions) or collapse it, depending on the signs involved. Whenever a non-reversible operation is used, the result must be verified against the original inequality.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Sign Analysis`,
    content: `For inequalities involving products, quotients, or higher-degree expressions, direct algebraic isolation of the variable is either impossible or unreliable. The method that handles all these cases uniformly is sign analysis.

The idea is straightforward. Every polynomial or rational expression has a finite number of critical points — values where it equals zero or is undefined. Between consecutive critical points, the expression cannot change sign because an expression can change sign only at a zero or at a point where it is undefined. Testing a single value in each interval determines the sign of the entire expression throughout that interval.

The sign chart organizes this process. The critical points are marked on a number line, dividing it into intervals. For each factor in the expression, the sign across every interval is recorded in a row. The final row multiplies the signs together to give the sign of the overall expression in each interval. The solution to the inequality consists of the intervals where the sign matches the one demanded.

For [polynomial inequalities](!/algebra/inequalities/polynomial), the critical points are the real roots of the polynomial. For [rational inequalities](!/algebra/inequalities/rational), they also include the values where the denominator is zero — these points are always excluded from the solution set regardless of the inequality symbol.

Root multiplicity adds a refinement. At a critical point where a factor has odd multiplicity, the sign of that factor changes as $x$ crosses the point. At even multiplicity, the sign stays the same — the expression touches zero but does not cross. Tracking multiplicity at each critical point determines whether the sign chart shows a change or a bounce at each boundary.

Endpoint inclusion is the final step. For non-strict inequalities ($\\leq$ or $\\geq$), roots of the numerator are included because the expression equals zero there and zero satisfies the condition. Denominator zeros are never included because the expression is undefined. For strict inequalities ($<$ or $>$), all critical points are excluded.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Linear Inequalities`,
    content: `@fact[linear-inequality-without-a-flip]@

A [linear inequality](!/algebra/inequalities/linear) in one variable takes the form $ax + b < 0$ (or $>$, $\\leq$, $\\geq$) with $a \\neq 0$. The solution is always a single ray — a half-line extending from one boundary point toward positive or negative infinity.

The solving procedure is identical to that of a [linear equation](!/algebra/equations/linear): isolate the variable using addition and multiplication. The only complication arises when dividing by a negative coefficient, which reverses the inequality direction. The inequality $-3x \\geq 12$ becomes $x \\leq -4$ after dividing by $-3$, not $x \\geq -4$.

Compound linear inequalities — chains like $-1 < 2x + 3 \\leq 9$ or disjunctions like $x < -5$ or $x > 2$ — are handled by solving each part and combining the results through intersection (AND) or union (OR). The boundary point in every case is the solution of the corresponding linear equation.

To solve a specific inequality, the [linear inequality solver](!/algebra/calculators/inequalities/linear) tracks every direction flip and gives the answer in interval notation.`,
    before: ``,
    after: ``,
    link: '/algebra/inequalities/linear',
  },

  obj10: {
    title: `Quadratic Inequalities`,
    content: `A [quadratic inequality](!/algebra/inequalities/quadratic) has the form $ax^2 + bx + c > 0$ (or $<$, $\\leq$, $\\geq$) with $a \\neq 0$. The solution depends on the roots of the corresponding [quadratic equation](!/algebra/equations/quadratic) $ax^2 + bx + c = 0$ and on the sign of the leading coefficient $a$.

The discriminant $\\Delta = b^2 - 4ac$ determines the structure before any intervals are tested. When $\\Delta > 0$, two distinct real roots divide the line into three intervals. When $\\Delta = 0$, a single repeated root creates two intervals. When $\\Delta < 0$, no real roots exist and the expression keeps the same sign everywhere — the sign of $a$ alone decides whether the inequality is always true or never true.

@academic[pitfall,aside:true,width:35%:Reading no roots as no solution
For $x^2 + 1 > 0$, $\\Delta = -4 < 0$, and stopping there gives "no solution". But $a = 1 > 0$, so $x^2 + 1$ is positive everywhere: the solution is $(-\\infty, \\infty)$.
[Read more](!#pitfall-reading-no-roots-as-no-solution)]@

The parabola $y = ax^2 + bx + c$ provides a geometric shortcut. The inequality $ax^2 + bx + c > 0$ asks where the parabola lies above the $x$-axis, and $ax^2 + bx + c < 0$ asks where it lies below. The opening direction (upward if $a > 0$, downward if $a < 0$) together with the root locations makes the answer visible.

To solve a specific inequality, the [quadratic inequality solver](!/algebra/calculators/inequalities/quadratic) finds the roots, tests each interval and gives the solution in interval notation.`,
    before: ``,
    after: ``,
    link: '/algebra/inequalities/quadratic',
  },

  obj11: {
    title: `Polynomial Inequalities`,
    content: `A [polynomial inequality](!/algebra/inequalities/polynomial) of degree three or higher — such as $x^3 - 4x > 0$ or $(x + 2)(x - 1)^2(x - 5) \\leq 0$ — is solved by the sign chart method introduced in the sign analysis section above.

The real roots of the polynomial are found first, partitioning the number line into intervals. The sign of the polynomial is determined in each interval by testing a single point or by tracking the signs of the individual factors. The intervals where the sign matches the inequality form the solution.

Root multiplicity plays a decisive role.

`,
  contentAfterRule4: `

@academic[pitfall,aside:true,width:35%:Switching the sign at every root
Alternating signs for $(x + 2)(x - 1)^2(x - 5) \\leq 0$ gives $(-\\infty, -2] \\cup [1, 5]$, which keeps $x = -3$, where the product is $128$. The double root at $1$ keeps the sign, so the answer is $[-2, 5]$.
[Read more](!#pitfall-switching-the-sign-at-every-root)]@

This distinction determines the shape of the solution set near each root.

A sign chart is usually filled in from one end of the number line to the other, one critical point at a time. At each root the exponent of its factor is read off the factored form, and that exponent decides what is written in the next interval.`,
    before: ``,
    after: ``,
    link: '/algebra/inequalities/polynomial',
  },

  obj12: {
    title: `Rational Inequalities`,
    content: `A [rational inequality](!/algebra/inequalities/rational) involves at least one fraction with the variable in the denominator. The inequality $\\frac{x - 2}{x + 1} > 0$ asks where a rational expression is positive — a question that the sign chart answers directly.

The critical points include both the zeros of the numerator (where the expression equals zero) and the zeros of the denominator (where the expression is undefined). Both types appear on the sign chart and create intervals for testing, but they are treated differently at the endpoint step: numerator zeros may be included in the solution for non-strict inequalities, while denominator zeros are always excluded because the expression does not exist there.

A common and dangerous shortcut is cross-multiplying to clear the denominator. Because the denominator can change sign across the number line (at its real zeros), the direction of the inequality would need to flip in some intervals but not others — making a single multiplication invalid. The sign chart avoids this entirely by analyzing the factored form directly, never multiplying through.`,
    before: ``,
    after: ``,
    link: '/algebra/inequalities/rational',
  },

  obj13: {
    title: `Absolute Value Inequalities`,
    content: `An [absolute value inequality](!/algebra/inequalities/absolute-value) translates into a compound inequality through two standard conversions, one for each direction.

`,
  contentAfterRule2: `

The inequality $|2x - 3| < 5$ becomes $-5 < 2x - 3 < 5$, which solves to $-1 < x < 4$.

`,
  contentAfterRule2AfterRule3: `

The inequality $|x + 1| \\geq 4$ becomes $x + 1 \\leq -4$ or $x + 1 \\geq 4$, giving $x \\leq -5$ or $x \\geq 3$.

@academic[pitfall,aside:true,width:35%:Using AND for greater than
Converting $|x + 1| \\geq 4$ to $-4 \\leq x + 1 \\leq 4$ gives $-5 \\leq x \\leq 3$, which keeps $x = 0$, where $|0 + 1| = 1$. Greater than means OR: $x \\leq -5$ or $x \\geq 3$.
[Read more](!#pitfall-using-and-for-greater-than)]@

The geometric reading — absolute value as distance on the number line — provides immediate intuition. The inequality $|x - a| < d$ describes all points within distance $d$ of $a$, forming the interval $(a - d, a + d)$. The inequality $|x - a| > d$ describes all points farther than $d$ from $a$, forming two rays.`,
    before: ``,
    after: ``,
    link: '/algebra/inequalities/absolute-value',
  },

  obj14: {
    title: `Inequalities Beyond Algebra`,
    content: `Inequalities appear throughout mathematics, and several types fall outside the purely algebraic family because they involve transcendental functions.

[Exponential inequalities](!/algebra/powers/exponential-inequalities) contain the variable in the exponent. The inequality $2^x > 8$ asks where an exponential function exceeds a threshold. When the base exceeds $1$, the exponential is increasing, so the inequality direction is preserved when converting to the exponent: $2^x > 2^3$ gives $x > 3$. When the base is between $0$ and $1$, the function is decreasing and the direction reverses.

[Logarithmic inequalities](!/algebra/logarithms/inequalities) contain the variable inside a logarithm. The inequality $\\log_2(x - 1) < 3$ converts to $x - 1 < 2^3$ when the base exceeds $1$, but domain restrictions must be enforced: the argument of the logarithm must be positive, adding the constraint $x > 1$.

**Trigonometric inequalities** involve the variable inside trigonometric functions. The periodicity of sine, cosine, and tangent typically produces infinitely many disjoint solution intervals, one per period. These are treated in the trigonometry section.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: `Summary of Algebraic Inequality Types`,
    content: `The five algebraic inequality types covered above all produce solution sets shaped as intervals or unions of intervals, but they differ in how those intervals are found. The table below collects each type with its canonical form, the typical solution shape, and the primary solving technique.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj16: {
    title: `Common Pitfalls`,
    content: `Six mistakes cause most wrong answers in the inequality types on this page. Four of them are marked where they happen in the sections above; the other two are named in the text of their sections. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Every check above is the same move: pick one number and substitute it into the original inequality. A value from the wrong answer that fails, or a value from the right answer that the wrong working left out, proves the working wrong. One test value per interval between the critical points is enough, since the sign of the expression cannot change inside an interval.`,
    link: '',
  },
};
 

const introContent = {
  id: 'intro',
  title: `When Equality Is Not the Question`,
  content: `An inequality makes a comparison rather than asserting sameness. Where an equation asks at which values two expressions coincide, an inequality asks where one expression exceeds or falls short of the other. The answer is almost never a single number — it is typically an entire interval or a union of intervals, a continuous stretch of the number line rather than an isolated point. The rules for manipulating inequalities resemble those for equations, with one decisive exception: multiplying or dividing by a negative number reverses the direction of the comparison. That single rule, together with the method of sign analysis for non-linear cases, governs everything on this page and the pages that follow.`,
};




const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Inequalities in Algebra",
    "description": "Master solving inequalities: interval notation, sign analysis, compound inequalities, and methods for linear, quadratic, polynomial, rational, and absolute value inequalities with number line graphs.",
    "url": "https://www.learnmathclass.com/algebra/inequalities",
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
      "name": "Inequalities"
    },
    "teaches": [
      "Inequality symbols and solution sets",
      "Interval notation and number line graphs",
      "Properties of inequalities including sign reversal",
      "Compound inequalities (AND/OR)",
      "Sign analysis method",
      "Linear, quadratic, polynomial, rational, and absolute value inequalities"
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
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpFlip = { kind: 'pieces', svgTitle: '-3x >= 12 holds exactly for x <= -4', xRange: [-8, 3], yRange: [-10, 26], yStep: 4,
    pieces: [
      { fn: (x) => -3 * x, from: -8, to: 3, ends: [null, null], color: 'f', label: { text: 'y = −3x', x: 1.4, y: -4.2, pos: 'e' } },
      { fn: () => 12, from: -8, to: 3, ends: [null, null], color: 'g', label: { text: 'y = 12', x: 1.5, y: 12, pos: 'n' } },
    ],
    vlines: [{ x: -4, label: 'x = −4' }],
    points: [{ x: -4, y: 12 }],
    notes: [{ x: -7.8, y: 6, text: 'line on or above 12: x ≤ −4', pos: 'e', color: 'r' }],
    caption: 'Dividing by −3 flips ≥ to ≤: −3x ≥ 12 holds only left of −4' };

  // Concept introduction figures (section 1), one running instance: (x + 2)(x − 3) < 0.
  const fpCiRoots = { kind: 'pieces', svgTitle: 'y = (x + 2)(x - 3) meets the x-axis at -2 and 3', xRange: [-4, 5], yRange: [-8, 14], yStep: 2,
    pieces: [
      { fn: (x) => (x + 2) * (x - 3), from: -4, to: 5, ends: [null, null], color: 'f', label: { text: 'y = (x + 2)(x − 3)', x: -3.2, y: 7.4, pos: 'e' } },
    ],
    points: [{ x: -2, y: 0 }, { x: 3, y: 0 }],
    caption: 'The equation\'s two answers: where the curve meets the axis' };
  const fpCiSet = { kind: 'domainOpen', svgTitle: 'The solution set of (x + 2)(x - 3) < 0 is the interval (-2, 3)', range: [-5, 6],
    rows: [
      { label: '(x + 2)(x − 3) < 0', color: 'f', segs: [[-2, 3, true, true]], tag: { text: '(−2, 3)', x: 4.3 } },
    ],
    caption: 'Every x strictly between −2 and 3; both borders left out' };
  const fpCiEnds = { kind: 'domainOpen', svgTitle: 'With < the borders are excluded; with <= they are included', range: [-5, 6],
    rows: [
      { label: '(x + 2)(x − 3) < 0', color: 'f', segs: [[-2, 3, true, true]], tag: { text: '(−2, 3)', x: 4.3 } },
      { label: '(x + 2)(x − 3) ≤ 0', color: 'r', segs: [[-2, 3, false, false]], tag: { text: '[−2, 3]', x: 4.3 } },
    ],
    caption: 'Same stretch; the symbol decides whether the borders belong' };

  const conceptIntroFigures = {
    roots: renderFunctionPlotV4(fpCiRoots),
    wall: inequalityVisualizerDiagrams['quad-two'],
    set: renderFunctionPlotV2(fpCiSet),
    ends: renderFunctionPlotV2(fpCiEnds),
    valuesTable: ciValuesTable,
    piecesTable: ciPiecesTable,
  };

  const demoUnits = {
    sign: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['poly-three'],
      caption: '(x + 2)(x &#8722; 1)(x &#8722; 5) &lt; 0: the sign chart',
      text: 'The three roots cut the axis into four intervals and the chart records the sign of the product on each: negative, positive, negative, positive from left to right. The inequality holds exactly on the shaded intervals where the curve is below the axis. Change an operator or a root and watch the shading redistribute on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    quadratic: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['quad-two'],
      caption: '(x + 2)(x &#8722; 3) &lt; 0: between the roots',
      text: 'The parabola dips below the axis only between its two roots, so the solution is the single interval (&#8722;2, 3); with a negative discriminant the parabola would never dip and the solution would be empty or everything. The roots are the boundaries, the leading coefficient the orientation. Flip the sign of the leading coefficient on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    polynomial: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['poly-double'],
      caption: '(x + 3)(x &#8722; 2)&#178; &lt; 0: a double root does not change the sign',
      text: 'At x = 2 the curve touches the axis and turns back without crossing, so the sign is the same on both sides of that root, while at the simple root x = &#8722;3 it crosses and the sign flips. The solution is the interval left of &#8722;3 alone. Watch which roots flip the chart on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    rational: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['rat-simple'],
      caption: '(x &#8722; 1)/(x + 2) &lt; 0: two kinds of critical point',
      text: 'The numerator zero at x = 1 and the pole at x = &#8722;2 both cut the axis, and the expression is negative only between them; the pole is drawn as an asymptote and can never belong to the solution, while the numerator zero joins it only for a non-strict inequality. Toggle strictness and watch the endpoints open and close on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    absolute: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['abs-centered'],
      caption: '|x| &#8722; 3 &lt; 0: the V dips below the axis on (&#8722;3, 3)',
      text: 'The V-shaped graph is below the axis exactly between its two zeros, so the less-than form gives one bounded interval; the greater-than form would give the two outer rays instead. That is the compound inequality &#8722;3 &lt; x &lt; 3 as a picture. Switch the operator on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    stretches: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['op-lt'],
      caption: '(x + 2)(x &#8722; 1)(x &#8722; 5) &lt; 0: two stretches of the line',
      text: 'The curve dips below the axis twice, and every input in those stretches makes the expression negative: the solution set is not a list of values but the blue bars on the axis, everything left of &#8722;2 and everything between 1 and 5. The open circles mark boundaries that do not satisfy the strict inequality. Try other expressions on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    closedEnds: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['op-le'],
      caption: 'The same expression with &#8804;: the boundaries join the set',
      text: 'Changing &lt; to &#8804; keeps the same stretches but fills in the circles at &#8722;2, 1 and 5, because the expression equals 0 there and 0 &#8804; 0 is true. In interval notation the parentheses become brackets: (&#8722;&#8734;, &#8722;2] &#8746; [1, 5]. The infinite end keeps its parenthesis, since &#8734; is never a number to include. Switch operators on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    flip: demoUnitFrame({
      svg: renderFunctionPlotV4(fpFlip),
      caption: 'Why dividing by a negative flips the sign',
      text: 'The section\'s &#8722;3x &#8805; 12. The line y = &#8722;3x falls as x grows, so it sits on or above the level 12 only for x at or left of &#8722;4. Dividing both sides by &#8722;3 must therefore turn &#8805; into &#8804;: the answer is x &#8804; &#8722;4, not x &#8805; &#8722;4.',
    }),
  };

  const inequalityFamilyTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Five families of algebraic inequalities',
    preface: 'Each family has its own method and its own trap. The answer is always a set of numbers, usually written as intervals.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Signs decide everything',
    conclusion: 'Linear inequalities flip when divided by a negative; the higher families are solved with a sign chart around their critical points.',
    root: { name: 'Algebraic inequalities', sub: '5 families' },
    children: [
      { id: 'lin', name: '[Linear](!/algebra/inequalities/linear)', symbol: '$ax + b < 0$', items: [
        { label: 'Solution', text: 'one ray' } ], flag: true, warn: 'flip the sign when dividing by a negative' },
      { id: 'quad', name: '[Quadratic](!/algebra/inequalities/quadratic)', symbol: '$ax^2 + bx + c < 0$', items: [
        { label: 'Method', text: 'discriminant plus a sign chart or the parabola' },
        { label: 'Solution', text: 'an interval, two rays, all reals or empty' } ] },
      { id: 'poly', name: '[Polynomial](!/algebra/inequalities/polynomial)', symbol: 'degree $\\geq 3$', items: [
        { label: 'Method', text: 'sign chart on the factored form' },
        { label: 'Crossing', text: 'root multiplicity decides' } ] },
      { id: 'rat', name: '[Rational](!/algebra/inequalities/rational)', symbol: '$P/Q < 0$', items: [
        { label: 'Critical points', text: 'zeros of numerator and denominator' } ], flag: true, warn: 'denominator zeros always excluded; never cross-multiply' },
      { id: 'abs', name: '[Absolute value](!/algebra/inequalities/absolute-value)', symbol: '$|f| < k$, $|f| > k$', items: [
        { label: '$|f| < k$', text: 'AND: one interval' }, { label: '$|f| > k$', text: 'OR: two rays' } ] },
    ],
    legend: [{ label: 'family' }, { label: 'a trap to watch', tone: 'warn' }],
  };

  // PropertySheet (obj5): inequality-moves
  const inequalityMoveProperties = {
    header: {
      kicker: 'inequalities',
      title: 'What each move does to the direction',
      lede: 'Most moves keep the inequality as it is; a few flip it, and squaring cannot be trusted.',
    },
    labels: { more: 'Example', detailsTitle: '' },
    verdicts: {
      keeps: { label: 'Keeps direction', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
      flips: { label: 'Flips direction', color: '#06357A', bg: '#e8eefc', mark: 'half' },
      unreliable: { label: 'Unreliable', color: '#475569', bg: '#e2e8f0', mark: 'cross' },
    },
    groups: [{ properties: [
      { id: 'add', name: 'Add or subtract', verdict: 'keeps', statement: '$a < b \\Rightarrow a + c < b + c$', note: 'for any real $c$, exactly as with equations' },
      { id: 'mulpos', name: 'Multiply or divide by a positive', verdict: 'keeps', statement: '$a < b,\\ c > 0 \\Rightarrow ac < bc$', condition: '$c > 0$' },
      { id: 'mulneg', name: 'Multiply or divide by a negative', verdict: 'flips', statement: '$a < b,\\ c < 0 \\Rightarrow ac > bc$', condition: '$c < 0$',
        note: 'the one rule that sets inequalities apart from equations',
        details: '$3 < 5$, but multiplying by $-1$ gives $-3 > -5$: negation mirrors the number line.' },
      { id: 'recip', name: 'Take reciprocals', verdict: 'flips', statement: '$2 < 3 \\Rightarrow \\frac{1}{2} > \\frac{1}{3}$', condition: 'both sides of the same sign',
        details: 'With opposite signs it does not flip: $-1 < 2$ and $-1 < \\frac{1}{2}$.' },
      { id: 'trans', name: 'Transitivity', verdict: 'keeps', statement: '$a < b,\\ b < c \\Rightarrow a < c$', note: 'why a chain like $1 < x < 7$ is allowed' },
      { id: 'square', name: 'Square both sides', verdict: 'unreliable', statement: '$-5 < 2$ but $25 > 4$', note: 'squaring is not monotone: it can keep, flip or destroy the inequality' },
    ] }],
  };

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Section overview,
  // so the questions are ones only it answers: the equation's roots as borders
  // (intro), the reciprocal fact box under Properties, choosing a method by type
  // (summary table), multiplying by an expression in x (Equivalent Inequalities)
  // and how the non-algebraic types are solved (Inequalities Beyond Algebra).
  const faqQuestions = {
    obj1: {
      question: "How are the solutions of an equation related to the solutions of the matching inequality?",
      answer: "They are its borders, not its answer. The roots of $(x + 2)(x - 3) = 0$ are $-2$ and $3$. They cut the line into three pieces, and on each piece the expression keeps one sign, so one test value per piece decides the whole piece. For $(x + 2)(x - 3) < 0$ only the middle piece passes, giving $(-2, 3)$. The borders join the answer only for $\\leq$ or $\\geq$: $(x + 2)(x - 3) \\leq 0$ gives $[-2, 3]$.",
      sectionId: "1"
    },
    obj2: {
      question: "Does taking reciprocals reverse an inequality?",
      answer: "Yes, when both sides have the same sign: $2 < 3$ gives $\\frac{1}{2} > \\frac{1}{3}$, and $-3 < -2$ gives $-\\frac{1}{3} > -\\frac{1}{2}$. The reason is that $\\frac{1}{x}$ falls as $x$ grows on each side of $0$, and a step that reverses the order of numbers flips the symbol, just as multiplying by a negative does. With opposite signs there is no flip: $-1 < 2$ and $-1 < \\frac{1}{2}$, because a negative number stays below a positive one.",
      sectionId: "5"
    },
    obj3: {
      question: "How do you choose a method for solving an inequality?",
      answer: "By its type. A [linear inequality](!/algebra/inequalities/linear) is solved like an equation, flipping the sign when dividing by a negative, and gives one ray. Quadratic, polynomial and rational inequalities are solved with a sign chart on the factored form: for a quadratic the discriminant settles the shape first, for a polynomial root multiplicity decides where the sign changes, and for a rational inequality the denominator zeros join the chart but never the answer. An [absolute value inequality](!/algebra/inequalities/absolute-value) is first converted to a compound one: AND for $<$, OR for $>$.",
      sectionId: "15"
    },
    obj4: {
      question: "Can you multiply both sides of an inequality by an expression containing $x$?",
      answer: "Not safely, unless its sign is known. Multiplying by a positive keeps the direction and multiplying by a negative flips it, so an expression that is positive for some $x$ and negative for others would need both at once. Clearing $\\frac{x}{x - 1} > 0$ by multiplying by $x - 1$ as if it were positive gives $x > 0$, which keeps $x = \\frac{1}{2}$, where the fraction is $-1$, and loses $x = -1$, where it is $\\frac{1}{2}$. A sign chart gives the right answer, $(-\\infty, 0) \\cup (1, \\infty)$.",
      sectionId: "7"
    },
    obj5: {
      question: "Are exponential and logarithmic inequalities solved with a sign chart?",
      answer: "Usually not. A single exponential or logarithm is always increasing or always decreasing, so the inequality passes straight to the exponent or the argument: $2^x > 8$ is $2^x > 2^3$, so $x > 3$. A base above $1$ keeps the direction and a base between $0$ and $1$ reverses it. A logarithm also adds a domain condition: $\\log_2(x - 1) < 3$ needs $x - 1 < 8$ and $x - 1 > 0$, so $1 < x < 9$. A sign chart comes back only if what is left is a polynomial or rational inequality.",
      sectionId: "14"
    }
  }

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'taking-square-roots-as-in-an-equation', name: `Taking square roots as in an equation`, errorAt: 1,
        what: `An inequality of the form $x^2 < k$ is solved by taking the square root of both sides, as for the equation $x^2 = k$, and only the positive root is kept.`,
        wrong: [`$$x^2 < 9$$`, `$$\\implies x < 3$$`],
        right: [`$$x^2 < 9$$`, `Move everything to one side and factor.`, `$$x^2 - 9 < 0$$`, `$$\\implies (x + 3)(x - 3) < 0$$`, `The product is negative only between its roots, so $-3 < x < 3$.`],
        why: `For the equation $x^2 = 9$ the step gives $x = \\pm 3$, and the inequality looks like the same problem with a different symbol. Writing $x < \\pm 3$ does not help, because it has no clear meaning as a set.`,
        check: `Test a value from the wrong answer outside the right one. $x = -5$ is less than $3$, but $(-5)^2 = 25$, which is not less than $9$. A value from the right answer, $x = 0$, gives $0 < 9$.` },
      { id: 'forgetting-the-flip', name: `Forgetting the flip`, errorAt: 1,
        what: `Both sides are divided by a negative number, and the inequality symbol is kept as it was.`,
        wrong: [`$$-3x \\geq 12$$`, `$$\\implies x \\geq -4$$`],
        right: [`$$-3x \\geq 12$$`, `Dividing by $-3$ reverses the direction.`, `$$\\implies x \\leq -4$$`],
        why: `The step is copied from equation solving, where dividing by a negative number changes nothing about the $=$ sign.`,
        check: `Test a value from the wrong answer. $x = 0$ satisfies $x \\geq -4$, but $-3 \\cdot 0 = 0$, which is not at least $12$. A value from the right answer, $x = -5$, gives $15 \\geq 12$.` },
      { id: 'reading-no-roots-as-no-solution', name: `Reading no roots as no solution`, errorAt: 1,
        what: `The discriminant of a quadratic inequality is negative, and the conclusion "no real roots" is turned into "no solution".`,
        wrong: [`$$x^2 + 1 > 0, \\quad \\Delta = 0^2 - 4 \\cdot 1 \\cdot 1 = -4 < 0$$`, `$$\\implies \\text{no solution}$$`],
        right: [`$$x^2 + 1 > 0, \\quad \\Delta = 0^2 - 4 \\cdot 1 \\cdot 1 = -4 < 0$$`, `With no real roots the expression never changes sign, and the leading coefficient $a = 1 > 0$ makes the parabola open upward, so it lies above the $x$-axis everywhere. The solution is every real number, $(-\\infty, \\infty)$. The opposite inequality $x^2 + 1 < 0$ is the one with no solution.`],
        why: `For the equation $x^2 + 1 = 0$, a negative discriminant does mean there is no real solution, and that habit carries over.`,
        check: `Test any single value. $x = 0$ gives $1 > 0$, so the solution set is not empty.` },
      { id: 'switching-the-sign-at-every-root', name: `Switching the sign at every root`, errorAt: 0,
        what: `The sign chart is filled in by changing the sign at each critical point, without looking at the multiplicity of the factors.`,
        wrong: [`For $(x + 2)(x - 1)^2(x - 5) \\leq 0$, starting with $+$ to the right of $5$ and alternating gives $-$ on $(1, 5)$, $+$ on $(-2, 1)$ and $-$ to the left of $-2$, so the answer is taken as $(-\\infty, -2] \\cup [1, 5]$.`],
        right: [`The factor $(x - 1)^2$ has even multiplicity and is never negative, so the sign does not change at $x = 1$. The signs are $+$ to the left of $-2$, $-$ on $(-2, 1)$, $-$ on $(1, 5)$ and $+$ to the right of $5$. With the zeros $-2$, $1$ and $5$ included, the solution is $[-2, 5]$.`],
        why: `For products of distinct linear factors the signs really do alternate, so alternation becomes a reflex.`,
        check: `Test a value in each interval. $x = -3$ gives $(-1)(16)(-8) = 128$, which is not $\\leq 0$; $x = 0$ gives $(2)(1)(-5) = -10 \\leq 0$.` },
      { id: 'cross-multiplying', name: `Cross-multiplying`, errorAt: 1,
        what: `The denominator of a rational inequality is cleared by multiplying both sides by it, as if it were a positive number.`,
        wrong: [`$$\\frac{x - 2}{x + 1} > 0$$`, `$$\\implies x - 2 > 0$$`, `$$\\implies x > 2$$`],
        right: [`$$\\frac{x - 2}{x + 1} > 0$$`, `The critical points are $x = 2$ (numerator zero) and $x = -1$ (denominator zero). The quotient is positive to the left of $-1$, negative between $-1$ and $2$, and positive to the right of $2$. The solution is $(-\\infty, -1) \\cup (2, \\infty)$.`],
        why: `Multiplying by the denominator is the standard first step for rational equations. For an inequality it is valid only where the denominator is positive; where it is negative the direction would have to flip.`,
        check: `Test a value left of the pole. $x = -2$ gives $\\frac{-4}{-1} = 4 > 0$, so it belongs to the solution, but the wrong working lost it.` },
      { id: 'using-and-for-greater-than', name: `Using AND for greater than`, errorAt: 1,
        what: `A "greater than" absolute value inequality is converted with the bounded chain that belongs to the "less than" form.`,
        wrong: [`$$|x + 1| \\geq 4$$`, `$$\\implies -4 \\leq x + 1 \\leq 4$$`, `$$\\implies -5 \\leq x \\leq 3$$`],
        right: [`$$|x + 1| \\geq 4$$`, `$|x + 1| \\geq 4$ says $x + 1$ is at least $4$ units from zero, which is a disjunction.`, `$$x + 1 \\leq -4 \\text{ or } x + 1 \\geq 4$$`, `$$\\implies x \\leq -5 \\text{ or } x \\geq 3$$`],
        why: `The chain $-k < f(x) < k$ is learned first and is the familiar shape. A related slip writes the OR case as a single chain, $-4 \\geq x + 1 \\geq 4$, which no number satisfies.`,
        check: `Test a value from the wrong answer. $x = 0$ gives $|0 + 1| = 1$, which is not at least $4$. A value from the right answer, $x = 4$, gives $|4 + 1| = 5 \\geq 4$.` },
    ],
  };

   return {
  props: {
    pageTheorems,
    pageFactData,
    pitfallData,
    faqQuestions,
    inequalityMoveProperties,
    inequalityFamilyTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj1Table,
    obj4Table,
    obj5Table,
    obj6Table,
    obj8Table,
    obj13Table,
    summaryTable,
    schemas,
    seoData: {
      title: "Inequalities: Solving, Graphing & Interval Notation | Learn Math Class",
      description: "Master solving inequalities: interval notation, sign analysis, compound inequalities, and methods for linear, quadratic, polynomial, rational, and absolute value inequalities with number line graphs.",
      keywords: keyWords.join(", "),
      url: "/algebra/inequalities",
      name: "Inequalities in Algebra"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }
const FACT_COMPONENTS = {}

export default function InequalitiesPage({ pageTheorems, pageFactData, pitfallData,inequalityMoveProperties, inequalityFamilyTree, faqQuestions,
  seoData,
  sectionsContent,
  introContent,
  obj1Table,
  obj4Table,
  obj5Table,
  obj6Table,
  obj8Table,
  obj13Table,
  summaryTable,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `You can already compare numbers and solve equations.`,
        content: `Comparing two known numbers gives a plain yes or no: $3 < 7$ is true, $5 > 9$ is false. Solving an equation gives a short list of numbers: $(x + 2)(x - 3) = 0$ holds when one of the factors is zero, so $x = -2$ or $x = 3$. On the graph those are the two places where the curve meets the axis.`,
        visual: ciSvg('roots'),
        caption: `The two dots are the two answers of $(x + 2)(x - 3) = 0$: the curve is at height $0$ there and nowhere else.`,
      },
      {
        id: 'wall',
        kind: 'instance',
        lead: `An equation cannot say where an expression is negative.`,
        content: [
          `Ask a different question about the same expression: for which $x$ is $(x + 2)(x - 3)$ less than $0$? The equation's two answers do not answer it. Trying values shows what they really are.`,
          ciTable('valuesTable'),
          `Every value between $-2$ and $3$ works and every value outside fails. The equation's answers are not the answer here; they are the borders of it. The answer is a whole stretch of the line, and an equation has no way to write a stretch down.`,
        ],
        visual: ciSvg('wall'),
        caption: `The curve dips below the axis exactly between $-2$ and $3$ — the "yes" rows of the table — and the blue bar on the axis marks that stretch. The open circles are the two "zero" rows. The same state is on the [inequality visual explorer](!/algebra/visual-tools/inequality).`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [inequality](!/algebra/definitions#inequality) is a statement that compares two expressions using one of the symbols $<$, $>$, $\\leq$, $\\geq$.`,
        footer: `Its counterpart with an equals sign: [equations](!/algebra/equations).`,
      },
      {
        id: 'kind',
        lead: `An inequality is a statement, and its answer is a set.`,
        content: `It is not a number and not a function. With known numbers it is simply true or false. With an unknown it is true for some values and false for others, and solving it means collecting every value that makes it true — its solution set. For $(x + 2)(x - 3) < 0$ that set is the interval $(-2, 3)$: a stretch of the line, not a list of points.`,
        visual: ciSvg('set'),
        caption: `The bar is the stretch of "yes" rows; the open dots at $-2$ and $3$ are the borders, left out because $0 < 0$ is false.`,
      },
      {
        id: 'survives',
        lead: `The equation still does half the work: it finds the borders.`,
        content: [
          `Solve the matching equation first. Its answers cut the line into pieces, and on each piece the expression keeps one sign, so one test value per piece decides the whole piece.`,
          ciTable('piecesTable'),
          `Only the middle piece passes, which gives $(-2, 3)$ again, now without trying every value. Adding or subtracting the same quantity on both sides also works exactly as it does for equations.`,
        ],
      },
      {
        id: 'caveat',
        tone: 'break',
        lead: `Two things are new: the symbol decides whether a border belongs, and a negative multiplier flips the symbol.`,
        content: [
          `Change $<$ to $\\leq$ and the borders join the answer, because $0 \\leq 0$ is true: $(x + 2)(x - 3) \\leq 0$ gives $[-2, 3]$. Each of the four symbols makes that choice its own way.`,
          <DiagramFrame
            key={'concept-compare-inequality-symbols'}
            id="inequality-symbols-compared"
            title="The Four Inequality Symbols"
            source="/algebra/inequalities"
            related={false}
          >
            <ConceptCompare data={inequalitySymbolsCompare} variant="table" theme={inequalitySymbolsTheme} />
          </DiagramFrame>,
          `And unlike an equation, an inequality reverses when both sides are multiplied or divided by a negative number: $-(x + 2)(x - 3) > 0$ describes the same stretch, with the symbol turned around.`,
        ],
        visual: ciSvg('ends'),
        caption: `The same stretch both times. With $<$ the dots are open and the brackets round; with $\\leq$ the dots are filled and the brackets square.`,
      },
      {
        id: 'exit',
        content: `The rest of the page builds on this: what a solution set is, how to write it in interval notation and draw it on a number line, the properties that keep an inequality equivalent, compound inequalities, sign analysis, and then each type in turn — linear, quadratic, polynomial, rational and absolute value.`,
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

    // obj1: prose + symbols reference table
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
          <div key={'unit-stretches'} dangerouslySetInnerHTML={{ __html: demoUnits.stretches }} />,
          `A solution set of an inequality is usually a union of intervals, not a finite list.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <NotationSection
            key={'notation-obj3'}
            title={sectionsContent.obj3.title}
            lead={sectionsContent.obj3.lead}
            inherited={sectionsContent.obj3.inherited}
            entries={sectionsContent.obj3.entries}
            symbolsHref={sectionsContent.obj3.symbolsHref}
            symbolsLabel={sectionsContent.obj3.symbolsLabel}
            parentHref={sectionsContent.obj3.parentHref}
            parentLabel={sectionsContent.obj3.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={polyEqIneqNotationSheet}
            current={'/algebra/inequalities'}
          />,
          sectionsContent.obj3.content,
          <div key={'unit-closedEnds'} dangerouslySetInnerHTML={{ __html: demoUnits.closedEnds }} />,
          `Filled circle, bracket and the non-strict symbol always travel together.`,
        ]
    },

    // obj4: prose + merged interval-notation / number-line table (consolidates obj3 + obj4)
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-inequalities-number-line-representation-matrix'}
            id="inequalities-number-line-representation-matrix"
            title="Number Line Representation"
            source="/algebra/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },

    // obj5: prose + properties table
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-inequalities-properties-inequalities-matrix'}
            id="inequalities-properties-inequalities-matrix"
            title="Properties of Inequalities"
            source="/algebra/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
          `@academic[punchline:Any step that keeps the order of numbers is safe; a step that reverses the order flips the symbol.]@`,
          `The moves above side by side, each marked by what it does to the direction of the inequality.`,
          <DiagramFrame
            key={'obj5-propsheet'}
            id="inequality-moves"
            title="What each move does to the direction"
            source="/algebra/inequalities"
          >
            <PropertySheet data={inequalityMoveProperties} />
          </DiagramFrame>,
          `Every flip comes from the same place: the move reverses the order of the number line, as negation does and as $\\frac{1}{x}$ does on each side of $0$. Squaring has no single direction at all, which is why it is not a safe step when solving an inequality.`,
        ]
    },

    // obj6: prose + AND/OR comparison table
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-inequalities-compound-inequalities-matrix'}
            id="inequalities-compound-inequalities-matrix"
            title="Compound Inequalities"
            source="/algebra/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a compound inequality](!/algebra/inequalities/methods/compound-inequalities) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-inequality-operations'} id="inequality-operations" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule1,
        ]
    },

    // obj8: prose + critical-points / inclusion table
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'case-graph-inequalities-critical-point-grid'}
            id="inequalities-critical-point-grid"
            title="What happens at each kind of critical point"
            source="/algebra/inequalities"
            related={false}
            before={"One row per kind of critical point, one column per kind of inequality; the gold part of the axis is where the expression is $> 0$ or $\\geq 0$. A filled dot is included, a hollow one excluded."}
            after={"Only the denominator zero is excluded from both kinds of inequality, because the expression has no value there."}
          >
            <CaseGraph data={caseGraphData} variant="grid" />
          </DiagramFrame>,
                  <div key={'unit-sign'} dangerouslySetInnerHTML={{ __html: demoUnits.sign }} />,
          `Sign analysis replaces algebra on the intervals with a single test point per interval, or none at all when the factors are known.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-flip'} dangerouslySetInnerHTML={{ __html: demoUnits.flip }} />,
          `Multiplying by a negative reverses order because it mirrors the number line.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a linear inequality](!/algebra/inequalities/methods/linear-inequalities) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
                  <div key={'unit-quadratic'} dangerouslySetInnerHTML={{ __html: demoUnits.quadratic }} />,
          `The three discriminant cases are treated in full on the quadratic inequalities page.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a quadratic inequality](!/algebra/inequalities/methods/quadratic-inequalities) →@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-multiplicity-crossing'} id="multiplicity-crossing" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule4,
                  <div key={'unit-polynomial'} dangerouslySetInnerHTML={{ __html: demoUnits.polynomial }} />,
          `Multiplicity is the one fact the sign chart cannot do without.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a polynomial inequality](!/algebra/inequalities/methods/polynomial-inequalities) →@`,
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
                  <div key={'unit-rational'} dangerouslySetInnerHTML={{ __html: demoUnits.rational }} />,
          `Rational inequalities differ from polynomial ones only at the poles, and the poles are always excluded.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a rational inequality](!/algebra/inequalities/methods/rational-inequalities) →@`,
        ]
    },

    // obj13: prose + abs-value forms comparison table
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <Theorem key={'thm-absolute-value-less-than'} id="absolute-value-less-than" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj13.contentAfterRule2,
          <Theorem key={'thm-absolute-value-greater-than'} id="absolute-value-greater-than" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj13.contentAfterRule2AfterRule3,
          <DiagramFrame
            key={'feature-matrix-inequalities-absolute-value-inequalities-matrix'}
            id="inequalities-absolute-value-inequalities-matrix"
            title="Absolute Value Inequalities"
            source="/algebra/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_obj13Table} />
          </DiagramFrame>,
                  <div key={'unit-absolute'} dangerouslySetInnerHTML={{ __html: demoUnits.absolute }} />,
          `The two conversions are the two ways a level line can sit against a V.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve an absolute value inequality](!/algebra/inequalities/methods/absolute-value-inequalities) →@`,
        ]
    },
    {
        id:'14',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <DiagramFrame
            key={'taxonomy-inequalities-beyond-algebra'}
            id="inequalities-beyond-algebra"
            title="Inequalities Beyond Algebra"
            source="/algebra/inequalities"
            related={false}
          >
            <Taxonomy data={tx_inequalitiesBeyondAlgebra} variant="tree" />
          </DiagramFrame>,
        ]
    },

    // obj15: NEW capstone with summary table
    {
        id:'15',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <DiagramFrame
            key={'feature-matrix-inequalities-summary-algebraic-inequality-types-matrix'}
            id="inequalities-summary-algebraic-inequality-types-matrix"
            title="Summary of Algebraic Inequality Types"
            source="/algebra/inequalities"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj15-diagram'}
            id="inequality-families-tree"
            title="Five families of algebraic inequalities"
            source="/algebra/inequalities"
          >
            <TopDownTree data={inequalityFamilyTree} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which method should I use for an inequality?](!/algebra/inequalities/methods/which-inequality-method) →@`,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <DiagramFrame
            key={'obj16-mistakes'}
            id="inequality-pitfalls"
            title="Common pitfalls with inequalities"
            source="/algebra/inequalities"
            after={sectionsContent.obj16.after}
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
        title:`Inequalities FAQ`,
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

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Inequalities</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/inequalities" />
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
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}