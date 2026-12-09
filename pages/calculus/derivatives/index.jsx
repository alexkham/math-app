
// tables-optimized: v4 | 2026-05-24 | 2 tables (obj2 notation aggregation, roadmap summary capstone)

import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import TestSelector from '@/app/components/infographics/linear-algebra/TestSelector'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import functionDerivativeLocalDiagrams from '@/app/components/calculus/visualizers/functionDerivativeLocalDiagrams'
import functionTangentLineDiagrams from '@/app/components/calculus/visualizers/functionTangentLineDiagrams'
import functionConcavityDiagrams from '@/app/components/calculus/visualizers/functionConcavityDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import FunctionAnalysis from '@/app/components/infographics/FunctionAnalysis/FunctionAnalysis'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import derivativesNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-derivatives'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The derivative measures the instantaneous rate of change. The page builds it from the limit of the difference quotient, explains the notation, and maps the whole topic: the derivative as a function, differentiability, the rules and techniques, derivatives of common and special functions, higher-order derivatives, differentials and graph analysis.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="16" y1="8" x2="16" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 49.8 L8.8 48.0 L9.6 46.4 L10.4 44.8 L11.2 43.4 L12.0 42.1 L12.8 40.9 L13.6 39.8 L14.4 38.8 L15.2 37.9 L16.0 37.1 L16.8 36.4 L17.6 35.8 L18.4 35.2 L19.2 34.7 L20.0 34.4 L20.8 34.0 L21.6 33.8 L22.4 33.6 L23.2 33.5 L24.0 33.5 L24.8 33.5 L25.6 33.6 L26.4 33.7 L27.2 33.8 L28.0 34.0 L28.8 34.3 L29.6 34.6 L30.4 34.9 L31.2 35.3 L32.0 35.7 L32.8 36.1 L33.6 36.5 L34.4 37.0 L35.2 37.4 L36.0 37.9 L36.8 38.4 L37.6 38.9 L38.4 39.4 L39.2 39.9 L40.0 40.4 L40.8 40.9 L41.6 41.3 L42.4 41.8 L43.2 42.2 L44.0 42.7 L44.8 43.0 L45.6 43.4 L46.4 43.8 L47.2 44.1 L48.0 44.3 L48.8 44.6 L49.6 44.8 L50.4 44.9 L51.2 45.0 L52.0 45.0 L52.8 45.0 L53.6 44.9 L54.4 44.8 L55.2 44.6 L56.0 44.3 L56.8 43.9 L57.6 43.5 L58.4 43.0 L59.2 42.4 L60.0 41.7 L60.8 41.0 L61.6 40.1 L62.4 39.2 L63.2 38.1 L64.0 37.0 L64.8 35.7 L65.6 34.3 L66.4 32.9 L67.2 31.3 L68.0 29.6 L68.8 27.7 L69.6 25.8 L70.4 23.7 L71.2 21.4 L72.0 19.1" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M41.8 52.5 L42.2 52.3 L42.6 52.1 L43.0 51.9 L43.4 51.6 L43.8 51.4 L44.2 51.2 L44.6 51.0 L45.0 50.7 L45.3 50.5 L45.7 50.3 L46.1 50.1 L46.5 49.8 L46.9 49.6 L47.3 49.4 L47.7 49.2 L48.1 49.0 L48.5 48.7 L48.9 48.5 L49.3 48.3 L49.7 48.1 L50.1 47.8 L50.4 47.6 L50.8 47.4 L51.2 47.2 L51.6 46.9 L52.0 46.7 L52.4 46.5 L52.8 46.3 L53.2 46.0 L53.6 45.8 L54.0 45.6 L54.4 45.4 L54.8 45.1 L55.2 44.9 L55.5 44.7 L55.9 44.5 L56.3 44.2 L56.7 44.0 L57.1 43.8 L57.5 43.6 L57.9 43.3 L58.3 43.1 L58.7 42.9 L59.1 42.7 L59.5 42.4 L59.9 42.2 L60.3 42.0 L60.6 41.8 L61.0 41.6 L61.4 41.3 L61.8 41.1 L62.2 40.9 L62.6 40.7 L63.0 40.4 L63.4 40.2 L63.8 40.0 L64.2 39.8 L64.6 39.5 L65.0 39.3 L65.4 39.1 L65.8 38.9 L66.1 38.6 L66.5 38.4 L66.9 38.2 L67.3 38.0 L67.7 37.7 L68.1 37.5 L68.5 37.3 L68.9 37.1 L69.3 36.8 L69.7 36.6 L70.1 36.4 L70.5 36.2 L70.9 35.9 L71.2 35.7 L71.6 35.5 L72.0 35.3 L72.4 35.0 L72.8 34.8 L73.2 34.6" fill="none" stroke="#854F0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="57.50943396226415" cy="43.56999999999999" r="2.4" fill="#854F0B"/><text x="40" y="74" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">slope = f&#8242;(x)</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table roadmapTable ("Roadmap of the Derivatives Subtree"); converted from the table's own cells.
const fm_roadmapTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Sub-topic","features":[{"id":"c1","name":"Category","type":"text"},{"id":"c2","name":"Focus","type":"text"},{"id":"c3","name":"What it gives the reader","type":"text"}],"items":[{"id":"r1","name":"[Graph analysis](!/calculus/derivatives/graph-analysis)","values":{"c1":"Concept","c2":"signs of f' and f'' control function shape","c3":"direction, critical points, concavity, inflection"}},{"id":"r2","name":"[The derivative as a function](!/calculus/derivatives/function)","values":{"c1":"Concept","c2":"f'(x) as its own function with its own graph","c3":"reading f's behavior from f' and vice versa"}},{"id":"r3","name":"[Differentiability](!/calculus/derivatives/differentiability)","values":{"c1":"Concept","c2":"when the derivative exists and when it fails","c3":"failure modes (corner, cusp, vertical tangent), continuity vs differentiability"}},{"id":"r4","name":"[Differentiation rules](!/calculus/derivatives/rules)","values":{"c1":"Computation","c2":"algebraic procedures replacing the limit definition","c3":"power, product, quotient, chain rules; MVT, Rolle, L'Hôpital"}},{"id":"r5","name":"[Differentiation techniques](!/calculus/derivatives/techniques)","values":{"c1":"Computation","c2":"methods for non-explicit forms","c3":"implicit, logarithmic, parametric differentiation; inverse-function formula"}},{"id":"r6","name":"[Derivatives of common functions](!/calculus/derivatives/common)","values":{"c1":"Catalog","c2":"standard function derivatives as a reference set","c3":"power, trigonometric, exponential, and logarithmic formulas"}},{"id":"r7","name":"[Derivatives of special functions](!/calculus/derivatives/special)","values":{"c1":"Catalog","c2":"families beyond the standard set","c3":"inverse trigonometric, hyperbolic, piecewise, and parametric derivatives"}},{"id":"r8","name":"[Higher-order derivatives](!/calculus/derivatives/higher-order)","values":{"c1":"Extension","c2":"repeated differentiation","c3":"concavity, derivative patterns, smoothness classes, connection to Taylor series"}},{"id":"r9","name":"[Differentials](!/calculus/derivatives/differentials)","values":{"c1":"Extension","c2":"dy = f'(x) · dx as a standalone quantity","c3":"linear approximation and error estimation"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Derivative Notation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Notation","features":[{"id":"c1","name":"First derivative","type":"text"},{"id":"c2","name":"Higher derivatives","type":"text"},{"id":"c3","name":"Typical context","type":"text"}],"items":[{"id":"r1","name":"Lagrange","values":{"c1":"f'(x)","c2":"f''(x), f'''(x), f⁽ⁿ⁾(x)","c3":"compact, function-centric; standard in textbook calculus"}},{"id":"r2","name":"Leibniz","values":{"c1":"dy ⁄ dx","c2":"d²y ⁄ dx², dⁿy ⁄ dxⁿ","c3":"behaves like a ratio; natural for chain rule and differentials"}},{"id":"r3","name":"Euler","values":{"c1":"Df(x) or Dₓf","c2":"D²f, Dⁿf","c3":"differential equations and operator theory"}},{"id":"r4","name":"Newton","values":{"c1":"ẏ","c2":"ÿ, ⃛y","c3":"used almost exclusively when the independent variable is time"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Differentiate an inverse function", href: "/calculus/derivatives/techniques/inverse-functions", desc: "Get $(f^{-1})'$ from $f'$ without finding $f^{-1}$ explicitly.", level: "composite", here: "#7" },
      { skill: "Differentiate parametric curves", href: "/calculus/derivatives/techniques/parametric-differentiation", desc: "$dy/dx$ for $x = x(t)$, $y = y(t)$.", level: "composite", here: "#7" },
      { skill: "Use implicit differentiation", href: "/calculus/derivatives/techniques/implicit-differentiation", desc: "Find $dy/dx$ when $y$ is not isolated, e.g. $x^2 + y^2 = 25$.", level: "composite", here: "#7" },
      { skill: "Use logarithmic differentiation", href: "/calculus/derivatives/techniques/logarithmic-differentiation", desc: "Variable exponents like $x^x$, or long products and quotients.", level: "composite", here: "#7" },
      { skill: "Find higher-order derivatives", href: "/calculus/derivatives/techniques/higher-order-derivatives", desc: "Second, third and $n$th derivatives, and the patterns that give $f^{(n)}$ directly.", level: "composite", here: "#10" },
    ] },
    { title: "More derivative techniques", items: [
      { skill: "Solve optimization problems", href: "/calculus/derivatives/techniques/optimization-problems", desc: "Maximize or minimize a quantity under a constraint.", level: "applied" },
      { skill: "Differentiate composite functions", href: "/calculus/derivatives/techniques/composite-functions", desc: "Nested functions such as $\\sin(x^2)$ or $e^{3x+1}$, peeled layer by layer.", level: "composite" },
      { skill: "Choose the right differentiation technique", href: "/calculus/derivatives/techniques/which-technique", desc: "A decision tree from the shape of the function to the right technique.", level: "strategy" },
      { skill: "Find concavity and inflection points", href: "/calculus/derivatives/techniques/concavity-inflection-points", desc: "Sign chart of $f''$: which way the graph bends, and where the bending switches.", level: "composite" },
      { skill: "Find tangent and normal lines", href: "/calculus/derivatives/techniques/tangent-normal-lines", desc: "The line through a point of the curve with slope $f'(a)$, and the perpendicular line.", level: "composite" },
      { skill: "Solve related rates problems", href: "/calculus/derivatives/techniques/related-rates-problems", desc: "Rates of change of connected quantities.", level: "applied" },
      { skill: "Find critical points and extrema", href: "/calculus/derivatives/techniques/critical-points", desc: "Solve $f'(x) = 0$, then classify each point as a maximum, minimum or neither.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/derivatives/techniques", label: "All derivative techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/derivatives')
const keyWords = [
  "derivatives calculus",
  "derivative definition",
  "difference quotient",
  "derivative notation",
  "differentiation rules",
  "chain rule",
  "product rule",
  "quotient rule",
  "implicit differentiation",
  "higher order derivatives",
  "differentiability",
  "tangent line slope",
  "instantaneous rate of change",
  "derivative formulas",
  "differentials"
]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — aggregation: four derivative notation systems
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Notation</th>
      <th style="${tableHeaders.aggregation}">First derivative</th>
      <th style="${tableHeaders.aggregation}">Higher derivatives</th>
      <th style="${tableHeaders.aggregation}">Typical context</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Lagrange</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;&apos;(x), f&apos;&apos;&apos;(x), f<sup>(n)</sup>(x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">compact, function-centric; standard in textbook calculus</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Leibniz</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">dy ⁄ dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">d<sup>2</sup>y ⁄ dx<sup>2</sup>,&nbsp; d<sup>n</sup>y ⁄ dx<sup>n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">behaves like a ratio; natural for chain rule and differentials</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Euler</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Df(x)&nbsp; or&nbsp; D<sub>x</sub>f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">D<sup>2</sup>f,&nbsp; D<sup>n</sup>f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">differential equations and operator theory</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Newton</td>
      <td style="padding: 12px 15px; color: #34495e;">ẏ</td>
      <td style="padding: 12px 15px; color: #34495e;">ÿ,&nbsp; ⃛y</td>
      <td style="padding: 12px 15px; color: #34495e;">used almost exclusively when the independent variable is time</td>
    </tr>
  </tbody>
</table>
`

  // roadmap — summary capstone: map of the derivatives subtree
  const roadmapTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Sub-topic</th>
      <th style="${tableHeaders.summary}">Category</th>
      <th style="${tableHeaders.summary}">Focus</th>
      <th style="${tableHeaders.summary}">What it gives the reader</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/graph-analysis" style="${linkStyle}">Graph analysis</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Concept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signs of f&apos; and f&apos;&apos; control function shape</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direction, critical points, concavity, inflection</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/function" style="${linkStyle}">The derivative as a function</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Concept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f&apos;(x) as its own function with its own graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reading f&apos;s behavior from f&apos; and vice versa</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/differentiability" style="${linkStyle}">Differentiability</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Concept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">when the derivative exists and when it fails</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">failure modes (corner, cusp, vertical tangent), continuity vs differentiability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/rules" style="${linkStyle}">Differentiation rules</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Computation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">algebraic procedures replacing the limit definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power, product, quotient, chain rules; MVT, Rolle, L&apos;Hôpital</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/techniques" style="${linkStyle}">Differentiation techniques</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Computation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">methods for non-explicit forms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">implicit, logarithmic, parametric differentiation; inverse-function formula</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/common" style="${linkStyle}">Derivatives of common functions</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Catalog</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard function derivatives as a reference set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power, trigonometric, exponential, and logarithmic formulas</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/special" style="${linkStyle}">Derivatives of special functions</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Catalog</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">families beyond the standard set</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">inverse trigonometric, hyperbolic, piecewise, and parametric derivatives</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/higher-order" style="${linkStyle}">Higher-order derivatives</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Extension</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">repeated differentiation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">concavity, derivative patterns, smoothness classes, connection to Taylor series</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;"><a href="/calculus/derivatives/differentials" style="${linkStyle}">Differentials</a></td>
      <td style="padding: 12px 15px; color: #34495e;">Extension</td>
      <td style="padding: 12px 15px; color: #34495e;">dy = f&apos;(x) · dx as a standalone quantity</td>
      <td style="padding: 12px 15px; color: #34495e;">linear approximation and error estimation</td>
    </tr>
  </tbody>
</table>
`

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

  


// Concept introduction (section 1) — template E, widening. Running instance:
// f(x) = x² at a = 3. Old obj1 text is kept in sectionsContent.obj1, unused;
// its three formula boxes, three sentences and the secant demo frame with its
// line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSecantTable = ciTableOpen(['second point x', 'rise f(x) − 9', 'run x − 3', 'slope']) +
  ciRow(['4', '7', '1', '7']) +
  ciRow(['3.5', '3.25', '0.5', '6.5'], { shade: true }) +
  ciRow(['3.1', '0.61', '0.1', '6.1']) +
  ciRow(['3.01', '0.0601', '0.01', '6.01'], { shade: true }) +
  ciRow(['2.99', '−0.0599', '−0.01', '5.99']) +
  ciRow(['2.9', '−0.59', '−0.1', '5.9'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/derivatives (hub) ──────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
## The Derivative

- [Derivative](!/calculus/definitions#derivative) — instantaneous rate of change: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$
- [Differentiability](!/calculus/definitions#differentiability) — the derivative exists and is finite
- [Tangent Line](!/calculus/definitions#tangent_line) — best linear approximation at a point

## Rates of Change

- [Instantaneous Rate of Change](!/calculus/definitions#instantaneous_rate_of_change) — rate at a single point, equal to $f'(a)$
- [Average Rate of Change](!/calculus/definitions#average_rate_of_change) — slope of the secant line over an interval

## Extensions

- [Higher-Order Derivative](!/calculus/definitions#higher_order_derivative) — derivatives of derivatives: $f'', f''', f^{(n)}$
- [Differential](!/calculus/definitions#differential) — $dy = f'(x) \\cdot dx$, the tangent-line estimate of change
- [Partial Derivative](!/calculus/definitions#partial_derivative) — derivative with respect to one variable, others held constant

## Graph Analysis

- [Critical Point](!/calculus/definitions#critical_point) — where $f' = 0$ or $f'$ is undefined
- [Local Extremum](!/calculus/definitions#local_extremum) — a local peak or valley
- [Concavity](!/calculus/definitions#concavity) — bending direction, controlled by $f''$
- [Inflection Point](!/calculus/definitions#inflection_point) — where concavity reverses
- [Monotonic Function](!/calculus/definitions#monotonic_function) — strictly increasing or strictly decreasing`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Difference Quotient and Its Limit`,
    content: `
Given a function $f$ and a point $x = a$, the difference quotient measures the average rate of change of $f$ over the interval from $a$ to $a + h$:

@academic[formula_callout:The Difference Quotient and Its Limit
$$\\frac{f(a + h) - f(a)}{h}$$]@

Geometrically, this is the slope of the secant line connecting $(a, f(a))$ and $(a + h, f(a + h))$. As $h \\to 0$, the secant line rotates toward the tangent line at $x = a$.

The derivative of $f$ at $a$ is defined as the limit of the difference quotient:

@academic[formula_callout:The Difference Quotient and Its Limit
$$f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$]@

When this limit exists, $f'(a)$ equals the slope of the tangent line to the graph of $f$ at the point $(a, f(a))$. When the limit does not exist—due to a corner, cusp, vertical tangent, or discontinuity—the derivative is undefined at that point.

An equivalent form uses $x$ approaching $a$ directly:

@academic[formula_callout:The Difference Quotient and Its Limit
$$f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$$]@

Both forms define the same quantity. The first emphasizes the increment $h$; the second emphasizes the point $x$ approaching $a$.
`,
    before: ``,
    after: ``,
    link: '',
  },
  obj2: {
    title:`Derivative Notation`,
    lead:`Four systems for one idea, each surviving where it reads best — primes for functions, fractions for rates, an operator for equations, dots for time. All are catalogued among the [calculus symbols](!/math-symbols/calculus).`,
    inherited:`Each system is set out in full on its own page: primes and orders at [higher-order notation](!/calculus/derivatives/higher-order#notation), the base derivative at [derivative function notation](!/calculus/derivatives/function#notation), $dy$ and $dx$ at [differential notation](!/calculus/derivatives/differentials#notation).`,
    entries:[
      {
        id:'lagrange',
        tex:`$f'(x)$`,
        read:`f prime of x — Lagrange`,
        means:`The derivative of $f$ with respect to $x$. Compact, and it keeps the function in view.`,
        cases:`Higher derivatives repeat the prime — $f''(x)$, $f'''(x)$ — and the $n$th uses $f^{(n)}(x)$ to avoid a stack of primes.`,
      },
      {
        id:'leibniz',
        tex:`$\\dfrac{dy}{dx}$`,
        read:`d y d x — Leibniz`,
        means:`The derivative of $y$ with respect to $x$. Defined as a limit, not a fraction, yet it behaves like one in the chain rule and in differentials.`,
        cases:`Higher orders: $\\frac{d^2y}{dx^2}$, $\\frac{d^3y}{dx^3}$; the operator form $\\frac{d}{dx}[f(x)]$ stresses differentiation as something applied to an expression.`,
        confusedWith:`$\\left(\\frac{dy}{dx}\\right)^2$. The upper $2$ counts how often $\\frac{d}{dx}$ is applied: for $y = x^3$, $\\frac{d^2y}{dx^2} = 6x$, not $(3x^2)^2 = 9x^4$.`,
      },
      {
        id:'euler',
        tex:`$Df(x)$`,
        read:`D f of x — Euler`,
        means:`The operator $D$ (or $D_x$) applied to a function: $Df(x)$ means $f'(x)$.`,
        cases:`Higher orders take powers of the operator — $D^2 f$, $D^n f$; at home in differential equations and operator theory.`,
      },
      {
        id:'newton',
        tex:`$\\dot{y}$ · $\\ddot{y}$`,
        read:`y dot; y double dot — Newton`,
        means:`A dot above the variable for the first derivative, two dots for the second.`,
        cases:`Used almost only when the independent variable is time — the dot itself says the derivative is taken with respect to $t$.`,
      },
    ],
    symbolsHref:`/math-symbols/calculus`,
    symbolsLabel:`All calculus symbols`,
    parentHref:`/calculus`,
    parentLabel:`Calculus`,
    content: `@academic[pitfall,aside:true,width:35%:Squaring the first derivative
Reading $\\frac{d^2y}{dx^2}$ as $\\left(\\frac{dy}{dx}\\right)^2$ turns $y = x^3$ into $(3x^2)^2 = 9x^4$. Differentiating twice gives $\\frac{d^2y}{dx^2} = 6x$.
[Read more](!#pitfall-squaring-the-first-derivative)]@


@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@`,
    before: ``,
    after: ``,
    link: '',
  },
  obj3: {
    title: `Derivative Graph Analysis`,
    content: `
The sign of the derivative at a point reveals whether the function is increasing or decreasing there. Where $f'(x) > 0$, the function rises; where $f'(x) < 0$, the function falls. Points where $f'(x) = 0$ or $f'(x)$ is undefined are critical points—candidates for local maxima, minima, or neither.

@academic[pitfall,aside:true,width:35%:Calling every critical point an extremum
Treating $f'(c) = 0$ as proof of a peak or valley makes $x = 0$ an extremum of $f(x) = x^3$, since $f'(0) = 0$. But $f'(x) = 3x^2$ is positive on both sides, so $x^3$ keeps rising and $x = 0$ is neither.
[Read more](!#pitfall-calling-every-critical-point-an-extremum)]@

@academic[example:Example
For $f(x) = x^3 - 3x$, the derivative $f'(x) = 3x^2 - 3$ is zero at $x = -1$ and $x = 1$. It is positive to the left of $-1$, negative between the two points and positive to the right of $1$. The graph rises, falls and rises again, so $x = -1$ is a local maximum and $x = 1$ a local minimum.]@

The second derivative adds another layer. Where $f''(x) > 0$, the graph is concave up; where $f''(x) < 0$, the graph is concave down. Points where concavity changes are inflection points. Together, the first and second derivatives determine the complete shape of a curve: its direction, its turning points, and its bending.

[Derivative graph analysis](!/calculus/derivatives/graph-analysis) combines these tools into a systematic framework for understanding function behavior, from tangent line equations to optimization and curve sketching.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/graph-analysis',
  },
  obj4: {
    title: `The Derivative as a Function`,
    content: `
The definition $f'(a)$ produces a single number—the slope at one point. Replacing $a$ with a variable $x$ yields $f'(x)$, a function that assigns a slope to every point in its domain. The derivative function has its own graph, its own properties, and can itself be differentiated.

The graph of $f'$ encodes the behavior of $f$: where $f$ climbs, $f'$ is positive or zero; where $f$ descends, $f'$ is negative or zero; where $f$ has an extremum, $f'$ crosses zero or is undefined. Reading one graph from the other—and reversing the process—is a core skill.

[The derivative as a function](!/calculus/derivatives/function) develops this perspective, including the domain of $f'$, the relationship between the graphs of $f$ and $f'$, and the interpretation of $f'$ as a standalone object.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/function',
  },
  obj5: {
    title: `Differentiability`,
    content: `
Not every function has a derivative at every point. The limit definition requires the limit to exist and be finite, which fails at corners, cusps, vertical tangents, and discontinuities. Each failure mode has a distinct geometric signature on the graph.

`,
  contentAfterRule1: `

The converse is false: $f(x) = |x|$ is continuous at $x = 0$ but not differentiable, because the left-hand and right-hand slopes disagree.

[Differentiability](!/calculus/derivatives/differentiability) examines when derivatives exist, one-sided derivatives, differentiability on intervals, and pathological cases where continuity holds everywhere but differentiability fails everywhere.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/differentiability',
  },
  obj6: {
    title: `Differentiation Rules`,
    content: `
Computing derivatives from the limit definition is tedious for all but the simplest functions. Differentiation rules replace the limit with algebraic procedures: the power rule handles $x^n$, the product rule handles $f \\cdot g$, the quotient rule handles $f/g$, and the chain rule handles compositions $f(g(x))$.

@academic[pitfall,aside:true,width:35%:Multiplying the derivatives
Writing $(fg)' = f'g'$ turns $\\frac{d}{dx}[x^2 \\cdot x^3]$ into $2x \\cdot 3x^2 = 6x^3$. The product rule $(fg)' = f'g + fg'$ gives $2x \\cdot x^3 + x^2 \\cdot 3x^2 = 5x^4$, the derivative of $x^5$.
[Read more](!#pitfall-multiplying-the-derivatives)]@

A function built from simpler pieces is differentiated from the outside in: the rule for the outermost operation is applied first, and each piece it produces is then differentiated by another rule or by a formula from the list of common derivatives. For $x^2 \\sin x$ that means the product rule once, followed by the derivatives of $x^2$ and $\\sin x$.

Beyond computational rules, the Mean Value Theorem guarantees that every differentiable function achieves its average rate of change at some interior point. Rolle's Theorem and L'Hôpital's rule follow as consequences, connecting derivatives to existence results and limit evaluation.

[Differentiation rules](!/calculus/derivatives/rules) covers all standard rules, their derivations from the limit definition, and the major theorems that govern derivative behavior.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/rules',
  },
  obj7: {
    title: `Differentiation Techniques`,
    content: `
Standard rules apply directly when $y$ is given explicitly as a function of $x$. Many relationships, however, are not written in explicit form. The equation $x^2 + y^2 = 25$ defines $y$ implicitly; implicit differentiation extracts $dy/dx$ by differentiating both sides and solving.

Logarithmic differentiation handles products with many factors and expressions with variable exponents like $x^x$. Parametric differentiation computes slopes of curves given as $x = x(t)$, $y = y(t)$. The inverse function derivative formula recovers the derivative of $f^{-1}$ from the derivative of $f$.

[Differentiation techniques](!/calculus/derivatives/techniques) develops each method with its underlying logic and the situations where it applies.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/techniques',
  },
  obj8: {
    title: `Derivatives of Common Functions`,
    content: `
A small set of derivative formulas covers the vast majority of computation. The power rule gives $\\frac{d}{dx}[x^n] = nx^{n-1}$. Trigonometric derivatives follow a pattern: $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\sec^2 x$. The exponential $e^x$ is its own derivative, and $(\\ln x)' = 1/x$.

These formulas, combined with [differentiation rules](!/calculus/derivatives/rules), handle polynomials, rational functions, and all standard transcendental functions. Memorizing them eliminates the need to return to the limit definition.

[Derivatives of common functions](!/calculus/derivatives/common) catalogs these results, derives key formulas from the limit definition, and organizes them into a reference framework.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/common',
  },
  obj9: {
    title: `Derivatives of Special Functions`,
    content: `
Beyond the standard functions, several families have derivatives that appear frequently in advanced work. Inverse trigonometric functions produce algebraic derivatives: $(\\arcsin x)' = 1/\\sqrt{1 - x^2}$, $(\\arctan x)' = 1/(1 + x^2)$. Hyperbolic functions parallel their trigonometric counterparts: $(\\sinh x)' = \\cosh x$, $(\\tanh x)' = \\text{sech}^2\\,x$.

Piecewise functions require checking differentiability at each boundary, and parametric curves use the formula $dy/dx = (dy/dt)/(dx/dt)$.

[Derivatives of special functions](!/calculus/derivatives/special) collects these results, derives them via implicit differentiation and inverse function methods, and highlights the patterns connecting them to [common derivatives](!/calculus/derivatives/common).
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/special',
  },
  obj10: {
    title: `Higher-Order Derivatives`,
    content: `
Since $f'$ is a function, it can be differentiated again. The second derivative $f''(x)$ measures how the slope itself changes—geometrically, this is [concavity](!/calculus/derivatives/graph-analysis). The third derivative and beyond capture progressively finer aspects of a function's behavior.

Certain functions exhibit patterns under repeated differentiation. Polynomials of degree $n$ have $(n+1)$th derivative equal to zero. The exponential $e^x$ is unchanged at every order. Sine and cosine cycle through four derivatives before repeating.

[Higher-order derivatives](!/calculus/derivatives/higher-order) explores notation, derivative patterns, smoothness classes, and the connection to Taylor series.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/higher-order',
  },
  obj11: {
    title: `Differentials`,
    content: `
The derivative $dy/dx$ is defined as a limit—a single object. Differentials separate it into two independent quantities: $dx$, a small change in $x$, and $dy = f'(x) \\cdot dx$, the corresponding change predicted by the tangent line.

The differential $dy$ approximates the actual change $\\Delta y = f(x + dx) - f(x)$. For small $dx$, the approximation is accurate, making differentials a practical tool for linear approximation and error estimation.

[Differentials](!/calculus/derivatives/differentials) develops the formalism, connects it to Leibniz notation, and applies it to approximation and error propagation.
`,
    before: ``,
    after: ``,
    link: '/calculus/derivatives/differentials',
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas the page states into four families, and the buttons above the cards show one family at a time. Each formula has a line on what it gives, with a link to the section of this page that introduces it.

The definition comes first: the difference quotient and its limit, in both of the forms the page uses. The common functions follow, with the power rule and the derivatives of sine, cosine, tangent, the exponential and the logarithm. The special functions add the inverse trigonometric and hyperbolic cases, and the last family covers parametric curves and the differential set beside the actual change.`,
    before: ``,
    after: `Most formulas here are the limit of the first family worked out once for a whole class of functions. The section behind each link names the page that derives it and adds the rest of its family, so nothing has to be computed from the limit twice.`,
    link: '',
  },
  pitfalls: {
    title: `Common Pitfalls`,
    content: `Four mistakes come up again and again when derivatives are first computed and read. Each is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip comes from a shortcut that skips a step. $(3 + h)^2$ has a middle term, the second derivative differentiates $3x^2$ rather than squaring it, a critical point needs a change of sign to be an extremum, and a product needs the product rule. Working the difference quotient through, or checking the sign of $f'$ on each side of the point, catches each slip.`,
    link: '',
  },
  roadmap: {
    title: `Roadmap of the Derivatives Subtree`,
    content: `
The sections above describe each branch of the derivatives subtree in turn. The table below collects them as a single roadmap — grouping the nine sub-pages by category, naming what each one focuses on, and indicating the main payoff a reader should expect from following the link.
`,
    before: ``,
    after: ``,
    link: '',
  },
};


const introContent = {
  id: `intro`,
  title: `From Average to Instantaneous`,
  content: `
The slope of a line measures constant rate of change. But most functions do not change at a constant rate—their graphs curve, steepen, and flatten. The derivative extends the idea of slope to curves, capturing how fast a function changes at a single point rather than over an interval.

The construction begins with the difference quotient: the slope of a secant line through two points on the graph. As the two points draw closer together, the secant line approaches the tangent line. The derivative is the [limit](!/calculus/limits) of this process—the slope of the tangent line, defined precisely through a limiting operation.

This single concept—instantaneous rate of change via a limiting process—generates an entire framework. Rules convert the limit definition into efficient computation. Techniques extend differentiation to implicit and parametric settings. The derivative as a function reveals the shape of curves through sign analysis. Higher-order derivatives capture concavity and deeper layers of change.
`
};

// FAQ pass: cut five owned by dedicated subpages — graph analysis,
// differentiability, rules, techniques (implicit differentiation) and
// higher-order. Kept the definition, which the hub owns and whose h2 reads
// only "The Difference Quotient and Its Limit"; replaced the generic
// notation question with three specific confusions buried inside that
// section, none of which any heading surfaces.
// FAQ pass 2026-10-31: kept all four. Added the straight-line case (the
// "rise over run still does all the work" note under the difference
// quotient), Euler's D operator (one notation card, no heading asks it) and
// the Newton–Leibniz priority dispute (the notation fact box).
const faqQuestions = {
  obj1: {
    question: "What is a derivative?",
    answer: "A derivative measures the instantaneous rate of change of a function. It is defined as the limit of the difference quotient: f′(a) = lim(h→0) [f(a+h) − f(a)]/h. Geometrically the difference quotient is the slope of a secant line, and as h shrinks toward zero that secant rotates into the tangent line — so f′(a) is the slope of the tangent at (a, f(a)).",
    sectionId: "1"
  },
  obj2: {
    question: "Is dy/dx a fraction?",
    answer: "Not literally. The derivative is defined as a limit, not as a quotient of two numbers, and dy and dx carry no independent meaning inside that definition. But the notation is built to behave like a fraction, which is why the chain rule reads as though factors cancel and why [differentials](!/calculus/derivatives/differentials) can treat dy and dx as separate quantities. Useful as an analogy, unsound as a proof.",
    sectionId: "2"
  },
  obj3: {
    question: "What is the difference between dy/dx and f′(x)?",
    answer: "They denote the same derivative in different notations. Lagrange’s f′(x) names the derivative as a function and stacks primes for higher orders, switching to f⁽ⁿ⁾(x) once they pile up. Leibniz’s dy/dx names the two variables being related, which makes the chain rule and substitution transparent; higher orders become d²y/dx². Lagrange is compact, Leibniz is explicit about the variables.",
    sectionId: "2"
  },
  obj4: {
    question: "What does a dot over a variable mean in calculus?",
    answer: "It is Newton’s notation for a derivative with respect to time: ẏ means dy/dt, and ÿ means the second derivative with respect to time. The dot is used almost exclusively when the independent variable is time, which is why it runs throughout physics and mechanics — velocity and acceleration appear as ẋ and ẍ — signalling the variable without naming it.",
    sectionId: "2"
  },
  obj5: {
    question: "Is the derivative of a straight line just its slope?",
    answer: "Yes, and it is the same number at every point. For $f(x) = mx + b$ the difference quotient is $\\frac{m(a + h) + b - (ma + b)}{h} = m$ for every $h$, because every secant is the line itself, so the limit is $m$. The derivative of $2x - 1$ is $2$ everywhere, and a constant function, a line with $m = 0$, has derivative $0$.",
    sectionId: "1"
  },
  obj6: {
    question: "What does D mean in Df(x)?",
    answer: "It is Euler’s differentiation operator: $Df(x)$ means the same as $f'(x)$, and $D_x$ names the variable when there could be doubt. Because $D$ acts on a whole function, it can be raised to powers, $D^2 f = f''$ and $D^n f = f^{(n)}$, and combined like algebra. That is why it suits differential equations, where $y'' - 3y' + 2y = 0$ is written $(D^2 - 3D + 2)y = 0$.",
    sectionId: "2"
  },
  obj7: {
    question: "Did Newton or Leibniz invent calculus?",
    answer: "Both, independently. Newton worked out his method of fluxions in the mid-1660s but published it late; Leibniz developed his own version in the 1670s and published first, in 1684. A Royal Society committee ruled in 1712 that Newton came first, but its report was drafted by Newton himself, then the Society’s President. Leibniz’s $\\frac{dy}{dx}$ won out, and Britain kept Newton’s dots for about a century.",
    sectionId: "2"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Derivatives in Calculus",
    "description": "Master derivatives: difference quotient definition, notation systems, differentiation rules, implicit and logarithmic differentiation, common and special function derivatives, higher-order derivatives, and differentials.",
    "url": "https://www.learnmathclass.com/calculus/derivatives",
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
      "name": "Derivatives in Calculus"
    },
    "teaches": [
      "Derivative definition via difference quotient",
      "Derivative notation systems",
      "Derivative graph analysis",
      "Differentiability conditions",
      "Differentiation rules and techniques",
      "Common and special function derivatives",
      "Higher-order derivatives",
      "Differentials and linear approximation"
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
        "name": "Calculus",
        "item": "https://www.learnmathclass.com/calculus"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Derivatives",
        "item": "https://www.learnmathclass.com/calculus/derivatives"
      }
    ]
  }
}



  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  // Concept introduction figures (section 1), one running instance: x² at 3.
  const fpCiLine = { kind: 'pieces', svgTitle: 'A straight line has the same slope 2 between any two of its points', xRange: [0, 5], yRange: [-1, 9],
    pieces: [
      { fn: (x) => 2 * x - 1, from: 0, to: 5, ends: [null, null], color: 'f', label: { text: 'y = 2x − 1', x: 3.6, y: 6.2, pos: 'nw' } },
    ],
    points: [{ x: 1, y: 1 }, { x: 2, y: 3 }, { x: 3, y: 5 }, { x: 4.5, y: 8 }],
    notes: [{ x: 2.6, y: 2.6, text: '1 → 2: rise 2, run 1', pos: 'e' }, { x: 2.6, y: 1.8, text: '3 → 4.5: rise 3, run 1.5', pos: 'e' },
      { x: 2.6, y: 1.0, text: 'slope 2 both times', pos: 'e', color: 'r' }],
    caption: 'On a line, any two points give the same slope' };
  const fpCiSecants = { kind: 'pieces', svgTitle: 'Secants of y = x^2 from (3, 9) have different slopes', xRange: [1, 4.5], yRange: [0, 18], yStep: 2,
    pieces: [
      { fn: (x) => x * x, from: 1, to: 4.25, ends: [null, null], color: 'f', label: { text: 'y = x²', x: 1.1, y: 3, pos: 'e' } },
      { fn: (x) => 7 * x - 12, from: 4.2, to: 4.201, ends: [null, null], color: 'g', ghost: [[2.2, 4.4]] },
      { fn: (x) => 5 * x - 6, from: 4.2, to: 4.201, ends: [null, null], color: 'g', ghost: [[1.6, 4.4]] },
      { fn: (x) => 6 * x - 9, from: 2, to: 4.4, ends: [null, null], color: 'g' },
    ],
    points: [{ x: 3, y: 9 }, { x: 4, y: 16 }, { x: 2, y: 4 }],
    notes: [{ x: 3.15, y: 3.4, text: 'to x = 4: slope 7', pos: 'e' }, { x: 3.15, y: 2.2, text: 'to x = 2: slope 5', pos: 'e' },
      { x: 3.15, y: 1, text: 'tangent: slope 6', pos: 'e', color: 'r' }],
    caption: 'Two points on a curve: the slope depends on which two' };

  const conceptIntroFigures = {
    line: renderFunctionPlotV4(fpCiLine),
    secants: renderFunctionPlotV4(fpCiSecants),
    secantTable: ciSecantTable,
  };

  const demoUnits = {
    secant: demoUnitFrame({
      svg: functionDerivativeLocalDiagrams.asc,
      caption: 'Secant through P&#8321; and P&#8322;: m = &#916;y/&#916;x = 1.93',
      text: 'The two marked points are a and a + h on the curve; the rise &#916;y over the run &#916;x is the difference quotient, drawn as the slope of the secant line through them, 1.93 here. Slide P&#8322; toward P&#8321; and the secant turns into the tangent while its slope settles on the derivative. Drag the second point in on the',
      href: '/calculus/visual-tools/average-rate-of-change',
      linkText: 'average rate of change visualizer',
    }),
    critical: demoUnitFrame({
      svg: functionTangentLineDiagrams.max,
      caption: 'Horizontal tangent: slope = 0.00 at a local maximum',
      text: 'At the marked point the tangent line is level and the slope readout is exactly zero: the function has stopped rising and is about to fall, which is what a critical point looks like on the graph. To the left the tangents tilt up, to the right they tilt down, the sign change the first derivative test reads. Slide the point across the hilltop on the',
      href: '/calculus/visual-tools/tangent-line',
      linkText: 'tangent line at a point tool',
    }),
    concavity: demoUnitFrame({
      svg: functionConcavityDiagrams.infl,
      caption: 'f&#8243;(c) = 0.00 at an inflection point',
      text: 'The second derivative is read off the bend of the curve: positive where it cups upward, negative where it cups downward, and zero at the marked point where the bending switches sides. That switch is the inflection point, and f&#8243; changes sign through it. Move the marker into either bend and watch f&#8243;(c) leave zero on the',
      href: '/calculus/visual-tools/inflection-points',
      linkText: 'concavity and inflection points tool',
    }),
  };

  const derivRoadmapOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Nine pages in four groups',
    preface: 'The derivatives pages split into the concept, the computation, the catalogue of results, and the extensions.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Where to go next',
    conclusion: 'Start with the concept pages, learn the rules and techniques, keep the catalogues as reference, and move to the extensions last.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Derivatives', def: '9 pages', children: [
        { id: 'concept', name: 'Concept', children: [
          { id: 'ga', name: '[Graph analysis](!/calculus/derivatives/graph-analysis)', def: "signs of f′ and f″ control the shape" },
          { id: 'fn', name: '[Derivative as a function](!/calculus/derivatives/function)', def: "f′(x) as its own function" },
          { id: 'dif', name: '[Differentiability](!/calculus/derivatives/differentiability)', def: 'when the derivative exists or fails' },
        ] },
        { id: 'comp', name: 'Computation', children: [
          { id: 'rules', name: '[Rules](!/calculus/derivatives/rules)', def: 'algebraic procedures replacing the limit' },
          { id: 'tech', name: '[Techniques](!/calculus/derivatives/techniques)', def: 'methods for non-explicit forms' },
        ] },
        { id: 'cat', name: 'Catalogue', children: [
          { id: 'common', name: '[Common](!/calculus/derivatives/common)', def: 'standard function derivatives' },
          { id: 'special', name: '[Special](!/calculus/derivatives/special)', def: 'families beyond the standard set' },
        ] },
        { id: 'ext', name: 'Extension', children: [
          { id: 'higher', name: '[Higher-order](!/calculus/derivatives/higher-order)', def: 'repeated differentiation' },
          { id: 'diffs', name: '[Differentials](!/calculus/derivatives/differentials)', example: "dy = f′(x)·dx" },
        ] },
      ] },
    ],
  };

  const derivativeShapeProfile = {
    header: { kicker: 'first and second derivative', title: 'Shape of a cubic from its derivatives', formula: "$f'(x) = 3x^2 - 3,\\; f''(x) = 6x$" },
    quickStats: [ { n: '2', label: 'critical points' }, { n: '1', label: 'inflection' } ],
    graph: {
      xRange: [-2.4, 2.4], yRange: [-4.2, 4.2],
      points: Array.from({ length: 241 }, (_, i) => { const x = -2.4 + i * 0.02; return [Number(x.toFixed(2)), Number((x * x * x - 3 * x).toFixed(4))]; }),
      xTicks: [-2, -1, 0, 1, 2], yTicks: [-4, -2, 0, 2, 4],
    },
    features: [
      { id: 'max', kind: 'warm', points: [{ x: -1, y: 2 }] },
      { id: 'infl', points: [{ x: 0, y: 0 }] },
      { id: 'min', kind: 'warm', points: [{ x: 1, y: -2 }] },
    ],
    intervals: [
      { label: "sign of f'", spans: [
        { from: null, to: -1, kind: 'pos', sign: '+' },
        { from: -1, to: 1, kind: 'neg', sign: '−' },
        { from: 1, to: null, kind: 'pos', sign: '+' },
      ] },
      { label: "sign of f''", spans: [
        { from: null, to: 0, kind: 'neg', text: '− concave down' },
        { from: 0, to: null, kind: 'pos', text: '+ concave up' },
      ] },
    ],
    properties: [
      { name: 'Key points', rows: [
        { featureId: 'max', label: 'Local maximum', value: '(−1, 2)', tone: 'warm' },
        { featureId: 'infl', label: 'Inflection', value: '(0, 0)' },
        { featureId: 'min', label: 'Local minimum', value: '(1, −2)', tone: 'warm' },
      ] },
      { name: 'Global', rows: [
        { label: 'Critical points', value: "$f'(x) = 0$ at $x = \\pm 1$" },
        { label: 'Direction', value: 'rises, falls, rises', sub: "from the sign of $f'$" },
        { label: 'Bending', value: 'down, then up', sub: "from the sign of $f'' = 6x$" },
      ] },
    ],
  };

  // MistakeFix batch 13, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'squaring-a-sum-term-by-term', name: `Squaring a sum term by term`, errorAt: 0,
        what: `Working from the definition, $f(a + h)$ has to be written out before $f(a)$ is subtracted. For $f(x) = x^2$ at $a = 3$, the square $(3 + h)^2$ is written as $3^2 + h^2$.`,
        wrong: [`$\\dfrac{(3 + h)^2 - 9}{h} = \\dfrac{9 + h^2 - 9}{h} = h$, which tends to $0$, so $f'(3) = 0$.`],
        right: [`$(3 + h)^2 = 9 + 6h + h^2$, so $\\dfrac{(3 + h)^2 - 9}{h} = \\dfrac{6h + h^2}{h} = 6 + h$, which tends to $6$. So $f'(3) = 6$.`],
        why: `A power does spread over a product, $(3h)^2 = 9h^2$, and the same move looks just as natural over a sum, where it fails: the cross term $2 \\cdot 3 \\cdot h$ is lost.`,
        check: `Put $h = 1$ into both forms. The original gives $\\dfrac{16 - 9}{1} = 7$, the slope of the secant from $x = 3$ to $x = 4$; the wrong form gives $1$. A derivative of $0$ would also mean a level tangent at $(3, 9)$, where the parabola is clearly rising.` },
      { id: 'squaring-the-first-derivative', name: `Squaring the first derivative`, errorAt: 1,
        what: `The second derivative $\\dfrac{d^2y}{dx^2}$ is read as the square of the first derivative, because the $2$s look like exponents of a fraction.`,
        wrong: [`For $y = x^3$, $\\dfrac{dy}{dx} = 3x^2$,`, `So $\\dfrac{d^2y}{dx^2} = (3x^2)^2 = 9x^4$.`],
        right: [`For $y = x^3$, $\\dfrac{dy}{dx} = 3x^2$,`, `Differentiate the first derivative. $\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(3x^2\\right) = 6x$.`],
        why: `Leibniz notation is built to behave like a fraction in the chain rule and in differentials, so the superscripts are read as powers of that fraction as well.`,
        check: `Each differentiation lowers the degree of a polynomial by one, so the second derivative of a cubic has degree $1$. The result $9x^4$ has degree $4$; at $x = 1$ it gives $9$, while $6x$ gives $6$.` },
      { id: 'calling-every-critical-point-an-extremum', name: `Calling every critical point an extremum`, errorAt: 1,
        what: `A critical point is found by solving $f'(x) = 0$, and it is declared a local maximum or minimum without looking at the sign of $f'$ on either side.`,
        wrong: [`For $f(x) = x^3$, $f'(x) = 3x^2$ and $f'(0) = 0$,`, `So $x = 0$ is a local extremum.`],
        right: [`For $f(x) = x^3$, $f'(x) = 3x^2$ and $f'(0) = 0$,`, `$f'(x) = 3x^2 > 0$ for every $x \\neq 0$, so the derivative is positive on both sides of $0$ and does not change sign. The function rises through $x = 0$, which is neither a maximum nor a minimum.`],
        why: `At every peak and valley of a smooth graph the tangent is level, and the statement is read backwards, as if every level tangent were a peak or a valley.`,
        check: `Compare values on either side. $f(-0.1) = -0.001$, $f(0) = 0$ and $f(0.1) = 0.001$, so $f(0)$ is neither the largest nor the smallest of the three.` },
      { id: 'multiplying-the-derivatives', name: `Multiplying the derivatives`, errorAt: 0,
        what: `The derivative of a product is taken as the product of the derivatives of its factors.`,
        wrong: [`$\\dfrac{d}{dx}[x^2 \\cdot x^3] = 2x \\cdot 3x^2 = 6x^3$.`],
        right: [`The product rule $(fg)' = f'g + fg'$ gives $2x \\cdot x^3 + x^2 \\cdot 3x^2 = 2x^4 + 3x^4 = 5x^4$.`],
        why: `The sum rule $(f + g)' = f' + g'$ works piece by piece, and a product is expected to behave the same way.`,
        check: `Simplify first when possible. $x^2 \\cdot x^3 = x^5$, and the power rule gives $5x^4$, not $6x^3$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'def', name: 'Definition', sub: 'The slope of a curve at one point, as a limit of slopes between two points.', pairs: [
        [{ formula: '$\\displaystyle \\frac{f(a + h) - f(a)}{h}$', text: 'The difference quotient: the slope of the secant line from $a$ to $a + h$, as [the difference quotient and its limit](!#1) shows.' }, ''],
        [{ formula: "$\\displaystyle f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$", text: 'The derivative at $a$, the slope of the tangent line, when the limit exists ([the definition](!#1)).' },
         { formula: "$\\displaystyle f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$", text: 'The same limit with the second point called $x$; both forms define the same number ([the definition](!#1)).' }],
      ] },
      { id: 'common', name: 'Common functions', sub: 'The formulas that cover most computation, with the rules.', pairs: [
        [{ formula: '$\\displaystyle \\frac{d}{dx}[x^n] = nx^{n-1}$', text: 'The power rule, which handles every polynomial term by term; see [derivatives of common functions](!#8).' }, ''],
        [{ formula: "$(\\sin x)' = \\cos x$", text: 'Sine differentiates to cosine, as [derivatives of common functions](!#8) lists.' },
         { formula: "$(\\cos x)' = -\\sin x$", text: 'Cosine differentiates to minus sine; the sign is the usual slip ([the same section](!#8)).' }],
        [{ formula: "$(\\tan x)' = \\sec^2 x$", text: 'Tangent differentiates to secant squared, from [derivatives of common functions](!#8).' }, ''],
        [{ formula: "$(e^x)' = e^x$", text: 'The exponential is its own derivative, from [derivatives of common functions](!#8).' },
         { formula: "$(\\ln x)' = 1/x$", text: 'The logarithm differentiates to the reciprocal ([the same section](!#8)).' }],
      ] },
      { id: 'special', name: 'Special functions', sub: 'Families beyond the standard set.', pairs: [
        [{ formula: "$(\\arcsin x)' = 1/\\sqrt{1 - x^2}$", text: 'Inverse trigonometric functions have algebraic derivatives, as [derivatives of special functions](!#9) shows.' },
         { formula: "$(\\arctan x)' = 1/(1 + x^2)$", text: 'The arctangent derivative is a rational function ([the same section](!#9)).' }],
        [{ formula: "$(\\sinh x)' = \\cosh x$", text: 'Hyperbolic functions parallel the trigonometric ones; see [derivatives of special functions](!#9).' },
         { formula: "$(\\tanh x)' = \\text{sech}^2\\,x$", text: 'The hyperbolic version of the tangent rule ([the same section](!#9)).' }],
      ] },
      { id: 'beyond', name: 'Parametric curves and differentials', sub: 'Slopes of curves given by a parameter, and changes predicted by the tangent line.', pairs: [
        [{ formula: '$dy/dx = (dy/dt)/(dx/dt)$', text: 'The slope of a parametric curve $x = x(t)$, $y = y(t)$, from [derivatives of special functions](!#9).' }, ''],
        [{ formula: "$dy = f'(x) \\cdot dx$", text: 'The differential: the change predicted by the tangent line, as [differentials](!#11) explains.' },
         { formula: '$\\Delta y = f(x + dx) - f(x)$', text: 'The actual change, which $dy$ approximates for small $dx$ ([differentials](!#11)).' }],
      ] },
    ],
  };

  // TestSelector 2026-11-14: Which differentiation technique to use (obj7).
  const techniqueSelector = {
    question: 'Which differentiation technique fits?',
    intro: 'What decides is the form in which the relationship between $x$ and $y$ is given.',
    shortcutsLabel: 'Check first',
    shortcuts: [
      { when: '$y$ is given explicitly as a function of $x$', then: 'The standard rules apply directly.' },
    ],
    branches: [
      { condition: '$x$ and $y$ are tied by an equation, such as $x^2 + y^2 = 25$',
        test: {
          name: 'Implicit differentiation',
          doThis: 'Differentiate both sides, then solve for $dy/dx$.',
          limit: 'The result usually contains both $x$ and $y$.',
        } },
      { condition: 'A product with many factors, or a variable exponent such as $x^x$',
        test: {
          name: 'Logarithmic differentiation',
          doThis: 'Take the logarithm of both sides before differentiating.',
          limit: 'The expression has to be positive for its logarithm to exist.',
        } },
      { condition: 'A curve given as $x = x(t)$, $y = y(t)$',
        test: {
          name: 'Parametric differentiation',
          doThis: 'Compute the slope from the two derivatives with respect to $t$.',
          limit: 'No slope where $dx/dt = 0$.',
        } },
      { condition: 'The derivative of an inverse function is wanted',
        test: {
          name: 'Inverse function formula',
          doThis: 'Recover the derivative of $f^{-1}$ from the derivative of $f$.',
          limit: 'Fails where the derivative of $f$ is $0$.',
        } },
    ],
  };

   return {
  props: {
    pageTheorems,
    techniqueSelector,
    formulaSummaryData,
    pitfallData,
    derivativeShapeProfile,
    derivRoadmapOutline,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    roadmapTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Derivatives: Definition, Rules & Techniques | Learn Math Class",
      description: "Master derivatives: difference quotient definition, notation systems, differentiation rules, implicit and logarithmic differentiation, common and special function derivatives, higher-order derivatives, and differentials.",
      keywords: keyWords.join(", "),
      url: "/calculus/derivatives",
      name: "Derivatives in Calculus"
    },
  }
}
   }


const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

   export default function DerivativesPage({ pageTheorems,  techniqueSelector, formulaSummaryData, pitfallData,derivativeShapeProfile, derivRoadmapOutline, 
     seoData,
     sectionsContent,
     introContent,
     obj2Table,
     roadmapTable,
     faqQuestions,
     schemas, demoUnits, conceptIntroFigures
   }) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'line',
        lead: `You can already find the slope of a straight line.`,
        content: `Take any two points on it, divide the rise by the run, and the answer is the slope. For a straight line it does not matter which two points you pick: $y = 2x - 1$ rises $2$ for every $1$ across, between any pair.`,
        visual: ciSvg('line'),
        caption: `Two different pairs of points on $y = 2x - 1$ — from $(1, 1)$ to $(2, 3)$, and from $(3, 5)$ to $(4.5, 8)$ — give the same slope $2$.`,
      },
      {
        id: 'wall',
        kind: 'instance',
        lead: `On a curve, the slope at one point cannot be found that way.`,
        content: [
          `On $y = x^2$, ask how steep the curve is at $x = 3$, where $f(3) = 9$. Rise over run needs a second point, and the answer depends on which one.`,
          `@academic[formula_callout:The Difference Quotient and Its Limit
$$\\frac{f(a + h) - f(a)}{h}$$]@`,
          `Geometrically, this is the slope of the secant line connecting $(a, f(a))$ and $(a + h, f(a + h))$. As $h \\to 0$, the secant line rotates toward the tangent line at $x = a$.`,
          ciTable('secantTable'),
          `Every second point gives a different slope — $7$, $6.5$, $6.1$ — so no single pair answers the question. But as the second point closes in on $3$ from either side, the slopes close in on one number: $6$.`,
        ],
        visual: ciSvg('secants'),
        caption: `The dashed secants from $(3, 9)$ to $x = 4$ and $x = 2$ have slopes $7$ and $5$. The solid line touching the curve at $(3, 9)$ has slope $6$ — the value the table's slopes approach.`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [derivative](!/calculus/definitions#derivative) of $f$ at $a$ is the limit of the difference quotient — the slope of the curve at that single point:`,
        formula: `@academic[formula_callout:The Difference Quotient and Its Limit
$$f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$]@`,
        footer: `For $f(x) = x^2$ at $a = 3$: $\\frac{(3 + h)^2 - 9}{h} = 6 + h$, so $f'(3) = 6$.`,
      },
      {
        id: 'kind',
        lead: `A derivative at a point is a number: the slope of the tangent line there.`,
        content: `$f'(3) = 6$ is one number, the slope of the line that touches $y = x^2$ at $(3, 9)$. Doing the same at every point gives a new function, $f'(x) = 2x$, which is what "the derivative of $f$" usually means.`,
      },
      {
        id: 'survives',
        lead: `Rise over run still does all the work.`,
        content: [
          `The derivative is not a new kind of computation — it is the old slope, taken between two points that close in on each other. For a straight line nothing changes: every secant is the line itself, so the derivative of $2x - 1$ is $2$ at every point. The same quotient can be written with the second point called $x$ instead of $a + h$:`,
          `@academic[formula_callout:The Difference Quotient and Its Limit
$$f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$$]@`,
          `Both forms define the same quantity. The first emphasizes the increment $h$; the second emphasizes the point $x$ approaching $a$.`,
          <div key={'unit-secant'} dangerouslySetInnerHTML={{ __html: demoUnits.secant }} />,
          `The derivative is the number this slope approaches, and every later rule is a shortcut for computing it.`,
        ],
      },
      {
        id: 'caveat',
        tone: 'break',
        lead: `What you lose: the limit may not exist.`,
        content: `A straight line always has a slope; a curve does not always have one at every point. When this limit exists, $f'(a)$ equals the slope of the tangent line to the graph of $f$ at the point $(a, f(a))$. When the limit does not exist—due to a corner, cusp, vertical tangent, or discontinuity—the derivative is undefined at that point. Which points fail, and why, is the subject of [differentiability](!/calculus/derivatives/differentiability).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers derivative notation, what the derivative says about a graph, the differentiation rules that replace the limit with shortcuts, derivatives of common functions, and the main applications.`,
      },
    ],
  }

  const genericSections=[
    // {
    //     id:'0',
    //     title:sectionsContent.obj0.title,
    //     link:sectionsContent.obj0.link,
    //     content:[
    //       sectionsContent.obj0.content,
    //     ]
    // },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          `@academic[pitfall,aside:true,width:35%:Squaring a sum term by term
Writing $(3 + h)^2$ as $9 + h^2$ turns the difference quotient of $x^2$ at $3$ into $\\frac{h^2}{h} = h$, and the limit into $0$. The full square $9 + 6h + h^2$ gives $6 + h$, so $f'(3) = 6$.
[Read more](!#pitfall-squaring-a-sum-term-by-term)]@

Working from the definition always takes the same three steps: write out $f(a + h)$, subtract $f(a)$, and divide by $h$. The subtraction removes every term that does not contain $h$, which is what makes the division possible. For $f(x) = x^2$ at a general point $a$, the three steps give $\\frac{2ah + h^2}{h} = 2a + h$, and the limit is $2a$.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          <NotationSection
            key={'notation-obj2'}
            title={sectionsContent.obj2.title}
            lead={sectionsContent.obj2.lead}
            inherited={sectionsContent.obj2.inherited}
            entries={sectionsContent.obj2.entries}
            symbolsHref={sectionsContent.obj2.symbolsHref}
            symbolsLabel={sectionsContent.obj2.symbolsLabel}
            parentHref={sectionsContent.obj2.parentHref}
            parentLabel={sectionsContent.obj2.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={derivativesNotationSheet}
            current={'/calculus/derivatives'}
          />,
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-derivatives-derivative-notation-matrix'}
            id="derivatives-derivative-notation-matrix"
            title="Derivative Notation"
            source="/calculus/derivatives"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-critical'} dangerouslySetInnerHTML={{ __html: demoUnits.critical }} />,
          `The critical points are where the analysis starts; the sign of the derivative on either side finishes it.`,
          `Both layers of the analysis for the example $f(x) = x^3 - 3x$. The first derivative $f'(x) = 3x^2 - 3$ gives the direction and the turning points at $x = \\pm 1$. The second derivative $f''(x) = 6x$ is negative for $x < 0$ and positive for $x > 0$, so the graph is concave down on the left, concave up on the right, and has an inflection point at $(0, 0)$.`,
          <DiagramFrame
            key={'obj3-profile'}
            id="derivative-shape-profile"
            title="Shape of x³ − 3x from its derivatives"
            source="/calculus/derivatives"
          >
            <FunctionAnalysis data={derivativeShapeProfile} theme={{ title: '#06357A', curve: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }} />
          </DiagramFrame>,
          `The two strips answer different questions about the same curve: the top one says where it goes up or down, the bottom one says which way it bends. The maximum sits where it is concave down and the minimum where it is concave up, which is the second-derivative test seen on the graph.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-differentiable-implies-continuous'} id="differentiable-implies-continuous" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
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
            key={'obj7-test-selector'}
            id="differentiation-technique-selector"
            title="Which differentiation technique to use"
            source="/calculus/derivatives"
            before={"The four techniques of this section in one place: read how the relationship is given, then follow that branch."}
          >
            <div style={{ overflowX: 'auto' }}>
              <TestSelector data={techniqueSelector} theme="navy" variant="tree" />
            </div>
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to differentiate an inverse function](!/calculus/derivatives/techniques/inverse-functions) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to differentiate parametric curves](!/calculus/derivatives/techniques/parametric-differentiation) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use implicit differentiation](!/calculus/derivatives/techniques/implicit-differentiation) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use logarithmic differentiation](!/calculus/derivatives/techniques/logarithmic-differentiation) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
                  <div key={'unit-concavity'} dangerouslySetInnerHTML={{ __html: demoUnits.concavity }} />,
          `Each further derivative describes a finer feature of the graph, but the second is the last one with a shape of its own.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find higher-order derivatives](!/calculus/derivatives/techniques/higher-order-derivatives) →@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="derivative-overview-formula-summary"
            title="Key derivative formulas"
            source="/calculus/derivatives"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.pitfalls.title,
        link:sectionsContent.pitfalls.link,
        content:[
          sectionsContent.pitfalls.content,
          <DiagramFrame
            key={'pitfalls-mistakes'}
            id="derivative-pitfalls"
            title="Common pitfalls with derivatives"
            source="/calculus/derivatives"
            after={sectionsContent.pitfalls.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'roadmap',
        title:sectionsContent.roadmap.title,
        link:sectionsContent.roadmap.link,
        content:[
          sectionsContent.roadmap.content,
          <DiagramFrame
            key={'feature-matrix-derivatives-roadmap-derivatives-subtree-matrix'}
            id="derivatives-roadmap-derivatives-subtree-matrix"
            title="Roadmap of the Derivatives Subtree"
            source="/calculus/derivatives"
            related={false}
          >
            <FeatureMatrix data={fm_roadmapTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'roadmap-diagram'}
            id="derivatives-roadmap-outline"
            title="The derivatives pages"
            source="/calculus/derivatives"
          >
            <TaxonomyOutline data={derivRoadmapOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
        title:`Derivatives FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Derivatives</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/derivatives" />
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
   <Sections sections={genericSections}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}