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
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import { tableHeaders } from '@/app/styles/theme'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import powersRootsLogsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-powers-roots-logarithms'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Exponential functions f(x) = aˣ, where the exponent becomes the variable. The page covers notation, the basic shape of growth and decay, the key properties such as domain, range and the horizontal asymptote, how exponentials compare with power functions, and Euler's number e.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="52" x2="72" y2="52" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 54.3 L8.8 54.3 L9.6 54.2 L10.4 54.2 L11.2 54.2 L12.0 54.1 L12.8 54.1 L13.6 54.0 L14.4 53.9 L15.2 53.9 L16.0 53.8 L16.8 53.8 L17.6 53.7 L18.4 53.6 L19.2 53.5 L20.0 53.5 L20.8 53.4 L21.6 53.3 L22.4 53.2 L23.2 53.1 L24.0 53.0 L24.8 52.9 L25.6 52.8 L26.4 52.6 L27.2 52.5 L28.0 52.4 L28.8 52.2 L29.6 52.1 L30.4 51.9 L31.2 51.7 L32.0 51.6 L32.8 51.4 L33.6 51.2 L34.4 51.0 L35.2 50.8 L36.0 50.5 L36.8 50.3 L37.6 50.0 L38.4 49.8 L39.2 49.5 L40.0 49.2 L40.8 48.9 L41.6 48.5 L42.4 48.2 L43.2 47.8 L44.0 47.4 L44.8 47.0 L45.6 46.6 L46.4 46.1 L47.2 45.7 L48.0 45.2 L48.8 44.6 L49.6 44.1 L50.4 43.5 L51.2 42.9 L52.0 42.2 L52.8 41.5 L53.6 40.8 L54.4 40.1 L55.2 39.3 L56.0 38.4 L56.8 37.5 L57.6 36.6 L58.4 35.6 L59.2 34.6 L60.0 33.5 L60.8 32.3 L61.6 31.1 L62.4 29.8 L63.2 28.5 L64.0 27.1 L64.8 25.6 L65.6 24.0 L66.4 22.4 L67.2 20.6 L68.0 18.8 L68.8 16.8 L69.6 14.8 L70.4 12.6 L71.2 10.4 L72.0 8.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.0 8.0 L8.8 10.4 L9.6 12.6 L10.4 14.8 L11.2 16.8 L12.0 18.8 L12.8 20.6 L13.6 22.4 L14.4 24.0 L15.2 25.6 L16.0 27.1 L16.8 28.5 L17.6 29.8 L18.4 31.1 L19.2 32.3 L20.0 33.5 L20.8 34.6 L21.6 35.6 L22.4 36.6 L23.2 37.5 L24.0 38.4 L24.8 39.3 L25.6 40.1 L26.4 40.8 L27.2 41.5 L28.0 42.2 L28.8 42.9 L29.6 43.5 L30.4 44.1 L31.2 44.6 L32.0 45.2 L32.8 45.7 L33.6 46.1 L34.4 46.6 L35.2 47.0 L36.0 47.4 L36.8 47.8 L37.6 48.2 L38.4 48.5 L39.2 48.9 L40.0 49.2 L40.8 49.5 L41.6 49.8 L42.4 50.0 L43.2 50.3 L44.0 50.5 L44.8 50.8 L45.6 51.0 L46.4 51.2 L47.2 51.4 L48.0 51.6 L48.8 51.7 L49.6 51.9 L50.4 52.1 L51.2 52.2 L52.0 52.4 L52.8 52.5 L53.6 52.6 L54.4 52.8 L55.2 52.9 L56.0 53.0 L56.8 53.1 L57.6 53.2 L58.4 53.3 L59.2 53.4 L60.0 53.5 L60.8 53.5 L61.6 53.6 L62.4 53.7 L63.2 53.8 L64.0 53.8 L64.8 53.9 L65.6 53.9 L66.4 54.0 L67.2 54.1 L68.0 54.1 L68.8 54.2 L69.6 54.2 L70.4 54.2 L71.2 54.3 L72.0 54.3" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="64" y="14" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">2&#739;</text><text x="24" y="24" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">(&#189;)&#739;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">growth and decay</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Cases for f(x) = a^x"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Case","features":[{"id":"c1","name":"Example value of a","type":"text"},{"id":"c2","name":"Behavior of f(x) = aˣ","type":"text"},{"id":"c3","name":"Special note","type":"text"}],"items":[{"id":"r1","name":"Growth (a > 1)","values":{"c1":"2, 10, e","c2":"strictly increasing; asymptote y = 0 on the left","c3":"typical \"exponential growth\" curve"}},{"id":"r2","name":"Decay (0 < a < 1)","values":{"c1":"1⁄2, 1⁄3, 0.9","c2":"strictly decreasing; asymptote y = 0 on the right","c3":"mirror image of growth across the y-axis"}},{"id":"r3","name":"Natural exponential","values":{"c1":"a = e ≈ 2.718","c2":"growth with rate equal to value at every point","c3":"the privileged base in calculus and modeling"}},{"id":"r4","name":"Excluded: a = 1","values":{"c1":"a = 1","c2":"constant: f(x) = 1 for every x","c3":"not classified as an exponential function"}},{"id":"r5","name":"Excluded: a ≤ 0","values":{"c1":"a = 0, a < 0","c2":"no continuous definition for irrational x","c3":"see [irrational exponents](!/algebra/powers/irrational-exponents) for why a > 0 is required"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Exponential vs Power Functions"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"x","features":[{"id":"c1","name":"x² (polynomial)","type":"text"},{"id":"c2","name":"2ˣ (exponential)","type":"text"},{"id":"c3","name":"Leader","type":"text"}],"items":[{"id":"r1","name":"2","values":{"c1":"4","c2":"4","c3":"tied"}},{"id":"r2","name":"3","values":{"c1":"9","c2":"8","c3":"polynomial"}},{"id":"r3","name":"10","values":{"c1":"100","c2":"1,024","c3":"exponential"}},{"id":"r4","name":"20","values":{"c1":"400","c2":"1,048,576","c3":"exponential (by ≈ 2,600×)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Key Properties"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property","features":[{"id":"c1","name":"Value","type":"text"},{"id":"c2","name":"Why","type":"text"}],"items":[{"id":"r1","name":"Domain","values":{"c1":"all real numbers","c2":"aˣ is defined for every real x when a > 0"}},{"id":"r2","name":"Range","values":{"c1":"(0, ∞)","c2":"aˣ > 0 for every real x"}},{"id":"r3","name":"Horizontal asymptote","values":{"c1":"y = 0","c2":"curve approaches but never reaches the x-axis"}},{"id":"r4","name":"y-intercept","values":{"c1":"(0, 1)","c2":"a⁰ = 1 for any positive a"}},{"id":"r5","name":"x-intercept","values":{"c1":"none","c2":"aˣ is never 0"}},{"id":"r6","name":"Monotonicity","values":{"c1":"one-to-one","c2":"strictly increasing if a > 1; strictly decreasing if 0 < a < 1"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Basic Shape"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Growth (a > 1)","type":"text"},{"id":"c2","name":"Decay (0 < a < 1)","type":"text"}],"items":[{"id":"r1","name":"Direction","values":{"c1":"strictly increasing","c2":"strictly decreasing"}},{"id":"r2","name":"As x → +∞","values":{"c1":"grows without bound","c2":"approaches 0"}},{"id":"r3","name":"As x → −∞","values":{"c1":"approaches 0","c2":"grows without bound"}},{"id":"r4","name":"Where y = 0 is approached","values":{"c1":"on the left","c2":"on the right"}},{"id":"r5","name":"Steepness driver","values":{"c1":"larger a → steeper rise","c2":"a closer to 0 → faster decay"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve compound interest problems", href: "/algebra/methods/compound-interest-problems", desc: "A = P(1 + r/n)^(nt) and A = Pe^(rt): find the amount, the principal, the time or the rate.", level: "applied", here: "#6" },
      { skill: "Solve exponential growth and decay problems", href: "/algebra/methods/exponential-growth-decay-problems", desc: "Populations, half-lives, depreciation: build the model, find the rate, solve for the time.", level: "applied", here: "#6" },
    ] },
    { title: "More algebra methods", items: [
      { skill: "Solve an exponential equation by matching bases", href: "/algebra/methods/exponential-equations-same-base", desc: "Write both sides as powers of one base, then set the exponents equal.", level: "composite" },
      { skill: "Solve an exponential equation with logarithms", href: "/algebra/methods/exponential-equations-logarithms", desc: "Isolate the power, take a log of both sides, bring the exponent down, solve.", level: "composite" },
      { skill: "Sum a finite geometric series", href: "/algebra/methods/geometric-series-sum", desc: "Count the terms, then $S_n = a_1\\frac{1 - r^n}{1 - r}$.", level: "composite" },
      { skill: "Sum an infinite geometric series", href: "/algebra/methods/infinite-geometric-series", desc: "Check $|r| < 1$, then $S = \\frac{a_1}{1 - r}$; also turns repeating decimals into fractions.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/methods", label: "All algebra methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/powers/exponential-functions')

  const keyWords = [
  "exponential function",
  "exponential growth",
  "exponential decay",
  "f(x) = a^x",
  "natural exponential function",
  "e^x",
  "Euler's number e",
  "exponential vs polynomial",
  "exponential graph",
  "horizontal asymptote",
  "exponential function properties",
  "base of exponential",
  "exponential function domain range",
  "exponential curve",
  "exponential growth rate"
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

  // obj2 — comparison: growth vs decay shape
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Growth &nbsp;(a &gt; 1)</th>
      <th style="${tableHeaders.comparison}">Decay &nbsp;(0 &lt; a &lt; 1)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Direction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly increasing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly decreasing</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">As x → +∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows without bound</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">approaches 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">As x → −∞</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">approaches 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">grows without bound</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Where y = 0 is approached</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">on the left</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">on the right</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Steepness driver</td>
      <td style="padding: 12px 15px; color: #34495e;">larger a → steeper rise</td>
      <td style="padding: 12px 15px; color: #34495e;">a closer to 0 → faster decay</td>
    </tr>
  </tbody>
</table>
`

  // obj3 — aggregation: properties shared by all exponential functions
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Value</th>
      <th style="${tableHeaders.aggregation}">Why</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">all real numbers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> is defined for every real x when a &gt; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, ∞)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> &gt; 0 for every real x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Horizontal asymptote</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">curve approaches but never reaches the x-axis</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">y-intercept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(0, 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>0</sup> = 1 for any positive a</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x-intercept</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>x</sup> is never 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Monotonicity</td>
      <td style="padding: 12px 15px; color: #34495e;">one-to-one</td>
      <td style="padding: 12px 15px; color: #34495e;">strictly increasing if a &gt; 1; strictly decreasing if 0 &lt; a &lt; 1</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — aggregation / data: numerical comparison of x^2 (polynomial) vs 2^x (exponential)
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">x</th>
      <th style="${tableHeaders.aggregation} text-align: center;">x<sup>2</sup> &nbsp;(polynomial)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">2<sup>x</sup> &nbsp;(exponential)</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Leader</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">tied</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">9</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">polynomial</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">10</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">100</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">1,024</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">exponential</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">20</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">400</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">1,048,576</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">exponential &nbsp;(by ≈ 2,600×)</td>
    </tr>
  </tbody>
</table>
`

  // obj7 — summary: capstone taxonomy of all cases for f(x) = a^x
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Case</th>
      <th style="${tableHeaders.summary}">Example value of a</th>
      <th style="${tableHeaders.summary}">Behavior of f(x) = a<sup>x</sup></th>
      <th style="${tableHeaders.summary}">Special note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Growth &nbsp;(a &gt; 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2, 10, e</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly increasing; asymptote y = 0 on the left</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">typical "exponential growth" curve</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Decay &nbsp;(0 &lt; a &lt; 1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1⁄2, 1⁄3, 0.9</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">strictly decreasing; asymptote y = 0 on the right</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mirror image of growth across the y-axis</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Natural exponential</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = e ≈ 2.718</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">growth with rate equal to value at every point</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the privileged base in calculus and modeling</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Excluded: a = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a = 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">constant: f(x) = 1 for every x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">not classified as an exponential function</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Excluded: a ≤ 0</td>
      <td style="padding: 12px 15px; color: #34495e;">a = 0, a &lt; 0</td>
      <td style="padding: 12px 15px; color: #34495e;">no continuous definition for irrational x</td>
      <td style="padding: 12px 15px; color: #34495e;">see <a href="/algebra/powers/irrational-exponents" style="${linkStyle}">irrational exponents</a> for why a &gt; 0 is required</td>
    </tr>
  </tbody>
</table>
`

    // Concept introduction (section 1, "The Conceptual Shift") — template G,
    // exclusion. Running instance: f(x) = 2^x, among six expressions with a
    // power in them. Old obj1 text is kept in sectionsContent.obj1, unused;
    // its four paragraphs and the twoToX demo frame with its line are carried
    // in unchanged.
    const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
    const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
      cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
    const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
    const ciCandTable = ciTableOpen(['expression', 'base', 'exponent']) +
      ciRow(['2⁵', '2', '5']) +
      ciRow(['x²', 'x', '2'], { shade: true }) +
      ciRow(['2ˣ', '2', 'x']) +
      ciRow(['(1/2)ˣ', '1/2', 'x'], { shade: true }) +
      ciRow(['1ˣ', '1', 'x']) +
      ciRow(['(−2)ˣ', '−2', 'x'], { shade: true, last: true }) +
      '</tbody></table>'
    const ciSortTable = ciTableOpen(['expression', 'what happens as x varies', 'exponential function?']) +
      ciRow(['2⁵', 'nothing varies: it is the number 32', 'no']) +
      ciRow(['x²', 'the base varies; a parabola', 'no'], { shade: true }) +
      ciRow(['2ˣ', '1, 2, 4, 8, … rising steadily', 'yes'], { color: '#2563EB', cols: [2] }) +
      ciRow(['(1/2)ˣ', '1, 1/2, 1/4, … falling steadily', 'yes'], { shade: true, color: '#2563EB', cols: [2] }) +
      ciRow(['1ˣ', 'always 1: no growth at all', 'no']) +
      ciRow(['(−2)ˣ', 'undefined at x = 1/2: no real square root of −2', 'no'], { shade: true, last: true }) +
      '</tbody></table>'

    const sectionsContent={
obj0: {
  title: `Key Terms`,
  content: `
## Function Concepts
 
- [Exponential Function](!/algebra/definitions#exponential_function) — $f(x) = a^x$ with fixed positive base, variable exponent
- [Base (of a Power)](!/algebra/definitions#base_(of_a_power)) — $a > 1$ gives growth, $0 < a < 1$ gives decay
- [Zero Exponent](!/algebra/definitions#zero_exponent) — $a^0 = 1$ guarantees the graph passes through $(0, 1)$
- [Euler's Number (e)](!/algebra/definitions#euler's_number_(e)) — the base of the natural exponential $e^x$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
    obj1: {
  title: `The Conceptual Shift`,
  content: `The expression $2^5$ is a computation — it takes a fixed base and a fixed exponent and produces the number $32$. The expression $x^2$ is a [polynomial](!/algebra/polynomials) — the base varies while the exponent stays at $2$.

The expression $2^x$ is something different. The base is locked at $2$ and the exponent $x$ is free to be any real number. As $x$ changes, $2^x$ traces out a curve: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^{-1} = \\frac{1}{2}$, $2^{1/2} = \\sqrt{2}$.

This is the defining feature of an exponential function: a constant base raised to a variable exponent. The function $f(x) = a^x$, with $a > 0$ and $a \\neq 1$, assigns to every real number $x$ a positive output determined by the [laws of exponents](!/algebra/powers/exponent-rules/).

The shift from "evaluate $a^n$ for a specific $n$" to "study $a^x$ as $x$ ranges over all reals" is the transition from arithmetic to function behavior — from individual calculations to a complete curve.`,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
    title: `Exponential Notation Conventions`,
    lead: `The letter no one is allowed to solve for, the spelling that saves tall exponents, and the parameter dress code of every growth model.`,
    inherited: `The superscript machinery — [natural](!/algebra/powers/natural-exponents#notation), [negative](!/algebra/powers/negative-exponents#notation) and [rational exponents](!/algebra/powers/rational-exponents#notation); the $a^x$-versus-$x^n$ distinction is the body's own **Exponential vs Power Functions** below.`,
    entries: [
      {
        id: 'euler-e',
        tex: `$e \\approx 2.71828\\ldots$`,
        read: `e — Euler's number`,
        means: `A reserved letter: $e$ is a fixed irrational constant, never an unknown. The property that earns it the reservation is in **Euler's Number e** below. The letter itself is Euler's, from his 1727 papers, and mathematics has kept it ever since.`,
        cases: `In $e^x$ it is a base like any other — every law of exponents applies unchanged; only its calculus behavior is special.`,
        alsoWritten: `Nothing — $e$ has no variant, which is the point. Renaming it breaks the one convention every text shares.`,
        confusedWith: `A variable to solve for — the classic student move of “dividing by e”. Also the calculator keys: the constant lives on @[e^x]@ or @[e]@, while the @[E]@ of @[2E3]@ means $2 \\times 10^3$ — same letter on the keypad, unrelated meaning.`,
      },
      {
        id: 'exp-notation',
        tex: `$\\exp(x) = e^x$`,
        read: `exp of x`,
        means: `The functional spelling of $e^x$. Same object, different typography — $\\exp$ puts the exponent on the line, at full size, inside parentheses.`,
        cases: `It earns its keep when the exponent is an expression: $\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$ stays readable where a stacked superscript shrinks to illegibility. Standard in analysis, statistics, and as the function name in every programming language.`,
        alsoWritten: `$\\exp_a(x)$ for a general base $a^x$, in texts that want the functional form throughout.`,
        confusedWith: `A new function. $\\exp$ computes nothing $e^x$ does not — choosing between them is pure typesetting, not mathematics.`,
      },
      {
        id: 'growth-model',
        tex: `$P(t) = P_0\\, e^{kt}$`,
        read: `P of t equals P-naught, e to the k t`,
        means: `The dress code of exponential models. The subscript zero marks the initial value — $P_0 = P(0)$, read “P-naught” — and $k$ is the growth constant, with the sign carrying the verdict: $k > 0$ growth, $k < 0$ decay.`,
        cases: `The discrete cousin $a \\cdot b^x$ wears the same roles differently: $a$ is the initial value, $b$ the per-step factor, with $b > 1$ versus $0 < b < 1$ replacing the sign of $k$.`,
        alsoWritten: `$N_0$, $y_0$, $A_0$ — the naught-subscript convention travels with whatever letter names the quantity; physics reads all of them as “initial”.`,
        confusedWith: `$P_0$ as “P times zero” or a power. The subscript is a label — it evaluates nothing and multiplies nothing; it names the $t = 0$ snapshot.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/powers`,
    parentLabel: `Powers`,
  },

obj2: {
  title: `Basic Shape`,
  content: `The graph of $f(x) = a^x$ takes one of two forms, depending on whether the base is greater than $1$ or between $0$ and $1$.


When $a > 1$, the function grows. For large negative values of $x$, $a^x$ is close to zero — positive but tiny. At $x = 0$, the function passes through $(0, 1)$ because $a^0 = 1$. As $x$ increases, $a^x$ rises with accelerating steepness. The curve climbs slowly at first, then explosively.

When $0 < a < 1$, the function decays. The curve is a mirror image — high on the left, passing through $(0, 1)$, and falling toward zero on the right. Each step to the right multiplies by a fraction, shrinking the output.

`,
  contentAfterRule1: `

The larger the base (when $a > 1$), the steeper the growth. The function $10^x$ rises far more aggressively than $2^x$. The closer the base is to $1$ from either side, the flatter the curve — $1.01^x$ grows, but barely.

@academic[pitfall,aside:true,width:35%:Expecting a larger base to decay faster
Carrying "larger base, steeper curve" over to decay makes $0.9^x$ look like the faster fall. But $0.9^3 = 0.729$ while $0.5^3 = 0.125$: the base nearer $0$ decays faster.
[Read more](!#pitfall-expecting-a-larger-base-to-decay-faster)]@

For a decay curve, every step from $x$ to $x + 1$ multiplies the output by the base, a number below $1$. Starting from $(0, 1)$, three steps to the right leave the curve at height $a^3$, so two decay curves are compared by how much of the output each one keeps per step.`,
  before: ``,
  after: ``,
  link: '',
},


obj3: {
  title: `Key Properties`,
  content: `Every exponential function $f(x) = a^x$ with $a > 0$ and $a \\neq 1$ shares the same structural properties.

The domain is all real numbers. Every real $x$ — positive, negative, zero, rational, [irrational](!/algebra/powers/irrational-exponents) — produces a well-defined output, because the base is positive.

The range is $(0, \\infty)$. The output is always positive — never zero, never negative. No matter how far left the curve extends, it approaches the horizontal axis but never reaches it.

@academic[pitfall,aside:true,width:35%:Making the output negative for a negative exponent
Reading $2^{-3}$ as $-8$, or as $-6$, puts points of the curve below the axis. A negative exponent takes a reciprocal, not a sign: $2^{-3} = \\frac{1}{8}$, small but positive.
[Read more](!#pitfall-making-the-output-negative-for-a-negative-exponent)]@

The horizontal asymptote is the line $y = 0$. For $a > 1$, the curve approaches zero as $x \\to -\\infty$. For $0 < a < 1$, it approaches zero as $x \\to +\\infty$. In neither case does the function touch the axis.

The function is one-to-one. When $a > 1$, it is strictly increasing — different inputs always produce different outputs. When $0 < a < 1$, it is strictly decreasing. This is the property that makes [exponential equations](!/algebra/powers/exponential-equations) and [inequalities](!/algebra/powers/exponential-inequalities) solvable: $a^x = a^y$ implies $x = y$.

There is no x-intercept. Since $a^x > 0$ for all $x$, the graph never crosses the horizontal axis.`,
  before: ``,
  after: ``,
  link: '',
},

obj4: {
  title: `Exponential vs Power Functions`,
  content: `The expressions $x^2$ and $2^x$ look similar on paper but behave in fundamentally different ways. In $x^2$, the variable is the base — this is a power function, a [polynomial](!/algebra/polynomials). In $2^x$, the variable is the exponent — this is an exponential function.

@academic[pitfall,aside:true,width:35%:Swapping the base and the exponent
Evaluating $2^x$ as if it were $x^2$ gives $25$ at $x = 5$ and $1$ at $x = -1$. With the variable in the exponent, $2^5 = 32$ and $2^{-1} = \\frac{1}{2}$.
[Read more](!#pitfall-swapping-the-base-and-the-exponent)]@

For small positive values of $x$, the polynomial can dominate. At $x = 2$, $x^2 = 4$ while $2^x = 4$ — they are equal. At $x = 3$, $x^2 = 9$ while $2^x = 8$ — the polynomial is still ahead.

But exponential growth eventually overtakes any polynomial, no matter the degree. At $x = 10$, $x^2 = 100$ while $2^x = 1024$. At $x = 20$, $x^2 = 400$ while $2^x = 1{,}048{,}576$. The gap does not just widen — it accelerates.


This holds for polynomials of any degree. The function $2^x$ eventually surpasses $x^{10}$, $x^{100}$, even $x^{1000}$. Exponential growth multiplies by a fixed factor at each step, while polynomial growth adds a fixed power. Repeated multiplication always wins in the long run.

How long "eventually" takes depends on the degree. A step from $x$ to $x + 1$ multiplies $2^x$ by $2$, but it multiplies $x^{10}$ by $\\left(1 + \\frac{1}{x}\\right)^{10}$. For small $x$ that second factor is the larger one, so the polynomial first pulls further ahead, and the exponential has to win back the whole lead before it can pass.`,
  before: ``,
  after: ``,
  link: '',
},


obj5: {
  title: `Euler's Number $e$`,
  content: `Among all possible bases for an exponential function, one holds a privileged position: the irrational number $e \\approx 2.71828$.

The function $f(x) = e^x$ is called the natural exponential function. Its defining property is that the rate at which it grows at any point equals the value of the function at that point. At $x = 0$, the function equals $1$ and is growing at rate $1$. At $x = 1$, the function equals $e \\approx 2.718$ and is growing at rate $\\approx 2.718$. The output and the growth rate are always identical.

No other base has this property. The function $2^x$ grows at a rate proportional to its value, but not equal to it — a correction factor is needed. The function $3^x$ overshoots. Only $e^x$ achieves exact self-replication of value and rate.

This property makes $e^x$ central to calculus, differential equations, compound interest calculations at continuous rates, and mathematical modeling across the sciences. The full development of why $e$ takes this value and what follows from it belongs to those subjects — but its origin lies here, in the extension of exponentiation to all real numbers.`,
  before: ``,
  after: ``,
  link: '',
},


obj6: {
  title: `Where to Go Next`,
  content: `This page marks the boundary of the powers section and the beginning of several deeper topics that build on exponential functions.

**Logarithms** are the inverse operation of exponentiation. If $a^x = b$, then $x = \\log_a(b)$. Every law of exponents has a corresponding logarithmic identity, and the two subjects are inseparable. Logarithms will be covered in their own dedicated section.

**Transformations of exponential functions** — shifts, reflections, stretches — modify the basic curve $a^x$ into forms like $3 \\cdot 2^{x-1} + 5$. These belong to the broader study of function transformations.

**Calculus of exponential functions** — derivatives and integrals of $a^x$ and $e^x$ — represents one of the most elegant chapters in mathematics, where the self-replicating property of $e^x$ reaches its full expression.

**Applications** draw on all of the above. Compound interest, population growth, radioactive decay, cooling processes, and probability distributions all rest on exponential functions — and on the exponent framework developed across this entire section, from the first definition of $a^n$ as repeated multiplication to the continuous curve of $a^x$ for all real $x$.`,
  before: ``,
  after: ``,
  link: '',
},
    obj7:{
      title:`Summary of Cases for $f(x) = a^x$`,
      content:`The behavior of $f(x) = a^x$ depends entirely on which interval the base sits in. The table below collects every case the framework distinguishes — growth, decay, the natural exponential, and the values of $a$ that are excluded — as a single reference for the complete exponential family.`,
      before:``,
      after:``,
      link:'',
  
    },
    obj16: {
      title: `Common Pitfalls`,
      content: `Three mistakes come up again and again when working with $f(x) = a^x$. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before: ``,
      after: `All three slips lose sight of the roles in $a^x$: the base $a$ is fixed and $x$ is the exponent. A base nearer $0$ shrinks faster, a negative exponent gives a reciprocal rather than a negative number, and swapping base and exponent turns the exponential into a power function. Two facts catch the last two at once: every exponential takes only positive values, and every graph of $a^x$ passes through $(0, 1)$. The first is caught by computing both functions after the same number of steps.`,
      link: '',
    },
    obj8:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj9:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj10:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj11:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj12:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
    },
    obj13:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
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
  title: "When the Exponent Becomes the Variable",
  content: `Everything in this section so far has treated the exponent as a known quantity — a specific number, whether [natural](!/algebra/powers/natural-exponents), [negative](!/algebra/powers/negative-exponents), [rational](!/algebra/powers/rational-exponents), or [irrational](!/algebra/powers/irrational-exponents). The base was computed and the exponent told you what to do with it. Exponential functions reverse that relationship: the base is fixed and the exponent roams freely across all real numbers, turning a single arithmetic operation into a function with a distinctive shape and remarkable properties.`
}



// FAQ pass 2026-10-31: kept all five questions. Added (-2)^x as a non-example
// (the opening classification tables), every base drawing one rescaled curve
// (fact box under "Basic Shape"), which of 0.9^x and 0.5^x decays faster
// (decay-base pitfall) and when 2^x overtakes x^10 (fact box under
// "Exponential vs Power Functions").
const faqQuestions = {
  obj1: {
    question: "Does $\\exp(x)$ mean something different from $e^x$?",
    answer: "No, they are the same function written two ways. The choice is typesetting, not mathematics. The functional spelling earns its keep when the exponent is bulky: $\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$ stays legible where a stacked superscript shrinks to nothing. It is also the function name in essentially every programming language and statistics package.",
    sectionId: "notation"
  },
  obj2: {
    question: "Can you solve for $e$, or divide both sides by it?",
    answer: "No. $e$ is a fixed constant, roughly $2.71828$, not an unknown, so cancelling it is the same error as cancelling the $2$ in $2^x$. You can divide by $e^x$, which is a quantity, but never solve for $e$ itself. On a calculator, note that the @[E]@ in @[2E3]@ is unrelated: it means $2 \\times 10^3$.",
    sectionId: "notation"
  },
  obj3: {
    question: "In $P(t) = P_0 e^{kt}$, what do $P_0$ and $k$ stand for?",
    answer: "$P_0$ is the initial value, the amount at $t = 0$, read aloud as \"P-naught\". The subscript is a label: it multiplies nothing and is not a power. The constant $k$ sets the pace, and its sign carries the verdict, with $k > 0$ meaning growth and $k < 0$ meaning decay. Other letters follow the same convention: $N_0$, $y_0$, $A_0$.",
    sectionId: "notation"
  },
  obj4: {
    question: "Why does exponential growth always beat polynomial growth?",
    answer: "Because exponential growth multiplies by a fixed factor at every step while polynomial growth only adds a fixed power. The polynomial can lead early: at $x = 3$, $x^2 = 9$ beats $2^x = 8$. By $x = 20$, $x^2 = 400$ against $2^x = 1{,}048{,}576$. This holds for any degree, so $2^x$ eventually passes $x^{100}$ as well.",
    sectionId: "4"
  },
  obj5: {
    question: "What are the domain and range of an exponential function?",
    answer: "The domain is every real number, since a positive base raised to any real exponent is defined. The range is $(0, \\infty)$: outputs are always strictly positive, never zero and never negative. That is why the line $y = 0$ is a horizontal asymptote the curve approaches but never touches, and why the graph has no x-intercept.",
    sectionId: "3"
  },
  obj6: {
    question: "Is $(-2)^x$ an exponential function?",
    answer: "No. A negative base cannot be raised to every real power: $(-2)^{1/2}$ would be a square root of $-2$, which is not a real number, and every irrational $x$ fails too, so there is no curve. For whole-number $x$ it still makes sense, as the alternating sequence $1, -2, 4, -8, \\ldots$, but that is a sequence, not an exponential function. The base must be fixed, with $a > 0$ and $a \\neq 1$.",
    sectionId: "1"
  },
  obj7: {
    question: "Do all exponential functions have the same shape?",
    answer: "Yes, up to a sideways rescaling. Since $8 = 2^3$, the graph of $8^x = 2^{3x}$ is the graph of $2^x$ squeezed toward the y-axis by a factor of $3$. Every base $a > 0$, $a \\neq 1$, equals $2^k$ for one fixed $k$, so $a^x = 2^{kx}$; for decay bases $k$ is negative, which also mirrors the curve. All exponential graphs are one curve rescaled.",
    sectionId: "2"
  },
  obj8: {
    question: "Which decays faster, $0.9^x$ or $0.5^x$?",
    answer: "$0.5^x$ does. For decay the base nearer $0$ falls faster, the reverse of the growth rule that a larger base climbs faster. Each step to the right multiplies the output by the base, so after three steps $0.9^3 = 0.729$ keeps about $73\\%$ of the starting value while $0.5^3 = 0.125$ keeps only $12.5\\%$. The base nearer $1$ gives the flatter curve.",
    sectionId: "2"
  },
  obj9: {
    question: "How long does it take $2^x$ to overtake $x^{10}$?",
    answer: "Until $x$ is between $58$ and $59$. The polynomial does more than lead early, it pulls further ahead first: a step from $x$ to $x + 1$ doubles $2^x$ but multiplies $x^{10}$ by $\\left(1 + \\frac{1}{x}\\right)^{10}$, which is more than $2$ until $x = 14$. Only then does the exponential start winning back the whole lead. Against $x^{100}$ the crossing comes just past $x = 996$.",
    sectionId: "4"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Exponential Functions",
    "description": "Understand exponential functions f(x) = aˣ: growth vs decay, domain and range, horizontal asymptotes, comparison with polynomials, and Euler's number e.",
    "url": "https://www.learnmathclass.com/algebra/powers/exponential-functions",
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
      "name": "Exponential Functions"
    },
    "teaches": [
      "Definition of exponential functions f(x) = aˣ",
      "Exponential growth vs exponential decay",
      "Domain, range, and horizontal asymptote",
      "Exponential vs power functions",
      "Euler's number e and the natural exponential",
      "One-to-one property of exponentials",
      "Graph behavior based on base value"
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
        "name": "Powers",
        "item": "https://www.learnmathclass.com/algebra/powers"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Exponential Functions",
        "item": "https://www.learnmathclass.com/algebra/powers/exponential-functions"
      }
    ]
  }
}



  const fpTwoToX = { kind: 'pieces', svgTitle: 'Powers of 2 with a variable exponent trace the curve y = 2^x', xRange: [-2, 3.5], yRange: [-1, 9],
    pieces: [{ fn: (x) => 2 ** x, from: -2, to: 3.15, ends: [null, null], color: 'f' }],
    points: [{ x: 3, y: 8, label: '2³ = 8', pos: 'w' }, { x: 2, y: 4, label: '2² = 4', pos: 'w' }, { x: 1, y: 2, label: '2¹ = 2', pos: 'nw' },
      { x: 0, y: 1, label: '2⁰ = 1', pos: 'nw' }, { x: -1, y: 0.5, label: '2⁻¹ = 1/2', pos: 'nw' }, { x: 0.5, y: Math.SQRT2, label: '2^(1/2) = √2', pos: 'se' }],
    caption: 'A fixed base with a variable exponent: the points join into one curve' };
  const fpESlope = { kind: 'pieces', svgTitle: 'e^x has slope equal to its height: 1 at (0, 1), e at (1, e)', xRange: [-2, 2], yRange: [-1, 7],
    pieces: [
      { fn: (x) => x + 1, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-2, 2]] },
      { fn: (x) => Math.E * x, from: 99, to: 99, ends: [null, null], color: 'r', ghost: [[-0.37, 2]] },
      { fn: (x) => Math.exp(x), from: -2, to: 2, ends: [null, null], color: 'f', label: { text: 'y = eˣ', x: 1.75, y: 5.75, pos: 'w' } },
    ],
    points: [{ x: 0, y: 1, label: 'height 1, slope 1', pos: 'nw' }, { x: 1, y: Math.E, label: 'height e, slope e', pos: 'nw' }],
    notes: [{ x: -1.9, y: 6.4, text: 'dashed: tangent lines', pos: 'e', color: 'r' }],
    caption: 'eˣ is the base whose slope equals its height at every point' };

  const conceptIntroFigures = {
    candTable: ciCandTable,
    sortTable: ciSortTable,
  };

  const demoUnits = {
    twoToX: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTwoToX),
      caption: 'From single powers to a function',
      text: 'The section\'s values 2&#8315;&#185; = 1/2, 2&#8304; = 1, 2&#185; = 2, 2&#178; = 4, 2&#179; = 8 and 2^(1/2) = &#8730;2, plotted as points. With the base locked at 2 and the exponent free, they are no longer separate computations but points of one smooth curve, y = 2&#739;, defined for every real exponent.',
    }),
    eSlope: demoUnitFrame({
      svg: renderFunctionPlotV4(fpESlope),
      caption: 'The property that singles out e',
      text: 'The curve y = e&#739; with its tangent lines at two points (dashed). At (0, 1) the height is 1 and the tangent has slope 1; at (1, e) the height is e &#8776; 2.718 and the tangent has slope e. At every point the steepness of e&#739; equals its value, which no other base achieves.',
    }),
  };

  // MistakeFix batch 2, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'expecting-a-larger-base-to-decay-faster', name: `Expecting a larger base to decay faster`, errorAt: 0,
        what: `For growth curves, a larger base gives a steeper curve. The same rule is then carried over to bases between $0$ and $1$, and $0.9^x$ is taken to fall faster than $0.5^x$ because $0.9$ is the larger number.`,
        wrong: [`$0.9 > 0.5$, so $0.9^x$ is judged the faster decay.`],
        right: [`Compare the two curves after the same number of steps.`, `$$0.9^3 = 0.729 \\qquad 0.5^3 = 0.125$$`, `After three steps $0.9^x$ still keeps about $73\\%$ of its starting value, while $0.5^x$ keeps only $12.5\\%$. The base nearer $0$ decays faster; the base nearer $1$ gives the flatter curve.`],
        why: `"larger base, steeper curve" is first learned on growth curves, where it is true, and it is applied without checking which side of $1$ the base lies on.`,
        check: `Write each decay base as the reciprocal of a growth base. $0.5^x = 2^{-x}$ is the mirror image of $2^x$, while $0.9^x = \\left(\\frac{10}{9}\\right)^{-x}$ mirrors the much flatter $\\left(\\frac{10}{9}\\right)^x$. The steeper growth curve has the steeper mirror image.` },
      { id: 'making-the-output-negative-for-a-negative-exponent', name: `Making the output negative for a negative exponent`, errorAt: 0,
        what: `A negative input is taken to give a negative output, as if the minus sign in the exponent passed on to the result. Some learners also multiply base and exponent, reading $2^{-3}$ as $2 \\cdot (-3)$.`,
        wrong: [`$$2^{-3} = -(2^3) = -8$$
or
$$2^{-3} = 2 \\cdot (-3) = -6$$`],
        right: [`A negative exponent means a reciprocal.`, `$$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$$`, `For negative $x$ the outputs of $2^x$ are fractions between $0$ and $1$, never negative numbers.`],
        why: `Elsewhere in arithmetic a minus sign makes a quantity negative, and the sign of the exponent is read the same way.`,
        check: `The range of every exponential function is $(0, \\infty)$, so a negative or zero output always signals an error. Stepping left from $x = 0$ halves $2^x$ each time: $1, \\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}$ at $x = 0, -1, -2, -3$, getting closer to $0$ without crossing it.` },
      { id: 'swapping-the-base-and-the-exponent', name: `Swapping the base and the exponent`, errorAt: 0,
        what: `The expressions $2^x$ and $x^2$ contain the same symbols, and the exponential is evaluated as if the variable were the base.`,
        wrong: [`At $x = 5$, $2^x$ is computed as $5^2 = 25$; at $x = -1$, as $(-1)^2 = 1$.`],
        right: [`The base stays $2$ and $x$ goes in the exponent.`, `$$2^5 = 32 \\qquad 2^{-1} = \\frac{1}{2}$$`],
        why: `In polynomials the letter almost always sits in the base, so the eye puts it there by habit.`,
        check: `Substitute $x = 0$. The exponential gives $2^0 = 1$, while the power function gives $0^2 = 0$. Every exponential graph passes through $(0, 1)$, so an output of $0$ at $x = 0$ means the roles were swapped.` },
    ],
  };

return {
  props:{
    pageTheorems,
    pitfallData,
    sectionsContent,
    introContent,
    obj2Table,
    obj3Table,
    obj4Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Exponential Functions: Growth, Decay & Euler's e | Learn Math Class",
      description: "Understand exponential functions f(x) = aˣ: growth vs decay, domain and range, horizontal asymptotes, comparison with polynomials, and Euler's number e.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/exponential-functions",
      name: "Exponential Functions"
    },
  }
}
   }

// export default function ExponentialFunctionsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function ExponentialFunctionsPage({ pageTheorems,  pitfallData,seoData, sectionsContent, introContent, obj2Table, obj3Table, obj4Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six expressions, each a base raised to a power. Which of them describe steady multiplicative growth or decay as x changes?`,
        content: [
          `All six look alike on the page — a number with a small raised number beside it. They differ in which part is allowed to change.`,
          ciTable('candTable'),
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Only two of them behave as exponential functions: 2^x and (1/2)^x.`,
        content: [
          ciTable('sortTable'),
        ],
      },
      {
        id: 'fault',
        lead: `2⁵ and x² fail on which part varies; 1^x and (−2)^x fail on the base.`,
        content: [
          `The expression $2^5$ is a computation — it takes a fixed base and a fixed exponent and produces the number $32$. The expression $x^2$ is a [polynomial](!/algebra/polynomials) — the base varies while the exponent stays at $2$.`,
          `$1^x$ has the right shape but a useless base: multiplying by $1$ never changes anything. $(-2)^x$ has a variable exponent, but a negative base cannot be raised to every real power — $(-2)^{1/2}$ is not a real number.`,
        ],
      },
      {
        id: 'rule',
        lead: `The rule: a fixed base, positive and different from 1, with the variable in the exponent.`,
        content: [
          `It is like money in an account that grows by the same percentage each year: the growth factor stays put, and time — the exponent — is what moves.`,
          `The expression $2^x$ is something different. The base is locked at $2$ and the exponent $x$ is free to be any real number. As $x$ changes, $2^x$ traces out a curve: $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^{-1} = \\frac{1}{2}$, $2^{1/2} = \\sqrt{2}$.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `An [exponential function](!/algebra/definitions#exponential_function) is a function $f(x) = a^x$ with a constant base $a > 0$, $a \\neq 1$, defined for every real $x$.`,
        formula: [
          `This is the defining feature of an exponential function: a constant base raised to a variable exponent. The function $f(x) = a^x$, with $a > 0$ and $a \\neq 1$, assigns to every real number $x$ a positive output determined by the [laws of exponents](!/algebra/powers/exponent-rules/).`,
        ],
        footer: `So $2^x$ and $\\left(\\frac{1}{2}\\right)^x$ are exponential functions; $2^5$, $x^2$, $1^x$ and $(-2)^x$ are not.`,
      },
      {
        id: 'kind',
        lead: `It is a whole curve rather than a single calculation: every real x gets a positive output.`,
        content: [
          `The shift from "evaluate $a^n$ for a specific $n$" to "study $a^x$ as $x$ ranges over all reals" is the transition from arithmetic to function behavior — from individual calculations to a complete curve.`,
          <div key={'unit-twoToX'} dangerouslySetInnerHTML={{ __html: demoUnits.twoToX }} />,
          `Every positive base a gives its own such curve through (0, 1).`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rejected expressions are still useful — just not as exponential functions.`,
        content: `$2^5$ is an ordinary number, $1^x$ is the constant function $1$, and $(-2)^x$ makes sense for whole-number $x$, as an alternating sequence $1, -2, 4, -8, \\dots$ And $x^2$ is a power function, a different family that grows far more slowly in the long run, as the section on [exponential vs power functions](!/algebra/powers/exponential-functions#4) shows.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the notation, the basic shape, the key properties, the comparison with power functions, and Euler's number $e$.`,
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
            sheet={powersRootsLogsNotationSheet}
            current={'/algebra/powers/exponential-functions'}
          />,
        ]
    },

    // obj2: prose + growth-vs-decay comparison table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-exponential-passes-0-1'} id="exponential-passes-0-1" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-exponential-functions-basic-shape-matrix'}
            id="exponential-functions-basic-shape-matrix"
            title="Basic Shape"
            source="/algebra/powers/exponential-functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          `@academic[punchline:Every exponential graph passes through $(0, 1)$; the base only decides whether it rises or falls, and how steeply.]@`,
        ]
    },

    // obj3: prose + shared properties aggregation table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'feature-matrix-exponential-functions-key-properties-matrix'}
            id="exponential-functions-key-properties-matrix"
            title="Key Properties"
            source="/algebra/powers/exponential-functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
        ]
    },

    // obj4: prose + numerical comparison (polynomial vs exponential) aggregation table
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-exponential-functions-exponential-vs-power-matrix'}
            id="exponential-functions-exponential-vs-power-matrix"
            title="Exponential vs Power Functions"
            source="/algebra/powers/exponential-functions"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <div key={'unit-eSlope'} dangerouslySetInnerHTML={{ __html: demoUnits.eSlope }} />,
          `This is why e appears wherever growth is proportional to the current amount.`,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve compound interest problems](!/algebra/methods/compound-interest-problems) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve exponential growth and decay problems](!/algebra/methods/exponential-growth-decay-problems) →@`,
        ]
    },

    // obj7: NEW capstone with summary table — case taxonomy for f(x) = a^x
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'feature-matrix-exponential-functions-summary-cases-f-matrix'}
            id="exponential-functions-summary-cases-f-matrix"
            title="Summary of Cases for f(x) = a^x"
            source="/algebra/powers/exponential-functions"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
            id="exponential-function-pitfalls"
            title="Common pitfalls with exponential functions"
            source="/algebra/powers/exponential-functions"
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
        title:`Exponential Functions FAQ`,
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
    //     id:'8',
    //     title:sectionsContent.obj8.title,
    //     link:sectionsContent.obj8.link,
    //     content:[
    //       sectionsContent.obj8.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Exponential Functions</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/algebra/powers/exponential-functions" />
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