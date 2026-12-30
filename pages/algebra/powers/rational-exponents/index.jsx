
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
import BeforeAfter from '@/app/components/infographics/BeforeAfter/BeforeAfter'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import { tableHeaders } from '@/app/styles/theme'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import powersRootsLogsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/algebra-powers-roots-logarithms'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "Rational exponents connect powers and roots: a^(m/n) is the nth root of a^m. The page builds fractional exponents from roots, covers notation, negative rational exponents and domain rules, checks that the laws still hold, and simplifies expressions, including products of roots with different indices.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="26" font-family="Georgia,serif" font-size="11" fill="#042C53" text-anchor="middle" font-style="italic">8&#178;&#8260;&#179; = (&#8731;8)&#178;</text><text x="40" y="46" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-style="italic">= 4</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">roots as powers</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj5Table ("Domain Considerations"); converted from the table's own cells.
const fm_obj5Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Root index n","features":[{"id":"c1","name":"Allowed base (real)","type":"text"},{"id":"c2","name":"Example","type":"text"},{"id":"c3","name":"Counterexample","type":"text"}],"items":[{"id":"r1","name":"n even","values":{"c1":"a ≥ 0","c2":"16$^{1/4}$ = 2","c3":"(−4)$^{1/2}$ undefined in reals (defined in [complex numbers](!/complex-numbers))"}},{"id":"r2","name":"n odd","values":{"c1":"any real a","c2":"(−8)$^{1/3}$ = −2","c3":"— none"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj3Table ("Fractional Exponents"); converted from the table's own cells.
const fm_obj3Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Expression","features":[{"id":"c1","name":"Root-first route","type":"text"},{"id":"c2","name":"Power-first route","type":"text"},{"id":"c3","name":"Easier route","type":"text"}],"items":[{"id":"r1","name":"8$^{2/3}$","values":{"c1":"8$^{1/3}$ = 2, then 2² = 4","c2":"8² = 64, then ³√64 = 4","c3":"root-first (smaller intermediates)"}},{"id":"r2","name":"27$^{4/3}$","values":{"c1":"27$^{1/3}$ = 3, then 3⁴ = 81","c2":"27⁴ = 531,441, then ³√531,441 = 81","c3":"root-first (decisively)"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Algebra methods", items: [
      { skill: "Solve compound interest problems", href: "/algebra/methods/compound-interest-problems", desc: "A = P(1 + r/n)^(nt) and A = Pe^(rt): find the amount, the principal, the time or the rate.", level: "applied" },
      { skill: "Convert between rational exponents and roots", href: "/algebra/methods#rational-exponents", desc: "A fraction in the exponent, or a root that would be easier as a power: $8^{2/3}$, $\\sqrt[5]{x^2}$, $x^{1/2}$.", level: "atomic" },
      { skill: "Evaluate a logarithm", href: "/algebra/methods/evaluate-logarithms", desc: "Ask \"which exponent?\", use the key values, or change the base for a calculator.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/algebra/powers/rational-exponents')

 const keyWords = [
  "rational exponents",
  "fractional exponents",
  "a^(1/n) = nth root",
  "a^(m/n) meaning",
  "roots as powers",
  "exponent fraction",
  "simplify rational exponents",
  "negative rational exponents",
  "convert radicals to exponents",
  "fractional powers",
  "exponent rules fractions",
  "nth root exponent form",
  "rational exponent examples",
  "how to solve rational exponents",
  "radicals and exponents"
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

  // obj3 — comparison: root-first vs power-first routes for a^(m/n)
  const obj3Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Expression</th>
      <th style="${tableHeaders.comparison}">Root-first route</th>
      <th style="${tableHeaders.comparison}">Power-first route</th>
      <th style="${tableHeaders.comparison}">Easier route</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">8<sup>2/3</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>1/3</sup> = 2, &nbsp;then 2² = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8² = 64, &nbsp;then ³√64 = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">root-first &nbsp;(smaller intermediates)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">27<sup>4/3</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">27<sup>1/3</sup> = 3, &nbsp;then 3⁴ = 81</td>
      <td style="padding: 12px 15px; color: #34495e;">27⁴ = 531,441, &nbsp;then ³√531,441 = 81</td>
      <td style="padding: 12px 15px; color: #34495e;">root-first &nbsp;(decisively)</td>
    </tr>
  </tbody>
</table>
`

  // obj5 — comparison: even-root vs odd-root domain rules
  const obj5Table = `
<table class="styled-table" style="border-collapse: collapse; width: 75%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Root index n</th>
      <th style="${tableHeaders.comparison}">Allowed base (real)</th>
      <th style="${tableHeaders.comparison}">Example</th>
      <th style="${tableHeaders.comparison}">Counterexample</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">n even</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">16<sup>1/4</sup> = 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(−4)<sup>1/2</sup> undefined in reals &nbsp;(defined in <a href="/complex-numbers" style="${linkStyle}">complex numbers</a>)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">n odd</td>
      <td style="padding: 12px 15px; color: #34495e;">any real a</td>
      <td style="padding: 12px 15px; color: #34495e;">(−8)<sup>1/3</sup> = −2</td>
      <td style="padding: 12px 15px; color: #34495e;">— none</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — summary: capstone collecting the canonical rational-exponent forms
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Form</th>
      <th style="${tableHeaders.summary}">Radical equivalent</th>
      <th style="${tableHeaders.summary}">Domain (real)</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Suggested computation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">ⁿ√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0 if n even; &nbsp;any real if n odd</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>1/3</sup> = 2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">take the n-th root directly</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a<sup>m/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(ⁿ√a)<sup>m</sup> &nbsp;=&nbsp; ⁿ√(a<sup>m</sup>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">same as a<sup>1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>2/3</sup> = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">root first, then raise to m-th power</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">a<sup>−1/n</sup></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1 ⁄ ⁿ√a</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0; &nbsp;same n-parity rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>−1/3</sup> = 1⁄2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">root, then reciprocate</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">a<sup>−m/n</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">1 ⁄ (ⁿ√a)<sup>m</sup></td>
      <td style="padding: 12px 15px; color: #34495e;">a ≠ 0; &nbsp;same n-parity rule</td>
      <td style="padding: 12px 15px; color: #34495e;">8<sup>−2/3</sup> = 1⁄4</td>
      <td style="padding: 12px 15px; color: #34495e;">compute a<sup>m/n</sup>, then reciprocate</td>
    </tr>
  </tbody>
</table>
`

    const sectionsContent={

   obj0: {
  title: `Key Terms`,
  content: `
## Concepts on This Page
 
- [Rational Exponent](!/algebra/definitions#rational_exponent) — $a^{m/n} = \\sqrt[n]{a^m}$, connecting powers to roots
- [Root](!/algebra/definitions#root) — $a^{1/n} = \\sqrt[n]{a}$
- [Power of a Power](!/algebra/definitions#power_of_a_power) — $(a^{1/n})^n = a$ forces the definition
- [Negative Exponent](!/algebra/definitions#negative_exponent) — combines with rational exponents: $a^{-m/n} = 1/a^{m/n}$`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},

 obj1: {
  title: `The Question`,
  content: `The expression $a^2$ means $a \\cdot a$. The expression $a^{-3}$ means $\\frac{1}{a^3}$. Both follow from clear definitions. But what should $a^{1/2}$ mean? Repeated multiplication offers no help — there is no way to multiply $a$ by itself "half a time."

The approach is the same one that defined [negative exponents](!/algebra/powers/negative-exponents): let the laws decide. If the product rule $a^m \\cdot a^n = a^{m+n}$ is to hold for all exponents, then $a^{1/2} \\cdot a^{1/2}$ must equal $a^{1/2 + 1/2} = a^1 = a$. So $a^{1/2}$ is the number that, when multiplied by itself, gives $a$.

That number is $\\sqrt{a}$. The laws do not suggest this interpretation — they demand it. Any other value assigned to $a^{1/2}$ would break the product rule, and with it the entire algebraic framework built on natural and negative exponents.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Roots as Powers`,
  content: `The argument for $a^{1/2}$ generalizes immediately. If $a^{1/n}$ is multiplied by itself $n$ times, the product rule gives:

@academic[formula_callout:Roots as Powers
$$\\underbrace{a^{1/n} \\cdot a^{1/n} \\cdots a^{1/n}}_{n \\text{ times}} = a^{n \\cdot (1/n)} = a^1 = a$$]@

So $a^{1/n}$ must be the number whose $n$th power is $a$ — that is, the $n$th root of $a$:

@academic[formula_callout:Roots as Powers
$$a^{1/n} = \\sqrt[n]{a}$$]@

Root notation and exponent notation are two ways of writing the same thing. The expression $\\sqrt[3]{8}$ and $8^{1/3}$ both equal $2$, because $2^3 = 8$. The expression $\\sqrt[4]{16}$ and $16^{1/4}$ both equal $2$, because $2^4 = 16$. The expression $27^{1/3} = \\sqrt[3]{27} = 3$, because $3^3 = 27$.

The exponent form is often more convenient for algebraic manipulation, since the [laws of exponents](!/algebra/powers/exponent-rules/) apply directly. The radical form is often preferred for numerical computation and when presenting final answers. Fluency in both notations — and the ability to convert freely between them — is essential.`,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Fractional Exponents`,
  content: `A rational exponent with a numerator other than $1$ combines a root and a power. The expression $a^{m/n}$ can be interpreted in two equivalent ways:`,
  contentAfterRule1: `
Both routes produce the same result — the power of a power rule guarantees this — but one path may be computationally easier than the other.

For $8^{2/3}$, taking the root first is simpler: $8^{1/3} = 2$, then $2^2 = 4$. Taking the power first means computing $8^2 = 64$ and then $\\sqrt[3]{64} = 4$ — correct, but with larger intermediate numbers.

For $27^{4/3}$, the root-first approach gives $27^{1/3} = 3$, then $3^4 = 81$. The power-first approach requires $27^4 = 531441$ and then $\\sqrt[3]{531441} = 81$. The choice is clear.

@academic[pitfall,aside:true,width:35%:Swapping the root and the power
Taking the numerator of $8^{2/3}$ as the root gives $\\left(\\sqrt{8}\\right)^3 = 16\\sqrt{2} \\approx 22.6$. The denominator is the root: $\\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$.
[Read more](!#pitfall-swapping-the-root-and-the-power)]@

The general strategy is to take the root first whenever the base has a clean $n$th root. This keeps the numbers manageable and reduces the chance of arithmetic errors.

To evaluate a fractional power such as $100^{2.5}$, use the [exponent calculator](!/calculators/exponent-calculator); it also shows the result in radical form.`,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
    title: `Rational Exponent Notation`,
    lead: `One fraction doing two jobs, the single context where equal fractions can disagree, and the parentheses that keep calculators honest.`,
    inherited: `$a^n$ and its binding — [natural exponents](!/algebra/powers/natural-exponents#notation); the minus in the exponent — [negative exponents](!/algebra/powers/negative-exponents#notation); the radical mark — [roots](!/algebra/roots).`,
    entries: [
      {
        id: 'fractional-superscript',
        tex: `$a^{m/n}$`,
        read: `a to the m over n`,
        means: `The fraction splits its jobs: the denominator is the root's index, the numerator an ordinary power — bottom of the fraction, bottom job. The two evaluation routes are worked in **Fractional Exponents** above.`,
        cases: `Numerator $1$ — a pure root, $a^{1/n} = \\sqrt[n]{a}$, the bridge of **Roots as Powers** above. Negative numerator — the reciprocal joins in, **Negative Rational Exponents** below.`,
        alsoWritten: `$\\sqrt[n]{a^m}$ and $\\left(\\sqrt[n]{a}\\right)^m$ — the radical spellings; exponent form for algebra, radical form for final answers.`,
        confusedWith: `Division. $8^{2/3}$ is not $\\frac{8^2}{3}$ — the fraction lives in the exponent slot and divides nothing.`,
      },
      {
        id: 'lowest-terms',
        tex: `$(-8)^{2/6} \\overset{?}{=} (-8)^{1/3}$`,
        read: `The exponent fraction is read in lowest terms`,
        means: `For a negative base the unreduced fraction changes the answer: $(-8)^{1/3} = -2$, but $\\sqrt[6]{(-8)^2} = \\sqrt[6]{64} = 2$. Convention resolves it: the exponent means its lowest-terms form, and **Domain Considerations** below keys the domain to that reduced denominator.`,
        cases: `Positive bases are immune — every equivalent fraction agrees. The hazard lives only at $a < 0$ with an odd reduced denominator.`,
        alsoWritten: `Careful texts sidestep it entirely, defining $a^{m/n}$ only for $a > 0$ and keeping radical notation for negative bases.`,
        confusedWith: `Ordinary fraction equality. $\\frac{2}{6} = \\frac{1}{3}$ everywhere else in mathematics — the exponent slot on a negative base is the one elementary context where substituting an equal fraction can flip the result.`,
      },
      {
        id: 'linear-form',
        tex: `@[8^(1/3)]@ vs @[8^1/3]@`,
        read: `Eight to the one-third — only if the parentheses are there`,
        means: `Linear text has no raised slot, so the grouping must be spelled out: @[8^1/3]@ parses as $\\frac{8^1}{3} = \\frac{8}{3}$, not $2$ — the caret binds tighter than the slash.`,
        cases: `Same rule in spreadsheets and code (@[8**(1/3)]@). Languages with integer division add a second layer: @[1/3]@ evaluating to $0$ turns the whole expression into $8^0 = 1$.`,
        alsoWritten: `@[8^(0.333…)]@ — the decimal dodge; exact only when the decimal is exact.`,
        confusedWith: `The typeset form, where the raised fraction **is** the grouping. On paper the notation protects you; in a formula bar nothing does.`,
      },
    ],
    symbolsHref: `/math-symbols/algebra`,
    symbolsLabel: `All algebra symbols`,
    parentHref: `/algebra/powers`,
    parentLabel: `Powers`,
  },

obj4: {
  title: `Negative Rational Exponents`,
  content: `A negative rational exponent combines the reciprocal interpretation from [negative exponents](!/algebra/powers/negative-exponents) with the root-and-power interpretation of fractional exponents. The expression $a^{-m/n}$ means:

@academic[formula_callout:Negative Rational Exponents
$$a^{-m/n} = \\frac{1}{a^{m/n}}$$]@

The negative sign takes the reciprocal; the fraction $m/n$ handles the root and power.

For $8^{-2/3}$, first compute $8^{2/3} = 4$ (as in the previous section), then take the reciprocal: $8^{-2/3} = \\frac{1}{4}$.

For $16^{-3/4}$, compute $16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8$, then $16^{-3/4} = \\frac{1}{8}$.

@academic[pitfall,aside:true,width:35%:Making the result negative
Reading the minus in $16^{-3/4}$ as a sign gives $-8$. The minus asks only for a reciprocal: $16^{-3/4} = \\frac{1}{16^{3/4}} = \\frac{1}{8}$, a positive number.
[Read more](!#pitfall-making-the-result-negative)]@

The order of operations is flexible. Taking the reciprocal first, then the root and power, produces the same result: $8^{-2/3} = \\left(\\frac{1}{8}\\right)^{2/3} = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$. Whichever sequence keeps the arithmetic simplest is the right one to use.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `Domain Considerations`,
  content: `Rational exponents introduce the first domain restriction on negative bases — integer exponents only had to exclude $a = 0$ for zero and negative powers.

Even roots require the base to be non-negative. The expression $(-4)^{1/2} = \\sqrt{-4}$ has no real value, because no real number squared gives $-4$. More generally, $a^{1/n}$ is undefined in the reals when $n$ is even and $a < 0$. Over the [complex numbers](!/complex-numbers), such expressions do have values, but within real-number algebra the restriction $a \\geq 0$ is firm.

@academic[pitfall,aside:true,width:35%:Giving an even root of a negative number a real value
Writing $(-16)^{1/4} = -2$ fails the check: $(-2)^4 = 16$, not $-16$. No real number has a fourth power of $-16$, so $(-16)^{1/4}$ has no real value.
[Read more](!#pitfall-giving-an-even-root-of-a-negative-number-a-real-value)]@

Odd roots carry no such restriction. The expression $(-8)^{1/3} = \\sqrt[3]{-8} = -2$, because $(-2)^3 = -8$. Odd roots of negative numbers are negative, and the computation proceeds without difficulty.

@academic[fact,id:rational-exponent-domain:The domain of a rational power
$x^{2/6}$ and $x^{1/3}$ look like they could have different domains. Write $\\frac{m}{n}$ in lowest terms. An odd $n$ is an odd root, defined for every real base (except $0$ when the exponent is negative); an even $n$ is an even root, defined only for $a \\geq 0$ (only for $a > 0$ when the exponent is negative). Lowest terms matter: $\\frac{2}{6} = \\frac{1}{3}$ allows negative bases.
---
builton: Rational exponent | /algebra/definitions#rational_exponent
summary: Lowest-terms denominator even ⟹ $a \\geq 0$.]@


The rule reads the exponent as an exact fraction, and on paper it always is. A calculator or a program works with a rounded copy instead: it can store only binary fractions, numbers whose denominator is a power of $2$, and it keeps the one closest to what was typed. For positive bases the rounding is harmless, since it changes the answer at most in the last few digits.

This marks a tightening of restrictions that continues into [irrational exponents](!/algebra/powers/irrational-exponents), where the base must be strictly positive.`,
  before: ``,
  after: ``,
  link: '',
},

obj6: {
  title: `Verifying the Laws Still Hold`,
  content: `As with every prior extension, the definition of rational exponents was chosen to preserve the laws. Verification confirms that no rule breaks.

The product rule: $a^{1/2} \\cdot a^{1/3}$ should equal $a^{1/2 + 1/3} = a^{5/6}$. In radical form, $\\sqrt{a} \\cdot \\sqrt[3]{a} = a^{1/2} \\cdot a^{1/3}$. Converting to a common denominator and applying the rule gives $a^{3/6} \\cdot a^{2/6} = a^{5/6}$. The rule holds.

Power of a power: $(a^{2/3})^{3/4}$ should equal $a^{(2/3)(3/4)} = a^{6/12} = a^{1/2}$. Computing step by step — raising $a^{2/3}$ to the power $\\frac{3}{4}$ — multiplies the exponents to give $a^{1/2} = \\sqrt{a}$. The rule holds.

The quotient rule: $\\frac{a^{3/4}}{a^{1/4}} = a^{3/4 - 1/4} = a^{1/2}$. Direct computation confirms $\\frac{\\sqrt[4]{a^3}}{\\sqrt[4]{a}} = \\sqrt[4]{a^2} = a^{1/2}$. The rule holds.

The pattern is now three layers deep. Natural exponents established the laws. Negative exponents preserved them through reciprocals. Rational exponents preserve them through roots. Each extension is constrained by the same requirement: the algebra must remain consistent.`,
  before: ``,
  after: ``,
  link: '',
},

obj7: {
  title: `Simplifying Expressions`,
  content: `Converting radicals to exponent form often makes simplification more straightforward, because the [laws of exponents](!/algebra/powers/exponent-rules/) apply directly to fractional exponents just as they do to integers.

@academic[example:Example
Simplify $x^{3/4} \\cdot x^{1/2}$. The product rule adds exponents: $x^{3/4 + 1/2} = x^{3/4 + 2/4} = x^{5/4}$. In radical form, this is $\\sqrt[4]{x^5} = x\\sqrt[4]{x}$.]@

Simplify $\\frac{a^{5/3}}{a^{2/3}}$. The quotient rule subtracts: $a^{5/3 - 2/3} = a^{3/3} = a$.

Simplify $\\sqrt{x} \\cdot \\sqrt[3]{x}$. Convert to exponent form: $x^{1/2} \\cdot x^{1/3} = x^{5/6} = \\sqrt[6]{x^5}$. The radical form with different indices resists simplification, but the exponent form handles it cleanly.

@academic[example:Example
Simplify $\\left(\\frac{x^{1/2}}{y^{-1/3}}\\right)^6$. The negative exponent in the denominator moves $y$ to the numerator: $\\left(x^{1/2} \\cdot y^{1/3}\\right)^6 = x^3 y^2$.]@

@academic[pitfall,aside:true,width:35%:Adding the fractions straight across
Adding $\\frac{1}{2} + \\frac{1}{3}$ top and bottom gives $x^{1/2} \\cdot x^{1/3} = x^{2/5}$. Over the common denominator $6$ the sum is $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$, so the product is $x^{5/6}$.
[Read more](!#pitfall-adding-the-fractions-straight-across)]@

The key advantage of exponent notation over radical notation is uniformity. Every operation — multiplication, division, raising to a power — follows the same rules regardless of whether the exponent is natural, negative, or rational. Radicals require separate procedures for combining indices and simplifying nested roots. Exponents reduce everything to arithmetic on fractions.`,
  before: ``,
  after: ``,
  link: '',
},
    obj8:{
      title:`Summary of Rational-Exponent Forms`,
      content:`This summary collects the forms a rational exponent can take on one set of cards. Each card gives the form with its radical equivalent, a worked example with the base eight, and a line on the easiest way to compute it, with a link to the section that explains it. A badge on each card states the real bases for which the form is defined.

The first two cards are the positive forms: a single root, and a root combined with a power. The last two put a minus sign in front of the exponent, which adds a reciprocal at the end and rules out a zero base. On every card an even root needs a base that is not negative, while an odd root takes any real base.`,
      formulaSheetAfter: `With a rational exponent, the denominator tells which root to take and the numerator which power, and taking the root first keeps the numbers small. A minus sign in the exponent only adds one last step, the reciprocal, once the rest is computed.`,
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
  
    },
    obj16:{
      title:`Common Pitfalls`,
      content:`Four mistakes account for most wrong answers with rational exponents. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
      before:``,
      after: `In $a^{m/n}$ the denominator is the root and the numerator the power, a minus in front of the fraction means a reciprocal, and with an even denominator the base must not be negative. Three of the slips break one of these readings; the fourth adds the exponents straight across instead of over a common denominator. Comparing the answer with a nearby whole power, or raising it back to the root's index, catches the first three, and substituting a number with clean roots, such as $64$, catches the fourth.`,
      link:'',
    }
  
  }


  const introContent = {
  id: "intro",
  title: "Powers Meet Roots",
  content: `[Natural exponents](!/algebra/powers/natural-exponents) count repeated multiplications. [Negative exponents](!/algebra/powers/negative-exponents) take reciprocals. Both extensions were forced by the [laws of exponents](!/algebra/powers/exponent-rules/) — the definitions were chosen as the only ones that keep the rules intact. The same logic now answers a harder question: what should $a^{1/2}$ mean? The laws leave no room for debate, and the answer ties exponentiation directly to roots.`
}

// FAQ pass: the definition, roots-as-powers, radical conversion, negative
// rational exponents, the laws, simplifying and the worked example each name
// their own h2. Kept the exponent-versus-radical question, which no heading
// asks, and added the notation section's three traps — the lowest-terms flip
// being the sharpest thing on the page.
// FAQ pass 2026-10-31: kept all four. Added the NaN fact box and the
// negative base with a negative exponent (both under Domain Considerations,
// whose heading asks neither) and the Kepler fact box (Fractional
// Exponents). Radical simplification left to /algebra/roots.
const faqQuestions = {
  obj1: {
    question: "Does $\\frac{2}{6}$ mean the same as $\\frac{1}{3}$ in an exponent?",
    answer: "Not always. For a negative base the unreduced form changes the answer: $(-8)^{1/3} = -2$, but $\\sqrt[6]{(-8)^2} = \\sqrt[6]{64} = 2$. Convention settles it — the exponent means its lowest-terms form. Positive bases are immune, since every equivalent fraction agrees there. This is the one elementary context where substituting an equal fraction can flip a result.",
    sectionId: "notation"
  },
  obj2: {
    question: "Why does @[8^1/3]@ give the wrong answer in a spreadsheet?",
    answer: "Because the caret binds tighter than the slash, so @[8^1/3]@ parses as $\\frac{8^1}{3} = \\frac{8}{3}$, not $2$. Linear text has no raised slot, so the grouping must be written out: @[8^(1/3)]@. Languages with integer division add a second trap, where @[1/3]@ evaluates to $0$ and the expression collapses to $8^0 = 1$.",
    sectionId: "notation"
  },
  obj3: {
    question: "In $a^{m/n}$, which number is the root?",
    answer: "The denominator. Bottom of the fraction, bottom job: $n$ is the root's index and $m$ is an ordinary power, so $a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$. The fraction is not a division either — $8^{2/3}$ is not $\\frac{8^2}{3}$; the whole fraction sits in the exponent slot and divides nothing.",
    sectionId: "notation"
  },
  obj4: {
    question: "Why use exponent form instead of radical form?",
    answer: "Because one set of rules covers every exponent — natural, negative or rational — while radicals need separate procedures for combining indices. $x^{1/2} \\cdot x^{1/3} = x^{5/6}$ is immediate; $\\sqrt{x} \\cdot \\sqrt[3]{x}$ requires finding a common index first. The usual practice is exponent form for the algebra, radical form for the final answer.",
    sectionId: "7"
  },
  obj5: {
    question: "Why does a computer return NaN for $(-8)^{1/3}$?",
    answer: "Because it never sees $\\frac{1}{3}$. A program can store only binary fractions, so it keeps the nearest one, $\\frac{6004799503160661}{2^{54}}$, which is in lowest terms with an even denominator. By the domain rule, a negative base raised to a power whose reduced denominator is even has no real value, so JavaScript returns NaN and Python a complex number instead of $-2$. Positive bases are unaffected beyond the last few digits.",
    sectionId: "5"
  },
  obj6: {
    question: "Can a negative number have a negative fractional exponent?",
    answer: "Yes, when the exponent's denominator in lowest terms is odd; the base then only has to be nonzero. $(-8)^{-1/3} = \\frac{1}{(-8)^{1/3}} = -\\frac{1}{2}$, and $(-8)^{-2/3} = \\frac{1}{(-2)^2} = \\frac{1}{4}$, positive because the power $2$ is even. With an even denominator there is no real value: $(-16)^{-1/4}$ is undefined, just as $(-16)^{1/4}$ is.",
    sectionId: "5"
  },
  obj7: {
    question: "What does Kepler's third law have to do with rational exponents?",
    answer: "It is a $\\frac{3}{2}$ power. Kepler found that the square of a planet's year is proportional to the cube of its distance from the Sun, so the year grows as the distance to the power $\\frac{3}{2}$. Jupiter is $5.2$ times as far out as Earth, and $5.2^{3/2} = 5.2\\sqrt{5.2} \\approx 11.9$, so its year lasts about $11.9$ Earth years.",
    sectionId: "3"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Rational Exponents",
    "description": "Learn rational exponents: fractional powers, roots as exponents, and simplification. Understand a^(m/n) = nth root of a^m with examples and domain rules.",
    "url": "https://www.learnmathclass.com/algebra/powers/rational-exponents",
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
      "name": "Rational Exponents"
    },
    "teaches": [
      "Definition of a^(1/n) as the nth root",
      "Fractional exponents a^(m/n) as root and power",
      "Converting between radicals and exponents",
      "Negative rational exponents",
      "Domain restrictions for even vs odd roots",
      "Verification of exponent laws for rationals",
      "Simplifying expressions with rational exponents"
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
        "name": "Rational Exponents",
        "item": "https://www.learnmathclass.com/algebra/powers/rational-exponents"
      }
    ]
  }
}

  const fpHalfSteps = { kind: 'pieces', svgTitle: '2^x at half-integer exponents: each half step multiplies by sqrt 2', xRange: [-0.5, 2.5], yRange: [0, 5],
    pieces: [{ fn: (x) => 2 ** x, from: -0.5, to: 2.3, ends: [null, null], color: 'f' }],
    points: [{ x: 0, y: 1, label: '2⁰ = 1', pos: 'nw' }, { x: 0.5, y: Math.SQRT2, label: '2^(1/2) ≈ 1.414', pos: 'nw' }, { x: 1, y: 2, label: '2¹ = 2', pos: 'nw' },
      { x: 1.5, y: 2 * Math.SQRT2, label: '2^(3/2) ≈ 2.828', pos: 'nw' }, { x: 2, y: 4, label: '2² = 4', pos: 'nw' }],
    notes: [{ x: 1.2, y: 0.8, text: 'each ½-step multiplies by √2', pos: 'e', color: 'r' }, { x: 1.2, y: 0.35, text: '√2 · √2 = 2: two half-steps', pos: 'e', color: 'r' }],
    caption: '2^(1/2) is the number whose square is 2, so 2^(1/2) = √2' };

  const demoUnits = {
    halfSteps: demoUnitFrame({
      svg: renderFunctionPlotV4(fpHalfSteps),
      caption: 'What half an exponent step does',
      text: 'Points of y = 2&#739; at x = 0, &#189;, 1, 3/2 and 2. A whole step in the exponent doubles the value; for the product rule to hold, a half step must multiply by a number that, used twice, doubles: &#8730;2. So 2^(1/2) = &#8730;2 &#8776; 1.414 and 2^(3/2) = 2&#8730;2 &#8776; 2.828, points that sit exactly on the same curve.',
    }),
  };

  // BeforeAfter (obj7): the section's √x · ∛x, simplified through exponent form
  const radicalProductSteps = {
    header: {
      kicker: 'Rational exponents',
      title: 'Multiplying roots with different indices',
      lede: 'The radical form with different indices resists simplification, but the exponent form handles it cleanly.',
    },
    steps: [
      { id: 'radicals', label: 'Radical form', stamp: 'Before', expr: '$\\sqrt{x} \\cdot \\sqrt[3]{x}$',
        move: { label: 'Convert to exponent form', note: 'the index becomes the denominator' } },
      { id: 'exponents', label: 'Exponent form', expr: '$x^{1/2} \\cdot x^{1/3}$',
        move: { label: 'Product rule: add the exponents', note: 'over the common denominator 6: 3/6 + 2/6 = 5/6' } },
      { id: 'power', label: 'Single power', expr: '$x^{5/6}$',
        detailsLabel: 'Why not 2/5?',
        detailsTitle: '',
        details: 'Adding $\\frac{1}{2} + \\frac{1}{3}$ top and bottom gives $x^{2/5}$. Over the common denominator $6$ the sum is $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$, so the product is $x^{5/6}$.',
        move: { label: 'Convert back', note: 'the denominator 6 becomes the index' } },
      { id: 'radical', label: 'Single radical', stamp: 'After', expr: '$\\sqrt[6]{x^5}$' },
    ],
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'swapping-the-root-and-the-power', name: `Swapping the root and the power`, errorAt: 1,
        what: `In $a^{m/n}$ the two parts of the fraction have different jobs, and they are swapped: the numerator is taken as the root's index and the denominator as the power.`,
        wrong: [`$$8^{2/3}$$`, `$$= \\left(\\sqrt{8}\\right)^3 = 8\\sqrt{8} = 16\\sqrt{2} \\approx 22.6$$`],
        right: [`$$8^{2/3}$$`, `The denominator $3$ is the root, the numerator $2$ is the power.
$$= \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4$$`],
        why: `The numerator is read first, and a square root is the most familiar root, so a $2$ anywhere in the exponent is taken as a square root.`,
        check: `Compare with the exponent $1$. Since $\\frac{2}{3} < 1$ and $8 > 1$, the value $8^{2/3}$ must be smaller than $8^1 = 8$. The value $22.6$ is larger, so the root and the power were swapped; it is $8^{3/2}$.` },
      { id: 'making-the-result-negative', name: `Making the result negative`, errorAt: 1,
        what: `The minus in a negative rational exponent is read as the sign of the answer, so the result is expected to be negative.`,
        wrong: [`$$16^{-3/4}$$`, `$$= -16^{3/4} = -8$$`],
        right: [`$$16^{-3/4}$$`, `The minus takes the reciprocal; the fraction $\\frac{3}{4}$ handles the root and the power.
$$= \\frac{1}{16^{3/4}} = \\frac{1}{\\left(\\sqrt[4]{16}\\right)^3} = \\frac{1}{2^3} = \\frac{1}{8}$$`],
        why: `Everywhere else a minus sign in front of a number makes it negative, and that habit carries over to the exponent.`,
        check: `Multiply by the matching positive power. $16^{3/4} \\cdot 16^{-3/4}$ must equal $16^0 = 1$. With $\\frac{1}{8}$ the product is $8 \\cdot \\frac{1}{8} = 1$; with $-8$ it is $-64$.` },
      { id: 'giving-an-even-root-of-a-negative-number-a-real-value', name: `Giving an even root of a negative number a real value`, errorAt: 1,
        what: `An even root of a negative base is evaluated as if it were an odd root, by taking the root of the positive number and keeping the minus sign.`,
        wrong: [`$$(-16)^{1/4}$$`, `$$= -\\sqrt[4]{16} = -2$$`],
        right: [`$$(-16)^{1/4}$$`, `$(-16)^{1/4}$ would have to be a real number whose fourth power is $-16$. Every real number raised to the fourth power is $0$ or positive, so $(-16)^{1/4}$ has no real value. The expression $-16^{1/4}$, without brackets, is a different one: $-16^{1/4} = -\\left(16^{1/4}\\right) = -2$.`],
        why: `Odd roots of negative numbers work exactly this way, as in $(-8)^{1/3} = -2$, and the same steps are carried over to even roots.`,
        check: `Raise the answer to the root's index. $(-2)^4 = 16$, not $-16$, so $-2$ is not a fourth root of $-16$. For the odd root, $(-2)^3 = -8$ confirms $(-8)^{1/3} = -2$.` },
      { id: 'adding-the-fractions-straight-across', name: `Adding the fractions straight across`, errorAt: 1,
        what: `When two powers of the same base are multiplied, the exponents are added, but the two fractions are added numerator to numerator and denominator to denominator.`,
        wrong: [`$$x^{1/2} \\cdot x^{1/3}$$`, `$$= x^{(1+1)/(2+3)} = x^{2/5}$$`],
        right: [`$$x^{1/2} \\cdot x^{1/3}$$`, `Add the fractions over a common denominator.`, `$$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6},$$
$$x^{1/2} \\cdot x^{1/3} = x^{5/6}$$`],
        why: `The product rule itself is applied correctly, and the slip is in the fraction arithmetic, which is easy to rush when it sits in a small raised exponent.`,
        check: `Substitute a number with clean roots. With $x = 64$, $64^{1/2} \\cdot 64^{1/3} = 8 \\cdot 4 = 32$, and $64^{5/6} = \\left(\\sqrt[6]{64}\\right)^5 = 2^5 = 32$. The wrong answer gives $64^{2/5} \\approx 5.28$.` },
    ],
  };

  // Formula Summary 2026-11-06: replaces the summary table summaryTable, same rows.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Root', formula: '$a^{1/n} = \\sqrt[n]{a}$', example: '$8^{1/3} = 2$', restriction: '$a \\geq 0$ if $n$ is even; any real $a$ if $n$ is odd',
        text: 'Take the $n$-th root directly; [roots as powers](!#2) shows why the exponent $1/n$ must mean this root.' },
      { name: 'Root and power', formula: '$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$', example: '$8^{2/3} = 4$', restriction: '$a \\geq 0$ if $n$ is even; any real $a$ if $n$ is odd',
        text: 'Take the root first, then raise to the $m$-th power, which keeps the numbers small, as [fractional exponents](!#3) shows.' },
      { name: 'Reciprocal of a root', formula: '$\\displaystyle a^{-1/n} = \\frac{1}{\\sqrt[n]{a}}$', example: '$\\displaystyle 8^{-1/3} = \\frac{1}{2}$', restriction: '$a \\neq 0$; $a \\geq 0$ if $n$ is even',
        text: 'Take the root, then the reciprocal, as [negative rational exponents](!#4) does.' },
      { name: 'Reciprocal of a root and power', formula: '$\\displaystyle a^{-m/n} = \\frac{1}{a^{m/n}} = \\frac{1}{\\left(\\sqrt[n]{a}\\right)^m}$', example: '$\\displaystyle 8^{-2/3} = \\frac{1}{4}$', restriction: '$a \\neq 0$; $a \\geq 0$ if $n$ is even',
        text: 'Compute $a^{m/n}$ first, then take the reciprocal, as in [negative rational exponents](!#4).' },
    ],
  };

return {
  props: {
    pageTheorems,
    formulaSummaryData,
    pitfallData,
    radicalProductSteps,
    sectionsContent,
    introContent,
    obj3Table,
    obj5Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    seoData: {
      title: "Rational Exponents: Fractional Powers & Roots | Learn Math Class",
      description: "Learn rational exponents: fractional powers, roots as exponents, and simplification. Understand a^(m/n) = nth root of a^m with examples and domain rules.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/rational-exponents",
      name: "Rational Exponents"
    },
  }
}
   }

// export default function RationalExponentsPage({seoData,sectionsContent , introContent}) {
const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function RationalExponentsPage({ pageTheorems,  formulaSummaryData, pitfallData,seoData, sectionsContent, introContent, obj3Table, obj5Table, summaryTable, faqQuestions, schemas, demoUnits, radicalProductSteps}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }
    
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
          sectionsContent.obj1.content,
          <div key={'unit-halfSteps'} dangerouslySetInnerHTML={{ __html: demoUnits.halfSteps }} />,
          `The same reasoning makes a^(1/n) the number whose nth power is a.`,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },

    // obj3: prose + root-first vs power-first comparison table
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-rational-exponent-two-forms'} id="rational-exponent-two-forms" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-rational-exponents-fractional-exponents-matrix'}
            id="rational-exponents-fractional-exponents-matrix"
            title="Fractional Exponents"
            source="/algebra/powers/rational-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj3Table} />
          </DiagramFrame>,
          `@academic[punchline:Root first or power first, a fractional power has one value; the order only decides how big the numbers get along the way.]@`,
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
            current={'/algebra/powers/rational-exponents'}
          />,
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

    // obj5: prose + even-vs-odd domain comparison table
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <DiagramFrame
            key={'feature-matrix-rational-exponents-domain-considerations-matrix'}
            id="rational-exponents-domain-considerations-matrix"
            title="Domain Considerations"
            source="/algebra/powers/rational-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_obj5Table} />
          </DiagramFrame>,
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
            key={'obj7-diagram'}
            id="radical-product-steps"
            title="Simplifying √x · ∛x"
            source="/algebra/powers/rational-exponents"
            before={"The section's third example, one move at a time. The only real work happens in exponent form."}
            after={"In exponent form the product is ordinary arithmetic on fractions: the product rule adds the exponents, and the common denominator becomes the index of the single radical. The roots page [combines √2 and ∛4](!/algebra/roots/rational-exponents#combine-radicals-steps) the same way."}
          >
            <BeforeAfter
              data={radicalProductSteps}
              variant="progression"
              theme={{ title: '#06357A', accent: '#2563EB', warm: '#B45309', panelSoft: '#e8eefc', indigoSoft: '#e8eefc' }}
            />
          </DiagramFrame>,
        ]
    },

    // obj8: NEW capstone with summary table
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'formula-summary'}
            id="rational-exponent-formula-summary"
            title="Rational exponent forms"
            source="/algebra/powers/rational-exponents"
            related={{ href: '/algebra/formulas', label: 'All algebra formulas' }}
            after={sectionsContent.obj8.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            id="rational-exponent-pitfalls"
            title="Common pitfalls with rational exponents"
            source="/algebra/powers/rational-exponents"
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
        title:`Rational Exponents FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Rational Exponents</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section"
   
   />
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