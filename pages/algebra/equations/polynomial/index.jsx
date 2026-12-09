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
import equationVisualizerDiagrams from '@/app/components/algebra/equations/visualizer/equationVisualizerDiagrams'
import renderComplexRoots from '@/app/utils/illustrations/complex-numbers/plane/complexRoots'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve equations of degree three and higher. The page covers the Fundamental Theorem of Algebra, the Factor, Remainder and Rational Root Theorems, solving cubic and quartic equations, why degree five and beyond has no general formula, root multiplicity and the relations between roots and coefficients.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="34" x2="72" y2="34" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 60.0 L8.8 60.0 L9.6 58.6 L10.4 55.0 L11.2 51.6 L12.0 48.4 L12.8 45.4 L13.6 42.7 L14.4 40.1 L15.2 37.8 L16.0 35.6 L16.8 33.7 L17.6 31.9 L18.4 30.3 L19.2 28.9 L20.0 27.6 L20.8 26.5 L21.6 25.5 L22.4 24.7 L23.2 24.1 L24.0 23.5 L24.8 23.1 L25.6 22.8 L26.4 22.6 L27.2 22.5 L28.0 22.6 L28.8 22.7 L29.6 22.9 L30.4 23.2 L31.2 23.5 L32.0 24.0 L32.8 24.5 L33.6 25.0 L34.4 25.6 L35.2 26.2 L36.0 26.9 L36.8 27.6 L37.6 28.4 L38.4 29.1 L39.2 29.9 L40.0 30.6 L40.8 31.4 L41.6 32.2 L42.4 32.9 L43.2 33.6 L44.0 34.3 L44.8 35.0 L45.6 35.6 L46.4 36.2 L47.2 36.7 L48.0 37.2 L48.8 37.6 L49.6 37.9 L50.4 38.2 L51.2 38.3 L52.0 38.4 L52.8 38.4 L53.6 38.3 L54.4 38.1 L55.2 37.7 L56.0 37.2 L56.8 36.7 L57.6 35.9 L58.4 35.1 L59.2 34.0 L60.0 32.9 L60.8 31.5 L61.6 30.1 L62.4 28.4 L63.2 26.5 L64.0 24.5 L64.8 22.3 L65.6 19.9 L66.4 17.2 L67.2 14.4 L68.0 11.3 L68.8 8.1 L69.6 4.6 L70.4 4.0 L71.2 4.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17.55223880597015" cy="34" r="2.3" fill="#854F0B"/><circle cx="41.43283582089552" cy="34" r="2.3" fill="#854F0B"/><circle cx="60.537313432835816" cy="34" r="2.3" fill="#854F0B"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">degree n: up to n roots</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Degree Five and Beyond"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Tool","features":[{"id":"c1","name":"Purpose","type":"text"},{"id":"c2","name":"When applicable","type":"text"},{"id":"c3","name":"Limit","type":"text"}],"items":[{"id":"r1","name":"Rational Root Theorem","values":{"c1":"enumerate candidate rational roots","c2":"integer (or rational) coefficients","c3":"finds only rational roots"}},{"id":"r2","name":"Synthetic / polynomial division","values":{"c1":"factor out (x − r) and reduce degree by 1","c2":"a confirmed root r is known","c3":"requires a root in advance"}},{"id":"r3","name":"[Quadratic formula](!/algebra/equations/quadratic)","values":{"c1":"solve the quadratic quotient exactly","c2":"degree has been reduced to 2","c3":"degree-2 only"}},{"id":"r4","name":"Numerical methods (Newton, bisection)","values":{"c1":"approximate real roots to any precision","c2":"algebraic tools have run out","c3":"approximate, not exact"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary by Degree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Degree","features":[{"id":"c1","name":"Name","type":"text"},{"id":"c2","name":"Closed-form formula?","type":"text"},{"id":"c3","name":"Max real roots","type":"text"},{"id":"c4","name":"Primary technique","type":"text"}],"items":[{"id":"r1","name":"1","values":{"c1":"[Linear](!/algebra/equations/linear)","c2":"✓","c3":"1","c4":"x = −b ⁄ a"}},{"id":"r2","name":"2","values":{"c1":"[Quadratic](!/algebra/equations/quadratic)","c2":"✓","c3":"2","c4":"quadratic formula / discriminant"}},{"id":"r3","name":"3","values":{"c1":"Cubic","c2":"✓ (Cardano)","c3":"3","c4":"RRT + division → quadratic in practice"}},{"id":"r4","name":"4","values":{"c1":"Quartic","c2":"✓ (Ferrari)","c3":"4","c4":"bi-quadratic substitution, RRT, or factoring into two quadratics"}},{"id":"r5","name":"≥ 5","values":{"c1":"Quintic and higher","c2":"✗ (Abel–Ruffini)","c3":"n","c4":"RRT + repeated division; numerical methods when no rational roots"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj9Table ("Relationships Between Roots and Coefficients"); converted from the table's own cells.
const fm_obj9Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Symmetric quantity","features":[{"id":"c1","name":"In terms of roots","type":"text"},{"id":"c2","name":"In terms of coefficients","type":"text"}],"items":[{"id":"r1","name":"Sum of roots","values":{"c1":"r₁ + r₂ + ⋯ + rₙ","c2":"−aₙ₋₁ ⁄ aₙ"}},{"id":"r2","name":"Sum of pairwise products","values":{"c1":"Σᵢ<ⱼ rᵢ rⱼ","c2":"aₙ₋₂ ⁄ aₙ"}},{"id":"r3","name":"Sum of triple products","values":{"c1":"Σᵢ<ⱼ<ₖ rᵢ rⱼ rₖ","c2":"−aₙ₋₃ ⁄ aₙ"}},{"id":"r4","name":"⋮ (alternating signs)","values":{"c1":"⋮","c2":"⋮"}},{"id":"r5","name":"Product of all roots","values":{"c1":"r₁ · r₂ ⋯ rₙ","c2":"(−1)ⁿ a₀ ⁄ aₙ"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Root Multiplicity"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Multiplicity","features":[{"id":"c1","name":"Name","type":"text"},{"id":"c2","name":"Graph behavior at the root","type":"text"}],"items":[{"id":"r1","name":"1","values":{"c1":"simple root","c2":"crosses the x-axis cleanly"}},{"id":"r2","name":"2","values":{"c1":"double root","c2":"touches the axis and turns back (local extremum)"}},{"id":"r3","name":"3","values":{"c1":"triple root","c2":"crosses with an inflection on the axis"}},{"id":"r4","name":"even k ≥ 2","values":{"c1":"(general)","c2":"touches and turns back; more flattening as k grows"}},{"id":"r5","name":"odd k ≥ 3","values":{"c1":"(general)","c2":"crosses with flattening; more flattening as k grows"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a polynomial equation", href: "/algebra/equations/methods/polynomial-equations", desc: "Factor out what you can, find a rational root, divide it out, repeat until quadratic.", level: "composite", here: "#10" },
    ] },
    { title: "More equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
      { skill: "Use the quadratic formula", href: "/algebra/equations/methods/quadratic-formula", desc: "Read off a, b, c and substitute; works for every quadratic, factorable or not.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/equations/polynomial')


const keyWords = [
  "polynomial equations",
  "solving polynomial equations",
  "fundamental theorem of algebra",
  "rational root theorem",
  "factor theorem",
  "cubic equations",
  "quartic equations",
  "Cardano's formula",
  "Abel-Ruffini theorem",
  "root multiplicity",
  "Vieta's formulas",
  "polynomial roots",
  "synthetic division",
  "degree of polynomial"
]

const linkStyle = 'color: inherit; text-decoration: underline;'


// ---------- TABLES ----------

// obj7 — aggregation (process/toolkit): the general practical toolkit
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Tool</th>
      <th style="${tableHeaders.aggregation}">Purpose</th>
      <th style="${tableHeaders.aggregation}">When applicable</th>
      <th style="${tableHeaders.aggregation}">Limit</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Rational Root Theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">enumerate candidate rational roots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integer (or rational) coefficients</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finds only rational roots</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Synthetic / polynomial division</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor out (x − r) and reduce degree by 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a confirmed root r is known</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">requires a root in advance</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/equations/quadratic" style="${linkStyle}">Quadratic formula</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve the quadratic quotient exactly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree has been reduced to 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">degree-2 only</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Numerical methods (Newton, bisection)</td>
      <td style="padding: 12px 15px; color: #34495e;">approximate real roots to any precision</td>
      <td style="padding: 12px 15px; color: #34495e;">algebraic tools have run out</td>
      <td style="padding: 12px 15px; color: #34495e;">approximate, not exact</td>
    </tr>
  </tbody>
</table>
`


// obj8 — aggregation (taxonomy): multiplicity → graph behavior
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Multiplicity</th>
      <th style="${tableHeaders.aggregation}">Name</th>
      <th style="${tableHeaders.aggregation}">Graph behavior at the root</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">simple root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">crosses the x-axis cleanly</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">double root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">touches the axis and turns back (local extremum)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">triple root</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">crosses with an inflection on the axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">even k ≥ 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(general)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">touches and turns back; more flattening as k grows</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">odd k ≥ 3</td>
      <td style="padding: 12px 15px; color: #34495e;">(general)</td>
      <td style="padding: 12px 15px; color: #34495e;">crosses with flattening; more flattening as k grows</td>
    </tr>
  </tbody>
</table>
`


// obj9 — aggregation (reference): generalized Vieta's formulas
const obj9Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Symmetric quantity</th>
      <th style="${tableHeaders.aggregation}">In terms of roots</th>
      <th style="${tableHeaders.aggregation}">In terms of coefficients</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of roots</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r₁ + r₂ + ⋯ + rₙ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−aₙ₋₁ ⁄ aₙ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of pairwise products</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σᵢ&lt;ⱼ rᵢ rⱼ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aₙ₋₂ ⁄ aₙ</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of triple products</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Σᵢ&lt;ⱼ&lt;ₖ rᵢ rⱼ rₖ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−aₙ₋₃ ⁄ aₙ</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">⋮  (alternating signs)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⋮</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">⋮</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Product of all roots</td>
      <td style="padding: 12px 15px; color: #34495e;">r₁ · r₂ ⋯ rₙ</td>
      <td style="padding: 12px 15px; color: #34495e;">(−1)ⁿ a₀ ⁄ aₙ</td>
    </tr>
  </tbody>
</table>
`


// obj10 — summary: solvability and primary technique by degree
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary} text-align: center;">Degree</th>
      <th style="${tableHeaders.summary}">Name</th>
      <th style="${tableHeaders.summary} text-align: center;">Closed-form formula?</th>
      <th style="${tableHeaders.summary} text-align: center;">Max real roots</th>
      <th style="${tableHeaders.summary}">Primary technique</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/equations/linear" style="${linkStyle}">Linear</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = −b ⁄ a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/algebra/equations/quadratic" style="${linkStyle}">Quadratic</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">quadratic formula / discriminant</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Cubic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓ (Cardano)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">RRT + division → quadratic in practice</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Quartic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓ (Ferrari)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bi-quadratic substitution, RRT, or factoring into two quadratics</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">≥ 5</td>
      <td style="padding: 12px 15px; color: #34495e;">Quintic and higher</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗ (Abel–Ruffini)</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">n</td>
      <td style="padding: 12px 15px; color: #34495e;">RRT + repeated division; numerical methods when no rational roots</td>
    </tr>
  </tbody>
</table>
`


// ---------- SECTIONS ----------

// const sectionsContent = {
//   obj0: {
//   title: `Key Terms`,
//   content: `
// ## Equation Structure

// - [Algebraic Equation](!/algebra/definitions#algebraic_equation) — built from variables, constants, and integer powers
// - [Degree of an Equation](!/algebra/definitions#degree_of_an_equation) — determines the maximum number of solutions
// - [Standard Form](!/algebra/definitions#standard_form) — $a_nx^n + \\cdots + a_1x + a_0 = 0$
// - [Coefficient](!/algebra/definitions#coefficient) — the leading coefficient $a_n$ must be nonzero

// ## Solutions

// - [Solution](!/algebra/definitions#solution) — also called a root of the polynomial
// - [Solution Set](!/algebra/definitions#solution_set) — at most $n$ roots in $\\mathbb{C}$ for degree $n$
// - [Equivalent Equations](!/algebra/definitions#equivalent_equations) — polynomial division preserves equivalence when dividing by a confirmed factor

// ## Formulas Used on This Page

// - [Vieta's Formulas (General)](!/algebra/formulas#vietas_cubic) — $r_1 + r_2 + r_3 = -a_{n-1}$, $r_1 r_2 r_3 = (-1)^n a_0$
// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },
//   obj1: {
//     title: `Definition and Degree`,
//     content: `A polynomial equation in one variable has the general form

// $$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$$

// where $a_n \\neq 0$ and $n$ is a positive integer. The integer $n$ is the degree of the equation, and $a_n$ is the leading coefficient. The coefficients $a_0, a_1, \\dots, a_n$ are typically real numbers, though the theory extends naturally to complex coefficients.

// [Linear equations](!/algebra/equations/linear) correspond to $n = 1$ and [quadratic equations](!/algebra/equations/quadratic) to $n = 2$. Both have complete, closed-form solutions and are treated on their own pages. This page addresses degree three and above, where new phenomena emerge: more roots, more intricate factorizations, and eventually the impossibility of a universal solving formula.

// The degree governs the maximum number of roots. A polynomial of degree $n$ has at most $n$ real roots, and when counted with multiplicity over the complex numbers, it has exactly $n$ roots. A cubic may have one or three real roots, a quartic may have zero, two, or four, and the possible counts depend on the specific coefficients involved.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `The Fundamental Theorem of Algebra`,
//     content: `The Fundamental Theorem of Algebra states that every polynomial of degree $n \\geq 1$ with complex coefficients has at least one root in $\\mathbb{C}$. Repeated application of this fact yields a stronger conclusion: every such polynomial has exactly $n$ roots in $\\mathbb{C}$ when counted with multiplicity.

// The consequence for factoring is immediate. A degree-$n$ polynomial $P(x)$ with leading coefficient $a_n$ decomposes completely as

// $$P(x) = a_n(x - r_1)(x - r_2) \\cdots (x - r_n)$$

// where $r_1, r_2, \\dots, r_n$ are the $n$ roots (not necessarily distinct). Over the complex numbers, every polynomial splits into linear factors. No irreducible quadratic or higher-degree factors remain.

// Over the real numbers, the picture is slightly different. Complex roots of a polynomial with real coefficients always appear in conjugate pairs: if $r = a + bi$ is a root, then $\\overline{r} = a - bi$ is also a root. Each conjugate pair combines into a quadratic factor $x^2 - 2ax + (a^2 + b^2)$ with real coefficients and negative discriminant. A real polynomial therefore factors into a product of linear factors (from real roots) and irreducible quadratic factors (from conjugate pairs).`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `The Factor Theorem and Remainder Theorem`,
//     content: `The Remainder Theorem connects evaluation and division: when a polynomial $P(x)$ is divided by the binomial $(x - r)$, the remainder equals $P(r)$. In symbols, $P(x) = (x - r)Q(x) + P(r)$, where $Q(x)$ is the quotient polynomial of degree one less than $P(x)$.

// The Factor Theorem is the special case where $P(r) = 0$. If substituting $r$ into $P(x)$ yields zero, then the remainder is zero, which means $(x - r)$ divides $P(x)$ evenly. Conversely, if $(x - r)$ is a factor, then $P(r) = 0$. Finding roots and finding factors are two expressions of the same problem.

// This connection creates a degree-reduction strategy. Once a root $r$ is identified — by inspection, by the rational root theorem, or by other means — dividing $P(x)$ by $(x - r)$ produces a quotient $Q(x)$ of degree $n - 1$. The roots of $Q(x)$ are the remaining roots of $P(x)$. Repeating the process reduces the degree one step at a time until the quotient is quadratic, at which point the quadratic formula finishes the job.

// [Polynomial division](!/algebra/polynomials/operations) can be carried out using long division or synthetic division. Synthetic division is faster but limited to divisors of the form $(x - r)$, which is exactly the form needed when factoring out a known root.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `The Rational Root Theorem`,
//     content: `The Rational Root Theorem narrows the search for rational roots of a polynomial with integer coefficients. It states: if $\\frac{p}{q}$ is a rational root in lowest terms, then $p$ divides the constant term $a_0$ and $q$ divides the leading coefficient $a_n$.

// This produces a finite, testable list of candidates. For the polynomial $2x^3 - 3x^2 - 8x + 12 = 0$, the constant term is $12$ and the leading coefficient is $2$. The divisors of $12$ are $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$, and the divisors of $2$ are $\\pm 1, \\pm 2$. The candidate rational roots are all fractions $\\frac{p}{q}$ formed from these:

// $$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$$

// Testing $x = 2$: $P(2) = 2(8) - 3(4) - 8(2) + 12 = 16 - 12 - 16 + 12 = 0$. So $x = 2$ is a root, $(x - 2)$ is a factor, and dividing reduces the cubic to a quadratic $2x^2 + x - 6 = 0$, which the quadratic formula or further factoring can handle.

// The theorem guarantees nothing about irrational or complex roots. A polynomial like $x^3 - 2 = 0$ has no rational roots at all — its only real root is $\\sqrt[3]{2}$. The rational root theorem is a sieve, not a guarantee, and when every candidate fails, other methods are needed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj5: {
//     title: `Solving Cubic Equations`,
//     content: `A cubic equation $ax^3 + bx^2 + cx + d = 0$ can be transformed into a reduced (depressed) cubic by eliminating the $x^2$ term. The substitution $x = t - \\frac{b}{3a}$ produces an equation of the form

// $$t^3 + pt + q = 0$$

// where $p$ and $q$ depend on the original coefficients. This depressed form is the starting point for Cardano's formula, which expresses the roots through cube roots and square roots of expressions involving $p$ and $q$.

// Cardano's formula yields all three roots, but its practical use is limited. The expressions under the radicals often involve nested roots that are difficult to simplify. Worse, when all three roots are real — the so-called casus irreducibilis — the formula necessarily passes through complex intermediate values to reach real answers. The formula is correct but computationally awkward.

// The practical approach to most cubics encountered in coursework begins with the rational root theorem. If a rational root exists, polynomial division reduces the cubic to a quadratic, and the remaining roots follow from the quadratic formula. When no rational root exists, numerical methods such as Newton's method or graphical estimation provide the real roots to any required precision.

// Every cubic with real coefficients has at least one real root. This is a consequence of the intermediate value theorem: a real cubic changes sign as $x$ ranges from $-\\infty$ to $+\\infty$, so it must cross zero somewhere.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj6: {
//     title: `Solving Quartic Equations`,
//     content: `A quartic equation $ax^4 + bx^3 + cx^2 + dx + e = 0$ is the highest degree for which a general closed-form solution in radicals exists. Ferrari's method, developed in the sixteenth century, reduces the quartic to a resolvent cubic. Solving the cubic provides a key quantity that splits the quartic into two quadratics, each solvable by the quadratic formula.

// The procedure works in full generality, but the algebra is heavy. Even for modest numerical examples, the resolvent cubic and the subsequent quadratic splitting produce expressions that are lengthy to simplify by hand. For this reason, Ferrari's method is more important as a theoretical milestone than as a practical tool.

// In practice, quartic equations that appear in coursework are usually structured to admit simpler approaches. Bi-quadratic equations $ax^4 + bx^2 + c = 0$ reduce directly to quadratics via the substitution $u = x^2$. Quartics with a rational root are handled by the rational root theorem and degree reduction. Quartics that factor into two quadratics — recognizable by grouping or by inspection — split without invoking the full Ferrari machinery.

// A quartic with real coefficients can have zero, two, or four real roots. Unlike cubics, a quartic is not guaranteed to have any real roots at all.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Degree Five and Beyond`,
//     content: `The Abel–Ruffini theorem, proved in the early nineteenth century, establishes that no formula composed of arithmetic operations and radicals can solve every polynomial equation of degree five or higher. This does not mean that specific quintic equations are unsolvable — many factor, many have rational roots, and many yield to substitution. It means that no single formula analogous to the quadratic formula exists that accepts five arbitrary coefficients and returns the roots.

// The impossibility is not a matter of insufficient ingenuity. Galois theory provides the precise criterion: a polynomial equation is solvable by radicals if and only if its Galois group is a solvable group. The symmetric group $S_n$ is solvable for $n \\leq 4$ and not solvable for $n \\geq 5$, which is why degree four is the last degree admitting a universal radical formula.

// For equations of any degree, the practical toolkit consists of the rational root theorem (to find and factor out rational roots), synthetic division (to reduce the degree step by step), and the quadratic formula (to handle the final quadratic quotient). When these algebraic tools run out — when no rational roots exist and no convenient factorization appears — numerical methods step in. Newton's method, the bisection method, and related algorithms approximate real roots to arbitrary precision, and these are the techniques actually used in computation for large-degree polynomials.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Root Multiplicity`,
//     content: `A root $r$ of the polynomial $P(x)$ has multiplicity $k$ if $(x - r)^k$ divides $P(x)$ but $(x - r)^{k+1}$ does not. A root of multiplicity $1$ is called a simple root, multiplicity $2$ a double root, multiplicity $3$ a triple root, and so on.

// The sum of all multiplicities across all roots equals the degree of the polynomial. The equation $x^3 - 3x^2 + 3x - 1 = 0$ factors as $(x - 1)^3 = 0$, so $x = 1$ is a triple root and the three roots (counted with multiplicity) are all equal to $1$.

// Multiplicity has both algebraic and geometric significance. Algebraically, it affects how the root behaves under perturbation: a simple root of $P(x) = 0$ moves smoothly when the coefficients change slightly, while a multiple root tends to split into several nearby roots. Geometrically, multiplicity determines how the graph of $y = P(x)$ interacts with the $x$-axis at the root. At a simple root, the graph crosses the axis cleanly. At a double root, the graph touches the axis and turns back without crossing — the root is a local extremum. At a triple root, the graph crosses the axis but flattens as it does so, producing an inflection point on the axis.

// The general pattern is: odd multiplicity means the graph crosses the axis, even multiplicity means it touches and reverses direction. Higher multiplicity in either case means greater flattening at the crossing or touching point.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Relationships Between Roots and Coefficients`,
//     content: `Vieta's formulas, introduced for the quadratic case on the [quadratic equations](!/algebra/equations/quadratic) page, extend to polynomials of any degree. For the monic polynomial $x^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$ with roots $r_1, r_2, \\dots, r_n$, the coefficients encode symmetric combinations of the roots:

// $$r_1 + r_2 + \\cdots + r_n = -a_{n-1}$$

// $$r_1 r_2 + r_1 r_3 + \\cdots + r_{n-1}r_n = a_{n-2}$$

// $$r_1 r_2 r_3 + \\cdots = -a_{n-3}$$

// continuing with alternating signs down to

// $$r_1 \\cdot r_2 \\cdots r_n = (-1)^n a_0$$

// Each formula equates a coefficient to an elementary symmetric polynomial in the roots. The first gives the sum of all roots, the second the sum of all pairwise products, the third the sum of all triple products, and the last the product of all roots.

// These relationships hold whether the roots are real or complex, rational or irrational. They allow certain questions about the roots to be answered without solving: the sum and product of the roots are readable directly from the coefficients. For a non-monic polynomial $a_n x^n + \\cdots + a_0 = 0$, dividing through by $a_n$ first converts it to monic form, or equivalently, each formula acquires $a_n$ in its denominator.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Summary by Degree`,
//     content: `The table below collects the picture by degree: what the polynomial is called, whether a closed-form formula in radicals exists, the maximum number of real roots, and the technique most commonly applied in practice. The Fundamental Theorem of Algebra guarantees that the roots exist over $\\mathbb{C}$ for every row; what changes across degrees is whether they can be reached by a finite formula in radicals.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },
// };

// Concept introduction (section 1, "Definition and Degree") — template E,
// widening. Running instance: 2x − 6 = 0, x² − 4 = 0, x³ − 3x = 0 (the demo
// frame's cubic), x³ + x = 0 and x⁴ − 5x² + 4 = 0. Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box, theorem box, five passages
// and the degree demo frame with its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciDegreeTable = ciTableOpen(['equation', 'highest power of x', 'real roots', 'how many']) +
  ciRow(['2x − 6 = 0', '1', '3', '1']) +
  ciRow(['x² − 4 = 0', '2', '−2, 2', '2'], { shade: true }) +
  ciRow(['x³ − 3x = 0', '3', '−√3, 0, √3', '3']) +
  ciRow(['x³ + x = 0', '3', '0', '1 — the other two are complex'], { shade: true }) +
  ciRow(['x⁴ − 5x² + 4 = 0', '4', '−2, −1, 1, 2', '4'], { last: true, color: '#2563EB', cols: [3] }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## Equation Structure

- [Algebraic Equation](!/algebra/definitions#algebraic_equation) — built from variables, constants, and integer powers
- [Degree of an Equation](!/algebra/definitions#degree_of_an_equation) — determines the maximum number of solutions
- [Standard Form](!/algebra/definitions#standard_form) — $a_nx^n + \\cdots + a_1x + a_0 = 0$
- [Coefficient](!/algebra/definitions#coefficient) — the leading coefficient $a_n$ must be nonzero

## Solutions

- [Solution](!/algebra/definitions#solution) — also called a root of the polynomial
- [Solution Set](!/algebra/definitions#solution_set) — at most $n$ roots in $\\mathbb{C}$ for degree $n$
- [Equivalent Equations](!/algebra/definitions#equivalent_equations) — polynomial division preserves equivalence when dividing by a confirmed factor

## Formulas Used on This Page

- [Vieta's Formulas (General)](!/algebra/formulas#vietas_formulas_general) — $r_1 + r_2 + \\cdots + r_n = -\\frac{a_{n-1}}{a_n}$, $r_1 r_2 \\cdots r_n = (-1)^n \\frac{a_0}{a_n}$
`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `Definition and Degree`,
    content: `A polynomial equation in one variable has the general form

@academic[formula_callout:Definition and Degree
$$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$$]@

where $a_n \\neq 0$ and $n$ is a positive integer. The integer $n$ is the degree of the equation, and $a_n$ is the leading coefficient. The coefficients $a_0, a_1, \\dots, a_n$ are typically real numbers, though the theory extends naturally to complex coefficients.

[Linear equations](!/algebra/equations/linear) correspond to $n = 1$ and [quadratic equations](!/algebra/equations/quadratic) to $n = 2$. Both have complete, closed-form solutions and are treated on their own pages. This page addresses degree three and above, where new phenomena emerge: more roots, more intricate factorizations, and eventually the impossibility of a universal solving formula.

The degree governs the maximum number of roots.

Counted with multiplicity, a cubic may have one or three real roots, a quartic may have zero, two, or four, and the possible counts depend on the specific coefficients involved.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `The Fundamental Theorem of Algebra`,
    content: `The Fundamental Theorem of Algebra states that every polynomial of degree $n \\geq 1$ with complex coefficients has at least one root in $\\mathbb{C}$. Repeated application of this fact yields a stronger conclusion: every such polynomial has exactly $n$ roots in $\\mathbb{C}$ when counted with multiplicity.

The consequence for factoring is immediate. A degree-$n$ polynomial $P(x)$ with leading coefficient $a_n$ decomposes completely as`,
  contentAfterRule2: `
where $r_1, r_2, \\dots, r_n$ are the $n$ roots (not necessarily distinct). Over the complex numbers, every polynomial splits into linear factors. No irreducible quadratic or higher-degree factors remain.

Over the real numbers, the picture is slightly different.

`,
  contentAfterRule2AfterRule3: `

Each conjugate pair combines into a quadratic factor $x^2 - 2ax + (a^2 + b^2)$ with real coefficients and negative discriminant. A real polynomial therefore factors into a product of linear factors (from real roots) and irreducible quadratic factors (from conjugate pairs).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `The Factor Theorem and Remainder Theorem`,
    content: ``,
  contentAfterRule4: `

`,
  contentAfterRule4AfterRule5: `

Finding roots and finding factors are two expressions of the same problem.

This connection creates a degree-reduction strategy. Once a root $r$ is identified — by inspection, by the rational root theorem, or by other means — dividing $P(x)$ by $(x - r)$ produces a quotient $Q(x)$ of degree $n - 1$. The roots of $Q(x)$ are the remaining roots of $P(x)$. Repeating the process reduces the degree one step at a time until the quotient is quadratic, at which point the quadratic formula finishes the job.

@academic[pitfall,aside:true,width:35%:Using the wrong sign of r
Dividing $x^3 + 2x^2 - 5x - 6$ by $(x + 1)$ with $r = 1$ gives the remainder $P(1) = -8$, so the factor seems to fail. Since $x + 1 = x - (-1)$, $r = -1$: the remainder is $P(-1) = 0$ and the quotient is $x^2 + x - 6$.
[Read more](!#pitfall-using-the-wrong-sign-of-r)]@

[Polynomial division](!/algebra/polynomials/operations) can be carried out using long division or synthetic division. The [polynomial calculator](!/algebra/calculators/polynomial) does both and shows every step. Synthetic division is faster but limited to divisors of the form $(x - r)$, which is exactly the form needed when factoring out a known root.

In synthetic division, the coefficients of $P(x)$ are written in a row and the number $r$ from the divisor $(x - r)$ is placed beside them. Each step multiplies by $r$ and adds the next coefficient. The last number produced is the remainder $P(r)$, so the same short table both tests a candidate and, when the remainder is zero, delivers the quotient.

@academic[punchline:Each root found peels off one factor, leaving a smaller polynomial that holds all the remaining roots.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `The Rational Root Theorem`,
    content: `The Rational Root Theorem narrows the search for rational roots of a polynomial with integer coefficients. It states: if $\\frac{p}{q}$ is a rational root in lowest terms, then $p$ divides the constant term $a_0$ and $q$ divides the leading coefficient $a_n$.

This produces a finite, testable list of candidates. For the polynomial $2x^3 - 3x^2 - 8x + 12 = 0$, the constant term is $12$ and the leading coefficient is $2$. The divisors of $12$ are $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$, and the divisors of $2$ are $\\pm 1, \\pm 2$. The candidate rational roots are all fractions $\\frac{p}{q}$ formed from these:

@academic[formula_callout:The Rational Root Theorem
$$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$$]@

@academic[pitfall,aside:true,width:35%:Swapping the roles of p and q
Building the list as divisors of $2$ over divisors of $12$ gives $\\pm 1, \\pm 2, \\pm \\frac{1}{2}, \\pm \\frac{1}{3}, \\dots, \\pm \\frac{1}{12}$, and the root $\\frac{3}{2}$ is missing. The numerator divides the constant term: $3$ divides $12$ and $2$ divides $2$, so $\\frac{3}{2}$ is a candidate.
[Read more](!#pitfall-swapping-the-roles-of-p-and-q)]@

Some of these fractions repeat values already on the list, such as $\\frac{2}{2} = 1$ and $\\frac{6}{2} = 3$, so each value is written only once, and sixteen candidates remain. Each one is tested by substitution, and the search can stop at the first candidate that gives zero, since one root is enough to begin reducing the degree.

Testing $x = 2$: $P(2) = 2(8) - 3(4) - 8(2) + 12 = 16 - 12 - 16 + 12 = 0$. So $x = 2$ is a root, $(x - 2)$ is a factor, and dividing reduces the cubic to a quadratic $2x^2 + x - 6 = 0$, which the quadratic formula or further factoring can handle.

@academic[pitfall,aside:true,width:35%:Dropping the root that was divided out
Solving only the quotient $2x^2 + x - 6 = 0$ gives $x = \\frac{3}{2}$ or $x = -2$, two roots for a cubic. The root found by testing stays in the answer: $x = 2$, $x = \\frac{3}{2}$ and $x = -2$.
[Read more](!#pitfall-dropping-the-root-that-was-divided-out)]@

Each division lowers the degree by one, so the work on this cubic ends with a quadratic. That quadratic is a new, smaller equation: its roots are the roots of the cubic that remain once the factor $(x - 2)$ has been taken out. Multiplying back, $(x - 2)(2x^2 + x - 6)$ returns the original polynomial.

The theorem guarantees nothing about irrational or complex roots. A polynomial like $x^3 - 2 = 0$ has no rational roots at all — its only real root is $\\sqrt[3]{2}$. The rational root theorem is a sieve, not a guarantee, and when every candidate fails, other methods are needed.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Solving Cubic Equations`,
    content: `A cubic equation $ax^3 + bx^2 + cx + d = 0$ can be transformed into a reduced (depressed) cubic by eliminating the $x^2$ term. The substitution $x = t - \\frac{b}{3a}$ produces an equation of the form

@academic[formula_callout:Solving Cubic Equations
$$t^3 + pt + q = 0$$]@

where $p$ and $q$ depend on the original coefficients. This depressed form is the starting point for Cardano's formula, which expresses the roots through cube roots and square roots of expressions involving $p$ and $q$.


Cardano's formula yields all three roots, but its practical use is limited. The expressions under the radicals often involve nested roots that are difficult to simplify. Worse, when all three roots are real — the so-called casus irreducibilis — the formula necessarily passes through complex intermediate values to reach real answers. The formula is correct but computationally awkward.

The practical approach to most cubics encountered in coursework begins with the rational root theorem. If a rational root exists, polynomial division reduces the cubic to a quadratic, and the remaining roots follow from the quadratic formula. When no rational root exists, numerical methods such as Newton's method or graphical estimation provide the real roots to any required precision.

`,
  contentAfterRule6: `

This is a consequence of the intermediate value theorem: a real cubic changes sign as $x$ ranges from $-\\infty$ to $+\\infty$, so it must cross zero somewhere.

To solve a specific polynomial equation with each step shown, use the [polynomial equation solver](!/algebra/calculators/equations/polynomial).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Solving Quartic Equations`,
    content: `A quartic equation $ax^4 + bx^3 + cx^2 + dx + e = 0$ is the highest degree for which a general closed-form solution in radicals exists. Ferrari's method, developed in the sixteenth century, reduces the quartic to a resolvent cubic. Solving the cubic provides a key quantity that splits the quartic into two quadratics, each solvable by the quadratic formula.

The procedure works in full generality, but the algebra is heavy. Even for modest numerical examples, the resolvent cubic and the subsequent quadratic splitting produce expressions that are lengthy to simplify by hand. For this reason, Ferrari's method is more important as a theoretical milestone than as a practical tool.

In practice, quartic equations that appear in coursework are usually structured to admit simpler approaches. Bi-quadratic equations $ax^4 + bx^2 + c = 0$ reduce directly to quadratics via the substitution $u = x^2$. Quartics with a rational root are handled by the rational root theorem and degree reduction. Quartics that factor into two quadratics — recognizable by grouping or by inspection — split without invoking the full Ferrari machinery.

@academic[pitfall,aside:true,width:35%:Taking only the positive square root
Back-substituting $u = 1$ and $u = 4$ in $x^4 - 5x^2 + 4 = 0$ as $x = 1$ and $x = 2$ gives only two roots. Each positive $u$ gives two values, $x = \\pm\\sqrt{u}$, so the roots are $x = \\pm 1$ and $x = \\pm 2$.
[Read more](!#pitfall-taking-only-the-positive-square-root)]@

With $u = x^2$, the quadratic in $u$ is solved first, and its solutions are values of $x^2$, not of $x$. Each one is then turned back into values of $x$ by solving $x^2 = u$. The sign of $u$ decides what that step yields: a negative $u$ yields no real $x$ at all, since no real square is negative.

Counted with multiplicity, a quartic with real coefficients can have zero, two, or four real roots. Unlike cubics, a quartic is not guaranteed to have any real roots at all.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Degree Five and Beyond`,
    content: `The Abel–Ruffini theorem, proved in the early nineteenth century, establishes that no formula composed of arithmetic operations and radicals can solve every polynomial equation of degree five or higher. This does not mean that specific quintic equations are unsolvable — many factor, many have rational roots, and many yield to substitution. It means that no single formula analogous to the quadratic formula exists that accepts five arbitrary coefficients and returns the roots.


The impossibility is not a matter of insufficient ingenuity. Galois theory provides the precise criterion: a polynomial equation is solvable by radicals if and only if its Galois group is a solvable group. The symmetric group $S_n$ is solvable for $n \\leq 4$ and not solvable for $n \\geq 5$, which is why degree four is the last degree admitting a universal radical formula.

For equations of any degree, the practical toolkit consists of the rational root theorem (to find and factor out rational roots), synthetic division (to reduce the degree step by step), and the quadratic formula (to handle the final quadratic quotient). When these algebraic tools run out — when no rational roots exist and no convenient factorization appears — numerical methods step in. Newton's method, the bisection method, and related algorithms approximate real roots to arbitrary precision, and these are the techniques actually used in computation for large-degree polynomials.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Root Multiplicity`,
    content: `A root $r$ of the polynomial $P(x)$ has multiplicity $k$ if $(x - r)^k$ divides $P(x)$ but $(x - r)^{k+1}$ does not. A root of multiplicity $1$ is called a simple root, multiplicity $2$ a double root, multiplicity $3$ a triple root, and so on.

`,
  contentAfterRule7: `

The equation $x^3 - 3x^2 + 3x - 1 = 0$ factors as $(x - 1)^3 = 0$, so $x = 1$ is a triple root and the three roots (counted with multiplicity) are all equal to $1$.

Multiplicity has both algebraic and geometric significance. Algebraically, it affects how the root behaves under perturbation: a simple root of $P(x) = 0$ moves smoothly when the coefficients change slightly, while a multiple root tends to split into several nearby roots. Geometrically, multiplicity determines how the graph of $y = P(x)$ interacts with the $x$-axis at the root. At a simple root, the graph crosses the axis cleanly. At a double root, the graph touches the axis and turns back without crossing — the root is a local extremum. At a triple root, the graph crosses the axis but flattens as it does so, producing an inflection point on the axis.

The general pattern is: odd multiplicity means the graph crosses the axis, even multiplicity means it touches and reverses direction. Higher multiplicity in either case means greater flattening at the crossing or touching point.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Relationships Between Roots and Coefficients`,
    content: `Vieta's formulas, introduced for the quadratic case on the [quadratic equations](!/algebra/equations/quadratic) page, extend to polynomials of any degree.`,
  contentAfterRule1: `
@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

For the monic polynomial $x^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$ with roots $r_1, r_2, \\dots, r_n$, the coefficients encode symmetric combinations of the roots:

@academic[formula_callout:Relationships Between Roots and Coefficients
$$r_1 + r_2 + \\cdots + r_n = -a_{n-1}$$]@

@academic[formula_callout:Relationships Between Roots and Coefficients
$$r_1 r_2 + r_1 r_3 + \\cdots + r_{n-1}r_n = a_{n-2}$$]@

@academic[formula_callout:Relationships Between Roots and Coefficients
$$r_1 r_2 r_3 + \\cdots = -a_{n-3}$$]@

continuing with alternating signs down to

@academic[formula_callout:Relationships Between Roots and Coefficients
$$r_1 \\cdot r_2 \\cdots r_n = (-1)^n a_0$$]@

@academic[pitfall,aside:true,width:35%:Dropping the sign in the product of roots
Reading the product of the roots of $2x^3 - 3x^2 - 8x + 12 = 0$ as $\\frac{12}{2} = 6$ drops the alternating sign. For degree $3$ the product is $(-1)^3 \\cdot \\frac{12}{2} = -6$, and indeed $(-2) \\cdot \\frac{3}{2} \\cdot 2 = -6$.
[Read more](!#pitfall-dropping-the-sign-in-the-product-of-roots)]@

Each formula equates a coefficient to an elementary symmetric polynomial in the roots. The first gives the sum of all roots, the second the sum of all pairwise products, the third the sum of all triple products, and the last the product of all roots.

These relationships hold whether the roots are real or complex, rational or irrational. They allow certain questions about the roots to be answered without solving: the sum and product of the roots are readable directly from the coefficients. For a non-monic polynomial $a_n x^n + \\cdots + a_0 = 0$, dividing through by $a_n$ first converts it to monic form, or equivalently, each formula acquires $a_n$ in its denominator.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Summary by Degree`,
    content: `The table below collects the picture by degree: what the polynomial is called, whether a closed-form formula in radicals exists, the maximum number of real roots, and the technique most commonly applied in practice. The Fundamental Theorem of Algebra guarantees that the roots exist over $\\mathbb{C}$ for every row; what changes across degrees is whether they can be reached by a finite formula in radicals.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page in one table. Each row gives the formula's name with a line on where it comes from and a link to its section, the statement itself, and what it says in words.

The first rows describe the equation itself: its general form, and the complete factorization that the fundamental theorem of algebra guarantees over the complex numbers. The depressed cubic follows, the reduced form that Cardano's method starts from. The remaining rows are Vieta's formulas, which tie the roots to the coefficients, first for any leading coefficient and then for a monic polynomial.`,
    before: ``,
    after: `Together the rows let a polynomial be read in both directions. The coefficients give the sum and the product of the roots without solving anything, and known roots rebuild the polynomial through its factorization.`,
    link: '',
  },
  obj11: {
    title: `Common Pitfalls`,
    content: `Five mistakes come up again and again when polynomial equations are solved by hand. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Four of the five slips end with fewer roots than the equation has: a factor is rejected because of the wrong sign of $r$, a list of candidates misses a root, a root that was divided out is forgotten, or the negative square roots are dropped. A count catches them: an equation of degree $n$ has at most $n$ roots, and when the working finds fewer, it is worth asking where the others went. The fifth slip, the sign in the product of roots, is caught by building a small polynomial from known roots and comparing.`,
    link: '',
  },
};



const introContent = {
  id: 'intro',
  title: `Higher-Degree Equations and the Limits of Exact Solutions`,
  content: `Beyond degree two, polynomial equations grow rapidly in complexity. A cubic can have three real roots, a quartic four, and the pattern continues — the degree sets the ceiling on the number of solutions. Closed-form solutions exist for cubics and quartics, but they are unwieldy, and at degree five a hard theoretical barrier appears: no general formula in radicals can solve every polynomial equation of degree five or higher. What remains universal is the Fundamental Theorem of Algebra, which guarantees that the roots exist even when no formula can produce them, and a collection of techniques — the factor theorem, the rational root theorem, synthetic division — that reduce the problem piece by piece.`,
};



// FAQ pass 2026-10-31: kept the three existing questions. Added a quartic
// with no real roots (figure card under "Solving Quartic Equations"; the
// odd-degree real root is already asked on complex-numbers/equations-
// polynomials), Cardano reaching a real root through imaginary numbers (fact
// box and casus irreducibilis sentence under "Solving Cubic Equations") and
// how a double root reacts to a small change in the coefficients (one
// sentence under "Root Multiplicity"). Rational root, factor theorem and
// Vieta questions left to polynomials/rules and polynomials/roots.
const faqQuestions = {
  obj1: {
    question: "Does Abel–Ruffini mean fifth-degree equations cannot be solved?",
    answer: "No, and this is the usual misreading. Plenty of quintics are solvable: many factor, many have rational roots, many yield to substitution. What the theorem rules out is a single formula in arithmetic and radicals that takes five arbitrary coefficients and returns the roots. Many individual equations, such as $x^5 - 32 = 0$, are solvable in radicals; but no universal formula exists, and some specific equations, such as $x^5 - x - 1 = 0$, have no solution in radicals at all.",
    sectionId: "7"
  },
  obj2: {
    question: "How does root multiplicity show up on the graph?",
    answer: "Parity decides. At odd multiplicity the graph crosses the axis; at even multiplicity it touches and turns back without crossing, making the root a local extremum. Higher multiplicity flattens the curve near the root either way, so a triple root crosses but flattens into an inflection point sitting on the axis.",
    sectionId: "8"
  },
  obj3: {
    question: "If there is no formula for high degrees, how are these equations actually solved?",
    answer: "By reduction, then approximation. The rational root theorem finds any rational roots, synthetic division factors them out and drops the degree, and the quadratic formula finishes whatever quadratic remains. When no rational root exists and nothing factors, numerical methods take over: Newton's method and bisection approximate the real roots to any precision required.",
    sectionId: "7"
  },
  obj4: {
    question: "Can a quartic equation have no real roots?",
    answer: "Yes. $x^4 + 1 = 0$ has none, since $x^4$ is never negative for real $x$; its four roots are two complex conjugate pairs. Counted with multiplicity, a real quartic has zero, two or four real roots: with $u = x^2$, $x^4 - 5x^2 + 4 = 0$ gives four, $\\pm 1$ and $\\pm 2$, and $x^4 - 2x^2 - 3 = 0$ gives two, $\\pm\\sqrt{3}$. A cubic is different: it always crosses the axis at least once.",
    sectionId: "6"
  },
  obj5: {
    question: "How can Cardano's formula reach a real root through imaginary numbers?",
    answer: "Because the imaginary parts cancel. For $x^3 - 15x - 4 = 0$ the formula gives $\\sqrt[3]{2 + 11i} + \\sqrt[3]{2 - 11i}$, and since $(2 \\pm i)^3 = 2 \\pm 11i$, the two cube roots are $2 + i$ and $2 - i$, whose sum is the real root $4$. Bombelli worked this out in 1572. When all three roots of a cubic are real, the casus irreducibilis, this detour through complex values cannot be avoided.",
    sectionId: "5"
  },
  obj6: {
    question: "What happens to a double root when the coefficients change slightly?",
    answer: "It splits into two nearby roots, which may be real or complex, whereas a simple root only shifts a little. The equation $(x - 1)^2 = 0$ has the double root $1$; changing the right side to $10^{-6}$ gives the two roots $0.999$ and $1.001$, and changing it to $-10^{-6}$ gives $1 \\pm 0.001i$. A change of one millionth in a coefficient moves the roots by a thousandth.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Polynomial Equations",
    "description": "Master polynomial equations: Fundamental Theorem of Algebra, Factor and Rational Root Theorems, solving cubics and quartics, Abel-Ruffini impossibility for degree 5+, root multiplicity, and Vieta's formulas.",
    "url": "https://www.learnmathclass.com/algebra/equations/polynomial",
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
      "name": "Polynomial Equations"
    },
    "teaches": [
      "Polynomial degree and root count",
      "Fundamental Theorem of Algebra",
      "Factor Theorem and Remainder Theorem",
      "Rational Root Theorem",
      "Solving cubic and quartic equations",
      "Abel-Ruffini impossibility theorem",
      "Root multiplicity and graph behavior"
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
        "name": "Polynomial Equations",
        "item": "https://www.learnmathclass.com/algebra/equations/polynomial"
      }
    ]
  },
}


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const crQuarticConj = {
    kind: 'roots',
    svgTitle: 'The four roots of z^4 + 1 = 0: two conjugate pairs',
    roots: [
      { arg: 45, label: '(1 + i)/√2' }, { arg: 135, label: '(−1 + i)/√2' },
      { arg: 225, label: '(−1 − i)/√2' }, { arg: 315, label: '(1 − i)/√2' },
    ],
    captionLines: ['z⁴ + 1 = 0 has no real root, but exactly 4 complex roots —', 'one per degree, 90° apart on the unit circle, in two conjugate pairs'],
  };
  const fpRationalRoots = { kind: 'pieces', svgTitle: '2x^3 - 3x^2 - 8x + 12: of 16 rational candidates, only -2, 3/2 and 2 are roots', xRange: [-3, 3.5], yRange: [-6, 18], yStep: 2,
    pieces: [{ fn: (x) => 2 * x ** 3 - 3 * x * x - 8 * x + 12, from: -3, to: 3.5, ends: [null, null], color: 'f' }],
    points: [{ x: -2, y: 0 }, { x: 1.5, y: 0 }, { x: 2, y: 0 }],
    notes: [{ x: -2.9, y: 17, text: 'candidates ±1, ±2, ±3, ±4, ±6, ±12, ±1/2, ±3/2', pos: 'e' }, { x: 0.4, y: 9, text: 'roots: −2, 3/2, 2', pos: 'e', color: 'r' }],
    caption: 'P(x) = 2x³ − 3x² − 8x + 12: three of sixteen candidates are roots' };
  const fpQuarticRoots = { kind: 'pieces', svgTitle: 'Three quartics with four, two and no real roots', xRange: [-2.6, 2.6], yRange: [-5, 6],
    pieces: [
      { fn: (x) => x ** 4 - 5 * x * x + 4, from: -2.6, to: 2.6, ends: [null, null], color: 'f' },
      { fn: (x) => x ** 4 - 2 * x * x - 3, from: -2.6, to: 2.6, ends: [null, null], color: 'g' },
      { fn: (x) => x ** 4 + 1, from: -2.6, to: 2.6, ends: [null, null], color: 'r' },
    ],
    points: [{ x: -2, y: 0 }, { x: -1, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: -Math.sqrt(3), y: 0 }, { x: Math.sqrt(3), y: 0 }],
    notes: [{ x: -2.55, y: -4.6, text: 'x⁴ − 5x² + 4: four roots', pos: 'e', color: 'f' }, { x: 0.2, y: -4.6, text: 'x⁴ − 2x² − 3: two roots', pos: 'e', color: 'g' },
      { x: -1.25, y: 5.3, text: 'x⁴ + 1: none', pos: 'e', color: 'r' }],
    caption: 'A quartic can have four, two or no real roots' };

  const conceptIntroFigures = {
    degreeTable: ciDegreeTable,
  };

  const demoUnits = {
    degree: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-three'],
      caption: 'x&#179; &#8722; 3x = 0: degree 3, three real roots',
      text: 'The degree of the equation is the highest power present, and it caps the number of crossings with the level line: this cubic reaches its cap of three. A quadratic could show at most two, a linear equation exactly one. Raise the degree and count how many crossings become possible on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    multiplicity: demoUnitFrame({
      svg: equationVisualizerDiagrams['cubic-one'],
      caption: 'x&#179; = 0: one root of multiplicity three',
      text: 'The curve flattens against the axis at the origin and passes through without the usual crossing angle: the root x = 0 appears three times in the factorisation x &#183; x &#183; x, and the flattening is what a triple root looks like. A double root would touch and turn back instead. Compare the touch of x&#178; = 0 with this crossing on the',
      href: '/algebra/visual-tools/equation',
      linkText: 'equation visual explorer',
    }),
    conjugatePairs: demoUnitFrame({
      svg: renderComplexRoots(crQuarticConj),
      caption: 'Degree 4, four roots, two conjugate pairs',
      text: 'z&#8308; + 1 = 0 has real coefficients but no real root, since z&#8308; is never negative for real z. In &#8450; it has exactly four roots, one per degree, as the theorem promises. They sit in mirror pairs across the real axis, (1 + i)/&#8730;2 with (1 &#8722; i)/&#8730;2 and (&#8722;1 + i)/&#8730;2 with (&#8722;1 &#8722; i)/&#8730;2: each pair multiplies out to a real quadratic factor, here x&#178; &#8722; &#8730;2x + 1 and x&#178; + &#8730;2x + 1.',
    }),
    rationalRoots: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRationalRoots),
      caption: 'Candidates versus roots',
      text: 'The section\'s cubic 2x&#179; &#8722; 3x&#178; &#8722; 8x + 12. The theorem lists sixteen possible rational roots; the graph crosses the axis at only three of them, &#8722;2, 3/2 and 2. Testing the list by substitution finds x = 2 first; dividing out (x &#8722; 2) leaves 2x&#178; + x &#8722; 6 = (2x &#8722; 3)(x + 2), which gives the other two.',
    }),
    quarticRoots: demoUnitFrame({
      svg: renderFunctionPlotV4(fpQuarticRoots),
      caption: 'Four, two or no real roots',
      text: 'Three bi-quadratics, each solved by u = x&#178;. x&#8308; &#8722; 5x&#178; + 4 gives u = 1 or 4, so x = &#177;1, &#177;2: four real roots. x&#8308; &#8722; 2x&#178; &#8722; 3 gives u = 3 or &#8722;1, and only u = 3 yields real x = &#177;&#8730;3: two real roots. x&#8308; + 1 never reaches 0: no real roots at all, unlike a cubic, which always crosses the axis at least once.',
    }),
  };

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj11 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-the-wrong-sign-of-r', name: `Using the wrong sign of r`, errorAt: 0,
        what: `The divisor is written as $(x + a)$, and the number $a$ is used as $r$ in synthetic division or in the Remainder Theorem, although both are stated for a divisor of the form $(x - r)$.`,
        wrong: [`To divide $P(x) = x^3 + 2x^2 - 5x - 6$ by $(x + 1)$, synthetic division is run with $r = 1$. The coefficients $1, 2, -5, -6$ become $1, 3, -2, -8$, so the remainder is $-8$ and $(x + 1)$ is rejected as a factor.`],
        right: [`$x + 1 = x - (-1)$, so $r = -1$. The coefficients become $1, 1, -6, 0$: the remainder is $0$ and the quotient is $x^2 + x - 6 = (x + 3)(x - 2)$.`, `$$x^3 + 2x^2 - 5x - 6 = (x + 1)(x + 3)(x - 2)$$`, `The roots are $x = -1$, $x = -3$ and $x = 2$.`],
        why: `The plus sign in the divisor is copied as it is written, but the theorems subtract $r$, and $x + 1$ is $x$ minus the number $-1$.`,
        check: `Set the divisor equal to zero. $x + 1 = 0$ gives $x = -1$, the number that belongs in the division. The wrong remainder is a clue too: $-8$ is $P(1) = 1 + 2 - 5 - 6$, which tests the factor $(x - 1)$, not $(x + 1)$.` },
      { id: 'swapping-the-roles-of-p-and-q', name: `Swapping the roles of p and q`, errorAt: 0,
        what: `The Rational Root Theorem pairs two lists of divisors, one from the constant term and one from the leading coefficient. The lists are put the wrong way round, so the candidates are built as divisors of $a_n$ over divisors of $a_0$.`,
        wrong: [`For $2x^3 - 3x^2 - 8x + 12 = 0$, divisors of $2$ over divisors of $12$ give
$$\\pm 1, \\pm 2, \\pm \\frac{1}{2}, \\pm \\frac{1}{3},$$
$$\\pm \\frac{2}{3}, \\pm \\frac{1}{4}, \\pm \\frac{1}{6}, \\pm \\frac{1}{12}$$`, `Testing this list finds $x = 2$ and $x = -2$, but the third root is not on it.`],
        right: [`The numerator $p$ divides the constant term $12$, and the denominator $q$ divides the leading coefficient $2$.`, `$$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$$`, `This list contains all three roots: $x = -2$, $x = \\frac{3}{2}$ and $x = 2$.`],
        why: `Both coefficients are split into divisors in exactly the same way, and nothing in that arithmetic shows which list belongs on top.`,
        check: `Try the recipe on a polynomial whose roots are known. $(x - 2)(x - 3) = x^2 - 5x + 6$ has the roots $2$ and $3$, which divide the constant term $6$. The swapped recipe would allow only $\\pm 1, \\pm \\frac{1}{2}, \\pm \\frac{1}{3}, \\pm \\frac{1}{6}$ and miss both.` },
      { id: 'dropping-the-root-that-was-divided-out', name: `Dropping the root that was divided out`, errorAt: 3,
        what: `Once a root has been found and divided out, the work moves on to the quotient. The roots of the quotient are given as the answer, and the root that started the reduction is left behind.`,
        wrong: [`$$2x^3 - 3x^2 - 8x + 12 = (x - 2)(2x^2 + x - 6)$$`, `$$2x^2 + x - 6 = (2x - 3)(x + 2) = 0$$`, `$$\\implies x = \\frac{3}{2} \\text{ or } x = -2$$`, `The answer is given as $x = \\frac{3}{2}$ or $x = -2$.`],
        right: [`$$2x^3 - 3x^2 - 8x + 12 = (x - 2)(2x^2 + x - 6)$$`, `$$2x^2 + x - 6 = (2x - 3)(x + 2) = 0$$`, `$$\\implies x = \\frac{3}{2} \\text{ or } x = -2$$`, `The cubic is the product of all three factors.`, `$$(x - 2)(2x - 3)(x + 2) = 0$$`, `$$\\implies x = 2, \\; x = \\frac{3}{2} \\text{ or } x = -2$$`],
        why: `The quadratic quotient looks like a complete new problem, and solving it feels like the last step. The first root was found by testing rather than by solving, so it never appears in the final line of working.`,
        check: `Count the roots against the degree. Each factor $(x - r)$ removed by division accounts for one root, and the quotient holds the rest; here one division and two roots of the quotient make the three that a cubic has. Substituting confirms it: $P(2) = 16 - 12 - 16 + 12 = 0$.` },
      { id: 'taking-only-the-positive-square-root', name: `Taking only the positive square root`, errorAt: 3,
        what: `In a bi-quadratic equation, the substitution $u = x^2$ gives a quadratic in $u$. Its solutions are turned back into values of $x$ with the positive square root only, and half of the roots are lost.`,
        wrong: [`$$x^4 - 5x^2 + 4 = 0$$`, `$$\\implies u^2 - 5u + 4 = (u - 1)(u - 4) = 0$$`, `$$\\implies u = 1 \\text{ or } u = 4$$`, `$$x = \\sqrt{1} = 1 \\text{ or } x = \\sqrt{4} = 2$$`],
        right: [`$$x^4 - 5x^2 + 4 = 0$$`, `$$\\implies u^2 - 5u + 4 = (u - 1)(u - 4) = 0$$`, `$$\\implies u = 1 \\text{ or } u = 4$$`, `Each value of $u$ is a value of $x^2$, and $x^2 = u$ has two solutions when $u > 0$.`, `$$x^2 = 1 \\implies x = \\pm 1$$
$$x^2 = 4 \\implies x = \\pm 2$$`, `The quartic has four real roots: $-2$, $-1$, $1$ and $2$.`],
        why: `$\\sqrt{4} = 2$ is correct as the value of the square root, and the step from $x^2 = 4$ to $x = \\sqrt{4}$ looks like the same operation. But solving $x^2 = 4$ asks for every number whose square is $4$, and there are two.`,
        check: `A bi-quadratic has only even powers of $x$, so $x$ and $-x$ always give the same value; the opposite of every root is a root too. Substituting $x = -1$ gives $1 - 5 + 4 = 0$.` },
      { id: 'dropping-the-sign-in-the-product-of-roots', name: `Dropping the sign in the product of roots`, errorAt: 0,
        what: `Vieta's formulas carry alternating signs: the product of the roots is $(-1)^n \\frac{a_0}{a_n}$ and the sum is $-\\frac{a_{n-1}}{a_n}$. The sign factor is dropped and the product is read straight from the coefficients as $\\frac{a_0}{a_n}$.`,
        wrong: [`For $2x^3 - 3x^2 - 8x + 12 = 0$, the product of the roots is taken as $\\frac{12}{2} = 6$.`],
        right: [`The degree is $n = 3$, so
$$r_1 r_2 r_3 = (-1)^3 \\cdot \\frac{12}{2} = -6$$`, `The roots $-2$, $\\frac{3}{2}$ and $2$ confirm it: $(-2) \\cdot \\frac{3}{2} \\cdot 2 = -6$. Their sum is $-\\frac{-3}{2} = \\frac{3}{2}$, and indeed $-2 + \\frac{3}{2} + 2 = \\frac{3}{2}$.`],
        why: `For a quadratic, the product of the roots is $\\frac{c}{a}$ with no visible sign, because $(-1)^2 = 1$. The habit carries over to odd degrees, where the sign factor is $-1$.`,
        check: `Build a cubic from simple roots and compare. $(x - 1)(x - 2)(x - 3) = x^3 - 6x^2 + 11x - 6$ has roots with product $6$, while its constant term is $-6$.` },
    ],
  };

  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Formula', kind: 'name' },
      { key: 'formula', label: 'Statement', kind: 'formula' },
      { key: 'says', label: 'What it says' },
    ],
    rows: [
      { name: 'General form', formula: '$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$', says: 'the degree is the highest power with a nonzero coefficient',
        sub: 'Every polynomial equation can be written this way, as [definition and degree](!#1) shows.' },
      { name: 'Complete factorization', formula: '$P(x) = a_n(x - r_1)(x - r_2) \\cdots (x - r_n)$', says: 'a degree-$n$ polynomial has exactly $n$ complex roots, counted with multiplicity',
        sub: 'The consequence of [the fundamental theorem of algebra](!#2).' },
      { name: 'Depressed cubic', formula: '$t^3 + pt + q = 0$', says: 'the cubic with its squared term removed',
        sub: 'The substitution $x = t - \\frac{b}{3a}$ in [solving cubic equations](!#5) leads here, the starting point for Cardano.' },
      { name: 'Sum of the roots', formula: '$\\displaystyle r_1 + r_2 + \\cdots + r_n = -\\frac{a_{n-1}}{a_n}$', says: 'read off the two leading coefficients',
        sub: "Vieta's formulas for any degree, from [roots and coefficients](!#9)." },
      { name: 'Product of the roots', formula: '$\\displaystyle r_1 r_2 \\cdots r_n = (-1)^n \\frac{a_0}{a_n}$', says: 'read off the constant and leading coefficients',
        sub: 'The other end of the same list of formulas in [roots and coefficients](!#9).' },
      { name: 'Monic: sum of roots', formula: '$r_1 + r_2 + \\cdots + r_n = -a_{n-1}$', says: 'for leading coefficient $1$',
        sub: 'With $a_n = 1$, each coefficient is a symmetric combination of the roots ([roots and coefficients](!#9)).' },
      { name: 'Monic: pairs and triples', formula: '$r_1 r_2 + r_1 r_3 + \\cdots + r_{n-1}r_n = a_{n-2}$, $r_1 r_2 r_3 + \\cdots = -a_{n-3}$', says: 'products of two roots, then of three, with alternating signs',
        sub: 'The pattern continues down the coefficients.' },
      { name: 'Monic: product of roots', formula: '$r_1 \\cdot r_2 \\cdots r_n = (-1)^n a_0$', says: 'the constant term, with sign $(-1)^n$',
        sub: 'The last formula of the list.' },
    ],
  };

  const rationalRootSearchSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$2x^3 - 3x^2 - 8x + 12 = 0$',
      rows: [
        { step: 'List the divisors of the constant term $a_0$', example: '$\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$' },
        { step: 'List the divisors of the leading coefficient $a_n$', example: '$\\pm 1, \\pm 2$' },
        { step: 'Form the candidates $\\frac{p}{q}$, each value once', example: '$\\pm 1, \\pm 2, \\pm 3, \\pm 4,$ $\\pm 6, \\pm 12, \\pm \\frac{1}{2}, \\pm \\frac{3}{2}$' },
        { step: 'Test candidates by substitution until one gives zero', example: '$P(2) = 16 - 12 - 16 + 12 = 0$' },
        { step: 'Divide by the factor to lower the degree', example: '$(x - 2)(2x^2 + x - 6) = 0$' },
      ],
    },
  };

   return {
  props: {
    pageTheorems,
    rationalRootSearchSteps,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj7Table,
    obj8Table,
    obj9Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Polynomial Equations: Roots, Theorems & Methods | Learn Math Class",
      description: "Master polynomial equations: Fundamental Theorem of Algebra, Factor and Rational Root Theorems, solving cubics and quartics, Abel-Ruffini impossibility for degree 5+, root multiplicity, and Vieta's formulas.",
      keywords: keyWords.join(", "),
      url: "/algebra/equations/polynomial",
      name: "Polynomial Equations"
    },
  }
}
   }
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function PolynomialEquationsPage({ pageTheorems,  rationalRootSearchSteps, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  obj7Table,
  obj8Table,
  obj9Table,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template E (widening).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A linear equation has one root and a quadratic up to two, each found by a formula.`,
        content: [
          `$2x - 6 = 0$ gives $x = 3$; $x^2 - 4 = 0$ gives $x = \\pm 2$. The pattern suggests that the higher the power of $x$, the more roots become possible.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Raising the highest power of x raises the ceiling on the number of roots — though an equation need not reach it.`,
        content: [
          ciTable('degreeTable'),
          `$x^3 - 3x = 0$ reaches three real roots, while $x^3 + x = x(x^2 + 1) = 0$ has only one: the factor $x^2 + 1$ never vanishes for real $x$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **polynomial equation** in one variable is an equation $a_n x^n + \\cdots + a_1 x + a_0 = 0$ with $a_n \\neq 0$; the highest power $n$ is its [degree](!/algebra/definitions#degree_of_an_equation).`,
        formula: [
          `A polynomial equation in one variable has the general form`,
          `@academic[formula_callout:Definition and Degree
$$a_nx^n + a_{n-1}x^{n-1} + \\cdots + a_1x + a_0 = 0$$]@`,
          `where $a_n \\neq 0$ and $n$ is a positive integer. The integer $n$ is the degree of the equation, and $a_n$ is the leading coefficient. The coefficients $a_0, a_1, \\dots, a_n$ are typically real numbers, though the theory extends naturally to complex coefficients.`,
        ],
        footer: `So $x^3 - 3x = 0$ is a polynomial equation of degree $3$, and $x^4 - 5x^2 + 4 = 0$ one of degree $4$.`,
      },
      {
        id: 'kind',
        lead: `The degree caps the number of roots: at most n real roots, and exactly n when complex roots are counted with multiplicity.`,
        content: [
          `The degree governs the maximum number of roots.`,
          `A polynomial of degree $n$ has at most $n$ real roots, and when counted with multiplicity over the complex numbers, it has exactly $n$ roots.`,
          `Counted with multiplicity, a cubic may have one or three real roots, a quartic may have zero, two, or four, and the possible counts depend on the specific coefficients involved.`,
          <div key={'unit-degree'} dangerouslySetInnerHTML={{ __html: demoUnits.degree }} />,
          `The theorems below say how many roots exist over the complex numbers; the picture shows the real ones.`,
        ],
      },
      {
        id: 'survives',
        lead: `Nothing is lost: linear and quadratic equations are the first two members of the family.`,
        content: [
          `[Linear equations](!/algebra/equations/linear) correspond to $n = 1$ and [quadratic equations](!/algebra/equations/quadratic) to $n = 2$. Both have complete, closed-form solutions and are treated on their own pages. This page addresses degree three and above, where new phenomena emerge: more roots, more intricate factorizations, and eventually the impossibility of a universal solving formula.`,
        ],
      },
      {
        id: 'caveat',
        lead: `What is lost: from degree five on, no general formula exists.`,
        content: `Cubic and quartic equations still have formulas, but they are long and rarely used by hand. For degree five and higher no formula in radicals can exist at all, as [degree five and beyond](!/algebra/equations/polynomial#7) explains.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the fundamental theorem of algebra, the factor and remainder theorems, the rational root theorem, solving cubics and quartics, degree five and beyond, root multiplicity, and the relationships between roots and coefficients.`,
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
          <Theorem key={'thm-at-most-n-roots'} id="at-most-n-roots" data={pageTheorems} components={THEOREM_COMPONENTS} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2,
          <Theorem key={'thm-conjugate-root'} id="conjugate-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule2AfterRule3,
          <div key={'unit-conjugatePairs'} dangerouslySetInnerHTML={{ __html: demoUnits.conjugatePairs }} />,
          `Real roots appear on the real axis; every non-real root brings its conjugate with it.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-remainder-theorem'} id="remainder-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule4,
          <Theorem key={'thm-factor-theorem'} id="factor-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule4AfterRule5,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <div key={'unit-rationalRoots'} dangerouslySetInnerHTML={{ __html: demoUnits.rationalRoots }} />,
          `The theorem shortens the search but never guarantees that any candidate is a root.`,
          <DiagramFrame key={'obj4-procedure'} id="rational-root-search-steps" title="The search on one cubic"
            source="/algebra/equations/polynomial" related={false}
            before={"The cubic of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={rationalRootSearchSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-odd-degree-real-root'} id="odd-degree-real-root" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule6,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-quarticRoots'} dangerouslySetInnerHTML={{ __html: demoUnits.quarticRoots }} />,
          `Real roots of a quartic come in even numbers when counted with multiplicity: four, two or none.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-polynomial-degree-five-beyond-matrix'}
            id="polynomial-degree-five-beyond-matrix"
            title="Degree Five and Beyond"
            source="/algebra/equations/polynomial"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:From degree five on, no formula in radicals covers every equation, yet every root exists and can be computed to any precision.]@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-factorization-with-multiplicities'} id="factorization-with-multiplicities" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule7,
          <DiagramFrame
            key={'feature-matrix-polynomial-root-multiplicity-matrix'}
            id="polynomial-root-multiplicity-matrix"
            title="Root Multiplicity"
            source="/algebra/equations/polynomial"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
                  <div key={'unit-multiplicity'} dangerouslySetInnerHTML={{ __html: demoUnits.multiplicity }} />,
          `Counted with multiplicity, the roots always add up to the degree.`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-vieta'} id="vieta" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-polynomial-relationships-between-roots-coefficients-matrix'}
            id="polynomial-relationships-between-roots-coefficients-matrix"
            title="Relationships Between Roots and Coefficients"
            source="/algebra/equations/polynomial"
            related={false}
          >
            <FeatureMatrix data={fm_obj9Table} />
          </DiagramFrame>,
          `@academic[punchline:A polynomial's coefficients already hold the sum and the product of its roots, so both are known before any root is found.]@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'feature-matrix-polynomial-summary-degree-matrix'}
            id="polynomial-summary-degree-matrix"
            title="Summary by Degree"
            source="/algebra/equations/polynomial"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a polynomial equation](!/algebra/equations/methods/polynomial-equations) →@`,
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
            id="polynomial-equation-formula-summary"
            title="Polynomial equation formulas"
            source="/algebra/equations/polynomial"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'obj11-mistakes'}
            id="polynomial-equation-pitfalls"
            title="Common pitfalls in polynomial equations"
            source="/algebra/equations/polynomial"
            after={sectionsContent.obj11.after}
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
        title:`Polynomial Equations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Polynomial Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents
     sections={genericSections}
     showSecondaryNav={true}
     secondaryNavMode="siblings"
     secondaryNavTitle="More in this Section"
   />
   <LessonLinks url="/algebra/equations/polynomial" />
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