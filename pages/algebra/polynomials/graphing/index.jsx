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
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import inequalityVisualizerDiagrams from '@/app/components/algebra/inequalities/visualizer/inequalityVisualizerDiagrams'
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import CaseSplit from '@/app/components/infographics/CaseSplit/CaseSplit'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import Taxonomy from '@/app/components/infographics/Taxonomy/Taxonomy'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to sketch the graph of a polynomial. The page covers intercepts, end behavior, turning points, the behavior at roots of different multiplicity and symmetry, then sketches linear, quadratic, cubic and higher-degree polynomials with a step-by-step strategy and the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34" x2="72" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M9.6 4.0 L10.4 4.0 L11.2 8.6 L12.0 14.7 L12.8 20.1 L13.6 24.9 L14.4 29.2 L15.2 32.9 L16.0 36.1 L16.8 38.9 L17.6 41.3 L18.4 43.2 L19.2 44.8 L20.0 46.1 L20.8 47.0 L21.6 47.7 L22.4 48.1 L23.2 48.3 L24.0 48.3 L24.8 48.1 L25.6 47.7 L26.4 47.2 L27.2 46.6 L28.0 45.9 L28.8 45.1 L29.6 44.3 L30.4 43.4 L31.2 42.4 L32.0 41.5 L32.8 40.5 L33.6 39.6 L34.4 38.7 L35.2 37.8 L36.0 36.9 L36.8 36.1 L37.6 35.4 L38.4 34.7 L39.2 34.1 L40.0 33.6 L40.8 33.1 L41.6 32.7 L42.4 32.4 L43.2 32.2 L44.0 32.1 L44.8 32.0 L45.6 32.0 L46.4 32.1 L47.2 32.3 L48.0 32.5 L48.8 32.8 L49.6 33.1 L50.4 33.5 L51.2 33.9 L52.0 34.4 L52.8 34.8 L53.6 35.3 L54.4 35.7 L55.2 36.1 L56.0 36.5 L56.8 36.8 L57.6 37.0 L58.4 37.1 L59.2 37.2 L60.0 37.1 L60.8 36.8 L61.6 36.4 L62.4 35.7 L63.2 34.9 L64.0 33.8 L64.8 32.4 L65.6 30.7 L66.4 28.7 L67.2 26.3 L68.0 23.6 L68.8 20.4 L69.6 16.8 L70.4 12.7 L71.2 8.1 L72.0 4.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15.000000000000002" cy="34" r="2.2" fill="#854F0B"/><circle cx="45.0" cy="34" r="2.2" fill="#854F0B"/><circle cx="65.0" cy="34" r="2.2" fill="#854F0B"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">roots, end behavior, turns</text></svg>`,
}

const tx_behaviorAtRoots = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', sketchCurve: '#06357A', sketchDot: '#B45309' },
  labels: { branchIf: 'for' },
  tree: {
    root: { name: 'A root of a polynomial', sub: 'how the graph meets the x-axis depends on its multiplicity' },
    branches: [
      { condition: 'odd multiplicity: the graph crosses', leaves: [
        { name: 'Multiplicity $1$', condition: 'A clean crossing: the curve passes through at an angle, much like a line.',
          sketch: { x0: -1.5, x1: 1.5, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => x, from: -1.5, to: 1.5 }], dots: [[0, 0]] } },
        { name: 'Multiplicity $3$', condition: 'Still crosses, but flattens near the axis in an S-shaped inflection.',
          sketch: { x0: -1.5, x1: 1.5, y0: -1.5, y1: 1.5, pieces: [{ f: (x) => 0.7 * x * x * x, from: -1.5, to: 1.5 }], dots: [[0, 0]] } }
      ] },
      { condition: 'even multiplicity: the graph touches', leaves: [
        { name: 'Multiplicity $2$', condition: 'Reaches the axis and turns back, like a parabola tangent to the x-axis.',
          sketch: { x0: -1.5, x1: 1.5, y0: -0.6, y1: 2.4, pieces: [{ f: (x) => x * x, from: -1.5, to: 1.5 }], dots: [[0, 0]] } },
        { name: 'Multiplicity $4$', condition: 'The same touch-and-turn, with a flatter approach.',
          sketch: { x0: -1.5, x1: 1.5, y0: -0.6, y1: 2.4, pieces: [{ f: (x) => 0.6 * x * x * x * x, from: -1.5, to: 1.5 }], dots: [[0, 0]] } }
      ] }
    ]
  },
  note: { label: 'All in one polynomial', text: '$(x - 1)(x + 2)^2(x - 3)^3$ crosses at an angle at $x = 1$, touches and bounces back at $x = -2$, and crosses with a flattened inflection at $x = 3$.' }
};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import CaseGraph from '@/app/components/infographics/CaseGraph/CaseGraph'

// FeatureMatrix 2026-11-14: replaces the table obj6Table ("Symmetry"); converted from the table's own cells.
const fm_obj6Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Symmetry type","features":[{"id":"c1","name":"Algebraic condition","type":"text"},{"id":"c2","name":"Symmetric about","type":"text"},{"id":"c3","name":"Telltale in the polynomial","type":"text"},{"id":"c4","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Even function","values":{"c1":"P(−x) = P(x)","c2":"the y-axis","c3":"only even powers of x (constant term allowed)","c4":"x⁴ − 3x² + 2"}},{"id":"r2","name":"Odd function","values":{"c1":"P(−x) = −P(x)","c2":"the origin","c3":"only odd powers of x (no constant term)","c4":"x³ − 5x"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphTry } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Sketching Reference Card"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Feature","features":[{"id":"c1","name":"Where it comes from","type":"text"},{"id":"c2","name":"What it determines on the graph","type":"text"}],"items":[{"id":"r1","name":"End behavior","values":{"c1":"degree parity + sign of leading coefficient","c2":"direction of each end as x → ±∞"}},{"id":"r2","name":"y-intercept","values":{"c1":"constant term (= P(0))","c2":"one anchor point on the y-axis"}},{"id":"r3","name":"x-intercepts","values":{"c1":"real [roots](!/algebra/polynomials/roots) of P(x) = 0","c2":"where the graph meets the x-axis (at most n points)"}},{"id":"r4","name":"Behavior at each x-intercept","values":{"c1":"multiplicity of the root in the [factored form](!/algebra/polynomials/factoring)","c2":"crossing (odd) vs touching and turning (even)"}},{"id":"r5","name":"Turning points","values":{"c1":"calculus or test values between roots; bounded by n − 1","c2":"local maxima/minima — the bends of the curve"}},{"id":"r6","name":"Symmetry","values":{"c1":"parity of the exponents present","c2":"y-axis mirror (even) or 180° rotation about the origin (odd)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Result of the error","type":"text"},{"id":"c2","name":"Correct rule","type":"text"}],"items":[{"id":"r1","name":"Even/odd degree end behavior","values":{"c1":"inverted shape of the entire graph","c2":"even degree → ends agree; odd degree → ends oppose"}},{"id":"r2","name":"Ignoring multiplicity","values":{"c1":"crossing drawn where it should touch (or vice versa)","c2":"odd multiplicity → cross; even multiplicity → touch and turn"}},{"id":"r3","name":"Sharp corners","values":{"c1":"angle or cusp drawn on the curve","c2":"every polynomial graph is smooth — no corners, ever"}},{"id":"r4","name":"Too many turning points","values":{"c1":"impossible shape for the degree","c2":"a degree-n polynomial has at most n − 1 turning points"}},{"id":"r5","name":"Ignoring leading-coefficient sign","values":{"c1":"graph flipped vertically from the correct shape","c2":"sign of aₙ determines direction; magnitude affects steepness"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Graph a polynomial", href: "/algebra/polynomials/methods/graph-polynomials", desc: "End behaviour from the leading term, intercepts, cross or touch at each root, then sketch.", level: "composite", here: "#11" },
    ] },
    { title: "More polynomial methods", items: [
      { skill: "Find all roots of a polynomial", href: "/algebra/polynomials/methods/find-all-roots", desc: "Rational roots first, divide them out, finish with the quadratic formula; count multiplicities.", level: "composite" },
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
      { skill: "Choose the right factoring method", href: "/algebra/polynomials/methods/which-factoring-method", desc: "A decision tree: GCF first, then count the terms and look for the pattern.", level: "strategy" },
    ] },
  ],
  hub: { href: "/algebra/polynomials/methods", label: "All polynomial methods" },
};

// CaseGraph (grid) 2026-11-15: replaces the table obj3Table (end behavior: degree parity x sign of the leading coefficient); the four cases and their words come from the table. Holds functions, so it lives here, not in getStaticProps.
const endBehaviorGrid = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', curve: '#06357A', solutionLine: '#B45309', rootStroke: '#06357A', rootLabel: '#06357A', posDot: '#2563EB', negDot: '#B45309' },
    general: { label: 'Leading term', text: '$a_n x^n$ alone decides both ends' },
    grid: {
      x0: -1.8, x1: 1.8, y0: -2.4, y1: 2.4,
      axes: [
        { id: 'deg', name: 'Degree', options: [
          { id: 'even', label: 'Even degree', sub: 'both ends go the same way' },
          { id: 'odd', label: 'Odd degree', sub: 'the ends go opposite ways' } ] },
        { id: 'lead', name: 'Leading coefficient', options: [
          { id: 'pos', label: '$a_n > 0$' },
          { id: 'neg', label: '$a_n < 0$' } ] },
      ],
      layout: { rows: 'deg', cols: 'lead' },
      cells: {
        'even|pos': { f: (x) => 0.75 * x * x - 0.9, pattern: '↑  …  ↑', solution: 'left end rises, right end rises' },
        'even|neg': { f: (x) => -0.75 * x * x + 0.9, pattern: '↓  …  ↓', solution: 'left end falls, right end falls' },
        'odd|pos':  { f: (x) => 0.9 * x * x * x - 1.3 * x, pattern: '↓  …  ↑', solution: 'left end falls, right end rises' },
        'odd|neg':  { f: (x) => -0.9 * x * x * x + 1.3 * x, pattern: '↑  …  ↓', solution: 'left end rises, right end falls' },
      },
    },
  };

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/polynomials/graphing')
const keyWords = [
  "graphing polynomials",
  "polynomial graph",
  "polynomial end behavior",
  "polynomial turning points",
  "polynomial x-intercepts",
  "polynomial y-intercept",
  "multiplicity graph behavior",
  "graph quadratic polynomial",
  "graph cubic polynomial",
  "polynomial symmetry",
  "sketch polynomial graph",
  "leading coefficient end behavior",
  "polynomial crossing touching axis",
  "how to graph polynomials",
  "polynomial graph shape"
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

  // obj3 — comparison: end behavior across degree parity × leading coefficient sign
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison} text-align: center;">Degree</th>
      <th style="${tableHeaders.comparison} text-align: center;">Leading coefficient a<sub>n</sub></th>
      <th style="${tableHeaders.comparison}">Left end &nbsp;(x → −∞)</th>
      <th style="${tableHeaders.comparison}">Right end &nbsp;(x → +∞)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">a<sub>n</sub> &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rises</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rises</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">a<sub>n</sub> &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">falls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">falls</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">Odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">a<sub>n</sub> &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">falls</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">rises</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">Odd</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">a<sub>n</sub> &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">rises</td>
      <td style="padding: 12px 15px; color: #34495e;">falls</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: even vs odd function symmetry
  const obj6Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Symmetry type</th>
      <th style="${tableHeaders.aggregation}">Algebraic condition</th>
      <th style="${tableHeaders.aggregation}">Symmetric about</th>
      <th style="${tableHeaders.aggregation}">Telltale in the polynomial</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even function</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(−x) = P(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the y-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only even powers of x &nbsp;(constant term allowed)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>4</sup> − 3x<sup>2</sup> + 2</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Odd function</td>
      <td style="padding: 12px 15px; color: #34495e;">P(−x) = −P(x)</td>
      <td style="padding: 12px 15px; color: #34495e;">the origin</td>
      <td style="padding: 12px 15px; color: #34495e;">only odd powers of x &nbsp;(no constant term)</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>3</sup> − 5x</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: common graphing mistakes
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Result of the error</th>
      <th style="${tableHeaders.aggregation}">Correct rule</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Even/odd degree end behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverted shape of the entire graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">even degree → ends agree; odd degree → ends oppose</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Ignoring multiplicity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">crossing drawn where it should touch &nbsp;(or vice versa)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">odd multiplicity → cross; even multiplicity → touch and turn</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sharp corners</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">angle or cusp drawn on the curve</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every polynomial graph is smooth — no corners, ever</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Too many turning points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">impossible shape for the degree</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a degree-n polynomial has at most n − 1 turning points</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Ignoring leading-coefficient sign</td>
      <td style="padding: 12px 15px; color: #34495e;">graph flipped vertically from the correct shape</td>
      <td style="padding: 12px 15px; color: #34495e;">sign of a<sub>n</sub> determines direction; magnitude affects steepness</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary: capstone sketching reference card — feature × source × what it determines
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Feature</th>
      <th style="${tableHeaders.summary}">Where it comes from</th>
      <th style="${tableHeaders.summary}">What it determines on the graph</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">End behavior</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree parity + sign of leading coefficient</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direction of each end as x → ±∞</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant term &nbsp;(= P(0))</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one anchor point on the y-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercepts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">real <a href="/algebra/polynomials/roots" style="${linkStyle}">roots</a> of P(x) = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where the graph meets the x-axis &nbsp;(at most n points)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Behavior at each x-intercept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplicity of the root in the <a href="/algebra/polynomials/factoring" style="${linkStyle}">factored form</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">crossing &nbsp;(odd) &nbsp;vs touching and turning &nbsp;(even)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Turning points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">calculus or test values between roots; bounded by n − 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">local maxima/minima — the bends of the curve</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Symmetry</td>
      <td style="padding: 12px 15px; color: #34495e;">parity of the exponents present</td>
      <td style="padding: 12px 15px; color: #34495e;">y-axis mirror &nbsp;(even) or 180° rotation about the origin &nbsp;(odd)</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 3, "End Behavior") — template C, failure
    // first. Running instance: P(x) = −2x⁵ + 100x⁴ − 3x + 7, positive at
    // x = 10 but overtaken by its leading term further out. Old obj3 text is
    // kept in sectionsContent.obj3, unused; its five passages, two rule boxes,
    // obj3Table and the punchline are carried in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciEndsTable = ciTableOpen(['x', 'P(x) = −2x⁵ + 100x⁴ − 3x + 7', 'leading term −2x⁵']) +
      ciRow(['10', '799 977', '−200 000'], { color: '#a4243b', cols: [1] }) +
      ciRow(['50', '−143', '−625 000 000'], { shade: true }) +
      ciRow(['100', 'about −10 000 000 000', '−20 000 000 000']) +
      ciRow(['1000', 'about −1.9 × 10¹⁵', '−2 × 10¹⁵'], { shade: true, last: true, color: '#2563EB', cols: [1, 2] }) +
      '</tbody></table>'

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
## Graph Features
 
- [End Behavior](!/algebra/definitions#end_behavior) — direction of the curve as $x \\to \\pm\\infty$, controlled by the leading term
- [Turning Point](!/algebra/definitions#turning_point) — local maximum or minimum; at most $n - 1$ for degree $n$
- [Multiplicity](!/algebra/definitions#multiplicity) — determines crossing vs touching at each root
 
## Structural Inputs
 
- [Leading Coefficient](!/algebra/definitions#leading_coefficient) — sign determines whether ends rise or fall
- [Degree (of a Polynomial)](!/algebra/definitions#degree_(of_a_polynomial)) — even vs odd controls whether ends move in same or opposite directions
- [Constant Term](!/algebra/definitions#constant_term) — equals $P(0)$, giving the y-intercept
- [Root (of a Polynomial)](!/algebra/definitions#root_(of_a_polynomial)) — x-intercepts of the graph`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
 

    obj1: {
  title: `The Graph of a Polynomial`,
  content: `A polynomial $P(x)$ assigns a value $y = P(x)$ to every real number $x$. Plotting each pair $(x, y)$ produces a curve in the coordinate plane that represents the polynomial geometrically.

@academic[fact,id:polynomial-graphs-are-smooth:Polynomial graphs are smooth
A formula built from powers of $x$ could, one might think, produce corners or jumps. It never does: a polynomial is defined at every real $x$, continuous, and differentiable everywhere, so its graph has no breaks, holes or sharp corners.
---
builton: Polynomial | /algebra/definitions#polynomial
summary: The graph of a polynomial has no breaks, holes or corners.
===
It flows continuously from left to right, bending and turning but never snapping or creating an angle. This smoothness distinguishes polynomial graphs from those of piecewise functions, absolute value expressions, or rational functions with asymptotes.]@

The shape of the curve is governed by the polynomial's degree and coefficients. A degree-$1$ polynomial produces a straight line. A degree-$2$ polynomial produces a parabola. Higher degrees create progressively more complex curves with more potential bends, but every polynomial graph shares the same fundamental character — smooth, continuous, and defined for all real $x$.`,
  before: ``,
  after: ``,
  link: '',
},

    obj2: {
  title: `Intercepts`,
  content: `A polynomial graph interacts with both axes, and each intersection carries algebraic meaning.

The y-intercept is the point where the graph crosses the vertical axis, found by evaluating $P(0)$. Since every power of $x$ vanishes at zero, $P(0)$ equals the constant term $a_0$. The polynomial $P(x) = 3x^4 - 2x^2 + 7$ has its y-intercept at $(0, 7)$, read directly from the last term.

The x-intercepts are the points where the graph crosses or touches the horizontal axis, found by solving $P(x) = 0$. These are the real [roots](!/algebra/polynomials/roots) of the polynomial, and finding them may require [factoring](!/algebra/polynomials/factoring), the [Rational Root Theorem](!/algebra/polynomials/rules), or numerical methods depending on the polynomial's complexity.

`,
  contentAfterRule1: `

It may have fewer — some roots may be complex — and it may have none at all. The polynomial $x^2 + 1$ never touches the x-axis because its only roots, $\\pm i$, are not real numbers.`,
  before: ``,
  after: ``,
  link: '',
},
  

    obj3: {
  title: `End Behavior`,
  content: `End behavior describes what happens to $P(x)$ as $x$ grows without bound in both directions. It is determined entirely by the leading term $a_nx^n$ — for extreme values of $x$, the highest-degree term dominates all others.

Two properties control the outcome: the degree $n$ and the sign of the leading coefficient $a_n$.

In either case, the two ends move in the same direction because an even power of $x$ is positive regardless of the sign of $x$.

Odd powers preserve the sign of $x$, so the two ends always move in opposite directions.

The polynomial $-2x^5 + 100x^4 - 3x + 7$ has odd degree and a negative leading coefficient, so its left end rises and its right end falls — regardless of how large the other coefficients are. At extreme values of $x$, the $-2x^5$ term overwhelms everything else.`,
  before: ``,
  after: ``,
  link: '',
},




    obj4: {
  title: `Turning Points`,
  content: `A turning point is a location where the graph changes direction — shifting from increasing to decreasing or from decreasing to increasing. These correspond to local maxima and local minima of the polynomial.

`,
  contentAfterRule2: `

A linear polynomial ($n = 1$) has none — it is a straight line with no change in direction. A quadratic ($n = 2$) has exactly one — the vertex of the parabola. A cubic ($n = 3$) has at most two, a quartic at most three, and so on.

The actual number of turning points may be less than the maximum. The cubic $P(x) = x^3$ has no turning points at all — it increases steadily from left to right with an inflection point at the origin but no reversal of direction. The cubic $P(x) = x^3 - 3x$ has exactly two turning points, achieving the maximum for its degree.

@academic[pitfall,aside:true,width:35%:Forcing the maximum number of turns
Drawing every cubic with two turns gives $x^3 + x$ a peak and a valley it does not have. Both $x^3$ and $x$ increase everywhere, so $x^3 + x$ rises the whole way with no turning points.
[Read more](!#pitfall-forcing-the-maximum-number-of-turns)]@

Knowing the upper bound on turning points serves as a reality check when sketching. If a degree-$4$ polynomial sketch shows four turning points, something is wrong — the graph has been drawn with one bend too many.`,
  before: ``,
  after: ``,
  link: '',
},
   

    obj5: {
  title: `Behavior at Roots`,
  content: `Not all x-intercepts look the same. The way a polynomial graph interacts with the x-axis at a root depends on the root's multiplicity — the number of times the corresponding factor appears in the [factorization](!/algebra/polynomials/factoring).

`,
  contentAfterRule3: `

At multiplicity $1$, the crossing is clean — the curve passes through at an angle, much like a line. At multiplicity $3$, the curve still crosses but flattens near the axis, creating an S-shaped inflection as it passes through.

At multiplicity $2$, the curve reaches the axis and turns back, resembling a parabola tangent to the x-axis. At multiplicity $4$, the same touch-and-turn occurs but with a flatter approach.

The polynomial $(x - 1)(x + 2)^2(x - 3)^3$ illustrates all three behaviors. At $x = 1$ (multiplicity $1$), the graph crosses at an angle. At $x = -2$ (multiplicity $2$), the graph touches and bounces back. At $x = 3$ (multiplicity $3$), the graph crosses with a flattened inflection. Recognizing these patterns from the factored form allows accurate sketching without plotting dozens of points.

@academic[pitfall,aside:true,width:35%:Counting factors instead of exponents
Reading $(x - 1)(x + 2)^2(x - 3)^3$ as a cubic because it has three factors predicts ends going opposite ways. The exponents add to $1 + 2 + 3 = 6$: even degree, positive leading coefficient, both ends rise.
[Read more](!#pitfall-counting-factors-instead-of-exponents)]@

The factored form carries more than the roots. Each exponent records a multiplicity, and together the factors also fix the degree of the polynomial and the sign of its leading coefficient, which decide the end behavior that the sketch must start and finish with.`,
  before: ``,
  after: ``,
  link: '',
},
   

    obj6: {
  title: `Symmetry`,
  content: `Some polynomials exhibit symmetry that simplifies both analysis and graphing.

An even function satisfies $P(-x) = P(x)$ for all $x$, making its graph symmetric about the y-axis. The left half is a mirror image of the right half.

`,
  contentAfterRule4: `

The polynomial $P(x) = x^4 - 3x^2 + 2$ is even: replacing $x$ with $-x$ leaves every term unchanged.

An odd function satisfies $P(-x) = -P(x)$ for all $x$, making its graph symmetric about the origin. Rotating the graph $180°$ around the origin produces the same curve.

The polynomial $P(x) = x^3 - 5x$ is odd: $P(-x) = -x^3 + 5x = -(x^3 - 5x) = -P(x)$.

@academic[pitfall,aside:true,width:35%:Judging symmetry by the degree
Calling $x^4 + x$ even because its degree is even fails at once: $P(1) = 2$ but $P(-1) = 0$, so the graph is not mirrored across the y-axis. Every power must be even; $x^4 + x$ has neither symmetry.
[Read more](!#pitfall-judging-symmetry-by-the-degree)]@

Most polynomials have neither symmetry. The presence of both even and odd powers — as in $x^3 + x^2$ — breaks both conditions. Recognizing symmetry when it exists cuts the graphing work in half, since the behavior on one side of the axis determines the other.`,
  before: ``,
  after: ``,
  link: '',
},
   

obj7: {
  title: `Graphing Linear Polynomials`,
  content: `The degree-$1$ polynomial $P(x) = ax + b$ is the only polynomial whose graph carries no curvature at all. Every point lies on a single straight line, and two points are enough to determine it completely.

The coefficient $a$ governs direction and steepness. When $a > 0$, the line climbs from left to right; when $a < 0$, it descends. Doubling $a$ doubles the steepness — each unit step in $x$ produces twice the vertical change.

Setting $x = 0$ places the graph at $(0, b)$ on the vertical axis. Setting $P(x) = 0$ and solving gives the x-intercept at $x = -\\frac{b}{a}$, the single [root](!/algebra/polynomials/roots) of the polynomial. With just these two points, the entire graph is fixed.

No turning points exist because the graph never changes direction — it increases everywhere or decreases everywhere, depending on the sign of $a$. End behavior follows the same logic: as $x$ moves toward $+\\infty$ or $-\\infty$, the line continues without bound in the direction $a$ dictates.`,
  before: ``,
  after: ``,
  link: '',
},

 
    obj8: {
  title: `Graphing Quadratic Polynomials`,
  content: `A quadratic polynomial $P(x) = ax^2 + bx + c$ produces a parabola — a U-shaped curve with a single turning point called the vertex.

The sign of $a$ controls the orientation. When $a > 0$, the parabola opens upward and the vertex is the minimum point. When $a < 0$, it opens downward and the vertex is the maximum. The magnitude of $a$ affects width: larger values of $|a|$ produce a narrower curve, smaller values a wider one.

The vertex lies at $x = -\\frac{b}{2a}$, and the corresponding $y$-value is $P\\left(-\\frac{b}{2a}\\right)$. The vertical line $x = -\\frac{b}{2a}$ is the axis of symmetry — every point on the parabola has a mirror image across this line.

`,
  contentAfterRule5: `

@academic[pitfall,aside:true,width:35%:Dropping the minus in the vertex formula
Using $x = \\frac{b}{2a}$ for $x^2 - 2x - 3$ gives $x = -1$, where $P(-1) = 0$ is a root, not the minimum. With $x = -\\frac{b}{2a}$ the vertex is at $x = 1$, with $P(1) = -4$.
[Read more](!#pitfall-dropping-the-minus-in-the-vertex-formula)]@

Together, the sign of $a$, the vertex and the discriminant settle the sketch of a parabola: which way it opens, where it turns, and whether it reaches the x-axis. For the parabola $x^2 - 2x - 3$ shown below, $a = 1$, $b = -2$ and $c = -3$.`,
  before: ``,
  after: ``,
  link: '',
},
 
    obj9: {
  title: `Graphing Cubic Polynomials`,
  content: `A cubic polynomial $P(x) = ax^3 + bx^2 + cx + d$ produces a curve whose two ends always move in opposite directions — one rising, one falling — determined by the sign of $a$.

Unlike a parabola, a cubic is guaranteed to cross the x-axis at least once.

`,
  contentAfterRule6: `

It may cross once, twice, or three times, depending on the nature of its roots.


A cubic has at most two turning points. When both exist, the curve rises, turns, falls, turns again, and rises (or the reverse), creating an S-like profile. When no turning points exist — as with $P(x) = x^3$ — the curve increases or decreases monotonically, bending but never reversing direction.

The inflection point, where the curve changes from concave up to concave down or vice versa, is a defining feature of cubics. It occurs at $x = -\\frac{b}{3a}$ and is the point where the curvature changes sign. For $P(x) = x^3$, the inflection point is at the origin, where the curve transitions smoothly from bending one way to bending the other.`,
  before: ``,
  after: ``,
  link: '',
},
  
    obj10: {
  title: `Graphing Higher-Degree Polynomials`,
  content: `Beyond cubics, polynomial graphs grow more complex but remain governed by the same principles.

A quartic ($n = 4$) can have up to three turning points. Its ends move in the same direction — both up if $a_4 > 0$, both down if $a_4 < 0$ — because the degree is even. The graph may resemble a W shape, a U shape, or something in between, depending on how many real roots and turning points it has.

A quintic ($n = 5$) can have up to four turning points. Its ends move in opposite directions, like a cubic, but the curve between them can be far more intricate — with multiple crossings and direction changes creating a winding path from one end to the other.

The general pattern holds at every degree. A polynomial of degree $n$ has at most $n - 1$ turning points, at most $n$ x-intercepts, and end behavior dictated by whether $n$ is even or odd and whether $a_n$ is positive or negative. Even degree means both ends go the same way; odd degree means they go opposite ways.

As the degree increases, accurately sketching the graph by hand becomes harder. But the structural rules — end behavior, intercept count, turning point bound, and multiplicity behavior at roots — still provide enough information to produce a reasonable sketch without plotting every point.`,
  before: ``,
  after: ``,
  link: '',
},
  

    obj11: {
  title: `Sketching Strategy`,
  content: `A reliable sketch follows from a sequence of steps that extract the most informative features of the polynomial before any freehand drawing begins.

Start with end behavior. The degree and leading coefficient determine whether the curve rises or falls at each extreme. This frames the entire sketch — the curve must begin and end in the right directions.

Next, find the y-intercept by evaluating $P(0)$. This gives a concrete anchor point on the vertical axis.

Then find the x-intercepts by solving $P(x) = 0$. If the polynomial is in [factored form](!/algebra/polynomials/factoring), the roots and their multiplicities are immediately visible. If not, the [Rational Root Theorem](!/algebra/polynomials/rules) and synthetic division may help. At each root, note whether the graph crosses (odd multiplicity) or touches and turns (even multiplicity).

@academic[pitfall,aside:true,width:35%:Drawing through every root
Passing straight through every root sends $x(x - 2)^2$ below the axis to the right of $x = 2$. The root $2$ is double, so the graph touches at $(2, 0)$ and turns back up.
[Read more](!#12)]@

Plot the intercepts and mark the crossing or touching behavior at each x-intercept. Determine turning points if possible — for quadratics, the vertex formula gives the exact location; for higher degrees, calculus or test points between roots can help.

Finally, connect the plotted points with a smooth curve that respects end behavior, passes through or touches each x-intercept as required, and does not exceed the maximum number of turning points. The result is a sketch that captures the essential shape of the polynomial.`,
  before: ``,
  after: ``,
  link: '',
},
  
    obj12: {
  title: `Common Mistakes`,
  content: `Several errors recur when graphing polynomials, most of them stemming from misapplied rules or overlooked details.

Confusing end behavior for even and odd degrees is common. Even degree means both ends go the same direction; odd degree means they go opposite directions. Mixing these up inverts the entire shape of the graph.

Ignoring multiplicity at roots leads to incorrect crossings. A root with even multiplicity produces a touch, not a crossing. Drawing the graph straight through an x-intercept where it should bounce back — or showing a bounce where it should cross — misrepresents the polynomial's behavior.

Drawing sharp corners violates the fundamental smoothness of polynomial curves. Every polynomial graph is differentiable everywhere, meaning it has no angles, cusps, or points. Every change in direction happens through a smooth curve.

Exceeding the turning point bound creates impossible graphs. A cubic with three turning points or a quartic with four has too many direction changes for its degree. The bound of $n - 1$ is absolute.

Ignoring the leading coefficient's sign flips the entire graph. The polynomials $x^4 - 3x^2 + 1$ and $-x^4 + 3x^2 - 1$ have turning points at the same $x$-values (mirrored across the $x$-axis) and the same roots, but completely opposite orientations — one opens upward at the extremes, the other downward.`,
  before: ``,
  after: `Three of the four slips read too much into a single fact: the degree caps the number of turns but does not require them, the number of factors is not the degree, and an even degree does not make a graph symmetric. The fourth drops the minus sign in $x = -\\frac{b}{2a}$. A few computed values catch all four: the value at a large negative $x$ shows the end behaviour, a pair of opposite inputs tests symmetry, and comparing values near the claimed vertex shows whether it is really the lowest point.`,
  link: '',
},
    obj13:{
      title:`Summary: A Sketching Reference Card`,
      content:`A polynomial sketch is built feature by feature, with each piece of the algebra contributing one constraint on the graph. The table below collects every feature covered above, where it comes from in the polynomial, and what it determines on the curve. Working through the rows in order yields a complete sketch.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj14:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
      link:'',
  
    },


    obj15:{
  
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    }
  
  }


  const introContent = {
  id: "intro",
  title: "What a Polynomial Looks Like",
  content: `Every polynomial carries a shape. Its degree, its coefficients, and its [roots](!/algebra/polynomials/roots) together determine a curve — one that can be read for information that the algebraic form alone does not immediately reveal. Where does the curve cross the axes? How many times does it change direction? What happens at the far ends?

Translating between the equation and the picture is a skill that runs both ways. The algebra predicts the geometry, and the geometry confirms the algebra. The sections that follow develop the tools for moving fluently between $P(x)$ as a formula and $P(x)$ as a curve in the coordinate plane.`
}

// FAQ pass 2026-10-31: kept obj1 and obj3. Rewrote obj2: the two quartics
// share x-values of their turning points, not the points themselves, and the
// flip moves the y-intercept from 1 to -1, so "without moving a single
// intercept" became "without moving a single root". Added the polynomial
// that shadows |x| (fact box under "The Graph of a Polynomial"), large middle
// coefficients and end behavior (one sentence under "End Behavior") and the
// half-turn symmetry of every cubic (fact box under cubics).
const faqQuestions = {
  obj1: {
    question: "Why are polynomial graphs always smooth?",
    answer: "Because a polynomial is differentiable at every point, which rules out corners, cusps and sharp points entirely. Every change of direction happens as a curve rather than an angle, and the graph has no breaks or gaps either, since a polynomial is defined for every real input. A sketch with a sharp bend is not the graph of any polynomial.",
    sectionId: "12"
  },
  obj2: {
    question: "Do two polynomials with the same roots have the same graph?",
    answer: "No, because the leading coefficient decides the orientation. The polynomials $x^4 - 3x^2 + 1$ and $-x^4 + 3x^2 - 1$ share every root and have their turning points at the same $x$-values, yet one rises at both extremes while the other falls. Flipping the sign of the leading coefficient reflects the whole curve across the $x$-axis without moving a single root.",
    sectionId: "12"
  },
  obj3: {
    question: "Does a cubic always have two turning points?",
    answer: "No. The bound of $n - 1$ is a maximum, not a promise. A cubic has at most two turning points, and $x^3 - 3x$ achieves that, but $x^3$ has none at all: it rises steadily with an inflection at the origin and never reverses direction. Drawing more than $n - 1$ turns is impossible; drawing fewer is common.",
    sectionId: "4"
  },
  obj4: {
    question: "Can a polynomial graph look like it has a corner?",
    answer: "Yes, closely enough that the eye cannot tell. No polynomial graph has a true corner, but Weierstrass proved in 1885 that any unbroken curve over a closed interval can be shadowed as closely as you like by a polynomial; some polynomial stays within $0.001$ of the V-shaped graph of $|x|$ for every $x$ from $-1$ to $1$. The corner becomes a bend too tight to see.",
    sectionId: "1"
  },
  obj5: {
    question: "Can large middle coefficients change a polynomial's end behavior?",
    answer: "No, they only reshape the middle of the graph. In $-2x^5 + 100x^4 - 3x + 7$ the $100x^4$ term outweighs $-2x^5$ whenever $|x| < 50$, so on the right the curve climbs to a peak near $x = 40$ before turning down. Further out the leading term dominates every other term, so the left end still rises and the right end still falls, as odd degree with a negative leading coefficient demands.",
    sectionId: "3"
  },
  obj6: {
    question: "Is the graph of a cubic symmetric?",
    answer: "Yes, every cubic is symmetric about its inflection point. Shifting $x$ by $-\\frac{b}{3a}$ removes the $x^2$ term and leaves $at^3 + pt$ plus a constant, and $at^3 + pt$ is an odd function, so a half-turn about the inflection point maps the curve onto itself. When a cubic has two turning points they are mirror images through that point, like the peak $(-1, 2)$ and valley $(1, -2)$ of $x^3 - 3x$ about the origin.",
    sectionId: "9"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Graphing Polynomials",
    "description": "Learn to graph polynomials: end behavior, intercepts, turning points, multiplicity at roots, symmetry. Step-by-step sketching for linear, quadratic, cubic, and higher-degree polynomials.",
    "url": "https://www.learnmathclass.com/algebra/polynomials/graphing",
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
      "name": "Polynomial Graphs"
    },
    "teaches": [
      "End behavior from degree and leading coefficient",
      "Finding x-intercepts and y-intercepts",
      "Turning points and their maximum count",
      "Multiplicity behavior: crossing vs touching",
      "Even and odd function symmetry",
      "Graphing quadratic, cubic, and higher-degree polynomials",
      "Step-by-step polynomial sketching strategy"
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
        "name": "Polynomials",
        "item": "https://www.learnmathclass.com/algebra/polynomials"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Graphing",
        "item": "https://www.learnmathclass.com/algebra/polynomials/graphing"
      }
    ]
  },
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpTurns = { kind: 'pieces', svgTitle: 'x^3 has no turning points; x^3 - 3x has two', xRange: [-2.5, 2.5], yRange: [-4, 4],
    pieces: [
      { fn: (x) => x ** 3, from: -2.5, to: 2.5, ends: [null, null], color: 'g' },
      { fn: (x) => x ** 3 - 3 * x, from: -2.5, to: 2.5, ends: [null, null], color: 'f' },
    ],
    points: [{ x: -1, y: 2, label: '(−1, 2)', pos: 'n' }, { x: 1, y: -2, label: '(1, −2)', pos: 's' }],
    notes: [{ x: -2.4, y: 3.4, text: 'x³ − 3x: two turning points', pos: 'e', color: 'f' }, { x: 0.3, y: -3.4, text: 'x³: no turning points', pos: 'e', color: 'g' }],
    caption: 'Both are cubics: at most 2 turns, but x³ uses none' };
  const fpHigherDegree = { kind: 'pieces', svgTitle: 'A quartic with 3 turns and a quintic with 4 turns', xRange: [-2.6, 2.6], yRange: [-6, 8],
    pieces: [
      { fn: (x) => x ** 4 - 5 * x * x + 4, from: -2.6, to: 2.6, ends: [null, null], color: 'f' },
      { fn: (x) => x ** 5 - 5 * x ** 3 + 4 * x, from: -2.6, to: 2.6, ends: [null, null], color: 'r' },
    ],
    notes: [{ x: -1.9, y: 7.4, text: 'quartic x⁴ − 5x² + 4: 3 turns, both ends up', pos: 'e', color: 'f' },
      { x: -1.9, y: 6.6, text: 'quintic x⁵ − 5x³ + 4x: 4 turns, ends opposite', pos: 'e', color: 'r' }],
    caption: 'Even degree: ends agree; odd degree: ends disagree' };

  const conceptIntroFigures = {
    endsTable: ciEndsTable,
  };

  const demoUnits = {
    roots: demoUnitFrame({
      svg: inequalityVisualizerDiagrams['poly-double'],
      caption: 'A simple root crosses, a double root touches',
      text: 'At x = &#8722;3 the curve passes straight through the axis; at x = 2, a root of multiplicity two, it touches and turns back, and the sign chart underneath records no change there. Odd multiplicity crosses, even multiplicity bounces, and higher multiplicities flatten the approach. Compare the two behaviours at the axis on the',
      href: '/algebra/visual-tools/inequality',
      linkText: 'inequality visual explorer',
    }),
    quadratic: demoUnitFrame({
      svg: equationVisualizerDiagrams['quad-high'],
      caption: 'x&#178; &#8722; 2x &#8722; 3 against the level y = 5',
      text: 'The parabola opens upward because its leading coefficient is positive, its vertex is the single turning point, and the level line y = 5 meets it twice, at the x-values where x&#178; &#8722; 2x &#8722; 3 = 5. Lower the level to the axis and those crossings become the x-intercepts. Drag the level up and down on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    cubic: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-shifted'],
      caption: 'x&#179; &#8722; 4x = 3: opposite ends, two turning points',
      text: 'The cubic falls on the left and rises on the right, its two turning points bracketing the dip, and the level y = 3 catches it once on the far right while a lower level would catch it three times. Odd degree means the ends go opposite ways and at least one crossing always exists. Raise and lower the level on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    turns: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTurns),
      caption: 'The maximum is not always used',
      text: 'The section\'s two cubics. x&#179; rises the whole way, flattening at the origin but never reversing: no turning points. x&#179; &#8722; 3x rises to a peak at (&#8722;1, 2), falls to a valley at (1, &#8722;2) and rises again: two turning points, the most a cubic can have.',
    }),
    higher: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHigherDegree),
      caption: 'Quartic and quintic side by side',
      text: 'x&#8308; &#8722; 5x&#178; + 4 is a W with three turning points and four roots, both ends rising because the degree is even and the leading coefficient positive. x&#8309; &#8722; 5x&#179; + 4x has five roots and four turning points, and its ends point in opposite directions because the degree is odd.',
    }),
  };

  const linearPolyCases = {
    prefaceTitle: 'One coefficient, one direction',
    preface: 'The graph of $P(x) = ax + b$ is a single straight line with no curvature and no turning points. The coefficient $a$ governs its direction and steepness.',
    conclusionTitle: 'Takeaway',
    conclusion: 'Two points fix the whole graph: $(0, b)$ on the vertical axis and the root at $x = -\\dfrac{b}{a}$. Doubling $a$ doubles the steepness.',
    parent: {
      kicker: 'Linear polynomial',
      formula: '$P(x) = ax + b$',
      splitBy: 'the sign of $a$',
    },
    cases: [
      {
        id: 'climbs', condition: '$a > 0$',
        count: { n: '↗' },
        headline: 'Climbs from left to right',
        desc: 'increases everywhere and never changes direction',
      },
      {
        id: 'descends', condition: '$a < 0$',
        count: { n: '↘' },
        headline: 'Descends from left to right',
        desc: 'decreases everywhere and never changes direction',
      },
    ],
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'forcing-the-maximum-number-of-turns', name: `Forcing the maximum number of turns`, errorAt: 0,
        what: `The bound of $n - 1$ turning points is treated as the number every graph of degree $n$ must have, so each cubic is drawn with a peak and a valley.`,
        wrong: [`$x^3 + x$ is a cubic, so it is sketched rising to a peak, falling to a valley and rising again.`],
        right: [`$x^3$ and $x$ both increase everywhere, so their sum increases everywhere too. The graph of $x^3 + x = x(x^2 + 1)$ rises the whole way, crosses the axis only at the origin, and has no turning points.`],
        why: `The familiar S-shaped cubics, such as $x^3 - 3x$, use both turns, and the bound is remembered as a fixed count rather than a ceiling.`,
        check: `Ask whether the polynomial can fall anywhere. For $x^3 + x$, a larger $x$ makes both $x^3$ and $x$ larger, so the value never falls; the values at $x = -1, 0, 1, 2$ are $-2, 0, 2, 10$. A curve that never falls has no peak and no valley.` },
      { id: 'counting-factors-instead-of-exponents', name: `Counting factors instead of exponents`, errorAt: 0,
        what: `The degree is read from the number of factors in the factored form, and the exponents are ignored. The wrong degree then gives the wrong end behavior.`,
        wrong: [`$(x - 1)(x + 2)^2(x - 3)^3$ has three factors, so it is taken as a cubic: odd degree with a positive leading coefficient, so the left end falls and the right end rises.`],
        right: [`The degree is the sum of the exponents, $1 + 2 + 3 = 6$, and the leading term is $x \\cdot x^2 \\cdot x^3 = x^6$. Even degree with a positive leading coefficient: both ends rise.`],
        why: `Each factor gives one root, so counting factors feels like counting the degree, and the exponents are treated as details that only shape the graph at each root.`,
        check: `Test a large negative value. At $x = -10$ the factors are $-11$, $(-8)^2 = 64$ and $(-13)^3 = -2197$. Two negative numbers and a positive one multiply to a positive number, so the left end is up, not down.` },
      { id: 'judging-symmetry-by-the-degree', name: `Judging symmetry by the degree`, errorAt: 0,
        what: `Symmetry is decided from the leading term alone: an even degree is taken to mean an even function, and an odd degree an odd function.`,
        wrong: [`$x^4 + x$ has even degree, so its graph is drawn as a mirror image across the y-axis.`],
        right: [`Replace $x$ with $-x$. $P(-x) = x^4 - x$, which is neither $P(x) = x^4 + x$ nor $-P(x) = -x^4 - x$. The polynomial has neither symmetry, because it mixes an even power with an odd one.`],
        why: `The words even and odd describe both the degree and the symmetry, and the leading term is the one that already decides the end behavior.`,
        check: `Substitute one pair of opposite values. An even function gives equal values at $x = 1$ and $x = -1$, an odd function gives opposite values; for $x^4 + x$ they are $2$ and $0$, which are neither.` },
      { id: 'dropping-the-minus-in-the-vertex-formula', name: `Dropping the minus in the vertex formula`, errorAt: 0,
        what: `The vertex is computed as $\\frac{b}{2a}$ instead of $-\\frac{b}{2a}$, which puts it at the mirror position on the other side of the y-axis.`,
        wrong: [`For $x^2 - 2x - 3$, $a = 1$ and $b = -2$, so $x = \\frac{-2}{2} = -1$, and the vertex is taken as $(-1, P(-1)) = (-1, 0)$.`],
        right: [`$$x = -\\frac{b}{2a} = -\\frac{-2}{2 \\cdot 1} = 1$$`, `And $P(1) = 1 - 2 - 3 = -4$. The vertex is $(1, -4)$.`],
        why: `With a negative $b$, the minus in the formula and the sign of $b$ cancel, and one of the two signs is easily lost.`,
        check: `With $a > 0$ the vertex is the lowest point, but $P(1) = -4$ lies below $P(-1) = 0$, so $(-1, 0)$ cannot be the minimum; it is a root. The vertex also sits midway between the roots $-1$ and $3$: $\\frac{-1 + 3}{2} = 1$.` },
    ],
  };

  // Procedure rollout 2026-11-14: The sketching strategy on one polynomial (obj11).
  const sketchingSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$P(x) = x(x - 2)^2$',
      rows: [
        { step: 'Start with end behavior', stepSub: 'From the degree and the leading coefficient', example: 'degree $3$, positive leading coefficient: falls on the left, rises on the right' },
        { step: 'Find the y-intercept', example: '$P(0) = 0$' },
        { step: 'Find the x-intercepts and their multiplicities', example: '$x = 0$ (single), $x = 2$ (double)' },
        { step: 'Mark crossing or touching at each x-intercept', example: 'crosses at $0$, touches and turns at $2$' },
        { step: 'Connect the points with a smooth curve', example: 'up through $(0, 0)$, down to touch $(2, 0)$, then up again' },
      ],
    },
  };

  // a small graph with a formula box for the section "Intercepts" (Graph Studio lesson figure)
  const gsFigures = {
    intercepts: scenePicture(
      { expressions: [{ text: 'y = 3x^4 - 2x^2 + 7', color: '#2563EB', width: 2.5 }], view: { cx: 0, cy: 3, ux: 0.0125, uy: 0.05 } },
      { width: 560, height: 320, editable: 0, tries: ['y = x^2 + 1', 'y = x^3 - 4x', 'y = x^2 - 4x + 3'] }
    ),
  }
return {
  props:{
    pageTheorems,
    gsFigures,
    sketchingSteps,
    pitfallData,
    linearPolyCases,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj3Table,
    obj6Table,
    obj12Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Graphing Polynomials: End Behavior, Intercepts & Turning Points | Learn Math Class",
      description: "Learn to graph polynomials: end behavior, intercepts, turning points, multiplicity at roots, symmetry. Step-by-step sketching for linear, quadratic, cubic, and higher-degree polynomials.",
      keywords: keyWords.join(", "),
      url: "/algebra/polynomials/graphing",
      name: "Graphing Polynomials"
    },
  }
}
   }

// export default function GraphingPage({seoData,sectionsContent , introContent}) {

const figureTheme = { title: '#06357A', parentBg: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { MatrixSteps, FunctionGraph }

export default function GraphingPage({ pageTheorems, gsFigures, sketchingSteps, pitfallData,linearPolyCases, seoData, sectionsContent, introContent, obj3Table, obj6Table, obj12Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 3 concept introduction — template C (failure first).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `To see where a graph is heading, plot a few points and follow the trend.`,
        content: [
          `For $P(x) = -2x^5 + 100x^4 - 3x + 7$, the trend for positive $x$ looks clear at first: the big $100x^4$ term pushes the values up.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        tone: 'break',
        lead: `At x = 10 the value is large and positive — by x = 100 it is hugely negative.`,
        content: [
          ciTable('endsTable'),
          `$100x^4$ wins for moderate $x$, but $-2x^5$ grows faster and takes over. By $x = 1000$ the value is within about $5\\%$ of the leading term alone.`,
        ],
      },
      {
        id: 'diagnosis',
        lead: `For large |x| only the leading term matters.`,
        content: [
          `Two properties control the outcome: the degree $n$ and the sign of the leading coefficient $a_n$.`,
          `The polynomial $-2x^5 + 100x^4 - 3x + 7$ has odd degree and a negative leading coefficient, so its left end rises and its right end falls — regardless of how large the other coefficients are. At extreme values of $x$, the $-2x^5$ term overwhelms everything else.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [end behavior](!/algebra/definitions#end_behavior) of a polynomial is what $P(x)$ does as $x \\to +\\infty$ and as $x \\to -\\infty$; the leading term $a_nx^n$ alone decides it.`,
        formula: [
          `End behavior describes what happens to $P(x)$ as $x$ grows without bound in both directions. It is determined entirely by the leading term $a_nx^n$ — for extreme values of $x$, the highest-degree term dominates all others.`,
        ],
        footer: `So $-2x^5 + 100x^4 - 3x + 7$ rises on the left and falls on the right, exactly as $-2x^5$ does.`,
      },
      {
        id: 'kind',
        lead: `Two facts decide it: whether the degree is even or odd, and the sign of the leading coefficient.`,
        content: [
          <Theorem key={'thm-end-behavior'} id="end-behavior" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          `In either case, the two ends move in the same direction because an even power of $x$ is positive regardless of the sign of $x$.`,
          `Odd powers preserve the sign of $x$, so the two ends always move in opposite directions.`,
          <DiagramFrame
            key={'case-graph-end-behavior-grid'}
            id="polynomial-graph-end-behavior-grid"
            title="End Behavior: The Four Cases"
            source="/algebra/polynomials/graphing"
            related={false}
            layout="top"
          >
            <CaseGraph data={endBehaviorGrid} variant="grid" />
          </DiagramFrame>,
          `@academic[punchline:Far from the origin a polynomial behaves like its leading term, so the parity of the degree and one sign fix both ends.]@`,
        ],
      },
      {
        id: 'caveat',
        lead: `End behavior says nothing about the middle of the graph.`,
        content: [
          `The polynomial above climbs to about $51$ million at $x = 40$ before it turns down. Bends like that come from [turning points](!/algebra/polynomials/graphing#4), not from the leading term.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers turning points, behavior at roots, symmetry, graphing polynomials degree by degree, a sketching strategy, common mistakes and a reference card.`,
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
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-at-most-n-roots'} id="at-most-n-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <GraphTry key={'gs-intercepts'} picture={gsFigures.intercepts} caption="$P(x) = 3x^4 - 2x^2 + 7$ meets the $y$-axis at its constant term, $7$, and never meets the $x$-axis. Press a formula, or type your own polynomial, and count the $x$-intercepts." calculatorHref="/functions/calculators/graphing-calculator" explorerHref="/functions/visual-tools/function-explorer" />,
          "The $y$-intercept can be read from the formula at a glance. The $x$-intercepts take real work, and they say the most about the graph.", /* gs-remark: the closing words after the small graph */
        ]
    },

    // obj3: prose + end-behavior comparison table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          <ConceptIntro key={'obj3-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-turning-points-bound'} id="turning-points-bound" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule2,
          <div key={'unit-turns'} dangerouslySetInnerHTML={{ __html: demoUnits.turns }} />,
          `Degree n caps the number of turns at n − 1; it never forces them.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-multiplicity-crossing'} id="multiplicity-crossing" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule3,
                  <div key={'unit-roots'} dangerouslySetInnerHTML={{ __html: demoUnits.roots }} />,
          `Multiplicity decides whether a root is a crossing or a touch, and the sketch depends on it.`,
          <DiagramFrame
            key={'taxonomy-polynomial-graph-behavior-at-roots'}
            id="polynomial-graph-behavior-at-roots"
            title="Behavior at Roots"
            source="/algebra/polynomials/graphing"
            related={false}
          >
            <Taxonomy data={tx_behaviorAtRoots} variant="tree" />
          </DiagramFrame>,
        ]
    },

    // obj6: prose + symmetry aggregation table
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-even-odd-polynomials'} id="even-odd-polynomials" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule4,
          <DiagramFrame
            key={'feature-matrix-graphing-symmetry-matrix'}
            id="graphing-symmetry-matrix"
            title="Symmetry"
            source="/algebra/polynomials/graphing"
            related={false}
          >
            <FeatureMatrix data={fm_obj6Table} />
          </DiagramFrame>,
          `@academic[punchline:Symmetry is read from every exponent, not from the degree: all even powers mirror, all odd powers rotate, a mix gives neither.]@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-diagram'}
            id="linear-polynomial-slope-sign-cases"
            title="Linear polynomials: the sign of a"
            source="/algebra/polynomials/graphing"
          >
            <CaseSplit data={linearPolyCases} variant="poster" proseStyle="cards" theme={figureTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-discriminant-roots'} id="discriminant-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5,
                  <div key={'unit-quadratic'} dangerouslySetInnerHTML={{ __html: demoUnits.quadratic }} />,
          `The vertex is the one point every sketch of a parabola must get right.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-odd-degree-real-root'} id="odd-degree-real-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule6,
                  <div key={'unit-cubic'} dangerouslySetInnerHTML={{ __html: demoUnits.cubic }} />,
          `Higher degrees add turning points, but the end behaviour rule stays the same.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <div key={'unit-higher'} dangerouslySetInnerHTML={{ __html: demoUnits.higher }} />,
          `Counting roots, turns and end directions is enough to recognise the degree of a sketch.`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-procedure'}
            id="sketching-strategy-steps"
            title="The sketching strategy on one polynomial"
            source="/algebra/polynomials/graphing"
            before={"The steps of this section, run on the polynomial from the note beside the text. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={sketchingSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to graph a polynomial](!/algebra/polynomials/methods/graph-polynomials) →@`,
        ]
    },

    // obj12: prose + common-mistakes aggregation table
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'feature-matrix-graphing-common-mistakes-matrix'}
            id="graphing-common-mistakes-matrix"
            title="Common Mistakes"
            source="/algebra/polynomials/graphing"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="polynomial-graph-pitfalls"
            title="Common pitfalls in graphing polynomials"
            source="/algebra/polynomials/graphing"
            after={sectionsContent.obj12.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj13: NEW capstone with summary table — sketching reference card
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-graphing-summary-sketching-reference-card-matrix'}
            id="graphing-summary-sketching-reference-card-matrix"
            title="Summary: A Sketching Reference Card"
            source="/algebra/polynomials/graphing"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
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
        title:`Graphing Polynomials FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Graphing Polynomials</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
   <LessonLinks url="/algebra/polynomials/graphing" />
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