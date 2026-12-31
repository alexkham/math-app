import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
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
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import completeTheSquareDiagrams from '@/app/components/algebra/visualizers/equations/completeTheSquareDiagrams'
import polynomialMultiplicationDiagrams from '@/app/components/algebra/visualizers/polynomials/polynomialMultiplicationDiagrams'
import identityDiagrams from '@/app/components/algebra/identities/identityDiagrams'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DecisionBox from '@/app/components/infographics/DecisionMaker/DecisionBox'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to factor polynomials. The page covers the greatest common factor, grouping, trinomials in the simple and general case, difference of squares, perfect square trinomials, sum and difference of cubes and higher-degree polynomials, then gives an overall factoring strategy and explains irreducible polynomials.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">x&#178; &#8722; 5x + 6</text><line x1="40" y1="27" x2="40" y2="34" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="37,34 43,34 40,38" fill="#185FA5"/><text x="40" y="48" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">(x &#8722; 2)(x &#8722; 3)</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.2" fill="#185FA5" text-anchor="middle">GCF, grouping, trinomials</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Factoring Decision Tree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Situation","features":[{"id":"c1","name":"Technique to try","type":"text"},{"id":"c2","name":"Example","type":"text"}],"items":[{"id":"r1","name":"Any polynomial (first move)","values":{"c1":"extract the GCF","c2":"6x³ + 9x² − 3x → 3x(2x² + 3x − 1)"}},{"id":"r2","name":"Two terms","values":{"c1":"difference of squares; sum or difference of cubes","c2":"9x² − 16 → (3x + 4)(3x − 4)"}},{"id":"r3","name":"Three terms, leading coeff 1","values":{"c1":"simple trinomial: find m, n with m·n = c, m + n = b","c2":"x² + 7x + 12 → (x + 3)(x + 4)"}},{"id":"r4","name":"Three terms, leading coeff ≠ 1","values":{"c1":"AC method: split middle term, then group","c2":"6x² + 11x + 4 → (3x + 4)(2x + 1)"}},{"id":"r5","name":"Four or more terms","values":{"c1":"factoring by grouping (rearrange if needed)","c2":"x³ + 2x² + 3x + 6 → (x² + 3)(x + 2)"}},{"id":"r6","name":"Higher degree, only even powers","values":{"c1":"substitute u = x²; factor in u; substitute back","c2":"x⁴ + 5x² + 6 → (x² + 2)(x² + 3)"}},{"id":"r7","name":"Higher degree, known root r","values":{"c1":"divide by (x − r); factor the quotient further","c2":"P(2) = 0 → P(x) = (x − 2) · Q(x)"}},{"id":"r8","name":"After any step","values":{"c1":"re-inspect every factor; verify by re-expansion","c2":"x⁴ − 16 = (x² + 4)(x² − 4) → (x² + 4)(x + 2)(x − 2)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj12Table ("Common Mistakes"); converted from the table's own cells.
const fm_obj12Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Why it goes wrong","type":"text"},{"id":"c2","name":"Correct approach","type":"text"}],"items":[{"id":"r1","name":"Skipping the GCF","values":{"c1":"factoring 3x³ − 12x without first pulling 3x; misses or mangles the rest","c2":"extract GCF first → 3x(x + 2)(x − 2)"}},{"id":"r2","name":"Wrong signs in trinomial","values":{"c1":"x² − 5x + 6 = (x + 2)(x − 3) gives middle term −x, not −5x","c2":"match sign rules (m·n = c, m + n = b); verify by expanding"}},{"id":"r3","name":"Factoring a sum of squares","values":{"c1":"writing a² + b² = (a + b)(a − b) gives a² − b²","c2":"a² + b² is irreducible over ℝ (factors only over ℂ)"}},{"id":"r4","name":"Wrong middle-term sign in cubes","values":{"c1":"writing a³ + b³ = (a + b)(a² + ab + b²) (should be −ab)","c2":"SOAP: Same / Opposite / Always Positive"}},{"id":"r5","name":"Stopping too early","values":{"c1":"x⁴ − 16 = (x² + 4)(x² − 4); leaves a hidden diff. of squares","c2":"re-inspect every factor for further decomposition"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Sum and Difference of Cubes"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Pattern","features":[{"id":"c1","name":"Original form","type":"text"},{"id":"c2","name":"Factored form","type":"text"},{"id":"c3","name":"How to spot it","type":"text"}],"items":[{"id":"r1","name":"Difference of squares","values":{"c1":"a² − b²","c2":"(a + b)(a − b)","c3":"two terms, both perfect squares, joined by a minus sign"}},{"id":"r2","name":"Sum of squares","values":{"c1":"a² + b²","c2":"irreducible over ℝ; (a + bi)(a − bi) over ℂ","c3":"two terms, both perfect squares, joined by a plus sign"}},{"id":"r3","name":"Perfect square trinomial (+)","values":{"c1":"a² + 2ab + b²","c2":"(a + b)²","c3":"first & last terms are perfect squares; middle = +2 · √first · √last"}},{"id":"r4","name":"Perfect square trinomial (−)","values":{"c1":"a² − 2ab + b²","c2":"(a − b)²","c3":"same as above with middle = −2 · √first · √last"}},{"id":"r5","name":"Sum of cubes","values":{"c1":"a³ + b³","c2":"(a + b)(a² − ab + b²)","c3":"two terms, both perfect cubes, joined by a plus (SOAP signs)"}},{"id":"r6","name":"Difference of cubes","values":{"c1":"a³ − b³","c2":"(a − b)(a² + ab + b²)","c3":"two terms, both perfect cubes, joined by a minus (SOAP signs)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Factoring Trinomials — Simple Case"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Sign of c","features":[{"id":"c1","name":"Sign of b","type":"text"},{"id":"c2","name":"Signs of m and n","type":"text"},{"id":"c3","name":"Example","type":"text"}],"items":[{"id":"r1","name":"c > 0","values":{"c1":"b > 0","c2":"both positive","c3":"x² + 7x + 12 = (x + 3)(x + 4)"}},{"id":"r2","name":"c > 0","values":{"c1":"b < 0","c2":"both negative","c3":"x² − 9x + 20 = (x − 4)(x − 5)"}},{"id":"r3","name":"c < 0","values":{"c1":"b > 0","c2":"opposite signs; the positive one has the larger absolute value","c3":"x² + 2x − 15 = (x + 5)(x − 3)"}},{"id":"r4","name":"c < 0","values":{"c1":"b < 0","c2":"opposite signs; the negative one has the larger absolute value","c3":"x² − 2x − 15 = (x − 5)(x + 3)"}}]};



// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Factor out the greatest common factor", href: "/algebra/polynomials/methods/factor-gcf", desc: "Pull the largest common number and the lowest common powers out of every term.", level: "composite", here: "#2" },
      { skill: "Factor by grouping", href: "/algebra/polynomials/methods/factor-by-grouping", desc: "Four terms: pair them, factor each pair, then factor out the common bracket.", level: "composite", here: "#3" },
      { skill: "Factor a trinomial", href: "/algebra/polynomials/methods/factor-trinomials", desc: "Find two numbers by product and sum; the ac method when the leading coefficient is not 1.", level: "composite", here: "#4" },
      { skill: "Factor a difference of squares", href: "/algebra/polynomials/methods/difference-of-squares", desc: "Spot $a^2 - b^2$ and write $(a - b)(a + b)$; repeat while squares remain.", level: "composite", here: "#6" },
      { skill: "Factor a sum or difference of cubes", href: "/algebra/polynomials/methods/sum-difference-of-cubes", desc: "Spot $a^3 \\pm b^3$ and use the matching formula; the quadratic factor never factors further.", level: "composite", here: "#8" },
      { skill: "Choose the right factoring method", href: "/algebra/polynomials/methods/which-factoring-method", desc: "A decision tree: GCF first, then count the terms and look for the pattern.", level: "strategy", here: "#10" },
    ] },
    { title: "More polynomial methods", items: [
      { skill: "Use the rational root test", href: "/algebra/polynomials/methods/rational-root-test", desc: "List ±(factors of the constant)/(factors of the leading coefficient), then test them.", level: "composite" },
    ] },
    { title: "Equation methods", items: [
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
      { skill: "Complete the square", href: "/algebra/equations/methods/completing-the-square", desc: "Turn $x^2 + bx$ into a perfect square to solve a quadratic or find its vertex.", level: "composite" },
    ] },
    { title: "Limit methods", items: [
      { skill: "Evaluate a limit by factoring", href: "/calculus/limits/methods/factoring-limits", desc: "A $\\frac{0}{0}$ form with polynomials: factor, cancel the vanishing factor, substitute.", level: "composite" },
      { skill: "Find and remove a removable discontinuity", href: "/calculus/limits/methods/removable-discontinuities", desc: "A hole: the limit exists but $f(a)$ is missing or wrong. Cancel, find the limit, redefine.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/polynomials/methods", label: "All polynomial methods" },
};

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/polynomials/factoring')
const keyWords = [
  "factoring polynomials",
  "factor polynomial",
  "factoring techniques",
  "greatest common factor GCF",
  "factoring by grouping",
  "factor trinomials",
  "difference of squares",
  "perfect square trinomial",
  "sum of cubes",
  "difference of cubes",
  "AC method factoring",
  "factor quadratic",
  "irreducible polynomial",
  "factoring strategy",
  "how to factor polynomials"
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

  // obj4 — aggregation: sign rules for simple trinomial x² + bx + c
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign of c</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Sign of b</th>
      <th style="${tableHeaders.aggregation}">Signs of m and n</th>
      <th style="${tableHeaders.aggregation}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">c &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both positive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> + 7x + 12 = (x + 3)(x + 4)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">c &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">b &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both negative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> − 9x + 20 = (x − 4)(x − 5)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">c &lt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">b &gt; 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">opposite signs; the positive one has the larger absolute value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> + 2x − 15 = (x + 5)(x − 3)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">c &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">b &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">opposite signs; the negative one has the larger absolute value</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>2</sup> − 2x − 15 = (x − 5)(x + 3)</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: named factoring patterns reference card
  // Different attributes from Operations obj4 (recognition test instead of plain expansion)
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Pattern</th>
      <th style="${tableHeaders.aggregation}">Original form</th>
      <th style="${tableHeaders.aggregation}">Factored form</th>
      <th style="${tableHeaders.aggregation}">How to spot it</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Difference of squares</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> − b<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)(a − b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two terms, both perfect squares, joined by a minus sign</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of squares</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> + b<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">irreducible over ℝ; &nbsp;(a + bi)(a − bi) over ℂ</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two terms, both perfect squares, joined by a plus sign</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Perfect square trinomial &nbsp;(+)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> + 2ab + b<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">first &amp; last terms are perfect squares; middle = +2 · √first · √last</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Perfect square trinomial &nbsp;(−)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> − 2ab + b<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a − b)<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as above with middle = −2 · √first · √last</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sum of cubes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>3</sup> + b<sup>3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two terms, both perfect cubes, joined by a plus &nbsp;(SOAP signs)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Difference of cubes</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>3</sup> − b<sup>3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>)</td>
      <td style="padding: 12px 15px; color: #34495e;">two terms, both perfect cubes, joined by a minus &nbsp;(SOAP signs)</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: common factoring mistakes
  const obj12Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Why it goes wrong</th>
      <th style="${tableHeaders.aggregation}">Correct approach</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Skipping the GCF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factoring 3x<sup>3</sup> − 12x without first pulling 3x; misses or mangles the rest</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extract GCF first &nbsp;→&nbsp; 3x(x + 2)(x − 2)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Wrong signs in trinomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> − 5x + 6 = (x + 2)(x − 3) gives middle term −x, not −5x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">match sign rules (m·n = c, m + n = b); verify by expanding</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Factoring a sum of squares</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">writing a<sup>2</sup> + b<sup>2</sup> = (a + b)(a − b) gives a<sup>2</sup> − b<sup>2</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>2</sup> + b<sup>2</sup> is irreducible over ℝ &nbsp;(factors only over ℂ)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Wrong middle-term sign in cubes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">writing a<sup>3</sup> + b<sup>3</sup> = (a + b)(a<sup>2</sup> + ab + b<sup>2</sup>) &nbsp;(should be −ab)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">SOAP: Same / Opposite / Always Positive</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Stopping too early</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>4</sup> − 16 = (x<sup>2</sup> + 4)(x<sup>2</sup> − 4); leaves a hidden diff. of squares</td>
      <td style="padding: 12px 15px; color: #34495e;">re-inspect every factor for further decomposition</td>
    </tr>
  </tbody>
</table>
`

  // obj13 — summary: capstone strategy by term count
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Situation</th>
      <th style="${tableHeaders.summary}">Technique to try</th>
      <th style="${tableHeaders.summary}">Example</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Any polynomial &nbsp;(first move)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">extract the GCF</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">6x<sup>3</sup> + 9x<sup>2</sup> − 3x &nbsp;→&nbsp; 3x(2x<sup>2</sup> + 3x − 1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Two terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">difference of squares; sum or difference of cubes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">9x<sup>2</sup> − 16 &nbsp;→&nbsp; (3x + 4)(3x − 4)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Three terms, leading coeff 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">simple trinomial: find m, n with m·n = c, m + n = b</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>2</sup> + 7x + 12 &nbsp;→&nbsp; (x + 3)(x + 4)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Three terms, leading coeff ≠ 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">AC method: split middle term, then group</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">6x<sup>2</sup> + 11x + 4 &nbsp;→&nbsp; (3x + 4)(2x + 1)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Four or more terms</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factoring by grouping &nbsp;(rearrange if needed)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>3</sup> + 2x<sup>2</sup> + 3x + 6 &nbsp;→&nbsp; (x<sup>2</sup> + 3)(x + 2)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Higher degree, only even powers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitute u = x<sup>2</sup>; factor in u; substitute back</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>4</sup> + 5x<sup>2</sup> + 6 &nbsp;→&nbsp; (x<sup>2</sup> + 2)(x<sup>2</sup> + 3)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Higher degree, known root r</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">divide by (x − r); factor the quotient further</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(2) = 0 &nbsp;→&nbsp; P(x) = (x − 2) · Q(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">After any step</td>
      <td style="padding: 12px 15px; color: #34495e;">re-inspect every factor; verify by re-expansion</td>
      <td style="padding: 12px 15px; color: #34495e;">x<sup>4</sup> − 16 = (x<sup>2</sup> + 4)(x<sup>2</sup> − 4) &nbsp;→&nbsp; (x<sup>2</sup> + 4)(x + 2)(x − 2)</td>
    </tr>
  </tbody>
</table>
`

//     const sectionsContent={

    
    
// obj0: {
//   title: `Key Terms`,
//   content: `
// ## Core Concepts
 
// - [Factoring](!/algebra/definitions#factoring) — writing a polynomial as a product of lower-degree factors
// - [Greatest Common Factor (GCF)](!/algebra/definitions#greatest_common_factor_(gcf)) — the largest expression dividing every term
// - [Irreducible Polynomial](!/algebra/definitions#irreducible_polynomial) — cannot be factored further over a given number system
 
// ## Named Patterns
 
// - [Difference of Squares](!/algebra/definitions#difference_of_squares) — $a^2 - b^2 = (a+b)(a-b)$
// - [Perfect Square Trinomial](!/algebra/definitions#perfect_square_trinomial) — $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$
// - [Sum and Difference of Cubes](!/algebra/definitions#sum_and_difference_of_cubes) — $a^3 \\pm b^3$
 
// ## Supporting Concepts
 
// - [Root (of a Polynomial)](!/algebra/definitions#root_(of_a_polynomial)) — each factor $(x-r)$ reveals a root at $x = r$
// - [Trinomial](!/algebra/definitions#trinomial) — three-term polynomials are the most common factoring targets
// - [Factor Theorem](!/algebra/definitions#factor_theorem) — $P(c) = 0$ confirms $(x-c)$ is a factor

// ## Formulas Used on This Page

// - [Difference of Squares](!/algebra/formulas#difference_of_squares) — $a^2 - b^2 = (a + b)(a - b)$
// - [Trinomial Factoring Pattern](!/algebra/formulas#trinomial_factoring_pattern) — $x^2 + (a + b)x + ab = (x + a)(x + b)$
// - [Sum of Cubes](!/algebra/formulas#sum_of_cubes) — $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$
// - [Difference of Cubes](!/algebra/formulas#difference_of_cubes) — $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
// - [General Difference of Even Powers](!/algebra/formulas#general_difference_even_powers) — $x^{2n} - a^{2n} = (x^n - a^n)(x^n + a^n)$
// - [General Difference of Powers (odd n)](!/algebra/formulas#general_difference_odd) — $x^n - a^n = (x - a)(x^{n-1} + ax^{n-2} + \\cdots + a^{n-1})$
// - [General Sum of Powers (odd n)](!/algebra/formulas#general_sum_odd) — $x^n + a^n = (x + a)(x^{n-1} - ax^{n-2} + \\cdots + a^{n-1})$

// `,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
// `,
//   link: '',
// },
 

//     obj1: {
//   title: `What is Factoring?`,
//   content: `To factor a polynomial means to write it as a product of two or more polynomials of lower degree. The original polynomial and its factored form are equivalent expressions — they produce the same value for every input — but the factored form reveals structure that the expanded form conceals.

// Consider $x^2 + 5x + 6$. Written this way, the polynomial is a sum of three terms. Factored as $(x + 2)(x + 3)$, the same expression becomes a product of two linear factors, making it immediately clear that the polynomial equals zero when $x = -2$ or $x = -3$. This connection between factors and [roots](!/algebra/polynomials/roots) is one of the main reasons factoring matters.

// A polynomial is fully factored when none of its factors can be broken down further. The expression $2x(x^2 - 9)$ is not fully factored because $x^2 - 9$ splits into $(x + 3)(x - 3)$. The complete factorization is $2x(x + 3)(x - 3)$.

// What counts as "fully factored" depends on the number system in play. Over the integers, $x^2 + 1$ cannot be factored — no pair of integer-coefficient linear factors multiplies to give $x^2 + 1$. Over the reals, it remains irreducible for the same reason. Over the [complex numbers](!/complex-numbers), however, $x^2 + 1 = (x + i)(x - i)$, and every polynomial of degree $n$ factors into exactly $n$ linear factors.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj2: {
//   title: `Greatest Common Factor (GCF)`,
//   content: `The first step in any factoring problem is to check whether all terms share a common factor. The greatest common factor is the largest expression — including both numerical and variable parts — that divides evenly into every term of the polynomial.

// For $6x^3 + 9x^2 - 3x$, each term is divisible by $3x$. Factoring it out gives $3x(2x^2 + 3x - 1)$. The original three-term polynomial now appears as a product of a monomial and a simpler trinomial.

// When variables carry different exponents, the GCF takes the lowest power present across all terms. In $4x^2y + 8xy^2$, the numerical GCF is $4$, the lowest power of $x$ is $x^1$, and the lowest power of $y$ is $y^1$, so the GCF is $4xy$. Factoring yields $4xy(x + 2y)$.

// Extracting the GCF should become automatic — it simplifies the remaining expression and often makes subsequent factoring steps far more manageable. A polynomial like $2x^3 + 8x^2 + 8x$ looks like a difficult cubic until the GCF of $2x$ is removed, leaving $2x(x^2 + 4x + 4)$, which is a recognizable perfect square trinomial: $2x(x + 2)^2$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
  

//     obj3: {
//   title: `Factoring by Grouping`,
//   content: `When a polynomial has four or more terms and no single GCF spans all of them, grouping offers a path forward. The idea is to split the polynomial into pairs of terms, factor each pair separately, and then look for a common binomial factor across the groups.

// Take $x^3 + 2x^2 + 3x + 6$. Grouping the first two terms and the last two gives $(x^3 + 2x^2) + (3x + 6)$. Factoring each group produces $x^2(x + 2) + 3(x + 2)$. The binomial $(x + 2)$ now appears in both pieces, so it factors out: $(x^2 + 3)(x + 2)$.

// The method depends on the right grouping — and the original order of terms does not always produce one that works. Rearranging may be necessary. For $ax + by + ay + bx$, the natural left-to-right pairing yields $(ax + by) + (ay + bx)$, which leads nowhere useful. Rearranging to $ax + bx + ay + by$ and grouping as $(ax + bx) + (ay + by)$ gives $x(a + b) + y(a + b) = (x + y)(a + b)$.

// Grouping also plays a role inside other techniques. The AC method for factoring trinomials with a leading coefficient other than $1$ rewrites the middle term as two terms, creating a four-term polynomial that is then factored by grouping.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj4: {
//   title: `Factoring Trinomials — Simple Case`,
//   content: `A trinomial of the form $x^2 + bx + c$ has a leading coefficient of $1$, which makes the factoring process straightforward. The goal is to find two numbers $m$ and $n$ such that $m \\cdot n = c$ and $m + n = b$. If such a pair exists, the trinomial factors as $(x + m)(x + n)$.

// For $x^2 + 7x + 12$, the task is to find two numbers that multiply to $12$ and add to $7$. The pair $3$ and $4$ satisfies both conditions: $3 \\cdot 4 = 12$ and $3 + 4 = 7$. So $x^2 + 7x + 12 = (x + 3)(x + 4)$.

// The signs of $b$ and $c$ guide the search. When $c$ is positive and $b$ is positive, both numbers are positive. When $c$ is positive and $b$ is negative, both numbers are negative — for instance, $x^2 - 9x + 20 = (x - 4)(x - 5)$ since $(-4)(-5) = 20$ and $(-4) + (-5) = -9$. When $c$ is negative, the two numbers have opposite signs: $x^2 + 2x - 15 = (x + 5)(x - 3)$ because $5 \\cdot (-3) = -15$ and $5 + (-3) = 2$.

// Not every trinomial of this form factors over the integers. The polynomial $x^2 + x + 1$ requires two integers that multiply to $1$ and add to $1$ — no such pair exists. The discriminant $b^2 - 4c$ determines factorability: when it is a perfect square, the trinomial factors over the integers.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


//     obj5: {
//   title: `Factoring Trinomials — General Case`,
//   content: `When the leading coefficient is not $1$, the trinomial takes the form $ax^2 + bx + c$ and requires a more systematic approach. The AC method handles this by converting the problem into a grouping problem.

// Multiply $a$ and $c$ to get the product $ac$. Then find two numbers $m$ and $n$ such that $m \\cdot n = ac$ and $m + n = b$. Use these numbers to split the middle term into two terms, creating a four-term polynomial that can be factored by grouping.

// For $6x^2 + 11x + 4$, compute $ac = 6 \\cdot 4 = 24$. The pair $3$ and $8$ satisfies $3 \\cdot 8 = 24$ and $3 + 8 = 11$. Rewrite the middle term: $6x^2 + 3x + 8x + 4$. Group and factor: $3x(2x + 1) + 4(2x + 1) = (3x + 4)(2x + 1)$.

// The order in which the split terms are written does not affect the final result. Writing $6x^2 + 8x + 3x + 4$ instead leads to $2x(3x + 4) + 1(3x + 4) = (2x + 1)(3x + 4)$ — the same factors in a different order.

// As with the simple case, the discriminant $b^2 - 4ac$ determines whether the trinomial factors over the integers. When $b^2 - 4ac$ is negative, the polynomial has no real [roots](!/algebra/polynomials/roots) and is irreducible over the reals.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj6: {
//   title: `Difference of Squares`,
//   content: `The identity $a^2 - b^2 = (a + b)(a - b)$ is one of the most frequently used factoring patterns. It applies whenever a polynomial consists of two perfect square terms separated by subtraction.

// Recognizing perfect squares is the key skill. The term $9x^2$ is $(3x)^2$, the term $16$ is $4^2$, and the term $x^4$ is $(x^2)^2$. So $9x^2 - 16 = (3x + 4)(3x - 4)$, and $x^4 - 1 = (x^2 + 1)(x^2 - 1) = (x^2 + 1)(x + 1)(x - 1)$ after factoring the second factor further.

// The pattern extends to less obvious cases. The expression $x^2 - 5$ is a difference of squares if reals are permitted: $x^2 - (\\sqrt{5})^2 = (x + \\sqrt{5})(x - \\sqrt{5})$. Over the integers alone, $x^2 - 5$ does not factor.

// The sum of squares $a^2 + b^2$ has no factorization over the real numbers. No real values of $m$ and $n$ satisfy $(a + m)(a + n) = a^2 + b^2$. Over the [complex numbers](!/complex-numbers), however, the factorization exists: $a^2 + b^2 = (a + bi)(a - bi)$, using the fact that $i^2 = -1$.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj7: {
//   title: `Perfect Square Trinomials`,
//   content: `Two closely related patterns arise when a binomial is squared:

// $$a^2 + 2ab + b^2 = (a + b)^2$$

// $$a^2 - 2ab + b^2 = (a - b)^2$$

// The test for a perfect square trinomial has three parts: the first term must be a perfect square, the last term must be a perfect square, and the middle term must equal twice the product of their square roots. If all three conditions hold, the trinomial is the square of a binomial.

// For $x^2 + 10x + 25$, the first term is $x^2$, the last is $5^2$, and the middle term $10x = 2 \\cdot x \\cdot 5$. All conditions are met, so $x^2 + 10x + 25 = (x + 5)^2$.

// For $4x^2 - 12x + 9$, the first term is $(2x)^2$, the last is $3^2$, and the middle term $12x = 2 \\cdot 2x \\cdot 3$. The subtraction sign carries through: $4x^2 - 12x + 9 = (2x - 3)^2$.

// A common error is assuming any trinomial with perfect square first and last terms must be a perfect square trinomial. The expression $x^2 + 7x + 9$ has $x^2$ and $3^2$ at the ends, but the middle term $7x$ does not equal $2 \\cdot x \\cdot 3 = 6x$. This trinomial is not a perfect square.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

//     obj8: {
//   title: `Sum and Difference of Cubes`,
//   content: `Two factoring identities handle cubic terms:

// $$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$

// $$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$

// Each factors a two-term cubic into a linear factor and a quadratic factor. The linear factor shares the same sign as the original expression. The quadratic factor follows the pattern: square the first term, take the opposite sign for the product term, then square the last term. The mnemonic SOAP — Same, Opposite, Always Positive — captures the sign sequence.

// For $x^3 + 8$, recognize $8 = 2^3$. The sum of cubes formula gives $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$. The linear factor $(x + 2)$ takes the same sign as the original sum. The quadratic factor has a negative middle term (opposite) and a positive constant (always positive).

// For $27x^3 - 1$, recognize $27x^3 = (3x)^3$ and $1 = 1^3$. The difference of cubes formula gives $(3x - 1)(9x^2 + 3x + 1)$. The linear factor takes the minus sign (same as the original difference), the middle term is positive (opposite), and the constant remains positive.

// The quadratic factors $a^2 - ab + b^2$ and $a^2 + ab + b^2$ that arise from these formulas are irreducible over the reals. Their discriminants are $-3b^2$ and $-3b^2$ respectively — both negative — so neither factors further into real linear terms.

// The three named patterns introduced across this and the preceding sections — difference of squares, perfect square trinomials, and sum and difference of cubes — together form the most heavily used factoring identities. The reference card below collects them in one place along with the recognition cue for each.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


    

//     obj9: {
//   title: `Factoring Higher-Degree Polynomials`,
//   content: `Polynomials of degree four and above often yield to the same techniques used on quadratics and cubics, provided the right structure is recognized.

// A common pattern is the quadratic in disguise. The polynomial $x^4 + 5x^2 + 6$ contains only even powers of $x$, which means substituting $u = x^2$ transforms it into $u^2 + 5u + 6$. This factors as $(u + 2)(u + 3)$, and substituting back gives $(x^2 + 2)(x^2 + 3)$. Neither quadratic factor has real [roots](!/algebra/polynomials/roots), so the factorization is complete over the reals.

// Repeated application of earlier techniques handles layered structures. The polynomial $x^4 - 16$ is a difference of squares: $(x^2 + 4)(x^2 - 4)$. The second factor is itself a difference of squares: $(x^2 + 4)(x + 2)(x - 2)$. The first factor $x^2 + 4$ is irreducible over the reals, so the process stops here.

// Known roots provide another entry point. If $r$ is a root of a polynomial $P(x)$, then $(x - r)$ is a factor, and polynomial [division](!/algebra/polynomials/operations) produces the remaining quotient. For instance, if direct substitution shows that $P(2) = 0$, then $(x - 2)$ divides $P(x)$ evenly, and the quotient can be factored further using any applicable technique.

// The [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) guarantees that every polynomial of degree $n$ has exactly $n$ roots over the [complex numbers](!/complex-numbers), counted with multiplicity. This means complete factorization into linear factors is always possible in that setting.`,
//   before: ``,
//   after: ``,
//   link: '',
// },


   
//     obj10: {
//   title: `Factoring Strategy`,
//   content: `With multiple techniques available, a systematic approach prevents wasted effort and missed factors.

// The first move is always to extract the greatest common factor. Even when a GCF seems small — a single factor of $2$ or a lone $x$ — removing it simplifies everything that follows. Skipping this step is the most common source of incomplete factorizations.

// Next, count the terms. A two-term polynomial calls for checking special patterns: difference of squares, sum or difference of cubes. A three-term polynomial is a candidate for trinomial factoring — simple case if the leading coefficient is $1$, the AC method otherwise. A polynomial with four or more terms suggests grouping.

// After each factoring step, examine every factor to determine whether it can be broken down further. The expression $x^4 - 81$ factors as $(x^2 + 9)(x^2 - 9)$, but stopping here misses the difference of squares hiding in the second factor: $(x^2 + 9)(x + 3)(x - 3)$.

// The final check is verification. Multiplying the factors back together must reproduce the original polynomial. This catches sign errors, arithmetic mistakes, and overlooked terms. If the product does not match, at least one factoring step contains an error.

// Not every polynomial factors neatly over the integers. When no technique produces integer-coefficient factors, the polynomial may be irreducible over the integers — or it may factor over the reals or complex numbers using roots found through the quadratic formula or numerical methods.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
  

//    obj11: {
//   title: `Irreducible Polynomials`,
//   content: `A polynomial is irreducible over a given number system when it cannot be written as a product of lower-degree polynomials with coefficients in that system. Irreducibility is not an absolute property — it depends entirely on what numbers are allowed.

// The polynomial $x^2 - 2$ is irreducible over the integers because no pair of integer-coefficient linear factors produces it. Over the reals, it factors as $(x + \\sqrt{2})(x - \\sqrt{2})$. The polynomial $x^2 + 1$ goes further: it is irreducible over both the integers and the reals, since its roots $\\pm i$ are not real numbers. Over the [complex numbers](!/complex-numbers), it factors as $(x + i)(x - i)$.

// The [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) settles the question at the deepest level: every polynomial of degree $n \\geq 1$ with complex coefficients factors completely into $n$ linear factors over the complex numbers. This means the only irreducible polynomials over the complex numbers are linear — degree $1$.

// Over the reals, the irreducible building blocks are linear polynomials and quadratic polynomials with negative discriminant ($b^2 - 4ac < 0$). Every real polynomial factors into a product of such pieces. Over the integers, identifying irreducibility is harder and no single test covers all cases, though the discriminant and the rational root theorem from the [rules](!/algebra/polynomials/rules) page offer useful starting points.`,
//   before: ``,
//   after: ``,
//   link: '',
// },

   

//     obj12: {
//   title: `Common Mistakes`,
//   content: `Certain errors appear repeatedly in factoring work, and awareness of them is the simplest way to avoid them.

// Skipping the GCF check is the most frequent. The polynomial $3x^3 - 12x$ looks like it might require advanced techniques, but extracting $3x$ first gives $3x(x^2 - 4) = 3x(x + 2)(x - 2)$. Without that initial step, the factorization becomes unnecessarily difficult or incomplete.

// Sign errors plague trinomial factoring. In $x^2 - 5x + 6$, both numbers must be negative: $(-2)(-3) = 6$ and $(-2) + (-3) = -5$. Writing $(x + 2)(x - 3)$ instead of $(x - 2)(x - 3)$ gives a middle term of $-x$, not $-5x$. Verification by expanding catches this immediately.

// Confusing the sum and difference of squares is another trap. The difference $a^2 - b^2$ factors as $(a + b)(a - b)$. The sum $a^2 + b^2$ does not factor over the reals — attempting to write it as $(a + b)(a - b)$ produces $a^2 - b^2$, not $a^2 + b^2$.

// With cube formulas, the most common error is mishandling signs in the quadratic factor. For $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$, the middle term of the quadratic factor is $-ab$, not $+ab$. Mixing this up produces an incorrect factorization that fails verification.

// Stopping too early leaves factors on the table. After obtaining $(x^2 + 4)(x^2 - 4)$ from $x^4 - 16$, the second factor is itself a difference of squares. Every factor must be inspected for further decomposition before the factorization is considered complete.`,
//   before: ``,
//   after: ``,
//   link: '',
// },
//     obj13:{
//       title:`Summary: A Factoring Decision Tree`,
//       content:`Factoring becomes routine once each polynomial is mapped to a technique by its structure — primarily the number of terms and the form of the leading coefficient. The table below collects the situations encountered above, the technique each calls for, and a worked example for every case. Run through it in order from top to bottom for any factoring problem.`,
//       before:``,
//       after:``,
//       link:'',
  
//     },
//     obj14:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
//       link:'',
  
//     },


//     obj15:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
//       link:'',
  
//     }
  
//   }

// Concept introduction (section 1, "What is Factoring?") — template F, two
// descriptions shown to agree. Running instance: x² + 5x + 6 and
// (x + 2)(x + 3) evaluated side by side. Old obj1 text is kept in
// sectionsContent.obj1, unused; its four passages, the grid demo frame and
// its line are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciTwoFormsTable = ciTableOpen(['x', 'x² + 5x + 6', '(x + 2)(x + 3)']) +
  ciRow(['−3', '9 − 15 + 6 = 0', '(−1)(0) = 0'], { color: '#2563EB', cols: [1, 2] }) +
  ciRow(['−2', '4 − 10 + 6 = 0', '(0)(1) = 0'], { shade: true, color: '#2563EB', cols: [1, 2] }) +
  ciRow(['0', '6', '(2)(3) = 6']) +
  ciRow(['1', '12', '(3)(4) = 12'], { shade: true }) +
  ciRow(['2', '20', '(4)(5) = 20'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
    title: `Key Terms`,
    content: `
## Core Concepts

- [Factoring](!/algebra/definitions#factoring) — writing a polynomial as a product of lower-degree factors
- [Greatest Common Factor (GCF)](!/algebra/definitions#greatest_common_factor_(gcf)) — the largest expression dividing every term
- [Irreducible Polynomial](!/algebra/definitions#irreducible_polynomial) — cannot be factored further over a given number system

## Named Patterns

- [Difference of Squares](!/algebra/definitions#difference_of_squares) — $a^2 - b^2 = (a+b)(a-b)$
- [Perfect Square Trinomial](!/algebra/definitions#perfect_square_trinomial) — $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$
- [Sum and Difference of Cubes](!/algebra/definitions#sum_and_difference_of_cubes) — $a^3 \\pm b^3$

## Supporting Concepts

- [Root (of a Polynomial)](!/algebra/definitions#root_(of_a_polynomial)) — each factor $(x-r)$ reveals a root at $x = r$
- [Trinomial](!/algebra/definitions#trinomial) — three-term polynomials are the most common factoring targets
- [Factor Theorem](!/algebra/definitions#factor_theorem) — $P(c) = 0$ confirms $(x-c)$ is a factor

## Formulas Used on This Page

- [Difference of Squares](!/algebra/formulas#difference_of_squares) — $a^2 - b^2 = (a + b)(a - b)$
- [Trinomial Factoring Pattern](!/algebra/formulas#trinomial_factoring_pattern) — $x^2 + (a + b)x + ab = (x + a)(x + b)$
- [Sum of Cubes](!/algebra/formulas#sum_of_cubes) — $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$
- [Difference of Cubes](!/algebra/formulas#difference_of_cubes) — $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
- [General Difference of Even Powers](!/algebra/formulas#general_difference_of_even_powers) — $x^{2n} - a^{2n} = (x^n - a^n)(x^n + a^n)$
- [General Difference of Powers (odd n)](!/algebra/formulas#general_difference_of_powers_odd_n) — $x^n - a^n = (x - a)(x^{n-1} + ax^{n-2} + \\cdots + a^{n-1})$
- [General Sum of Powers (odd n)](!/algebra/formulas#general_sum_of_powers_odd_n) — $x^n + a^n = (x + a)(x^{n-1} - ax^{n-2} + \\cdots + a^{n-1})$

`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Formulas](!/algebra/formulas) →@
`,
    link: '',
  },

  obj1: {
    title: `What is Factoring?`,
    content: `To factor a polynomial means to write it as a product of two or more polynomials of lower degree. The original polynomial and its factored form are equivalent expressions — they produce the same value for every input — but the factored form reveals structure that the expanded form conceals.

Consider $x^2 + 5x + 6$. Written this way, the polynomial is a sum of three terms. Factored as $(x + 2)(x + 3)$, the same expression becomes a product of two linear factors, making it immediately clear that the polynomial equals zero when $x = -2$ or $x = -3$. This connection between factors and [roots](!/algebra/polynomials/roots) is one of the main reasons factoring matters.

A polynomial is fully factored when none of its factors can be broken down further. The expression $2x(x^2 - 9)$ is not fully factored because $x^2 - 9$ splits into $(x + 3)(x - 3)$. The complete factorization is $2x(x + 3)(x - 3)$.

What counts as "fully factored" depends on the number system in play. Over the integers, $x^2 + 1$ cannot be factored — no pair of integer-coefficient linear factors multiplies to give $x^2 + 1$. Over the reals, it remains irreducible because it has no real roots. Over the [complex numbers](!/complex-numbers), however, $x^2 + 1 = (x + i)(x - i)$, and every polynomial of degree $n$ factors into exactly $n$ linear factors.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Greatest Common Factor (GCF)`,
    content: `The first step in any factoring problem is to check whether all terms share a common factor. The greatest common factor is the largest expression — including both numerical and variable parts — that divides evenly into every term of the polynomial.

For $6x^3 + 9x^2 - 3x$, each term is divisible by $3x$. Factoring it out gives $3x(2x^2 + 3x - 1)$. The original three-term polynomial now appears as a product of a monomial and a simpler trinomial.

@academic[fact,id:gcf-takes-lowest-power:The GCF takes the lowest power of each variable
With different exponents on a variable, it is tempting to take the highest power or an average. Only the lowest power divides every term: in $x^5 + x^2$, the common factor is $x^2$, since $x^5$ does not divide $x^2$.
---
builton: Greatest common factor | /algebra/definitions#greatest_common_factor_
summary: The GCF uses the lowest power of each variable present in all terms.]@

@academic[example:Example
In $4x^2y + 8xy^2$, the numerical GCF is $4$, the lowest power of $x$ is $x^1$, and the lowest power of $y$ is $y^1$, so the GCF is $4xy$. Factoring yields $4xy(x + 2y)$.]@

@academic[pitfall,aside:true,width:35%:Losing the term that equals the GCF
Writing $6x^3 + 9x^2 - 3x$ as $3x(2x^2 + 3x)$ drops the last term: that product is only $6x^3 + 9x^2$. The term $-3x$ leaves $-1$ behind, so the factorization is $3x(2x^2 + 3x - 1)$.
[Read more](!#pitfall-losing-the-term-that-equals-the-gcf)]@

Extracting the GCF should become automatic — it simplifies the remaining expression and often makes subsequent factoring steps far more manageable. A polynomial like $2x^3 + 8x^2 + 8x$ looks like a difficult cubic until the GCF of $2x$ is removed, leaving $2x(x^2 + 4x + 4)$, which is a recognizable perfect square trinomial: $2x(x + 2)^2$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Factoring by Grouping`,
    content: `When a polynomial has four or more terms and no single GCF spans all of them, grouping offers a path forward. The idea is to split the polynomial into pairs of terms, factor each pair separately, and then look for a common binomial factor across the groups.

@academic[example:Example
Take $x^3 + 2x^2 + 3x + 6$. Grouping the first two terms and the last two gives $(x^3 + 2x^2) + (3x + 6)$. Factoring each group produces $x^2(x + 2) + 3(x + 2)$. The binomial $(x + 2)$ now appears in both pieces, so it factors out: $(x^2 + 3)(x + 2)$.]@

The method depends on the right grouping — and the original order of terms does not always produce one that works. Rearranging may be necessary. For $ax + by + ay + bx$, the natural left-to-right pairing yields $(ax + by) + (ay + bx)$, which leads nowhere useful. Rearranging to $ax + bx + ay + by$ and grouping as $(ax + bx) + (ay + by)$ gives $x(a + b) + y(a + b) = (x + y)(a + b)$.

Grouping also plays a role inside other techniques. The AC method for factoring trinomials with a leading coefficient other than $1$ rewrites the middle term as two terms, creating a four-term polynomial that is then factored by grouping.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Factoring Trinomials — Simple Case`,
    content: `A trinomial of the form $x^2 + bx + c$ has a leading coefficient of $1$, which makes the factoring process straightforward. The goal is to find two numbers $m$ and $n$ such that $m \\cdot n = c$ and $m + n = b$. If such a pair exists, the trinomial factors as $(x + m)(x + n)$.

Formally:

@academic[formula_callout:Trinomial Factoring Pattern
$$x^2 + (a + b)x + ab = (x + a)(x + b)$$
/algebra/formulas#trinomial_factoring_pattern]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

@academic[example:Example
For $x^2 + 7x + 12$, the task is to find two numbers that multiply to $12$ and add to $7$. The pair $3$ and $4$ satisfies both conditions: $3 \\cdot 4 = 12$ and $3 + 4 = 7$. So $x^2 + 7x + 12 = (x + 3)(x + 4)$.]@

@academic[pitfall,aside:true,width:35%:Choosing the wrong signs
Writing $x^2 - 5x + 6$ as $(x + 2)(x - 3)$ gets the sizes $2$ and $3$ right but not the signs: it expands to $x^2 - x - 6$. With $c > 0$ and $b < 0$ both numbers are negative: $(x - 2)(x - 3)$.
[Read more](!#12)]@

The signs of $b$ and $c$ guide the search. When $c$ is positive and $b$ is positive, both numbers are positive. When $c$ is positive and $b$ is negative, both numbers are negative — for instance, $x^2 - 9x + 20 = (x - 4)(x - 5)$ since $(-4)(-5) = 20$ and $(-4) + (-5) = -9$. When $c$ is negative, the two numbers have opposite signs: $x^2 + 2x - 15 = (x + 5)(x - 3)$ because $5 \\cdot (-3) = -15$ and $5 + (-3) = 2$.

Not every trinomial of this form factors over the integers. The polynomial $x^2 + x + 1$ requires two integers that multiply to $1$ and add to $1$ — no such pair exists.

`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Factoring Trinomials — General Case`,
    content: `When the leading coefficient is not $1$, the trinomial takes the form $ax^2 + bx + c$ and requires a more systematic approach. The AC method handles this by converting the problem into a grouping problem.

Multiply $a$ and $c$ to get the product $ac$. Then find two numbers $m$ and $n$ such that $m \\cdot n = ac$ and $m + n = b$. Use these numbers to split the middle term into two terms, creating a four-term polynomial that can be factored by grouping.

@academic[example:Example
For $6x^2 + 11x + 4$, compute $ac = 6 \\cdot 4 = 24$. The pair $3$ and $8$ satisfies $3 \\cdot 8 = 24$ and $3 + 8 = 11$. Rewrite the middle term: $6x^2 + 3x + 8x + 4$. Group and factor: $3x(2x + 1) + 4(2x + 1) = (3x + 4)(2x + 1)$.]@

@academic[pitfall,aside:true,width:35%:Using the AC pair as the factors
Writing $6x^2 + 11x + 4$ as $(x + 3)(x + 8)$ treats the pair for $ac = 24$ as if $a$ were $1$; that product is $x^2 + 11x + 24$. The pair only splits the middle term, and grouping gives $(3x + 4)(2x + 1)$.
[Read more](!#pitfall-using-the-ac-pair-as-the-factors)]@

The order in which the split terms are written does not affect the final result. Writing $6x^2 + 8x + 3x + 4$ instead leads to $2x(3x + 4) + 1(3x + 4) = (2x + 1)(3x + 4)$ — the same factors in a different order.

As with the simple case, the discriminant $b^2 - 4ac$ determines whether the trinomial factors over the integers. When $b^2 - 4ac$ is negative, the polynomial has no real [roots](!/algebra/polynomials/roots) and is irreducible over the reals.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Difference of Squares`,
    content: `One of the most frequently used factoring patterns is the difference of squares:

@academic[formula_callout:Difference of Squares
$$a^2 - b^2 = (a + b)(a - b)$$
/algebra/formulas#difference_of_squares]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

It applies whenever a polynomial consists of two perfect square terms separated by subtraction.

Recognizing perfect squares is the key skill. The term $9x^2$ is $(3x)^2$, the term $16$ is $4^2$, and the term $x^4$ is $(x^2)^2$. So $9x^2 - 16 = (3x + 4)(3x - 4)$, and $x^4 - 1 = (x^2 + 1)(x^2 - 1) = (x^2 + 1)(x + 1)(x - 1)$ after factoring the second factor further.

The pattern extends to less obvious cases. The expression $x^2 - 5$ is a difference of squares if reals are permitted: $x^2 - (\\sqrt{5})^2 = (x + \\sqrt{5})(x - \\sqrt{5})$. Over the integers alone, $x^2 - 5$ does not factor.

`,
  contentAfterRule3: `

No real values of $m$ and $n$ satisfy $(a + m)(a + n) = a^2 + b^2$. Over the [complex numbers](!/complex-numbers), however, the factorization exists: $a^2 + b^2 = (a + bi)(a - bi)$, using the fact that $i^2 = -1$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Perfect Square Trinomials`,
    content: `Two closely related patterns arise when a binomial is squared:

@academic[formula_callout:Perfect Square Trinomials
$$a^2 + 2ab + b^2 = (a + b)^2$$]@

@academic[formula_callout:Perfect Square Trinomials
$$a^2 - 2ab + b^2 = (a - b)^2$$]@

The test for a perfect square trinomial has three parts: the first term must be a perfect square, the last term must be a perfect square, and the middle term must equal twice the product of their square roots. If all three conditions hold, the trinomial is the square of a binomial. The minus pattern is drawn as areas in the [square of a difference visual proof](!/algebra/visual-tools/identities/square-of-difference).

@academic[example:Example
For $x^2 + 10x + 25$, the first term is $x^2$, the last is $5^2$, and the middle term $10x = 2 \\cdot x \\cdot 5$. All conditions are met, so $x^2 + 10x + 25 = (x + 5)^2$.]@

@academic[example:Example
For $4x^2 - 12x + 9$, the first term is $(2x)^2$, the last is $3^2$, and the middle term $12x = 2 \\cdot 2x \\cdot 3$. The subtraction sign carries through: $4x^2 - 12x + 9 = (2x - 3)^2$.]@

A common error is assuming any trinomial with perfect square first and last terms must be a perfect square trinomial. The expression $x^2 + 7x + 9$ has $x^2$ and $3^2$ at the ends, but the middle term $7x$ does not equal $2 \\cdot x \\cdot 3 = 6x$. This trinomial is not a perfect square.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Sum and Difference of Cubes`,
    content: `Two factoring identities handle cubic terms:

@academic[formula_callout:Sum of Cubes
$$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$$
/algebra/formulas#sum_of_cubes]@

@academic[formula_callout:Difference of Cubes
$$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$$
/algebra/formulas#difference_of_cubes]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@

Each factors a two-term cubic into a linear factor and a quadratic factor. The linear factor shares the same sign as the original expression. The quadratic factor follows the pattern: square the first term, take the opposite sign for the product term, then square the last term. The mnemonic SOAP — Same, Opposite, Always Positive — captures the sign sequence.

@academic[pitfall,aside:true,width:35%:Keeping the sign in the middle term
Writing $x^3 + 27$ as $(x + 3)(x^2 + 3x + 9)$ copies the plus sign into the quadratic factor; that product is $x^3 + 6x^2 + 18x + 27$. The middle sign is the opposite one: $(x + 3)(x^2 - 3x + 9)$.
[Read more](!#12)]@

@academic[example:Example
For $x^3 + 8$, recognize $8 = 2^3$. The sum of cubes formula gives $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$. The linear factor $(x + 2)$ takes the same sign as the original sum. The quadratic factor has a negative middle term (opposite) and a positive constant (always positive).]@

@academic[example:Example
For $27x^3 - 1$, recognize $27x^3 = (3x)^3$ and $1 = 1^3$. The difference of cubes formula gives $(3x - 1)(9x^2 + 3x + 1)$. The linear factor takes the minus sign (same as the original difference), the middle term is positive (opposite), and the constant remains positive.]@

`,
  contentAfterRule4: `

Their discriminants are $-3b^2$ and $-3b^2$ respectively — both negative — so neither factors further into real linear terms.

The three named patterns introduced across this and the preceding sections — difference of squares, perfect square trinomials, and sum and difference of cubes — together form the most heavily used factoring identities. The reference card below collects them in one place along with the recognition cue for each.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Factoring Higher-Degree Polynomials`,
    content: `Polynomials of degree four and above often yield to the same techniques used on quadratics and cubics, provided the right structure is recognized.

A common pattern is the quadratic in disguise.

@academic[example:Example
The polynomial $x^4 + 5x^2 + 6$ contains only even powers of $x$, which means substituting $u = x^2$ transforms it into $u^2 + 5u + 6$. This factors as $(u + 2)(u + 3)$, and substituting back gives $(x^2 + 2)(x^2 + 3)$. Neither quadratic factor has real [roots](!/algebra/polynomials/roots), so the factorization is complete over the reals.]@

Repeated application of earlier techniques handles layered structures. The polynomial $x^4 - 16$ is a difference of squares: $(x^2 + 4)(x^2 - 4)$. The second factor is itself a difference of squares: $(x^2 + 4)(x + 2)(x - 2)$. The first factor $x^2 + 4$ is irreducible over the reals, so the process stops here.

These specific patterns generalize to arbitrary degrees:

@academic[formula_callout:General Difference of Even Powers
$$x^{2n} - a^{2n} = (x^n - a^n)(x^n + a^n)$$
/algebra/formulas#general_difference_of_even_powers]@

@academic[formula_callout:General Difference of Powers (odd n)
$$x^n - a^n = (x - a)(x^{n-1} + ax^{n-2} + \\cdots + a^{n-1})$$
/algebra/formulas#general_difference_of_powers_odd_n]@

@academic[formula_callout:General Sum of Powers (odd n)
$$x^n + a^n = (x + a)(x^{n-1} - ax^{n-2} + \\cdots + a^{n-1})$$
/algebra/formulas#general_sum_of_powers_odd_n]@

@academic[formulas_link:Browse all algebra formulas
/algebra/formulas]@


With $a = 1$ these formulas take apart $x^n - 1$. For $n = 6$, the even-power formula gives $x^6 - 1 = (x^3 - 1)(x^3 + 1)$, and the odd-power formulas split each factor again: $x^6 - 1 = (x - 1)(x^2 + x + 1)(x + 1)(x^2 - x + 1)$. None of the four pieces factors further over the integers. Fully factored over the integers, every $x^n - 1$ breaks into such pieces, one for each divisor of $n$: here $1$, $2$, $3$ and $6$.

Known roots provide another entry point. If $r$ is a root of a polynomial $P(x)$, then $(x - r)$ is a factor, and polynomial [division](!/algebra/polynomials/operations) produces the remaining quotient. For instance, if direct substitution shows that $P(2) = 0$, then $(x - 2)$ divides $P(x)$ evenly, and the quotient can be factored further using any applicable technique.

`,
  contentAfterRule1: `

This means complete factorization into linear factors is always possible in that setting.

@academic[punchline:A higher-degree polynomial is factored by spotting a structure that turns it into a case already known.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Factoring Strategy`,
    content: `With multiple techniques available, a systematic approach prevents wasted effort and missed factors.

The first move is always to extract the greatest common factor. Even when a GCF seems small — a single factor of $2$ or a lone $x$ — removing it simplifies everything that follows. Skipping this step is the most common source of incomplete factorizations.

Next, count the terms. A two-term polynomial calls for checking special patterns: difference of squares, sum or difference of cubes. A three-term polynomial is a candidate for trinomial factoring — simple case if the leading coefficient is $1$, the AC method otherwise. A polynomial with four or more terms suggests grouping.

After each factoring step, examine every factor to determine whether it can be broken down further. The expression $x^4 - 81$ factors as $(x^2 + 9)(x^2 - 9)$, but stopping here misses the difference of squares hiding in the second factor: $(x^2 + 9)(x + 3)(x - 3)$.

The final check is verification. Multiplying the factors back together must reproduce the original polynomial. This catches sign errors, arithmetic mistakes, and overlooked terms. If the product does not match, at least one factoring step contains an error.

Not every polynomial factors neatly over the integers. When no technique produces integer-coefficient factors, the polynomial may be irreducible over the integers — or it may factor over the reals or complex numbers using roots found through the quadratic formula or numerical methods.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `Irreducible Polynomials`,
    content: `A polynomial is irreducible over a given number system when it cannot be written as a product of lower-degree polynomials with coefficients in that system. Irreducibility is not an absolute property — it depends entirely on what numbers are allowed.

The polynomial $x^2 - 2$ is irreducible over the integers because no pair of integer-coefficient linear factors produces it. Over the reals, it factors as $(x + \\sqrt{2})(x - \\sqrt{2})$. The polynomial $x^2 + 1$ goes further: it is irreducible over both the integers and the reals, since its roots $\\pm i$ are not real numbers. Over the [complex numbers](!/complex-numbers), it factors as $(x + i)(x - i)$.

The [Fundamental Theorem of Algebra](!/complex-numbers/equations-polynomials) settles the question at the deepest level: every polynomial of degree $n \\geq 1$ with complex coefficients factors completely into $n$ linear factors over the complex numbers. This means the only irreducible polynomials over the complex numbers are linear — degree $1$.

`,
  contentAfterRule5: `


The rule above has a consequence for polynomials with no real roots at all. A real polynomial without real roots has no linear factor, so its pieces over the reals must all be quadratics with negative discriminant. Its complex roots come in conjugate pairs $z$ and $\\bar{z}$, and each pair gives one such real quadratic, $(x - z)(x - \\bar{z})$.

Over the integers, identifying irreducibility is harder and no single test covers all cases, though the discriminant and the rational root theorem from the [rules](!/algebra/polynomials/rules) page offer useful starting points.`,
    before: ``,
    after: ``,
    link: '',
  },

  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the factoring patterns of the page, sorted by the number of terms, which is how the page chooses a technique. Each family carries a line linking to the sections that explain it, and each pattern a short note on how to recognize it or what to watch for. The buttons above the cards show one family at a time.

Three-term polynomials factor through the simple trinomial pattern or, when the ends are squares, as a perfect square. Two-term polynomials factor as a difference of squares or as a sum or difference of cubes. The last family generalizes both to higher powers: an even power reduces to a difference of squares, and odd powers split off one linear factor.`,
    before: ``,
    after: `Each pattern is checked the same way, by multiplying the factors back together. After any pattern is used, every factor deserves a second look, since a difference of squares or of cubes often hides inside the result.`,
    link: '',
  },
  obj12: {
    title: `Common Mistakes`,
    content: `Certain errors appear repeatedly in factoring work, and awareness of them is the simplest way to avoid them.

Skipping the GCF check is the most frequent. The polynomial $3x^3 - 12x$ looks like it might require advanced techniques, but extracting $3x$ first gives $3x(x^2 - 4) = 3x(x + 2)(x - 2)$. Without that initial step, the factorization becomes unnecessarily difficult or incomplete.

Sign errors plague trinomial factoring. In $x^2 - 5x + 6$, both numbers must be negative: $(-2)(-3) = 6$ and $(-2) + (-3) = -5$. Writing $(x + 2)(x - 3)$ instead of $(x - 2)(x - 3)$ gives a middle term of $-x$, not $-5x$. Verification by expanding catches this immediately.

Confusing the sum and difference of squares is another trap. The difference $a^2 - b^2$ factors as $(a + b)(a - b)$. The sum $a^2 + b^2$ does not factor over the reals — attempting to write it as $(a + b)(a - b)$ produces $a^2 - b^2$, not $a^2 + b^2$.

With cube formulas, the most common error is mishandling signs in the quadratic factor. For $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$, the middle term of the quadratic factor is $-ab$, not $+ab$. Mixing this up produces an incorrect factorization that fails verification.

Stopping too early leaves factors on the table. After obtaining $(x^2 + 4)(x^2 - 4)$ from $x^4 - 16$, the second factor is itself a difference of squares. Every factor must be inspected for further decomposition before the factorization is considered complete.`,
    before: ``,
    after: `Most factoring slips, including the two worked above, are caught by multiplying the factors back out and comparing with the original, or by substituting a small value such as $x = 1$ into both forms. One slip escapes that test: stopping too early gives a correct but incomplete factorization, so each factor still has to be checked for further factoring.`,
    link: '',
  },

  obj13: {
    title: `Summary: A Factoring Decision Tree`,
    content: `Factoring becomes routine once each polynomial is mapped to a technique by its structure — primarily the number of terms and the form of the leading coefficient. The table below collects the situations encountered above, the technique each calls for, and a worked example for every case. Run through it in order from top to bottom for any factoring problem.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj14: {
    title: ``,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },

  obj15: {
    title: ``,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  }

}



  const introContent = {
  id: "intro",
  title: "From Product to Pieces",
  content: `Multiplying $(x + 2)(x + 3)$ to get $x^2 + 5x + 6$ is a mechanical process — distribute, combine, done. But going the other direction — starting with $x^2 + 5x + 6$ and recovering the factors that built it — requires pattern recognition, strategy, and a toolkit of techniques that grows with the complexity of the polynomial.

That reverse process is factoring, and it underpins much of algebra. Solving [polynomial equations](!/algebra/polynomials/roots), simplifying rational expressions, and analyzing how polynomials behave all depend on the ability to decompose a polynomial into simpler multiplicative pieces. The sections that follow develop the methods for doing so, from extracting common factors through recognizing special patterns to handling polynomials of any degree.`
}

// FAQ pass 2026-10-31: kept the three questions; obj2's sectionId moved from
// "11" to "6", where the sum-of-squares theorem sits. Added the discriminant
// test for integer factoring (theorem boxes under the two trinomial sections),
// the irreducible quadratic factor of the cube formulas (theorem box under
// cubes), x^4 + 1 factoring with no real roots (fact box under irreducible
// polynomials) and the coefficients of the pieces of x^n - 1 (fact box under
// higher-degree polynomials). No heading asks any of them.
const faqQuestions = {
  obj1: {
    question: "What is the most common factoring mistake?",
    answer: "Skipping the greatest common factor. $3x^3 - 12x$ looks like it needs a clever technique until you pull out $3x$, leaving $3x(x^2 - 4) = 3x(x + 2)(x - 2)$. Without that first step the work becomes needlessly hard, and the factorization often ends up incomplete. Always check for a common factor before reaching for any pattern.",
    sectionId: "12"
  },
  obj2: {
    question: "Why doesn't $a^2 + b^2$ factor over the reals?",
    answer: "Because there is no pair of real factors whose product returns a sum of squares. The tempting move is to borrow the difference of squares and write $(a + b)(a - b)$, but expanding that gives $a^2 - b^2$, the wrong sign entirely. A sum of squares is irreducible over the reals, and only factors once complex numbers are allowed.",
    sectionId: "6"
  },
  obj3: {
    question: "How do you know when a factorization is finished?",
    answer: "When no factor can be broken down further, which is easy to declare too early. Factoring $x^4 - 16$ as $(x^2 + 4)(x^2 - 4)$ looks complete, but the second factor is itself a difference of squares and splits again into $(x + 2)(x - 2)$. Inspect every factor you produce, not just the original expression.",
    sectionId: "12"
  },
  obj4: {
    question: "How can you tell whether a trinomial factors over the integers?",
    answer: "Check the discriminant before hunting for the pair. With integer coefficients, $ax^2 + bx + c$ factors into integer linear factors exactly when $b^2 - 4ac$ is a perfect square, $0$ included; otherwise no pair of numbers exists and the search can only fail. For $6x^2 + 11x + 4$ it is $121 - 96 = 25 = 5^2$, so it factors, while for $x^2 + x + 1$ it is $-3$, so it does not.",
    sectionId: "5"
  },
  obj5: {
    question: "Can the quadratic factor in a sum or difference of cubes be factored further?",
    answer: "No, not over the reals. Read as quadratics in $a$, both $a^2 - ab + b^2$ and $a^2 + ab + b^2$ have discriminant $b^2 - 4b^2 = -3b^2$, which is negative for every $b \\neq 0$, so neither has a real root. That is why $x^3 + 8$ stops at $(x + 2)(x^2 - 2x + 4)$: splitting the quadratic factor would take complex numbers.",
    sectionId: "8"
  },
  obj6: {
    question: "Can a polynomial with no real roots still be factored over the reals?",
    answer: "Yes, whenever its degree is $4$ or more. $x^4 + 1$ is never zero, yet adding and taking away $2x^2$ makes a difference of squares: $(x^2 + 1)^2 - (\\sqrt{2}x)^2 = (x^2 + \\sqrt{2}x + 1)(x^2 - \\sqrt{2}x + 1)$. No real roots only rules out linear factors; quadratic pieces with negative discriminant are still allowed. Over the integers, $x^4 + 1$ does not factor at all.",
    sectionId: "11"
  },
  obj7: {
    question: "Do the factors of $x^n - 1$ always have coefficients $0$, $1$ or $-1$?",
    answer: "No, but the first exception comes late. For every $n$ up to $104$, each irreducible piece of $x^n - 1$ over the integers uses only $0$, $1$ and $-1$, as in $x^6 - 1 = (x - 1)(x + 1)(x^2 + x + 1)(x^2 - x + 1)$. At $n = 105 = 3 \\cdot 5 \\cdot 7$, the first $n$ with three different odd prime factors, the piece of degree $48$ contains the coefficient $-2$.",
    sectionId: "9"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Factoring Polynomials",
    "description": "Master factoring polynomials: GCF, grouping, trinomials, difference of squares, perfect square trinomials, sum and difference of cubes, higher-degree techniques, and irreducible polynomials.",
    "url": "https://www.learnmathclass.com/algebra/polynomials/factoring",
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
      "name": "Factoring Polynomials"
    },
    "teaches": [
      "Definition and purpose of factoring",
      "Greatest common factor extraction",
      "Factoring by grouping",
      "Factoring trinomials: simple and AC method",
      "Special patterns: difference of squares, perfect squares, cubes",
      "Higher-degree polynomial techniques",
      "Irreducible polynomials and factoring strategy"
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
        "name": "Factoring",
        "item": "https://www.learnmathclass.com/algebra/polynomials/factoring"
      }
    ]
  },
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const fpIrreducible = { kind: 'pieces', svgTitle: 'x^2 - 2 has irrational roots; x^2 + 1 has no real roots', xRange: [-3, 3], yRange: [-3, 6],
    pieces: [
      { fn: (x) => x * x - 2, from: -3, to: 3, ends: [null, null], color: 'f' },
      { fn: (x) => x * x + 1, from: -3, to: 3, ends: [null, null], color: 'g' },
    ],
    points: [{ x: -Math.SQRT2, y: 0 }, { x: Math.SQRT2, y: 0 }],
    notes: [{ x: -2.0, y: 5.6, text: 'x² + 1 never reaches 0: irreducible over ℝ', pos: 'e', color: 'g' },
      { x: -2.9, y: -2.6, text: 'x² − 2 = (x + √2)(x − √2): roots ±√2, not rational', pos: 'e', color: 'f' }],
    caption: 'x² − 2 factors over ℝ but not over ℤ; x² + 1 factors over neither' };

  const conceptIntroFigures = {
    twoFormsTable: ciTwoFormsTable,
  };

  const demoUnits = {
    perfect: demoUnitFrame({
      svg: completeTheSquareDiagrams['step-corner'],
      caption: 'x&#178; + 6x + 9: the corner that completes the square',
      text: 'The x&#178; block and two 3x strips leave a square-shaped hole at the corner, and the constant 9 = 3 &#215; 3 fills it exactly: the trinomial is a perfect square, (x + 3)&#178;, because its constant is the square of half the middle coefficient. A different constant leaves a gap or an overflow instead. Test any trinomial for the corner fit on the',
      href: '/algebra/visual-tools/completing-square',
      linkText: 'completing the square visualizer',
    }),
    grid: demoUnitFrame({
      svg: polynomialMultiplicationDiagrams['ps-foil'],
      caption: '(x + 2)(x + 3): the product that factoring undoes',
      text: 'Multiplying the section\'s factors cell by cell gives x&#178;, 3x, 2x and 6; the two x-terms collect into 5x, giving x&#178; + 5x + 6. Factoring runs this grid backwards: from the trinomial, find the two numbers, 2 and 3, that fill the corner cells and add to the middle coefficient. Fill other grids on the',
      href: '/algebra/visual-tools/polynomial-multiplication',
      linkText: 'polynomial multiplication visualizer',
    }),
    squares: demoUnitFrame({
      svg: identityDiagrams['dos-4'],
      caption: 'a&#178; &#8722; b&#178; as a rearranged area',
      text: 'Cutting a b-by-b square out of an a-by-a square leaves an L-shaped region of area a&#178; &#8722; b&#178;. Slicing the L and moving one strip turns it into a single rectangle with sides a + b and a &#8722; b, so the area is also (a + b)(a &#8722; b). That is the difference of squares, read as geometry. Step through the rearrangement on the',
      href: '/algebra/visual-tools/identities/difference-of-squares',
      linkText: 'difference of squares explorer',
    }),
    irreducible: demoUnitFrame({
      svg: renderFunctionPlotV4(fpIrreducible),
      caption: 'Irreducible depends on the number system',
      text: 'The section\'s two examples. x&#178; &#8722; 2 crosses the axis at &#177;&#8730;2: it has real roots, so over the real numbers it factors as (x + &#8730;2)(x &#8722; &#8730;2), but those roots are not rational, so over the integers it cannot be factored. x&#178; + 1 never reaches the axis at all: it has no real roots and stays irreducible over the real numbers, factoring only over the complex numbers as (x + i)(x &#8722; i).',
    }),
  };

  const factorOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Read the structure, pick the technique',
    preface: 'Factoring always starts with the greatest common factor; after that, the number of terms and the leading coefficient point to the technique.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Inspect again after every step',
    conclusion: 'After any step, re-inspect each factor for further factoring, and verify by expanding back.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Factoring a polynomial', children: [
        { id: 'gcf', name: 'First move: extract the GCF', def: 'any polynomial', example: '6x³ + 9x² − 3x → 3x(2x² + 3x − 1)' },
        { id: 'two', name: 'Two terms', def: 'difference of squares, sum or difference of cubes', example: '9x² − 16 → (3x + 4)(3x − 4)' },
        { id: 'three', name: 'Three terms', children: [
          { id: 'a1', name: 'Leading coefficient 1', def: 'find m·n = c and m + n = b', example: 'x² + 7x + 12' },
          { id: 'ac', name: 'Leading coefficient ≠ 1', def: 'AC method', example: '6x² + 11x + 4' },
        ] },
        { id: 'four', name: 'Four or more terms', def: 'grouping', example: 'x³ + 2x² + 3x + 6' },
        { id: 'high', name: 'Higher degree', children: [
          { id: 'even', name: 'Only even powers', def: 'substitute u = x²', example: 'x⁴ + 5x² + 6' },
          { id: 'knownroot', name: 'Known root r', def: 'divide by (x − r)' },
        ] },
      ] },
    ],
  };

  // BeforeAfter (obj2): the section's closing cubic, GCF first, then a perfect square
  const gcfFactoringSteps = {
    header: {
      kicker: 'Greatest common factor',
      title: 'Taking out the GCF first',
      lede: 'A cubic that looks difficult becomes a recognizable pattern once the GCF of $2x$ is removed.',
    },
    steps: [
      { id: 'cubic', label: 'Cubic', stamp: 'Before', expr: '$2x^3 + 8x^2 + 8x$',
        move: { label: 'Remove the GCF', note: '$2x$ divides every term' } },
      { id: 'gcf', label: 'GCF out', expr: '$2x(x^2 + 4x + 4)$',
        move: { label: 'Perfect square trinomial', note: '$x^2 + 4x + 4 = (x + 2)^2$' } },
      { id: 'factored', label: 'Fully factored', stamp: 'After', expr: '$2x(x + 2)^2$' },
    ],
  };

  // DecisionMaker + DecisionWalker (obj10): the section's own strategy, step by step
  const factoringDecision = {
    header: {
      kicker: 'factoring strategy',
      title: 'Which factoring technique?',
      lede: 'Count the terms after taking out the GCF; the count points to the technique.',
    },
    first: [{ label: 'Always first', text: 'Take out the greatest common factor, even a lone $2$ or $x$.' }],
    last: [
      { label: 'Then', text: 'Check every factor: $x^4 - 81 = (x^2 + 9)(x^2 - 9)$ still hides $(x + 3)(x - 3)$.' },
      { label: 'Finally', text: 'Multiply the factors back together; the product must be the original polynomial.' },
    ],
    start: 'terms',
    nodes: {
      terms: { question: 'How many terms?', hint: 'after the GCF is out', answers: [
        { label: '2', to: 'pattern' },
        { label: '3', to: 'lead' },
        { label: '4 or more', to: 'grouping' },
      ] },
      pattern: { question: 'Which pattern?', answers: [
        { label: 'a² − b²', to: 'dos' },
        { label: 'a³ ± b³', to: 'cubes' },
        { label: 'neither', to: 'irreducible' },
      ] },
      lead: { question: 'Leading coefficient 1?', answers: [
        { label: 'yes', to: 'simple' },
        { label: 'no', to: 'ac' },
      ] },
    },
    outcomes: {
      dos: { title: 'Difference of squares', action: '$a^2 - b^2 = (a - b)(a + b)$', link: { label: 'Difference of squares', href: '/algebra/polynomials/factoring#6' } },
      cubes: { title: 'Sum or difference of cubes', action: '$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$', link: { label: 'Cubes', href: '/algebra/polynomials/factoring#8' } },
      simple: { title: 'Simple trinomial', action: 'find two numbers that multiply to $c$ and add to $b$', link: { label: 'Simple case', href: '/algebra/polynomials/factoring#4' } },
      ac: { title: 'AC method', action: 'split the middle term using $ac$, then group', link: { label: 'General case', href: '/algebra/polynomials/factoring#5' } },
      grouping: { title: 'Grouping', action: 'pair the terms and factor each pair', link: { label: 'Grouping', href: '/algebra/polynomials/factoring#3' } },
      irreducible: { title: 'Maybe irreducible', action: 'no integer factors; try roots over the reals', tone: 'stop', link: { label: 'Irreducible polynomials', href: '/algebra/polynomials/factoring#11' } },
    },
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'losing-the-term-that-equals-the-gcf', name: `Losing the term that equals the GCF`, errorAt: 1,
        what: `When one term of the polynomial is the GCF itself, or its negative, dividing that term by the GCF leaves $1$ or $-1$. That quotient is easy to overlook, and the term vanishes from the parentheses.`,
        wrong: [`$$6x^3 + 9x^2 - 3x$$`, `$$= 3x(2x^2 + 3x)$$`],
        right: [`$$6x^3 + 9x^2 - 3x$$`, `Divide every term by $3x$. The quotients are $6x^3 \\div 3x = 2x^2$, $9x^2 \\div 3x = 3x$ and $-3x \\div 3x = -1$, so
$$= 3x(2x^2 + 3x - 1)$$`],
        why: `Dividing a term by itself feels like it leaves nothing behind, so the $-1$ is never written down.`,
        check: `The parentheses must hold as many terms as the original polynomial. Substituting $x = 1$ also catches it: the original gives $6 + 9 - 3 = 12$, the wrong form $3 \\cdot 5 = 15$, and the right form $3 \\cdot 4 = 12$.` },
      { id: 'using-the-ac-pair-as-the-factors', name: `Using the AC pair as the factors`, errorAt: 1,
        what: `In the AC method, the two numbers are found for the product $ac$ and then written straight into $(x + m)(x + n)$, as in the simple case. The step where the pair splits the middle term is skipped, and the leading coefficient is lost.`,
        wrong: [`For $6x^2 + 11x + 4$, $ac = 24$ and the pair $3$, $8$ gives $3 \\cdot 8 = 24$, $3 + 8 = 11$, so`, `$$6x^2 + 11x + 4 = (x + 3)(x + 8)$$`],
        right: [`For $6x^2 + 11x + 4$, $ac = 24$ and the pair $3$, $8$ gives $3 \\cdot 8 = 24$, $3 + 8 = 11$, so`, `Use the pair to split the middle term, then group.`, `$$6x^2 + 3x + 8x + 4$$
$$= 3x(2x + 1) + 4(2x + 1)$$
$$= (3x + 4)(2x + 1)$$`],
        why: `The search for two numbers looks exactly like the one in the simple case, where the pair goes directly into the factors.`,
        check: `Expand the answer. $(x + 3)(x + 8) = x^2 + 11x + 24$ has leading coefficient $1$ and constant $24$, not $6$ and $4$. The right answer gives $(3x + 4)(2x + 1) = 6x^2 + 3x + 8x + 4 = 6x^2 + 11x + 4$.` },
    ],
  };

  // Formula Summary 2026-11-05: the page's own formula boxes, unchanged.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'three', name: 'Three terms', sub: 'Trinomials, from [the simple case](!#4) and [perfect square trinomials](!#7).', pairs: [
        [{ formula: '$x^2 + (a + b)x + ab = (x + a)(x + b)$', text: 'Find two numbers whose product is the constant and whose sum is the middle coefficient.' }, ''],
        [{ formula: '$a^2 + 2ab + b^2 = (a + b)^2$', text: 'The first and last terms are squares and the middle is twice their product.' },
         { formula: '$a^2 - 2ab + b^2 = (a - b)^2$', text: 'The same pattern with a minus middle term.' }],
      ] },
      { id: 'two', name: 'Two terms', sub: 'Binomials, from [difference of squares](!#6) and [sum and difference of cubes](!#8).', pairs: [
        [{ formula: '$a^2 - b^2 = (a + b)(a - b)$', text: 'A difference of two squares always factors; a sum of two squares does not over the reals.' }, ''],
        [{ formula: '$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$', text: 'The binomial factor keeps the sign of the sum.' },
         { formula: '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$', text: 'The binomial factor keeps the minus; the trinomial has all plus signs.' }],
      ] },
      { id: 'higher', name: 'Higher powers', sub: 'The general patterns in [factoring higher-degree polynomials](!#9).', pairs: [
        [{ formula: '$x^{2n} - a^{2n} = (x^n - a^n)(x^n + a^n)$', text: 'An even power is a difference of squares, and the first factor may split again.' }, ''],
        [{ formula: '$x^n - a^n = (x - a)(x^{n-1} + ax^{n-2} + \\cdots + a^{n-1})$', text: 'For odd $n$, the second factor has all plus signs.' },
         { formula: '$x^n + a^n = (x + a)(x^{n-1} - ax^{n-2} + \\cdots + a^{n-1})$', text: 'For odd $n$, the signs in the second factor alternate.' }],
      ] },
    ],
  };

  const groupingSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$x^3 + 2x^2 + 3x + 6$',
      rows: [
        { step: 'Split the polynomial into pairs of terms', example: '$(x^3 + 2x^2) + (3x + 6)$' },
        { step: 'Factor each pair separately', example: '$x^2(x + 2) + 3(x + 2)$' },
        { step: 'Factor out the common binomial', example: '$(x^2 + 3)(x + 2)$' },
      ],
    },
  };

  const acMethodSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$6x^2 + 11x + 4$',
      rows: [
        { step: 'Multiply $a$ and $c$', example: '$ac = 6 \\cdot 4 = 24$' },
        { step: 'Find $m$ and $n$ with $m \\cdot n = ac$ and $m + n = b$', example: '$3 \\cdot 8 = 24$ and $3 + 8 = 11$' },
        { step: 'Split the middle term', example: '$6x^2 + 3x + 8x + 4$' },
        { step: 'Factor by grouping', example: '$3x(2x + 1) + 4(2x + 1) = (3x + 4)(2x + 1)$' },
      ],
    },
  };

  return {
  props:{
    pageTheorems,
    acMethodSteps,
    groupingSteps,
    formulaSummaryData,
    pitfallData,
    factoringDecision,
    factorOutline,
    gcfFactoringSteps,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj4Table,
    obj8Table,
    obj12Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Factoring Polynomials: Techniques & Patterns | Learn Math Class",
      description: "Master factoring polynomials: GCF, grouping, trinomials, difference of squares, perfect square trinomials, sum and difference of cubes, higher-degree techniques, and irreducible polynomials.",
      keywords: keyWords.join(", "),
      url: "/algebra/polynomials/factoring",
      name: "Factoring Polynomials"
    },
  }
}
   }

const THEOREM_COMPONENTS = { MatrixSteps, FunctionGraph }

export default function FactoringPage({ pageTheorems, acMethodSteps, groupingSteps, formulaSummaryData, pitfallData,factoringDecision, factorOutline,gcfFactoringSteps, seoData, sectionsContent, introContent, obj4Table, obj8Table, obj12Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template F (two descriptions agree).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `The same polynomial can be written as a sum of terms or as a product of factors.`,
        content: [
          `$x^2 + 5x + 6$ and $(x + 2)(x + 3)$ look nothing alike. Do they describe the same thing?`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Evaluated at the same inputs, the two forms agree every time.`,
        content: [
          ciTable('twoFormsTable'),
          `The values match row by row. Only the product form shows at a glance why $x = -3$ and $x = -2$ give $0$: one of its factors is $0$ there.`,
        ],
      },
      {
        id: 'agree',
        lead: `A product is zero exactly when one of its factors is zero, so the factored form puts the roots on display.`,
        content: [
          `Consider $x^2 + 5x + 6$. Written this way, the polynomial is a sum of three terms. Factored as $(x + 2)(x + 3)$, the same expression becomes a product of two linear factors, making it immediately clear that the polynomial equals zero when $x = -2$ or $x = -3$. This connection between factors and [roots](!/algebra/polynomials/roots) is one of the main reasons factoring matters.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `To [factor](!/algebra/definitions#factoring) a polynomial is to write it as a product of polynomials of lower degree, equal to it for every input.`,
        formula: [
          `To factor a polynomial means to write it as a product of two or more polynomials of lower degree. The original polynomial and its factored form are equivalent expressions — they produce the same value for every input — but the factored form reveals structure that the expanded form conceals.`,
        ],
        footer: `So $x^2 + 5x + 6 = (x + 2)(x + 3)$ is a factorization: two linear factors whose product equals the original at every $x$.`,
      },
      {
        id: 'kind',
        lead: `Factoring is multiplication run backwards.`,
        content: [
          <div key={'unit-grid'} dangerouslySetInnerHTML={{ __html: demoUnits.grid }} />,
          `Every factoring technique on this page reverses one way of filling such a grid.`,
        ],
      },
      {
        id: 'caveat',
        lead: `When a polynomial counts as fully factored depends on the numbers allowed in the factors.`,
        content: [
          `A polynomial is fully factored when none of its factors can be broken down further. The expression $2x(x^2 - 9)$ is not fully factored because $x^2 - 9$ splits into $(x + 3)(x - 3)$. The complete factorization is $2x(x + 3)(x - 3)$.`,
          `What counts as "fully factored" depends on the number system in play. Over the integers, $x^2 + 1$ cannot be factored — no pair of integer-coefficient linear factors multiplies to give $x^2 + 1$. Over the reals, it remains irreducible because it has no real roots. Over the [complex numbers](!/complex-numbers), however, $x^2 + 1 = (x + i)(x - i)$, and every polynomial of degree $n$ factors into exactly $n$ linear factors.`,
          `Polynomials that cannot be split further are treated in [irreducible polynomials](!/algebra/polynomials/factoring#11).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the greatest common factor, grouping, trinomials, the special patterns, higher-degree polynomials, a factoring strategy, irreducible polynomials, common mistakes and a decision tree.`,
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
          <DiagramFrame
            key={'obj2-diagram'}
            id="gcf-factoring-steps"
            title="Factoring 2x³ + 8x² + 8x"
            source="/algebra/polynomials/factoring"
            before={"The closing example of this section, one move at a time. The GCF comes out first."}
            after={"After the GCF is removed, the trinomial left behind is a [perfect square trinomial](!#7), and the cubic is fully factored in one more move."}
          >
            <BeforeAfter
              data={gcfFactoringSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to factor out the greatest common factor](!/algebra/polynomials/methods/factor-gcf) →@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame key={'obj3-procedure'} id="factoring-by-grouping-steps" title="Grouping on one polynomial"
            source="/algebra/polynomials/factoring" related={false}
            before={"The example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={groupingSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to factor by grouping](!/algebra/polynomials/methods/factor-by-grouping) →@`,
        ]
    },

    // obj4: prose + trinomial sign-cases aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-monic-trinomial-discriminant'} id="monic-trinomial-discriminant" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <DiagramFrame
            key={'feature-matrix-factoring-factoring-trinomials-simple-case-matrix'}
            id="factoring-factoring-trinomials-simple-case-matrix"
            title="Factoring Trinomials — Simple Case"
            source="/algebra/polynomials/factoring"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to factor a trinomial](!/algebra/polynomials/methods/factor-trinomials) →@`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame key={'obj5-procedure'} id="ac-method-steps" title="The AC method on one trinomial"
            source="/algebra/polynomials/factoring" related={false}
            before={"The example of this section, one step at a time. Press Next to carry out each step."}>
            <ProcedureV2 data={acMethodSteps} variant="worked" />
          </DiagramFrame>,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-sum-of-squares-irreducible'} id="sum-of-squares-irreducible" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule3,
          <div key={'unit-squares'} dangerouslySetInnerHTML={{ __html: demoUnits.squares }} />,
          `The sum a² + b² has no such rearrangement, and over the reals it does not factor.`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to factor a difference of squares](!/algebra/polynomials/methods/difference-of-squares) →@`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
                  <div key={'unit-perfect'} dangerouslySetInnerHTML={{ __html: demoUnits.perfect }} />,
          `The test in the text is the algebraic form of checking whether the corner fits.`,
        ]
    },

    // obj8: prose (with one extra lead-in sentence) + named-patterns reference table
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-cube-factors-irreducible'} id="cube-factors-irreducible" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule4,
          <DiagramFrame
            key={'feature-matrix-factoring-sum-difference-cubes-matrix'}
            id="factoring-sum-difference-cubes-matrix"
            title="Sum and Difference of Cubes"
            source="/algebra/polynomials/factoring"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to factor a sum or difference of cubes](!/algebra/polynomials/methods/sum-difference-of-cubes) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <Theorem key={'thm-linear-factorization'} id="linear-factorization" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-fundamental-theorem'} id="fundamental-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj9.contentAfterRule1,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'obj10-diagram'}
            id="factoring-strategy-decision"
            title="Which factoring technique?"
            source="/algebra/polynomials/factoring"
            before={"The same strategy as a map. The GCF comes out first, and from there the number of terms decides the route. Switch to Walk it to answer one question at a time for a polynomial of your own."}
            after={"Every route ends with the same two checks: inspect each factor again, then multiply back. A route that ends at Maybe irreducible is not a dead end; whether a polynomial factors depends on the numbers allowed, as the [next section](!#11) shows."}
          >
            <DecisionBox
              data={factoringDecision}
              theme={{ title: '#06357A', navy: '#06357A', accent: '#2563EB', warm: '#0284C7', warmInk: '#0369A1' }}
              variant="tree"
              direction="vertical"
            />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which factoring method should I use?](!/algebra/polynomials/methods/which-factoring-method) →@`,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <Theorem key={'thm-real-factorization'} id="real-factorization" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj11.contentAfterRule5,
          <div key={'unit-irreducible'} dangerouslySetInnerHTML={{ __html: demoUnits.irreducible }} />,
          `Real roots are what a quadratic needs to factor over ℝ; rational roots are what it needs over ℤ.`,
        ]
    },

    // obj12: prose + common-mistakes aggregation table
    {
        id:'formula-summary',
        title:sectionsContent.formulaSummary.title,
        link:sectionsContent.formulaSummary.link,
        content:[
          sectionsContent.formulaSummary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="factoring-formula-summary"
            title="Factoring patterns"
            source="/algebra/polynomials/factoring"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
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
            key={'feature-matrix-factoring-common-mistakes-matrix'}
            id="factoring-common-mistakes-matrix"
            title="Common Mistakes"
            source="/algebra/polynomials/factoring"
            related={false}
          >
            <FeatureMatrix data={fm_obj12Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="factoring-pitfalls"
            title="Common pitfalls in factoring polynomials"
            source="/algebra/polynomials/factoring"
            after={sectionsContent.obj12.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },

    // obj13: NEW capstone with summary table — factoring decision tree by structure
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'feature-matrix-factoring-summary-factoring-decision-tree-matrix'}
            id="factoring-summary-factoring-decision-tree-matrix"
            title="Summary: A Factoring Decision Tree"
            source="/algebra/polynomials/factoring"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj13-diagram'}
            id="factoring-decision-outline"
            title="A factoring decision tree"
            source="/algebra/polynomials/factoring"
          >
            <TaxonomyOutline data={factorOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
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
        title:`Factoring Polynomials FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Factoring Polynomials</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}/>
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