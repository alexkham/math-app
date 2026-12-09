import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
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
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "How to solve equations with variables in the denominator. The page covers domain restrictions, clearing denominators with the least common denominator, why extraneous solutions appear, equations with monomial and polynomial denominators, proportions and cross-multiplication, and equations that reduce to rational form.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">3/(x &#8722; 1) = 2/x</text><text x="40" y="38" font-family="Georgia,serif" font-size="8" fill="#854F0B" text-anchor="middle" font-style="italic">x &#8800; 0, 1</text><text x="40" y="54" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">clear denominators</text><text x="40" y="68" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">check for extraneous roots</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Equations Reducible to Rational Form"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Original form","features":[{"id":"c1","name":"Rewrite as","type":"text"},{"id":"c2","name":"Notes","type":"text"}],"items":[{"id":"r1","name":"Negative exponents","values":{"c1":"x⁻¹ + x⁻² = 6 → 1/x + 1/x² = 6","c2":"direct conversion to fraction notation"}},{"id":"r2","name":"Symmetric: x + 1/x = k","values":{"c1":"clear x: x² − kx + 1 = 0","c2":"or substitute u = x + 1/x"}},{"id":"r3","name":"Reciprocals of linear expressions","values":{"c1":"standard rational form","c2":"find LCD across all denominators"}}]};
import ScopeCard from '@/app/components/infographics/ScopeCard/ScopeCard'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Summary of Rational Equation Subtypes"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Subtype","features":[{"id":"c1","name":"Denominator structure","type":"text"},{"id":"c2","name":"LCD","type":"text"},{"id":"c3","name":"Watch for","type":"text"}],"items":[{"id":"r1","name":"Monomial","values":{"c1":"single term (x, x², 3x)","c2":"highest power of the variable","c3":"x = 0 excluded"}},{"id":"r2","name":"Polynomial","values":{"c1":"factorable polynomial","c2":"product of distinct factors at highest power","c3":"factor first to expose all restrictions"}},{"id":"r3","name":"Proportion (A/B = C/D)","values":{"c1":"exactly one fraction on each side","c2":"BD (cross-multiplication)","c3":"both B and D must be nonzero"}},{"id":"r4","name":"Reducible","values":{"c1":"not initially rational (neg exponents, x + 1/x, …)","c2":"determined after rewrite","c3":"identify the hidden form first"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Solve a rational equation", href: "/algebra/equations/methods/rational-equations", desc: "Note the excluded values, multiply by the LCD, solve, then reject excluded answers.", level: "composite", here: "#3" },
    ] },
    { title: "More equation methods", items: [
      { skill: "Solve work-rate problems", href: "/algebra/equations/methods/work-rate-problems", desc: "Pipes, painters, printers: rates add, and a rate is one job per time.", level: "applied" },
      { skill: "Solve a quadratic equation by factoring", href: "/algebra/equations/methods/quadratic-factoring", desc: "Set it to zero, factor, set each factor to zero.", level: "composite" },
      { skill: "Solve a linear equation with fractions", href: "/algebra/equations/methods/linear-equations-with-fractions", desc: "Multiply every term by the least common denominator, then solve the whole-number equation.", level: "composite" },
    ] },
  ],
  hub: { href: "/algebra/equations/methods", label: "All equation methods" },
};

// ProcedureV2 (stages) 2026-11-15: replaces the table obj3Table ("Solving by Clearing Denominators": step, action, watch for); steps, actions, notes and links taken from the table.
const rationalSolvingStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
  groups: [
    { label: 'The denominators', sub: 'steps 1 to 3', kind: 'must', stages: [
      { n: 1, name: 'Factor every denominator completely', cond: 'Watch for: hidden restrictions inside polynomials' },
      { n: 2, name: 'Identify [domain restrictions](!/algebra/definitions#domain_restriction)', cond: 'Watch for: every denominator contributes' },
      { n: 3, name: 'Determine the LCD', cond: 'Watch for: each distinct factor at highest power' },
    ] },
    { label: 'The equation', sub: 'steps 4 and 5', kind: 'must', stages: [
      { n: 4, name: 'Multiply every term on both sides by the LCD', cond: 'Watch for: clears all fractions in one step' },
      { n: 5, name: 'Solve the resulting [polynomial equation](!/algebra/equations/polynomial)', cond: 'Watch for: use standard techniques for that degree' },
    ] },
    { label: 'The check', sub: 'step 6', kind: 'out', stages: [
      { n: 6, name: 'Verify each candidate against the original domain', cond: 'Watch for: reject any [extraneous solutions](!/algebra/definitions#extraneous_solution)' },
    ] },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/equations/rational')
const keyWords = [
  "rational equations",
  "solving rational equations",
  "clearing denominators",
  "extraneous solutions",
  "domain restrictions",
  "LCD method",
  "variable in denominator",
  "cross multiplication",
  "proportions",
  "polynomial denominators",
  "checking solutions",
  "excluded values",
  "fraction equations",
  "rational expressions equations"
]

const linkStyle = 'color: inherit; text-decoration: underline;'


// ---------- TABLES ----------

// obj3 — aggregation (process): solving procedure
const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Step</th>
      <th style="${tableHeaders.aggregation}">Action</th>
      <th style="${tableHeaders.aggregation}">Watch for</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Factor every denominator completely</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">hidden restrictions inside polynomials</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Identify <a href="/algebra/definitions#domain_restriction" style="${linkStyle}">domain restrictions</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every denominator contributes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Determine the LCD</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">each distinct factor at highest power</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Multiply every term on both sides by the LCD</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clears all fractions in one step</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">5</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Solve the resulting <a href="/algebra/equations/polynomial" style="${linkStyle}">polynomial equation</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">use standard techniques for that degree</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">6</td>
      <td style="padding: 12px 15px; color: #34495e;">Verify each candidate against the original domain</td>
      <td style="padding: 12px 15px; color: #34495e;">reject any <a href="/algebra/definitions#extraneous_solution" style="${linkStyle}">extraneous solutions</a></td>
    </tr>
  </tbody>
</table>
`


// obj8 — aggregation: forms reducible to rational
const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Original form</th>
      <th style="${tableHeaders.aggregation}">Rewrite as</th>
      <th style="${tableHeaders.aggregation}">Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Negative exponents</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x⁻¹ + x⁻² = 6 → 1/x + 1/x² = 6</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">direct conversion to fraction notation</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Symmetric: x + 1/x = k</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">clear x: x² − kx + 1 = 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">or substitute u = x + 1/x</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reciprocals of linear expressions</td>
      <td style="padding: 12px 15px; color: #34495e;">standard rational form</td>
      <td style="padding: 12px 15px; color: #34495e;">find LCD across all denominators</td>
    </tr>
  </tbody>
</table>
`


// obj9 — summary: capstone comparing the four subtypes
const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 70%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Subtype</th>
      <th style="${tableHeaders.summary}">Denominator structure</th>
      <th style="${tableHeaders.summary}">LCD</th>
      <th style="${tableHeaders.summary}">Watch for</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">single term (x, x², 3x)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">highest power of the variable</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 0 excluded</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factorable polynomial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">product of distinct factors at highest power</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">factor first to expose all restrictions</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Proportion (A/B = C/D)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exactly one fraction on each side</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">BD (cross-multiplication)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">both B and D must be nonzero</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Reducible</td>
      <td style="padding: 12px 15px; color: #34495e;">not initially rational (neg exponents, x + 1/x, …)</td>
      <td style="padding: 12px 15px; color: #34495e;">determined after rewrite</td>
      <td style="padding: 12px 15px; color: #34495e;">identify the hidden form first</td>
    </tr>
  </tbody>
</table>
`


// ---------- SECTIONS ----------

// Concept introduction (section 1, "Definition") — template A, definition
// last. Running instance: two pipes filling a tank in 3 and 6 hours,
// 1/3 + 1/6 = 1/t, t = 2. Old obj1 text is kept in sectionsContent.obj1,
// unused; its formula box and four passages are carried in unchanged.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciPipeTable = ciTableOpen(['try t (hours)', 'both pipes per hour: 1/3 + 1/6', 'needed per hour: 1/t', 'equal?']) +
  ciRow(['1', '1/2', '1', 'no']) +
  ciRow(['2', '1/2', '1/2', 'yes'], { shade: true, color: '#2563EB', cols: [3] }) +
  ciRow(['4', '1/2', '1/4', 'no']) +
  ciRow(['0', '1/2', '1/0 — undefined', 'not allowed'], { shade: true, last: true }) +
  '</tbody></table>'

const sectionsContent = {

obj0: {
  title: `Key Terms`,
  content: `
## Equation Concepts

- [Domain Restriction](!/algebra/definitions#domain_restriction) — values that zero out a denominator must be excluded before solving
- [Extraneous Solution](!/algebra/definitions#extraneous_solution) — clearing denominators may introduce values that violate domain restrictions
- [Equivalent Equations](!/algebra/definitions#equivalent_equations) — multiplying by the LCD is not always reversible

## Supporting

- [Expression](!/algebra/definitions#expression) — the rational expressions forming each side of the equation
- [Solution Set](!/algebra/definitions#solution_set) — must be intersected with the domain`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

  obj1: {
    title: `Definition`,
    content: `A rational equation is any equation containing at least one fraction in which the variable appears in the denominator. The equation

@academic[formula_callout:Definition
$$\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$$]@

is rational because the variable $x$ sits inside two denominators. By contrast, the equation $\\frac{x + 1}{3} = 2$ is not rational — its denominator is a constant, and the equation is simply a [linear equation](!/algebra/equations/linear) with a fractional coefficient.

The distinction matters because a variable denominator can equal zero, and division by zero is undefined. A constant denominator like $3$ is always nonzero and creates no restrictions. The moment $x$ appears below the fraction bar, the equation inherits domain constraints that must be identified and enforced throughout the solving process.

Rational equations arise naturally from rates, proportions, and any setting where a quantity is expressed as a ratio of two variable expressions. Algebraically, they are equations involving rational expressions — quotients $\\frac{P(x)}{Q(x)}$ where $P(x)$ and $Q(x)$ are [polynomials](!/algebra/polynomials).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Domain Restrictions`,
    content: `Before manipulating a rational equation in any way, the values that make any denominator zero must be identified and excluded from the domain.

@academic[fact,id:excluded-values-never-solutions:Excluded values are never solutions
If the algebra produces a value, it seems to be a solution. At an excluded value some denominator is $0$, so the original equation is undefined there and cannot be true. Even if the cleared equation gives that value, it must be rejected.
---
builton: Domain restriction | /algebra/definitions#domain_restriction
summary: Values that make a denominator $0$ are never solutions.]@

Consider the equation $\\frac{x}{x - 3} = \\frac{9}{x - 3} + 2$. The denominator $x - 3$ equals zero when $x = 3$, so $x = 3$ is excluded from the domain. This restriction is declared at the outset and carries through every step of the solution.

When multiple fractions appear, each denominator contributes its own restrictions. The equation $\\frac{1}{x} + \\frac{1}{x - 2} = \\frac{5}{x(x - 2)}$ excludes both $x = 0$ and $x = 2$. Factoring is sometimes necessary to identify all restrictions: the denominator $x^2 - 4$ factors as $(x - 2)(x + 2)$, excluding both $x = 2$ and $x = -2$.

The domain is the set of all real numbers minus the excluded values. Only candidates that survive within this domain qualify as solutions. Stating the domain explicitly at the start of the solution is not a formality — it is the safeguard against accepting extraneous results.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Solving by Clearing Denominators`,
    content: `The standard method for solving a rational equation is to multiply every term on both sides by the least common denominator of all fractions. This eliminates every fraction in a single step, converting the rational equation into a [polynomial equation](!/algebra/equations/polynomial) that can be solved with familiar techniques.

For the equation $\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$, the LCD is $(x - 1)(x + 4)$. Multiplying every term by this product:

@academic[formula_callout:Solving by Clearing Denominators
$$3(x + 4) + 2(x - 1) = (x - 1)(x + 4)$$]@

Expanding both sides:

@academic[formula_callout:Solving by Clearing Denominators
$$3x + 12 + 2x - 2 = x^2 + 3x - 4$$]@

@academic[formula_callout:Solving by Clearing Denominators
$$5x + 10 = x^2 + 3x - 4$$]@

Rearranging into standard form:

@academic[formula_callout:Solving by Clearing Denominators
$$x^2 - 2x - 14 = 0$$]@

The [quadratic formula](!/algebra/equations/quadratic) gives $x = 1 \\pm \\sqrt{15}$. Neither value equals $1$ or $-4$, so both lie within the domain and both are genuine solutions.

@academic[pitfall,aside:true,width:35%:Multiplying only the fractions
Multiplying only the fractions by $(x - 1)(x + 4)$ and leaving the $1$ as it is gives $5x + 10 = 1$, so $x = -\\frac{9}{5}$, which does not satisfy the equation. With the $1$ multiplied too, the solutions are $x = 1 \\pm \\sqrt{15}$.
[Read more](!#pitfall-multiplying-only-the-fractions)]@

In this example the right side is the plain number $1$, a term with no visible denominator. When the whole equation is multiplied by the LCD, that term is multiplied as well, and the product $1 \\cdot (x - 1)(x + 4)$ is what supplies the $x^2$ on the right of the cleared equation.

The LCD must include every distinct factor that appears in any denominator, each raised to the highest power at which it occurs. Identifying the LCD accurately is essential — multiplying by an expression that leaves out a factor of some denominator leaves those fractions uncleared, while using an unnecessarily large one introduces extra factors that complicate the resulting polynomial without benefit.

To solve your own rational equation with each step shown, use the [rational equation solver](!/algebra/calculators/equations/rational).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Extraneous Solutions`,
    content: ``,
  contentAfterRule1: `

These are extraneous solutions.

Return to the equation $\\frac{x}{x - 3} = \\frac{9}{x - 3} + 2$. The domain excludes $x = 3$. Multiply both sides by $(x - 3)$:

@academic[formula_callout:Extraneous Solutions
$$x = 9 + 2(x - 3)$$]@

@academic[formula_callout:Extraneous Solutions
$$x = 9 + 2x - 6$$]@

@academic[formula_callout:Extraneous Solutions
$$x = 2x + 3$$]@

@academic[formula_callout:Extraneous Solutions
$$-x = 3$$]@

@academic[formula_callout:Extraneous Solutions
$$x = -3$$]@

Checking: $\\frac{-3}{-3 - 3} = \\frac{-3}{-6} = \\frac{1}{2}$ and $\\frac{9}{-3 - 3} + 2 = \\frac{9}{-6} + 2 = -\\frac{3}{2} + 2 = \\frac{1}{2}$. The value $x = -3$ checks out.

@academic[example:Example
Now consider $\\frac{x}{x - 3} - \\frac{3}{x - 3} = 1$. Multiply by $(x - 3)$: $x - 3 = x - 3$, which simplifies to $0 = 0$. This is an identity — yet $x = 3$ is not a valid solution because it was excluded from the domain. Every real number except $3$ satisfies the original equation.]@

Without the domain check, $x = 3$ would appear to be among the solutions.

@academic[pitfall,aside:true,width:35%:Skipping the domain check
Taking $0 = 0$ from $\\frac{x}{x - 3} - \\frac{3}{x - 3} = 1$ to mean every real number keeps $x = 3$, where both fractions are undefined. The solution set is every real number except $3$.
[Read more](!#pitfall-skipping-the-domain-check)]@

The rule is absolute: every candidate obtained after clearing denominators must be substituted back into the original equation to confirm it does not violate any domain restriction.

For a single candidate the check is quick. It is first compared with the excluded values listed at the start; if it is not one of them, it is substituted into both sides of the original equation, as was done for $x = -3$ above, to confirm that the two sides agree.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Equations with Monomial Denominators`,
    content: `The simplest rational equations have denominators that are single terms — monomials like $x$, $x^2$, or $3x$. The LCD is easy to identify, and the resulting polynomial equation is typically low in degree.

Consider $\\frac{5}{x} + 3 = \\frac{7}{x}$. The only denominator is $x$, so the domain excludes $x = 0$. Multiplying every term by $x$:

@academic[formula_callout:Equations with Monomial Denominators
$$5 + 3x = 7$$]@

@academic[formula_callout:Equations with Monomial Denominators
$$3x = 2$$]@

@academic[formula_callout:Equations with Monomial Denominators
$$x = \\frac{2}{3}$$]@

Since $\\frac{2}{3} \\neq 0$, the solution is valid.

When different powers of $x$ appear in the denominators, the LCD uses the highest power. The equation $\\frac{1}{x} + \\frac{1}{x^2} = \\frac{3}{4}$ has LCD $4x^2$. Multiplying through:

@academic[formula_callout:Equations with Monomial Denominators
$$4x + 4 = 3x^2$$]@

@academic[formula_callout:Equations with Monomial Denominators
$$3x^2 - 4x - 4 = 0$$]@

The quadratic formula yields $x = \\frac{4 \\pm \\sqrt{16 + 48}}{6} = \\frac{4 \\pm 8}{6}$, giving $x = 2$ or $x = -\\frac{2}{3}$. Neither is zero, so both are valid solutions.

Monomial-denominator equations serve as the natural entry point for the technique of clearing denominators because the LCD is always a single power of the variable, making the multiplication step transparent.

@academic[punchline:With single-term denominators the LCD is one monomial, and $x = 0$ is the only value to rule out.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Equations with Polynomial Denominators`,
    content: `When denominators are polynomials of degree two or higher, they must be factored completely before the LCD can be determined. Factoring reveals both the domain restrictions and the structure of the LCD.

Consider the equation $\\frac{2}{x^2 - 1} = \\frac{1}{x - 1}$. The left denominator factors as $(x - 1)(x + 1)$, so the domain excludes $x = 1$ and $x = -1$. The LCD is $(x - 1)(x + 1)$. Multiplying:

@academic[formula_callout:Equations with Polynomial Denominators
$$2 = x + 1$$]@

@academic[formula_callout:Equations with Polynomial Denominators
$$x = 1$$]@

But $x = 1$ is excluded from the domain. The candidate is extraneous, and the equation has no solution.

More complex denominators require careful bookkeeping. For the equation

@academic[formula_callout:Equations with Polynomial Denominators
$$\\frac{3}{x^2 + 5x + 6} + \\frac{1}{x + 2} = \\frac{2}{x + 3}$$]@

factor the quadratic: $x^2 + 5x + 6 = (x + 2)(x + 3)$. The domain excludes $x = -2$ and $x = -3$. The LCD is $(x + 2)(x + 3)$. Multiplying every term:

@academic[formula_callout:Equations with Polynomial Denominators
$$3 + (x + 3) = 2(x + 2)$$]@

@academic[formula_callout:Equations with Polynomial Denominators
$$3 + x + 3 = 2x + 4$$]@

@academic[formula_callout:Equations with Polynomial Denominators
$$6 + x = 2x + 4$$]@

@academic[formula_callout:Equations with Polynomial Denominators
$$x = 2$$]@

Since $2 \\neq -2$ and $2 \\neq -3$, the solution $x = 2$ is valid.

The factoring step is not optional. Attempting to clear unfactored denominators leads to an LCD that is larger than necessary, inflating the degree of the resulting polynomial and creating more opportunities for error.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Proportions and Cross-Multiplication`,
    content: `A proportion is a rational equation in which a single fraction on the left equals a single fraction on the right:

@academic[formula_callout:Proportions and Cross-Multiplication
$$\\frac{A}{B} = \\frac{C}{D}$$]@

`,
  contentAfterRule2: `

This is a special case of clearing denominators — the LCD is $BD$, and multiplying both sides by $BD$ produces $AD = BC$ directly.

@academic[example:Example
For example, $\\frac{x + 1}{x - 2} = \\frac{3}{4}$ becomes $4(x + 1) = 3(x - 2)$, which simplifies to $4x + 4 = 3x - 6$, giving $x = -10$. Since $-10 \\neq 2$, the solution is valid.]@

Cross-multiplication is fast but limited to equations already in the form of two equal fractions. When more than two fractions appear, or when fractions are added or subtracted, the general LCD method is required. Even in the proportional case, domain restrictions must be stated and checked: if the variable appears in $B$ or $D$, any value that zeros out either denominator is excluded.

A common structural clue that an equation is a proportion in disguise: if every term can be combined so that exactly one fraction appears on each side, cross-multiplication applies.

@academic[punchline:Cross-multiplication is clearing denominators for two fractions, so the excluded values must still be checked.]@`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Equations Reducible to Rational Form`,
    content: `Several equation types that do not initially look like rational equations can be rewritten as such, inheriting the full domain-restriction and clearing-denominator framework.

Negative exponents are the most direct case. The equation $x^{-1} + x^{-2} = 6$ is equivalent to $\\frac{1}{x} + \\frac{1}{x^2} = 6$, which is a standard rational equation with monomial denominators. Rewriting negative exponents as fractions is not a choice of style — it is a recognition of what the equation actually is.

@academic[pitfall,aside:true,width:35%:Reading a negative exponent as a negative number
Reading $x^{-1} + x^{-2} = 6$ as $-x - x^2 = 6$ gives $x^2 + x + 6 = 0$, which has no real roots. As fractions, $\\frac{1}{x} + \\frac{1}{x^2} = 6$ has the solutions $x = \\frac{1}{2}$ and $x = -\\frac{1}{3}$.
[Read more](!#pitfall-reading-a-negative-exponent-as-a-negative-number)]@

Rewritten this way, the equation has one excluded value, $x = 0$, and its LCD is $x^2$. From here it is solved exactly like the monomial-denominator equations above: clear the fractions, solve the resulting quadratic, and check each candidate against $x \\neq 0$.

Certain symmetric expressions become rational under substitution. The equation $x + \\frac{1}{x} = \\frac{5}{2}$ can be treated directly as a rational equation by clearing $x$ from the denominator: $x^2 + 1 = \\frac{5x}{2}$, then $2x^2 - 5x + 2 = 0$. Alternatively, the substitution $u = x + \\frac{1}{x}$ captures a structure that appears in many competition and textbook problems.


Here the quadratic $2x^2 - 5x + 2 = 0$ factors as $(2x - 1)(x - 2) = 0$, so $x = 2$ or $x = \\frac{1}{2}$. Neither is $0$, so both are solutions, and each one is the reciprocal of the other: $2 + \\frac{1}{2} = \\frac{5}{2}$. For a general right side $k$, clearing the denominator in $x + \\frac{1}{x} = k$ gives $x^2 - kx + 1 = 0$, and whether that quadratic has real roots depends on the size of $k$.

Equations involving rates, reciprocals of linear expressions, or differences of fractions often reduce to rational equations after algebraic manipulation. In every case, the same discipline applies: identify domain restrictions from any variable denominator, clear denominators systematically, solve the resulting polynomial, and verify all candidates against the original equation.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Summary of Rational Equation Subtypes`,
    content: `The four configurations covered above all use the same underlying technique — identify domain, find LCD, clear denominators, solve, verify — but differ in how the LCD is identified and what specific risks they introduce. The table below compares them at a glance.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Common Pitfalls`,
    content: `Three mistakes account for most wrong answers to rational equations. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `All three slips happen around the step that clears the denominators: a term is left out of the multiplication, values excluded by the original denominators slip back in, or a negative exponent is never recognised as a fraction to be cleared. Substituting into the original equation, not the cleared one, settles the first two. For the third, rewriting $x^{-1}$ as $\\frac{1}{x}$ before anything else prevents the slip.`,
    link: '',
  },
};

 const introContent = {
  id: 'intro',
  title: `Equations with Variables in the Denominator`,
  content: `When the unknown appears below a fraction bar, the equation acquires a feature that no polynomial equation possesses: certain values of the variable are forbidden outright, excluded from the domain before any solving begins. A rational equation is defined by this presence of the variable in at least one denominator. The standard solving technique — clearing all denominators by multiplying through — converts the equation into a polynomial one, but the conversion is not always reversible. Values that zero out a denominator may survive the algebra and masquerade as solutions, making verification against the original domain restrictions an unavoidable final step.`,
};

// FAQ pass 2026-10-31: kept the three existing questions. Added adding rates
// in the two-pipe problem (the opening example under "Definition"), why
// 2/(x^2 - 1) = 1/(x - 1) has no solution (example and figure card under
// "Equations with Polynomial Denominators") and why x + 1/x cannot equal 1
// (fact box under "Equations Reducible to Rational Form"). Constant versus
// variable denominators is asked on equations/linear.
const faqQuestions = {
  obj1: {
    question: "Can a rational equation have infinitely many solutions?",
    answer: "Yes, but usually with a hole in them. Clearing denominators in $\\frac{x}{x - 3} - \\frac{3}{x - 3} = 1$ leaves $x - 3 = x - 3$, an identity, so every real number appears to work. The excluded value survives that check though: $x = 3$ zeroes a denominator, so the solution set is every real number except $3$.",
    sectionId: "4"
  },
  obj2: {
    question: "Does it have to be the least common denominator, or will any common denominator do?",
    answer: "Any common multiple clears the fractions, but the least one keeps the resulting polynomial smallest. Choose something that is not a multiple of every denominator and some fractions survive the multiplication; choose something needlessly large and you carry extra factors into a messier polynomial for no gain. The LCD takes every distinct factor at the highest power it appears.",
    sectionId: "3"
  },
  obj3: {
    question: "How do you spot that an equation is really a proportion?",
    answer: "Combine terms and count the fractions: if exactly one fraction sits on each side, cross-multiplication applies and $\\frac{A}{B} = \\frac{C}{D}$ becomes $AD = BC$. With three or more fractions, or with fractions being added on one side, fall back to the general LCD method. Either way the domain restrictions still have to be checked.",
    sectionId: "7"
  },
  obj4: {
    question: "Why do you add rates, not times, when two pipes fill a tank together?",
    answer: "Because the work done per hour adds up, while the hours do not. A pipe that fills a tank in $3$ hours does $\\frac{1}{3}$ of it each hour, and one that takes $6$ hours does $\\frac{1}{6}$. Together they do $\\frac{1}{2}$ per hour, so $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{t}$ gives $t = 2$ hours. Adding the times would give $9$ hours, longer than either pipe alone.",
    sectionId: "1"
  },
  obj5: {
    question: "Why does $\\frac{2}{x^2 - 1} = \\frac{1}{x - 1}$ have no solution?",
    answer: "Because the only candidate is an excluded value. Factoring gives $x^2 - 1 = (x - 1)(x + 1)$, so $x = 1$ and $x = -1$ are ruled out first; clearing denominators then gives $2 = x + 1$, so $x = 1$. That value makes both denominators zero, so it is extraneous, and nothing else is left. The graphs agree: the two sides never meet anywhere in the domain.",
    sectionId: "6"
  },
  obj6: {
    question: "Can $x + \\frac{1}{x}$ equal $1$?",
    answer: "No, not for any real $x$. Clearing the denominator in $x + \\frac{1}{x} = k$ gives $x^2 - kx + 1 = 0$, whose discriminant is $k^2 - 4$, so real solutions need $k \\geq 2$ or $k \\leq -2$; for $k = 1$ it is $-3$. A positive $x$ makes the sum at least $2$, reached only at $x = 1$, and a negative $x$ makes it at most $-2$.",
    sectionId: "8"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Rational Equations",
    "description": "Master rational equations: domain restrictions, clearing denominators with LCD, extraneous solutions, monomial and polynomial denominators, cross-multiplication for proportions, and equations reducible to rational form.",
    "url": "https://www.learnmathclass.com/algebra/equations/rational",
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
      "name": "Rational Equations"
    },
    "teaches": [
      "Definition of rational equations",
      "Identifying domain restrictions",
      "Clearing denominators with LCD",
      "Recognizing extraneous solutions",
      "Solving with polynomial denominators",
      "Cross-multiplication for proportions",
      "Equations reducible to rational form"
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
        "name": "Rational Equations",
        "item": "https://www.learnmathclass.com/algebra/equations/rational"
      }
    ]
  },
}

  const fpRatDomain = { kind: 'pieces', svgTitle: 'x/(x - 3) and 9/(x - 3) + 2: x = 3 excluded, they meet at x = -3', xRange: [-6, 8], yRange: [-6, 10],
    pieces: [
      { fn: (x) => x / (x - 3), from: -6, to: 2.99, ends: [null, null], color: 'f' },
      { fn: (x) => x / (x - 3), from: 3.01, to: 8, ends: [null, null], color: 'f' },
      { fn: (x) => 9 / (x - 3) + 2, from: -6, to: 2.99, ends: [null, null], color: 'g' },
      { fn: (x) => 9 / (x - 3) + 2, from: 3.01, to: 8, ends: [null, null], color: 'g' },
    ],
    vlines: [{ x: 3 }],
    points: [{ x: -3, y: 0.5 }],
    notes: [{ x: 3, y: 9, text: 'x = 3 excluded', pos: 'w' }, { x: -3, y: 1.6, text: 'x = −3: both sides 1/2', pos: 'n', color: 'r' },
      { x: 4.2, y: 0.6, text: 'x/(x − 3)', pos: 'e', color: 'f' }, { x: 5, y: 7.6, text: '9/(x − 3) + 2', pos: 'e', color: 'g' }],
    caption: 'x = 3 is ruled out first; the two sides meet only at x = −3' };
  const fpRatHole = { kind: 'pieces', svgTitle: 'x/(x - 3) - 3/(x - 3) equals 1 for every x except 3', xRange: [-2, 8], yRange: [-1, 3],
    pieces: [
      { fn: () => 1, from: -2, to: 3, ends: [null, 'open'], color: 'f' },
      { fn: () => 1, from: 3, to: 8, ends: ['open', null], color: 'f', label: { text: 'x/(x − 3) − 3/(x − 3)', x: 5.5, y: 1, pos: 'n' } },
    ],
    vlines: [{ x: 3 }],
    notes: [{ x: 3, y: 2.6, text: 'x = 3: undefined', pos: 'e' }, { x: 0.5, y: 1, text: '= 1, the right side', pos: 's', color: 'g' }],
    caption: 'Clearing gives 0 = 0, yet the solution set is every x except 3' };
  const fpRatNone = { kind: 'pieces', svgTitle: '2/(x^2 - 1) and 1/(x - 1) never meet; the candidate x = 1 is excluded', xRange: [-4, 4], yRange: [-5, 5],
    pieces: [
      { fn: (x) => 2 / (x * x - 1), from: -4, to: -1.002, ends: [null, null], color: 'f' },
      { fn: (x) => 2 / (x * x - 1), from: -0.998, to: 0.998, ends: [null, null], color: 'f' },
      { fn: (x) => 2 / (x * x - 1), from: 1.002, to: 4, ends: [null, null], color: 'f' },
      { fn: (x) => 1 / (x - 1), from: -4, to: 0.998, ends: [null, null], color: 'g' },
      { fn: (x) => 1 / (x - 1), from: 1.002, to: 4, ends: [null, null], color: 'g' },
    ],
    vlines: [{ x: -1 }, { x: 1 }],
    notes: [{ x: -3, y: 1.2, text: '2/(x² − 1)', pos: 'n', color: 'f' }, { x: 2.6, y: 2.4, text: '1/(x − 1)', pos: 'e', color: 'g' },
      { x: 1.15, y: 4.6, text: 'candidate x = 1 excluded', pos: 'e' }, { x: -1.1, y: 4.6, text: 'x = −1 excluded', pos: 'w' }],
    caption: 'The graphs never meet: the only candidate, x = 1, is excluded' };

  const conceptIntroFigures = {
    pipeTable: ciPipeTable,
  };

  const demoUnits = {
    domain: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRatDomain),
      caption: 'The excluded value is a wall, not a solution',
      text: 'The section\'s x/(x &#8722; 3) = 9/(x &#8722; 3) + 2, each side drawn as its own graph. Both break at the dashed line x = 3, where the shared denominator is zero: no point of either graph exists there, so 3 is declared out of the domain before solving. The graphs meet once, at x = &#8722;3, where both sides equal 1/2.',
    }),
    hole: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRatHole),
      caption: 'An identity with one point missing',
      text: 'The section\'s x/(x &#8722; 3) &#8722; 3/(x &#8722; 3) = 1. The left side simplifies to (x &#8722; 3)/(x &#8722; 3), which is 1 wherever it is defined, so its graph lies exactly on the right side y = 1, except for the open circle at x = 3, where it is undefined. Clearing denominators reports 0 = 0; the graph shows the solution set is every real number except 3.',
    }),
    none: demoUnitFrame({
      svg: renderFunctionPlotV4(fpRatNone),
      caption: 'A candidate that lands on an excluded value',
      text: 'The section\'s 2/(x&#178; &#8722; 1) = 1/(x &#8722; 1). Clearing denominators gives 2 = x + 1, so x = 1, but x = 1 is one of the excluded values (dashed). The graphs confirm it: the two sides never meet anywhere in the domain, and the only place the algebra points to is the vertical line where both are undefined. The equation has no solution.',
    }),
  };

  const rationalSubtypeTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four kinds of rational equation',
    preface: 'Rational equations differ in what sits in the denominators. The kind decides how to clear them.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Every kind ends with a check',
    conclusion: 'Whatever the method, a candidate that makes a denominator zero is excluded.',
    root: { name: 'Rational equations', sub: '4 subtypes' },
    children: [
      { id: 'mono', name: 'Monomial denominators', items: [ { label: 'LCD', text: 'the highest power of $x$' } ], flag: true, warn: '$x \\neq 0$' },
      { id: 'poly', name: 'Polynomial denominators', items: [ { label: 'First', text: 'factor every denominator' }, { label: 'LCD', text: 'product of the distinct factors' } ] },
      { id: 'prop', name: 'Proportion', symbol: '$A/B = C/D$', items: [ { label: 'Method', text: 'cross-multiply to $AD = BC$' } ], flag: true, warn: '$B, D \\neq 0$' },
      { id: 'red', name: 'Reducible', items: [ { label: 'Looks like', text: 'negative exponents or $x + 1/x$' }, { label: 'First', text: 'rewrite as a standard rational equation' } ] },
    ],
  };

  // MistakeFix 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj10 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'multiplying-only-the-fractions', name: `Multiplying only the fractions`, errorAt: 1,
        what: `The equation contains a term with no denominator, and only the fractions are multiplied by the LCD. The term without a denominator is copied into the cleared equation unchanged.`,
        wrong: [`$$\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$$`, `$$\\implies 3(x + 4) + 2(x - 1) = 1$$`, `$$5x + 10 = 1$$`, `$$\\implies x = -\\frac{9}{5}$$`],
        right: [`$$\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$$`, `The $1$ is multiplied by the LCD as well.`, `$$3(x + 4) + 2(x - 1) = (x - 1)(x + 4)$$`, `$$x^2 - 2x - 14 = 0$$`, `$$\\implies x = 1 \\pm \\sqrt{15}$$`, `Neither value is $1$ or $-4$, so both are solutions.`],
        why: `The LCD is found by looking at the denominators, so attention stays on the fractions, and a whole number looks as if it needs nothing.`,
        check: `Substitute the result into the original equation. $x = -\\frac{9}{5}$ gives $\\frac{3}{-14/5} + \\frac{2}{11/5} = -\\frac{15}{14} + \\frac{10}{11} = -\\frac{25}{154}$, not $1$.` },
      { id: 'skipping-the-domain-check', name: `Skipping the domain check`, errorAt: 3,
        what: `The cleared equation is solved, and its solutions are reported as the answer without being compared with the excluded values.`,
        wrong: [`$$\\frac{x}{x - 3} - \\frac{3}{x - 3} = 1$$`, `$$\\implies x - 3 = x - 3$$`, `$$\\implies 0 = 0$$`, `So every real number is reported as a solution.`],
        right: [`$$\\frac{x}{x - 3} - \\frac{3}{x - 3} = 1$$`, `$$\\implies x - 3 = x - 3$$`, `$$\\implies 0 = 0$$`, `The domain excludes $x = 3$, so the solution set is every real number except $3$. In the same way, $\\frac{2}{x^2 - 1} = \\frac{1}{x - 1}$ clears to $2 = x + 1$, so $x = 1$; but $x = 1$ is excluded, and that equation has no solution.`],
        why: `Multiplying by the LCD removes the denominators, and with them the only visible sign of the restrictions. The cleared equation looks like an ordinary polynomial equation, which has no excluded values.`,
        check: `Substitute each candidate into the original equation, not the cleared one. At $x = 3$ the term $\\frac{3}{3 - 3}$ is a division by zero, and at $x = 1$ so is $\\frac{1}{1 - 1}$.` },
      { id: 'reading-a-negative-exponent-as-a-negative-number', name: `Reading a negative exponent as a negative number`, errorAt: 1,
        what: `In an equation written with negative exponents, $x^{-1}$ and $x^{-2}$ are read as $-x$ and $-x^2$, so the equation is never rewritten as a rational one.`,
        wrong: [`$$x^{-1} + x^{-2} = 6$$`, `$$\\implies -x - x^2 = 6$$`, `$$\\implies x^2 + x + 6 = 0$$`, `The discriminant is $1 - 24 = -23 < 0$, so no real solution is reported.`],
        right: [`$$x^{-1} + x^{-2} = 6$$`, `$x^{-1} = \\frac{1}{x}$ and $x^{-2} = \\frac{1}{x^2}$, with $x \\neq 0$. Multiplying by the LCD $x^2$:
$$\\frac{1}{x} + \\frac{1}{x^2} = 6$$`, `$$\\implies x + 1 = 6x^2$$`, `$$\\implies 6x^2 - x - 1 = 0$$`, `$$(3x + 1)(2x - 1) = 0$$`, `So $x = \\frac{1}{2}$ or $x = -\\frac{1}{3}$. Neither is zero, so both are solutions.`],
        why: `The minus sign in the exponent looks like the minus sign of a negative number, but it stands for a reciprocal, not a change of sign.`,
        check: `Substitute the results. $x = \\frac{1}{2}$ gives $2 + 4 = 6$, and $x = -\\frac{1}{3}$ gives $-3 + 9 = 6$.` },
    ],
  };
  // ScopeCard data (rational-domain-scope); every fact is from the section text
  const rationalDomainScope = {
    header: { kicker: 'Rational equations', title: 'Domain restrictions', lede: 'Values that make any denominator zero are excluded before the equation is touched.' },
    rule: { name: 'Domain', expr: 'all real numbers minus the excluded values', condition: 'no denominator in the original equation equals zero' },
    inside: { title: 'Candidates for solutions', items: [
      { id: 'keep', expr: 'Any value that keeps every denominator nonzero', why: 'Only candidates that survive within the domain qualify as solutions.' },
    ] },
    outside: { title: 'Never solutions', items: [
      { id: 'one', expr: '$x = 3$ in $\\dfrac{x}{x - 3} = \\dfrac{9}{x - 3} + 2$', why: 'The denominator $x - 3$ is zero there, whatever the later algebra suggests.' },
      { id: 'two', expr: '$x = 0$ and $x = 2$ in $\\dfrac{1}{x} + \\dfrac{1}{x - 2} = \\dfrac{5}{x(x - 2)}$', why: 'Each denominator contributes its own restriction.' },
    ] },
    edgeCases: { badge: 'Factor first', items: [
      { id: 'factor', marker: '$x^2 - 4$', body: 'A denominator may hide restrictions: $x^2 - 4 = (x - 2)(x + 2)$ excludes both $x = 2$ and $x = -2$.' },
    ] },
  };


  // Procedure rollout 2026-11-14: Clearing denominators, step by step (obj3).
  const clearingDenominatorsSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: '$\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$',
      rows: [
        { step: 'Find the least common denominator', example: '$(x - 1)(x + 4)$' },
        { step: 'Multiply every term on both sides by it', stepSub: 'The plain number $1$ is multiplied as well', example: '$3(x + 4) + 2(x - 1) = (x - 1)(x + 4)$' },
        { step: 'Expand both sides', example: '$5x + 10 = x^2 + 3x - 4$' },
        { step: 'Rearrange into standard form', example: '$x^2 - 2x - 14 = 0$' },
        { step: 'Solve the polynomial equation', example: '$x = 1 \\pm \\sqrt{15}$' },
        { check: true, step: 'Check the solutions against the excluded values', example: 'neither equals $1$ or $-4$: both are solutions' },
      ],
    },
  };

   return {
  props: {
    pageTheorems,
    clearingDenominatorsSteps,
      rationalDomainScope,
    pitfallData,
    rationalSubtypeTree,
    sectionsContent,
    introContent,
    obj3Table,
    obj8Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    conceptIntroFigures,
    seoData: {
      title: "Rational Equations: Clearing Denominators & Checking | Learn Math Class",
      description: "Master rational equations: domain restrictions, clearing denominators with LCD, extraneous solutions, monomial and polynomial denominators, cross-multiplication for proportions, and equations reducible to rational form.",
      keywords: keyWords.join(", "),
      url: "/algebra/equations/rational",
      name: "Rational Equations"
    },
  }
}
   }

const scopeTheme = { title: '#06357A', accent: '#2563EB', indigoSoft: '#dbeafe', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function RationalEquationsPage({ pageTheorems,  clearingDenominatorsSteps,rationalDomainScope,  pitfallData,rationalSubtypeTree, 
  seoData,
  sectionsContent,
  introContent,
  obj3Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures,
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `One pipe fills a tank in 3 hours, another in 6 hours. Working together, how long do they take?`,
        content: [
          `In one hour the first pipe fills $\\frac{1}{3}$ of the tank and the second $\\frac{1}{6}$. If together they need $t$ hours, they fill $\\frac{1}{t}$ of the tank per hour, so $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{t}$. The unknown has landed below a fraction bar.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Trying values of t, only t = 2 makes the two sides agree — and t = 0 cannot even be tried.`,
        content: [
          ciTable('pipeTable'),
          `Together the pipes fill the tank in $2$ hours. Putting $t = 0$ into $\\frac{1}{t}$ would mean dividing by zero, so that value is ruled out before any arithmetic is done.`,
        ],
      },
      {
        id: 'pattern',
        lead: `With the unknown in a denominator, some values are forbidden from the start.`,
        content: [
          `The distinction matters because a variable denominator can equal zero, and division by zero is undefined. A constant denominator like $3$ is always nonzero and creates no restrictions. The moment $x$ appears below the fraction bar, the equation inherits domain constraints that must be identified and enforced throughout the solving process.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A **rational equation** is an equation in which the variable appears in the denominator of at least one fraction.`,
        formula: [
          `A rational equation is any equation containing at least one fraction in which the variable appears in the denominator. The equation`,
          `@academic[formula_callout:Definition
$$\\frac{3}{x - 1} + \\frac{2}{x + 4} = 1$$]@`,
          `is rational because the variable $x$ sits inside two denominators. By contrast, the equation $\\frac{x + 1}{3} = 2$ is not rational — its denominator is a constant, and the equation is simply a [linear equation](!/algebra/equations/linear) with a fractional coefficient.`,
        ],
        footer: `So $\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{t}$ is a rational equation, and its solution is $t = 2$.`,
      },
      {
        id: 'kind',
        lead: `Rational equations are equations between rational expressions — quotients of polynomials.`,
        content: [
          `Rational equations arise naturally from rates, proportions, and any setting where a quantity is expressed as a ratio of two variable expressions. Algebraically, they are equations involving rational expressions — quotients $\\frac{P(x)}{Q(x)}$ where $P(x)$ and $Q(x)$ are [polynomials](!/algebra/polynomials).`,
        ],
      },
      {
        id: 'caveat',
        lead: `Values that make a denominator zero must be excluded before solving and checked again afterwards.`,
        content: `Multiplying through by the denominators can produce answers that make one of them zero; such answers are rejected, as [extraneous solutions](!/algebra/equations/rational#4) explains. The values to exclude are found first, in [domain restrictions](!/algebra/equations/rational#2).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers domain restrictions, clearing denominators, extraneous solutions, monomial and polynomial denominators, proportions and cross-multiplication, and equations reducible to rational form.`,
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
          <div key={'unit-domain'} dangerouslySetInnerHTML={{ __html: demoUnits.domain }} />,
          `Stating the excluded values first is what later catches an extraneous candidate.`,
          <DiagramFrame
            key={'obj2-scope'}
            id="rational-domain-scope"
            title="Domain restrictions for rational equations"
            source="/algebra/equations/rational"
            before={`The card draws the line that is declared before any algebra starts: which values can never be solutions.`}
            after={`Stating the domain at the outset is the safeguard against accepting extraneous results.`}
          >
            <ScopeCard data={rationalDomainScope} variant="boundary" theme={scopeTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <DiagramFrame
            key={'obj3-procedure'}
            id="clearing-denominators-steps"
            title="Clearing denominators, step by step"
            source="/algebra/equations/rational"
            before={"The equation of this section, from the LCD to the domain check. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={clearingDenominatorsSteps} variant="worked" />
          </DiagramFrame>,
          `The walkthrough above follows one equation from start to finish. The same method, stated for any rational equation, has six stages. Two of them come before the LCD is found: factoring the denominators and writing down the excluded values. Each stage has one thing to watch for; press Next to move through them in order.`,
          <DiagramFrame
            key={'procedure-rational-solving-stages'}
            id="rational-equation-solving-stages"
            title="Solving a Rational Equation, Stage by Stage"
            source="/algebra/equations/rational"
            related={false}
          >
            <ProcedureV2 data={rationalSolvingStages} variant="stages" />
          </DiagramFrame>,
          `@academic[punchline:Multiplying every term by the LCD turns a rational equation into a polynomial one in a single step.]@`,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to solve a rational equation](!/algebra/equations/methods/rational-equations) →@`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <Theorem key={'thm-multiplying-by-variable-expression'} id="multiplying-by-variable-expression" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj4.contentAfterRule1,
          <div key={'unit-hole'} dangerouslySetInnerHTML={{ __html: demoUnits.hole }} />,
          `An identity after clearing still inherits every restriction of the original equation.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <div key={'unit-none'} dangerouslySetInnerHTML={{ __html: demoUnits.none }} />,
          `Factoring the denominators first is what reveals x = 1 as excluded.`,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <Theorem key={'thm-cross-multiplication'} id="cross-multiplication" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj7.contentAfterRule2,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-rational-equations-reducible-rational-form-matrix'}
            id="rational-equations-reducible-rational-form-matrix"
            title="Equations Reducible to Rational Form"
            source="/algebra/equations/rational"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:Negative exponents and reciprocals hide rational equations; once rewritten, they are solved and checked like any other.]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-rational-summary-rational-equation-subtypes-matrix'}
            id="rational-summary-rational-equation-subtypes-matrix"
            title="Summary of Rational Equation Subtypes"
            source="/algebra/equations/rational"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj9-diagram'}
            id="rational-equation-subtypes-tree"
            title="Four kinds of rational equation"
            source="/algebra/equations/rational"
          >
            <TopDownTree data={rationalSubtypeTree} />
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
            id="rational-equation-pitfalls"
            title="Common pitfalls in rational equations"
            source="/algebra/equations/rational"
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
        title:`Rational Equations FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rational Equations</h1>
   <br/>
   <br/>
   <SectionTableOfContents
     sections={genericSections}
     showSecondaryNav={true}
     secondaryNavMode="siblings"
     secondaryNavTitle="More in this Section"
   />
   <LessonLinks url="/algebra/equations/rational" />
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