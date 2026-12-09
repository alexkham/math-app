
// tables-optimized: v4 | 2026-05-24 | 4 tables (obj2 comparison, obj7 aggregation, obj8 aggregation, obj11 summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import functionFTCDiagrams from '@/app/components/functions/ftc/functionFTCDiagrams'
import functionRiemannDiagrams from '@/app/components/functions/riemann/functionRiemannDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import integralsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/calculus-integrals'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Integration is the mathematics of accumulation. The page explains the two types of integrals, definite and indefinite, the notation, and maps the whole topic: the integration rules, techniques, special integrals, improper integrals and how to evaluate integrals in practice.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><polygon points="25.5,58.0 25.5,49.0 26.0,48.8 26.6,48.7 27.2,48.5 27.8,48.3 28.4,48.2 28.9,48.0 29.5,47.8 30.1,47.6 30.7,47.3 31.3,47.1 31.9,46.9 32.4,46.7 33.0,46.4 33.6,46.2 34.2,45.9 34.8,45.6 35.3,45.4 35.9,45.1 36.5,44.8 37.1,44.5 37.7,44.2 38.3,43.9 38.8,43.6 39.4,43.2 40.0,42.9 40.6,42.6 41.2,42.2 41.7,41.9 42.3,41.5 42.9,41.1 43.5,40.7 44.1,40.4 44.7,40.0 45.2,39.6 45.8,39.2 46.4,38.7 47.0,38.3 47.6,37.9 48.1,37.4 48.7,37.0 49.3,36.5 49.9,36.1 50.5,35.6 51.1,35.1 51.6,34.7 52.2,34.2 52.8,33.7 53.4,33.2 54.0,32.6 54.5,32.1 55.1,31.6 55.7,31.1 56.3,30.5 56.9,30.0 57.5,29.4 58.0,28.8 58.6,28.3 59.2,27.7 59.8,27.1 60.4,26.5 60.4,58.0" fill="#FAC775" fill-opacity="0.55"/><line x1="8" y1="58" x2="72" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="13.818181818181818" y1="8" x2="13.818181818181818" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 50.1 L8.8 50.2 L9.6 50.3 L10.4 50.4 L11.2 50.4 L12.0 50.5 L12.8 50.5 L13.6 50.5 L14.4 50.5 L15.2 50.5 L16.0 50.4 L16.8 50.4 L17.6 50.3 L18.4 50.3 L19.2 50.2 L20.0 50.1 L20.8 50.0 L21.6 49.8 L22.4 49.7 L23.2 49.5 L24.0 49.4 L24.8 49.2 L25.6 49.0 L26.4 48.7 L27.2 48.5 L28.0 48.3 L28.8 48.0 L29.6 47.7 L30.4 47.5 L31.2 47.2 L32.0 46.8 L32.8 46.5 L33.6 46.2 L34.4 45.8 L35.2 45.4 L36.0 45.0 L36.8 44.6 L37.6 44.2 L38.4 43.8 L39.2 43.4 L40.0 42.9 L40.8 42.4 L41.6 41.9 L42.4 41.5 L43.2 40.9 L44.0 40.4 L44.8 39.9 L45.6 39.3 L46.4 38.7 L47.2 38.2 L48.0 37.6 L48.8 36.9 L49.6 36.3 L50.4 35.7 L51.2 35.0 L52.0 34.4 L52.8 33.7 L53.6 33.0 L54.4 32.3 L55.2 31.5 L56.0 30.8 L56.8 30.0 L57.6 29.3 L58.4 28.5 L59.2 27.7 L60.0 26.9 L60.8 26.0 L61.6 25.2 L62.4 24.4 L63.2 23.5 L64.0 22.6 L64.8 21.7 L65.6 20.8 L66.4 19.9 L67.2 18.9 L68.0 18.0 L68.8 17.0 L69.6 16.0 L70.4 15.0 L71.2 14.0 L72.0 13.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">&#8747; f(x) dx</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Two Types of Integrals"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Definite integral ∫ₐ$^{b}$ f(x) dx","type":"text"},{"id":"c2","name":"Indefinite integral ∫ f(x) dx","type":"text"}],"items":[{"id":"r1","name":"Bounds of integration","values":{"c1":"present (a and b)","c2":"absent"}},{"id":"r2","name":"Result type","values":{"c1":"a number","c2":"a family of functions F(x) + C"}},{"id":"r3","name":"Geometric meaning","values":{"c1":"signed area between f and the x-axis on [a, b]","c2":"no fixed geometry — represents all antiderivatives"}},{"id":"r4","name":"Constant of integration","values":{"c1":"cancels in F(b) − F(a)","c2":"essential — the \"+ C\""}},{"id":"r5","name":"Typical use","values":{"c1":"accumulated quantity (distance, work, mass, probability)","c2":"finding the function whose derivative is f"}},{"id":"r6","name":"Connection","values":{"c1":"evaluated via FTC: F(b) − F(a)","c2":"supplies the F used by FTC"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary: A Map of the Integrals Subtree"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Subtopic","features":[{"id":"c1","name":"Key idea","type":"text"},{"id":"c2","name":"When you need it","type":"text"},{"id":"c3","name":"Subpage","type":"text"}],"items":[{"id":"r1","name":"Definite integrals","values":{"c1":"signed area under a curve via limit of Riemann sums","c2":"computing an accumulated total over an interval","c3":"[definite](!/calculus/integrals/definite)"}},{"id":"r2","name":"Indefinite integrals","values":{"c1":"the family F(x) + C of antiderivatives of f","c2":"recovering a function from its derivative","c3":"[indefinite](!/calculus/integrals/indefinite)"}},{"id":"r3","name":"Integration rules","values":{"c1":"linearity and the Fundamental Theorem of Calculus","c2":"splitting integrals and evaluating with antiderivatives","c3":"[rules](!/calculus/integrals/rules)"}},{"id":"r4","name":"Techniques","values":{"c1":"substitution, parts, partial fractions, trig substitution","c2":"the integrand does not match a known form directly","c3":"[techniques](!/calculus/integrals/techniques)"}},{"id":"r5","name":"Special integrals","values":{"c1":"standard formulas worth memorizing","c2":"recognizing common building-block patterns","c3":"[special](!/calculus/integrals/special)"}},{"id":"r6","name":"Improper integrals","values":{"c1":"integrals over infinite intervals or with unbounded integrands","c2":"interval is unbounded or integrand blows up","c3":"[improper](!/calculus/integrals/improper)"}},{"id":"r7","name":"Evaluating integrals","values":{"c1":"recognize, apply, verify by differentiating the result","c2":"working a concrete integral from start to finish","c3":"[evaluating](!/calculus/integrals/evaluating)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Special Integrals"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Integrand","features":[{"id":"c1","name":"Antiderivative","type":"text"},{"id":"c2","name":"Note","type":"text"}],"items":[{"id":"r1","name":"xⁿ (n ≠ −1)","values":{"c1":"xⁿ⁺¹ / (n+1) + C","c2":"power rule for integrals"}},{"id":"r2","name":"1 / x","values":{"c1":"ln|x| + C","c2":"handles the n = −1 case excluded above"}},{"id":"r3","name":"eˣ","values":{"c1":"eˣ + C","c2":"its own antiderivative"}},{"id":"r4","name":"sin x","values":{"c1":"−cos x + C","c2":"sign flips relative to the derivative"}},{"id":"r5","name":"cos x","values":{"c1":"sin x + C","c2":"no sign change"}},{"id":"r6","name":"1 / (1 + x²)","values":{"c1":"arctan x + C","c2":"reverses the derivative of arctan"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj7Table ("Integration Techniques"); converted from the table's own cells.
const fm_obj7Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Technique","features":[{"id":"c1","name":"What it reverses","type":"text"},{"id":"c2","name":"Typical setup","type":"text"},{"id":"c3","name":"Best when","type":"text"}],"items":[{"id":"r1","name":"Substitution","values":{"c1":"chain rule","c2":"let u = g(x); du = g'(x) dx","c3":"an inner function and its derivative both appear in the integrand"}},{"id":"r2","name":"Integration by parts","values":{"c1":"product rule","c2":"∫ u dv = uv − ∫ v du","c3":"integrand is a product of unrelated factors (e.g., x · eˣ, x · ln x)"}},{"id":"r3","name":"Partial fractions","values":{"c1":"addition of fractions","c2":"decompose P(x)/Q(x) into simpler rational pieces","c3":"integrand is a rational function with factorable denominator"}},{"id":"r4","name":"Trigonometric substitution","values":{"c1":"Pythagorean identities","c2":"x = a sin θ, a tan θ, or a sec θ depending on the radical","c3":"integrand contains √(a² − x²), √(a² + x²), or √(x² − a²)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve accumulation problems", href: "/calculus/integrals/techniques/accumulation-problems", desc: "A rate integrated over time gives the total change: water in a tank, distance from velocity.", level: "applied", here: "#1" },
      { skill: "Integrate by parts", href: "/calculus/integrals/techniques/integration-by-parts", desc: "Undo the product rule: products like $x e^x$, $x\\sin x$, $\\ln x$, $e^x\\cos x$.", level: "composite", here: "#7" },
      { skill: "Integrate by u-substitution", href: "/calculus/integrals/techniques/u-substitution", desc: "Undo the chain rule: an inner function whose derivative is also in the integrand.", level: "composite", here: "#7" },
      { skill: "Use substitution in a definite integral", href: "/calculus/integrals/techniques/definite-substitution", desc: "Convert the limits to $u$-values, or substitute back before evaluating; never mix the two.", level: "composite", here: "#7" },
      { skill: "Use tabular integration", href: "/calculus/integrals/techniques/tabular-integration", desc: "Repeated parts in a table: a polynomial times $e^{kx}$, $\\sin kx$ or $\\cos kx$.", level: "composite", here: "#7" },
      { skill: "Use trigonometric substitution", href: "/calculus/integrals/techniques/trig-substitution", desc: "Remove $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$ or $\\sqrt{x^2 - a^2}$ with $x = a\\sin\\theta$, $a\\tan\\theta$ or $a\\sec\\theta$.", level: "composite", here: "#7" },
      { skill: "Choose the right integration technique", href: "/calculus/integrals/techniques/which-integration-technique", desc: "A decision tree from the shape of the integrand to the right technique.", level: "strategy", here: "#7" },
      { skill: "Evaluate improper integrals", href: "/calculus/integrals/techniques/improper-integrals", desc: "An infinite limit or a blow-up inside the interval: replace it by $t$, integrate, take the limit.", level: "composite", here: "#9" },
    ] },
    { title: "More integration techniques", items: [
      { skill: "Integrate powers of sine and cosine", href: "/calculus/integrals/techniques/trig-powers-integrals", desc: "Odd power: save one factor and substitute. Even powers: reduce the power with half angles.", level: "composite" },
      { skill: "Evaluate a definite integral with the Fundamental Theorem", href: "/calculus/integrals/techniques/definite-integrals-ftc", desc: "Find an antiderivative $F$ and compute $F(b) - F(a)$; Part 1 for accumulation functions.", level: "composite" },
      { skill: "Compute a Riemann sum", href: "/calculus/integrals/techniques/riemann-sums", desc: "Left, right and midpoint rectangle sums, and how a limit of sums becomes an integral.", level: "composite" },
      { skill: "Find the average value of a function", href: "/calculus/integrals/techniques/average-value", desc: "Integrate over $[a, b]$ and divide by $b - a$; then find where $f$ equals its average.", level: "composite" },
    ] },
  ],
  hub: { href: "/calculus/integrals/techniques", label: "All integration techniques" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/calculus/integrals')
const keyWords = [
  "integrals calculus",
  "integration",
  "definite integral",
  "indefinite integral",
  "antiderivative",
  "fundamental theorem of calculus",
  "integration techniques",
  "integration by parts",
  "substitution method",
  "improper integrals",
  "Riemann sum",
  "area under curve",
  "integration rules",
  "integral formulas",
  "accumulation"
]

const linkStyle = 'color: inherit; text-decoration: underline;'

// ─── TABLES ───────────────────────────────────────────────────────────────

// obj2 — comparison: definite vs indefinite integrals
const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Aspect</th>
      <th style="${tableHeaders.comparison}">Definite integral ∫<sub>a</sub><sup>b</sup> f(x) dx</th>
      <th style="${tableHeaders.comparison}">Indefinite integral ∫ f(x) dx</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bounds of integration</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">present (a and b)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">absent</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Result type</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a number</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a family of functions F(x) + C</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Geometric meaning</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signed area between f and the x-axis on [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no fixed geometry — represents all antiderivatives</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Constant of integration</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cancels in F(b) − F(a)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">essential — the &quot;+ C&quot;</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Typical use</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">accumulated quantity (distance, work, mass, probability)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">finding the function whose derivative is f</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Connection</td>
      <td style="padding: 12px 15px; color: #34495e;">evaluated via FTC: F(b) − F(a)</td>
      <td style="padding: 12px 15px; color: #34495e;">supplies the F used by FTC</td>
    </tr>
  </tbody>
</table>
`

// obj7 — aggregation: integration techniques
const obj7Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Technique</th>
      <th style="${tableHeaders.aggregation}">What it reverses</th>
      <th style="${tableHeaders.aggregation}">Typical setup</th>
      <th style="${tableHeaders.aggregation}">Best when</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Substitution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">chain rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">let u = g(x); du = g&apos;(x) dx</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">an inner function and its derivative both appear in the integrand</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integration by parts</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">∫ u dv = uv − ∫ v du</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integrand is a product of unrelated factors (e.g., x · eˣ, x · ln x)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Partial fractions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">addition of fractions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">decompose P(x)/Q(x) into simpler rational pieces</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integrand is a rational function with factorable denominator</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Trigonometric substitution</td>
      <td style="padding: 12px 15px; color: #34495e;">Pythagorean identities</td>
      <td style="padding: 12px 15px; color: #34495e;">x = a sin θ, a tan θ, or a sec θ depending on the radical</td>
      <td style="padding: 12px 15px; color: #34495e;">integrand contains √(a² − x²), √(a² + x²), or √(x² − a²)</td>
    </tr>
  </tbody>
</table>
`

// obj8 — aggregation: special integrals
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 90%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Integrand</th>
      <th style="${tableHeaders.aggregation}">Antiderivative</th>
      <th style="${tableHeaders.aggregation}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">x<sup>n</sup>&nbsp;&nbsp;(n ≠ −1)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x<sup>n+1</sup> / (n+1) + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">power rule for integrals</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">1 / x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ln|x| + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">handles the n = −1 case excluded above</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">e<sup>x</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">e<sup>x</sup> + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">its own antiderivative</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">sin x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">−cos x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sign flips relative to the derivative</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">cos x</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sin x + C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no sign change</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">1 / (1 + x²)</td>
      <td style="padding: 12px 15px; color: #34495e;">arctan x + C</td>
      <td style="padding: 12px 15px; color: #34495e;">reverses the derivative of arctan</td>
    </tr>
  </tbody>
</table>
`

// obj11 — summary capstone: integrals subtree navigation map
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Subtopic</th>
      <th style="${tableHeaders.summary}">Key idea</th>
      <th style="${tableHeaders.summary}">When you need it</th>
      <th style="${tableHeaders.summary}">Subpage</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definite integrals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">signed area under a curve via limit of Riemann sums</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">computing an accumulated total over an interval</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/definite" style="${linkStyle}">definite</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Indefinite integrals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the family F(x) + C of antiderivatives of f</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">recovering a function from its derivative</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/indefinite" style="${linkStyle}">indefinite</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Integration rules</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linearity and the Fundamental Theorem of Calculus</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">splitting integrals and evaluating with antiderivatives</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/rules" style="${linkStyle}">rules</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Techniques</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">substitution, parts, partial fractions, trig substitution</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the integrand does not match a known form directly</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/techniques" style="${linkStyle}">techniques</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Special integrals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">standard formulas worth memorizing</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">recognizing common building-block patterns</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/special" style="${linkStyle}">special</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Improper integrals</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">integrals over infinite intervals or with unbounded integrands</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">interval is unbounded or integrand blows up</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/calculus/integrals/improper" style="${linkStyle}">improper</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Evaluating integrals</td>
      <td style="padding: 12px 15px; color: #34495e;">recognize, apply, verify by differentiating the result</td>
      <td style="padding: 12px 15px; color: #34495e;">working a concrete integral from start to finish</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/calculus/integrals/evaluating" style="${linkStyle}">evaluating</a></td>
    </tr>
  </tbody>
</table>
`

// Concept introduction (section 1, "The Idea of Accumulation") — template H,
// open question. Running instance: speed v(t) = t² m/s for 3 seconds, the
// Riemann tool's default (x² on [0, 3]). Old obj1 text is kept in
// sectionsContent.obj1, unused; its formula box and six passages are carried
// in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciSumsTable = ciTableOpen(['pieces n', 'length of each', 'estimated distance (m)']) +
  ciRow(['3', '1 s', '5']) +
  ciRow(['6', '0.5 s', '6.875'], { shade: true }) +
  ciRow(['8', '0.375 s', '7.383']) +
  ciRow(['30', '0.1 s', '8.555'], { shade: true }) +
  ciRow(['300', '0.01 s', '8.955']) +
  ciRow(['more and more', '→ 0', '→ 9'], { shade: true, last: true, color: '#2563EB', cols: [2] }) +
  '</tbody></table>'

const sectionsContent = {
  // ─── /calculus/integrals (hub) ────────────────────────────────────────────

  obj0: {
    title: `Key Terms`,
    content: `
## Indefinite

- [Antiderivative](!/calculus/definitions#antiderivative) — a function $F$ with $F'(x) = f(x)$
- [Indefinite Integral](!/calculus/definitions#indefinite_integral) — the family $F(x) + C$ of all antiderivatives

## Definite

- [Definite Integral](!/calculus/definitions#definite_integral) — accumulated signed area over $[a, b]$
- [Riemann Sum](!/calculus/definitions#riemann_sum) — rectangular approximation whose limit defines the integral
- [Bounds of Integration](!/calculus/definitions#bounds_of_integration) — lower and upper limits $a$, $b$
- [Signed Area](!/calculus/definitions#signed_area) — area above the axis minus area below
- [Average Value of a Function](!/calculus/definitions#average_value_of_a_function) — $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$

## Components

- [Integrand](!/calculus/definitions#integrand) — the function being integrated

## Extensions

- [Improper Integral](!/calculus/definitions#improper_integral) — infinite interval or unbounded integrand`,
    before: ``,
    after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Definitions](!/calculus/definitions) →@`,
    link: '',
  },

  obj1: {
    title: `The Idea of Accumulation`,
    content: `
Integration answers questions about totals. Given how fast something changes at each moment, what is the cumulative effect over an interval?

Consider velocity. If $v(t)$ gives your speed at time $t$, then the integral

@academic[formula_callout:The Idea of Accumulation
$$\\int_a^b v(t)\\, dt$$]@

computes the total distance traveled from time $a$ to time $b$. The function $v(t)$ describes instantaneous rates; the integral accumulates those rates into a total.

This pattern appears throughout mathematics and science:

• Integrate force over distance to get work
• Integrate density over volume to get mass
• Integrate a probability density to get probability
• Integrate marginal cost to get total cost

The integral formalizes "continuous summation"—adding contributions that vary smoothly rather than in discrete chunks.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj2: {
    title: `Two Types of Integrals`,
    content: `
The integral symbol carries two distinct meanings depending on context.

## Definite Integrals

@academic[formula_callout:Two Types of Integrals
$$\\int_a^b f(x)\\, dx$$]@

The limits $a$ and $b$ bound the region of integration. The result is a number representing accumulated quantity—area, volume, total change, or another aggregate measure.

## Indefinite Integrals

@academic[formula_callout:Two Types of Integrals
$$\\int f(x)\\, dx = F(x) + C$$]@

No limits appear. The result is a family of functions—all antiderivatives of $f(x)$, differing by an arbitrary constant $C$.

The same symbol serves both purposes. Context determines which interpretation applies: limits present means definite, limits absent means indefinite.
`,
    before: ``,
    after: ``,
    link: ``
  },
  obj3: {
    title:`Notation and Terminology`,
    lead:`Every piece of an integral has a job: the sign sums, the integrand says what is summed, the differential names the variable, the limits mark where to start and stop. All are catalogued among the [calculus symbols](!/math-symbols/calculus).`,
    inherited:`The indefinite form and $+C$ are set out at [indefinite integral notation](!/calculus/integrals/indefinite#3); bounds, the evaluation bar and Riemann sums at [definite integral notation](!/calculus/integrals/definite#2).`,
    entries:[
      {
        id:'integral-sign',
        tex:`$\\int$`,
        read:`the integral of`,
        means:`An elongated S, for \"sum\". It comes from Leibniz, who thought of integration as adding up infinitesimal pieces.`,
      },
      {
        id:'integrand',
        tex:`$f(x)$`,
        read:`the integrand`,
        means:`The function being integrated — what is accumulated at each point.`,
      },
      {
        id:'differential',
        tex:`$dx$`,
        read:`d x — the variable of integration`,
        means:`Names the variable of integration and stands for an infinitesimal width. Together, $f(x)\\,dx$ is one infinitesimal contribution to the total.`,
      },
      {
        id:'limits',
        tex:`$\\int_a^b f(x)\\,dx$`,
        read:`the integral from a to b`,
        means:`A definite integral: the limits of integration mark where accumulation begins and ends.`,
        cases:`The lower limit $a$ sits at the bottom of the integral sign, the upper limit $b$ at the top.`,
      },
    ],
    symbolsHref:`/math-symbols/calculus`,
    symbolsLabel:`All calculus symbols`,
    parentHref:`/calculus`,
    parentLabel:`Calculus`,
    content: `
@academic[formula_callout:Notation and Terminology
$$\\int_a^b f(x)\\, dx$$]@

@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Calculus Symbols and Notations](!/math-symbols/calculus) →@`,
    before: ``,
    after: ``,
    link: ``
  },
  obj4: {
    title: `Definite Integrals`,
    content: `
The [definite integral](!/calculus/integrals/definite) computes signed area—the area between a curve and the $x$-axis, with regions below the axis counted as negative.

@academic[formula_callout:Definite Integrals
$$\\int_a^b f(x)\\, dx$$]@

Positive where $f(x) > 0$, negative where $f(x) < 0$. The integral sums these signed contributions.

@academic[pitfall,aside:true,width:35%:Reading signed area as area
Taking $\\int_0^{2\\pi} \\sin x\\, dx = 0$ as the area between $\\sin x$ and the axis says the region has no area. Each of the two arches has area $2$, so the area is $2 + |-2| = 4$.
[Read more](!#pitfall-reading-signed-area-as-area)]@

When $f$ changes sign on $[a, b]$, the positive and negative contributions are added together and partly cancel. The integral then measures a net amount: for a velocity that can turn negative, the net change in position rather than the total distance covered.

Rigorously, the definite integral arises as a limit of Riemann sums. Partition the interval $[a, b]$ into subintervals, approximate the area with rectangles, and take the limit as the rectangles become infinitely thin. This construction gives precise meaning to "area under a curve."
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/definite`
  },
  obj5: {
    title: `Indefinite Integrals`,
    content: `
The [indefinite integral](!/calculus/integrals/indefinite) reverses differentiation. If $F'(x) = f(x)$, then $F$ is an antiderivative of $f$, and we write:

@academic[formula_callout:Indefinite Integrals
$$\\int f(x)\\, dx = F(x) + C$$]@

The constant $C$ is essential.

`,
  contentAfterRule1: `

The "$+ C$" represents this entire family.

@academic[pitfall,aside:true,width:35%:Forgetting the constant of integration
Writing $\\int 2x\\, dx = x^2$ keeps one antiderivative only, and a condition such as $F(0) = 5$ then cannot be met, since $x^2$ is $0$ at $x = 0$. With $x^2 + C$ the condition gives $C = 5$ and $F(x) = x^2 + 5$.
[Read more](!#pitfall-forgetting-the-constant-of-integration)]@

For example, $x^3$, $x^3 + 7$ and $x^3 - 2$ all have derivative $3x^2$, so each of them is an antiderivative of $3x^2$, and $\\int 3x^2\\, dx = x^3 + C$ names all of them at once. Each choice of $C$ shifts the graph of $x^3$ up or down, and all the shifted graphs have the same slope at every $x$.

Finding antiderivatives is the core skill of indefinite integration. Unlike differentiation, which follows systematic rules, integration often requires insight, technique, and pattern recognition.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/indefinite`
  },
  obj6: {
    title: `Integration Rules`,
    content: `
[Integration rules](!/calculus/integrals/rules) provide the algebraic structure for computing integrals.

Linearity allows integrals to be split and scaled:`,
  contentAfterRule2: ``,
  contentAfterRule2AfterRule3: `
@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

@academic[pitfall,aside:true,width:35%:Integrating a product factor by factor
Splitting $\\int x \\cdot x\\, dx$ into $\\int x\\, dx \\cdot \\int x\\, dx$ gives $\\frac{x^4}{4} + C$, whose derivative is $x^3$, not $x^2$. Linearity covers sums and constant factors only; here $\\int x^2\\, dx = \\frac{x^3}{3} + C$.
[Read more](!#pitfall-integrating-a-product-factor-by-factor)]@

Together the two rules break an integrand built from sums and constant multiples into single pieces. A polynomial, for instance, is integrated one power at a time: $\\int (3x^2 + 4x)\\, dx = 3\\int x^2\\, dx + 4\\int x\\, dx = x^3 + 2x^2 + C$.

The Fundamental Theorem of Calculus connects definite and indefinite integrals. If $F$ is any antiderivative of $f$:`,
  contentAfterFtc: `
This theorem transforms the problem of computing areas into the problem of finding antiderivatives—a profound simplification.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/rules`
  },
  obj7: {
    title: `Integration Techniques`,
    content: `
Not every function yields to direct antidifferentiation. [Integration techniques](!/calculus/integrals/techniques) provide methods for transforming difficult integrals into manageable ones.

**Substitution** reverses the chain rule. Identify an inner function and its derivative, change variables, and integrate.

**Integration by parts** reverses the product rule:`,
  contentAfterRule4: `
@academic[formulas_link:Browse all calculus formulas
/calculus/formulas]@

**Partial fractions** decompose rational functions into simpler pieces. **Trigonometric substitution** handles integrals involving square roots of quadratics.

Choosing the right technique is an acquired skill—pattern recognition developed through practice.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/techniques`
  },
  obj8: {
    title: `Special Integrals`,
    content: `
Certain [special integrals](!/calculus/integrals/special) appear so frequently that memorizing them accelerates all subsequent work.`,
  contentAfterRule5: ``,
  contentAfterRule5AfterRule6: ``,
  contentAfterRule5AfterRule6AfterRule7: ``,
  contentAfterRule5AfterRule6AfterRule7AfterRule8: `
These formulas serve as building blocks. Complex integrals often reduce to combinations of these standard forms.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/special`
  },
  obj9: {
    title: `Improper Integrals`,
    content: `
Standard definite integrals require finite intervals and bounded integrands. [Improper integrals](!/calculus/integrals/improper) extend integration beyond these constraints.

Integrals over infinite intervals:

@academic[formula_callout:Improper Integrals
$$\\int_1^{\\infty} \\frac{1}{x^2}\\, dx = \\lim_{b \\to \\infty} \\int_1^b \\frac{1}{x^2}\\, dx = 1$$]@

Integrals of unbounded functions:

@academic[formula_callout:Improper Integrals
$$\\int_0^1 \\frac{1}{\\sqrt{x}}\\, dx = \\lim_{a \\to 0^+} \\int_a^1 \\frac{1}{\\sqrt{x}}\\, dx = 2$$]@

@academic[pitfall,aside:true,width:35%:Missing a blow-up inside the interval
Applying $F(b) - F(a)$ to $\\int_{-1}^{1} \\frac{1}{x^2}\\, dx$ gives $\\left[-\\frac{1}{x}\\right]_{-1}^{1} = -2$, a negative value for a positive integrand. The integrand is unbounded at $x = 0$, where $\\int_0^1 \\frac{1}{x^2}\\, dx$ already diverges, so the integral diverges.
[Read more](!#pitfall-missing-a-blow-up-inside-the-interval)]@

An improper integral converges if the limit exists and is finite; otherwise it diverges. The distinction matters—some infinite regions have finite area, others do not.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/improper`
  },
  obj10: {
    title: `Evaluating Integrals`,
    content: `
[Evaluating integrals](!/calculus/integrals/evaluating) combines all the preceding ideas: recognize the form, apply appropriate techniques, and verify the result.

Start with direct antidifferentiation. If the integrand matches a known form, apply the formula. If not, consider substitution, parts, or other techniques.

For definite integrals, set up the problem correctly: identify bounds, express the integrand in terms of the integration variable, and apply the Fundamental Theorem.

Verification is simple: differentiate your answer. The derivative of the antiderivative should return the original integrand. This check catches algebraic errors and sign mistakes.
`,
    before: ``,
    after: ``,
    link: `/calculus/integrals/evaluating`
  },
  obj11: {
    title: `Summary: A Map of the Integrals Subtree`,
    content: `
The seven subtopics covered in the sections above are different facets of the same underlying tool: recovering totals from rates, and reversing differentiation. The table below collects them in one place, pairing each subtopic with its key idea, the situation that calls for it, and a direct link to its dedicated page. Read it as a navigation map for the rest of this chapter — the row matching a given problem points to where to start.
`,
    before: ``,
    after: ``,
    link: ``
  },
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary gathers the formulas this page shows from each branch of integration into four families, and the buttons above the cards show one family at a time. Each formula has a line on what it gives, with a link to the section of this page that introduces it.

The first family sets the two kinds of integral side by side, the definite integral that gives a number and the indefinite one that gives a family of functions. The rules follow: splitting sums, moving constants out, the Fundamental Theorem and integration by parts. Six standard antiderivatives come next, and the last family shows two improper integrals evaluated as limits.`,
    before: ``,
    after: `A definite integral is usually computed in two moves: find an antiderivative with the rules and the standard forms, then evaluate it at the two limits. Improper integrals add a third move, a limit taken at the end that decides whether the area is finite.`,
    link: '',
  },
  obj12: {
    title: `Common Pitfalls`,
    content: `Four mistakes cause many wrong answers in a first course on integration. Each is marked where it happens in the sections above. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip treats the integral as simpler than it is. A signed area of $0$ can hide two regions of equal area, an antiderivative needs its $+ C$ to meet a condition such as $F(0) = 5$, a product is not integrated factor by factor, and a blow-up inside the interval makes the integral improper. Differentiating the answer, or sketching the graph, catches each slip.`,
    link: ``
  }
};


const introContent = {
  id: "intro",
  title: `The Art of Accumulation`,
  content: `
Differentiation asks: given a quantity, how fast is it changing? Integration asks the reverse: given a rate of change, what is the total accumulated quantity? These two questions form the twin pillars of calculus.

The integral sign $\\int$ represents summation taken to its limit—adding infinitely many infinitely small pieces. When you integrate a velocity function, you recover distance traveled. When you integrate a density function, you recover total mass. The pattern repeats across physics, economics, and probability: rates become totals through integration.

Two distinct but related concepts share this notation. The definite integral

@academic[formula_callout:Definite Integral
$$\\int_a^b f(x)\\, dx$$]@

computes a number—the signed area under a curve, the accumulated quantity between two bounds. The indefinite integral

@academic[formula_callout:Indefinite Integral
$$\\int f(x)\\, dx$$]@

finds a function—the antiderivative whose derivative returns the original integrand. The Fundamental Theorem of Calculus reveals these as two faces of the same idea.
`
};


// FAQ pass: hub page — it owns orientation only. Cut the five questions the
// dedicated subpages own: antiderivatives (indefinite), the Fundamental
// Theorem (rules), the technique list (techniques), improper integrals
// (improper), and verifying by differentiating (evaluating). Kept and
// extended the two genuinely hub-level questions, and added the naming of
// parts plus the origin of the sign, both buried under "Notation and
// Terminology", plus the applications list buried inside section one.
// FAQ pass 2026-10-31: kept all five; obj5 reworded where it called each
// piece "f(x) dx wide" (the width is dx). Added different-looking answers
// from two methods (only in the pitfall's "How to check", no subpage has the
// example) and the first use of the sign (the Leibniz fact box under
// "Notation and Terminology").
const faqQuestions = {
  obj1: {
    question: "What is integration in calculus?",
    answer: "Integration recovers a total from a rate. If a function describes how fast something changes at each moment, integrating it over an interval gives the cumulative effect across that interval — velocity integrated over time gives total distance traveled. It formalizes continuous summation: adding up contributions that vary smoothly, rather than in the discrete chunks an ordinary sum handles.",
    sectionId: "1"
  },
  obj2: {
    question: "What is integration used for?",
    answer: "Anywhere a total has to be recovered from a rate. Integrate force over distance to get work; density over volume to get mass; a probability density to get a probability; marginal cost to get total cost. The pattern is the same in each case — the integrand gives the contribution at each point, and the integral adds those contributions across a range.",
    sectionId: "1"
  },
  obj3: {
    question: "What is the difference between a definite and an indefinite integral?",
    answer: "A [definite integral](!/calculus/integrals/definite) carries bounds and returns a number: the accumulated quantity between a and b. An [indefinite integral](!/calculus/integrals/indefinite) carries no bounds and returns a family of functions, F(x) + C, every antiderivative of f. The same symbol serves both — the presence or absence of limits is what tells them apart.",
    sectionId: "2"
  },
  obj4: {
    question: "What do the parts of the integral symbol mean?",
    answer: "Four parts. The sign ∫ marks the operation. The integrand f(x) is the function being accumulated. The differential dx names the variable of integration and marks an infinitesimal width, so f(x) dx is one infinitesimal contribution to the total. For a definite integral, the lower limit sits below the sign and the upper limit above it.",
    sectionId: "3"
  },
  obj5: {
    question: "Why is the integral sign an elongated S?",
    answer: "Because it stands for “sum”. Leibniz introduced the symbol as a stretched Latin S, short for summa, because he conceived integration as adding up infinitely many infinitesimal pieces f(x) dx, each a strip of width dx. The shape is a direct record of that idea: an integral is a sum whose pieces vary continuously instead of arriving one at a time.",
    sectionId: "3"
  },
  obj6: {
    question: "Why do two methods give different answers for the same integral?",
    answer: "Because both can be right. Antiderivatives of one function differ by a constant, and the $+ C$ absorbs it. For $\\int 2\\sin x \\cos x\\, dx$, the substitution $u = \\sin x$ gives $\\sin^2 x + C$, while $u = \\cos x$ gives $-\\cos^2 x + C$; the two differ by $\\sin^2 x + \\cos^2 x = 1$. To compare answers, subtract them: a constant difference means neither is wrong, and differentiating each returns the integrand.",
    sectionId: "pitfalls"
  },
  obj7: {
    question: "When was the integral sign first used?",
    answer: "On 29 October 1675, in Leibniz's notes. Until then he had summed with \"omn.\", short for Cavalieri's \"omnes lineae\", all the lines; that day he wrote that it would be useful to write $\\int$ instead. The word integral came later and from someone else: it first appeared in print in 1690, in a paper by Jacob Bernoulli.",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Integrals in Calculus",
    "description": "Master integrals: definite and indefinite integrals, antiderivatives, Fundamental Theorem of Calculus, integration techniques (substitution, parts, partial fractions), special integrals, and improper integrals.",
    "url": "https://www.learnmathclass.com/calculus/integrals",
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
      "name": "Integrals in Calculus"
    },
    "teaches": [
      "The concept of accumulation",
      "Definite vs indefinite integrals",
      "Integral notation and terminology",
      "Antiderivatives and the constant C",
      "Fundamental Theorem of Calculus",
      "Integration techniques",
      "Special integral formulas",
      "Improper integrals and convergence",
      "Navigation map of the integrals subtree"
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
        "name": "Integrals",
        "item": "https://www.learnmathclass.com/calculus/integrals"
      }
    ]
  }
}




  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const conceptIntroFigures = {
    left: functionRiemannDiagrams.left,
    sumsTable: ciSumsTable,
  };

  const demoUnits = {
    twoTypes: demoUnitFrame({
      svg: functionFTCDiagrams.cubic,
      caption: 'f(t) = t&#179; shaded from 0 to 2; F(2) = 4',
      text: 'The shaded region under the curve from 0 to x = 2 is the definite integral, a number, 4; letting the right edge x move produces the accumulation function F(x) = x&#8308;/4, an antiderivative of f. One picture holds both meanings of the integral sign: area for fixed limits, function for a moving one. Drag the right edge and watch F grow on the',
      href: '/calculus/visual-tools/fundamental-theorem',
      linkText: 'fundamental theorem of calculus visualizer',
    }),
    riemann: demoUnitFrame({
      svg: functionRiemannDiagrams.mid,
      caption: 'Midpoint sum for x&#178; on [0, 3] with n = 8',
      text: 'Eight rectangles of width 3/8 stand on the interval, each as tall as the curve at the middle of its strip; their total area approximates the area under the parabola, 9. Doubling n halves the width and the error shrinks with it, and the limit of that process is the definite integral. Raise n and watch the sum close in on the',
      href: '/calculus/visual-tools/riemann-sum',
      linkText: 'Riemann sum visualizer',
    }),
  };

  const integralTypeTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'One symbol, two meanings',
    preface: 'The integral sign is used for two different objects. Whether limits of integration are written decides which one is meant.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Limits mean a number',
    conclusion: 'With limits the integral is a number; without them it is a family of functions, written with $+ C$.',
    root: { name: 'The integral', sub: '2 types' },
    children: [
      { id: 'def', name: '[Definite](!/calculus/integrals/definite)', symbol: '$\\int_a^b f(x)\\,dx$', items: [ { label: 'Result', text: 'a number' }, { label: 'Means', text: 'area or total change' } ] },
      { id: 'indef', name: '[Indefinite](!/calculus/integrals/indefinite)', symbol: '$\\int f(x)\\,dx = F(x) + C$', items: [ { label: 'Result', text: 'a family of antiderivatives' } ] },
    ],
  };

  // MistakeFix batch 14, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reading-signed-area-as-area', name: `Reading signed area as area`, errorAt: 0,
        what: `A definite integral is computed and its value is reported as the area of the region between the curve and the $x$-axis, even though part of the region lies below the axis.`,
        wrong: [`$\\int_0^{2\\pi} \\sin x\\, dx = \\left[-\\cos x\\right]_0^{2\\pi} = -1 - (-1) = 0$, so the region between $\\sin x$ and the axis on $[0, 2\\pi]$ has area $0$.`],
        right: [`$\\sin x$ is negative on $(\\pi, 2\\pi)$, so split there. $\\int_0^{\\pi} \\sin x\\, dx = 1 - (-1) = 2$ and $\\int_{\\pi}^{2\\pi} \\sin x\\, dx = -1 - 1 = -2$. The area is $2 + |-2| = 4$, while the integral, the net amount, is $0$.`],
        why: `The definite integral is introduced as "the area under a curve", and for a function that stays above the axis the two are the same number.`,
        check: `An area is never negative, and it is $0$ only when there is no region. A sketch of the graph shows whether the curve crosses the axis inside $[a, b]$; if it does, the integral and the area differ.` },
      { id: 'forgetting-the-constant-of-integration', name: `Forgetting the constant of integration`, errorAt: 0,
        what: `An indefinite integral is written as a single function, without $+ C$. The answer then names one antiderivative instead of the whole family, and a later condition on the function cannot be used.`,
        wrong: [`$\\int 2x\\, dx = x^2$. Asked for the antiderivative with $F(0) = 5$, the only candidate is $F(x) = x^2$, and $F(0) = 0$, not $5$.`],
        right: [`$\\int 2x\\, dx = x^2 + C$. The condition gives $F(0) = 0 + C = 5$, so $C = 5$ and $F(x) = x^2 + 5$.`],
        why: `A derivative is one function, and the answer to the reverse question is expected to be one function as well. The constant is invisible when the answer is checked by differentiating, because its derivative is $0$.`,
        check: `Two different methods can give answers that look different but differ by a constant. $\\int 2\\sin x \\cos x\\, dx$ comes out as $\\sin^2 x + C$ by one substitution and $-\\cos^2 x + C$ by another; the two differ by $\\sin^2 x + \\cos^2 x = 1$, which the $+ C$ absorbs.` },
      { id: 'integrating-a-product-factor-by-factor', name: `Integrating a product factor by factor`, errorAt: 0,
        what: `Linearity splits an integral of a sum into a sum of integrals. The same splitting is then applied to a product, as if the integral of a product were the product of the integrals.`,
        wrong: [`$\\int x \\cdot x\\, dx = \\int x\\, dx \\cdot \\int x\\, dx = \\frac{x^2}{2} \\cdot \\frac{x^2}{2} = \\frac{x^4}{4} + C$.`],
        right: [`Simplify the integrand first. $x \\cdot x = x^2$, and the power rule gives $\\int x^2\\, dx = \\frac{x^3}{3} + C$.`],
        why: `The sum rule and the constant multiple rule both let the integral pass through, and a product looks like the next case of the same pattern. There is no such rule for products; integration by parts is the technique that handles many of them.`,
        check: `Differentiate the answer. $\\left(\\frac{x^4}{4}\\right)' = x^3$, which is not the integrand $x^2$; $\\left(\\frac{x^3}{3}\\right)' = x^2$, which is.` },
      { id: 'missing-a-blow-up-inside-the-interval', name: `Missing a blow-up inside the interval`, errorAt: 0,
        what: `The Fundamental Theorem of Calculus is applied to an integrand that is unbounded at a point inside $[a, b]$. The antiderivative is defined at both ends, so nothing seems wrong, but the integral is improper.`,
        wrong: [`$\\int_{-1}^{1} \\frac{1}{x^2}\\, dx = \\left[-\\frac{1}{x}\\right]_{-1}^{1} = -1 - 1 = -2$.`],
        right: [`$\\frac{1}{x^2}$ is unbounded at $x = 0$, so the integral splits there into two improper integrals. $\\int_0^1 \\frac{1}{x^2}\\, dx = \\lim_{a \\to 0^+} \\left(-1 + \\frac{1}{a}\\right) = \\infty$, so that part diverges, and the whole integral diverges.`],
        why: `The evaluation $F(b) - F(a)$ looks only at the endpoints, so a problem in the middle of the interval goes unseen. The theorem needs $f$ to be continuous on all of $[a, b]$.`,
        check: `$\\frac{1}{x^2}$ is positive everywhere it is defined, so its integral over an interval cannot be negative; the $-2$ is a warning. Before evaluating, look for points in $[a, b]$ where a denominator is $0$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    groups: [
      { id: 'kinds', name: 'Two kinds of integral', sub: 'The same symbol, with limits or without.', pairs: [
        [{ formula: '$\\displaystyle \\int_a^b f(x)\\, dx$', text: 'The definite integral: a number, the signed area between the curve and the axis over $[a, b]$, as [definite integrals](!#4) explains.' },
         { formula: '$\\displaystyle \\int f(x)\\, dx = F(x) + C$', text: 'The indefinite integral: the whole family of antiderivatives of $f$, as [indefinite integrals](!#5) explains.' }],
      ] },
      { id: 'rules', name: 'Rules and techniques', sub: 'Splitting integrals, evaluating them, and reversing the product rule.', pairs: [
        [{ formula: '$\\displaystyle \\int [f(x) + g(x)]\\, dx = \\int f(x)\\, dx + \\int g(x)\\, dx$', text: 'A sum is integrated one term at a time, from [integration rules](!#6).' },
         { formula: '$\\displaystyle \\int c \\cdot f(x)\\, dx = c \\int f(x)\\, dx$', text: 'A constant factor moves outside the integral ([integration rules](!#6)).' }],
        [{ formula: '$\\displaystyle \\int_a^b f(x)\\, dx = F(b) - F(a)$', text: 'The Fundamental Theorem of Calculus: any antiderivative $F$ evaluates the definite integral, as [integration rules](!#6) shows.' },
         { formula: '$\\displaystyle \\int u\\, dv = uv - \\int v\\, du$', text: 'Integration by parts, which reverses the product rule; see [integration techniques](!#7).' }],
      ] },
      { id: 'special', name: 'Standard antiderivatives', sub: 'The building blocks that most integrals are reduced to.', pairs: [
        [{ formula: '$\\displaystyle \\int x^n\\, dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)$', text: 'The power rule for integrals, from [special integrals](!#8).' },
         { formula: '$\\displaystyle \\int \\frac{1}{x}\\, dx = \\ln|x| + C$', text: 'The exponent the power rule leaves out gives a logarithm ([special integrals](!#8)).' }],
        [{ formula: '$\\displaystyle \\int \\sin x\\, dx = -\\cos x + C$', text: 'Sine integrates to minus cosine, as [special integrals](!#8) lists.' },
         { formula: '$\\displaystyle \\int \\cos x\\, dx = \\sin x + C$', text: 'Cosine integrates to sine ([special integrals](!#8)).' }],
        [{ formula: '$\\displaystyle \\int e^x\\, dx = e^x + C$', text: 'The exponential is its own antiderivative ([special integrals](!#8)).' },
         { formula: '$\\displaystyle \\int \\frac{1}{1 + x^2}\\, dx = \\arctan x + C$', text: 'A rational integrand with an inverse trigonometric answer, from [special integrals](!#8).' }],
      ] },
      { id: 'improper', name: 'Improper integrals', sub: 'Integrals over an infinite interval or of an unbounded function, defined as limits.', pairs: [
        [{ formula: '$\\displaystyle \\int_1^{\\infty} \\frac{1}{x^2}\\, dx = \\lim_{b \\to \\infty} \\int_1^b \\frac{1}{x^2}\\, dx = 1$', text: 'An infinite interval with a finite area: the limit exists, so the integral converges ([improper integrals](!#9)).' },
         { formula: '$\\displaystyle \\int_0^1 \\frac{1}{\\sqrt{x}}\\, dx = \\lim_{a \\to 0^+} \\int_a^1 \\frac{1}{\\sqrt{x}}\\, dx = 2$', text: 'An integrand that blows up at $0$, yet the limit is finite, as [improper integrals](!#9) shows.' }],
      ] },
    ],
  };

   return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    integralTypeTree,
    demoUnits,
    conceptIntroFigures,
    sectionsContent,
    introContent,
    obj2Table,
    obj7Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    seoData: {
      title: "Integrals: Definite, Indefinite & Techniques | Learn Math Class",
      description: "Master integrals: definite and indefinite integrals, antiderivatives, Fundamental Theorem of Calculus, integration techniques (substitution, parts, partial fractions), special integrals, and improper integrals.",
      keywords: keyWords.join(", "),
      url: "/calculus/integrals",
      name: "Integrals in Calculus"
    },
  }
}
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

export default function IntegralsPage({ pageTheorems,  formulaSummaryData, pitfallData,integralTypeTree, seoData, sectionsContent, introContent, obj2Table, obj7Table, obj8Table, summaryTable, faqQuestions, schemas, demoUnits, conceptIntroFigures}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciSvg = (key) => <div dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />
  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A car speeds up for 3 seconds, its speed at time t being t² metres per second. How far does it travel?`,
        content: [
          `Speedometers and sensors report a rate at each moment; the question is what all those rates add up to.`,
          `Integration answers questions about totals. Given how fast something changes at each moment, what is the cumulative effect over an interval?`,
        ],
      },
      {
        id: 'deadend',
        kind: 'instance',
        tone: 'break',
        lead: `"Distance = speed × time" needs a single speed, and here the speed never stays the same.`,
        content: [
          `Using the starting speed, $0$ m/s, gives $0$ metres. Using the final speed, $9$ m/s, gives $27$ metres. The true answer is somewhere in between, and the formula cannot say where.`,
        ],
      },
      {
        id: 'approach',
        lead: `Cut the 3 seconds into short pieces, treat the speed as constant on each, and add up — then use more and more pieces.`,
        content: [
          `On each piece, take the speed at its start and multiply by the piece's length. The estimates creep upward and settle as the pieces shrink, the way an odometer adds up tiny stretches of road.`,
          ciTable('sumsTable'),
          `The totals close in on $9$ metres.`,
        ],
        visual: ciSvg('left'),
        caption: `Eight pieces under $t^2$ on $[0, 3]$: each rectangle is a speed times a time. The same state is on the [Riemann sum visualizer](!/calculus/visual-tools/riemann-sum).`,
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The [definite integral](!/calculus/definitions#definite_integral) $\\int_a^b f(t)\\,dt$ is the value these sums approach as the pieces become arbitrarily small: the total accumulated from a rate $f$ between $a$ and $b$.`,
        formula: [
          `Consider velocity. If $v(t)$ gives your speed at time $t$, then the integral`,
          `@academic[formula_callout:The Idea of Accumulation
$$\\int_a^b v(t)\\, dt$$]@`,
          `computes the total distance traveled from time $a$ to time $b$. The function $v(t)$ describes instantaneous rates; the integral accumulates those rates into a total.`,
        ],
        footer: `So the car travels $\\int_0^3 t^2\\,dt = 9$ metres.`,
      },
      {
        id: 'kind',
        lead: `An integral is a total — one number built from infinitely many tiny contributions.`,
        content: [
          `This pattern appears throughout mathematics and science:`,
          `• Integrate force over distance to get work
• Integrate density over volume to get mass
• Integrate a probability density to get probability
• Integrate marginal cost to get total cost`,
          `The integral formalizes "continuous summation"—adding contributions that vary smoothly rather than in discrete chunks.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The table is persuasive, not a proof: it shows the sums settling, not why the limit is exactly 9.`,
        content: `Showing that the sums really approach $9$ — and computing integrals without adding thousands of pieces — needs the link between integrals and antiderivatives, which the sections on the [two types of integrals](!/calculus/integrals#2) and [definite integrals](!/calculus/integrals#4) set out.`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers the two types of integrals, the notation, definite and indefinite integrals, the integration rules and techniques, special integrals and improper integrals.`,
      },
    ],
  }

  const genericSections=[
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve accumulation problems](!/calculus/integrals/techniques/accumulation-problems) →@`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-integrals-two-types-integrals-matrix'}
            id="integrals-two-types-integrals-matrix"
            title="Two Types of Integrals"
            source="/calculus/integrals"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
                  <div key={'unit-twoTypes'} dangerouslySetInnerHTML={{ __html: demoUnits.twoTypes }} />,
          `The Fundamental Theorem is the statement that these two meanings agree.`,
          <DiagramFrame
            key={'obj2-diagram'}
            id="integral-types-tree"
            title="Definite and indefinite integrals"
            source="/calculus/integrals"
          >
            <TopDownTree data={integralTypeTree} />
          </DiagramFrame>,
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
            sheet={integralsNotationSheet}
            current={'/calculus/integrals'}
          />,
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
                  <div key={'unit-riemann'} dangerouslySetInnerHTML={{ __html: demoUnits.riemann }} />,
          `Signed area is the geometric name for what these sums measure in the limit.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-antiderivatives-differ-by-constant'} id="antiderivatives-differ-by-constant" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-integral-sum-difference'} id="integral-sum-difference" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2,
          <Theorem key={'thm-integral-constant-multiple'} id="integral-constant-multiple" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule2AfterRule3,
          <Theorem key={'thm-ftc-part-2'} id="ftc-part-2" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterFtc,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-integration-by-parts'} id="integration-by-parts" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule4,
          <DiagramFrame
            key={'feature-matrix-integrals-integration-techniques-matrix'}
            id="integrals-integration-techniques-matrix"
            title="Integration Techniques"
            source="/calculus/integrals"
            related={false}
          >
            <FeatureMatrix data={fm_obj7Table} />
          </DiagramFrame>,
          `@academic[punchline:Each technique undoes a familiar rule, rewriting an unfamiliar integrand as one with a known antiderivative.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to integrate by parts](!/calculus/integrals/techniques/integration-by-parts) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to integrate by u-substitution](!/calculus/integrals/techniques/u-substitution) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use substitution in a definite integral](!/calculus/integrals/techniques/definite-substitution) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use tabular integration](!/calculus/integrals/techniques/tabular-integration) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use trigonometric substitution](!/calculus/integrals/techniques/trig-substitution) →@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[Which integration technique should I use?](!/calculus/integrals/techniques/which-integration-technique) →@`,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <Theorem key={'thm-power-rule-integral'} id="power-rule-integral" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5,
          <Theorem key={'thm-reciprocal-antiderivative'} id="reciprocal-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5AfterRule6,
          <Theorem key={'thm-exp-antiderivative'} id="exp-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5AfterRule6AfterRule7,
          <Theorem key={'thm-sin-antiderivative'} id="sin-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          <Theorem key={'thm-cos-antiderivative'} id="cos-antiderivative" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj8.contentAfterRule5AfterRule6AfterRule7AfterRule8,
          <DiagramFrame
            key={'feature-matrix-integrals-special-integrals-matrix'}
            id="integrals-special-integrals-matrix"
            title="Special Integrals"
            source="/calculus/integrals"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to evaluate improper integrals](!/calculus/integrals/techniques/improper-integrals) →@`,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-integrals-summary-map-integrals-subtree-matrix'}
            id="integrals-summary-map-integrals-subtree-matrix"
            title="Summary: A Map of the Integrals Subtree"
            source="/calculus/integrals"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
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
            id="integral-overview-formula-summary"
            title="Key integral formulas"
            source="/calculus/integrals"
            related={{ href: '/calculus/formulas', label: 'All calculus formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="grouped" />
          </DiagramFrame>,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="integral-pitfalls"
            title="Common pitfalls with integrals"
            source="/calculus/integrals"
            after={sectionsContent.obj12.after}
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
        title:`Integrals FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Integrals</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"
   
   />
   <LessonLinks url="/calculus/integrals" />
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