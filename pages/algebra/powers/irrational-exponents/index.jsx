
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
import Hierarchy from '@/app/components/infographics/Hierarchy/Hierarchy'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import NestedContainment from '@/app/components/infographics/NestedContainment/NestedContainment'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "What a power like 2^π means. The page builds irrational exponents from rational approximations, explains why this works and why the base must be positive, and shows that all the laws of exponents still hold, completing the picture of real exponents.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" font-family="Georgia,serif" font-size="14" fill="#042C53" text-anchor="middle" font-style="italic">2&#960;</text><text x="40" y="42" font-family="Georgia,serif" font-size="7.5" fill="#042C53" text-anchor="middle" font-style="italic">2&#179;&#183;&#185; &lt; 2&#960; &lt; 2&#179;&#183;&#178;</text><text x="40" y="56" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle" font-style="italic">2&#179;&#183;&#185;, 2&#179;&#183;&#185;&#8308;, 2&#179;&#183;&#185;&#8308;&#185;</text><text x="40" y="72" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">limit of rational powers</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Intuition Through Approximation"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Lower bound for π","features":[{"id":"c1","name":"Upper bound for π","type":"text"},{"id":"c2","name":"2$^{lower}$","type":"text"},{"id":"c3","name":"2$^{upper}$","type":"text"},{"id":"c4","name":"Bracket width on 2$^{π}$","type":"text"}],"items":[{"id":"r1","name":"3","values":{"c1":"4","c2":"8","c3":"16","c4":"8"}},{"id":"r2","name":"3.1","values":{"c1":"3.2","c2":"≈ 8.574","c3":"≈ 9.190","c4":"≈ 0.62"}},{"id":"r3","name":"3.14","values":{"c1":"3.15","c2":"≈ 8.815","c3":"≈ 8.877","c4":"≈ 0.06"}}]};
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'


// FeatureMatrix 2026-11-15: replaces the table summaryTable (the four extension stages: mechanism added, example, cumulative domain on a); cells and links taken from the table.
const fm_extensionStages = {
  theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', bar: '#2563EB', tagInk: '#06357A', sparkLine: '#06357A' },
  corner: 'Stage',
  features: [
    { id: 'c1', name: 'Mechanism added', type: 'text' },
    { id: 'c2', name: 'Example', type: 'text' },
    { id: 'c3', name: 'Cumulative domain on $a$', type: 'text' },
  ],
  items: [
    { id: 'r1', name: '[Natural](!/algebra/powers/natural-exponents)', sub: '$n = 1, 2, 3, \\ldots$', values: {
      c1: 'repeated multiplication: $a^n = a \\cdot a \\cdots a$ ($n$ factors)',
      c2: '$2^4 = 16$',
      c3: 'any real $a$' } },
    { id: 'r2', name: '[Zero and negative](!/algebra/powers/negative-exponents)', values: {
      c1: '$a^0 = 1$; $a^{-n} = \\frac{1}{a^n}$ (reciprocal)',
      c2: '$2^{-3} = \\frac{1}{8}$',
      c3: '$a \\neq 0$' } },
    { id: 'r3', name: '[Rational](!/algebra/powers/rational-exponents)', sub: '$m/n$', values: {
      c1: '$a^{m/n} = \\sqrt[n]{a^m}$ (root and power)',
      c2: '$8^{2/3} = 4$',
      c3: '$a \\geq 0$ if $n$ even; any real $a$ if $n$ odd' } },
    { id: 'r4', name: 'Irrational', values: {
      c1: '$a^x = \\lim a^r$ for rationals $r \\to x$ (continuous extension)',
      c2: '$2^{\\pi} \\approx 8.825$',
      c3: '$a > 0$' } },
  ],
}

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/algebra/powers/irrational-exponents')
const keyWords = [
  "irrational exponents",
  "2^pi meaning",
  "a^x real exponent",
  "continuous extension exponents",
  "exponent definition real numbers",
  "irrational power",
  "exponential function domain",
  "a^sqrt(2)",
  "define irrational exponent",
  "rational approximation exponents",
  "exponent laws irrational",
  "real number exponent",
  "base must be positive",
  "complete exponent definition",
  "extending exponents to reals"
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

  // obj2 — aggregation/data: the rational squeeze showing 2^r values converging to 2^π
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation} text-align: center;">Lower bound for π</th>
      <th style="${tableHeaders.aggregation} text-align: center;">Upper bound for π</th>
      <th style="${tableHeaders.aggregation} text-align: center;">2<sup>lower</sup></th>
      <th style="${tableHeaders.aggregation} text-align: center;">2<sup>upper</sup></th>
      <th style="${tableHeaders.aggregation} text-align: center;">Bracket width on 2<sup>π</sup></th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">16</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">8</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a; text-align: center;">3.1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">3.2</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 8.574</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 9.190</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;">≈ 0.62</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a; text-align: center;">3.14</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">3.15</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 8.815</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 8.877</td>
      <td style="padding: 12px 15px; color: #34495e; text-align: center;">≈ 0.06</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — summary capstone: the four extension stages building a^x to all reals
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 78%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Stage</th>
      <th style="${tableHeaders.summary}">Mechanism added</th>
      <th style="${tableHeaders.summary}">Example</th>
      <th style="${tableHeaders.summary}">Cumulative domain on a</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/natural-exponents" style="${linkStyle}">Natural</a> &nbsp;(n = 1, 2, 3, …)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">repeated multiplication: a<sup>n</sup> = a · a · ⋯ · a &nbsp;(n factors)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>4</sup> = 16</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any real a</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/negative-exponents" style="${linkStyle}">Zero and negative</a></td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>0</sup> = 1; &nbsp;a<sup>−n</sup> = 1 ⁄ a<sup>n</sup> &nbsp;(reciprocal)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">2<sup>−3</sup> = 1 ⁄ 8</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≠ 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/algebra/powers/rational-exponents" style="${linkStyle}">Rational</a> &nbsp;(m/n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a<sup>m/n</sup> = &nbsp;<sup>n</sup>√(a<sup>m</sup>) &nbsp;(root and power)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">8<sup>2/3</sup> = 4</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a ≥ 0 if n even; &nbsp;any real if n odd</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Irrational</td>
      <td style="padding: 12px 15px; color: #34495e;">a<sup>x</sup> = lim a<sup>r</sup> &nbsp;for rationals r → x &nbsp;(continuous extension)</td>
      <td style="padding: 12px 15px; color: #34495e;">2<sup>π</sup> ≈ 8.825</td>
      <td style="padding: 12px 15px; color: #34495e;">a &gt; 0</td>
    </tr>
  </tbody>
</table>
`

    const sectionsContent={

obj0: {
  title: `Key Terms`,
  content: `
## Concepts on This Page
 
- [Irrational Exponent](!/algebra/definitions#irrational_exponent) — defined as the limit of $a^r$ as rational $r$ approaches the irrational value
- [Rational Exponent](!/algebra/definitions#rational_exponent) — the approximating values used in the limiting process
- [Exponential Function](!/algebra/definitions#exponential_function) — requires irrational exponents for domain to be all reals`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Algebra Definitions](!/algebra/definitions) →@`,
  link: '',
},
 

    obj1: {
  title: `The Problem`,
  content: `The expression $2^3$ means multiply $2$ by itself three times. The expression $2^{-1}$ means take the reciprocal. The expression $2^{3/4}$ means a combination of root and power. Each of these follows from a clear definition.

But what is $2^\\pi$? The exponent $\\pi$ is not a natural number, not a negative integer, and not a fraction. It cannot be expressed as a ratio of two integers. The repeated multiplication idea is meaningless, and the root interpretation does not apply — there is no "$\\pi$th root" in the sense that $a^{1/n}$ defines an $n$th root.

Yet $2^\\pi$ must have a value if the [laws of exponents](!/algebra/powers/exponent-rules/) are to work for all real numbers. The product rule requires $2^\\pi \\cdot 2^{1-\\pi} = 2^1 = 2$. The power rule requires $(2^\\pi)^{1/\\pi} = 2$. The algebraic framework assumes this number exists. The question is how to define it.`,
  before: ``,
  after: ``,
  link: '',
},

obj2: {
  title: `Intuition Through Approximation`,
  content: `The number $\\pi$ is irrational, but it can be trapped between rational numbers to any desired precision.

$\\pi$ lies between $3$ and $4$. So $2^\\pi$ lies between $2^3 = 8$ and $2^4 = 16$.

Narrowing: $\\pi$ lies between $3.1$ and $3.2$. So $2^\\pi$ lies between $2^{3.1} \\approx 8.574$ and $2^{3.2} \\approx 9.190$.

Narrowing further: $\\pi$ lies between $3.14$ and $3.15$. So $2^\\pi$ lies between $2^{3.14} \\approx 8.815$ and $2^{3.15} \\approx 8.877$.

Each rational approximation of $\\pi$ gives a value of $2^x$ that we already know how to compute — using [rational exponents](!/algebra/powers/rational-exponents). As the rational bounds squeeze closer to $\\pi$, the corresponding powers squeeze closer to a single value.

That limiting value is $2^\\pi \\approx 8.825$. It is not reached by any single rational exponent, but it is pinned down uniquely by the sequence of rational approximations closing in from both sides.`,
  before: ``,
  after: ``,
  link: '',
},

obj3: {
  title: `Why This Works`,
  content: `The approximation method succeeds because the function $a^x$, when restricted to rational values of $x$, behaves smoothly. Plot the points $(x, 2^x)$ for rational $x$ and the result is a curve with no gaps, no jumps, and no sudden direction changes.

Between any two rational numbers there are infinitely many more. The rational values of $2^x$ fill the curve so densely that every stretch of it, however short, contains them; what is missing are the points at irrational exponents, which lie just as densely between them.


Defining $2^\\pi$ as the [limit](!/calculus/limits/two-sided) of $2^{r_n}$ for a sequence of rationals $r_n \\to \\pi$ fills in exactly those missing points. The process is called continuous extension — the smooth behavior of $a^x$ at rational points guarantees that the extension to irrational points is unique and well-defined.

The result is a complete curve: $a^x$ is now defined for every real number $x$, with no holes remaining on the number line.`,
  before: ``,
  after: ``,
  link: '',
},

obj4: {
  title: `Domain Restriction: $a > 0$`,
  content: `Every previous extension tightened the restriction on the base. [Natural exponents](!/algebra/powers/natural-exponents) allowed any real base. [Negative exponents](!/algebra/powers/negative-exponents) required $a \\neq 0$. [Rational exponents](!/algebra/powers/rational-exponents) with even roots required $a \\geq 0$. Irrational exponents tighten it once more: the base must be strictly positive.

The reason is that negative bases produce erratic behavior under dense rational exponents. Consider $(-1)^x$ at rationals near $\\frac{1}{2}$. The value $(-1)^{1/3} = -1$, but $(-1)^{1/2}$ is undefined in the reals. Nearby rational exponents alternate between real and undefined, making it impossible to define a smooth limiting value.

@academic[pitfall,aside:true,width:35%:Using a negative base
Reading $-2^{\\pi} \\approx -8.825$ off a calculator as the value of $(-2)^{\\pi}$ puts the minus sign outside the power. $(-2)^{\\pi}$ has no real value: an irrational power needs a base $a > 0$.
[Read more](!#pitfall-using-a-negative-base)]@

For $a > 0$, no such problem arises. The function $a^x$ is positive for all rational $x$, changes smoothly, and extends without ambiguity to every irrational $x$. The restriction $a > 0$ is the price of completeness — it is what allows $a^x$ to be defined for the entire real number line.

Zero is excluded as well. The expression $0^x$ equals $0$ for positive $x$ and is undefined for negative $x$ (since $0^{-n} = \\frac{1}{0^n}$), so no continuous extension to all real exponents is possible.`,
  before: ``,
  after: ``,
  link: '',
},

obj5: {
  title: `The Laws Still Hold`,
  content: `By now the pattern is familiar: each extension of the exponent definition preserves the [laws of exponents](!/algebra/powers/exponent-rules/), and the irrational case is no different.

The product rule $a^m \\cdot a^n = a^{m+n}$ holds when $m$ and $n$ are irrational. The proof relies on the fact that the rule holds for all rational approximations, and the limiting process preserves algebraic identities.

The same continuity argument extends every other law — quotient rule, power of a power, power of a product, power of a quotient.

`,
  contentAfterRule1: `

@academic[pitfall,aside:true,width:35%:Multiplying the exponents
Multiplying the exponents in $2^{\\pi} \\cdot 2^{1-\\pi}$ gives $2^{\\pi(1-\\pi)} = 2^{\\pi - \\pi^2} \\approx 0.0094$. The product rule adds them: $2^{\\pi + (1-\\pi)} = 2^1 = 2$.
[Read more](!#pitfall-multiplying-the-exponents)]@

No separate derivation is needed. Three rounds of verification — natural, negative, rational — established the laws for all rational exponents. The continuous extension to irrationals carries those laws across the finish line automatically.

In practice, an expression with irrational exponents is simplified with the same moves as one with whole-number exponents. Powers of the same base are combined through their exponents, and a power raised to a power is collapsed into a single exponent. Only the exponents look unfamiliar; the bookkeeping is unchanged.


The power-of-a-power rule is where two irrational exponents meet. Raising $a^x$ to the power $y$ multiplies the exponents, and the product of two irrational numbers can be rational, as in $\\sqrt{2} \\cdot \\sqrt{2} = 2$ or $\\sqrt{3} \\cdot \\sqrt{12} = 6$. The result is then an ordinary rational power of the base, worked out with a root and a power alone.`,
  before: ``,
  after: ``,
  link: '',
},

obj6: {
  title: `Completing the Picture`,
  content: `The definition of $a^x$ has now been built in four stages, each extending the previous one while preserving the same set of rules.

[Natural exponents](!/algebra/powers/natural-exponents) defined $a^n$ as repeated multiplication for $n = 1, 2, 3, \\ldots$ — covering the positive integers on the number line.

[Negative exponents](!/algebra/powers/negative-exponents) defined $a^0 = 1$ and $a^{-n} = \\frac{1}{a^n}$, extending coverage to zero and all negative integers.

[Rational exponents](!/algebra/powers/rational-exponents) defined $a^{m/n} = \\sqrt[n]{a^m}$, filling in every fraction between and beyond the integers.

Irrational exponents defined $a^x$ for the remaining points through continuous extension, completing the real number line.

This is the foundation on which [exponential functions](!/algebra/powers/exponential-functions) are built — functions where the base is fixed and $x$ becomes a variable free to range over all real numbers.`,
  before: ``,
  after: ``,
  link: '',
},


    obj7:{
      title:``,
      content:``,
      before:``,
      after:``,
      link:'',
  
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
  
    },

obj16: {
  title: `Common Pitfalls`,
  content: `Two mistakes account for most wrong answers with irrational exponents. Each one is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
  before: ``,
  after: `The first slip gives a negative base a value it cannot have: an irrational exponent is defined through rational approximations, and for a negative base those approximations do not settle, so the base must be positive. The second multiplies exponents where the product rule adds them; the rule is the same for irrational exponents as for whole ones. A rough estimate of each factor, such as $2^{\\pi} \\approx 8.825$, catches a wrong product at once.`,
  link: '',
},

  }


  const introContent = {
  id: "intro",
  title: "Filling in the Gaps",
  content: `[Natural exponents](!/algebra/powers/natural-exponents) covered the positive integers. [Negative exponents](!/algebra/powers/negative-exponents) extended through zero and below. [Rational exponents](!/algebra/powers/rational-exponents) filled in every fraction. But the real number line still has gaps — irrational numbers like $\\sqrt{2}$ and $\\pi$ sit between the rationals, and a complete definition of $a^x$ must account for them.`
}

// FAQ pass 2026-10-31: kept all four questions. Added that the exponent laws
// alone do not fix 2^pi (fact box under "Why This Works"), an irrational
// power of an irrational number being rational (fact box under "The Laws
// Still Hold") and the calculator reading of -2^pi (negative-base pitfall).
const faqQuestions = {
  obj1: {
    question: "Why must $2^{\\pi}$ have a value at all?",
    answer: "Because the laws of exponents already commit to one. The product rule forces $2^{\\pi} \\cdot 2^{1-\\pi} = 2^1 = 2$, and the power rule forces $(2^{\\pi})^{1/\\pi} = 2$. Algebra treats the number as existing before anyone says how to compute it. Repeated multiplication gives no meaning here, and there is no $\\pi$th root, so a fresh definition is needed.",
    sectionId: "1"
  },
  obj2: {
    question: "What does continuous extension mean?",
    answer: "It means filling in a function's missing points by taking limits. The powers $2^r$ are already known for every rational $r$, and they trace a curve with no gaps or jumps, so only the irrational points are absent. Defining $2^{\\pi}$ as the [limit](!/calculus/limits/two-sided) of $2^{r_n}$ for rationals approaching $\\pi$ supplies those points, and smoothness makes the value unique.",
    sectionId: "3"
  },
  obj3: {
    question: "Why is zero excluded as a base, not just negative numbers?",
    answer: "Because $0^x$ cannot be extended continuously either. It equals $0$ for every positive $x$, but for negative $x$ it demands $\\frac{1}{0^n}$ and is undefined, so the curve stops dead rather than continuing. No limiting value fills that gap. Defining $a^x$ across the whole real line therefore requires $a > 0$, not merely $a \\neq 0$.",
    sectionId: "4"
  },
  obj4: {
    question: "Why must irrational exponents be defined before exponential functions?",
    answer: "Because an [exponential function](!/algebra/powers/exponential-functions) $f(x) = a^x$ lets $x$ range over all real numbers, and most real numbers are irrational. Without the irrational case its graph would be a dense scatter of points riddled with holes at $\\pi$, $\\sqrt{2}$, and infinitely many others, rather than a curve. Defining $a^x$ for every real $x$ is what makes the function continuous.",
    sectionId: "6"
  },
  obj5: {
    question: "Do the laws of exponents alone decide the value of $2^{\\pi}$?",
    answer: "No, smoothness does. There are functions that agree with $2^x$ at every rational $x$, satisfy $f(x+y) = f(x)\\,f(y)$ for all real numbers, and still give $f(\\pi)$ any positive value. They can only be built with the axiom of choice and jump everywhere, so none of them is a curve. Asking for a graph without jumps rules them out and leaves $2^{\\pi} \\approx 8.825$ as the only value.",
    sectionId: "3"
  },
  obj6: {
    question: "Can an irrational number raised to an irrational power be rational?",
    answer: "Yes. Take $\\sqrt{2}^{\\sqrt{2}}$: if it is rational, it is an example. If it is irrational, raise it to $\\sqrt{2}$ once more, and the power-of-a-power rule gives $\\sqrt{2}^{\\sqrt{2} \\cdot \\sqrt{2}} = \\sqrt{2}^2 = 2$, which is an example. Either way one exists, and the argument never has to know which case holds. In fact $\\sqrt{2}^{\\sqrt{2}}$ is irrational, so the second case is the true one.",
    sectionId: "5"
  },
  obj7: {
    question: "Why does a calculator give $-8.825$ for $-2^{\\pi}$?",
    answer: "Because it applies the power before the minus sign, so it computes $-(2^{\\pi})$, which is an ordinary real number. The power $(-2)^{\\pi}$ has no real value: nearby rational exponents give $(-2)^{22/7} \\approx 8.833$, $(-2)^{311/99} \\approx -8.824$, and no real number at all for $(-2)^{157/50}$, so nothing is approached. Typed with parentheses, a calculator reports an error or a non-real result.",
    sectionId: "pitfalls"
  }
}


const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Irrational Exponents",
    "description": "Understand irrational exponents: how 2^π is defined through rational approximation and continuous extension. Learn why a > 0 is required for real exponents.",
    "url": "https://www.learnmathclass.com/algebra/powers/irrational-exponents",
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
      "name": "Irrational Exponents"
    },
    "teaches": [
      "Definition of irrational exponents through limits",
      "Rational approximation method for computing a^π",
      "Continuous extension of the exponential function",
      "Why base must be strictly positive (a > 0)",
      "Exponent laws hold for all real exponents",
      "Completing the definition of a^x for all reals",
      "Connection to exponential functions"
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
        "name": "Irrational Exponents",
        "item": "https://www.learnmathclass.com/algebra/powers/irrational-exponents"
      }
    ]
  }
}



  const fpSqueezePi = { kind: 'pieces', svgTitle: '2^x near x = pi: rational brackets squeeze 2^pi to about 8.825', xRange: [3, 3.3], yRange: [8, 10],
    pieces: [{ fn: (x) => 2 ** x, from: 3, to: 3.3, ends: [null, null], color: 'f', label: { text: 'y = 2ˣ', x: 3.28, y: 2 ** 3.28, pos: 'w' } }],
    points: [{ x: 3.1, y: 2 ** 3.1, label: '2^3.1 ≈ 8.574', pos: 'se' }, { x: Math.PI, y: 2 ** Math.PI, label: '2^π ≈ 8.825', pos: 'se' },
      { x: 3.2, y: 2 ** 3.2, label: '2^3.2 ≈ 9.190', pos: 'se' }],
    notes: [{ x: 3.003, y: 9.85, text: '3 < π < 4 gives 8 < 2^π < 16', pos: 'e' },
      { x: 3.003, y: 9.7, text: '3.1 < π < 3.2 gives 8.574 < 2^π < 9.190', pos: 'e' },
      { x: 3.003, y: 9.55, text: '3.14 < π < 3.15 gives 8.815 < 2^π < 8.877', pos: 'e', color: 'r' }],
    caption: 'Rational brackets around π squeeze 2ˣ to one value, 2^π ≈ 8.825' };

  const demoUnits = {
    squeeze: demoUnitFrame({
      svg: renderFunctionPlotV4(fpSqueezePi),
      caption: 'Filling in the point at x = &#960;',
      text: 'A close-up of y = 2&#739; between x = 3 and x = 3.3. The rational exponents 3.1 and 3.2 lie on either side of &#960;, so 2^&#960; sits between 2^3.1 &#8776; 8.574 and 2^3.2 &#8776; 9.190; tighter brackets, 3.14 and 3.15, pin it between 8.815 and 8.877. Because the curve through the rational points has no gaps or jumps, the brackets close in on exactly one height, 2^&#960; &#8776; 8.825.',
    }),
  };

  const baseRestrictionLevels = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Every extension tightens the base',
    preface: 'Each time the exponent was extended, the restriction on the base got tighter. Irrational exponents tighten it once more.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The price of completeness',
    conclusion: 'The restriction $a > 0$ is what allows $a^x$ to be defined for the entire real number line. Zero is excluded as well: $0^x$ has no continuous extension to all real exponents.',
    axis: { top: 'strictest', label: 'restriction on the base', bottom: 'any base' },
    levels: [
      { id: 'irrational', name: 'Irrational exponents', sub: 'base $a > 0$' },
      { id: 'rational', name: '[Rational exponents](!/algebra/powers/rational-exponents)', sub: 'even roots: base $a \\geq 0$' },
      { id: 'negative', name: '[Negative exponents](!/algebra/powers/negative-exponents)', sub: 'base $a \\neq 0$' },
      { id: 'natural', name: '[Natural exponents](!/algebra/powers/natural-exponents)', sub: 'any real base' },
    ],
  };

  const exponentNest = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four stages, each extending the last',
    preface: 'The definition of $a^x$ was built in four stages. Each stage keeps every exponent the previous one allowed and fills in more of the number line, while preserving the same rules.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'The whole real line',
    conclusion: 'For any base $a > 0$ and any real exponent $x$, $a^x$ is defined, positive, and obeys every law of exponents. This is the foundation of [exponential functions](!/algebra/powers/exponential-functions).',
    levels: [
      { id: 'nat', symbol: 'ℤ⁺', name: '[Natural exponents](!/algebra/powers/natural-exponents)', note: 'repeated multiplication', example: '2⁴ = 16' },
      { id: 'int', symbol: 'ℤ', name: '[Negative exponents](!/algebra/powers/negative-exponents)', adds: 'zero and the negative integers', note: '$a^0 = 1$, $a^{-n} = 1/a^n$', example: '2⁻³ = 1/8' },
      { id: 'rat', symbol: 'ℚ', name: '[Rational exponents](!/algebra/powers/rational-exponents)', adds: 'every fraction', note: '$a^{m/n} = \\sqrt[n]{a^m}$', example: '8^(2/3) = 4' },
      { id: 'real', symbol: 'ℝ', name: 'Irrational exponents', adds: 'the remaining points', note: 'continuous extension', example: '2^π ≈ 8.825' },
    ],
  };

  // MistakeFix batch 3, 2026-11-01: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj16 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'using-a-negative-base', name: `Using a negative base`, errorAt: 1,
        what: `A negative base is given an irrational exponent and a value is produced anyway. Most often the value comes from a calculator: typed as $-2^{\\pi}$, the expression is read as $-(2^{\\pi})$, and that result is taken as the value of $(-2)^{\\pi}$.`,
        wrong: [`$$(-2)^{\\pi}$$`, `$$= -(2^{\\pi}) \\approx -8.825$$`],
        right: [`$$(-2)^{\\pi}$$`, `$(-2)^{\\pi}$ would have to be the limit of $(-2)^r$ for rationals $r$ close to $\\pi$, and those values do not settle. For $r = \\frac{22}{7}$ the denominator is odd and the numerator even, so $(-2)^{22/7} = 2^{22/7} \\approx 8.833$. For $r = \\frac{311}{99}$ both are odd, so $(-2)^{311/99} = -2^{311/99} \\approx -8.824$. For $r = 3.14 = \\frac{157}{50}$ the denominator is even, and $(-2)^{157/50}$ is not a real number. No single value is approached, so $(-2)^{\\pi}$ is not defined in the reals. Only $a > 0$ gives an irrational power a value.`],
        why: `Negative bases work with whole-number exponents, so nothing seems to forbid them here. On a calculator, the power is applied before the minus sign, so $-2^{\\pi}$ quietly becomes $-(2^{\\pi})$.`,
        check: `Look at the base before anything else; if it is negative and the exponent is irrational, there is no real value. A calculator given the parentheses, $(-2)^{\\pi}$, reports an error or a non-real result rather than $-8.825$.` },
      { id: 'multiplying-the-exponents', name: `Multiplying the exponents`, errorAt: 1,
        what: `Two powers of the same base are multiplied, and their exponents are multiplied too, as in the power-of-a-power rule.`,
        wrong: [`$$2^{\\pi} \\cdot 2^{1-\\pi}$$`, `$$= 2^{\\pi(1-\\pi)} = 2^{\\pi - \\pi^2} \\approx 2^{-6.728} \\approx 0.0094$$`],
        right: [`$$2^{\\pi} \\cdot 2^{1-\\pi}$$`, `The product rule adds the exponents.
$$= 2^{\\pi + (1-\\pi)} = 2^1 = 2$$`],
        why: `The product rule $a^m \\cdot a^n = a^{m+n}$ and the power rule $(a^m)^n = a^{mn}$ look alike. With unfamiliar exponents such as $\\pi$, it is easy to match the pattern by its look rather than by what it means.`,
        check: `Estimate each factor. $2^{\\pi} \\approx 8.825$ and $2^{1-\\pi} \\approx 0.227$, and their product is about $2$, not about $0.01$.` },
    ],
  };

return {
  props: {
    pageTheorems,
    pitfallData,
    exponentNest,
    baseRestrictionLevels,
    sectionsContent,
    introContent,
    obj2Table,
    summaryTable,
    faqQuestions,
    schemas,
    demoUnits,
    seoData: {
      title: "Irrational Exponents: Defining 2^π & Real Powers | Learn Math Class",
      description: "Understand irrational exponents: how 2^π is defined through rational approximation and continuous extension. Learn why a > 0 is required for real exponents.",
      keywords: keyWords.join(", "),
      url: "/algebra/powers/irrational-exponents",
      name: "Irrational Exponents"
    },
  }
}
   }

// export default function IrrationalExponentsPage({seoData,sectionsContent , introContent}) {


const hierarchyTheme = { title: '#06357A', accent: '#2563EB', warm: '#B45309' }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors }

export default function IrrationalExponentsPage({ pageTheorems,  pitfallData,exponentNest, baseRestrictionLevels, seoData, sectionsContent, introContent, obj2Table, summaryTable, faqQuestions, schemas, demoUnits}) {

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
        ]
    },

    // obj2: prose + rational-squeeze aggregation table
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <DiagramFrame
            key={'feature-matrix-irrational-exponents-intuition-through-approximation-matrix'}
            id="irrational-exponents-intuition-through-approximation-matrix"
            title="Intuition Through Approximation"
            source="/algebra/powers/irrational-exponents"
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
          <div key={'unit-squeeze'} dangerouslySetInnerHTML={{ __html: demoUnits.squeeze }} />,
          `Every irrational exponent is filled in the same way, so 2ˣ is defined for every real x.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'obj4-diagram'}
            id="exponent-base-restriction-ladder"
            title="Each exponent extension tightens the base"
            source="/algebra/powers/irrational-exponents"
          >
            <Hierarchy data={baseRestrictionLevels} variant="pyramid" exportable={false} theme={hierarchyTheme} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
          <Theorem key={'thm-laws-hold-for-real-exponents'} id="laws-hold-for-real-exponents" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj5.contentAfterRule1,
        ]
    },

    // obj6: prose + four-stage extension capstone summary table
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <DiagramFrame
            key={'feature-matrix-exponent-extension-stages'}
            id="exponent-extension-stages"
            title="The Four Stages of Extending the Exponent"
            source="/algebra/powers/irrational-exponents"
            related={false}
          >
            <FeatureMatrix data={fm_extensionStages} />
          </DiagramFrame>,
          `Read down the last column: the set of allowed bases shrinks at every stage. The exponents go the other way. Each stage keeps all the exponents of the one before and adds more, which is what the next picture shows.`,
          <DiagramFrame
            key={'obj6-diagram'}
            id="exponent-domain-nesting"
            title="How the allowed exponents nest"
            source="/algebra/powers/irrational-exponents"
          >
            <NestedContainment data={exponentNest} />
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
            id="irrational-exponent-pitfalls"
            title="Common pitfalls with irrational exponents"
            source="/algebra/powers/irrational-exponents"
            after={sectionsContent.obj16.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:`Irrational Exponents FAQ`,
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
    //     id:'7',
    //     title:sectionsContent.obj7.title,
    //     link:sectionsContent.obj7.link,
    //     content:[
    //       sectionsContent.obj7.content,
    //     ]
    // },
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Irrational Exponents</h1>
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