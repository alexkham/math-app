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
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import DiagramFrameV2 from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphSliders } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to graph logarithmic functions. The page covers the basic shape, domain and range, the vertical asymptote, key points, how the base changes the shape, horizontal and vertical shifts, stretches, compressions and reflections, writing equations from graphs, and the mirror relationship with exponential graphs.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="38" x2="72" y2="38" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="13.8" y1="8" x2="13.8" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="13.8" y1="8" x2="13.8" y2="58" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><path d="M14.3 60.2 L15.0 50.8 L15.7 46.1 L16.4 42.9 L17.2 40.4 L17.9 38.5 L18.6 36.9 L19.3 35.5 L20.1 34.2 L20.8 33.1 L21.5 32.2 L22.2 31.3 L22.9 30.4 L23.7 29.7 L24.4 29.0 L25.1 28.3 L25.8 27.7 L26.5 27.1 L27.3 26.6 L28.0 26.0 L28.7 25.5 L29.4 25.1 L30.2 24.6 L30.9 24.2 L31.6 23.8 L32.3 23.4 L33.0 23.0 L33.8 22.6 L34.5 22.3 L35.2 21.9 L35.9 21.6 L36.6 21.3 L37.4 20.9 L38.1 20.6 L38.8 20.4 L39.5 20.1 L40.3 19.8 L41.0 19.5 L41.7 19.3 L42.4 19.0 L43.1 18.8 L43.9 18.5 L44.6 18.3 L45.3 18.0 L46.0 17.8 L46.7 17.6 L47.5 17.4 L48.2 17.2 L48.9 17.0 L49.6 16.8 L50.4 16.6 L51.1 16.4 L51.8 16.2 L52.5 16.0 L53.2 15.8 L54.0 15.6 L54.7 15.4 L55.4 15.3 L56.1 15.1 L56.8 14.9 L57.6 14.8 L58.3 14.6 L59.0 14.4 L59.7 14.3 L60.5 14.1 L61.2 14.0 L61.9 13.8 L62.6 13.7 L63.3 13.5 L64.1 13.4 L64.8 13.2 L65.5 13.1 L66.2 13.0 L66.9 12.8 L67.7 12.7 L68.4 12.5 L69.1 12.4 L69.8 12.3 L70.6 12.2 L71.3 12.0 L72.0 11.9" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25.6" cy="38" r="2.2" fill="#854F0B"/><text x="44" y="72" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">asymptote at x = 0</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Transformations"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Transformation","features":[{"id":"c1","name":"Form","type":"text"},{"id":"c2","name":"Effect on the graph","type":"text"},{"id":"c3","name":"(a, 1) becomes","type":"text"}],"items":[{"id":"r1","name":"Horizontal shift","values":{"c1":"y = logₐ(x − h)","c2":"shifts h units right (h > 0); asymptote moves to x = h; domain becomes x > h","c3":"(a + h, 1)"}},{"id":"r2","name":"Vertical shift","values":{"c1":"y = logₐ(x) + k","c2":"shifts k units up (k > 0); asymptote and domain unchanged","c3":"(a, 1 + k)"}},{"id":"r3","name":"Vertical stretch","values":{"c1":"y = c · logₐ(x)","c2":"scales y-values by factor c; (1, 0) stays fixed; |c| > 1 stretches, |c| < 1 compresses","c3":"(a, c)"}},{"id":"r4","name":"Reflection in x-axis","values":{"c1":"y = −logₐ(x)","c2":"flips up ↔ down; an increasing log becomes decreasing; equivalent to log_{1/a}","c3":"(a, −1)"}},{"id":"r5","name":"Reflection in y-axis","values":{"c1":"y = logₐ(−x)","c2":"flips left ↔ right; domain becomes x < 0; asymptote still the y-axis","c3":"(−a, 1)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Effect of Base on Shape"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Function","features":[{"id":"c1","name":"Direction","type":"text"},{"id":"c2","name":"Anchor (a, 1)","type":"text"},{"id":"c3","name":"Steepness vs the others","type":"text"}],"items":[{"id":"r1","name":"y = log₂(x)","values":{"c1":"increasing","c2":"(2, 1)","c3":"smallest base of the three increasing logs — steepest"}},{"id":"r2","name":"y = ln(x)","values":{"c1":"increasing","c2":"(e, 1) ≈ (2.72, 1)","c3":"between log₂ and log₁₀ — middle of the pack"}},{"id":"r3","name":"y = log₁₀(x)","values":{"c1":"increasing","c2":"(10, 1)","c3":"largest base of the three — flattest"}},{"id":"r4","name":"y = log₍₁⁄₂₎(x)","values":{"c1":"decreasing","c2":"(0.5, 1)","c3":"reflection of log₂ across the x-axis (since log₍₁⁄₂₎(x) = −log₂(x))"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Key Points"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Anchor point","features":[{"id":"c1","name":"Why it lies on every graph","type":"text"},{"id":"c2","name":"Concrete coordinates","type":"text"}],"items":[{"id":"r1","name":"(1, 0)","values":{"c1":"logₐ(1) = 0 because a⁰ = 1 for every valid base","c2":"(1, 0) for log₂, ln, log₁₀ — the same point on all of them"}},{"id":"r2","name":"(a, 1)","values":{"c1":"logₐ(a) = 1 because a¹ = a","c2":"(2, 1) for log₂; (e, 1) ≈ (2.718, 1) for ln; (10, 1) for log₁₀"}},{"id":"r3","name":"(1⁄a, −1)","values":{"c1":"logₐ(1⁄a) = −1 because a⁻¹ = 1⁄a","c2":"(0.5, −1) for log₂; (1⁄e, −1) ≈ (0.368, −1) for ln; (0.1, −1) for log₁₀"}}]};


import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import { withFactsSection } from '@/app/components/page-components/facts/FactsList'

export async function getStaticProps(){
  // Facts on this page (shown from 3 facts up).
  const { getPageFacts } = await import('@/app/utils/getPageFacts.mjs')
  const pageFacts = getPageFacts('/algebra/logarithms/graphs')

  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/logarithms/graphs')
const keyWords = [
  "logarithmic graphs",
  "graph of log x",
  "log function graph",
  "logarithm transformations",
  "vertical asymptote logarithm",
  "log graph domain range",
  "how to graph logarithms",
  "ln x graph",
  "log base 2 graph",
  "logarithm graph shifts",
  "logarithmic function transformations",
  "log graph key points",
  "inverse exponential graph",
  "graphing log functions",
  "logarithm vertical stretch"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj4 — aggregation (reference): three anchor points with examples in common bases
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Anchor point</th>
      <th style="${tableHeaders.aggregation}">Why it lies on every graph</th>
      <th style="${tableHeaders.aggregation}">Concrete coordinates</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(1, 0)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(1) = 0 because a⁰ = 1 for every valid base</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(1, 0) for log₂, ln, log₁₀ — the same point on all of them</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">(a, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">logₐ(a) = 1 because a¹ = a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(2, 1) for log₂; (e, 1) ≈ (2.718, 1) for ln; (10, 1) for log₁₀</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">(1⁄a, −1)</td>
      <td style="padding: 12px 15px; color: #34495e;">logₐ(1⁄a) = −1 because a⁻¹ = 1⁄a</td>
      <td style="padding: 12px 15px; color: #34495e;">(0.5, −1) for log₂; (1⁄e, −1) ≈ (0.368, −1) for ln; (0.1, −1) for log₁₀</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — comparison: how specific bases differ on the same axes
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Function</th>
      <th style="${tableHeaders.comparison} text-align: center;">Direction</th>
      <th style="${tableHeaders.comparison} text-align: center;">Anchor (a, 1)</th>
      <th style="${tableHeaders.comparison}">Steepness vs the others</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = log₂(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(2, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">smallest base of the three increasing logs — steepest</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = ln(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(e, 1) ≈ (2.72, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">between log₂ and log₁₀ — middle of the pack</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y = log₁₀(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(10, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">largest base of the three — flattest</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">y = log₍₁⁄₂₎(x)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">decreasing</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">(0.5, 1)</td>
      <td style="padding: 12px 15px; color: #34495e;">reflection of log₂ across the x-axis (since log₍₁⁄₂₎(x) = −log₂(x))</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — summary capstone: all transformations
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Transformation</th>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Effect on the graph</th>
      <th style="${tableHeaders.summary} text-align: center;">(a, 1) becomes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = logₐ(x − h)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts h units right (h &gt; 0); asymptote moves to x = h; domain becomes x &gt; h</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(a + h, 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical shift</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = logₐ(x) + k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts k units up (k &gt; 0); asymptote and domain unchanged</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(a, 1 + k)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Vertical stretch</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = c · logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scales y-values by factor c; (1, 0) stays fixed; |c| &gt; 1 stretches, |c| &lt; 1 compresses</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(a, c)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Reflection in x-axis</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = −logₐ(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">flips up ↔ down; an increasing log becomes decreasing; equivalent to log_{1/a}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">(a, −1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reflection in y-axis</td>
      <td style="padding: 12px 15px; color: #34495e;">y = logₐ(−x)</td>
      <td style="padding: 12px 15px; color: #34495e;">flips left ↔ right; domain becomes x &lt; 0; asymptote still the y-axis</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">(−a, 1)</td>
    </tr>
  </tbody>
</table>
`


// Concept introduction (section 1, "The Basic Shape") — template F, two
// descriptions shown to agree. Running instance: y = log₂ x, plotted from its
// values and as the mirror image of y = 2^x. Old obj1 text is kept in
// sectionsContent.obj1, unused; its paragraphs, fact aside, rule box and the
// doubling demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciBothTable = ciTableOpen(['point on y = 2^x', 'swap the coordinates', 'check: log₂ of x']) +
  ciRow(['(−1, 1/2)', '(1/2, −1)', 'log₂(1/2) = −1']) +
  ciRow(['(0, 1)', '(1, 0)', 'log₂(1) = 0'], { shade: true }) +
  ciRow(['(1, 2)', '(2, 1)', 'log₂(2) = 1']) +
  ciRow(['(2, 4)', '(4, 2)', 'log₂(4) = 2'], { shade: true }) +
  ciRow(['(3, 8)', '(8, 3)', 'log₂(8) = 3'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {
  obj0: {
  title: `Key Terms`,
  content: `
## Graph Features
 
- [Logarithmic Function](!/algebra/definitions#logarithmic_function) — domain $(0, \\infty)$, range $(-\\infty, \\infty)$, passes through $(1, 0)$
- [Base (of a Logarithm)](!/algebra/definitions#base_(of_a_logarithm)) — determines whether the curve rises or falls
- [Monotonicity](!/algebra/definitions#monotonicity) — $a > 1$ gives an increasing curve; $0 < a < 1$ gives a decreasing curve
 
## Anchor Values
 
- [Logarithm](!/algebra/definitions#logarithm) — $\\log_a(1) = 0$ and $\\log_a(a) = 1$ anchor every graph`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
  obj1: {
    title: `The Basic Shape`,
    content: `The graph of $y = \\log_a(x)$ for $a > 1$ rises slowly from left to right. Starting from extreme negative $y$-values near the $y$-axis, the curve crosses through $(1, 0)$, continues through $(a, 1)$, and extends upward without bound as $x$ increases.


The curve is concave down throughout — it bends toward the $x$-axis. Growth slows as $x$ increases: the gap between $\\log_a(10)$ and $\\log_a(100)$ equals the gap between $\\log_a(1)$ and $\\log_a(10)$.

In base $10$ the steps are easy to read off the axis: $\\log_{10}(10) = 1$, $\\log_{10}(100) = 2$ and $\\log_{10}(1000) = 3$. Each new unit of height needs one more zero on $x$, so the horizontal distance covered by each unit grows from $9$ to $90$ to $900$.

For $0 < a < 1$, the shape mirrors vertically. The curve descends from upper left toward lower right, still passing through $(1, 0)$ but now through $(a, 1)$ where $a < 1$ means this point lies to the left of $x = 1$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title: `Domain and Range on the Graph`,
    content: `The domain $(0, \\infty)$ appears as the horizontal extent of the graph. The curve exists only for $x > 0$ — nothing appears on or to the left of the $y$-axis.

The range $(-\\infty, \\infty)$ appears as the vertical extent. The curve spans all $y$-values, extending upward and downward without bound.

@academic[fact,id:log-no-horizontal-asymptote:A logarithm has no horizontal asymptote
The graph flattens so much that it looks like it approaches a horizontal line. The graph flattens, but for any height $M$ it passes $M$ at $x = a^M$ (base $a > 1$). So it never levels off at a fixed height.
---
builton: Logarithmic function | /algebra/definitions#logarithmic_function
summary: $\\log_a x$ is unbounded as $x \\to \\infty$.]@

This contrasts with exponential functions, which have horizontal asymptotes.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `The Vertical Asymptote`,
    content: `The line $x = 0$ is a vertical asymptote for every logarithmic function.

As $x \\to 0^+$:`,
  contentAfterRule1: `
The graph approaches the $y$-axis but never touches or crosses it. For $a > 1$, the curve plunges downward as it nears the asymptote. For $0 < a < 1$, the curve rises upward.

@academic[fact,id:log-asymptote-shifts:The asymptote moves with horizontal shifts
The $y$-axis seems to be the asymptote of every logarithm. $\\log_a(x - h)$ needs $x - h > 0$, so its domain is $x > h$ and the graph runs down along the line $x = h$. Vertical shifts and stretches do not move it.
---
builton: Logarithmic function | /algebra/definitions#logarithmic_function
summary: $\\log_a(x - h)$ has asymptote $x = h$.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj4: {
    title: `Key Points`,
    content: `Three points anchor any logarithmic graph:

$(1, 0)$: Every logarithm satisfies $\\log_a(1) = 0$. This point lies on every logarithmic curve regardless of base.

$(a, 1)$: Every logarithm satisfies $\\log_a(a) = 1$. For $y = \\log_2(x)$, this is $(2, 1)$. For $y = \\log_{10}(x)$, this is $(10, 1)$. For $y = \\ln(x)$, this is $(e, 1) \\approx (2.718, 1)$.

$(1/a, -1)$: Since $\\log_a(1/a) = \\log_a(a^{-1}) = -1$. For $y = \\log_2(x)$, this is $(0.5, -1)$.

@academic[pitfall,aside:true,width:35%:Copying the exponential's key points
Plotting $(0, 1)$ and $(1, 2)$ for $y = \\log_2(x)$ takes the points of $y = 2^x$, and $\\log_2(0)$ is not even defined. The logarithm swaps the coordinates: $(1, 0)$, $(2, 1)$ and $(0.5, -1)$.
[Read more](!#pitfall-copying-the-exponential-s-key-points)]@

When sketching, plot these points first. The curve passes through all three, approaching the vertical asymptote as $x \\to 0^+$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj5: {
    title: `Effect of Base on Shape`,
    content: `The base controls both direction and steepness.

For $a > 1$: the function increases. Larger bases produce flatter curves. The graph of $y = \\log_{10}(x)$ rises more slowly than $y = \\log_2(x)$ because base $10$ requires larger $x$-values to achieve the same output.

For $0 < a < 1$: the function decreases. The graph of $y = \\log_{1/2}(x)$ is the reflection of $y = \\log_2(x)$ across the $x$-axis. In general, $\\log_{1/a}(x) = -\\log_a(x)$.

@academic[pitfall,aside:true,width:35%:Expecting a larger base to climb faster
Carrying over from exponentials that a larger base rises faster puts $\\log_{10}(x)$ above $\\log_2(x)$ for $x > 1$. But $\\log_2(8) = 3$ while $\\log_{10}(8) \\approx 0.903$: the larger base gives the flatter curve.
[Read more](!#pitfall-expecting-a-larger-base-to-climb-faster)]@

Comparing [common and natural](!/algebra/logarithms/common-natural) logarithms: $\\ln(x)$ rises faster than $\\log(x)$ because $e < 10$. The natural logarithm reaches output $1$ at $x = e \\approx 2.718$, while the common logarithm reaches $1$ at $x = 10$.

The table below pins down how four specific bases differ when graphed on the same axes — direction, anchor location, and where each falls in the steepness ordering.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj6: {
    title: `Horizontal Shifts`,
    content: `The function $y = \\log_a(x - h)$ shifts the graph horizontally by $h$ units.

When $h > 0$, the shift is rightward. The vertical asymptote moves from $x = 0$ to $x = h$. The point $(1, 0)$ moves to $(1 + h, 0)$.

When $h < 0$, the shift is leftward. The asymptote moves to $x = h$ (a negative value), and the domain becomes $x > h$.

Example: $y = \\log_2(x - 3)$ has asymptote at $x = 3$, passes through $(4, 0)$ and $(5, 1)$, and has domain $x > 3$.

@academic[pitfall,aside:true,width:35%:Keeping the old domain after a shift
Keeping $x > 0$ for $y = \\log_2(x - 3)$ admits $x = 2$, where $\\log_2(-1)$ is undefined. The asymptote and the domain move with the graph: $x > 3$.
[Read more](!#pitfall-keeping-the-old-domain-after-a-shift)]@

Example: $y = \\ln(x + 2)$ has asymptote at $x = -2$, passes through $(-1, 0)$ and $(e - 2, 1)$, and has domain $x > -2$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj7: {
    title: `Vertical Shifts`,
    content: `The function $y = \\log_a(x) + k$ shifts the graph vertically by $k$ units.

When $k > 0$, the shift is upward. When $k < 0$, the shift is downward.

The vertical asymptote remains at $x = 0$ — vertical shifts do not affect the asymptote location. The domain remains $x > 0$.

Key points shift accordingly: $(1, 0)$ becomes $(1, k)$, and $(a, 1)$ becomes $(a, 1 + k)$.

Example: $y = \\log_3(x) + 2$ passes through $(1, 2)$ and $(3, 3)$, with asymptote still at $x = 0$.

Example: $y = \\ln(x) - 1$ passes through $(1, -1)$ and $(e, 0)$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj8: {
    title: `Stretches and Compressions`,
    content: `The function $y = c \\cdot \\log_a(x)$ stretches or compresses the graph vertically.

When $|c| > 1$, the graph stretches away from the $x$-axis. When $0 < |c| < 1$, the graph compresses toward the $x$-axis.

The point $(1, 0)$ remains fixed — multiplying zero by any constant gives zero. The point $(a, 1)$ moves to $(a, c)$.

Example: $y = 2\\log_2(x)$ passes through $(1, 0)$ and $(2, 2)$. The graph is stretched vertically by factor $2$.

Example: $y = \\frac{1}{2}\\ln(x)$ passes through $(1, 0)$ and $(e, 0.5)$. The graph is compressed vertically by factor $1/2$.

The asymptote remains at $x = 0$, and the domain remains $x > 0$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
    title: `Reflections`,
    content: `Reflections flip the graph across an axis.

$y = -\\log_a(x)$: reflection across the $x$-axis. The point $(a, 1)$ becomes $(a, -1)$. An increasing logarithm becomes decreasing, and vice versa. This is equivalent to changing the base: $-\\log_a(x) = \\log_{1/a}(x)$.

$y = \\log_a(-x)$: reflection across the $y$-axis. The domain changes from $x > 0$ to $x < 0$. The asymptote stays at $x = 0$ (still the $y$-axis, now approached from the left). The point $(a, 1)$ becomes $(-a, 1)$.

@academic[pitfall,aside:true,width:35%:Mixing up the two reflections
Treating $\\log_2(-x)$ like $-\\log_2(x)$ draws the curve at $x > 0$ through $(2, -1)$, where $\\log_2(-2)$ is undefined. A minus inside flips across the $y$-axis: the curve lies at $x < 0$, through points like $(-4, 2)$.
[Read more](!#pitfall-mixing-up-the-two-reflections)]@

Example: $y = -\\log_2(x)$ passes through $(1, 0)$, $(2, -1)$, and $(4, -2)$.

Example: $y = \\log_2(-x)$ passes through $(-1, 0)$, $(-2, 1)$, and has domain $x < 0$.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj10: {
    title: `Writing Equations from Graphs`,
    content: `To determine the equation of a transformed logarithmic graph:

Step 1: Identify the vertical asymptote. If at $x = h$, the function includes $(x - h)$ as the argument.

Step 2: Find a point on the graph, typically where the curve crosses a convenient location. Use this to determine the base or verify it.

Step 3: Check for vertical stretch/compression by comparing the vertical distance between known points.

Step 4: Check for vertical shift by noting if $(1 + h, k)$ lies on the curve for $k \\neq 0$.

@academic[example:Example
A graph has asymptote at $x = 2$, passes through $(3, 0)$ and $(4, 1)$.

Asymptote at $x = 2$ suggests $y = \\log_a(x - 2)$. The point $(3, 0)$ confirms: $\\log_a(3 - 2) = \\log_a(1) = 0$. The point $(4, 1)$ gives: $\\log_a(2) = 1$, so $a = 2$.

Equation: $y = \\log_2(x - 2)$.]@

@academic[pitfall,aside:true,width:35%:Reversing the sign of h
Writing the asymptote $x = 2$ as $y = \\log_a(x + 2)$ puts it at $x = -2$, and $(3, 0)$ then needs $\\log_a(5) = 0$, which no base gives. The argument is $x - h$: $y = \\log_2(x - 2)$.
[Read more](!#pitfall-reversing-the-sign-of-h)]@

In the example, the asymptote was read first and turned straight into the argument of the logarithm. Every later step built on that argument: the point $(3, 0)$ was checked against it, and the point $(4, 1)$ gave the base.

@academic[punchline:Read the asymptote first: it fixes the argument, and the points on the curve then pin down the rest.]@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj11: {
    title: `Inverse Relationship with Exponential Graphs`,
    content: ``,
  contentAfterRule2: `


Every point $(p, q)$ on the logarithmic curve corresponds to a point $(q, p)$ on the exponential curve. The curves intersect the line $y = x$ at the same location only if $a^c = c$ for some $c$.

For a base above $1$ both curves rise, and a rising curve can meet its mirror image only on the mirror line. So the two graphs meet exactly where the exponential curve meets the line $y = x$, and whether that happens at all depends on how fast $a^x$ grows.

Asymptote correspondence:
- The exponential $y = a^x$ has horizontal asymptote $y = 0$
- The logarithm $y = \\log_a(x)$ has vertical asymptote $x = 0$

Domain and range exchange:
- $a^x$: domain $(-\\infty, \\infty)$, range $(0, \\infty)$
- $\\log_a(x)$: domain $(0, \\infty)$, range $(-\\infty, \\infty)$

Graphing both functions on the same axes with the line $y = x$ demonstrates this inverse relationship visually. The symmetry confirms that each function undoes the other.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj12: {
    title: `Summary of Transformations`,
    content: `The transformations covered above — horizontal and vertical shifts, vertical stretches, and reflections across each axis — combine in any sequence to produce arbitrary logarithmic graphs. The table below collects each transformation in one place: its form, its effect on the graph, and the new location of the anchor point $(a, 1)$. Use it as a reference while sketching transformed graphs or reading equations off of them.`,
    before: ``,
    after: ``,
    link: '',
  },
  obj13: {
    title: `Common Pitfalls`,
    content: `Five mistakes account for most wrong sketches and wrong equations of logarithmic graphs. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Four of the five slips come back to the argument of the logarithm, the expression inside the brackets. It must be positive, which fixes the domain, and it is $0$ exactly on the vertical asymptote. Setting the argument to $1$ and to the base $a$ gives the points where the logarithm equals $0$ and $1$, which is enough to place the curve. The fifth slip, about the base, is settled by the same anchor point: the larger the base, the further right the curve reaches height $1$.`,
    link: '',
  },
};

  const introContent = {
  id: "intro",
   title: `Visualizing the Inverse of Exponentials`,
  content: `The graph of $y = \\log_a(x)$ has a characteristic shape: a curve passing through $(1, 0)$, approaching a vertical asymptote at $x = 0$, and extending infinitely in both vertical directions. The base determines whether the curve rises or falls, and transformations shift, stretch, and reflect the basic shape. Understanding these graphs reinforces the [properties](!/algebra/logarithms/properties) of logarithms and provides geometric insight into [inequalities](!/algebra/logarithms/inequalities).`,
}


// FAQ pass 2026-10-31: kept all three questions. Added the missing
// horizontal asymptote (rule box in "Domain and Range on the Graph" and the
// googol fact box) and whether a^x and log_a(x) cross (fact box and one
// paragraph in "Inverse Relationship with Exponential Graphs").
const faqQuestions = {
  obj1: {
    question: "Is $-\\log_2(x)$ the same as $\\log_{1/2}(x)$?",
    answer: "Yes, they are the same function. Reflecting a logarithm across the $x$-axis is identical to inverting its base: $-\\log_a(x) = \\log_{1/a}(x)$. Both pass through $(1, 0)$ and send $(2, 1)$ to $(2, -1)$. This is why every base between $0$ and $1$ produces a decreasing curve, since such a graph is the mirror image of the increasing one with the reciprocal base.",
    sectionId: "9"
  },
  obj2: {
    question: "Is stretching a logarithmic graph the same as changing its base?",
    answer: "Yes. A vertical stretch by a factor $c$ is exactly a change of base, since $c\\log_a(x) = \\log_{a^{1/c}}(x)$, so $2\\log_2(x)$ is the same function as $\\log_{\\sqrt{2}}(x)$. Steepness has a single source: every logarithm is a constant multiple of $\\ln(x)$. Different bases are not different shapes, only one curve at different vertical scales.",
    sectionId: "8"
  },
  obj3: {
    question: "Why does $\\log_2(-x)$ have a graph at all?",
    answer: "Because $-x$ is positive whenever $x$ is negative, and it is the argument that must be positive, not the variable. The domain becomes $x < 0$, so the curve lies entirely left of the $y$-axis, passing through $(-1, 0)$ and $(-2, 1)$. The asymptote is still the $y$-axis, now approached from the left.",
    sectionId: "9"
  },
  obj4: {
    question: "Does a logarithmic graph level off to a horizontal asymptote?",
    answer: "No. The curve flattens, but it never stops rising: for $a > 1$ every height is reached somewhere, so there is no horizontal asymptote, unlike the exponential's $y = 0$. On $y = \\log_{10}(x)$ each new unit of height costs ten times as much $x$ as the last, $9$ then $90$ then $900$, yet height $100$ still arrives, at $x = 10^{100}$, a googol.",
    sectionId: "2"
  },
  obj5: {
    question: "Do the graphs of $a^x$ and $\\log_a(x)$ ever cross?",
    answer: "It depends on the base. For a base above $1$ both curves rise, and a rising curve can meet its mirror image in $y = x$ only on that line, so the graphs meet exactly where $a^x = x$. Since $2^x > x$ for every $x$, the graphs of $2^x$ and $\\log_2(x)$ never meet. With base $\\sqrt{2}$ they cross twice, at $(2, 2)$ and $(4, 4)$, because $(\\sqrt{2})^2 = 2$ and $(\\sqrt{2})^4 = 4$.",
    sectionId: "11"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Logarithmic Graphs",
    "description": "Learn to graph logarithmic functions: basic shape, domain/range, vertical asymptotes, key points, transformations (shifts, stretches, reflections), and inverse relationship with exponentials.",
    "url": "https://www.learnmathclass.com/algebra/logarithms/graphs",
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
      "name": "Logarithmic Graphs"
    },
    "teaches": [
      "Basic shape of logarithmic curves",
      "Domain and range visualization",
      "Vertical asymptotes",
      "Key points for graphing",
      "Effect of base on graph shape",
      "Horizontal and vertical shifts",
      "Stretches, compressions, and reflections",
      "Writing equations from graphs",
      "Inverse relationship with exponential graphs"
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
        "name": "Logarithms",
        "item": "https://www.learnmathclass.com/algebra/logarithms"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Logarithmic Graphs",
        "item": "https://www.learnmathclass.com/algebra/logarithms/graphs"
      }
    ]
  }
}



  const fpLogDoubling = { kind: 'pieces', svgTitle: 'log2 x: each doubling of x adds 1 to the output', xRange: [0, 9], yRange: [-3, 4],
    pieces: [{ fn: (x) => Math.log2(x), from: 0.13, to: 9, ends: [null, null], color: 'f', label: { text: 'y = log₂ x', x: 8.6, y: Math.log2(8.6), pos: 'n' } }],
    points: [{ x: 1, y: 0, label: '(1, 0)', pos: 'se' }, { x: 2, y: 1, label: '(2, 1)', pos: 'nw' }, { x: 4, y: 2, label: '(4, 2)', pos: 'nw' }, { x: 8, y: 3, label: '(8, 3)', pos: 'nw' }],
    notes: [{ x: 3, y: -1.6, text: 'each doubling of x adds 1 to y', pos: 'e', color: 'r' }],
    caption: 'log₂ x rises without bound, but ever more slowly' };
  const fpLogAsymptote = { kind: 'pieces', svgTitle: 'log2 x falls to minus infinity and log1/2 x rises to plus infinity as x approaches 0', xRange: [-1, 6], yRange: [-4, 4],
    pieces: [
      { fn: (x) => Math.log2(x), from: 0.05, to: 6, ends: [null, null], color: 'f', label: { text: 'log₂ x', x: 5.5, y: Math.log2(5.5), pos: 'n' } },
      { fn: (x) => -Math.log2(x), from: 0.05, to: 6, ends: [null, null], color: 'g', label: { text: 'log₁/₂ x', x: 5.5, y: -Math.log2(5.5), pos: 's' } },
    ],
    notes: [{ x: 0.3, y: -3.4, text: 'log₂ x → −∞ as x → 0⁺', pos: 'e', color: 'f' }, { x: 0.3, y: 3.4, text: 'log₁/₂ x → +∞ as x → 0⁺', pos: 'e', color: 'g' }],
    caption: 'The y-axis is a vertical asymptote: the graphs never reach x = 0' };
  const fpLogShiftRight = { kind: 'pieces', svgTitle: 'log2(x - 3): log2 x moved 3 right, asymptote x = 3', xRange: [-1, 10], yRange: [-3, 4],
    pieces: [
      { fn: (x) => Math.log2(x), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.13, 10]] },
      { fn: (x) => Math.log2(x - 3), from: 3.13, to: 10, ends: [null, null], color: 'f', label: { text: 'y = log₂(x − 3)', x: 9, y: Math.log2(6), pos: 's' } },
    ],
    vlines: [{ x: 3, label: 'x = 3' }],
    points: [{ x: 4, y: 0, label: '(4, 0)', pos: 'se' }, { x: 5, y: 1, label: '(5, 1)', pos: 'se' }],
    notes: [{ x: 5.6, y: 3.6, text: 'dashed: y = log₂ x', pos: 'e', color: 'g' }],
    caption: 'Shifting right 3 moves the asymptote to x = 3 and (1, 0) to (4, 0)' };
  const fpLogShiftUp = { kind: 'pieces', svgTitle: 'log3 x + 2: log3 x moved up 2, asymptote unchanged', xRange: [0, 10], yRange: [-3, 5],
    pieces: [
      { fn: (x) => Math.log(x) / Math.log(3), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.05, 10]], label: { text: 'y = log₃ x', x: 8.5, y: Math.log(8.5) / Math.log(3), pos: 's' } },
      { fn: (x) => Math.log(x) / Math.log(3) + 2, from: 0.02, to: 10, ends: [null, null], color: 'f', label: { text: 'y = log₃ x + 2', x: 8.5, y: Math.log(8.5) / Math.log(3) + 2, pos: 'n' } },
    ],
    points: [{ x: 1, y: 2, label: '(1, 2)', pos: 'se' }, { x: 3, y: 3, label: '(3, 3)', pos: 'se' }],
    notes: [{ x: 3, y: -2, text: 'every point moves up 2; the asymptote stays at x = 0', pos: 'e', color: 'r' }],
    caption: 'A vertical shift moves the anchors, not the asymptote' };
  const fpLogStretch = { kind: 'pieces', svgTitle: '2 log2 x: log2 x stretched vertically by 2, (1, 0) fixed', xRange: [0, 9], yRange: [-4, 7],
    pieces: [
      { fn: (x) => Math.log2(x), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.13, 9]], label: { text: 'y = log₂ x', x: 7, y: Math.log2(7), pos: 's' } },
      { fn: (x) => 2 * Math.log2(x), from: 0.25, to: 9, ends: [null, null], color: 'f', label: { text: 'y = 2 log₂ x', x: 3, y: 4.5, pos: 'n' } },
    ],
    points: [{ x: 1, y: 0, label: '(1, 0) stays fixed', pos: 'se' }, { x: 2, y: 1, label: '(2, 1)', pos: 'se' }, { x: 2, y: 2, label: '(2, 2)', pos: 'nw' }],
    caption: 'Every height doubles; only the zero at x = 1 cannot move' };
  const fpLogReflect = { kind: 'pieces', svgTitle: '-log2 x reflects across the x-axis; log2(-x) reflects across the y-axis', xRange: [-6, 6], yRange: [-3, 3],
    pieces: [
      { fn: (x) => Math.log2(x), from: 99, to: 99, ends: [null, null], color: 'g', ghost: [[0.13, 6]], label: { text: 'dashed: y = log₂ x', x: 5, y: Math.log2(5), pos: 'n' } },
      { fn: (x) => -Math.log2(x), from: 0.13, to: 6, ends: [null, null], color: 'f', label: { text: 'y = −log₂ x', x: 5, y: -Math.log2(5), pos: 's' } },
      { fn: (x) => Math.log2(-x), from: -6, to: -0.13, ends: [null, null], color: 'r', label: { text: 'y = log₂(−x)', x: -5, y: Math.log2(5), pos: 'n' } },
    ],
    points: [{ x: 2, y: -1, label: '(2, −1)', pos: 'ne' }, { x: -2, y: 1, label: '(−2, 1)', pos: 'sw' }],
    caption: '−log₂ x flips across the x-axis; log₂(−x) flips across the y-axis' };

  const fpCiMirror = { kind: 'pieces', svgTitle: 'y = 2^x and y = log2 x are mirror images in the line y = x',
    xRange: [-3, 8], yRange: [-3, 8],
    pieces: [
      { fn: (x) => Math.pow(2, x), from: -3, to: 3, ends: [null, null], color: 'g', label: { text: 'y = 2ˣ', x: 2.6, y: 6.06, pos: 'w' } },
      { fn: (x) => Math.log2(x), from: 0.125, to: 8, ends: [null, null], color: 'f', label: { text: 'y = log₂ x', x: 6, y: 2.58, pos: 's' } },
      { fn: (x) => x, from: -3, to: 8, ends: [null, null], color: 'r', label: { text: 'y = x', x: 7, y: 7, pos: 'e' } },
    ],
    points: [{ x: 1, y: 2 }, { x: 2, y: 1 }, { x: 2, y: 4 }, { x: 4, y: 2 }],
    caption: 'each point (p, q) of 2ˣ reappears as (q, p) on log₂ x' }
  const conceptIntroFigures = {
    mirror: renderFunctionPlotV4(fpCiMirror),
    bothTable: ciBothTable,
  };

  const demoUnits = {
    doubling: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogDoubling),
      caption: 'Equal steps from doubling',
      text: 'log&#8322; x passes through (1, 0), (2, 1), (4, 2) and (8, 3): every time x doubles, the output goes up by exactly 1. That is why the curve keeps rising forever yet flattens out: reaching the next unit of height takes twice as long a stretch of x as the last one.',
    }),
    asymptote: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogAsymptote),
      caption: 'Opposite directions at the same wall',
      text: 'Near x = 0 both curves run along the y-axis without touching it. log&#8322; x plunges toward &#8722;&#8734; and log&#8321;&#8260;&#8322; x climbs toward +&#8734;, but neither ever reaches x = 0, where no power of the base gives 0. Away from the axis the two are mirror images across the x-axis.',
    }),
    shiftRight: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogShiftRight),
      caption: 'Moving the asymptote',
      text: 'The section\'s log&#8322;(x &#8722; 3) against the original log&#8322; x (dashed). Every point slides 3 units right: the asymptote moves from x = 0 to x = 3, (1, 0) becomes (4, 0) and (2, 1) becomes (5, 1). The domain becomes x &gt; 3.',
    }),
    shiftUp: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogShiftUp),
      caption: 'Lifting the curve',
      text: 'The section\'s log&#8323; x + 2 against log&#8323; x. Every point rises 2 units: (1, 0) becomes (1, 2) and (3, 1) becomes (3, 3). The asymptote is a vertical line, so a vertical shift leaves it at x = 0, and the domain is still x &gt; 0.',
    }),
    stretch: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogStretch),
      caption: 'A vertical stretch by 2',
      text: 'The section\'s 2 log&#8322; x against log&#8322; x. Every output is doubled, so (2, 1) becomes (2, 2) and the curve is steeper everywhere. The point (1, 0) cannot move, because doubling 0 still gives 0, and the asymptote stays at x = 0.',
    }),
    reflect: demoUnitFrame({
      svg: renderFunctionPlotV4(fpLogReflect),
      caption: 'Two different reflections',
      text: 'The section\'s &#8722;log&#8322; x and log&#8322;(&#8722;x) against log&#8322; x (dashed). Negating the output flips the curve across the x-axis: (2, 1) becomes (2, &#8722;1) and the function now decreases. Negating the input flips it across the y-axis: (2, 1) becomes (&#8722;2, 1) and the domain becomes x &lt; 0.',
    }),
  };

  const shiftedLogProfile = {
    header: { kicker: 'a shift to the right', title: 'Profile of the shifted logarithm', formula: '$y = \\log_2(x - 3)$' },
    quickStats: [ { n: 'x > 3', label: 'domain' }, { n: '3', label: 'shift right' } ],
    graph: {
      xRange: [1.5, 12], yRange: [-3, 3.6],
      points: Array.from({ length: 451 }, (_, i) => { const x = 3.02 + i * 0.02; return [Number(x.toFixed(2)), Number((Math.log(x - 3) / Math.LN2).toFixed(4))]; }),
      xTicks: [2, 3, 4, 5, 7, 11], yTicks: [-2, -1, 0, 1, 2, 3],
      asymptotes: [{ x: 3 }],
    },
    features: [
      { id: 'va', kind: 'warm', points: [{ x: 3, y: -2.6, r: 0 }] },
      { id: 'zero', points: [{ x: 4, y: 0 }] },
      { id: 'one', points: [{ x: 5, y: 1 }] },
    ],
    intervals: [
      { label: 'domain', spans: [
        { from: null, to: 3, kind: 'soft', text: 'undefined' },
        { from: 3, to: null, kind: 'pos', text: 'defined, x > 3' },
      ] },
      { label: 'sign', spans: [
        { from: 3, to: 4, kind: 'neg', sign: '−' },
        { from: 4, to: null, kind: 'pos', sign: '+' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'va', label: 'Asymptote', value: 'x = 3', tone: 'warm' },
        { featureId: 'zero', label: 'x-intercept', value: '(4, 0)' },
        { featureId: 'one', label: 'Point', value: '(5, 1)' },
      ] },
      { name: 'Global', rows: [
        { label: 'Domain', value: '$x > 3$', sub: 'moved with the graph' },
        { label: 'From $\\log_2 x$', value: 'shifted 3 right', sub: '$(1, 0)$ moves to $(4, 0)$' },
        { label: 'Not allowed', value: '$x = 2$', sub: '$\\log_2(-1)$ is undefined' },
      ] },
    ],
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj13 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'copying-the-exponential-s-key-points', name: `Copying the exponential's key points`, errorAt: 0,
        what: `When sketching $y = \\log_a(x)$, the familiar anchor points of $y = a^x$ are plotted instead of the logarithm's own.`,
        wrong: [`For $y = \\log_2(x)$, the points $(0, 1)$, $(1, 2)$ and $(-1, 0.5)$ are plotted, and the curve is drawn through them.`],
        right: [`The logarithm is the inverse of the exponential, so every point $(p, q)$ of $y = 2^x$ becomes $(q, p)$. The anchors are $(1, 0)$, $(2, 1)$ and $(0.5, -1)$.`],
        why: `Exponential graphs are usually learned first, and their anchors $(0, 1)$ and $(1, a)$ feel like the natural starting points for any curve with base $a$.`,
        check: `Substitute the $x$-coordinate. $\\log_2(0)$ is undefined, so $(0, 1)$ cannot lie on the curve, and $\\log_2(1) = 0$, not $2$, so neither can $(1, 2)$. For $(2, 1)$: $\\log_2(2) = 1$.` },
      { id: 'expecting-a-larger-base-to-climb-faster', name: `Expecting a larger base to climb faster`, errorAt: 0,
        what: `For exponentials, $10^x$ rises faster than $2^x$. Carried over to logarithms, this puts $\\log_{10}(x)$ above $\\log_2(x)$ for $x > 1$.`,
        wrong: [`Since $10 > 2$, the curve $y = \\log_{10}(x)$ is drawn steeper, so $\\log_{10}(8)$ is expected to be more than $\\log_2(8) = 3$.`],
        right: [`$\\log_{10}(8) \\approx 0.903$, far below $3$. In general $\\log_{10}(x) = \\frac{\\log_2(x)}{\\log_2(10)} \\approx \\frac{\\log_2(x)}{3.322}$, so for $x > 1$ the base-$10$ curve is the flatter one.`],
        why: `The logarithm is the inverse of the exponential, and inverting reverses the comparison. A larger base makes the exponential reach a given height sooner, so it makes the logarithm need a larger $x$ to reach the same height.`,
        check: `Use the anchor $(a, 1)$. $\\log_2(x)$ reaches height $1$ at $x = 2$, $\\log_{10}(x)$ only at $x = 10$; the curve that reaches $1$ first is the steeper one.` },
      { id: 'keeping-the-old-domain-after-a-shift', name: `Keeping the old domain after a shift`, errorAt: 0,
        what: `The graph is shifted horizontally, but the domain $x > 0$ and the asymptote $x = 0$ are copied from $y = \\log_a(x)$.`,
        wrong: [`$y = \\log_2(x - 3)$ is given the domain $x > 0$ and the asymptote $x = 0$, so values like $x = 2$ are plotted.`],
        right: [`The argument must be positive, $x - 3 > 0$, so the domain is $x > 3$ and the asymptote is $x = 3$. At $x = 2$ the argument is $-1$, and $\\log_2(-1)$ is undefined.`],
        why: `"$x > 0$" is remembered as a fact about logarithms, when the condition is really about the argument.`,
        check: `Set the argument equal to $0$ and solve. $x - 3 = 0$ gives $x = 3$, which is the asymptote. A value just to its right is defined: $x = 3.5$ gives $\\log_2(0.5) = -1$.` },
      { id: 'mixing-up-the-two-reflections', name: `Mixing up the two reflections`, errorAt: 0,
        what: `The graphs of $y = -\\log_a(x)$ and $y = \\log_a(-x)$ are treated as the same curve.`,
        wrong: [`$y = \\log_2(-x)$ is drawn as the flip across the $x$-axis, through $(1, 0)$, $(2, -1)$ and $(4, -2)$, on the domain $x > 0$.`],
        right: [`The minus inside acts on the input. The argument $-x$ must be positive, so $x < 0$, and the curve passes through $(-1, 0)$, $(-2, 1)$ and $(-4, 2)$, the flip across the $y$-axis. The points $(2, -1)$ and $(4, -2)$ belong to $y = -\\log_2(x)$, where the minus outside acts on the heights.`],
        why: `Both formulas contain the same logarithm, the same $x$ and one minus sign. Only the position of the sign differs.`,
        check: `Substitute a point. In $y = \\log_2(-x)$, $x = 2$ gives $\\log_2(-2)$, which is undefined, so the curve cannot lie at $x = 2$. At $x = -4$ it gives $\\log_2(4) = 2$.` },
      { id: 'reversing-the-sign-of-h', name: `Reversing the sign of h`, errorAt: 0,
        what: `An asymptote at $x = h$ is turned into the argument $x + h$ instead of $x - h$. The same slip, in the other direction, shifts the graph of $y = \\log_a(x - 3)$ to the left.`,
        wrong: [`The graph with asymptote $x = 2$ through $(3, 0)$ and $(4, 1)$ is written as $y = \\log_a(x + 2)$. The point $(3, 0)$ then needs $\\log_a(5) = 0$, which no base satisfies, since $a^0 = 1$.`],
        right: [`The argument is $x - 2$. The point $(3, 0)$ gives $\\log_a(1) = 0$, true for every base, and $(4, 1)$ gives $\\log_a(2) = 1$, so $a = 2$ and $y = \\log_2(x - 2)$.`],
        why: `A minus sign usually suggests moving left or down. Inside the argument, the graph moves to where the argument becomes $0$, and $x - 2 = 0$ at $x = 2$, to the right.`,
        check: `Set the argument equal to $0$. For $x + 2$ that gives $x = -2$, which is not where the graph's asymptote is; for $x - 2$ it gives $x = 2$, which is.` },
    ],
  };

  // Procedure rollout 2026-11-14: From a graph to its equation (obj10).
  const logFromGraphSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'Asymptote $x = 2$, points $(3, 0)$ and $(4, 1)$',
      rows: [
        { step: 'Read the vertical asymptote', stepSub: 'An asymptote at $x = h$ puts $x - h$ in the argument', example: '$y = \\log_a(x - 2)$' },
        { step: 'Test a point on the curve', stepSub: 'It confirms the form so far', example: '$(3, 0)$: $\\log_a(1) = 0$' },
        { step: 'Use another point to find the base', example: '$(4, 1)$: $\\log_a(2) = 1$, so $a = 2$' },
        { step: 'Write the equation', example: '$y = \\log_2(x - 2)$' },
      ],
    },
  };

  // a small graph with one slider for the section "Domain and Range on the Graph" (Graph Studio lesson figure)
  const gsFigures = {
    expLogMirror: scenePicture({"expressions":[{"text":"a = 2","slider":{"min":1.1,"max":3,"step":0}},{"text":"y = a^x","color":"#2563EB","width":2.5},{"text":"y = ln(x)/ln(a)","color":"#B45309","width":2.5},{"text":"y = x","color":"#94a3b8","width":1.5,"dashed":true}],"view":{"cx":2,"cy":2,"ux":0.02,"uy":0.02}}, {"width":560,"height":320}),
    logBase: scenePicture(
      { expressions: [{ text: 'a = 2', slider: { min: 0.2, max: 5, step: 0 } }, { text: 'y = ln(x)/ln(a)', color: '#2563EB', width: 2.5 }], view: { cx: 4, cy: 0, ux: 0.02, uy: 0.02 } },
      { width: 560, height: 320 }
    ),
  }
return {
  props: {
    pageFacts,
    pageTheorems,
    gsFigures,
    logFromGraphSteps,
    pitfallData,
    shiftedLogProfile,
    sectionsContent,
    introContent,
    obj4Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Logarithmic Graphs: Transformations & Key Features | Learn Math Class",
      description: "Learn to graph logarithmic functions: basic shape, domain/range, vertical asymptotes, key points, transformations (shifts, stretches, reflections), and inverse relationship with exponentials.",
      keywords: keyWords.join(", "),
      url: "/algebra/logarithms/graphs",
      name: "Logarithmic Graphs"
    },
  }
}
   }

// export default function GraphsPage({seoData,sectionsContent , introContent}) {


const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function GraphsPage({ pageFacts, pageTheorems,  gsFigures, logFromGraphSteps, pitfallData,shiftedLogProfile, 
  seoData,
  sectionsContent,
  introContent,
  obj4Table,
  obj5Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures,
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One way to draw y = log₂ x: work out values and plot them.`,
        content: [
          `$\\log_2(1) = 0$, $\\log_2(2) = 1$, $\\log_2(4) = 2$, $\\log_2(8) = 3$, and $\\log_2(\\frac{1}{2}) = -1$. Joined up, the points climb more and more slowly to the right and plunge as $x$ shrinks toward $0$.`,
          `The graph of $y = \\log_a(x)$ for $a > 1$ rises slowly from left to right. Starting from extreme negative $y$-values near the $y$-axis, the curve crosses through $(1, 0)$, continues through $(a, 1)$, and extends upward without bound as $x$ increases.`,
        ],
      },
      {
        id: 'second',
        lead: `Another way: take the familiar graph of y = 2^x and flip it across the line y = x.`,
        content: [
          `Reflecting in $y = x$ swaps the two coordinates of every point. The steep exponential curve, hugging the $x$-axis on the left, turns into a slow curve hugging the $y$-axis at the bottom.`,
        ],
        visual: ciSvg('mirror'),
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Point for point, the flipped exponential lands exactly on the plotted logarithm values.`,
        content: [
          ciTable('bothTable'),
        ],
      },
      {
        id: 'agree',
        lead: `They had to agree: log₂ x undoes 2^x, so its graph is the exponential's graph with inputs and outputs swapped.`,
        content: [
          `$2^q = p$ and $\\log_2(p) = q$ say the same thing. So $(q, p)$ is on the exponential exactly when $(p, q)$ is on the logarithm.`,
          `@academic[fact,id:times-a-adds-one:Multiplying the input by the base adds 1
A curve that keeps rising seems to rise at a steady pace. By the product rule, $\\log_a(ax) = \\log_a a + \\log_a x = 1 + \\log_a x$. Equal steps up the graph need ever larger steps to the right: $1, a, a^2, \\ldots$
---
builton: Logarithmic function | /algebra/definitions#logarithmic_function
summary: $\\log_a(ax) = \\log_a x + 1$.]@`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [logarithmic function](!/algebra/definitions#logarithmic_function) with base $a$ ($a > 0$, $a \\neq 1$) is $f(x) = \\log_a(x)$ for $x > 0$; its graph is the reflection of $y = a^x$ in the line $y = x$.`,
        footer: `So the graph of $y = \\log_2 x$ passes through $(1, 0)$ and $(2, 1)$ and is $y = 2^x$ seen in a mirror.`,
      },
      {
        id: 'kind',
        lead: `It is a slowly rising, bending curve that keeps climbing without bound.`,
        content: [
          `The curve is concave down throughout — it bends toward the $x$-axis. Growth slows as $x$ increases: the gap between $\\log_a(10)$ and $\\log_a(100)$ equals the gap between $\\log_a(1)$ and $\\log_a(10)$.`,
          `In base $10$ the steps are easy to read off the axis: $\\log_{10}(10) = 1$, $\\log_{10}(100) = 2$ and $\\log_{10}(1000) = 3$. Each new unit of height needs one more zero on $x$, so the horizontal distance covered by each unit grows from $9$ to $90$ to $900$.`,
          <div key={'unit-doubling'} dangerouslySetInnerHTML={{ __html: demoUnits.doubling }} />,
          `Concave down everywhere: each step up costs more x than the one before.`,
        ],
      },
      {
        id: 'caveat',
        lead: `Which description to use: the table for exact values, the mirror for the overall shape.`,
        content: [
          `The mirror explains features at a glance: $2^x$ only gives positive outputs, so the logarithm only takes positive inputs; $2^x$ flattens toward the $x$-axis, so the logarithm plunges along the $y$-axis — the [vertical asymptote](!/algebra/logarithms/graphs#3).`,
          `For $0 < a < 1$, the shape mirrors vertically. The curve descends from upper left toward lower right, still passing through $(1, 0)$ but now through $(a, 1)$ where $a < 1$ means this point lies to the left of $x = 1$.`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers domain and range on the graph, the vertical asymptote, key points, the effect of the base, and shifts, stretches and reflections.`,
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
          <GraphSliders key={'gs-log-base'} picture={gsFigures.logBase} caption="The graph of $y = \log_a x$. Move $a$: for $a > 1$ the curve rises, for $0 < a < 1$ it falls. It never reaches the left of the $y$-axis and never levels off. At $a = 1$ there is no logarithm, and the curve disappears." calculatorHref="/functions/calculators/graphing-calculator" />,
          "Whatever the base, the picture keeps the same two features: nothing to the left of the $y$-axis, and no ceiling or floor. The base only decides how fast, and in which direction.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-logarithm-vertical-asymptote'} id="logarithm-vertical-asymptote" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <div key={'unit-asymptote'} dangerouslySetInnerHTML={{ __html: demoUnits.asymptote }} />,
          `Only a horizontal shift can move this asymptote.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrameV2
            key={'feature-matrix-graphs-key-points-matrix'}
            id="graphs-key-points-matrix"
            title="Key Points"
            source="/algebra/logarithms/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrameV2>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrameV2
            key={'feature-matrix-graphs-effect-base-shape-matrix'}
            id="graphs-effect-base-shape-matrix"
            title="Effect of Base on Shape"
            source="/algebra/logarithms/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrameV2>,
          `@academic[punchline:The larger the base, the flatter the climb; a base below $1$ turns the climb into a fall.]@`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-shiftRight'} dangerouslySetInnerHTML={{ __html: demoUnits.shiftRight }} />,
          `Subtracting inside the logarithm moves the graph right, not left.`,
          `The first example, drawn out: $y = \\log_2(x - 3)$ with its asymptote at $x = 3$, its intercept at $(4, 0)$, the point $(5, 1)$, and the domain $x > 3$ that came along with the shift.`,
          <DiagramFrameV2
            key={'obj6-profile'}
            id="shifted-log-profile"
            title="Profile of the shifted logarithm"
            source="/algebra/logarithms/graphs"
          >
            <FunctionAnalysis data={shiftedLogProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrameV2>,
          `Everything that defined $y = \\log_2 x$ moved three units right together: the asymptote from $x = 0$ to $x = 3$, the intercept from $(1, 0)$ to $(4, 0)$, and the edge of the domain with them. The second example, $y = \\ln(x + 2)$, moves the same features two units left.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <div key={'unit-shiftUp'} dangerouslySetInnerHTML={{ __html: demoUnits.shiftUp }} />,
          `Vertical changes act on outputs only; the domain is untouched.`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <div key={'unit-stretch'} dangerouslySetInnerHTML={{ __html: demoUnits.stretch }} />,
          `A negative factor would add a reflection across the x-axis.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <div key={'unit-reflect'} dangerouslySetInnerHTML={{ __html: demoUnits.reflect }} />,
          `The sign outside affects heights; the sign inside affects positions along x.`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-procedure'}
            id="log-equation-from-graph-steps"
            title="From a graph to its equation"
            source="/algebra/logarithms/graphs"
            before={"The example of this section, read in the same order. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={logFromGraphSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-inverse-graph-reflection'} id="inverse-graph-reflection" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule2,
          <GraphSliders key={'gs-expLogMirror'} picture={gsFigures.expLogMirror} caption={"The exponential $a^x$ (blue) and the logarithm $\\log_a x$ (amber) are mirror images in the line $y = x$. Lower $a$ below about $1.44$ and the two curves meet, on the mirror line; above that they never touch."} calculatorHref="/functions/calculators/graphing-calculator" />,
          "Whatever one curve does along the $x$-axis, the other does along the $y$-axis. That is all an inverse is.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'12',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrameV2
            key={'feature-matrix-graphs-summary-transformations-matrix'}
            id="graphs-summary-transformations-matrix"
            title="Summary of Transformations"
            source="/algebra/logarithms/graphs"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrameV2>,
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
            id="logarithmic-graph-pitfalls"
            title="Common pitfalls with logarithmic graphs"
            source="/algebra/logarithms/graphs"
            after={sectionsContent.obj13.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Logarithmic Graphs FAQ`,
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

  const pageSections = withFactsSection(genericSections, pageFacts)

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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Logarithmic Graphs</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={pageSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/logarithms/graphs" />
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
   <Sections sections={pageSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}