

import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../../pages/pages.css'
import Head from 'next/head'
import GenericMultiComponentFrame from '@/app/components/GenericMulticomponentFrame'
import ConditionalProbabilityTable2 from '@/app/components/probability/conditional-probability-demo/ConditionalProbabilityTable2'
import ConditionalProbabilityTable2x3 from '@/app/components/probability/conditional-probability-demo/ConditionalProbabilityTable2x3'
import ConditionalProbabilityTable2x4 from '@/app/components/probability/conditional-probability-demo/ConditionalProbabilityTable2x4'
import ConditionalProbabilityTable3x3 from '@/app/components/probability/conditional-probability-demo/ConditionalProbabilityTable3x3'
import explanations2x3 from '@/app/components/probability/conditional-probability-demo/2x3explanations'
import explanations2x4 from '@/app/components/probability/conditional-probability-demo/2x4explanations'
import explanations3x3 from '@/app/components/probability/conditional-probability-demo/3x3explanations'
import explanations2x2 from '@/app/components/probability/conditional-probability-demo/2x2explanations'
import contingencyTableDiagrams from '@/app/components/probability/conditional-probability-demo/contingencyTableDiagrams'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'


// Surfaced on the /probability hub via buildSectionData extraction
// (card icon + description). Do not use apostrophes in comments here.
const hubMeta = {
  svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="18" width="18" height="14" fill="#85B7EB" fill-opacity="0.45" stroke="#185FA5" stroke-width="0.9"/><rect x="32" y="18" width="18" height="14" fill="#85B7EB" fill-opacity="0.45" stroke="#185FA5" stroke-width="0.9"/><rect x="50" y="18" width="18" height="14" fill="#C0DD97" fill-opacity="0.55" stroke="#3B6D11" stroke-width="1"/><rect x="14" y="32" width="18" height="14" fill="#85B7EB" fill-opacity="0.45" stroke="#185FA5" stroke-width="0.9"/><rect x="32" y="32" width="18" height="14" fill="#85B7EB" fill-opacity="0.45" stroke="#185FA5" stroke-width="0.9"/><rect x="50" y="32" width="18" height="14" fill="#C0DD97" fill-opacity="0.55" stroke="#3B6D11" stroke-width="1"/><rect x="14" y="46" width="18" height="14" fill="#C0DD97" fill-opacity="0.55" stroke="#3B6D11" stroke-width="1"/><rect x="32" y="46" width="18" height="14" fill="#C0DD97" fill-opacity="0.55" stroke="#3B6D11" stroke-width="1"/><rect x="50" y="46" width="18" height="14" fill="#FAC775" fill-opacity="0.9" stroke="#854F0B" stroke-width="1.3"/><text x="59" y="56" font-family="Georgia,serif" font-size="7" fill="#412402" text-anchor="middle">1.0</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#C0DD97" text-anchor="middle" font-style="italic">joint &#183; marginal</text></svg>`,
}

export async function getStaticProps(){

  const keyWords = [
    'contingency table',
    'contingency table calculator',
    'joint probability table',
    'marginal probability',
    'conditional probability table',
    'P(A|B) calculator',
    '2x2 probability table',
    'two-way probability table',
    'probability cross tabulation',
    'interactive contingency table',
    'joint distribution table',
    'conditional probability visualization',
    'Bayes theorem table',
    'probability matrix',
    'marginal distribution'
  ]

//   const sectionsContent = {

//     obj1: {
//       title: `Getting Started with Contingency Tables`,
//       content: `This interactive tool provides four different contingency table sizes to explore probability relationships between two categorical variables. Use the tabs at the top to switch between 2×2, 2×3, 2×4, and 3×3 configurations.

// Each table displays three types of probability information simultaneously. The main grid shows **joint probabilities** in the interior cells, representing P(A ∩ B) for each combination of outcomes. The row and column totals display **marginal probabilities**, showing P(A) and P(B) individually. The surrounding panels show **conditional probability** distributions calculated from the joint and marginal values.

// The layout follows a consistent pattern across all table sizes. On the left side, you see the joint probability table with clickable cells. On the right side, conditional probability panels show how probability distributes when you condition on different events. Click any cell or conditional row to highlight the mathematical relationship between joint and conditional probabilities.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj2: {
//       title: `Using the 2×2 Interactive Table`,
//       content: `The 2×2 table is the only configuration with adjustable parameters, making it ideal for experimenting with probability relationships. Three sliders control the entire probability structure:

// • **P(A)** - Sets the marginal probability of event A occurring. Moving this slider changes how probability mass distributes between row A and row Aᶜ.

// • **P(B|A)** - Sets the conditional probability of B given A has occurred. This determines how the A row splits between columns B and Bᶜ.

// • **P(B|Aᶜ)** - Sets the conditional probability of B given A has not occurred. This determines how the Aᶜ row splits between columns.

// As you adjust any slider, all six joint probabilities, four marginal probabilities, and eight conditional probabilities recalculate instantly. Try setting P(B|A) equal to P(B|Aᶜ) and observe what happens to the conditional distributions - this demonstrates **independence** between events A and B.

// `,
//       before: ``,
//       after: `
//       `,
//       link: '',
//     },

//     obj3: {
//       title: `Reading the Joint Probability Table`,
//       content: `The central table displays joint probabilities P(A ∩ B) in each interior cell. These values represent the probability that both events occur together. Each cell shows two pieces of information: the numerical probability value and the notation identifying which intersection it represents.

// Click any cell to highlight it with a distinct color. The highlighting helps you track that specific joint probability as it appears in conditional calculations on the right side. Each cell has a unique color that carries through to the conditional panels, making it easy to trace mathematical relationships visually.

// The joint probabilities follow fundamental constraints. All interior cells must sum to exactly 1.0000, representing the complete sample space. No cell can be negative, and no cell can exceed 1. In the 2×2 table, you can verify these constraints as you adjust the sliders - the tool maintains valid probability distributions automatically.

// Understanding joint probability cells is essential because they serve as numerators in all conditional probability calculations. The formula $P(A|B) = P(A \\cap B) / P(B)$ uses the joint probability from the appropriate cell divided by the relevant marginal total.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj4: {
//       title: `Understanding Marginal Probabilities`,
//       content: `Marginal probabilities appear in the "Total" row and column of each table. These values represent the probability of a single event regardless of the other variable's outcome.

// Row totals show P(A), P(Aᶜ), or P(Aᵢ) for multi-row tables. Each row total equals the sum of all joint probabilities in that row. For example, P(A) = P(A ∩ B₁) + P(A ∩ B₂) + ... for all B categories.

// Column totals show P(B), P(Bᶜ), or P(Bⱼ) for multi-column tables. Each column total equals the sum of all joint probabilities in that column. For example, P(B₁) = P(A₁ ∩ B₁) + P(A₂ ∩ B₁) + ... for all A categories.

// The marginal probabilities serve as denominators in conditional probability formulas. When you click a conditional probability row in the right panels, the tool highlights both the numerator (joint cell) and denominator (marginal total) so you can see exactly which values produce the conditional probability.

// Row marginals must sum to 1, and column marginals must sum to 1. This reflects the requirement that the outcomes for each variable form a complete partition of possibilities.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj5: {
//       title: `Exploring Conditional Probability Panels`,
//       content: `The right side of each table displays conditional probability distributions organized by conditioning event. Each panel answers the question: "Given that we know one event occurred, how does probability distribute across the other variable?"

// For the 2×2 table, four panels show:
// • **Conditional on A** - P(B|A) and P(Bᶜ|A)
// • **Conditional on Aᶜ** - P(B|Aᶜ) and P(Bᶜ|Aᶜ)
// • **Conditional on B** - P(A|B) and P(Aᶜ|B)
// • **Conditional on Bᶜ** - P(A|Bᶜ) and P(Aᶜ|Bᶜ)

// Click any row in a conditional panel to see three things highlighted simultaneously: the joint probability cell (numerator), the marginal probability (denominator), and the formula breakdown showing the exact calculation.

// For larger tables (2×3, 2×4, 3×3), expand the **Row Explanations** accordion in each panel to see what each conditional probability represents. The accordions help manage the increased complexity without cluttering the display.

// Each conditional distribution sums to exactly 1.0000, verified in the "Total" row of each panel. This reflects the requirement that conditional probabilities form valid probability distributions.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj6: {
//       title: `Comparing Different Table Sizes`,
//       content: `Each table size serves different analytical purposes. Choose the configuration that matches your problem structure:

// **2×2 Table** - Use for two binary events (yes/no, success/failure, positive/negative). The interactive sliders make this ideal for learning how parameters affect probability relationships. Medical testing scenarios (disease/no disease, test positive/negative) fit this format perfectly.

// **2×3 Table** - Use when one variable is binary and the other has three categories. Examples include treatment group (control/experimental) versus outcome (improved/unchanged/worsened), or gender versus education level (high school/college/graduate).

// **2×4 Table** - Use when one variable is binary and the other has four categories. Examples include employed/unemployed versus income quartile, or product defective/non-defective versus manufacturing shift.

// **3×3 Table** - Use when both variables have three categories. This shows the full complexity of multi-category relationships. Examples include satisfaction level (low/medium/high) versus age group (young/middle/senior), or product quality versus supplier.

// Larger tables demonstrate that the same mathematical principles apply regardless of size - joint cells sum to marginals, and conditional probabilities equal joint divided by marginal.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj7: {
//       title: `What is a Contingency Table?`,
//       content: `A **contingency table** (also called a cross-tabulation or two-way table) organizes the joint distribution of two categorical variables into a grid format. Each cell represents the probability or frequency of a specific combination of outcomes from both variables.

// In probability contexts, contingency tables display three interconnected quantities: joint probabilities in interior cells, marginal probabilities in row and column totals, and conditional probabilities derivable from these values. The table structure makes relationships between these probability types visually apparent and computationally straightforward.

// Contingency tables originated in statistical analysis for studying associations between categorical variables. In probability theory, they provide a complete specification of the joint distribution for discrete variables with finite outcome spaces. Any question about probabilities involving the two variables can be answered directly from the table.

// For comprehensive coverage of probability table concepts and applications, see the **joint probability** and **conditional probability** theory pages.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj8: {
//       title: `Joint, Marginal, and Conditional Probabilities`,
//       content: `Three probability types appear in every contingency table, related by fundamental formulas:

// **Joint probability** P(A ∩ B) measures the likelihood that both events A and B occur together. These values fill the interior cells of the table. Joint probabilities are symmetric: P(A ∩ B) = P(B ∩ A).

// **Marginal probability** P(A) or P(B) measures the likelihood of a single event regardless of the other variable. Marginals are computed by summing joint probabilities: P(A) = Σ P(A ∩ Bⱼ) over all B categories.

// **Conditional probability** P(A|B) measures the likelihood of A given that B has occurred. The definition formula connects all three types:

// $$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$

// This formula shows why clicking a conditional row highlights both a joint cell (numerator) and a marginal total (denominator). The visual highlighting traces exactly how conditional probabilities derive from the table's fundamental values.

// For detailed theory on these probability types, see **conditional probability** and **joint probability**.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj9: {
//       title: `Connection to Bayes' Theorem`,
//       content: `Contingency tables provide a visual demonstration of **Bayes' theorem** in action. The theorem relates conditional probabilities in opposite directions:

// $$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$

// In the table, this relationship becomes visible through the highlighting system. The same joint probability cell P(A ∩ B) appears as a numerator in two different conditional calculations: P(A|B) conditions on B, while P(B|A) conditions on A.

// Try this experiment in the 2×2 table: click on P(A|B) in the "Conditional on B" panel, then click P(B|A) in the "Conditional on A" panel. Both highlight the same green joint cell P(A ∩ B), but with different marginal denominators. This demonstrates how Bayes' theorem "flips" the conditioning by using different denominators.

// The table also shows the law of total probability visually. Each marginal P(B) equals the sum of joint probabilities in that column, which equals P(B|A)·P(A) + P(B|Aᶜ)·P(Aᶜ). This sum appears in Bayes' theorem's denominator.

// For complete coverage of Bayesian reasoning, see the **Bayes theorem** theory page and calculator.`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//     obj10: {
//       title: `Related Tools and Concepts`,
//       content: `Contingency tables connect to many probability concepts and visualization tools available on this site:

// **Theoretical Foundations:**

// • **Conditional Probability** - Complete theory of P(A|B), independence, and conditioning rules

// • **Joint Probability** - Detailed coverage of joint distributions for multiple variables

// • **Bayes Theorem** - The formula connecting P(A|B) to P(B|A) with derivations and applications

// • **Independence** - When P(A|B) = P(A), meaning conditioning provides no information

// **Related Visualizations:**

// • **Venn Diagrams** - Visualize conditional probability through overlapping regions

// • **Tree Diagrams** - Show sequential conditioning as branching paths

// • **Waffle Charts** - Grid-based visualization of proportions and conditional filtering

// **Calculators:**

// • **Conditional Probability Calculator** - Compute P(A|B) from inputs

// • **Bayes Theorem Calculator** - Apply Bayes' formula with prior and likelihood inputs

// • **Joint Probability Calculator** - Work with joint distributions and marginalization`,
//       before: ``,
//       after: ``,
//       link: '',
//     },

//   }

const sectionsContent = {

  obj1: {
    title: `Getting Started with Contingency Tables`,
    content: `This interactive tool provides four different contingency table sizes to explore probability relationships between two categorical variables. Use the tabs at the top to switch between 2×2, 2×3, 2×4, and 3×3 configurations.

Each table displays three types of probability information simultaneously. The main grid shows [joint probabilities](!/probability/joint-probability) in the interior cells, representing P(A ∩ B) for each combination of outcomes. The row and column totals display marginal probabilities, showing P(A) and P(B) individually. The surrounding panels show [conditional probability](!/probability/conditional-probability) distributions calculated from the joint and marginal values.

The layout follows a consistent pattern across all table sizes. On the left side, you see the joint probability table with clickable cells. On the right side, conditional probability panels show how probability distributes when you condition on different [events](!/probability/events). Click any cell or conditional row to highlight the mathematical relationship between joint and conditional probabilities.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Using the 2×2 Interactive Table`,
    content: `The 2×2 table is the only configuration with adjustable parameters, making it ideal for experimenting with probability relationships. Three sliders control the entire probability structure:

• P(A) sets the marginal probability of event A occurring. Moving this slider changes how probability mass distributes between row A and row Aᶜ.

• P(B|A) sets the conditional probability of B given A has occurred. This determines how the A row splits between columns B and Bᶜ.

• P(B|Aᶜ) sets the conditional probability of B given A has not occurred. This determines how the Aᶜ row splits between columns.

As you adjust any slider, all six joint probabilities, four marginal probabilities, and eight conditional probabilities recalculate instantly. Try setting P(B|A) equal to P(B|Aᶜ) and observe what happens to the conditional distributions—this demonstrates [independence](!/probability/independence) between events A and B.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `Reading the Joint Probability Table`,
    content: `The central table displays joint probabilities P(A ∩ B) in each interior cell. These values represent the probability that both events occur together. Each cell shows two pieces of information: the numerical probability value and the notation identifying which intersection it represents.

Click any cell to highlight it with a distinct color. The highlighting helps you track that specific joint probability as it appears in conditional calculations on the right side. Each cell has a unique color that carries through to the conditional panels, making it easy to trace mathematical relationships visually.

The joint probabilities follow fundamental constraints from the [probability axioms](!/probability/axioms). All interior cells must sum to exactly 1.0000, representing the complete [sample space](!/probability/sample-space). No cell can be negative, and no cell can exceed 1. In the 2×2 table, you can verify these constraints as you adjust the sliders—the tool maintains valid probability distributions automatically.

Understanding joint probability cells is essential because they serve as numerators in all conditional probability calculations. The formula $P(A|B) = P(A \\cap B) / P(B)$ uses the joint probability from the appropriate cell divided by the relevant marginal total.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Understanding Marginal Probabilities`,
    content: `Marginal probabilities appear in the "Total" row and column of each table. These values represent the probability of a single event regardless of the other variable's outcome.

Row totals show P(A), P(Aᶜ), or P(Aᵢ) for multi-row tables. Each row total equals the sum of all joint probabilities in that row. For example, P(A) = P(A ∩ B₁) + P(A ∩ B₂) + ... for all B categories.

Column totals show P(B), P(Bᶜ), or P(Bⱼ) for multi-column tables. Each column total equals the sum of all joint probabilities in that column. For example, P(B₁) = P(A₁ ∩ B₁) + P(A₂ ∩ B₁) + ... for all A categories.

The marginal probabilities serve as denominators in conditional probability formulas. When you click a conditional probability row in the right panels, the tool highlights both the numerator (joint cell) and denominator (marginal total) so you can see exactly which values produce the conditional probability.

Row marginals must sum to 1, and column marginals must sum to 1. This reflects the requirement that the outcomes for each variable form a complete partition of possibilities.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj5: {
    title: `Exploring Conditional Probability Panels`,
    content: `The right side of each table displays conditional probability distributions organized by conditioning event. Each panel answers the question: "Given that we know one event occurred, how does probability distribute across the other variable?"

For the 2×2 table, four panels show:

• Conditional on A shows P(B|A) and P(Bᶜ|A)

• Conditional on Aᶜ shows P(B|Aᶜ) and P(Bᶜ|Aᶜ)

• Conditional on B shows P(A|B) and P(Aᶜ|B)

• Conditional on Bᶜ shows P(A|Bᶜ) and P(Aᶜ|Bᶜ)

Click any row in a conditional panel to see three things highlighted simultaneously: the joint probability cell (numerator), the marginal probability (denominator), and the formula breakdown showing the exact calculation.

For larger tables (2×3, 2×4, 3×3), expand the Row Explanations accordion in each panel to see what each conditional probability represents. The accordions help manage the increased complexity without cluttering the display.

Each conditional distribution sums to exactly 1.0000, verified in the "Total" row of each panel. This reflects the requirement that conditional probabilities form valid probability distributions.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj6: {
    title: `Comparing Different Table Sizes`,
    content: `Each table size serves different analytical purposes. Choose the configuration that matches your problem structure:

The 2×2 table works for two binary events (yes/no, success/failure, positive/negative). The interactive sliders make this ideal for learning how parameters affect probability relationships. Medical testing scenarios (disease/no disease, test positive/negative) fit this format perfectly.

The 2×3 table applies when one variable is binary and the other has three categories. Examples include treatment group (control/experimental) versus outcome (improved/unchanged/worsened), or gender versus education level (high school/college/graduate).

The 2×4 table handles one binary variable and one with four categories. Examples include employed/unemployed versus income quartile, or product defective/non-defective versus manufacturing shift.

The 3×3 table covers situations where both variables have three categories. This shows the full complexity of multi-category relationships. Examples include satisfaction level (low/medium/high) versus age group (young/middle/senior), or product quality versus supplier.

Larger tables demonstrate that the same mathematical principles apply regardless of size—joint cells sum to marginals, and conditional probabilities equal joint divided by marginal.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `What is a Contingency Table?`,
    content: `A contingency table (also called a cross-tabulation or two-way table) organizes the joint distribution of two categorical variables into a grid format. Each cell represents the probability or frequency of a specific combination of outcomes from both variables.

In probability contexts, contingency tables display three interconnected quantities: joint probabilities in interior cells, marginal probabilities in row and column totals, and conditional probabilities derivable from these values. The table structure makes relationships between these probability types visually apparent and computationally straightforward.

Contingency tables originated in statistical analysis for studying associations between categorical variables. In probability theory, they provide a complete specification of the joint distribution for discrete variables with finite outcome spaces. Any question about probabilities involving the two variables can be answered directly from the table.

For comprehensive coverage of probability table concepts and applications, see the [joint probability](!/probability/joint-probability) and [conditional probability](!/probability/conditional-probability) theory pages.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Joint, Marginal, and Conditional Probabilities`,
    content: `Three probability types appear in every contingency table, related by fundamental formulas:

Joint probability P(A ∩ B) measures the likelihood that both events A and B occur together. These values fill the interior cells of the table. Joint probabilities are symmetric: P(A ∩ B) = P(B ∩ A).

Marginal probability P(A) or P(B) measures the likelihood of a single event regardless of the other variable. Marginals are computed by summing joint probabilities: P(A) = Σ P(A ∩ Bⱼ) over all B categories.

Conditional probability P(A|B) measures the likelihood of A given that B has occurred. The definition formula connects all three types:

$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$

This formula shows why clicking a conditional row highlights both a joint cell (numerator) and a marginal total (denominator). The visual highlighting traces exactly how conditional probabilities derive from the table's fundamental values.

For detailed theory on these probability types, see [conditional probability](!/probability/conditional-probability) and [joint probability](!/probability/joint-probability).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Connection to Bayes' Theorem`,
    content: `Contingency tables provide a visual demonstration of [Bayes' theorem](!/probability/bayes-theorem) in action. The theorem relates conditional probabilities in opposite directions:

$$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$

In the table, this relationship becomes visible through the highlighting system. The same joint probability cell P(A ∩ B) appears as a numerator in two different conditional calculations: P(A|B) conditions on B, while P(B|A) conditions on A.

Try this experiment in the 2×2 table: click on P(A|B) in the "Conditional on B" panel, then click P(B|A) in the "Conditional on A" panel. Both highlight the same green joint cell P(A ∩ B), but with different marginal denominators. This demonstrates how Bayes' theorem "flips" the conditioning by using different denominators.

The table also shows the [law of total probability](!/probability/total-probability) visually. Each marginal P(B) equals the sum of joint probabilities in that column, which equals P(B|A)·P(A) + P(B|Aᶜ)·P(Aᶜ). This sum appears in Bayes' theorem's denominator.

For complete coverage of Bayesian reasoning, see the [Bayes theorem](!/probability/bayes-theorem) theory page and [Bayes calculator](!/probability/calculators/bayes-calculator).`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Related Tools and Concepts`,
    content: `Contingency tables connect to many probability concepts and visualization tools available on this site.

## Theoretical Foundations

• [Conditional Probability](!/probability/conditional-probability) covers complete theory of P(A|B), independence, and conditioning rules

• [Joint Probability](!/probability/joint-probability) provides detailed coverage of joint distributions for multiple variables

• [Bayes Theorem](!/probability/bayes-theorem) explains the formula connecting P(A|B) to P(B|A) with derivations and applications

• [Independence](!/probability/independence) describes when P(A|B) = P(A), meaning conditioning provides no information

## Related Visualizations

• [Venn Diagrams](!/probability/visual-tools/venn-diagrams) visualize conditional probability through overlapping regions

• [Tree Diagrams](!/probability/tree-diagrams) show sequential conditioning as branching paths

## Calculators

• [Conditional Probability Calculator](!/probability/calculators/conditional-probability) computes P(A|B) from inputs

• [Bayes Theorem Calculator](!/probability/calculators/bayes-calculator) applies Bayes' formula with prior and likelihood inputs

• [Joint Probability Calculator](!/probability/calculators/joint-probability) works with joint distributions and marginalization`,
    before: ``,
    after: ``,
    link: '',
  },

  obj11: {
    title: `The 2×2 Table: Two Events and Their Complements`,
    content: `The default view crosses one event $A$ against one event $B$, giving four joint probabilities. With the tool's parameters — $P(A) = 0.6$, $P(B \\mid A) = 0.7$, $P(B \\mid A^c) = 0.3$ — the body reads

$P(A \\cap B) = 0.42$, $P(A \\cap B^c) = 0.18$, $P(A^c \\cap B) = 0.12$, $P(A^c \\cap B^c) = 0.28$

and the four cells sum to 1, as the frozen table's grand total confirms.`,
    before: ``,
    after: `The margins are where the table earns its name. Summing a row gives $P(A) = 0.6$ and $P(A^c) = 0.4$; summing a column gives $P(B) = 0.54$ and $P(B^c) = 0.46$. Those column totals are the law of total probability computed by addition rather than by formula.

Conditioning is division by a margin. $P(B \\mid A) = 0.42 / 0.6 = 0.7$ recovers the input, while $P(A \\mid B) = 0.42 / 0.54 \\approx 0.78$ does not equal it — the clearest demonstration on the page that $P(B \\mid A)$ and $P(A \\mid B)$ are different questions about the same cell.`,
    link: '',
  },
  obj12: {
    title: `The 2×3 Table: One Event Against Three Outcomes`,
    content: `Widening the second variable to three mutually exclusive outcomes gives six joint cells. The tool uses $P(A) = 0.6$ with conditionals $0.5$, $0.3$ and the remainder $0.2$ across $B_1, B_2, B_3$, and $0.3$, $0.4$, $0.3$ in the $A^c$ row.

Column totals come out $0.42$, $0.34$ and $0.24$, and the six cells still sum to 1.`,
    before: ``,
    after: `Nothing structural changes when a variable gains outcomes. Each row is still a conditional distribution summing to 1, each column total is still a marginal, and each cell is still a row probability times a conditional.

What does change is that $B$ is no longer a yes/no question, so $B^c$ stops being a single column. The complement of $B_1$ is now $B_2 \\cup B_3$, and reading it off means adding two columns rather than looking one up — which is exactly the step that trips people moving from the 2×2 case.`,
    link: '',
  },
  obj13: {
    title: `The 2×4 Table: Four Outcomes`,
    content: `A fourth outcome column extends the same pattern to eight cells. The conditionals in the $A$ row are $0.3$, $0.25$, $0.25$ and the remaining $0.2$; the $A^c$ row runs $0.2$, $0.35$, $0.25$, $0.2$.

Column totals are $0.26$, $0.29$, $0.25$ and $0.20$ — and again the grid sums to 1.`,
    before: ``,
    after: `This shape is worth seeing because the arithmetic stops being memorable. With four columns the marginals have to be computed rather than eyeballed, which is the point at which a table earns its keep over mental arithmetic.

It also shows the growth pattern. An $r \\times c$ table holds $rc$ joint probabilities but only $r + c$ marginals, and the joint values cannot be recovered from the marginals alone — knowing $P(A)$ and $P(B_2)$ tells you nothing about $P(A \\cap B_2)$ unless the variables happen to be independent.`,
    link: '',
  },
  obj14: {
    title: `The 3×3 Table: Both Variables Partitioned`,
    content: `The last shape partitions **both** variables into three, giving nine joint cells. The tool uses $P(A_1) = 0.3$, $P(A_2) = 0.4$ and the remaining $P(A_3) = 0.3$, with a row of conditionals for each.

Row totals are $0.30$, $0.40$, $0.30$; column totals $0.345$, $0.355$, $0.30$; grand total 1.`,
    before: ``,
    after: `With neither variable binary, complements lose their special status entirely — there is no $A^c$ column to point at, only "the other two rows". That is the general case, and the 2×2 table is best understood as its smallest instance rather than as the basic form.

This shape is also where independence becomes a real question rather than a check of one number. Two variables are independent when **every** cell equals its row total times its column total; here that is nine conditions, and failing any one of them is enough to make the variables dependent.`,
    link: '',
  },

  obj15: {
    title: `Reading the Explanation Panel`,
    content: `Every table has an explanation panel on the left, under the joint table. In the 2×2 table it sits below the three sliders; in the 2×3, 2×4 and 3×3 tables it has two tabs, **Explanations** and **Controls**.

With nothing selected, the panel reads "No selection made" and asks for a click. Click a cell of the joint table and it explains that joint probability: for $P(A \\cap B)$ in the 2×2 table, that it is the probability that both events occur and that it equals $P(A) \\times P(B|A)$. Click a row in a conditional panel and the text switches to that conditional probability, naming the row or column the sample space is restricted to and the marginal that serves as the denominator.

The **Controls** tab of the larger tables holds a short how-to for the table itself: what clicking a cell, a conditional row or a Row Explanations accordion does. Switching to another table size returns the panel to its Explanations tab.

The red **Clear Selection** button appears as soon as anything is highlighted. It removes the highlight from the cell and from the marginal and returns the panel to its opening text; clicking a highlighted cell a second time does the same. For the formulas behind every explanation, see [joint, marginal and conditional probabilities](!#joint-marginal-conditional).`,
    before: ``,
    after: ``,
    link: '',
  },

}


  const faqQuestions = {
    obj1: {
      question: "What is a contingency table in probability?",
      answer: "A contingency table is a grid that displays the joint probability distribution of two categorical variables. Interior cells show joint probabilities P(A ∩ B) for each combination of outcomes, row and column totals show marginal probabilities P(A) and P(B), and conditional probabilities can be calculated by dividing joint probabilities by the appropriate marginal."
    },
    obj2: {
      question: "What is the difference between joint, marginal, and conditional probability?",
      answer: "Joint probability P(A ∩ B) is the probability both events occur together. Marginal probability P(A) is the probability of one event regardless of the other, found by summing joint probabilities across a row or column. Conditional probability P(A|B) is the probability of A given B occurred, calculated as P(A ∩ B) divided by P(B)."
    },
    obj3: {
      question: "How do you calculate conditional probability from a contingency table?",
      answer: "To find P(A|B), locate the joint probability cell P(A ∩ B) and divide by the marginal probability P(B) from the column total. The formula is P(A|B) = P(A ∩ B) / P(B). The interactive tool highlights both the numerator cell and denominator total when you click any conditional probability row."
    },
    obj4: {
      question: "When should you use a 2×2 table versus a larger table?",
      answer: "Use a 2×2 table when both variables are binary (two outcomes each), such as disease/healthy and test positive/negative. Use larger tables when variables have more categories: 2×3 or 2×4 for one binary and one multi-category variable, or 3×3 when both variables have three categories."
    },
    obj5: {
      question: "How do contingency tables relate to Bayes' theorem?",
      answer: "Contingency tables demonstrate Bayes' theorem visually. The same joint probability P(A ∩ B) appears in calculations for both P(A|B) and P(B|A), but with different marginal denominators. Bayes' theorem P(A|B) = P(B|A)·P(A)/P(B) describes exactly how these conditional probabilities relate through the table's values."
    }
  }

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Interactive Contingency Tables Visualizer",
      "description": "Interactive contingency tables for understanding joint, marginal, and conditional probabilities. Explore 2×2, 2×3, 2×4, and 3×3 probability tables with visual highlighting and formula breakdowns.",
      "url": "https://www.learnmathclass.com/probability/visual-tools/contingency-tables",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Four table sizes: 2×2, 2×3, 2×4, and 3×3 configurations",
        "Interactive sliders for 2×2 table parameter adjustment",
        "Clickable cells with color-coded highlighting",
        "Conditional probability panels with formula breakdowns",
        "Visual demonstration of Bayes theorem relationships",
        "Accordion explanations for complex table configurations",
        "Real-time probability recalculation"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": keyWords.join(", ")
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
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/probability/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Contingency Tables",
          "item": "https://www.learnmathclass.com/probability/visual-tools/contingency-tables"
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faqQuestions[key].answer
        }
      }))
    }
  }

  const instructions = [
    'The **2×2 Table**, **2×3 Table**, **2×4 Table** and **3×3 Table** tabs switch between four contingency tables; only the 2×2 table has sliders, the other three are fixed examples. [Learn more about comparing table sizes](!#comparing-table-sizes)',
    'In the 2×2 table the $P(A)$, $P(B|A)$ and $P(B|A^c)$ sliders run from 0.01 to 0.99 and rebuild every joint, marginal and conditional value at once. [Learn more about the 2×2 sliders](!#using-the-2x2-table)',
    'Each cell of the **Joint Probability Table** holds a joint probability such as $P(A \\cap B)$; click a cell to outline it in its own colour and explain it in the panel. [Learn more about the joint table](!#reading-the-joint-table)',
    'The **Total** row and column hold the marginal probabilities, each the sum of its row or column; the corner always reads 1.0000. [Learn more about marginal probabilities](!#marginal-probabilities)',
    'The **Conditional on** panels list every conditional probability with its formula, such as $P(B|A) = P(A \\cap B) / P(A)$; click a row to highlight its joint cell, the numerator, and its marginal, the denominator. [Learn more about the conditional panels](!#conditional-probability-panels)',
    'In the 2×3, 2×4 and 3×3 tables, **▶ Row Explanations** opens a short list above each conditional panel naming what each of its rows is. [Learn more about the Row Explanations accordions](!#conditional-probability-panels)',
    'The explanation panel describes the selected cell or conditional row; in the larger tables its **Controls** tab holds a how-to, and **Clear Selection** removes every highlight. [Learn more about the explanation panel](!#the-explanation-panel)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real four-tab frame, with
     syncUrl={false} so the demos neither read nor write ?table=. Opens on the 2x2
     table: P(A) = 0.6, P(B|A) = 0.7, P(B|Ac) = 0.3. Ranges 0-2 = the three 2x2
     sliders. Joint cells: td[style*="cursor: pointer"] (2x2 nth 0 = A∩B, 1 = A∩Bc,
     2 = Ac∩B, 3 = Ac∩Bc). Conditional rows: tr.clickable-row in panel order (2x2:
     0 P(B|A), 3 P(Bc|Ac), 4 P(A|B), 6 P(A|Bc); 3x3: 9 = P(A1|B1)). The larger
     tables open on their Explanations tab, which prints the page's anchor HTML as
     text, so the size steps switch to the Controls tab at once. */
  const demos = {
    'using-the-2x2-table': {
      title: 'The three 2×2 sliders',
      script: [
        { say: `DRAG P(A) → 0.50
Rows A and Aᶜ: 0.5000 each.
Cells 0.35, 0.15 / 0.15, 0.35.`, at: 'tr' },
        { slide: { range: 0 }, to: 0.5, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG P(B|A) → 0.90
Row A splits 0.4500 / 0.0500.
P(B) total = 0.6000.`, at: 'tr' },
        { slide: { range: 1 }, to: 0.9, ms: 1400 },
        { wait: 2600 },
        { say: `DRAG P(B|Aᶜ) → 0.90
P(B) = 0.9000 = P(B|A) = P(B|Aᶜ).
Independent: P(A|B) = 0.5000 = P(A).`, at: 'tr' },
        { slide: { range: 2 }, to: 0.9, ms: 1400 },
        { wait: 3000 },
        { say: `DRAG P(A) → 0.20
P(B) stays 0.9000.
P(A|B) = 0.2000 = P(A). Still independent.`, at: 'tr' },
        { slide: { range: 0 }, to: 0.2, ms: 1400 },
        { wait: 3000 },
        { say: `DRAG P(B|Aᶜ) → 0.10
P(B) = 0.2600.
P(A|B) = 0.18 / 0.26 = 0.6923. Dependent.`, at: 'tr' },
        { slide: { range: 2 }, to: 0.1, ms: 1400 },
        { wait: 3000 },
      ],
    },
    'reading-the-joint-table': {
      title: 'Joint cells and their totals',
      script: [
        { say: `TAP cell A ∩ B
0.4200 outlined green.
Panel: P(A) × P(B|A) = 0.6 × 0.7.`, at: 'tr' },
        { click: { css: 'td[style*="cursor: pointer"]', nth: 0 } },
        { wait: 2800 },
        { say: `TAP cell A ∩ Bᶜ
0.1800 outlined amber.
Row A: 0.42 + 0.18 = 0.6000 = P(A).`, at: 'tr' },
        { click: { css: 'td[style*="cursor: pointer"]', nth: 1 } },
        { wait: 2800 },
        { say: `TAP cell Aᶜ ∩ B
0.1200 outlined purple.
Column B: 0.42 + 0.12 = 0.5400 = P(B).`, at: 'tr' },
        { click: { css: 'td[style*="cursor: pointer"]', nth: 2 } },
        { wait: 2800 },
        { say: `TAP cell Aᶜ ∩ Bᶜ
0.2800 outlined red.
Four cells sum to 1.0000.`, at: 'tr' },
        { click: { css: 'td[style*="cursor: pointer"]', nth: 3 } },
        { wait: 2600 },
        { say: `TAP Aᶜ ∩ Bᶜ again
Highlight off.
Panel: No selection made.`, at: 'tr' },
        { click: { css: 'td[style*="cursor: pointer"]', nth: 3 } },
        { wait: 2400 },
      ],
    },
    'conditional-probability-panels': {
      title: 'Conditional rows',
      script: [
        { say: `TAP P(B|A) in Conditional on A
Cell A ∩ B + total P(A) highlighted.
0.42 / 0.60 = 0.7000.`, at: 'tr' },
        { click: { css: 'tr.clickable-row', nth: 0 } },
        { wait: 2800 },
        { say: `TAP P(A|B) in Conditional on B
Same cell, now over P(B).
0.42 / 0.54 = 0.7778 ≠ P(B|A).`, at: 'tr' },
        { click: { css: 'tr.clickable-row', nth: 4 } },
        { wait: 3000 },
        { say: `TAP P(Bᶜ|Aᶜ) in Conditional on Aᶜ
Restricted to row Aᶜ.
0.28 / 0.40 = 0.7000.`, at: 'bl' },
        { click: { css: 'tr.clickable-row', nth: 3 } },
        { wait: 2800 },
        { say: `TAP P(A|Bᶜ) in Conditional on Bᶜ
Restricted to column Bᶜ.
0.18 / 0.46 = 0.3913.`, at: 'tr' },
        { click: { css: 'tr.clickable-row', nth: 6 } },
        { wait: 2800 },
        { say: `TAP Clear Selection
All highlights off.
Panel: No selection made.`, at: 'tr' },
        { click: { button: 'Clear Selection', exact: true } },
        { wait: 2400 },
      ],
    },
    'comparing-table-sizes': {
      title: 'Larger tables',
      script: [
        { say: `TAP 2×3 Table → Controls
Columns B₁ B₂ B₃.
Totals 0.4200, 0.3400, 0.2400.`, at: 'bl' },
        { click: { button: '2×3 Table', exact: true } },
        { click: { button: 'Controls', exact: true } },
        { wait: 2800 },
        { say: `TAP 2×4 Table → Controls
Four columns.
Totals 0.2600, 0.2900, 0.2500, 0.2000.`, at: 'bl' },
        { click: { button: '2×4 Table', exact: true } },
        { click: { button: 'Controls', exact: true } },
        { wait: 2800 },
        { say: `TAP 3×3 Table → Controls
Rows 0.3000, 0.4000, 0.3000.
Columns 0.3450, 0.3550, 0.3000.`, at: 'bl' },
        { click: { button: '3×3 Table', exact: true } },
        { click: { button: 'Controls', exact: true } },
        { wait: 3000 },
        { say: `TAP ▶ Row Explanations
Conditional on A₁ opens its list:
P(B₁|A₁), P(B₂|A₁), P(B₃|A₁).`, at: 'bl' },
        { click: { text: 'Row Explanations' } },
        { wait: 2800 },
        { say: `TAP P(A₁|B₁) in Conditional on B₁
Cell A₁ ∩ B₁ + total P(B₁) highlighted.
0.1200 / 0.3450 = 0.3478.`, at: 'bl' },
        { click: { css: 'tr.clickable-row', nth: 9 } },
        { wait: 3000 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('probability-contingency-tables'),
      sectionsContent,
      faqQuestions,
      schemas,
      seoData: {
        title: "Contingency Table and Joint Probability Table | Learn Math Class",
        description: "Explore joint, marginal, and conditional probabilities with interactive contingency tables. Visualize 2×2, 2×3, 2×4, and 3×3 probability tables with highlighting.",
        keywords: keyWords.join(", "),
        url: "/probability/visual-tools/contingency-tables",
        category: "Conditional Probability",
        hubDescription: "Interactive contingency tables for visualizing joint, marginal, and conditional probabilities. Click cells and conditional rows to highlight relationships and see how Bayes' theorem connects different probability perspectives. Available in 2×2, 2×3, 2×4, and 3×3 configurations with detailed explanations for each state.",
        name: "Interactive Contingency Tables Visualizer"
      },
    }
  }
}

export default function ContingencyTablesVisualToolsPage({ instructions, demos,relatedTools, seoData, sectionsContent, faqQuestions, schemas}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <GenericMultiComponentFrame
        components={tableComponents}
        initialActive={1}
        explanations={tableExplanations}
        buttonMinWidth="140px"
        primaryColor="#007bff"
        paramName="table"
        defaultSlug="2x2"
        syncUrl={false}
      />
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  const tableComponents = [
    {
      id: 1,
      name: '2×2 Table',
      key: 'table2x2',
      slug: '2x2',
      component: ConditionalProbabilityTable2
    },
    {
      id: 2,
      name: '2×3 Table',
      key: 'table2x3',
      slug: '2x3',
      component: ConditionalProbabilityTable2x3
    },
    {
      id: 3,
      name: '2×4 Table',
      key: 'table2x4',
      slug: '2x4',
      component: ConditionalProbabilityTable2x4
    },
    {
      id: 4,
      name: '3×3 Table',
      key: 'table3x3',
      slug: '3x3',
      component: ConditionalProbabilityTable3x3
    }
  ]

  // Line 1 anchor mesh: the 2x2 map is new (this table had none), and every
  // entry of all four maps gains a link to that table's section, so the reader
  // can reach it whichever cell happens to be selected.
  const SECTION_FOR_TABLE = {
    'table2x2': ['the-2x2-table', 'the 2\u00D72 table'],
    'table2x3': ['the-2x3-table', 'the 2\u00D73 table'],
    'table2x4': ['the-2x4-table', 'the 2\u00D74 table'],
    'table3x3': ['the-3x3-table', 'the 3\u00D73 table'],
  }
  const withAnchor = (map, key) => {
    const [slug, label] = SECTION_FOR_TABLE[key]
    const tail =
      `<br/><a href="#${slug}" style="color:#1d4ed8;font-weight:600">Learn more about ${label}</a>` +
      ` &middot; <a href="#comparing-table-sizes" style="color:#1d4ed8;font-weight:600">comparing all four</a>`
    return Object.fromEntries(Object.entries(map).map(([k, v]) => [k, `${v}${tail}`]))
  }

  const tableExplanations = {
    'table2x2': withAnchor(explanations2x2, 'table2x2'),
    'table2x3': withAnchor(explanations2x3, 'table2x3'),
    'table2x4': withAnchor(explanations2x4, 'table2x4'),
    'table3x3': withAnchor(explanations3x3, 'table3x3'),
  }

  /* ---- frozen-state demonstration units (Line 1) ----
     The four table components render HTML tables, so contingencyTableDiagrams.js
     ports the grid to SVG - joint body, marginal row and column, grand total -
     using each component's own declared parameters. */
  const unit = (key, caption, text) => demoUnitFrame({ svg: contingencyTableDiagrams[key], caption, text })

  const stateUnits = {
    '2x2': unit('2x2', '2\u00D72 table, frozen',
      'Four joint probabilities summing to 1, with P(A) = 0.6 and P(A\u1D9C) = 0.4 down the right ' +
      'margin and P(B) = 0.54, P(B\u1D9C) = 0.46 along the bottom.'),
    '2x3': unit('2x3', '2\u00D73 table, frozen',
      'Six cells. The B column totals read 0.42, 0.34, 0.24 - and the complement of B\u2081 is now ' +
      'two columns rather than one.'),
    '2x4': unit('2x4', '2\u00D74 table, frozen',
      'Eight cells with column totals 0.26, 0.29, 0.25, 0.20. Wide enough that the marginals have to ' +
      'be computed rather than eyeballed.'),
    '3x3': unit('3x3', '3\u00D73 table, frozen',
      'Nine cells with both variables partitioned three ways. Row totals 0.30, 0.40, 0.30; column ' +
      'totals 0.345, 0.355, 0.30; grand total 1.'),
  }

//   const genericSections = Object.keys(sectionsContent).map((key, index) => ({
//     id: `${index + 1}`,
//     title: sectionsContent[key].title,
//     link: sectionsContent[key].link,
//     content: [sectionsContent[key].content]
//   }))

const plain = (obj, id, title) => ({
  id,
  title,
  link: '',
  content: [ sectionsContent[obj].content ],
})

const stateRow = (obj, id, title, unitKey) => ({
  id,
  title,
  link: '',
  content: [
    sectionsContent[obj].content,
    <div key={`u-${unitKey}`} dangerouslySetInnerHTML={{ __html: stateUnits[unitKey] }} />,
  ],
})

// this array previously carried hardcoded titles and numeric ids
const genericSections = [
  plain('obj1', 'getting-started', 'Getting Started with Contingency Tables'),
  withDemo(plain('obj2', 'using-the-2x2-table', 'Using the 2\u00D72 Interactive Table')),
  withDemo(plain('obj3', 'reading-the-joint-table', 'Reading the Joint Probability Table')),
  plain('obj4', 'marginal-probabilities', 'Understanding Marginal Probabilities'),
  withDemo(plain('obj5', 'conditional-probability-panels', 'Exploring Conditional Probability Panels')),
  plain('obj15', 'the-explanation-panel', 'Reading the Explanation Panel'),
  withDemo(plain('obj6', 'comparing-table-sizes', 'Comparing Different Table Sizes')),
  stateRow('obj11', 'the-2x2-table', 'The 2\u00D72 Table: Two Events and Their Complements', '2x2'),
  stateRow('obj12', 'the-2x3-table', 'The 2\u00D73 Table: One Event Against Three Outcomes', '2x3'),
  stateRow('obj13', 'the-2x4-table', 'The 2\u00D74 Table: Four Outcomes', '2x4'),
  stateRow('obj14', 'the-3x3-table', 'The 3\u00D73 Table: Both Variables Partitioned', '3x3'),
  plain('obj7', 'what-is-a-contingency-table', 'What is a Contingency Table?'),
  plain('obj8', 'joint-marginal-conditional', 'Joint, Marginal, and Conditional Probabilities'),
  plain('obj9', 'connection-to-bayes', "Connection to Bayes' Theorem"),
  plain('obj10', 'related-tools-and-concepts', 'Related Tools and Concepts'),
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
            __html: JSON.stringify(schemas.webApplication)
          }}
        />

        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(schemas.breadcrumb)
          }}
        />

        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify(schemas.faq)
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Contingency Tables: the Joint Probability Table</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
      <br/>
      <br/>
      {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
      <div style={{ zoom: 0.95}}>
      <MobileFit>
      <GenericMultiComponentFrame
        components={tableComponents}
        initialActive={1}
        explanations={tableExplanations}
        buttonMinWidth="140px"
        primaryColor="#007bff"
        paramName="table"
        defaultSlug="2x2"
      />
      </MobileFit>
      </div>
      <br/>
      <ToolLinks url="/probability/visual-tools/contingency-tables" style={{ maxWidth: 1180, margin: '14px auto 24px' }} />
      <SectionTableOfContents sections={genericSections}/>
      <br/>
      <br/>
      <br/>
      <RelatedTools tools={relatedTools}/>
      <Sections sections={genericSections}/>
      <br/>
      <br/>
      <br/>
    </>
  )
}