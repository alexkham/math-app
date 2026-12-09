
// tables-optimized: v4 | 2026-05-22 | 5 tables (obj4 comparison, obj6 aggregation, obj9 aggregation, obj12 aggregation, summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import ProcedureV2 from '@/app/components/infographics/ProcedureV2/ProcedureV2'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import GenericTable from '@/app/components/generic-table/GenericTable'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import discretePmfDiagrams from '@/app/components/visualizations/probability/discrete-distribution/discretePmfDiagrams'
import continuousPdfDiagrams from '@/app/components/visualizations/probability/continuous-distribution/continuousPdfDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The mode is the value where a distribution is most concentrated. The page defines the mode for discrete and continuous distributions, explains distributions with several modes, shows how to find the mode, compares it with the mean and the median, and gives the mode of the common distributions.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="72" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="10" y1="8" x2="10" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="14" y="46" width="6" height="10" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="22" y="34" width="6" height="22" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="30" y="22" width="6" height="34" rx="0" fill="#854F0B" stroke="#854F0B" stroke-width="0.7"/><rect x="38" y="30" width="6" height="26" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="46" y="40" width="6" height="16" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="54" y="48" width="6" height="8" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><rect x="62" y="52" width="6" height="4" rx="0" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.7"/><text x="41" y="17" font-family="Georgia,serif" font-size="6.5" fill="#854F0B" text-anchor="middle" font-style="italic">mode</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">the most likely value</text></svg>`,
}

const cm_modeRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Mode","sub":"the most probable value"},"groups":[{"name":"Other measures of central tendency","items":[{"name":"Mean (Expected Value)","href":"/probability/expected-value","why":"the probability-weighted average of all values"},{"name":"Median","href":"/probability/median","why":"the 50th percentile, robust to outliers"}],"say":"These three measures together show where a distribution centers and how it is shaped."},{"name":"Measures of dispersion","items":[{"name":"Variance","href":"/probability/variance","why":"spread around the mean"},{"name":"Standard Deviation","href":"/probability/variance","why":"square root of variance, in original units"}],"say":"The mode shows concentration points, variance shows spread."},{"name":"Skewness","items":[{"name":"Right skew","why":"mode $<$ median $<$ mean"},{"name":"Left skew","why":"mean $<$ median $<$ mode"},{"name":"Symmetric unimodal","why":"mode $=$ median $=$ mean"}]},{"name":"Distribution shape","items":[{"name":"Unimodal, bimodal, multimodal","href":"/probability/mode#4","why":"classes by the number of modes"},{"name":"Kurtosis","why":"tail heaviness and peak sharpness"}]},{"name":"Probability functions","items":[{"name":"PMF","href":"/probability/probability-function/pmf","why":"discrete case: the mode is where it is largest"},{"name":"PDF","href":"/probability/probability-function/pdf","why":"continuous case: the mode is where it is largest"},{"name":"CDF","href":"/probability/cdf","why":"does not directly reveal the mode"}]},{"name":"Distribution families","items":[{"name":"Discrete Distributions","href":"/probability/distributions/discrete","why":"binomial, geometric, Poisson and others"},{"name":"Continuous Distributions","href":"/probability/distributions/continuous","why":"normal, exponential, beta and others"}]},{"name":"Percentiles and quantiles","items":[{"name":"Median","why":"the 50th percentile"},{"name":"Mode","why":"the maximum probability point"}],"say":"Percentiles divide probability by cumulative area; the mode identifies peak density."},{"name":"Maximum likelihood estimation","items":[{"name":"Maximum likelihood estimate (MLE)","why":"the mode of the likelihood function"}]},{"name":"Mixture models","items":[{"name":"Mixture distributions","href":"/probability/distributions","why":"each component contributes a potential mode"}]},{"name":"Visual representations","items":[{"name":"Histograms and bar charts","why":"modes are the tallest bars"},{"name":"Density curves","why":"modes are the peaks"},{"name":"Box plots","why":"show median and quartiles, not modes"}]},{"name":"Optimization theory","items":[{"name":"Finding the mode","why":"a maximization problem: $\\arg\\max f(x)$"},{"name":"Calculus","href":"/calculus","why":"derivatives and critical points for continuous cases"},{"name":"Numerical optimization","why":"for cases without closed forms"}]}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import PropertySheet from '@/app/components/infographics/PropertySheet/PropertySheet'

// PropertySheet (sheet) 2026-11-19: replaces the table propertiesTable (properties of the mode: property, statement); the seven rows and their wording come from the table, sorted into two groups.
const modePropertySheet = {
  verdicts: {
    holds: { label: 'Holds', color: '#2563EB', bg: '#dbeafe', mark: 'check' },
    conditional: { label: 'With a condition', color: '#06357A', bg: '#e8eefc', mark: 'half' },
    caution: { label: 'Caution', color: '#B45309', bg: '#fef3c7', mark: 'dot' },
    fails: { label: 'Fails', color: '#475569', bg: '#f1f5f9', mark: 'cross' },
  },
  groups: [
    { name: 'What the mode keeps', properties: [
      { id: 'linear', name: 'Linear transformation', verdict: 'holds', statement: '$\\operatorname{mode}(aX + b) = a \\cdot \\operatorname{mode}(X) + b$', note: 'for $a \\neq 0$' },
      { id: 'robust', name: 'Robustness to outliers', verdict: 'holds', statement: 'tail values cannot shift the mode unless they create a new higher peak' },
      { id: 'spread', name: 'Independence from spread', verdict: 'holds', statement: 'reveals only peak location', note: '$N(0, 1)$ and $N(0, 100)$ share mode $0$' },
      { id: 'monotonic', name: 'Monotonic-transformation invariance', verdict: 'conditional', statement: '$\\operatorname{mode}(g(X)) = g(\\operatorname{mode}(X))$', note: 'for strictly monotonic $g$ when $X$ is discrete; fails in general for continuous $X$' },
    ] },
    { name: 'What it does not promise', properties: [
      { id: 'unique', name: 'Non-uniqueness', verdict: 'caution', statement: 'a distribution may have zero, one, two, or many modes' },
      { id: 'location', name: 'Location flexibility', verdict: 'caution', statement: 'may sit at distribution boundaries or far from the mean' },
      { id: 'additive', name: 'No additivity', verdict: 'fails', statement: '$\\operatorname{mode}(X + Y) \\neq \\operatorname{mode}(X) + \\operatorname{mode}(Y)$', note: 'in general, even for independent $X$, $Y$' },
    ] },
  ],
}
import SpecialCases from '@/app/components/infographics/SpecialCases/SpecialCases'
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import probSpreadNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-expectation-spread'

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("Mode at a Glance"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Aspect","features":[{"id":"c1","name":"Statement","type":"text"},{"id":"c2","name":"Example or formula","type":"text"}],"items":[{"id":"r1","name":"What the mode is","values":{"c1":"the value where a probability distribution's mass or density reaches its maximum","c2":"mode = argmaxₓ p$_{X}$(x) or argmaxₓ f(x)"}},{"id":"r2","name":"Discrete case","values":{"c1":"the value k with the largest PMF; found by direct comparison","c2":"Binomial(10, 0.3): mode = 3"}},{"id":"r3","name":"Continuous case","values":{"c1":"the value x where the PDF peaks; found via calculus (and boundary check)","c2":"Normal(μ, σ): mode = μ; Exponential(λ): mode = 0"}},{"id":"r4","name":"Modality classification","values":{"c1":"unimodal, bimodal, multimodal, or no unique mode","c2":"normal = unimodal; mixture of two normals = bimodal; uniform = no unique mode"}},{"id":"r5","name":"Compared with mean & median","values":{"c1":"peak vs balance point vs 50th percentile — same for symmetric unimodal, separate for skewed","c2":"right skew: mode < median < mean"}},{"id":"r6","name":"Key properties","values":{"c1":"linear under aX + b; invariant under monotonic g for discrete X; robust to outliers; not additive","c2":"mode(aX + b) = a · mode(X) + b"}},{"id":"r7","name":"When the mode shines","values":{"c1":"categorical data; detecting mixtures and subpopulations; outlier-heavy data","c2":"most-common color, most-frequent product category, MLE peak"}},{"id":"r8","name":"When the mode is weak","values":{"c1":"sums and convolutions (no additivity); flat distributions; small or sparse samples","c2":"mode(X + Y) ≠ mode(X) + mode(Y); uniform has no unique mode"}}]};

// FeatureMatrix 2026-11-14: replaces the table mistakesTable ("Common Mistakes"); converted from the table's own cells.
const fm_mistakesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"Wrong thinking","type":"text"},{"id":"c2","name":"Correct view","type":"text"}],"items":[{"id":"r1","name":"Confusing mode with mean or median","values":{"c1":"treating &ldquo;mode&rdquo; as the average","c2":"mode = peak; mean = balance point; median = 50th percentile"}},{"id":"r2","name":"Assuming a unique mode always exists","values":{"c1":"expecting exactly one mode","c2":"uniform distributions have no unique mode; binomial/Poisson can be bimodal"}},{"id":"r3","name":"Thinking the mode must be central","values":{"c1":"placing the mode near the mean by default","c2":"the mode can sit at boundaries (e.g. exponential at 0) or far from the mean"}},{"id":"r4","name":"Forgetting boundary values","values":{"c1":"only solving f&prime;(x) = 0 for interior critical points","c2":"also evaluate f(x) at support boundaries (exponential, Beta, Weibull)"}},{"id":"r5","name":"Confusing density with probability","values":{"c1":"reading f(x) as a probability for continuous variables","c2":"f(x) is density — can exceed 1; the mode is still argmax f(x)"}},{"id":"r6","name":"Fixed mode/median/mean ordering","values":{"c1":"always applying mode < median < mean","c2":"that ordering typically holds for right-skewed (not guaranteed); usually reverses for left-skewed; ties for symmetric unimodal"}},{"id":"r7","name":"Sample mode as population mode","values":{"c1":"treating the observed mode as the true mode","c2":"sample modes are noisy, especially for small samples or continuous data"}},{"id":"r8","name":"Ignoring mode when it's the right tool","values":{"c1":"reporting a mean for categorical data","c2":"for categories (colors, brands), mode is often the only meaningful central tendency"}}]};

// FeatureMatrix 2026-11-14: replaces the table distributionsTable ("Mode for Common Distributions"); converted from the table's own cells.
const fm_distributionsTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Distribution","features":[{"id":"c1","name":"Mode","type":"text"},{"id":"c2","name":"Notes","type":"text"}],"items":[{"id":"r1","name":"[Discrete Uniform](!/probability/distributions/discrete/uniform) on {a, …, b}","values":{"c1":"every value in the support","c2":"no single mode — all probabilities equal 1/(b−a+1)"}},{"id":"r2","name":"[Binomial](!/probability/distributions/discrete/binomial)(n, p)","values":{"c1":"&lfloor;(n+1)p&rfloor;","c2":"bimodal at (n+1)p and (n+1)p−1 when (n+1)p is an integer"}},{"id":"r3","name":"[Geometric](!/probability/distributions/discrete/geometric)(p)","values":{"c1":"1","c2":"PMF decreases monotonically; first trial is always most likely"}},{"id":"r4","name":"[Negative Binomial](!/probability/distributions/discrete/negative-binomial)(r, p)","values":{"c1":"r + &lfloor;(r−1)(1−p)/p&rfloor; for r > 1","c2":"reduces to geometric when r = 1"}},{"id":"r5","name":"[Hypergeometric](!/probability/distributions/discrete/hypergeometric)(N, K, n)","values":{"c1":"&lfloor;(n+1)(K+1)/(N+2)&rfloor;","c2":"exact; bimodal at x and x−1 when x = (n+1)(K+1)/(N+2) is an integer"}},{"id":"r6","name":"[Poisson](!/probability/distributions/discrete/poisson)(λ)","values":{"c1":"&lfloor;λ&rfloor;","c2":"bimodal at λ−1 and λ when λ is an integer"}},{"id":"r7","name":"[Continuous Uniform](!/probability/distributions/continuous/uniform) on [a, b]","values":{"c1":"every point in [a, b]","c2":"density is constant at 1/(b−a) — no unique peak"}},{"id":"r8","name":"[Normal](!/probability/distributions/continuous/normal)(μ, σ)","values":{"c1":"μ","c2":"bell curve peaks at the mean; mode = median = mean by symmetry"}},{"id":"r9","name":"[Exponential](!/probability/distributions/continuous/exponential)(λ)","values":{"c1":"0","c2":"boundary mode — PDF decreases monotonically from x = 0"}},{"id":"r10","name":"Beta(α, β)","values":{"c1":"(α−1)/(α+β−2) for α, β > 1","c2":"bimodal at {0, 1} when α, β < 1; uniform when α = β = 1"}},{"id":"r11","name":"Gamma(k, θ)","values":{"c1":"(k−1)/θ for k ≥ 1","c2":"mode = 0 (boundary) when k < 1"}},{"id":"r12","name":"Weibull(k, λ)","values":{"c1":"λ(1 − 1/k)$^{1/k}$ for k > 1","c2":"mode = 0 (boundary) when k ≤ 1"}}]};

// FeatureMatrix 2026-11-14: replaces the table modalityTable ("Multiple Modes (Modality)"); converted from the table's own cells.
const fm_modalityTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Modality","features":[{"id":"c1","name":"Number of peaks","type":"text"},{"id":"c2","name":"Examples","type":"text"}],"items":[{"id":"r1","name":"Unimodal","values":{"c1":"one","c2":"normal, binomial (typical), Poisson (typical), exponential"}},{"id":"r2","name":"Bimodal","values":{"c1":"two","c2":"binomial with (n+1)p integer; Poisson with integer λ; mixture of two normals"}},{"id":"r3","name":"Multimodal","values":{"c1":"three or more","c2":"complex mixtures; data from multiple subpopulations or cyclical patterns"}},{"id":"r4","name":"No unique mode","values":{"c1":"none (or all values tied)","c2":"discrete uniform, continuous uniform"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Find the median and mode of a distribution", href: "/probability/random-variables/methods/median-mode", desc: "The median is where the CDF reaches one half; the mode is the peak of the pmf or pdf.", level: "composite", here: "#7" },
    ] },
    { title: "Random variable methods", items: [
      { skill: "Find the CDF from a PMF", href: "/probability/random-variables/methods/pmf-to-cdf", desc: "Sort the values, keep a running total of the probabilities, and write the step function.", level: "composite" },
      { skill: "Find the CDF from a PDF", href: "/probability/random-variables/methods/pdf-to-cdf", desc: "Integrate the density from the left end of the support up to $x$, and add the flat pieces outside.", level: "composite" },
      { skill: "Find the expected value of a random variable", href: "/probability/random-variables/methods/expected-value", desc: "Weight every value by its probability and add; for a density, integrate $x f(x)$ instead.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import PlaneVectors from '@/app/components/page-components/rules/pictures/PlaneVectors'
import VennRegions from '@/app/components/page-components/rules/pictures/VennRegions'

export async function getStaticProps(){
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/probability/mode')

  const keyWords=[
    'mode in probability',
    'mode definition',
    'mode vs mean vs median',
    'discrete distribution mode',
    'continuous distribution mode',
    'probability mode',
    'mode calculation',
    'unimodal distribution',
    'bimodal distribution',
    'mode properties',
    'central tendency measures',
    'mode formula',
    'most likely value'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // obj4 — comparison: modality types
  const modalityTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Modality</th>
      <th style="${tableHeaders.comparison}">Number of peaks</th>
      <th style="${tableHeaders.comparison}">Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unimodal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">one</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal, binomial (typical), Poisson (typical), exponential</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Bimodal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">two</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">binomial with (n+1)p integer; Poisson with integer &lambda;; mixture of two normals</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Multimodal</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">three or more</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">complex mixtures; data from multiple subpopulations or cyclical patterns</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">No unique mode</td>
      <td style="padding: 12px 15px; color: #34495e;">none (or all values tied)</td>
      <td style="padding: 12px 15px; color: #34495e;">discrete uniform, continuous uniform</td>
    </tr>
  </tbody>
</table>
`

  // obj6 — aggregation: 7 properties
  const propertiesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Property</th>
      <th style="${tableHeaders.aggregation}">Statement</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Linear transformation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode(aX + b) = a &middot; mode(X) + b for a &ne; 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-uniqueness</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a distribution may have zero, one, two, or many modes</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Robustness to outliers</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">tail values cannot shift the mode unless they create a new higher peak</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Independence from spread</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reveals only peak location; N(0, 1) and N(0, 100) share mode 0</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Monotonic-transformation invariance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode(g(X)) = g(mode(X)) for strictly monotonic g when X is discrete; fails in general for continuous X</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Location flexibility</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">may sit at distribution boundaries or far from the mean</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">No additivity</td>
      <td style="padding: 12px 15px; color: #34495e;">mode(X + Y) &ne; mode(X) + mode(Y) in general, even for independent X, Y</td>
    </tr>
  </tbody>
</table>
`

  // obj9 — aggregation: mode reference for common distributions
  const distributionsTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Distribution</th>
      <th style="${tableHeaders.aggregation}">Mode</th>
      <th style="${tableHeaders.aggregation}">Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/uniform" style="${linkStyle}">Discrete Uniform</a> on {a, &hellip;, b}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every value in the support</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">no single mode &mdash; all probabilities equal 1/(b&minus;a+1)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/binomial" style="${linkStyle}">Binomial</a>(n, p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&lfloor;(n+1)p&rfloor;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bimodal at (n+1)p and (n+1)p&minus;1 when (n+1)p is an integer</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/geometric" style="${linkStyle}">Geometric</a>(p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">PMF decreases monotonically; first trial is always most likely</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/negative-binomial" style="${linkStyle}">Negative Binomial</a>(r, p)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">r + &lfloor;(r&minus;1)(1&minus;p)/p&rfloor; for r &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reduces to geometric when r = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/hypergeometric" style="${linkStyle}">Hypergeometric</a>(N, K, n)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&lfloor;(n+1)(K+1)/(N+2)&rfloor;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exact; bimodal at x and x&minus;1 when x = (n+1)(K+1)/(N+2) is an integer</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/discrete/poisson" style="${linkStyle}">Poisson</a>(&lambda;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&lfloor;&lambda;&rfloor;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bimodal at &lambda;&minus;1 and &lambda; when &lambda; is an integer</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/uniform" style="${linkStyle}">Continuous Uniform</a> on [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every point in [a, b]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">density is constant at 1/(b&minus;a) &mdash; no unique peak</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/normal" style="${linkStyle}">Normal</a>(&mu;, &sigma;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&mu;</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bell curve peaks at the mean; mode = median = mean by symmetry</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;"><a href="/probability/distributions/continuous/exponential" style="${linkStyle}">Exponential</a>(&lambda;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">boundary mode &mdash; PDF decreases monotonically from x = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Beta(&alpha;, &beta;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(&alpha;&minus;1)/(&alpha;+&beta;&minus;2) for &alpha;, &beta; &gt; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">bimodal at {0, 1} when &alpha;, &beta; &lt; 1; uniform when &alpha; = &beta; = 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Gamma(k, &theta;)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">(k&minus;1)/&theta; for k &ge; 1</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = 0 (boundary) when k &lt; 1</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Weibull(k, &lambda;)</td>
      <td style="padding: 12px 15px; color: #34495e;">&lambda;(1 &minus; 1/k)<sup>1/k</sup> for k &gt; 1</td>
      <td style="padding: 12px 15px; color: #34495e;">mode = 0 (boundary) when k &le; 1</td>
    </tr>
  </tbody>
</table>
`

  // obj12 — aggregation: common mistakes
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">Wrong thinking</th>
      <th style="${tableHeaders.aggregation}">Correct view</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing mode with mean or median</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">treating &ldquo;mode&rdquo; as the average</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = peak; mean = balance point; median = 50th percentile</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Assuming a unique mode always exists</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">expecting exactly one mode</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">uniform distributions have no unique mode; binomial/Poisson can be bimodal</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Thinking the mode must be central</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">placing the mode near the mean by default</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the mode can sit at boundaries (e.g. exponential at 0) or far from the mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Forgetting boundary values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">only solving f&prime;(x) = 0 for interior critical points</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">also evaluate f(x) at support boundaries (exponential, Beta, Weibull)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Confusing density with probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reading f(x) as a probability for continuous variables</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">f(x) is density &mdash; can exceed 1; the mode is still argmax f(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Fixed mode/median/mean ordering</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">always applying mode &lt; median &lt; mean</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">that ordering typically holds for right-skewed (not guaranteed); usually reverses for left-skewed; ties for symmetric unimodal</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Sample mode as population mode</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">treating the observed mode as the true mode</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">sample modes are noisy, especially for small samples or continuous data</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Ignoring mode when it&apos;s the right tool</td>
      <td style="padding: 12px 15px; color: #34495e;">reporting a mean for categorical data</td>
      <td style="padding: 12px 15px; color: #34495e;">for categories (colors, brands), mode is often the only meaningful central tendency</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Statement</th>
      <th style="${tableHeaders.summary}">Example or formula</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What the mode is</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the value where a probability distribution&apos;s mass or density reaches its maximum</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode = argmax<sub>x</sub> p<sub>X</sub>(x) or argmax<sub>x</sub> f(x)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the value k with the largest PMF; found by direct comparison</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Binomial(10, 0.3): mode = 3</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the value x where the PDF peaks; found via calculus (and boundary check)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">Normal(&mu;, &sigma;): mode = &mu;; Exponential(&lambda;): mode = 0</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Modality classification</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unimodal, bimodal, multimodal, or no unique mode</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">normal = unimodal; mixture of two normals = bimodal; uniform = no unique mode</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Compared with mean &amp; median</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">peak vs balance point vs 50th percentile &mdash; same for symmetric unimodal, separate for skewed</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">right skew: mode &lt; median &lt; mean</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Key properties</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">linear under aX + b; invariant under monotonic g for discrete X; robust to outliers; not additive</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">mode(aX + b) = a &middot; mode(X) + b</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">When the mode shines</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">categorical data; detecting mixtures and subpopulations; outlier-heavy data</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">most-common color, most-frequent product category, MLE peak</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">When the mode is weak</td>
      <td style="padding: 12px 15px; color: #34495e;">sums and convolutions (no additivity); flat distributions; small or sparse samples</td>
      <td style="padding: 12px 15px; color: #34495e;">mode(X + Y) &ne; mode(X) + mode(Y); uniform has no unique mode</td>
    </tr>
  </tbody>
</table>
`

const centralTendencyComparisonData = {
  tableTitle: 'Comparing Mode, Mean, and Median',
  rows: [
    {
      feature: 'Calculation',
      mode: 'Find maximum',
      mean: 'Weight all values',
      median: 'Find 50th percentile'
    },
    {
      feature: 'Uniqueness',
      mode: 'Can have multiple',
      mean: 'Single value',
      median: 'Single value (continuous)'
    },
    {
      feature: 'Outlier impact',
      mode: 'None',
      mean: 'Strong',
      median: 'None'
    },
    {
      feature: 'Data type',
      mode: 'Any (including categorical)',
      mean: 'Numerical only',
      median: 'Numerical only'
    },
    {
      feature: 'Interpretation',
      mode: 'Most likely value',
      mean: 'Average outcome',
      median: 'Middle value'
    }
  ]
};

// Concept introduction (section 1, "Definition and Concept") — template A,
// definition last. Running instance: 60 pairs of shoes sold by size, 38 to
// 42, mode 40, mean 40.15. Old obj1 text is kept in sectionsContent.obj1,
// unused; its sixteen blocks (four headings, three bullet lists, nine
// passages) are carried in unchanged, in four groups joined as written.
const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
  cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
const ciShoeTable = ciTableOpen(['shoe size', 'pairs sold', 'share of sales']) +
  ciRow(['38', '5', '5/60 ≈ 8%']) +
  ciRow(['39', '12', '12/60 = 20%'], { shade: true }) +
  ciRow(['40', '20', '20/60 = 1/3 — the largest'], { color: '#2563EB', cols: [2] }) +
  ciRow(['41', '15', '15/60 = 25%'], { shade: true }) +
  ciRow(['42', '8', '8/60 ≈ 13%'], { last: true }) +
  '</tbody></table>'

const sectionsContent = {

  obj0: {
  title: `Key Terms`,
  content: `
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — mode is the $x$ maximizing $p_X(x)$ for discrete variables
- [Probability Density Function](!/probability/definitions#probability_density_function) — mode is the $x$ maximizing $f_X(x)$ for continuous variables
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, an alternative center measure
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — mode as the most probable value
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — mode as the peak of the density`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
  obj1: {
  title: `Definition and Concept`,
  content: `
The **mode** identifies where probability concentrates most heavily in a distribution. It's the value (or values) with the highest likelihood of occurring.

## What is the Mode?

For any probability distribution, the mode is the point where the probability function reaches its maximum:

• **Discrete distributions**: The value $k$ where the [PMF](!/probability/probability-function/pmf) $P(X = k)$ is largest
• **Continuous distributions**: The value $x$ where the [PDF](!/probability/probability-function/pdf) $f(x)$ is largest

If you observe a single random draw from the distribution, the mode tells you which outcome has the best chance of appearing.

## Mode as a Measure of Central Tendency

The mode is one of three primary measures describing where a distribution centers, alongside the [mean](!/probability/expected-value) and [median](!/probability/median).

Unlike the mean, which balances all values through weighted averaging, or the median, which splits probability in half, the mode simply highlights where probability peaks. It reveals nothing about spread or tail behavior—only where the distribution concentrates most.

## Why the Mode Matters

The mode provides immediate intuition about a distribution's shape:

• **Where is the peak?** The mode shows the most probable outcome
• **How many peaks exist?** Multiple modes reveal complex structure
• **Is probability spread evenly?** No clear mode suggests uniform distribution

For categorical data (eye color, product preference, defect type), the mode is often the only meaningful measure of central tendency since mean and median require numerical values.

## Mode vs Other Measures

The mode behaves differently from mean and median:

• **Independence from tail behavior**: Extreme values don't affect the mode
• **May not be unique**: Distributions can have multiple modes or none at all
• **Location need not be central**: The mode can sit at boundaries or far from the mean
• **Simplest to identify visually**: Just find the tallest bar or highest point on the curve

The mode complements mean and median by revealing where probability actually concentrates, regardless of how the distribution spreads elsewhere.
  `,
  before: ``,
  after: ``,
  link: '',
},
 obj2: {
  title: `Mode for Discrete Distributions`,
  content: `
For [discrete distributions](!/probability/distributions/discrete), the mode is the value where the [PMF](!/probability/probability-function/pmf) reaches its peak.

## Definition

The mode of a discrete [random variable](!/probability/random-variables) $X$ is the value $k$ that maximizes the probability mass function:

@academic[formula_callout:Mode for Discrete Distributions
$$\\text{mode} = \\arg\\max_k P(X = k)$$]@

This is the outcome with the highest probability among all possible values in the support.

## How to Find the Mode

Unlike [expected value](!/probability/expected-value) or [variance](!/probability/variance), there's no universal formula. Find the mode through direct comparison:

1. Evaluate $P(X = k)$ for each value in the support
2. Identify which $k$ produces the largest probability
3. If multiple values tie for the maximum, all are modes

## Examples Across Distributions

[Discrete Uniform](!/probability/distributions/discrete/uniform): All values are modes. Every outcome in $\\{a, a+1, \\ldots, b\\}$ has equal probability $\\frac{1}{b-a+1}$, so no single value dominates.

[Binomial](!/probability/distributions/discrete/binomial): The mode is $\\lfloor (n+1)p \\rfloor$ when $(n+1)p$ is not an integer. When $(n+1)p$ is an integer, both $(n+1)p - 1$ and $(n+1)p$ are modes.

@academic[example:Example
For $n=10, p=0.3$, we have $(n+1)p = 3.3$, so mode $= 3$.]@

[Geometric](!/probability/distributions/discrete/geometric): The mode is always $1$. Since $P(X = k) = (1-p)^{k-1}p$ decreases monotonically, the first trial has the highest probability.

[Poisson](!/probability/distributions/discrete/poisson): The mode is $\\lfloor \\lambda \\rfloor$ when $\\lambda$ is not an integer. When $\\lambda$ is an integer, both $\\lambda - 1$ and $\\lambda$ are modes.

@academic[example:Example
For $\\lambda = 5.7$, mode $= 5$. For $\\lambda = 6$, modes are $5$ and $6$.]@

## Visual Identification

On a probability mass diagram (bar chart), the mode is simply the tallest bar. If multiple bars share the same maximum height, you have multiple modes.

## Key Properties

- The mode always lies within the support
- Discrete distributions can have one mode, several modes, or every value as a mode
- The mode may differ significantly from the mean, especially in skewed distributions
- Changing a single probability can shift the mode entirely, unlike the mean which moves gradually
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj3: {
  title: `Mode for Continuous Distributions`,
  content: `
For [continuous distributions](!/probability/distributions/continuous), the mode is the value where the [PDF](!/probability/probability-function/pdf) reaches its peak.

## Definition

The mode of a continuous [random variable](!/probability/random-variables) $X$ is the value $x$ that maximizes the probability density function:

@academic[formula_callout:Mode for Continuous Distributions
$$\\text{mode} = \\arg\\max_x f(x)$$]@

This is the point where density concentrates most heavily, not the point with highest probability (which is always zero for continuous variables).

## How to Find the Mode

Use calculus to locate the maximum of the PDF:

1. Take the derivative: $f'(x)$
2. Solve $f'(x) = 0$ to find critical points
3. Check the second derivative: $f''(x) < 0$ confirms a maximum
4. Check boundary values if the support is restricted

## Examples Across Distributions

[Normal Distribution](!/probability/distributions/continuous/normal): The mode equals the mean $\\mu$. The bell curve peaks at its center, where $f(x)$ is maximized.

[Exponential Distribution](!/probability/distributions/continuous/exponential): The mode is $0$. The PDF $f(x) = \\lambda e^{-\\lambda x}$ decreases monotonically from its maximum at the boundary.

[Uniform Distribution](!/probability/distributions/continuous/uniform): No unique mode. The PDF is constant at $\\frac{1}{b-a}$ across $[a,b]$, so every point has equal density.

**Beta Distribution**: The mode depends on parameters $\\alpha$ and $\\beta$:
- If $\\alpha, \\beta > 1$: mode $= \\frac{\\alpha - 1}{\\alpha + \\beta - 2}$
- If $\\alpha, \\beta < 1$: bimodal at the boundaries $0$ and $1$
- If $\\alpha = \\beta = 1$: reduces to uniform (no unique mode)

@academic[pitfall,aside:true,width:35%:Using the Beta mode formula outside its range
Applying $\\frac{\\alpha - 1}{\\alpha + \\beta - 2}$ to $\\alpha = \\beta = 0.5$ gives $\\frac{-0.5}{-1} = 0.5$, where the density $\\frac{1}{\\pi\\sqrt{x(1-x)}}$ is at its lowest, $\\frac{2}{\\pi} \\approx 0.64$. The modes are the ends $0$ and $1$.
[Read more](!#12)]@

The three cases follow the shape of the density on $[0, 1]$. With both parameters above $1$ the curve starts at $0$, rises to a single interior peak and falls back to $0$ at the right end. With both below $1$ it is U-shaped, climbing without bound toward each end of the interval.

## Boundary Modes

Some distributions have modes at the edge of their support rather than in the interior. The exponential distribution is a classic example—maximum density occurs at $x = 0$, the leftmost point of the support $[0, \\infty)$.

When the support is bounded, always check endpoint values even after finding interior critical points.

## Visual Identification

On a density curve, the mode is the highest point on the graph. For symmetric unimodal distributions like the normal, the peak sits at the center. For skewed distributions, the peak shifts toward one tail.

## Key Properties

- Continuous distributions typically have a unique mode (unimodal)
- Some distributions have multiple local maxima (multimodal)
- The mode can lie outside the mean $\\pm$ several standard deviations
- Ties are possible: a uniform density is flat, and a symmetric two-peaked density has two equal peaks
- Mode location reveals distribution shape: central peak suggests symmetry, edge peak suggests strong skew
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj4: {
  title: `Multiple Modes (Modality)`,
  content: `
Distributions are classified by the number of peaks in their probability function. This classification reveals important structural features.

## Types of Modality

**Unimodal**: One clear peak. Most standard distributions fall into this category.

Examples: [Normal](!/probability/distributions/continuous/normal), [Binomial](!/probability/distributions/discrete/binomial) (usually), [Poisson](!/probability/distributions/discrete/poisson) (usually), [Exponential](!/probability/distributions/continuous/exponential)

**Bimodal**: Two distinct peaks with equal or nearly equal height.


This often indicates a mixture of two underlying populations or processes. Data from two separate groups (morning commuters vs evening commuters, weekday traffic vs weekend traffic) can produce bimodal patterns.

**Multimodal**: Three or more peaks.

Rare in simple probability models but common in complex real-world data. Multiple subgroups or cyclical patterns can create many modes.

**Every value is a mode (no unique mode)**: Uniform distributions, where all values have equal probability or density.

Examples: [Discrete Uniform](!/probability/distributions/discrete/uniform), [Continuous Uniform](!/probability/distributions/continuous/uniform)

## When Distributions Have Multiple Modes

**Discrete cases**: Ties in the [PMF](!/probability/probability-function/pmf) create multiple modes.

Example: [Binomial](!/probability/distributions/discrete/binomial) with $(n+1)p$ an integer has two modes at $(n+1)p - 1$ and $(n+1)p$.

Example: [Poisson](!/probability/distributions/discrete/poisson) with integer $\\lambda$ has modes at $\\lambda - 1$ and $\\lambda$.

**Continuous cases**: Multiple local maxima in the [PDF](!/probability/probability-function/pdf).

Example: Beta distribution with $\\alpha, \\beta < 1$ has modes at both boundaries, $0$ and $1$.

Example: Mixture distributions like $0.5 \\cdot N(\\mu_1, \\sigma_1^2) + 0.5 \\cdot N(\\mu_2, \\sigma_2^2)$ create two peaks.

## Mixture Distributions

Combining two or more distributions creates multimodal patterns naturally. A mixture of normals:

@academic[formula_callout:Multiple Modes (Modality)
$$f(x) = w_1 f_1(x) + w_2 f_2(x)$$]@

produces peaks at the modes of the component distributions, weighted by $w_1$ and $w_2$, provided the components are far enough apart.

This models scenarios where data comes from multiple sources: times between eruptions of the Old Faithful geyser (short + long waits), customer arrival times (rush hour + off-peak periods), or test scores (prepared + unprepared students).

## Practical Interpretation

Discovering multiple modes in data suggests:

• The sample contains distinct subgroups
• Different underlying mechanisms are at work
• A single simple distribution may not fit well
• Further investigation into group structure is warranted

Bimodality is a signal to look deeper rather than force-fit a unimodal model.

## Mode Count vs Distribution Complexity

More modes don't necessarily mean more parameters. The [Discrete Uniform](!/probability/distributions/discrete/uniform) has $b - a + 1$ modes but only two parameters ($a$ and $b$). The [Normal](!/probability/distributions/continuous/normal) has one mode despite having two parameters ($\\mu$ and $\\sigma$).

Modality describes shape, not parameter count.
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj5: {
  title: `Mode, Mean, and Median Compared`,
  content: `
Three measures describe where distributions center: mode, [mean](!/probability/expected-value), and [median](!/probability/median). Each reveals different structural features.

## Quick Definitions

**Mode**: Peak location—where probability or density reaches maximum

**Mean**: Weighted balance point calculated from all values

**Median**: The 50th percentile that divides total probability equally

## Symmetric Distributions

When unimodal distributions mirror themselves around a center point, all three measures collapse to the same value.

[Normal distribution](!/probability/distributions/continuous/normal): mode = median = mean = $\\mu$

[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{1,2,3,4,5\\}$: mean and median equal $3$, and every value is a mode

Perfect symmetry with a single peak forces the peak, the balance point, and the probability split to occupy identical positions.

## Skewed Distributions

Asymmetry separates the three measures in consistent patterns.

**Right skew** (tail stretches toward larger values):

@academic[formula_callout:Mode, Mean, and Median Compared
$$\\text{mode} < \\text{median} < \\text{mean}$$]@

Extreme large values drag the mean rightward. The median holds closer to the probability bulk. The mode stays fixed at the density peak.

[Exponential distribution](!/probability/distributions/continuous/exponential): mode = $0$, median = $\\frac{\\ln(2)}{\\lambda}$, mean = $\\frac{1}{\\lambda}$

**Left skew** (tail stretches toward smaller values):

@academic[formula_callout:Mode, Mean, and Median Compared
$$\\text{mean} < \\text{median} < \\text{mode}$$]@

The ordering reverses—mean pulled left, mode anchored at the right peak.

## Comparison Table



  `,
  before: ``,
  after: `

  ## Robustness Differences

**Mean**: Vulnerable. One extreme observation can shift it substantially.

**Median**: Resistant. Values beyond the 50% threshold have no influence.

**Mode**: Immune. Tail behavior irrelevant unless it creates a new peak.

Income data illustrates this: billionaires inflate the mean drastically while leaving median and mode nearly unchanged.

## Selection Criteria

**Choose mode for:**
• Categorical outcomes (colors, brands, types)
• Identifying the most frequent occurrence
• Detecting multiple concentration points

**Choose mean for:**
• Symmetric data without extreme values
• Leveraging mathematical properties (additivity, scaling)
• Incorporating all observations equally

**Choose median for:**
• Skewed distributions
• Data contaminated by outliers
• Representing a "central" value that's actually achievable

## Spatial Relationships

Symmetric unimodal case: All three occupy the same point at distribution center.

Right-skewed case: Mode sits at the left peak, median slightly right, mean furthest right chasing the tail.

Left-skewed case: Reversed ordering with mean leftmost, mode rightmost.
  `,
  link: '',
},
  obj6: {
  title: `Properties of the Mode`,
  content: `
The mode exhibits specific mathematical behaviors that distinguish it from other central tendency measures.

## Transformation Under Linear Operations

For a [random variable](!/probability/random-variables) $X$ with mode $m$, consider the transformation $Y = aX + b$ where $a \\neq 0$.

The mode of $Y$ is:`,
  contentAfterRule1: `
Linear transformations shift and scale the mode predictably. Multiply by $a$, add $b$—the peak moves accordingly.

@academic[example:Example
If $X$ has mode $5$, then $Y = 2X + 3$ has mode $2(5) + 3 = 13$.]@

This differs from [variance](!/probability/variance), which scales by $a^2$, not $a$.

## Non-Uniqueness

Unlike [mean](!/probability/expected-value), which always produces a single value, the mode may not be unique:

• **Every value is a mode (no unique mode)**: [Uniform distributions](!/probability/distributions/discrete/uniform) where all probabilities equal
• **One mode**: Most standard distributions (unimodal)
• **Two modes**: [Binomial](!/probability/distributions/discrete/binomial) when $(n+1)p$ is integer
• **Many modes**: Complex mixture distributions or uniform discrete cases

Non-uniqueness complicates using the mode as a summary statistic but reveals important structural features.

## Robustness to Outliers

The mode completely ignores tail behavior. Extreme values in either direction have zero impact unless they exceed the current maximum probability.

Change every value beyond the mode by any amount—the mode stays fixed as long as the peak remains unchanged.

This makes mode ideal for data with contamination or measurement errors in the tails.

## Independence from Distribution Spread

The mode reveals nothing about [variance](!/probability/variance) or spread. Two distributions can share the same mode while having vastly different variability.

@academic[example:Example
[Normal distributions](!/probability/distributions/continuous/normal) $N(0, 1)$ and $N(0, 100)$ both have mode $0$, yet their standard deviations are $1$ and $10$.]@

The mode operates independently of scale—it tracks peak location, not dispersion.

## Invariance Under Monotonic Transformations

For a discrete random variable and a strictly monotonic function $g$ (always increasing or always decreasing):

@academic[formula_callout:Properties of the Mode
$$\\text{mode}(g(X)) = g(\\text{mode}(X))$$]@

A one-to-one $g$ only relabels the values: $P(g(X) = g(x)) = P(X = x)$, so the most likely value moves to $g$ of the old one.

@academic[example:Example
If a discrete $X > 0$ has mode $4$, then $Y = X^2$ has mode $16$.]@

For a continuous random variable this fails in general. The density of $Y = g(X)$ is $f_X(g^{-1}(y)) \\cdot \\left|\\frac{d}{dy} g^{-1}(y)\\right|$, and the extra factor can move the peak. Take $X$ with density $f(x) = 2x$ on $[0, 1]$, whose mode is $1$. Then $Y = X^2$ is uniform on $[0, 1]$: every point is a mode, not just $1^2 = 1$. Only linear maps $aX + b$ carry the mode along for every continuous variable.

The [median](!/probability/median) is preserved by every strictly increasing $g$, discrete or continuous; the [mean](!/probability/expected-value) is not.

## Location Flexibility

The mode need not lie near the [mean](!/probability/expected-value) or [median](!/probability/median). Skewed distributions place the mode far from the balance point.

[Exponential distributions](!/probability/distributions/continuous/exponential) have mode at $0$ while mean sits at $\\frac{1}{\\lambda}$—potentially far apart.

The mode can even sit at distribution boundaries when density peaks at the edge of support.

## No Additivity

Unlike the [mean](!/probability/expected-value), modes don't add:

@academic[formula_callout:Properties of the Mode
$$\\text{mode}(X + Y) \\neq \\text{mode}(X) + \\text{mode}(Y)$$]@

Even for independent $X$ and $Y$, the peak of the convolution (sum) doesn't generally equal the sum of individual peaks.

This limits the mode's usefulness in probability calculations involving sums or combinations.
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj7: {
  title: `How to Find the Mode`,
  content: `
The method for finding the mode depends on whether the distribution is discrete or continuous.

## For Discrete Distributions

**Step 1: List all values in the support**

Identify every possible outcome the [random variable](!/probability/random-variables) can take.

**Step 2: Evaluate the PMF at each value**

Calculate $P(X = k)$ for every $k$ in the support using the [probability mass function](!/probability/probability-function/pmf).

**Step 3: Identify the maximum**

Find which value(s) produce the largest probability. If multiple values tie, all are modes.

@academic[example:Example
[Binomial](!/probability/distributions/discrete/binomial) with $n = 10, p = 0.3$

Compute $P(X = k)$ for $k = 0, 1, 2, \\ldots, 10$. The maximum occurs at $k = 3$ with probability approximately $0.267$.

Mode = $3$.]@

@academic[pitfall,aside:true,width:35%:Reporting the peak height instead of its location
Answering with the largest probability: here that gives mode $= 0.267$. The mode is the value where that probability occurs, $k = 3$.
[Read more](!#12)]@

Step 3 searches the column of probabilities, but what it returns is a point of the support. In the binomial example the two columns live on different scales: the probabilities are numbers between $0$ and $1$, while the values are counts of successes from $0$ to $10$.

**Shortcut for known distributions**: Many standard distributions have analytical expressions:
• [Geometric](!/probability/distributions/discrete/geometric): mode = $1$ always
• [Poisson](!/probability/distributions/discrete/poisson): mode = $\\lfloor \\lambda \\rfloor$
• [Binomial](!/probability/distributions/discrete/binomial): mode = $\\lfloor (n+1)p \\rfloor$

@academic[pitfall,aside:true,width:35%:Dropping the second mode at a tie
Using $\\lfloor (n+1)p \\rfloor$ alone for $n = 5$, $p = 0.5$ gives one mode, $3$. Here $(n+1)p = 3$ is an integer and $P(X = 2) = P(X = 3) = 0.3125$, so $2$ and $3$ are both modes.
[Read more](!#12)]@

Each shortcut comes from comparing neighbouring probabilities. For the binomial, $P(X = k + 1) \\geq P(X = k)$ exactly when $k + 1 \\leq (n+1)p$, so the probabilities rise as long as that holds and fall after it. The Poisson rule follows the same way, with $\\lambda$ in place of $(n+1)p$.

## For Continuous Distributions

**Step 1: Write the PDF**

Start with the [probability density function](!/probability/probability-function/pdf) $f(x)$.

**Step 2: Take the derivative**

Compute $f'(x)$ with respect to $x$.

**Step 3: Solve for critical points**

Set $f'(x) = 0$ and solve for $x$. These are candidate locations for maxima.

**Step 4: Verify maximum**

Check the second derivative: $f''(x) < 0$ confirms a local maximum.

If $f''(x) > 0$, you've found a minimum. If $f''(x) = 0$, further analysis needed.

**Step 5: Check boundaries**

If the support is restricted (e.g., $[0, \\infty)$), evaluate $f(x)$ at the boundary points. The mode might sit at an edge.

**Example**: [Normal distribution](!/probability/distributions/continuous/normal) with PDF:

@academic[formula_callout:How to Find the Mode
$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$$]@

Taking the derivative and setting to zero yields $x = \\mu$.

Checking $f''(\\mu) < 0$ confirms maximum.

Mode = $\\mu$.

**Example**: [Exponential distribution](!/probability/distributions/continuous/exponential) with PDF:

@academic[formula_callout:Exponential PDF
$$f(x) = \\lambda e^{-\\lambda x}, \\quad x \\geq 0$$
/probability/formulas#exponential_pdf]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The derivative $f'(x) = -\\lambda^2 e^{-\\lambda x} < 0$ everywhere.

No interior critical points exist. The maximum occurs at the boundary $x = 0$.

Mode = $0$.

## Numerical Methods

When analytical solutions don't exist or are intractable, use numerical optimization:

**Grid search**: Evaluate the probability function at many points, identify the maximum.

**Gradient ascent**: Iteratively move uphill following the derivative until reaching the peak.

**Golden section search**: Efficient method for unimodal functions on bounded intervals.

Most statistical software provides built-in mode-finding functions for common distributions.

## Visual Inspection

For data visualization:
• **Discrete**: Look for the tallest bar in a bar chart or probability mass diagram
• **Continuous**: Look for the highest point on the density curve

Visual methods work well for quick identification but lack precision for formal analysis.

## Multiple Modes

If the probability function has several local maxima, determine whether you want:
• **Global mode**: The highest peak overall
• **All local modes**: Every peak that's higher than its immediate neighbors

Multimodal distributions require identifying all peaks, not just the tallest.

To find the mode of your own data set, use the [statistics calculator](!/calculators/statistics-calculator).

@academic[punchline:A mode search always looks for the highest point, bar or curve, and checks the edges of the support too.]@
  `,
  before: ``,
  after: ``,
  link: '',
},

  obj8: {
    title: `Mode in Practice`,
    content: ``,
    before: ``,
    after: ``,
    link: '',
  },
  obj9: {
  title: `Mode for Common Distributions`,
  content: `
Standard probability distributions have well-established mode formulas or behaviors. This section catalogs modes for the most frequently encountered distributions.

## Discrete Distributions

[Discrete Uniform](!/probability/distributions/discrete/uniform) on $\\{a, a+1, \\ldots, b\\}$

Mode: Every value in the support

All outcomes have equal probability $\\frac{1}{b-a+1}$, so no single value dominates.

[Binomial](!/probability/distributions/discrete/binomial) with parameters $n$ and $p$

Mode: $\\lfloor (n+1)p \\rfloor$ when $(n+1)p$ is not an integer

When $(n+1)p$ is an integer, both $(n+1)p - 1$ and $(n+1)p$ are modes (bimodal).

Example: $n = 10, p = 0.3$ gives $(n+1)p = 3.3$, so mode = $3$

Example: $n = 11, p = 0.5$ gives $(n+1)p = 6$, so modes are $5$ and $6$

[Geometric](!/probability/distributions/discrete/geometric) with parameter $p$

Mode: $1$ (always)

The [PMF](!/probability/probability-function/pmf) $P(X = k) = (1-p)^{k-1}p$ decreases monotonically. The first trial has highest probability.

[Negative Binomial](!/probability/distributions/discrete/negative-binomial) with parameters $r$ and $p$

Mode: $r + \\lfloor \\frac{(r-1)(1-p)}{p} \\rfloor$ when $r > 1$, counting trials

When $r = 1$, reduces to geometric with mode $1$.

[Hypergeometric](!/probability/distributions/discrete/hypergeometric) with parameters $N, K, n$

Mode: $\\lfloor \\frac{(n+1)(K+1)}{N+2} \\rfloor$

This is exact. When $\\frac{(n+1)(K+1)}{N+2}$ is an integer, that value and the one below it are both modes (bimodal).

[Poisson](!/probability/distributions/discrete/poisson) with parameter $\\lambda$

Mode: $\\lfloor \\lambda \\rfloor$ when $\\lambda$ is not an integer

When $\\lambda$ is an integer, both $\\lambda - 1$ and $\\lambda$ are modes (bimodal).

Example: $\\lambda = 4.7$ gives mode = $4$

Example: $\\lambda = 5$ gives modes = $4$ and $5$

## Continuous Distributions

[Continuous Uniform](!/probability/distributions/continuous/uniform) on $[a, b]$

Mode: No unique mode

The [PDF](!/probability/probability-function/pdf) is constant at $\\frac{1}{b-a}$ across the entire interval. Every point has equal density.

[Normal (Gaussian)](!/probability/distributions/continuous/normal) with parameters $\\mu, \\sigma$

Mode: $\\mu$

The bell curve peaks at the mean. Symmetry ensures mode = median = mean.

[Exponential](!/probability/distributions/continuous/exponential) with parameter $\\lambda$

Mode: $0$

The [PDF](!/probability/probability-function/pdf) $f(x) = \\lambda e^{-\\lambda x}$ decreases monotonically from its maximum at the left boundary.

**Beta Distribution** with parameters $\\alpha, \\beta$

Mode depends on parameter values:

• If $\\alpha, \\beta > 1$: mode = $\\frac{\\alpha - 1}{\\alpha + \\beta - 2}$
• If $\\alpha, \\beta < 1$: bimodal at $0$ and $1$ (U-shaped)
• If $\\alpha = \\beta = 1$: uniform on $[0,1]$ (no unique mode)
• If $\\alpha < 1, \\beta \\geq 1$: mode = $0$
• If $\\alpha \\geq 1, \\beta < 1$: mode = $1$

**Gamma Distribution** with shape $k$ and rate $\\theta$

Mode: $\\frac{k-1}{\\theta}$ when $k \\geq 1$

When $k < 1$, mode = $0$ (at the boundary).

**Weibull Distribution** with shape $k$ and scale $\\lambda$

Mode: $\\lambda \\left(1 - \\frac{1}{k}\\right)^{1/k}$ when $k > 1$

When $k \\leq 1$, mode = $0$ (at the boundary).

## Summary Pattern

Many distributions have modes expressible through their parameters. When no closed form exists, numerical evaluation of the probability function identifies the peak. Standard statistical software includes mode calculations for all common distributions.
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj10: {
  title: `Special Cases and Edge Cases`,
  content: `
Certain distributions exhibit unusual mode behavior that deviates from standard patterns.

## Distributions with No Unique Mode

[Uniform distributions](!/probability/distributions/discrete/uniform): Every value qualifies as a mode since all probabilities or densities are equal.

Discrete uniform on $\\{1, 2, 3, 4, 5\\}$: All five values are modes.

Continuous uniform on $[0, 10]$: Every point in the interval is a mode.

No single peak exists—probability spreads completely flat.

**Constant distributions**: If $X = c$ with probability $1$ (degenerate distribution), then mode = $c$ trivially, though this hardly constitutes a meaningful peak.

## Mode at Distribution Boundaries

Some distributions concentrate maximum density at the edge of their support rather than in the interior.

[Exponential](!/probability/distributions/continuous/exponential): Mode = $0$, the leftmost point of support $[0, \\infty)$.

The [PDF](!/probability/probability-function/pdf) decreases monotonically from this boundary maximum.

**Beta** with $\\alpha < 1$ or $\\beta < 1$: Modes occur at boundaries $0$ or $1$.

When both parameters fall below $1$, the distribution becomes U-shaped with modes at both boundaries (bimodal).

**Weibull** with $k < 1$: Mode = $0$ at the boundary.

Boundary modes indicate strong concentration near the support edge—probability piles up against the constraint.

## Bimodal Cases in Standard Distributions

[Binomial](!/probability/distributions/discrete/binomial): When $(n+1)p$ equals an integer, two adjacent values share the maximum probability.

@academic[example:Example
$n = 5, p = 0.5$ gives $(n+1)p = 3$, producing modes at $k = 2$ and $k = 3$.]@

[Poisson](!/probability/distributions/discrete/poisson): When $\\lambda$ is an integer, both $\\lambda - 1$ and $\\lambda$ are modes.

@academic[example:Example
$\\lambda = 4$ creates modes at $k = 3$ and $k = 4$.]@

These bimodal situations arise from the discrete nature of the distributions combined with specific parameter values creating exact probability ties.`,
    afterCases: `## Distributions Where Mode ≠ Mean

**Skewed distributions** always separate mode from [mean](!/probability/expected-value).

[Exponential](!/probability/distributions/continuous/exponential): mode = $0$, mean = $\\frac{1}{\\lambda}$

The gap can be arbitrarily large depending on parameters.

**Lognormal distribution**: Highly right-skewed with mode $< $ median $< $ mean.

The mode sits far left of the mean, which gets pulled right by the long tail.

## Multimodal Mixture Distributions

Combining multiple distributions creates multiple peaks:

@academic[formula_callout:Special Cases and Edge Cases
$$f(x) = 0.3 \\cdot N(0, 1) + 0.7 \\cdot N(5, 1)$$]@

This mixture has two modes near $0$ and $5$, weighted by the mixture coefficients.

The global mode (highest peak) sits at $5$ since it receives more weight ($0.7$ vs $0.3$).

Real data often exhibits multimodality when samples come from multiple subpopulations.

## Distributions with Undefined or Problematic Modes

**Cauchy distribution**: Has a well-defined mode at the location parameter, but the [mean](!/probability/expected-value) doesn't exist (infinite [variance](!/probability/variance)).

Mode behaves normally while other measures fail.

**Heavy-tailed distributions**: May have modes but extreme tail behavior dominates the [mean](!/probability/expected-value).

The mode provides a more stable central measure than the mean in such cases.

## Discrete Distributions with Interval Modes

For some discrete distributions, multiple consecutive values may satisfy the mode criterion when probabilities cluster without a single clear maximum.

[Discrete uniform](!/probability/distributions/discrete/uniform) represents the extreme case—entire support forms the mode set.

Less extreme: distributions with nearly flat probability across several adjacent values create ambiguous mode identification.

## When Mode Analysis Fails

**Data with no clear structure**: If observations scatter uniformly with no concentration points, mode identification becomes meaningless.

**Continuous distributions approximated by discrete samples**: Estimated modes depend heavily on bin width and placement choices.

**Sparse data**: Small samples may show spurious modes that disappear with more observations.

The mode works best when probability genuinely concentrates at identifiable peaks rather than spreading evenly or randomly.
  `,
  before: ``,
  after: ``,
  link: '',
},
  notation: {
  title: `Mode Notation`,
  lead: `Like the [median](!/probability/median#12), the mode never earned one settled symbol — but it did earn an operator all its own: the mark that asks not how high the peak is, but where it stands. This section fixes the operator spellings, the arg max that defines them, and the set braces that appear when the peak is shared. All catalogued among the [probability symbols](!/math-symbols/probability).`,
  inherited: `$P(\\cdot)$ and $P(X = k)$ come from the [probability function](!/probability/probability-function#notation) and [random variable notation](!/probability/random-variables#notation); the density $f$ from the [probability function](!/probability/probability-function#notation)'s mass/density split; the mean's $\\mu$ and $E[X]$ from [expected value notation](!/probability/expected-value#notation).`,
  entries: [
    {
      id:'mode-operator',
      tex:`$\\operatorname{mode}(X)$, $\\operatorname{Mo}(X)$, $M_o$`,
      read:`the mode of X`,
      means:`The operator spelling written out or abbreviated, and the letter form $M_o$ with a subscript "o" — the letter variant travels poorly, since $M$ already works as a maximum, a bound and a matrix elsewhere. Like the [median](!/probability/median#12), the mode has **no universally adopted symbol**; sources define their own, and careful reading starts by checking which convention is in force.`,
      cases:`The sample/population split hats the letter: $\\hat{M}_o$ for the mode observed in data against $M_o$ for the distribution's own — the estimate hat of the [two-hats convention](!/linear-algebra/vectors/magnitude#notation), the same story $\\bar{x}$ tells against the [population mean](!/probability/expected-value#notation).`,
      confusedWith:`$M$ at its other jobs. In the same text $M$ may be a supremum bound or a moment cap; only the subscript "o" — and often only the surrounding sentence — marks the mode.`,
    },
    {
      id:'arg-max',
      tex:`$\\operatorname{mode}(X) = \\arg\\max_x f(x)$`,
      read:`the argument that maximizes f — the location of the peak, not its height`,
      means:`$\\max f$ returns how high the peak is; $\\arg\\max f$ returns **where it stands** — the mode is the second kind of answer. The underscript names the variable being searched; discrete distributions swap the density for the mass, $\\arg\\max_k P(X = k)$.`,
      cases:`The same operator runs Bayesian statistics: the [posterior](!/probability/bayes-theorem#notation)'s mode is the MAP estimate, $\\hat{\\theta} = \\arg\\max_\\theta \\pi(\\theta \\mid x)$ — one notation serving both a descriptive statistic and an estimation principle.`,
      confusedWith:`$\\max$ itself. Reading $\\arg\\max_x f(x)$ as the maximum value swaps a location on the $x$-axis for a height on the $y$-axis — the two agree in neither units nor meaning, and the "arg" prefix is the only mark separating them.`,
    },
    {
      id:'set-valued-mode',
      tex:`$\\operatorname{mode}(X) = \\{k_1, \\ldots, k_m\\}$`,
      read:`the modes of X — plural, as a set`,
      means:`When several values tie for the highest probability, the operator returns a set: braces signal that "the" mode is not unique. Prose carries the same information as vocabulary — unimodal, bimodal, multimodal — where formulas use the braces.`,
      cases:`A uniform distribution is the degenerate extreme: every value ties, and the set-valued answer becomes the whole support — which is why "the mode" is only quoted for distributions with an actual peak; the [mean and median](!/probability/median#12) never need this escape hatch, since averaging and halving always produce one number.`,
      confusedWith:`A flat top versus modes that are many. A flat top (every value tied) and a shared peak (several values stand out equally) both mean no unique mode, but only the second singles out a few values — on uniform data every value is a mode, so the set says nothing about where values concentrate.`,
    },
  ],
  symbolsHref: `/math-symbols/probability`,
  symbolsLabel: `All probability symbols`,
  parentHref: `/probability`,
  parentLabel: `Probability`,
  before: ``,
  after: ``,
  link: '',
},
  formulaSummary: {
    title: `Formula Summary`,
    content: `This summary collects the formulas of the page on ten cards. Each card gives the name of the formula, the formula and a sentence on what it means with a link to its section, and where a condition applies, a badge states it.

The first four cards locate the mode: the most probable value of a discrete variable, the peak of a density, the calculus test for that peak, and the shortcut for the binomial. The mixture card shows how several peaks arise. Two cards order the mode, median and mean under right and left skew, and the last three cover linear and monotonic transformations and the failure of additivity.`,
    before: ``,
    after: `The mode is a location, not a height: report the value where the probability or density peaks, never the peak itself. On a restricted support check the end points too, and when two values tie, both are modes.`,
    link: '',
  },
  obj12: {
  title: `Common Mistakes`,
  content: `
Several recurring errors appear when working with the mode.

## Confusing Mode with Mean or Median

The three measures are fundamentally different:

Mode = peak location

[Mean](!/probability/expected-value) = balance point

[Median](!/probability/median) = 50th percentile

Using "mode" when you mean "average" is incorrect. The mode identifies the most likely value, not the typical value in the sense of central balance.

## Assuming the Mode Always Exists and is Unique

[Uniform distributions](!/probability/distributions/discrete/uniform) have no unique mode—every value qualifies equally.

Bimodal distributions have two modes.

Some distributions have modes at multiple points.

Never assume exactly one mode without checking the probability function.

## Thinking Mode Must Be "Central"

The mode can sit at distribution boundaries or far from the [mean](!/probability/expected-value).

[Exponential distributions](!/probability/distributions/continuous/exponential) have mode at zero while the mean sits at $\\frac{1}{\\lambda}$—potentially far apart.

Skewed distributions place the mode away from the center of mass.

The mode tracks the peak, which need not align with centrality measures.

## Using Mode for Continuous Data Without Clear Peaks

When continuous data shows no distinct concentration points, estimating a mode becomes arbitrary and depends on binning choices.

Smooth, flat densities yield meaningless modes—there's no genuine peak to identify.

Reserve mode analysis for data with genuine multimodality or clear probability concentration.

## Forgetting to Check Boundary Values

When finding the mode of [continuous distributions](!/probability/distributions/continuous) through calculus, always evaluate the [PDF](!/probability/probability-function/pdf) at boundary points.

Setting $f'(x) = 0$ finds interior critical points but misses boundary maxima.

[Exponential](!/probability/distributions/continuous/exponential) and some Beta distributions have modes at support edges, not interior points.

## Confusing High Probability with High Density

For [continuous distributions](!/probability/distributions/continuous), the [PDF](!/probability/probability-function/pdf) value $f(x)$ is not a probability—it's a density that must be integrated.

A PDF can exceed $1$ (like [uniform](!/probability/distributions/continuous/uniform) on $[0, 0.5]$ with $f(x) = 2$) without violating probability rules.

The mode is still the maximum of $f(x)$, even when $f(x) > 1$.

## Assuming Mode + Median + Mean Always Have Fixed Order

The relationship mode < [median](!/probability/median) < [mean](!/probability/expected-value) typically holds for right-skewed distributions.

Symmetric unimodal distributions have all three equal.

Left-skewed distributions reverse the inequality.

Never apply the inequality blindly without checking skewness direction.

## Treating Sample Mode as Population Mode

The mode observed in finite data may not reflect the true population mode, especially with small samples or continuous data.

Sampling variability affects mode estimation more than [mean](!/probability/expected-value) or [median](!/probability/median) estimation.

Large samples and clear probability peaks increase reliability.

## Ignoring Mode When It's the Right Measure

For categorical data (colors, types, categories), mode is often the only meaningful central tendency measure.

Calculating a [mean](!/probability/expected-value) of {red, blue, green} makes no sense—report the mode instead.

Similarly, multimodal data demands mode analysis rather than forcing a single-value summary.

**Using the Beta mode formula outside its range**

The formula $\\frac{\\alpha - 1}{\\alpha + \\beta - 2}$ is applied to a Beta distribution without checking that both parameters exceed $1$.

Wrong working, for $\\alpha = \\beta = 0.5$:
$$\\text{mode} = \\frac{0.5 - 1}{0.5 + 0.5 - 2} = \\frac{-0.5}{-1} = 0.5$$

Right working: with $\\alpha, \\beta < 1$ the density $f(x) = \\frac{1}{\\pi\\sqrt{x(1-x)}}$ is U-shaped. At $x = 0.5$ it takes its smallest value, $f(0.5) = \\frac{2}{\\pi} \\approx 0.64$, and it grows without bound toward both ends, so the modes are at the boundaries $0$ and $1$.

Why it happens: the formula comes from solving $f'(x) = 0$, and for $\\alpha, \\beta < 1$ that equation still has a solution inside $(0, 1)$. That point is the bottom of the U, not a peak, and the formula cannot tell the two apart.

How to check: compare the density at the candidate with its value near an end. Here $f(0.5) \\approx 0.64$, while $f(0.01) = \\frac{1}{\\pi\\sqrt{0.0099}} \\approx 3.2$, so $0.5$ cannot be the highest point.

**Reporting the peak height instead of its location**

The largest probability in the PMF is found correctly, but that probability is given as the mode instead of the value where it occurs.

Wrong working, for the binomial with $n = 10$, $p = 0.3$:
$$\\max_k P(X = k) = P(X = 3) \\approx 0.267 \\implies \\text{mode} = 0.267$$

Right working: the mode is the argument of the maximum, not the maximum itself.
$$\\text{mode} = \\arg\\max_k P(X = k) = 3$$

Why it happens: the search in Step 3 runs over the probabilities, so the last number written down is a probability. The definition asks for the $k$ that produced it.

How to check: the mode must be a value the variable can take. Here $X$ counts successes, a whole number from $0$ to $10$, so $0.267$ cannot be its mode.
  `,
  before: ``,
  after: ``,
  link: '',
},
  obj13: {
  title: `Related Concepts`,
  content: `
The mode connects to numerous other probability and statistics concepts.

## Other Measures of Central Tendency

[Mean (Expected Value)](!/probability/expected-value): The probability-weighted average of all values. Balances the distribution.

[Median](!/probability/median): The 50th percentile that splits probability in half. Robust to outliers.

These three measures work together to characterize where distributions center and how they're shaped.

## Measures of Dispersion

[Variance](!/probability/variance): Quantifies spread around the mean. High variance means values scatter widely.

[Standard Deviation](!/probability/variance): Square root of variance, measured in original units.

The mode reveals concentration points while variance reveals spread. Both are needed for complete distribution description.

## Skewness

Skewness measures asymmetry. The relative positions of mode, median, and mean directly indicate skewness direction:

Right skew: mode < median < mean

Left skew: mean < median < mode

Symmetric unimodal: mode = median = mean

## Distribution Shape

[Unimodal, bimodal, multimodal](!/probability/mode#4): Classifications based on the number of modes.

Kurtosis: Measures tail heaviness and peak sharpness, complementing mode analysis.

## Probability Functions

[Probability Mass Function (PMF)](!/probability/probability-function/pmf): For discrete distributions, the mode is where PMF maximizes.

[Probability Density Function (PDF)](!/probability/probability-function/pdf): For continuous distributions, the mode is where PDF maximizes.

[Cumulative Distribution Function (CDF)](!/probability/cdf): Related through differentiation/summation but doesn't directly reveal the mode.

## Specific Distribution Families

[Discrete Distributions](!/probability/distributions/discrete): Binomial, Geometric, Poisson, and others each have characteristic mode behaviors.

[Continuous Distributions](!/probability/distributions/continuous): Normal, Exponential, Beta, and others show diverse mode patterns.

Understanding distribution-specific modes helps identify which model fits observed data.

## Percentiles and Quantiles

The mode can be thought of as a special type of location measure, distinct from percentiles.

The median is the 50th percentile; the mode is the maximum probability point.

Percentiles divide probability by cumulative area; the mode identifies peak density.

## Maximum Likelihood Estimation

In statistics, the mode of the likelihood function identifies the maximum likelihood estimate (MLE) of parameters.

The concept of "finding the maximum" carries over from mode identification to parameter estimation.

## Mixture Models

[Mixture distributions](!/probability/distributions) create multiple modes by combining component distributions.

Each component contributes a potential mode, producing bimodal or multimodal patterns.

Identifying modes helps decompose mixtures into constituent parts.

## Visual Representations

Histograms and bar charts reveal modes as tallest bars.

Density curves show modes as peaks.

Box plots don't display modes directly but show median and quartiles for comparison.

## Optimization Theory

Finding the mode is a maximization problem: $\\arg\\max f(x)$.

[Calculus](!/calculus) provides tools (derivatives, critical points) for continuous cases.

Numerical optimization methods handle complex cases without closed forms.
  `,
  before: ``,
  after: ``,
  link: '',
},
  summary: {
    title: `Mode at a Glance`,
    content: `The page has taken the mode from its core definition through its discrete and continuous cases, modality classifications, comparison with mean and median, mathematical properties, finding procedures, common distribution formulas, and pitfalls. The table below collects the essentials into a single reference card, pairing each aspect of the mode with its concise statement and a concrete formula or example.`,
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
  title: "The Most Likely Value",
  content: `
In a probability distribution, not all values are equally representative. Some outcomes occur more frequently—or are more strongly concentrated—than others.

This page introduces the mode as a measure that identifies the value (or values) at which a distribution is most concentrated. It explains how the notion of "most likely" depends on the type of distribution and how the mode captures local concentration rather than balance or averaging.


`
}

// FAQ pass: all five originals named their own h2 — Definition and Concept,
// Mode Mean and Median Compared, Multiple Modes (Modality), How to Find the
// Mode, Properties of the Mode. Note the median page keeps its multiple-
// medians question because its heading reads only "Special Cases and Edge
// Cases"; here "Multiple Modes (Modality)" names it outright, so it goes.
// Replaced with the arg max distinction and the degenerate-peak case.
// FAQ pass 2026-10-31: kept all four. Added when a two-group mixture has two
// peaks (fact box under "Multiple Modes") and the mean sitting in the dip
// (the bimodal-mixture figure caption), both in the modality section, and
// the mode of a transformed continuous variable (one paragraph under the
// monotonic-transformation property).
const faqQuestions = {
  obj1: {
    question: "What is the difference between max and arg max?",
    answer: "max f returns how high the peak is; arg max f returns where it stands. The mode is the second kind of answer — a location on the x-axis, not a height on the y-axis. The two agree in neither units nor meaning, and the “arg” prefix is the only mark separating them.",
    sectionId: "11"
  },
  obj2: {
    question: "Does a uniform distribution have a mode?",
    answer: "Every value is a mode, so there is no unique mode. Every value ties for the highest probability, so the set-valued answer becomes the entire support — a flat top, every value tied, rather than a few separate peaks. Those two cases of no unique mode differ: a shared peak singles out a few values, a flat top does not.",
    sectionId: "11"
  },
  obj3: {
    question: "What does M_o mean, and why the subscript?",
    answer: "M_o is one of the letter spellings for the mode, and the subscript “o” is doing necessary work: M alone is already busy as a maximum, a bound, a moment cap or a matrix. Only the subscript — and often only the surrounding sentence — identifies it as the mode. A hat marks the sample version against the distribution's own.",
    sectionId: "11"
  },
  obj4: {
    question: "What is a MAP estimate?",
    answer: "The mode of a posterior distribution. MAP stands for maximum a posteriori: once [Bayes' theorem](!/probability/bayes-theorem#notation) produces a posterior over a parameter, the MAP estimate is the parameter value where that posterior peaks. It is arg max applied to a posterior rather than to a density, so one notation serves both a descriptive statistic and an estimation principle.",
    sectionId: "11"
  },
  obj5: {
    question: "Does mixing two groups always give two modes?",
    answer: "No. An equal mix of two normal curves with the same spread $\\sigma$ dips in the middle only when their means are more than $2\\sigma$ apart; closer than that, the two humps merge into one peak. Adult heights are the standard example: men and women pooled together give a single hump, because the gap between their average heights is smaller than twice the spread within each group.",
    sectionId: "4"
  },
  obj6: {
    question: "Can the mean be one of the least likely values?",
    answer: "Yes, in a distribution with two peaks. Mix normals centred at $-2$ and $2$, each with $\\sigma = 1$, half and half: the modes are near $-2$ and $2$, and the mean is $0$, exactly between them. But $0$ sits in the dip, where the density is about a quarter of the peak height. The balance point of the distribution is a value it rarely produces.",
    sectionId: "4"
  },
  obj7: {
    question: "Does the mode move with the variable when you transform it?",
    answer: "For a discrete variable and a one-to-one $g$, yes: $g$ only relabels the values, so the mode becomes $g$ of the old mode. For a continuous variable it fails in general, because the density of $g(X)$ picks up a stretching factor that can move the peak. If $X$ has density $2x$ on $[0, 1]$, its mode is $1$, yet $X^2$ is uniform on $[0, 1]$. Only linear maps $aX + b$ always carry the mode along.",
    sectionId: "6"
  }
}

const schemas = {
  learningResource: {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "name": "Mode in Probability",
    "description": "Learn how mode identifies peak probability concentration in distributions. Understand mode for discrete and continuous cases, multiple modes, and comparison with mean and median.",
    "url": "https://www.learnmathclass.com/probability/mode",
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
      "name": "Mode"
    },
    "teaches": [
      "How mode identifies peak probability concentration",
      "Finding mode in discrete and continuous distributions",
      "Difference between mode, mean, and median",
      "Understanding unimodal, bimodal, and multimodal distributions",
      "Mode properties and transformation behavior",
      "Mode formulas for common probability distributions"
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
        "name": "Probability",
        "item": "https://www.learnmathclass.com/probability"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Mode in Probability",
        "item": "https://www.learnmathclass.com/probability/mode"
      }
    ]
  }
}





  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const moN = (x, m) => Math.exp(-((x - m) ** 2) / 2) / Math.sqrt(2 * Math.PI);
  const moMix = (x) => 0.5 * moN(x, -2) + 0.5 * moN(x, 2);
  const fpModeMixture = { kind: 'pieces', svgTitle: 'Equal mixture of normals centred at -2 and 2 with standard deviation 1: two peaks near -2 and 2, the mean 0 sits in the dip between them', xRange: [-5, 5], yRange: [0, 0.3], xStep: 1, yStep: 1, xLetter: 'x', yLetter: 'f(x)',
    pieces: [{ fn: moMix, from: -5, to: 5, ends: [null, null], color: 'f' },
      { fn: (x) => 0.5 * moN(x, -2), from: -5, to: -5, ends: [null, null], color: 'g', ghost: [[-5, 5]] },
      { fn: (x) => 0.5 * moN(x, 2), from: 5, to: 5, ends: [null, null], color: 'g', ghost: [[-5, 5]] }],
    vlines: [{ x: 0, label: '' }],
    points: [{ x: -1.998, y: moMix(-1.998), label: 'mode ≈ −2', pos: 'nw' }, { x: 1.998, y: moMix(1.998), label: 'mode ≈ 2', pos: 'ne' }],
    notes: [{ x: 0, y: 0.285, text: 'mean 0: in the dip', pos: 'e', color: 'g' }, { x: -4.9, y: 0.285, text: '½ N(−2, 1) + ½ N(2, 1)', pos: 'e' }, { x: 3.1, y: 0.2, text: 'dashed: each half', pos: 'e', color: 'g' }],
    caption: 'Bimodal: two peaks, and the mean between them is rare' };
  const conceptIntroFigures = {
    shoeTable: ciShoeTable,
  };

  const demoUnits = {
    u_2_0: demoUnitFrame({
      svg: discretePmfDiagrams.poisson,
      caption: 'Poisson PMF, lambda = 3: two bars tie for the peak',
      text: 'The mode of a discrete distribution is the value under the tallest bar; for the Poisson family with an integer lambda the bars at lambda minus 1 and lambda are equally tall, so the distribution has two modes, 2 and 3. Change lambda to a non-integer and the tie breaks. Watch the peak move on the',
      href: '/probability/visual-tools/probability-function/discrete',
      linkText: 'PMF visualizer',
    }),
    u_3_1: demoUnitFrame({
      svg: continuousPdfDiagrams['exponential-pdf'],
      caption: 'Exponential density, lambda = 1: the peak sits at zero',
      text: 'The mode of a continuous distribution is where the density is highest; the exponential density starts at its maximum and only decreases, so its mode is 0, far from its mean of 1 and its median of about 0.69. A symmetric density would put all three together. Compare with the normal and uniform densities on the',
      href: '/probability/visual-tools/probability-function/continuous',
      linkText: 'PDF visualizer',
    }),
    modeMixture: demoUnitFrame({
      svg: renderFunctionPlotV4(fpModeMixture),
      caption: 'A bimodal mixture',
      text: 'Half the probability comes from a normal centred at &#8722;2 and half from one centred at 2, both with standard deviation 1 (dashed curves). Their sum, the solid curve, has two peaks, at about &#8722;2 and 2: two modes. The mean is 0, exactly between them, but 0 sits in the dip, where the density is about a quarter of the peak height: the average value is one of the less likely ones.',
    }),
  };

  // Formula Summary 2026-11-07: the page's own formulas.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    items: [
      { name: 'Discrete mode', formula: '$\\text{mode} = \\arg\\max_k P(X = k)$', restriction: 'ties give several modes',
        text: 'The value with the highest probability in the support, from [mode for discrete distributions](!#2).' },
      { name: 'Continuous mode', formula: '$\\text{mode} = \\arg\\max_x f(x)$',
        text: 'The peak of the density, not a point of highest probability, which is always zero for a continuous variable ([mode for continuous distributions](!#3)).' },
      { name: 'Finding a continuous mode', formula: "$f'(x) = 0, \\quad f''(x) < 0$", restriction: 'also check the ends of a restricted support',
        text: 'Critical points of the density with a negative second derivative are peaks, as [how to find the mode](!#7) shows step by step.' },
      { name: 'Binomial shortcut', formula: '$\\text{mode} = \\lfloor (n+1)p \\rfloor$', restriction: 'when $(n+1)p$ is a whole number, two modes',
        text: 'One of the closed forms in [how to find the mode](!#7), next to $\\lfloor \\lambda \\rfloor$ for the Poisson and $1$ for the geometric.' },
      { name: 'Mixture', formula: '$f(x) = w_1 f_1(x) + w_2 f_2(x)$', restriction: 'components far enough apart',
        text: 'Mixing two distributions gives peaks at the modes of the components, as [multiple modes](!#4) explains.' },
      { name: 'Right skew', formula: '$\\text{mode} < \\text{median} < \\text{mean}$',
        text: 'The mode stays at the peak while the tail of large values drags the mean right ([mode, mean and median compared](!#5)).' },
      { name: 'Left skew', formula: '$\\text{mean} < \\text{median} < \\text{mode}$',
        text: 'The same three centres in reverse order, from [the comparison](!#5).' },
      { name: 'Linear transformation', formula: '$\\text{mode}(Y) = a \\cdot \\text{mode}(X) + b$', restriction: '$Y = aX + b$ with $a \\neq 0$',
        text: 'The peak moves with the data when it is scaled and shifted, one of the [properties of the mode](!#6).' },
      { name: 'Monotonic transformation', formula: '$\\text{mode}(g(X)) = g(\\text{mode}(X))$', restriction: 'discrete $X$, strictly monotonic $g$',
        text: 'A one-to-one $g$ only relabels the values, so the most likely value moves to its image ([properties](!#6)).' },
      { name: 'No additivity', formula: '$\\text{mode}(X + Y) \\neq \\text{mode}(X) + \\text{mode}(Y)$',
        text: 'The peak of a sum is not the sum of the peaks, even for independent variables ([properties of the mode](!#6)).' },
    ],
  };

  // SpecialCases 2026-11-09: "When the peak is not a single point" (boundary), from the page's own text.
  const specialCasesData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    general: { label: 'General', text: '$\\operatorname{mode}(X) = \\arg\\max_x f(x)$' },
    cases: [
      { when: 'All values equally likely', tag: 'no unique mode', rule: 'Every value is a mode', examples: 'discrete uniform on $\\{1, 2, 3, 4, 5\\}$: all five; continuous uniform on $[0, 10]$: every point',
        why: 'No single peak exists: probability spreads completely flat.' },
      { when: '$X = c$ with probability $1$', tag: 'degenerate', rule: 'Mode $= c$', examples: 'a constant distribution',
        why: 'Trivially, though this hardly constitutes a meaningful peak.' },
      { when: 'Peak at the edge of the support', tag: 'boundary mode', tone: 'warn', rule: 'Exponential: mode $= 0$', examples: 'Beta with $\\alpha < 1$ or $\\beta < 1$: modes at $0$ or $1$; Weibull with $k < 1$: mode $= 0$',
        why: 'The PDF decreases monotonically from this boundary maximum.',
        more: 'When both Beta parameters fall below $1$, the distribution becomes U-shaped with modes at both boundaries (bimodal). Boundary modes indicate strong concentration near the support edge: probability piles up against the constraint.' },
      { when: 'Binomial, $(n+1)p$ an integer', tag: 'two modes', tone: 'warn', rule: 'Two adjacent values share the maximum probability', examples: '$n = 5, p = 0.5$: modes at $k = 2$ and $k = 3$',
        why: 'The discrete nature of the distribution, combined with this parameter value, creates an exact probability tie.' },
      { when: 'Poisson, $\\lambda$ an integer', tag: 'two modes', tone: 'warn', rule: 'Both $\\lambda - 1$ and $\\lambda$ are modes', examples: '$\\lambda = 4$: modes at $k = 3$ and $k = 4$',
        why: 'The discrete nature of the distribution, combined with this parameter value, creates an exact probability tie.' },
    ],
  };

  // Procedure rollout 2026-11-14: Finding the mode of a discrete distribution (obj7).
  const findModeSteps = {
    worked: {
      stepLabel: 'Step',
      exampleLabel: 'Binomial with $n = 10$, $p = 0.3$',
      rows: [
        { step: 'List all values in the support', example: '$k = 0, 1, 2, \\ldots, 10$' },
        { step: 'Evaluate the PMF at each value', example: '$P(X = k)$ for every $k$' },
        { step: 'Identify the maximum', stepSub: 'The mode is the value, not the probability', example: 'largest at $k = 3$, about $0.267$: mode $= 3$' },
      ],
    },
  };

   return {
      props:{
        pageTheorems,
    findModeSteps,
    specialCasesData,
    formulaSummaryData,
    demoUnits,
    conceptIntroFigures,
         sectionsContent,
         introContent,
         centralTendencyComparisonData,
         modalityTable,
         propertiesTable,
         distributionsTable,
         mistakesTable,
         summaryTable,
         faqQuestions,
         schemas,
          seoData: {
        title: "Mode: Peak Probability Concentration | Learn Math Class",
        description: "Learn how mode identifies peak probability concentration in distributions. Understand mode for discrete and continuous cases, multiple modes, and comparison with mean and median.",
        keywords: keyWords.join(", "),
        url: "/probability/mode",
         name: "Mode in Probability"
      },
        
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function ModePage({ pageTheorems,  findModeSteps, specialCasesData, formulaSummaryData,
  seoData,
  sectionsContent,
  introContent,
  centralTendencyComparisonData,
  modalityTable,
  propertiesTable,
  distributionsTable,
  mistakesTable,
  summaryTable,
  faqQuestions,
  schemas, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template A (definition last).
  const conceptIntro = {
    beats: [
      {
        id: 'intuition',
        lead: `A shoe shop has to decide which size to stock most of.`,
        content: [
          `The average size sold is no help if it comes out at a size no shoe is made in. What the shop needs is the size customers ask for most often.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Of 60 pairs sold last month, size 40 sold most — 20 pairs, a third of all sales.`,
        content: [
          ciTable('shoeTable'),
          `The mean size is $\\frac{2409}{60} = 40.15$, which no shoe comes in. The most common size, $40$, is an actual size on the shelf.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Turned into probabilities, the answer is the value with the largest probability — the tallest bar.`,
        content: [
          `A customer picked at random wants size $40$ with probability $\\frac{1}{3}$, more than any other size. Picking out the most probable value works the same way for any distribution, with bars for a discrete one and the highest point of the curve for a continuous one.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **mode** of a distribution is the value with the highest probability (largest PMF) or, for a continuous distribution, the highest density (largest PDF).`,
        formula: [
          `The **mode** identifies where probability concentrates most heavily in a distribution. It's the value (or values) with the highest likelihood of occurring.

## What is the Mode?

For any probability distribution, the mode is the point where the probability function reaches its maximum:

• **Discrete distributions**: The value $k$ where the [PMF](!/probability/probability-function/pmf) $P(X = k)$ is largest
• **Continuous distributions**: The value $x$ where the [PDF](!/probability/probability-function/pdf) $f(x)$ is largest

If you observe a single random draw from the distribution, the mode tells you which outcome has the best chance of appearing.`,
        ],
        footer: `So the mode of the shoe-size distribution is $40$, with probability $\\frac{1}{3}$.`,
      },
      {
        id: 'kind',
        lead: `The mode is one of three measures of the centre — and the only one that still works for categories.`,
        content: [
          `## Mode as a Measure of Central Tendency

The mode is one of three primary measures describing where a distribution centers, alongside the [mean](!/probability/expected-value) and [median](!/probability/median).

Unlike the mean, which balances all values through weighted averaging, or the median, which splits probability in half, the mode simply highlights where probability peaks. It reveals nothing about spread or tail behavior—only where the distribution concentrates most.`,
          `## Why the Mode Matters

The mode provides immediate intuition about a distribution's shape:

• **Where is the peak?** The mode shows the most probable outcome
• **How many peaks exist?** Multiple modes reveal complex structure
• **Is probability spread evenly?** No clear mode suggests uniform distribution

For categorical data (eye color, product preference, defect type), the mode is often the only meaningful measure of central tendency since mean and median require numerical values.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The mode need not be unique, and it need not sit anywhere near the mean.`,
        content: [
          `## Mode vs Other Measures

The mode behaves differently from mean and median:

• **Independence from tail behavior**: Extreme values don't affect the mode
• **May not be unique**: Distributions can have multiple modes or none at all
• **Location need not be central**: The mode can sit at boundaries or far from the mean
• **Simplest to identify visually**: Just find the tallest bar or highest point on the curve

The mode complements mean and median by revealing where probability actually concentrates, regardless of how the distribution spreads elsewhere.`,
          `Distributions with two or more peaks are the subject of [multiple modes](!/probability/mode#4).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers the mode for discrete and continuous distributions, multiple modes, and how the mode relates to the other measures of the centre.`,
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
                  <div key={'unit-u_2_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_2_0 }} />,
          `Continuous distributions replace the tallest bar by the highest point of a curve.`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
                  <div key={'unit-u_3_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_3_1 }} />,
          `Distributions with several peaks are classified next.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-mode-multiple-modes-modality-matrix'}
            id="mode-multiple-modes-modality-matrix"
            title="Multiple Modes (Modality)"
            source="/probability/mode"
            related={false}
          >
            <FeatureMatrix data={fm_modalityTable} />
          </DiagramFrame>,
                  <div key={'unit-modeMixture'} dangerouslySetInnerHTML={{ __html: demoUnits.modeMixture }} />,
            `Move the two centres closer than 2 standard deviations apart and the dip disappears: one mode.`,
        ]
    },
    {
        id:'5',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
            <div key={'comparison'} style={{width:'80%',margin:'auto'}}>
           <GenericTable  tableData={centralTendencyComparisonData} theme='lightBlue'
          cellFontSize={'16px'}
          headerFontSize={'18px'}/>,
          </div>,
          sectionsContent.obj5.after,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
          <Theorem key={'thm-mode-linear-transform'} id="mode-linear-transform" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj6.contentAfterRule1,
          <DiagramFrame
            key={'property-sheet-mode-properties'}
            id="mode-properties"
            title="Properties of the Mode"
            source="/probability/mode"
            related={false}
          >
            <PropertySheet data={modePropertySheet} variant="sheet" />
          </DiagramFrame>,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
          <DiagramFrame
            key={'obj7-procedure'}
            id="find-mode-discrete-steps"
            title="Finding the mode of a discrete distribution"
            source="/probability/mode"
            before={"The three steps on the binomial example of this section. Press Next to carry out one step at a time."}
          >
            <ProcedureV2 data={findModeSteps} variant="worked" />
          </DiagramFrame>,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to find the median and mode of a distribution](!/probability/random-variables/methods/median-mode) →@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <DiagramFrame
            key={'feature-matrix-mode-mode-common-distributions-matrix'}
            id="mode-mode-common-distributions-matrix"
            title="Mode for Common Distributions"
            source="/probability/mode"
            related={false}
          >
            <FeatureMatrix data={fm_distributionsTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
          <DiagramFrame
            key={'special-cases-mode-peak-edge-cases'}
            id="mode-peak-edge-cases"
            title="When the peak is not a single point"
            source="/probability/mode"
            related={false}
            before={"One row per kind of distribution where the mode is not one peak inside the support; click the boundary row for more."}
            after={"In every row the mode is still the value where the probability peaks; what changes is how many values reach the peak and where they sit."}
          >
            <SpecialCases data={specialCasesData} variant="boundary" />
          </DiagramFrame>,
          sectionsContent.obj10.afterCases,
        ]
    },
    {
        id:'11',
        title:sectionsContent.notation.title,
        link:'',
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
            sheet={probSpreadNotationSheet}
            current={'/probability/mode'}
          />,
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
            id="probability-mode-formula-summary"
            title="Mode formulas"
            source="/probability/mode"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.formulaSummary.after}
          >
            <FormulaSheet data={formulaSummaryData} variant="tiles" />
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
            key={'feature-matrix-mode-common-mistakes-matrix'}
            id="mode-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/mode"
            related={false}
          >
            <FeatureMatrix data={fm_mistakesTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'13',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <DiagramFrame
            key={'concept-map-mode-related-concepts'}
            id="mode-related-concepts"
            title="Related Concepts"
            source="/probability/mode"
            related={false}
          >
            <ConceptMap data={cm_modeRelated} variant="hub" />
          </DiagramFrame>,
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:sectionsContent.summary.link,
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'feature-matrix-mode-mode-at-glance-matrix'}
            id="mode-mode-at-glance-matrix"
            title="Mode at a Glance"
            source="/probability/mode"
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
        title:`Mode FAQ`,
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Mode</h1>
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