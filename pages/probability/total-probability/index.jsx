
// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../../pages/pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'


// export async function getStaticProps(){

//   const keyWords = [
//     'total probability',
//     'law of total probability',
//     'conditional probability',
//     'partition probability',
//     'disjoint cases probability',
//     'exhaustive cases',
//     'weighted probability',
//     'probability tree',
//     'Bayes theorem total probability',
//     'chain rule probability',
//     'mixture distribution',
//     'marginal probability',
//     'case-based probability reasoning',
//     'total probability formula'
//   ]

//   const faqQuestions = {
//     obj1: {
//       question: "What is the law of total probability?",
//       answer: "The law of total probability states that if an event A can occur through several disjoint cases B₁, B₂, ..., Bₙ that cover the entire sample space, then P(A) equals the sum of its probability within each case, weighted by the probability of that case: P(A) = P(A|B₁)·P(B₁) + P(A|B₂)·P(B₂) + ... + P(A|Bₙ)·P(Bₙ). It breaks one probability question into smaller, manageable conditional pieces."
//     },
//     obj2: {
//       question: "When do you need to use total probability?",
//       answer: "Total probability applies when an outcome depends on which case or state you're in: diagnostic tests with different accuracies for diseased vs healthy populations, data from mixed sources with different subgroups, processes with multiple pathways, or systems in different operating conditions. The intuition is that final probability is a weighted blend of case-specific probabilities."
//     },
//     obj3: {
//       question: "How does total probability relate to Bayes' theorem?",
//       answer: "Bayes' theorem cannot exist without total probability—they're inseparable. Bayes uses the chain rule in the numerator (P(A|Bᵢ)·P(Bᵢ)) and total probability in the denominator (sum of P(A|Bⱼ)·P(Bⱼ) over all cases). Total probability provides the normalization constant P(A) that makes Bayes work, ensuring posteriors sum to 1. Total probability aggregates forward from cases to outcome; Bayes inverts backward from outcome to cases."
//     },
//     obj4: {
//       question: "What are the requirements for cases in total probability?",
//       answer: "Cases must form a valid partition: they must be disjoint (mutually exclusive—no overlap, only one can occur) and exhaustive (together they cover everything in the sample space). Every outcome must belong to exactly one case. Using non-disjoint cases leads to double-counting probability, while failing to cover the entire space underestimates P(A)."
//     },
//     obj5: {
//       question: "How does total probability work with the chain rule?",
//       answer: "The chain rule and total probability work together but serve different purposes. Chain rule multiplies along a single path: P(A∩B) = P(A|B)·P(B). Total probability adds across multiple paths: P(A) = Σ P(A|Bᵢ)·P(Bᵢ). Each term P(A|Bᵢ)·P(Bᵢ) equals P(A∩Bᵢ) by the chain rule, so total probability sums joint probabilities across all cases."
//     }
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": "Law of Total Probability",
//       "description": "Learn the law of total probability: when to use, splitting probability across cases, formula, diagrams, examples, relationship to Bayes' theorem and chain rule, practical applications, and common mistakes.",
//       "url": "https://www.learnmathclass.com/probability/total-probability",
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Total Probability"
//       },
//       "teaches": [
//         "When to use total probability: outcomes depending on different cases",
//         "Splitting probability across disjoint, exhaustive cases",
//         "Notation: A, Bᵢ, P(A|Bᵢ), P(Bᵢ), weighted contributions",
//         "The law: P(A) = Σ P(A|Bᵢ)·P(Bᵢ)",
//         "Diagrammatic representations: trees, partitions, tables",
//         "Examples: medical testing, manufacturing, weather scenarios",
//         "Why the law works: disjoint pieces add, conditional probability",
//         "Connection to conditional probability and chain rule",
//         "Relationship to Bayes' theorem: denominator normalization",
//         "Common mistakes: non-disjoint cases, incomplete partitions",
//         "Practical applications: data science, medicine, reliability, finance",
//         "Connections: mixture distributions, weighted averages, marginal probability"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
//     },

//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         {
//           "@type": "ListItem",
//           "position": 1,
//           "name": "Home",
//           "item": "https://www.learnmathclass.com"
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Probability",
//           "item": "https://www.learnmathclass.com/probability"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Total Probability",
//           "item": "https://www.learnmathclass.com/probability/total-probability"
//         }
//       ]
//     },

//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": faqQuestions[key].answer
//         }
//       }))
//     }
//   }

//   const sectionsContent={

//     obj0: {
//   title: `Key Terms`,
//   content: `
// - [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B_i)$, each term in the sum
// - [Event](!/probability/definitions#event) — the event $A$ being decomposed
// - [Disjoint Sets](!/probability/definitions#disjoint_sets) — partition elements must be pairwise disjoint
// - [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — the required property of partition elements
// - [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ applied throughout`,
//   before: ``,
//   after: `
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
//   link: '',
// },

//     when:{
//       title:`When You Need Total Probability`,
//       content:`
// This reasoning applies whenever a system can be in different states, and each state affects the outcome differently.

// **When the outcome depends on which case you're in:**
// A diagnostic test's accuracy differs for people who actually have the disease versus those who don't. The overall rate of positive tests depends on both groups.

// **When data comes from mixed sources:**
// Survey results combine responses from different age groups, regions, or demographics. The overall pattern reflects contributions from each subgroup.

// **When you don't know the underlying condition:**
// A machine might be operating in good condition or degraded condition. Failure rates differ in each state, but if you don't know which state it's in, you need to consider both possibilities.

// **When processes have multiple pathways:**
// A delivery can be delayed by weather, traffic, or mechanical failure. Each pathway has its own probability, and the total delay probability accounts for all routes.

// The intuition is always the same: the final probability is a **weighted blend** of case-specific probabilities. Each scenario contributes its piece, weighted by how likely that scenario is to occur in the first place.`,
//       before:``,
//       after:``,
  
  
//     },
//     cases:{
//       title:`Splitting a Probability Across Cases`,
//       content:`
// The key idea: you can divide all possible outcomes into distinct, non-overlapping scenarios. Each scenario contributes part of the final probability.

// Think of it like splitting a bill at a restaurant. The total amount comes from adding what each person pays. No overlap — each dollar is counted exactly once.

// With probability, the sample space gets partitioned into separate cases. An event might occur in Case 1, Case 2, or Case 3. The event's total probability comes from adding its probability within each case.

// **The core phenomenon:**

// overall probability = sum of case-specific contributions

// This isn't a formula yet — it's the conceptual structure. You're breaking one probability question into smaller, manageable pieces.

// **Visual intuition:**

// Imagine a probability tree where branches split into different scenarios. Or picture blocks of the sample space, each colored differently. The event overlaps multiple blocks, and you add up how much probability it captures from each.

// Each case contributes its share, and those shares sum to give the complete picture. That's the phenomenon at the heart of total probability.`,
//       before:``,
//       after:``,
  
//     },
  
//     notation:{
  
//       title:`Useful Notation`,
//       content:`
// Before expressing the phenomenon formally, we need notation for the key pieces.

// **The event of interest:**
// Call it $A$. This is what you're trying to find the probability of.

// **The cases (partition):**
// Call them $B₁, B₂, ..., Bₙ$. These are the distinct scenarios that divide the sample space.

// Key properties:
// • They're disjoint (no overlap — only one can occur)
// • They're exhaustive (together they cover everything)
// • Exactly one of them happens

// **Conditional pieces:**
// $P(A | Bᵢ)$ is the probability of $A$ given that case $Bᵢ$ occurred. This captures how likely $A$ is within that specific scenario.

// **Weights:**
// $P(Bᵢ)$ is the probability that case $Bᵢ$ occurs. This tells you how much that scenario contributes to the total.

// **Sum notation:**
// When we add contributions from all cases, we write:
// $∑$ (sum over all $i$)

// That's the notation toolkit. Each piece has a clear meaning:
// • $A$ is what you want
// • The $Bᵢ$ are the cases
// • $P(A | Bᵢ)$ is $A$'s probability within case $i$
// • $P(Bᵢ)$ is the weight of case $i$

// Next, we combine these pieces into the formal law.

// `,
//       before:``,
//       after:`@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Symbols and Notations](!/math-symbols/probability) →@`,
  
//     },
//     law:{
  
//       title:`The Law of Total Probability`,
//       content:`
// Now we formalize the phenomenon described in the previous sections.

// **Statement in words:**

// If an event A can occur through several disjoint cases B₁, B₂, ..., Bₙ that cover the entire sample space, then the probability of A is the sum of its probability within each case, weighted by the probability of that case occurring.

// **The formula:**

// $$P(A) = P(A | B₁)·P(B₁) + P(A | B₂)·P(B₂) + ... + P(A | Bₙ)·P(Bₙ)$$

// Or using summation notation:

// \t\t\t\t\t\t$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$

// **What each term means:**

// • $P(A | Bᵢ)·P(Bᵢ)$ is the contribution from case i
// • $P(A | Bᵢ)$ tells you how likely A is in that case
// • $P(Bᵢ)$ weights that contribution by how likely the case is
// • The sum adds all contributions to get the total

// **Discrete version:**

// This is the form shown above, used when you have a finite or countable number of cases.

// **Continuous version (conceptual):**

// When the partition becomes continuous (like a range of values), the sum becomes an integral:

// $$P(A) = ∫ P(A | B=b)·f(b) db$$

// where $f(b)$ is the probability density of the conditioning variable.

// This law expresses mathematically what we've already understood conceptually: probability distributes across cases, and the total comes from adding weighted contributions.`,
//       before:``,
//       after:``,
  
//     },
//     diagram:{
  
//       title:`Diagrammatic Representations`,
//       content:`
// Total probability becomes clearer when visualized. Here are three ways to see the same idea.

// **Probability tree:**

// Start with the root. Branches split into the different cases $B₁, B₂, ..., Bₙ$, each labeled with $P(Bᵢ)$. From each case, further branches show whether A occurs or not, labeled with $P(A | Bᵢ)$ and $P(A' | Bᵢ)$.

// To find $P(A)$, trace all paths that end in A. Multiply along each path, then add across paths. This gives the total probability formula naturally.

// **Partition block diagram:**

// Draw the sample space as a rectangle. Divide it vertically into blocks representing $B₁, B₂, ..., Bₙ$. The width of each block is proportional to $P(Bᵢ)$.

// Now overlay the event $A$ as a horizontal band cutting across all blocks. The area of $A$ within each block represents $P(A ∩ Bᵢ)$. The total area of $A$ is the sum of these pieces.

// **Table view (joint distribution):**

// Create a table with cases as rows and outcomes ($A$ or $A'$) as columns. Fill in joint probabilities $P(A ∩ Bᵢ)$ and $P(A' ∩ Bᵢ)$.

// The row totals are $P(Bᵢ)$. The column total for $A$ is $P(A)$ — which equals the sum of $P(A ∩ Bᵢ)$ down that column. Since $P(A ∩ Bᵢ) = P(A | Bᵢ)·P(Bᵢ)$, you see the total probability formula in the table structure.

// All three diagrams show the same phenomenon: $A$'s probability distributes across cases, and you recover the total by adding contributions.`,
//       before:``,
//       after:``,
  
//     },
//     examples:{
  
//       title:`Examples`,
//       content:`
// **Example 1: Medical testing**

// A disease affects 1% of the population. A test is 95% accurate for infected people (true positive rate) and 90% accurate for healthy people (true negative rate, so 10% false positive rate).

// What's the probability of testing positive?

// Cases: $B₁$ = has disease, $B₂$ = healthy
// • $P(B₁) = 0.01$, $P(B₂) = 0.99$
// • $P(\\text{positive} | B₁) = 0.95$
// • $P(\\text{positive} | B₂) = 0.10$

// $P(\\text{positive}) = P(\\text{positive} | B₁)·P(B₁) + P(\\text{positive} | B₂)·P(B₂)$
//             $= 0.95 × 0.01 + 0.10 × 0.99$
//             $= 0.0095 + 0.099$
//             $= 0.1085$

// About $10.85$% of tests come back positive.

// **Example 2: Manufacturing defects**

// A factory has three machines producing parts. Machine A makes 50% of parts with 2% defect rate. Machine B makes 30% with 3% defect rate. Machine C makes 20% with 5% defect rate.

// What's the probability a randomly selected part is defective?

// Cases: $B₁ =$ from $A$, $B₂ =$ from $B$, $B₃ =$ from $C$
// • $P(B₁) = 0.50, P(B₂) = 0.30, P(B₃) = 0.20$
// • $P(\\text{defective} | B₁) = 0.02$
// • $P(\\text{defective} | B₂) = 0.03$
// • $P(\\text{defective} | B₃) = 0.05$

// $P(\\text{defective}) = 0.02 × 0.50 + 0.03 × 0.30 + 0.05 × 0.20$
//              $= 0.010 + 0.009 + 0.010$
//              $= 0.029$

// $2.9$% of all parts are defective.

// **Example 3: Weather scenarios**

// Tomorrow will be sunny, cloudy, or rainy with probabilities 0.6, 0.3, and 0.1. You'll go running with probability 0.8 if sunny, 0.5 if cloudy, and 0.1 if rainy.

// What's the probability you go running tomorrow?

// Cases: $B₁ =$ sunny, $B₂ = $cloudy, $B₃ =$ rainy
// • $P(B₁) = 0.6, P(B₂) = 0.3, P(B₃) = 0.1$
// • $P(\\text{run} | B₁) = 0.8$
// • $P(\\text{run} | B₂) = 0.5$
// • $P(\\text{run} | B₃) = 0.1$

// $P(\\text{run}) = 0.8 × 0.6 + 0.5 × 0.3 + 0.1 × 0.1$
//        $= 0.48 + 0.15 + 0.01$
//        $= 0.64$

// $64$% chance you'll go running.

// In each example, the total probability emerges from weighted contributions across distinct scenarios.`,
//       before:``,
//       after:``,
  
//     },
//     why:{
  
//       title:`Why the Law Works`,
//       content:`
// The law follows from three fundamental facts about how probability behaves.

// **Fact 1: Exactly one case occurs**

// The cases $B₁, B₂, ..., Bₙ$ partition the sample space. They're disjoint and exhaustive. Every outcome belongs to exactly one case. When you run the experiment, one and only one case happens.

// **Fact 2**: $A$ **overlaps each case separately**

// The event $A$ might occur in any of the cases. We can split A into pieces: the part that happens in $B₁$, the part in $B₂$, and so on. These pieces are $A ∩ B₁, A ∩ B₂, ..., A ∩ Bₙ$.

// **Fact 3: Disjoint pieces add**

// Since the cases don't overlap, the pieces of A don't overlap either. When you have disjoint events, their probabilities add:

// $$P(A) = P(A ∩ B₁) + P(A ∩ B₂) + ... + P(A ∩ Bₙ)$$

// Now use the definition of conditional probability. We know $P(A ∩ Bᵢ) = P(A | Bᵢ)·P(Bᵢ)$. Substitute this into the sum:

// $$P(A) = P(A | B₁)·P(B₁) + P(A | B₂)·P(B₂) + ... + P(A | Bₙ)·P(Bₙ)$$

// That's the law of total probability.

// **The deep intuition:**

// You're not doing anything clever. You're just acknowledging that $A$ happens "in pieces" across the cases, and probability naturally adds across those disjoint pieces. The conditional probabilities weight each piece by how much of $A$ falls in that case. The case probabilities weight by how likely each case is to occur.

// It's the simplest possible accounting: count every way $A$ can happen, weight by likelihood, sum the contributions. Nothing more.`,
//       before:``,
//       after:``,
  
//     },
//     connection:{
  
//       title:`Connection to Conditional Probability`,
//       content:`
// Total probability is built entirely from conditional probabilities. It shows how an unconditional probability emerges from conditional pieces.

// **Conditional probability tells you:**

// Given that you're in a specific case, what's the probability of the event? That's $P(A | Bᵢ)$.

// **Total probability tells you:**

// When you don't know which case you're in, combine the conditional probabilities across all cases, weighted by how likely each case is.

// **The relationship:**

// $$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$$

// The left side is unconditional — no assumptions about which case occurred.
// The right side is entirely conditional — every $P(A | Bᵢ)$ assumes you know the case.

// Total probability is the bridge. It reconstructs the unconditional probability from conditional pieces.

// **Why this matters:**

// Often, conditional probabilities are easier to know or estimate than unconditional ones. If you can break a problem into cases where each case has clear conditional probabilities, total probability lets you work backward to the overall answer.

// Medical testing works this way. You know accuracy rates conditional on disease status. Total probability combines them to find the overall test-positive rate.

// Manufacturing works this way. You know defect rates conditional on which machine produced the part. Total probability gives the overall defect rate.

// Weather prediction works this way. You know behavior conditional on weather conditions. Total probability gives overall behavior.

// Conditional probability is the foundation. Total probability is the mechanism that builds upward from it.`,
//       before:``,
//       after:``,
  
//     },
//     chain:{
  
//       title:`Chain Rule as a Complementary Mechanism`,
//       content:`
// Total probability and the chain rule work together but serve different purposes.

// **Chain rule: multiply along a path**

// The chain rule breaks a joint probability into a sequence of conditional steps:

// $$P(A ∩ B) = P(A | B)·P(B)$$

// Or for longer sequences:

// $$P(A ∩ B ∩ C) = P(A | B ∩ C)·P(B | C)·P(C)$$

// You multiply conditional probabilities along a specific pathway to get the joint probability of that pathway.

// **Total probability: add across paths**

// Total probability adds contributions from different pathways:

// $$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$$

// Each term $P(A | Bᵢ)·P(Bᵢ)$ is actually $P(A ∩ Bᵢ)$ by the chain rule. So total probability is summing $P(A ∩ Bᵢ)$ across all cases.

// **How they work together:**

// • Chain rule: multiply down a single branch of the probability tree
// • Total probability: add across multiple branches

// In a probability tree, you multiply along each path (chain rule) to get that path's probability. Then you add across paths (total probability) to get the overall probability of the endpoint.

// **Why both matter:**

// Chain rule builds joint probabilities from conditional pieces.
// Total probability aggregates those joint probabilities across cases.

// Together, they form the computational foundation for Bayes' theorem. Bayes uses the chain rule in the numerator and total probability in the denominator.`,
//       before:``,
//       after:``,
  
//     },
//     bayes:{
//       title:`Relationship to Bayes' Theorem`,
//       content:`
// Bayes' theorem cannot exist without total probability. They're inseparable.

// **Bayes' theorem:**

// $$P(Bᵢ | A) = P(A | Bᵢ)·P(Bᵢ) / P(A)$$

// This reverses conditioning: you know $P(A | Bᵢ)$ but want $P(Bᵢ | A)$.

// **Where total probability enters:**

// The denominator $P(A)$ is computed using total probability:

// $$P(A) = ∑ P(A | Bⱼ)·P(Bⱼ)$$

// The sum runs over all cases, giving:

// $$P(Bᵢ | A) = P(A | Bᵢ)·P(Bᵢ) / [∑ P(A | Bⱼ)·P(Bⱼ)]$$

// **Why this matters:**

// The numerator uses the chain rule for one specific case.
// The denominator uses total probability summed across all cases.

// Without total probability, you have no way to compute $P(A)$ from the conditional pieces. Bayes would be incomplete.

// **The conceptual flow:**

// 1. You observe event $A$
// 2. You want to know which case $Bᵢ$ caused it (posterior probability)
// 3. You start with how likely each case is (prior: $P(Bᵢ)$)
// 4. You know how likely $A$ is in each case (likelihood: $P(A | Bᵢ)$)
// 5. Chain rule gives the numerator: $P(A | Bᵢ)·P(Bᵢ)$
// 6. Total probability normalizes across all cases: $∑ P(A | Bⱼ)·P(Bⱼ)$
// 7. The ratio gives the posterior: $P(Bᵢ | A)$

// Total probability ensures the posteriors sum to 1. It's the normalization constant that makes Bayes work.

// Bayes and total probability are two sides of the same reasoning framework. Total probability aggregates forward (from cases to outcome). Bayes inverts backward (from outcome to cases).`,
//       before:``,
//       after:``,
  
//     },
//     mistakes:{
//       title:`Common Mistakes`,
//       content:`
// **Using non-disjoint cases**

// The cases must be mutually exclusive. If $B₁$ and $B₂$ can both occur, you'll double-count probability. Example: splitting by "rain" and "bad weather" overlaps since rain is bad weather.

// Fix: ensure cases can't happen simultaneously.

// **Failing to cover the entire space**

// Cases must be exhaustive. If your cases don't account for every possibility, you'll underestimate $P(A)$.

// Example: dividing a population by "under 30" and "over 40" misses ages 30-40.

// Fix: verify cases partition the whole sample space.

// **Mixing conditional and unconditional probabilities**

// The formula requires $P(A | Bᵢ)$, not $P(A)$. Using unconditional probabilities breaks the calculation.

// Example: using $P(A)$ directly instead of $P(A | B₁)$, $P(A | B₂)$, etc.

// Fix: ensure every term inside the sum is properly conditioned.

// **Missing cases**

// Forgetting to include all relevant scenarios leads to incomplete sums.

// Example: considering only two machines when a third also produces parts.

// Fix: explicitly list all cases before computing.

// **Misapplying independence assumptions**

// Assuming $P(A | Bᵢ) = P(A)$ implies independence, which defeats the purpose of splitting into cases. If $A$ were independent of all cases, total probability would be trivial.

// Fix: only use total probability when the outcome depends on which case occurred.

// **Using wrong weights**

// The weights must be $P(Bᵢ)$, not $P(Bᵢ | A)$ or other quantities.

// Fix: verify you're using prior probabilities of cases, not posteriors.

// Each mistake violates the fundamental structure: a valid partition with properly weighted conditional contributions.`,
//       before:``,
//       after:``,
  
//     },
//     matters:{
//       title:`Why Total Probability Matters in Practice`,
//       content:`
// Real-world processes rarely operate under single, uniform conditions. They involve subgroups, states, or scenarios that behave differently.

// **In data science and machine learning:**

// Classification algorithms compute P(class | features) using Bayes, which requires P(features) from total probability. Mixture models represent data as coming from multiple sources, each contributing according to total probability. Ensemble methods combine predictions from different models using weighted averages — the same structure as total probability.

// **In medicine and public health:**

// Disease prevalence varies across demographics. Treatment effectiveness differs by patient subgroup. Risk assessment requires accounting for multiple pathways to an outcome. Total probability combines these conditional effects to give population-level estimates.

// **In reliability and engineering:**

// Systems fail through multiple failure modes. Each mode has its own probability conditional on operating conditions. Total system reliability comes from summing over all failure pathways, weighted by how often each condition occurs.

// **In finance and risk management:**

// Investment returns depend on economic states. Default probabilities vary by credit rating and industry. Portfolio risk aggregates conditional risks across different market scenarios. Total probability provides the framework for these calculations.

// **In forecasting and prediction:**

// Weather models combine forecasts conditional on different atmospheric patterns. Economic forecasts account for different policy scenarios. Any prediction involving uncertainty about underlying conditions uses total probability implicitly.

// **The common pattern:**

// You have data from mixed sources, outcomes that depend on hidden states, or processes with multiple pathways. Direct calculation of overall probabilities is hard. But conditional probabilities within each case are manageable. Total probability bridges from the manageable conditional pieces to the overall answer you need.

// Without this framework, you'd be forced to treat heterogeneous systems as if they were uniform. Total probability lets you respect the structure of real-world complexity.`,
//       before:``,
//       after:``,
  
//     },
//     other:{
//       title:`Connections to Other Ideas`,
//       content:`
// Total probability connects to fundamental concepts across probability theory.

// **Conditional probability:**
// Total probability is built entirely from conditional pieces. It shows how to reconstruct unconditional probabilities from conditional ones.

// **Chain rule:**
// Each term $P(A | Bᵢ)·P(Bᵢ)$ equals $P(A ∩ Bᵢ)$ by the chain rule. Total probability sums these joint probabilities across cases.

// **Bayes' theorem:**
// Bayes uses total probability as its denominator. The normalization constant $P(A)$ comes from summing $P(A | Bᵢ)·P(Bᵢ)$ over all cases.

// **Partitions:**
// Total probability requires a partition — disjoint, exhaustive cases. Any partition of the sample space enables total probability reasoning.

// **Mixture distributions:**
// A mixture distribution is a probability distribution formed by combining multiple component distributions, weighted by mixing probabilities. This is exactly the structure of total probability.

// **Weighted averages:**
// The formula $P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$ is a weighted average of conditional probabilities, with weights $P(Bᵢ)$. The overall probability is the expectation of $P(A | B)$ over the distribution of $B$.

// **Joint probability:**
// Total probability decomposes $P(A)$ into pieces $P(A ∩ Bᵢ)$. It marginalizes over the cases: $P(A) = ∑ P(A ∩ Bᵢ)$.

// **Law of total expectation:**
// The expectation version states $E[X] = ∑ E[X | Bᵢ]·P(Bᵢ)$. Same structure, different quantity.

// **Independence:**
// If $A$ is independent of all $Bᵢ$, then $P(A | Bᵢ) = P(A)$ for all $i$, and total probability becomes trivial: $P(A) = P(A)·∑ P(Bᵢ) = P(A)$. The interesting cases involve dependence.

// Total probability sits at the center of a web of interconnected ideas. Master it, and the rest of probability theory becomes clearer.`,
//       before:``,
//       after:``,
  
//     },
//     obj4:{
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     },


//     obj5:{
  
//       title:``,
//       content:``,
//       before:``,
//       after:``,
  
//     }
  
//   }


//   const introContent = {
//     id: "intro",
//     title: "Splitting Probability Across Cases",
//     content: `
// Some probability questions involve several different ways an outcome can occur. Instead of treating the situation as a single block, it is often clearer to break it into separate cases and look at how each case contributes to the overall probability.

// This idea is closely connected to conditional probability, because each case describes the event "if this situation happens, what is the chance of the outcome?" The law of total probability combines those conditional pieces into one overall value.

// This structure also sets the stage for Bayes' theorem. Bayes reverses conditional probabilities, but it relies on the same breakdown of cases that total probability provides. Together, these ideas form one of the main building blocks of probabilistic reasoning.
// `
//   }

//   return {
//     props: {
//       sectionsContent,
//       introContent,
//       faqQuestions,
//       schemas,
//       seoData: {
//         title: "Law of Total Probability: Weighted Case Analysis | Learn Math Class",
//         description: "Learn the law of total probability: when to use, splitting probability across cases, formula, diagrams, examples, relationship to Bayes' theorem and chain rule, practical applications, and common mistakes.",
//         keywords: keyWords.join(", "),
//         url: "/probability/total-probability",
//         name: "Law of Total Probability"
//       }
//     }
//   }
// }

// export default function TotalProbabilityPage({seoData, sectionsContent, introContent, faqQuestions, schemas}) {

    
//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//           sectionsContent.obj0.after,
//         ]
//     },
//     {
//         id:'when',
//         title:sectionsContent.when.title,
//         link:'',
//         content:[
//           sectionsContent.when.content,
//         ]
//     },
//     {
//         id:'cases',
//         title:sectionsContent.cases.title,
//         link:'',
//         content:[
//           sectionsContent.cases.content,
//         ]
//     },
//     {
//         id:'notation',
//         title:sectionsContent.notation.title,
//         link:'',
//         content:[
//           sectionsContent.notation.content,
//           sectionsContent.notation.after,
//         ]
//     },
//     {
//         id:'law',
//         title:sectionsContent.law.title,
//         link:'',
//         content:[
//           sectionsContent.law.content,
//         ]
//     },
//     {
//         id:'diagram',
//         title:sectionsContent.diagram.title,
//         link:'',
//         content:[
//           sectionsContent.diagram.content,
//         ]
//     },
//     {
//         id:'examples',
//         title:sectionsContent.examples.title,
//         link:'',
//         content:[
//           sectionsContent.examples.content,
//         ]
//     },
//     {
//         id:'why',
//         title:sectionsContent.why.title,
//         link:'',
//         content:[
//           sectionsContent.why.content,
//         ]
//     },
//     {
//         id:'connection',
//         title:sectionsContent.connection.title,
//         link:'',
//         content:[
//           sectionsContent.connection.content,
//         ]
//     },
//     {
//         id:'chain',
//         title:sectionsContent.chain.title,
//         link:'',
//         content:[
//           sectionsContent.chain.content,
//         ]
//     },
//     {
//         id:'bayes',
//         title:sectionsContent.bayes.title,
//         link:'',
//         content:[
//           sectionsContent.bayes.content,
//         ]
//     },
//     {
//         id:'mistakes',
//         title:sectionsContent.mistakes.title,
//         link:'',
//         content:[
//           sectionsContent.mistakes.content,
//         ]
//     },
//     {
//         id:'matters',
//         title:sectionsContent.matters.title,
//         link:'',
//         content:[
//           sectionsContent.matters.content,
//         ]
//     },
//     {
//         id:'other',
//         title:sectionsContent.other.title,
//         link:'',
//         content:[
//           sectionsContent.other.content,
//         ]
//     },
//     // {
//     //     id:'',
//     //     title:'',
//     //     link:'',
//     //     content:''
//     // },
// ]

//   return (
//    <>
//    <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />
  
//   <meta property="og:title" content={seoData.title} />
//   <meta property="og:description" content={seoData.description} />
//   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
//   <meta property="og:type" content="article" />
//   <meta property="og:site_name" content="Learn Math Class" />
  
//   <meta name="twitter:card" content="summary" />
//   <meta name="twitter:title" content={seoData.title} />
//   <meta name="twitter:description" content={seoData.description} />
  
//   <meta name="robots" content="index, follow" />
  
//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.learningResource)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.breadcrumb)
//     }}
//   />

//   <script 
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{ 
//       __html: JSON.stringify(schemas.faq)
//     }}
//   />
// </Head>
//    {/* <GenericNavbar/> */}
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar 
//            side='right'
//            // topOffset='65px' 
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          /> 
//    <Breadcrumb/>
//    <br/>
//    <br/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Total Probability</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "siblings"
//          secondaryNavTitle="More in Probability Section"
   
//    />
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection 
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//      <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


// tables-optimized: v4 | 2026-05-22 | 5 tables (when aggregation, examples aggregation, bayes comparison, mistakes aggregation, summary capstone)
import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../../pages/pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderFunctionPlotV4 from '@/app/utils/illustrations/functions/graphs/functionPlot.v4'
import totalProbabilityDiagrams from '@/app/components/probability/total-probability/totalProbabilityDiagrams'
import partitionVennDiagrams from '@/app/components/probability/conditional-probability-demo/partitionVennDiagrams'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import probEventsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/probability-events-rules'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import ConceptMap from '@/app/components/infographics/ConceptMap/ConceptMap'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  hubDescription: "The law of total probability splits a probability across a set of cases. The page explains when you need it, the formula and notation, how to read it on tree diagrams and tables, why it works, how it connects to conditional probability and the chain rule, its role in Bayes' theorem and the common mistakes.",
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="64" height="44" rx="3" fill="#ffffff" stroke="#185FA5" stroke-width="1"/><line x1="29" y1="8" x2="29" y2="52" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><line x1="51" y1="8" x2="51" y2="52" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><ellipse cx="40" cy="30" rx="26" ry="10" fill="#FAC775" fill-opacity="0.6" stroke="#854F0B" stroke-width="1.1"/><line x1="29" y1="8" x2="29" y2="52" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><line x1="51" y1="8" x2="51" y2="52" stroke="#185FA5" stroke-width="1" stroke-linecap="round"/><text x="18" y="17" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle" font-style="italic">A&#8321;</text><text x="40" y="17" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle" font-style="italic">A&#8322;</text><text x="61" y="17" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle" font-style="italic">A&#8323;</text><text x="40" y="33" font-family="Georgia,serif" font-size="7" fill="#854F0B" text-anchor="middle" font-style="italic">B</text><text x="40" y="66" font-family="Georgia,serif" font-size="6.8" fill="#042C53" text-anchor="middle" font-style="italic">P(B) = &#931; P(B|A&#7522;)P(A&#7522;)</text></svg>`,
}

const cm_totalProbabilityRelated = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","link":"#2563EB"},"hub":{"center":{"name":"Total probability","sub":"$P(A) = \\sum P(A \\mid B_i)\\,P(B_i)$"},"groups":[{"name":"What it is built from","items":[{"name":"Conditional probability","href":"/probability/conditional-probability","why":"it is built entirely from conditional pieces"},{"name":"Chain rule","href":"/probability/rules#multy","why":"each term $P(A \\mid B_i)\\,P(B_i)$ equals $P(A \\cap B_i)$"},{"name":"Partitions","href":"/probability/events#relations","why":"the cases must be disjoint and exhaustive"},{"name":"Joint probability","href":"/probability/joint-probability","why":"$P(A) = \\sum P(A \\cap B_i)$, summed over the cases"}]},{"name":"Where it is used","items":[{"name":"Bayes' theorem","href":"/probability/bayes-theorem#total","why":"uses total probability as its denominator"}]},{"name":"The same structure","items":[{"name":"Mixture distributions","href":"/probability/distributions","why":"components weighted by mixing probabilities"},{"name":"Weighted averages","href":"/probability/expected-value","why":"conditional probabilities weighted by $P(B_i)$"},{"name":"Law of total expectation","href":"/probability/expected-value","why":"$E[X] = \\sum E[X \\mid B_i]\\,P(B_i)$"}]},{"name":"When it adds nothing","items":[{"name":"Independence","href":"/probability/independence","why":"if $A$ is independent of every $B_i$, the sum is just $P(A)$"}]}]}};

import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import ProofSteps from '@/app/components/infographics/ProofSteps/ProofSteps'

// FeatureMatrix 2026-11-14: replaces the table whenTable ("When You Need Total Probability"); converted from the table's own cells.
const fm_whenTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Pattern","features":[{"id":"c1","name":"Characteristic cases","type":"text"},{"id":"c2","name":"Example domain","type":"text"}],"items":[{"id":"r1","name":"Outcome depends on a hidden state","values":{"c1":"disease present vs absent; machine in good vs degraded condition","c2":"diagnostic testing, machine reliability"}},{"id":"r2","name":"Data from mixed sources","values":{"c1":"subgroups with different behavior — age groups, regions, demographics","c2":"survey aggregation, population studies"}},{"id":"r3","name":"Unknown underlying condition","values":{"c1":"several possible operating states, each with its own failure rate","c2":"equipment monitoring, quality control"}},{"id":"r4","name":"Multiple pathways to an outcome","values":{"c1":"an event can occur through several independent routes, each with its own probability","c2":"delivery delays, system failures, route-based risk"}}]};
import FormulaSheet from '@/app/components/infographics/FormulaSheet/FormulaSheet'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'

// FeatureMatrix 2026-11-14: replaces the table mistakesTable ("Common Mistakes"); converted from the table's own cells.
const fm_mistakesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Mistake","features":[{"id":"c1","name":"What goes wrong","type":"text"},{"id":"c2","name":"Fix","type":"text"}],"items":[{"id":"r1","name":"Non-disjoint cases","values":{"c1":"overlapping cases cause probability to be counted twice","c2":"check that every Bᵢ ∩ Bⱼ = ∅ for i ≠ j"}},{"id":"r2","name":"Incomplete partition","values":{"c1":"missing outcomes lead to an underestimate of P(A)","c2":"verify that the union of all Bᵢ covers the whole sample space"}},{"id":"r3","name":"Mixing conditional and unconditional","values":{"c1":"using P(A) where P(A | Bᵢ) is required breaks the formula","c2":"every term inside the sum must be a true conditional probability"}},{"id":"r4","name":"Missing a case","values":{"c1":"the sum runs over fewer cases than actually exist","c2":"enumerate every Bᵢ explicitly before computing"}},{"id":"r5","name":"Misapplied independence","values":{"c1":"assuming P(A | Bᵢ) = P(A) makes the law trivial","c2":"apply the law only when A's probability genuinely varies across cases"}},{"id":"r6","name":"Wrong weight","values":{"c1":"using P(Bᵢ | A) (a posterior) instead of P(Bᵢ) (a prior)","c2":"weights are unconditional prior probabilities of the cases"}}]};

// FeatureMatrix 2026-11-14: replaces the table bayesTable ("Relationship to Bayes' Theorem"); converted from the table's own cells.
const fm_bayesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Tool","features":[{"id":"c1","name":"Formula","type":"text"},{"id":"c2","name":"Operation","type":"text"},{"id":"c3","name":"Direction","type":"text"}],"items":[{"id":"r1","name":"Chain rule","values":{"c1":"P(A ∩ B) = P(A | B) · P(B)","c2":"multiplies along a single path","c3":"combines case + outcome into a joint probability"}},{"id":"r2","name":"Total probability","values":{"c1":"P(A) = &Sigma;ᵢ P(A | Bᵢ) · P(Bᵢ)","c2":"adds contributions across all paths","c3":"aggregates forward (cases → outcome)"}},{"id":"r3","name":"Bayes' theorem","values":{"c1":"P(Bᵢ | A) = P(A | Bᵢ) · P(Bᵢ) / P(A)","c2":"divides one path's contribution by the total","c3":"inverts backward (outcome → cases)"}}]};

// FeatureMatrix 2026-11-14: replaces the table examplesTable ("Examples"); converted from the table's own cells.
const fm_examplesTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Example","features":[{"id":"c1","name":"Cases (Bᵢ)","type":"text"},{"id":"c2","name":"Weights P(Bᵢ)","type":"text"},{"id":"c3","name":"Conditionals P(A | Bᵢ)","type":"text"},{"id":"c4","name":"P(A)","type":"text"}],"items":[{"id":"r1","name":"Medical test (positive)","values":{"c1":"has disease / healthy","c2":"0.01 / 0.99","c3":"0.95 / 0.10","c4":"0.1085"}},{"id":"r2","name":"Manufacturing (defective)","values":{"c1":"machine A / B / C","c2":"0.50 / 0.30 / 0.20","c3":"0.02 / 0.03 / 0.05","c4":"0.029"}},{"id":"r3","name":"Weather → running","values":{"c1":"sunny / cloudy / rainy","c2":"0.6 / 0.3 / 0.1","c3":"0.8 / 0.5 / 0.1","c4":"0.64"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page. Skills marked \"On this page\" are taught above.",
  groups: [
    { title: "Taught on this page", items: [
      { skill: "Use the law of total probability", href: "/probability/methods/total-probability", desc: "Split into cases, find the chance of the event in each case, weight by the case and add.", level: "composite", here: "#law" },
    ] },
    { title: "More probability methods", items: [
      { skill: "Use Bayes' theorem", href: "/probability/methods/bayes-theorem", desc: "Reverse a conditional probability: from P(evidence given cause) to P(cause given evidence).", level: "composite" },
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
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
  const { pageTheorems } = await getPageRuleData('/probability/total-probability')

  const keyWords = [
    'total probability',
    'law of total probability',
    'conditional probability',
    'partition probability',
    'disjoint cases probability',
    'exhaustive cases',
    'weighted probability',
    'probability tree',
    'Bayes theorem total probability',
    'chain rule probability',
    'mixture distribution',
    'marginal probability',
    'case-based probability reasoning',
    'total probability formula'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- v4 TABLES ----------

  // when — aggregation: 4 use-case patterns × characteristic structure × example domain
  const whenTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Pattern</th>
      <th style="${tableHeaders.aggregation}">Characteristic cases</th>
      <th style="${tableHeaders.aggregation}">Example domain</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Outcome depends on a hidden state</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">disease present vs absent; machine in good vs degraded condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">diagnostic testing, machine reliability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Data from mixed sources</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">subgroups with different behavior &mdash; age groups, regions, demographics</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">survey aggregation, population studies</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Unknown underlying condition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">several possible operating states, each with its own failure rate</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">equipment monitoring, quality control</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Multiple pathways to an outcome</td>
      <td style="padding: 12px 15px; color: #34495e;">an event can occur through several independent routes, each with its own probability</td>
      <td style="padding: 12px 15px; color: #34495e;">delivery delays, system failures, route-based risk</td>
    </tr>
  </tbody>
</table>
`

  // examples — aggregation: 3 worked examples × partition × weights × conditionals × result
  const examplesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Example</th>
      <th style="${tableHeaders.aggregation}">Cases (B<sub>i</sub>)</th>
      <th style="${tableHeaders.aggregation}">Weights P(B<sub>i</sub>)</th>
      <th style="${tableHeaders.aggregation}">Conditionals P(A | B<sub>i</sub>)</th>
      <th style="${tableHeaders.aggregation}">P(A)</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Medical test (positive)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">has disease / healthy</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.01 / 0.99</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.95 / 0.10</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.1085</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Manufacturing (defective)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">machine A / B / C</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.50 / 0.30 / 0.20</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.02 / 0.03 / 0.05</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">0.029</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Weather &rarr; running</td>
      <td style="padding: 12px 15px; color: #34495e;">sunny / cloudy / rainy</td>
      <td style="padding: 12px 15px; color: #34495e;">0.6 / 0.3 / 0.1</td>
      <td style="padding: 12px 15px; color: #34495e;">0.8 / 0.5 / 0.1</td>
      <td style="padding: 12px 15px; color: #34495e;">0.64</td>
    </tr>
  </tbody>
</table>
`

  // bayes — comparison: 3-way contrast chain rule vs total probability vs Bayes
  const bayesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Tool</th>
      <th style="${tableHeaders.comparison}">Formula</th>
      <th style="${tableHeaders.comparison}">Operation</th>
      <th style="${tableHeaders.comparison}">Direction</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Chain rule</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A &cap; B) = P(A | B) &middot; P(B)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">multiplies along a single path</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combines case + outcome into a joint probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Total probability</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = &Sigma;<sub>i</sub> P(A | B<sub>i</sub>) &middot; P(B<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">adds contributions across all paths</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aggregates forward (cases &rarr; outcome)</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Bayes&apos; theorem</td>
      <td style="padding: 12px 15px; color: #34495e;">P(B<sub>i</sub> | A) = P(A | B<sub>i</sub>) &middot; P(B<sub>i</sub>) / P(A)</td>
      <td style="padding: 12px 15px; color: #34495e;">divides one path&apos;s contribution by the total</td>
      <td style="padding: 12px 15px; color: #34495e;">inverts backward (outcome &rarr; cases)</td>
    </tr>
  </tbody>
</table>
`

  // mistakes — aggregation: 6 common errors × what goes wrong × fix
  const mistakesTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Mistake</th>
      <th style="${tableHeaders.aggregation}">What goes wrong</th>
      <th style="${tableHeaders.aggregation}">Fix</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Non-disjoint cases</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">overlapping cases cause probability to be counted twice</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check that every B<sub>i</sub> &cap; B<sub>j</sub> = &empty; for i &ne; j</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Incomplete partition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">missing outcomes lead to an underestimate of P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">verify that the union of all B<sub>i</sub> covers the whole sample space</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Mixing conditional and unconditional</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">using P(A) where P(A | B<sub>i</sub>) is required breaks the formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every term inside the sum must be a true conditional probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Missing a case</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the sum runs over fewer cases than actually exist</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">enumerate every B<sub>i</sub> explicitly before computing</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Misapplied independence</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">assuming P(A | B<sub>i</sub>) = P(A) makes the law trivial</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">apply the law only when A&apos;s probability genuinely varies across cases</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Wrong weight</td>
      <td style="padding: 12px 15px; color: #34495e;">using P(B<sub>i</sub> | A) (a posterior) instead of P(B<sub>i</sub>) (a prior)</td>
      <td style="padding: 12px 15px; color: #34495e;">weights are unconditional prior probabilities of the cases</td>
    </tr>
  </tbody>
</table>
`

  // summary capstone: 10 key aspects × formula/principle × note
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 100%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Aspect</th>
      <th style="${tableHeaders.summary}">Formula or principle</th>
      <th style="${tableHeaders.summary}">Note</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">What it computes</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the unconditional probability of event A</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Discrete formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = &Sigma;<sub>i</sub> P(A | B<sub>i</sub>) &middot; P(B<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">conditional &times; weight, summed over the cases</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Continuous formula</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = &int; P(A | B = b) f(b) db</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the conditioning variable has density f(b)</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Required structure</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">&cup; B<sub>i</sub> = &Omega;,&nbsp;&nbsp;B<sub>i</sub> &cap; B<sub>j</sub> = &empty; for i &ne; j</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cases must be both exhaustive and disjoint</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Each term means</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A | B<sub>i</sub>) &middot; P(B<sub>i</sub>) = P(A &cap; B<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the chain rule converts a term into a joint probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equivalent form</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = &Sigma;<sub>i</sub> P(A &cap; B<sub>i</sub>)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">marginalizing the joint distribution over the partition</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Direction</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">cases &rarr; outcome</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">aggregates conditional pieces forward into the overall probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Role in Bayes&apos; theorem</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">denominator of P(B<sub>i</sub> | A)</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">supplies the normalization constant that makes posteriors sum to 1</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Statistical interpretation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">P(A) = E[P(A | B)]</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a weighted average &mdash; the expectation of a conditional probability</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Typical use</td>
      <td style="padding: 12px 15px; color: #34495e;">hidden state, mixed source, multiple pathway</td>
      <td style="padding: 12px 15px; color: #34495e;">apply whenever the outcome depends on which case occurs</td>
    </tr>
  </tbody>
</table>
`

  // FAQ pass: the law itself, when to use it, the Bayes relationship and
  // the chain-rule comparison each name their own h2 — and the Bayes page
  // already owns the denominator role. Kept the partition requirements,
  // which the events page deferred here and which no heading serves, and
  // added the notation section's reading traps. Four, not padded to five:
  // the tree-diagram rule belongs to /probability/tree-diagrams.
  // FAQ pass 2026-10-31: kept all four. Added the weighted-not-plain average
  // (the 3.5% versus 3.2% opening example), the kidney-stone fact box
  // (Simpson's paradox) and the HH-versus-HT fact box under the expectation
  // version; no heading asks any of them.
  const faqQuestions = {
    obj1: {
      question: "What makes a valid set of cases in total probability?",
      answer: "The cases must form a partition: disjoint and exhaustive. Disjoint means no two overlap, so no outcome is counted twice; exhaustive means their union is the whole sample space, so nothing is missed. Simply listing B₁, …, Bₙ names candidates, not a partition — and the law silently returns a wrong answer if the cases leak coverage or double-count.",
      sectionId: "cases"
    },
    obj2: {
      question: "How do you know which event goes inside the conditioning bar?",
      answer: "Go by the grammar, not the letters. The target — the thing whose probability you want — stands outside the bar in every term. The cases stand inside the bar and also appear alone as the weights. Memorizing “P(A) equals a sum over the B's” breaks as soon as a source trades letters, which [Bayes' theorem](!/probability/bayes-theorem#notation) does routinely.",
      sectionId: "notation"
    },
    obj3: {
      question: "How does the law of total probability work for continuous variables?",
      answer: "The sum becomes an integral: P(A) = ∫ P(A | B = b) f(b) db. The partition refines to infinitely many hairline cases, and each case's weight becomes a density times db. It is not a sum with more terms — every P(B = b) is zero, so the density replaces the probability rather than approximating it, and the conditional rests on a limiting construction rather than the ratio formula.",
      sectionId: "notation"
    },
    obj4: {
      question: "Why does the disjointness condition specify i ≠ j?",
      answer: "Because without it the condition would be self-defeating. Bᵢ ∩ Bⱼ = ∅ is meant to say that any two distinct cases never overlap; if i and j were allowed to be equal it would also demand Bᵢ ∩ Bᵢ = ∅, forcing every case to be empty. The subscript-pair convention is doing real work here.",
      sectionId: "notation"
    },
    obj5: {
      question: "Why can't you just average the case probabilities?",
      answer: "Because the cases are usually not equally likely, and the law weights each one by its probability. Machine 1 makes 60% of the parts with a 2% defect rate, machine 2 makes 40% with 5%. The plain average, 3.5%, counts both machines equally; the law gives $0.6 \\cdot 0.02 + 0.4 \\cdot 0.05 = 0.032$, or 3.2%. A plain average is right only when every case has the same probability.",
      sectionId: "cases"
    },
    obj6: {
      question: "How can a treatment do better in every group but worse overall?",
      answer: "Through unequal weights, an effect known as Simpson's paradox. In a 1986 kidney-stone study, open surgery beat the keyhole method on small stones, 93% against 87%, and on large stones, 73% against 69%, yet lost overall, 78% against 83%. Each overall rate is a weighted average of its group rates, and surgery was given mostly to the harder large stones, so its average leaned on the lower rate.",
      sectionId: "matters"
    },
    obj7: {
      question: "Why does HH take longer to appear than HT?",
      answer: "Because a miss costs more on the way to HH. Both patterns need a first head. After it, a tail ruins HH and starts the wait over, while another head does not ruin HT, since a head is still in place. Splitting on the tosses with the expectation version of the law, $E[X] = \\sum E[X \\mid B_i]\\,P(B_i)$, gives an average wait of 6 fair-coin tosses for HH and 4 for HT.",
      sectionId: "other"
    }
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": "Law of Total Probability",
      "description": "Learn the law of total probability: when to use, splitting probability across cases, formula, diagrams, examples, relationship to Bayes' theorem and chain rule, practical applications, and common mistakes.",
      "url": "https://www.learnmathclass.com/probability/total-probability",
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
        "name": "Total Probability"
      },
      "teaches": [
        "When to use total probability: outcomes depending on different cases",
        "Splitting probability across disjoint, exhaustive cases",
        "Notation: A, Bᵢ, P(A|Bᵢ), P(Bᵢ), weighted contributions",
        "The law: P(A) = Σ P(A|Bᵢ)·P(Bᵢ)",
        "Diagrammatic representations: trees, partitions, tables",
        "Examples: medical testing, manufacturing, weather scenarios",
        "Why the law works: disjoint pieces add, conditional probability",
        "Connection to conditional probability and chain rule",
        "Relationship to Bayes' theorem: denominator normalization",
        "Common mistakes: non-disjoint cases, incomplete partitions",
        "Practical applications: data science, medicine, reliability, finance",
        "Connections: mixture distributions, weighted averages, marginal probability"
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
          "name": "Total Probability",
          "item": "https://www.learnmathclass.com/probability/total-probability"
        }
      ]
    }
  }

  // Concept introduction (section "cases", "Splitting a Probability Across
  // Cases") — template H, open question. Running instance: two machines,
  // 60% of parts at 2% defective and 40% at 5%; overall 3.2%, not 3.5%. Old
  // cases text is kept in sectionsContent.cases, unused; its nine blocks and
  // the u_cases_0 demo frame with its line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciPartsTable = ciTableOpen(['out of 1,000 parts', 'parts made', 'defect rate', 'defective parts']) +
    ciRow(['machine 1', '600', '2%', '12']) +
    ciRow(['machine 2', '400', '5%', '20'], { shade: true }) +
    ciRow(['all parts', '1,000', '32 / 1,000 = 3.2%', '32'], { last: true, color: '#2563EB', cols: [2] }) +
    '</tbody></table>'

  const sectionsContent={

    obj0: {
  title: `Key Terms`,
  content: `
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B_i)$, each term in the sum
- [Event](!/probability/definitions#event) — the event $A$ being decomposed
- [Disjoint Sets](!/probability/definitions#disjoint_sets) — partition elements must be pairwise disjoint
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — the required property of partition elements
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ applied throughout`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},

    when:{
      title:`When You Need Total Probability`,
      content:`
This reasoning applies whenever a system can be in different states, and each state affects the outcome differently.

**When the outcome depends on which case you're in:**
A diagnostic test's accuracy differs for people who actually have the disease versus those who don't. The overall rate of positive tests depends on both groups.

**When data comes from mixed sources:**
Survey results combine responses from different age groups, regions, or demographics. The overall pattern reflects contributions from each subgroup.

**When you don't know the underlying condition:**
A machine might be operating in good condition or degraded condition. Failure rates differ in each state, but if you don't know which state it's in, you need to consider both possibilities.

**When processes have multiple pathways:**
A delivery can be delayed by weather, traffic, or mechanical failure. Each pathway has its own probability, and the total delay probability accounts for all routes.

The intuition is always the same: the final probability is a **weighted blend** of case-specific probabilities. Each scenario contributes its piece, weighted by how likely that scenario is to occur in the first place.`,
      before:``,
      after:``,
  
  
    },
    cases:{
      title:`Splitting a Probability Across Cases`,
      content:`
The key idea: you can divide all possible outcomes into distinct, non-overlapping scenarios. Each scenario contributes part of the final probability.

Think of it like splitting a bill at a restaurant. The total amount comes from adding what each person pays. No overlap — each dollar is counted exactly once.

With probability, the sample space gets partitioned into separate cases. An event might occur in Case 1, Case 2, or Case 3. The event's total probability comes from adding its probability within each case.

**The core phenomenon:**

overall probability = sum of case-specific contributions

This isn't a formula yet — it's the conceptual structure. You're breaking one probability question into smaller, manageable pieces.

**Visual intuition:**

Imagine a probability tree where branches split into different scenarios. Or picture blocks of the sample space, each colored differently. The event overlaps multiple blocks, and you add up how much probability it captures from each.

Each case contributes its share, and those shares sum to give the complete picture. That's the phenomenon at the heart of total probability.`,
      before:``,
      after:``,
  
    },
  
    notation:{

      title:`Total Probability Notation`,
      lead:`The law's marks are the machinery of splitting: the two conditions that make a family of cases a partition, the sum whose every term is one branch of a tree, and the integral the sum becomes when the cases refine to single values. All of them are catalogued among the [probability symbols](!/math-symbols/probability).`,
      inherited:`$P(\\cdot)$ and the given-bar come from the [probability function](!/probability/probability-function#notation) and [conditional probability notation](!/probability/conditional-probability#notation); $\\Omega$ from [sample space notation](!/probability/sample-space#notation); plain $\\cup$, $\\cap$, $\\emptyset$ and complements from [set operations](!/set-theory/operations#notation); the summation sign from [sequence notation](!/algebra/sequences/arithmetic#notation).`,
      entries:[
        {
          id:'partition-marks',
          tex:`$\\bigcup_{i=1}^{n} B_i = \\Omega$, $B_i \\cap B_j = \\emptyset$`,
          read:`the cases tile the sample space: together they cover it, pairwise they never overlap`,
          means:`The words "disjoint and exhaustive" from **Splitting a Probability Across Cases** above, written as marks: the enlarged [union](!/set-theory/operations#notation) with index limits collects every case into the whole [sample space](!/probability/sample-space#notation), and the empty pairwise [intersection](!/set-theory/operations#notation) forbids overlap.`,
          cases:`The overlap condition carries a silent qualifier — $B_i \\cap B_j = \\emptyset$ holds for **every distinct pair** $i \\ne j$ — the subscript-pair convention meaning "any two distinct cases"; read without it, the condition would demand $B_i \\cap B_i = \\emptyset$ and annihilate every case. The big $\\bigcup$ is the set world's $\\sum$: same anatomy — running index below, stop above, collecting operator in front.`,
          confusedWith:`A mere list. Writing $B_1, \\dots, B_n$ only names candidates; the two conditions are what make them a **partition** — and the law's conclusion silently fails when the cases leak coverage or double-count an outcome.`,
        },
        {
          id:'weighted-sum',
          tex:`$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$`,
          read:`the probability of A: its chance within each case, times the weight of the case, summed`,
          means:`Each summand is one branch of the probability tree that **Diagrammatic Representations** below draws: multiply along the branch — the case's weight, then $A$'s chance inside it — and add across branches. Product inside, sum outside: the mark encodes the whole procedure.`,
          cases:`With only a case and its complement the sum shortens to $P(A \\mid B)\\,P(B) + P(A \\mid B^c)\\,P(B^c)$; and as [Bayes' theorem](!/probability/bayes-theorem#notation)'s denominator the identical expression serves a second career — written there with the letters traded, evidence outside the bar and hypotheses inside.`,
          confusedWith:`A letter pattern. Memorizing "$P(A)$ equals a sum over the $B$'s" breaks the moment a source trades letters — the [Bayes page](!/probability/bayes-theorem#notation) writes this same law in mirrored roles; what stays fixed is the grammar: target outside the bar, cases inside it and standing alone as weights.`,
        },
        {
          id:'continuous-form',
          tex:`$P(A) = \\int P(A \\mid B = b)\\,f(b)\\,db$`,
          read:`the continuous law: condition on each value, weight by density, integrate`,
          means:`The partition refined to infinitely many hairline cases: $\\sum$ becomes $\\int$, and the case weight $P(B_i)$ becomes a [density](!/probability/probability-function#notation) times $db$. The capitals inside the condition follow [random variable notation](!/probability/random-variables#notation): $B$ is the variable, $b$ one of its values.`,
          cases:`For a continuous variable the condition $B = b$ has probability zero, so $P(A \\mid B = b)$ cannot mean the ratio formula — it is defined by a limiting construction the notation quietly papers over; advanced texts flag the subtlety, elementary ones let the analogy carry it.`,
          confusedWith:`A sum with more terms. The integral is not "add up $P(A \\mid B\\!=\\!b) \\cdot P(B\\!=\\!b)$" — every $P(B = b)$ is zero; only density-times-$db$ makes the weights meaningful, which is why $f(b)$ replaces the probability rather than approximating it.`,
        },
      ],
      symbolsHref:`/math-symbols/probability`,
      symbolsLabel:`All probability symbols`,
      parentHref:`/probability`,
      parentLabel:`Probability`,
      before:``,
      after:``,

    },
    law:{
  
      title:`The Law of Total Probability`,
      content:`
Now we formalize the phenomenon described in the previous sections.

**Statement in words:**

If an event A can occur through several disjoint cases B₁, B₂, ..., Bₙ that cover the entire sample space, then the probability of A is the sum of its probability within each case, weighted by the probability of that case occurring.

**The formula:**`,
  contentAfterRule2: `
Or using summation notation:

@academic[formula_callout:Law of Total Probability
$$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$$
/probability/formulas#law_of_total_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

**What each term means:**

• $P(A | Bᵢ)·P(Bᵢ)$ is the contribution from case i
• $P(A | Bᵢ)$ tells you how likely A is in that case
• $P(Bᵢ)$ weights that contribution by how likely the case is
• The sum adds all contributions to get the total

**Discrete version:**

This is the form shown above, used when you have a finite or countable number of cases.

**Continuous version (conceptual):**

When the partition becomes continuous (like a range of values), the sum becomes an integral:


where $f(b)$ is the probability density of the conditioning variable.

This law expresses mathematically what we've already understood conceptually: probability distributes across cases, and the total comes from adding weighted contributions.`,
      before:``,
      after:``,
  
    },
    diagram:{
  
      title:`Diagrammatic Representations`,
      content:`
Total probability becomes clearer when visualized. Here are three ways to see the same idea.

**Probability tree:**

Start with the root. Branches split into the different cases $B₁, B₂, ..., Bₙ$, each labeled with $P(Bᵢ)$. From each case, further branches show whether A occurs or not, labeled with $P(A | Bᵢ)$ and $P(A' | Bᵢ)$.

To find $P(A)$, trace all paths that end in A. Multiply along each path, then add across paths. This gives the total probability formula naturally.

**Partition block diagram:**

Draw the sample space as a rectangle. Divide it vertically into blocks representing $B₁, B₂, ..., Bₙ$. The width of each block is proportional to $P(Bᵢ)$.

Now overlay the event $A$ as a horizontal band cutting across all blocks. The area of $A$ within each block represents $P(A ∩ Bᵢ)$. The total area of $A$ is the sum of these pieces.

**Table view (joint distribution):**

Create a table with cases as rows and outcomes ($A$ or $A'$) as columns. Fill in joint probabilities $P(A ∩ Bᵢ)$ and $P(A' ∩ Bᵢ)$.

The row totals are $P(Bᵢ)$. The column total for $A$ is $P(A)$ — which equals the sum of $P(A ∩ Bᵢ)$ down that column. Since $P(A ∩ Bᵢ) = P(A | Bᵢ)·P(Bᵢ)$, you see the total probability formula in the table structure.

All three diagrams show the same phenomenon: $A$'s probability distributes across cases, and you recover the total by adding contributions.`,
      before:``,
      after:``,
  
    },
    examples:{
  
      title:`Examples`,
      content:`
**Example 1: Medical testing**

A disease affects 1% of the population. A test is 95% accurate for infected people (true positive rate) and 90% accurate for healthy people (true negative rate, so 10% false positive rate).

What's the probability of testing positive?

Cases: $B₁$ = has disease, $B₂$ = healthy
• $P(B₁) = 0.01$, $P(B₂) = 0.99$
• $P(\\text{positive} | B₁) = 0.95$
• $P(\\text{positive} | B₂) = 0.10$

$P(\\text{positive}) = P(\\text{positive} | B₁)·P(B₁) + P(\\text{positive} | B₂)·P(B₂)$
            $= 0.95 × 0.01 + 0.10 × 0.99$
            $= 0.0095 + 0.099$
            $= 0.1085$

About $10.85$% of tests come back positive.

**Example 2: Manufacturing defects**

A factory has three machines producing parts. Machine A makes 50% of parts with 2% defect rate. Machine B makes 30% with 3% defect rate. Machine C makes 20% with 5% defect rate.

What's the probability a randomly selected part is defective?

Cases: $B₁ =$ from $A$, $B₂ =$ from $B$, $B₃ =$ from $C$
• $P(B₁) = 0.50, P(B₂) = 0.30, P(B₃) = 0.20$
• $P(\\text{defective} | B₁) = 0.02$
• $P(\\text{defective} | B₂) = 0.03$
• $P(\\text{defective} | B₃) = 0.05$

$P(\\text{defective}) = 0.02 × 0.50 + 0.03 × 0.30 + 0.05 × 0.20$
             $= 0.010 + 0.009 + 0.010$
             $= 0.029$

$2.9$% of all parts are defective.

**Example 3: Weather scenarios**

Tomorrow will be sunny, cloudy, or rainy with probabilities 0.6, 0.3, and 0.1. You'll go running with probability 0.8 if sunny, 0.5 if cloudy, and 0.1 if rainy.

What's the probability you go running tomorrow?

Cases: $B₁ =$ sunny, $B₂ =$ cloudy, $B₃ =$ rainy
• $P(B₁) = 0.6, P(B₂) = 0.3, P(B₃) = 0.1$
• $P(\\text{run} | B₁) = 0.8$
• $P(\\text{run} | B₂) = 0.5$
• $P(\\text{run} | B₃) = 0.1$

$P(\\text{run}) = 0.8 × 0.6 + 0.5 × 0.3 + 0.1 × 0.1$
       $= 0.48 + 0.15 + 0.01$
       $= 0.64$

$64$% chance you'll go running.

@academic[pitfall,aside:true,width:35%:Leaving out a case
Counting only the infected group gives $P(\\text{positive}) = 0.95 \\times 0.01 = 0.0095$. The healthy group tests positive too, $0.10 \\times 0.99 = 0.099$, so $P(\\text{positive}) = 0.1085$, more than eleven times as large.
[Read more](!#mistakes)]@

In Example 1 the two cases are very different in size: one person in a hundred is infected and ninety-nine are healthy. Each group has its own chance of a positive result, $0.95$ for the first and $0.10$ for the second, and the test is designed around the first group. The second, smaller conditional probability applies to almost the whole population.

In each example, the total probability emerges from weighted contributions across distinct scenarios.`,
      before:``,
      after:``,
  
    },
    why:{
  
      title:`Why the Law Works`,
      content:`
The law follows from three fundamental facts about how probability behaves.

**Fact 1: Exactly one case occurs**

The cases $B₁, B₂, ..., Bₙ$ partition the sample space. They're disjoint and exhaustive. Every outcome belongs to exactly one case. When you run the experiment, one and only one case happens.

**Fact 2**: $A$ **overlaps each case separately**

The event $A$ might occur in any of the cases. We can split A into pieces: the part that happens in $B₁$, the part in $B₂$, and so on. These pieces are $A ∩ B₁, A ∩ B₂, ..., A ∩ Bₙ$.

**Fact 3: Disjoint pieces add**

Since the cases don't overlap, the pieces of A don't overlap either. When you have disjoint events, their probabilities add:

@academic[formula_callout:Why the Law Works
$$P(A) = P(A ∩ B₁) + P(A ∩ B₂) + ... + P(A ∩ Bₙ)$$]@

Now use the definition of conditional probability. We know $P(A ∩ Bᵢ) = P(A | Bᵢ)·P(Bᵢ)$. Substitute this into the sum:

@academic[formula_callout:Law of Total Probability
$$P(A) = P(A | B₁)·P(B₁) + P(A | B₂)·P(B₂) + ... + P(A | Bₙ)·P(Bₙ)$$
/probability/formulas#law_of_total_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

That's the law of total probability.`,
      afterProof: `**The deep intuition:**

@academic[pitfall,aside:true,width:35%:Using overlapping cases
Splitting a die roll into the cases 1 to 4 and 3 to 6 puts the 4 in both pieces of "even": $P(\\text{even}) = \\frac{2}{6} + \\frac{2}{6} = \\frac{2}{3}$. With the disjoint cases 1 to 3 and 4 to 6, $P(\\text{even}) = \\frac{1}{6} + \\frac{2}{6} = \\frac{1}{2}$.
[Read more](!#mistakes)]@

You're not doing anything clever. You're just acknowledging that $A$ happens "in pieces" across the cases, and probability naturally adds across those disjoint pieces. The conditional probabilities weight each piece by how much of $A$ falls in that case. The case probabilities weight by how likely each case is to occur.

It's the simplest possible accounting: count every way $A$ can happen, weight by likelihood, sum the contributions. Nothing more.`,
      before:``,
      after:``,
  
    },
    connection:{
  
      title:`Connection to Conditional Probability`,
      content:`
Total probability is built entirely from conditional probabilities. It shows how an unconditional probability emerges from conditional pieces.

**[Conditional probability](!/probability/conditional-probability) tells you:**

Given that you're in a specific case, what's the probability of the event? That's $P(A | Bᵢ)$.

**Total probability tells you:**

When you don't know which case you're in, combine the conditional probabilities across all cases, weighted by how likely each case is.

**The relationship:**

@academic[formula_callout:Law of Total Probability
$$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$$
/probability/formulas#law_of_total_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The left side is unconditional — no assumptions about which case occurred.
The right side is entirely conditional — every $P(A | Bᵢ)$ assumes you know the case.

Total probability is the bridge. It reconstructs the unconditional probability from conditional pieces.

**Why this matters:**

Often, conditional probabilities are easier to know or estimate than unconditional ones. If you can break a problem into cases where each case has clear conditional probabilities, total probability lets you work backward to the overall answer.

Medical testing works this way. You know accuracy rates conditional on disease status. Total probability combines them to find the overall test-positive rate.

Manufacturing works this way. You know defect rates conditional on which machine produced the part. Total probability gives the overall defect rate.

Weather prediction works this way. You know behavior conditional on weather conditions. Total probability gives overall behavior.

Conditional probability is the foundation. Total probability is the mechanism that builds upward from it.`,
      before:``,
      after:``,
  
    },
    chain:{
  
      title:`Chain Rule as a Complementary Mechanism`,
      content:`
Total probability and the chain rule work together but serve different purposes.

**Chain rule: multiply along a path**

The chain rule breaks a joint probability into a sequence of conditional steps:`,
  contentAfterRule1: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Or for longer sequences:


@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

You multiply conditional probabilities along a specific pathway to get the joint probability of that pathway.

**Total probability: add across paths**

Total probability adds contributions from different pathways:

@academic[formula_callout:Law of Total Probability
$$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$$
/probability/formulas#law_of_total_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

Each term $P(A | Bᵢ)·P(Bᵢ)$ is actually $P(A ∩ Bᵢ)$ by the chain rule. So total probability is summing $P(A ∩ Bᵢ)$ across all cases.

**How they work together:**

• Chain rule: multiply down a single branch of the probability tree
• Total probability: add across multiple branches

In a probability tree, you multiply along each path (chain rule) to get that path's probability. Then you add across paths (total probability) to get the overall probability of the endpoint. Set the branch probabilities yourself in the [probability tree diagram maker](!/probability/visual-tools/conditional-probability/tree-diagram) and watch both steps.

**Why both matter:**

Chain rule builds joint probabilities from conditional pieces.
Total probability aggregates those joint probabilities across cases.

Together, they form the computational foundation for Bayes' theorem. Bayes uses the chain rule in the numerator and total probability in the denominator.`,
      before:``,
      after:``,
  
    },
    bayes:{
      title:`Relationship to Bayes' Theorem`,
      content:`
Bayes' theorem cannot exist without total probability. They're inseparable.

**Bayes' theorem:**`,
  contentAfterRule3: `
@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

This reverses conditioning: you know $P(A | Bᵢ)$ but want $P(Bᵢ | A)$.

**Where total probability enters:**

The denominator $P(A)$ is computed using total probability:

@academic[formula_callout:Law of Total Probability
$$P(A) = ∑ P(A | Bⱼ)·P(Bⱼ)$$
/probability/formulas#law_of_total_probability]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@

The sum runs over all cases, giving:

@academic[formula_callout:Bayes Theorem
$$P(Bᵢ | A) = P(A | Bᵢ)·P(Bᵢ) / [∑ P(A | Bⱼ)·P(Bⱼ)]$$
/probability/formulas#bayes_theorem]@

@academic[formulas_link:Browse all probability formulas
/probability/formulas]@
`,
      afterProof: `**Why this matters:**

The numerator uses the chain rule for one specific case.
The denominator uses total probability summed across all cases.

Without total probability, you have no way to compute $P(A)$ from the conditional pieces. Bayes would be incomplete.

**The conceptual flow:**

1. You observe event $A$
2. You want to know which case $Bᵢ$ caused it (posterior probability)
3. You start with how likely each case is (prior: $P(Bᵢ)$)
4. You know how likely $A$ is in each case (likelihood: $P(A | Bᵢ)$)
5. Chain rule gives the numerator: $P(A | Bᵢ)·P(Bᵢ)$
6. Total probability normalizes across all cases: $∑ P(A | Bⱼ)·P(Bⱼ)$
7. The ratio gives the posterior: $P(Bᵢ | A)$

@academic[pitfall,aside:true,width:35%:Reversing the condition
Reading $P(\\text{positive} \\mid \\text{disease}) = 0.95$ as the chance of disease after a positive test ignores the healthy majority. With Example 1's total $P(\\text{positive}) = 0.1085$ as the denominator, $P(\\text{disease} \\mid \\text{positive}) = \\frac{0.0095}{0.1085} \\approx 0.088$.
[Read more](!#pitfall-reversing-the-condition)]@

Example 1 above fits this flow directly. The cases are infected and healthy, the observed event is a positive test, and the conditional probabilities the problem gives are the test's rates within each group. The question a patient asks runs the other way: given the positive result, how likely is the disease?

Total probability ensures the posteriors sum to 1. It's the normalization constant that makes Bayes work.

Bayes and total probability are two sides of the same reasoning framework. Total probability aggregates forward (from cases to outcome). Bayes inverts backward (from outcome to cases).`,
      before:``,
      after:``,
  
    },
    mistakes:{
      title:`Common Mistakes`,
      content:`**Using non-disjoint cases**

The cases must be mutually exclusive. If $B₁$ and $B₂$ can both occur, you'll double-count probability. Example: splitting by "rain" and "bad weather" overlaps since rain is bad weather.

Fix: ensure cases can't happen simultaneously.

**Failing to cover the entire space**

Cases must be exhaustive. If your cases don't account for every possibility, you'll underestimate $P(A)$.

Example: dividing a population by "under 30" and "over 40" misses ages 30-40.

Fix: verify cases partition the whole sample space.

**Mixing conditional and unconditional probabilities**

The formula requires $P(A | Bᵢ)$, not $P(A)$. Using unconditional probabilities breaks the calculation.

Example: using $P(A)$ directly instead of $P(A | B₁)$, $P(A | B₂)$, etc.

Fix: ensure every term inside the sum is properly conditioned.

**Missing cases**

Forgetting to include all relevant scenarios leads to incomplete sums.

Example: considering only two machines when a third also produces parts.

Fix: explicitly list all cases before computing.

**Misapplying independence assumptions**

Assuming $P(A | Bᵢ) = P(A)$ implies independence, which defeats the purpose of splitting into cases. If $A$ were independent of all cases, total probability would be trivial.

Fix: only use total probability when the outcome depends on which case occurred.

**Using wrong weights**

The weights must be $P(Bᵢ)$, not $P(Bᵢ | A)$ or other quantities.

Fix: verify you're using prior probabilities of cases, not posteriors.

Each mistake violates the fundamental structure: a valid partition with properly weighted conditional contributions.`,
      before:``,
      after: `Bayes' theorem turns the given $P(A \\mid B_i)$ into the $P(B_i \\mid A)$ that is asked for, and the two are different numbers. Counting people in a population of $10{,}000$ catches the slip.`,
  
    },
    matters:{
      title:`Why Total Probability Matters in Practice`,
      content:`
Real-world processes rarely operate under single, uniform conditions. They involve subgroups, states, or scenarios that behave differently.

**In data science and machine learning:**

Classification algorithms compute P(class | features) using Bayes, which requires P(features) from total probability. Mixture models represent data as coming from multiple sources, each contributing according to total probability. Ensemble methods combine predictions from different models using weighted averages — the same structure as total probability.

**In medicine and public health:**


Disease prevalence varies across demographics. Treatment effectiveness differs by patient subgroup. Risk assessment requires accounting for multiple pathways to an outcome. Total probability combines these conditional effects to give population-level estimates.

**In reliability and engineering:**

Systems fail through multiple failure modes. Each mode has its own probability conditional on operating conditions. Total system reliability comes from summing over all failure pathways, weighted by how often each condition occurs.

**In finance and risk management:**

Investment returns depend on economic states. Default probabilities vary by credit rating and industry. Portfolio risk aggregates conditional risks across different market scenarios. Total probability provides the framework for these calculations.

**In forecasting and prediction:**

Weather models combine forecasts conditional on different atmospheric patterns. Economic forecasts account for different policy scenarios. Any prediction involving uncertainty about underlying conditions uses total probability implicitly.

**The common pattern:**

You have data from mixed sources, outcomes that depend on hidden states, or processes with multiple pathways. Direct calculation of overall probabilities is hard. But conditional probabilities within each case are manageable. Total probability bridges from the manageable conditional pieces to the overall answer you need.

Without this framework, you'd be forced to treat heterogeneous systems as if they were uniform. Total probability lets you respect the structure of real-world complexity.`,
      before:``,
      after:``,
  
    },
    other:{
      title:`Connections to Other Ideas`,
      content:`
Total probability connects to fundamental concepts across probability theory.

**[Conditional probability](!/probability/conditional-probability):**
Total probability is built entirely from conditional pieces. It shows how to reconstruct unconditional probabilities from conditional ones.

**[Chain rule](!/probability/rules#multy):**
Each term $P(A | Bᵢ)·P(Bᵢ)$ equals $P(A ∩ Bᵢ)$ by the chain rule. Total probability sums these joint probabilities across cases.

**[Bayes' theorem](!/probability/bayes-theorem#total):**
Bayes uses total probability as its denominator. The normalization constant $P(A)$ comes from summing $P(A | Bᵢ)·P(Bᵢ)$ over all cases.

**[Partitions](!/probability/events#relations):**
Total probability requires a partition — disjoint, exhaustive cases. Any partition of the sample space enables total probability reasoning.

**[Mixture distributions](!/probability/distributions):**
A mixture distribution is a probability distribution formed by combining multiple component distributions, weighted by mixing probabilities. This is exactly the structure of total probability.

**[Weighted averages](!/probability/expected-value):**
The formula $P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$ is a weighted average of conditional probabilities, with weights $P(Bᵢ)$. The overall probability is the expectation of $P(A | B)$ over the distribution of $B$.

**[Joint probability](!/probability/joint-probability):**
Total probability decomposes $P(A)$ into pieces $P(A ∩ Bᵢ)$. It marginalizes over the cases: $P(A) = ∑ P(A ∩ Bᵢ)$.

**[Law of total expectation](!/probability/expected-value):**
The expectation version states $E[X] = ∑ E[X | Bᵢ]·P(Bᵢ)$. Same structure, different quantity.


Waiting times are a natural use of the expectation version. To find the expected number of fair-coin tosses until a pattern such as HH or HT first appears, split on the first toss: heads or tails, each with probability $\\frac{1}{2}$. Each case leaves a smaller waiting problem, and the expected waits of those cases, weighted by $\\frac{1}{2}$, add up to the overall expected wait.

**[Independence](!/probability/independence):**
If $A$ is independent of all $Bᵢ$, then $P(A | Bᵢ) = P(A)$ for all $i$, and total probability becomes trivial: $P(A) = P(A)·∑ P(Bᵢ) = P(A)$. The interesting cases involve dependence.

Total probability sits at the center of a web of interconnected ideas. Master it, and the rest of probability theory becomes clearer.`,
      before:``,
      after:``,
  
    },
    summary:{
      title:`Total Probability at a Glance`,
      content:`The law of total probability sits at the center of a small group of related rules: conditional probability, the chain rule, mixture distributions and Bayes' theorem, and its formula comes back throughout this page in different forms. This summary collects the most-used facts in ten rows, each with an aspect of the law, its symbolic statement and a note.

The first rows give what the law computes, its discrete and continuous forms, and the partition it requires. Then come the meaning of each term, the equivalent sum of joint probabilities, the direction of the reasoning, the role of the law in Bayes' theorem, its reading as a weighted average, and the situations that call for it.`,
      formulaSheetAfter: `The formula is only as good as the cases fed into it. List the cases, confirm that they are disjoint and cover the whole sample space, and only then multiply each conditional probability by the weight of its case and add.`,
      before:``,
      after:``,
    },
    obj4:{
      title:``,
      content:``,
      before:``,
      after:``,
  
    },


    obj5:{
  
      title:``,
      content:``,
      before:``,
      after:``,
  
    }
  
  }


  const introContent = {
    id: "intro",
    title: "Splitting Probability Across Cases",
    content: `
Some probability questions involve several different ways an outcome can occur. Instead of treating the situation as a single block, it is often clearer to break it into separate cases and look at how each case contributes to the overall probability.

This idea is closely connected to conditional probability, because each case describes the event "if this situation happens, what is the chance of the outcome?" The law of total probability combines those conditional pieces into one overall value.

This structure also sets the stage for Bayes' theorem. Bayes reverses conditional probabilities, but it relies on the same breakdown of cases that total probability provides. Together, these ideas form one of the main building blocks of probabilistic reasoning.
`
  }


  // Operation A demonstration units: a frozen tool state, an explanation
  // panel reading that state, and the contextual link, in one frame. Built
  // here and rendered as content-array items - never interpolated into
  // sectionsContent, which cannot carry a wrapper div around an <svg>.
  const lsPx = (x, w) => x / w * 388;
  const lsTp = [[1, 0.8, 0.6], [2, 0.5, 0.3], [3, 0.1, 0.1]];
  const lsTpBars = [].concat(
    lsTp.map(([x, c]) => ({ from: 0, to: c, color: 'g', dx: lsPx(x, 6.5) - 5 })),
    lsTp.map(([x, c, w]) => ({ from: 0, to: c * w, color: 'r', dx: lsPx(x, 6.5) + 5 })),
    [{ from: 0, to: 0.48, color: 'r', dx: lsPx(5, 6.5) }, { from: 0.48, to: 0.63, color: 'f', dx: lsPx(5, 6.5) }, { from: 0.63, to: 0.64, color: 'g', dx: lsPx(5, 6.5) }]);
  const lsVarBars = [].concat(
    [1, 2, 3, 4].map((x) => ({ from: 0, to: (x - 3) * x / 10, color: 'f', dx: lsPx(x, 5.5) - 5 })),
    [1, 2, 3, 4].map((x) => ({ from: 0, to: (x - 3) ** 2 * x / 10, color: 'r', dx: lsPx(x, 5.5) + 5 })));
  const fpTotalRun = { kind: 'pieces', svgTitle: 'Running example: P(run | case) and the weighted contributions 0.48, 0.15 and 0.01 for sunny, cloudy and rainy, stacked into the total 0.64', xRange: [-0.5, 6], yRange: [0, 1], xStep: 10, yStep: 0.25, xLetter: ' ', yLetter: 'probability',
    pieces: [{ fn: () => 0, from: -0.5, to: -0.5, ends: [null, null], color: 'g' }],
    yBars: lsTpBars,
    notes: [{ x: 1, y: 0, text: 'sunny', pos: 's' }, { x: 2, y: 0, text: 'cloudy', pos: 's' }, { x: 3, y: 0, text: 'rainy', pos: 's' }, { x: 5, y: 0, text: 'P(run)', pos: 's', color: 'r' },
      { x: 2.4, y: 0.95, text: 'navy: P(run | case)', pos: 'e', color: 'g' }, { x: 2.4, y: 0.87, text: 'amber: × P(case) = share', pos: 'e', color: 'r' }, { x: 5.15, y: 0.66, text: 'total 0.64', pos: 'e', color: 'r' }, { x: 5.15, y: 0.555, text: '+ 0.15 cloudy', pos: 'e', color: 'f' }, { x: 5.15, y: 0.24, text: '0.48 sunny', pos: 'e', color: 'r' }],
    caption: 'Weight each case, then stack the contributions' };
  const conceptIntroFigures = {
    partsTable: ciPartsTable,
  };

  const demoUnits = {
    u_cases_0: demoUnitFrame({
      svg: totalProbabilityDiagrams.overview,
      caption: 'A three-way partition and its outcomes',
      text: 'The first level splits the sample space into three cases that cannot overlap and together cover everything; the second level shows how the outcome behaves inside each case. The probability of the outcome is spread across the three branches. Adjust the case probabilities and watch the pieces move on the',
      href: '/probability/visual-tools/total-probability',
      linkText: 'law of total probability visualizer',
    }),
    u_diagram_1: demoUnitFrame({
      svg: partitionVennDiagrams.threeCompartments,
      caption: 'Event A drawn across a three-compartment partition',
      text: 'The Venn view of the same idea: the partition slices the sample space into compartments, event A cuts across all of them, and the probability of A is the sum of its pieces inside each compartment. The tree and the table show the same sum in other shapes. Select a compartment and read the piece of A inside it on the',
      href: '/probability/visual-tools/conditional-probability/venn-diagram',
      linkText: 'partition Venn diagram',
    }),
    u_why_2: demoUnitFrame({
      svg: totalProbabilityDiagrams.branch,
      caption: 'The first case highlighted: its contribution to the total',
      text: 'The highlighted branch contributes P(A<sub>1</sub>) times P(B given A<sub>1</sub>), the probability of B occurring by way of the first case. Exactly one case occurs, the cases do not overlap and each piece is a product, which is why the pieces simply add. Highlight each case in turn and add the contributions on the',
      href: '/probability/visual-tools/total-probability',
      linkText: 'law of total probability visualizer',
    }),
    totalRun: demoUnitFrame({
      svg: renderFunctionPlotV4(fpTotalRun),
      caption: 'Example 3: weighting the cases',
      text: 'The running example. Navy bars: the chance of running in each case, 0.8, 0.5 and 0.1. Amber bars: each one multiplied by the probability of its case, 0.8 &#215; 0.6 = 0.48, 0.5 &#215; 0.3 = 0.15 and 0.1 &#215; 0.1 = 0.01. Stacked, the three contributions give P(run) = 0.64. The rainy case barely counts: a low chance of running in a rare case adds almost nothing.',
    }),
  };

  // MistakeFix batch 19, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.mistakes into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'reversing-the-condition', name: `Reversing the condition`, errorAt: 0,
        what: `Bayes' theorem is set up from the conditional probabilities a problem gives, and the given $P(A \\mid B_i)$ is read as the $P(B_i \\mid A)$ being asked for. In medical testing this turns the accuracy of the test into the patient's chance of being ill.`,
        wrong: [`In Example 1 the test detects the disease with probability $0.95$, so a positive result is taken to mean $P(\\text{disease} \\mid \\text{positive}) = 0.95$.`],
        right: [`The numerator is $P(\\text{positive} \\mid \\text{disease})\\,P(\\text{disease}) = 0.95 \\times 0.01 = 0.0095$. The denominator is the total probability of a positive test, $0.0095 + 0.10 \\times 0.99 = 0.1085$. So $P(\\text{disease} \\mid \\text{positive}) = \\frac{0.0095}{0.1085} \\approx 0.088$, under nine percent.`],
        why: `Both quantities use the same two events with a bar between them, and the one the problem states is the one in front of the reader. The healthy group is ninety-nine times larger, and its false positives make up $0.099$ of the $0.1085$; nothing in the number $0.95$ shows that.`,
        check: `Count people. Out of 10,000, the 100 infected give 95 positives and the 9,900 healthy give 990. Of the 1,085 positives only 95 are infected, and $\\frac{95}{1085} \\approx 0.088$.` },
    ],
  };

  // Formula Summary 2026-11-07: the page's own formulas, replacing the summary table summaryTable.
  const formulaSummaryData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    columns: [
      { key: 'name', label: 'Aspect', kind: 'name' },
      { key: 'formula', label: 'Formula or principle', kind: 'formula' },
      { key: 'note', label: 'Note' },
    ],
    rows: [
      { name: 'What it computes', formula: '$P(A)$', note: 'the unconditional probability of event $A$',
        sub: 'The overall chance of $A$, assembled from its chances within each case, as [the law of total probability](!#law) states.' },
      { name: 'Discrete formula', formula: '$\\displaystyle P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$', note: 'conditional times weight, summed over the cases',
        sub: 'One term per case of the partition, from [the law of total probability](!#law).' },
      { name: 'Continuous formula', formula: '$\\displaystyle P(A) = \\int P(A \\mid B = b)\\, f(b)\\, db$', note: 'the conditioning variable has density $f(b)$',
        sub: 'When the cases become a range of values the sum becomes an integral ([the law of total probability](!#law)).' },
      { name: 'Required structure', formula: '$\\bigcup_i B_i = \\Omega, \\quad B_i \\cap B_j = \\varnothing$ for $i \\neq j$', note: 'cases must be both exhaustive and disjoint',
        sub: 'Every outcome belongs to exactly one case, which is [why the law works](!#why).' },
      { name: 'Each term means', formula: '$P(A \\mid B_i)\\,P(B_i) = P(A \\cap B_i)$', note: 'the chain rule converts a term into a joint probability',
        sub: 'The multiplication rule read inside the sum, as [chain rule as a complementary mechanism](!#chain) shows.' },
      { name: 'Equivalent form', formula: '$\\displaystyle P(A) = \\sum_i P(A \\cap B_i)$', note: 'marginalizing the joint distribution over the partition',
        sub: 'The disjoint pieces of $A$ simply add, the first step of [why the law works](!#why).' },
      { name: 'Direction', formula: 'cases $\\rightarrow$ outcome', note: 'aggregates conditional pieces forward into the overall probability',
        sub: "Bayes' theorem runs the other way, from outcome back to cases ([relationship to Bayes' theorem](!#bayes))." },
      { name: "Role in Bayes' theorem", formula: '$\\displaystyle P(B_i \\mid A) = \\frac{P(A \\mid B_i)\\,P(B_i)}{\\sum_j P(A \\mid B_j)\\,P(B_j)}$', note: 'the law is the denominator of $P(B_i \\mid A)$; it supplies the normalization constant that makes posteriors sum to $1$',
        sub: "The sum below the line is the law of total probability, as [relationship to Bayes' theorem](!#bayes) writes out." },
      { name: 'Statistical interpretation', formula: '$P(A) = E[P(A \\mid B)]$', note: 'a weighted average, the expectation of a conditional probability',
        sub: 'The weights are the case probabilities $P(B_i)$, from [connections to other ideas](!#other).' },
      { name: 'Typical use', formula: 'hidden state, mixed source, multiple pathway', note: 'apply whenever the outcome depends on which case occurs',
        sub: 'The situations [why total probability matters in practice](!#matters) describes.' },
    ],
  };

  // ProofSteps 2026-11-08: "Proving the law of total probability" (stepper), from the page's own formulas.
  const proofStepsData = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Prove', text: 'For disjoint cases $B₁, B₂, ..., Bₙ$ that cover the sample space: $P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$' },
    steps: [
      { action: 'Split $A$ across the cases', math: '$A ∩ B₁, A ∩ B₂, ..., A ∩ Bₙ$', why: 'The cases partition the sample space: they are disjoint and exhaustive, so every outcome of $A$ lies in exactly one piece.' },
      { action: 'Add the disjoint pieces', math: '$P(A) = P(A ∩ B₁) + P(A ∩ B₂) + ... + P(A ∩ Bₙ)$', why: "The cases don't overlap, so the pieces of $A$ don't overlap either, and probabilities of disjoint events add." },
      { action: 'Use conditional probability', math: '$P(A ∩ Bᵢ) = P(A | Bᵢ)·P(Bᵢ)$', why: 'The definition of conditional probability, for each case.' },
      { action: 'Substitute into the sum', math: '$P(A) = P(A | B₁)·P(B₁) + P(A | B₂)·P(B₂) + ... + P(A | Bₙ)·P(Bₙ)$' },
    ],
    conclusion: { text: '$P(A) = ∑ P(A | Bᵢ)·P(Bᵢ)$' },
  };

  // ProofSteps 2026-11-08: "Expanding the denominator of Bayes' theorem" (stepper), from the page's own formulas.
  const proofStepsData2 = {
    theme: { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309' },
    goal: { label: 'Show', text: "Bayes' theorem with its denominator written out by total probability" },
    steps: [
      { action: "Start from Bayes' theorem", math: '$\\displaystyle P(Bᵢ | A) = \\frac{P(A | Bᵢ)·P(Bᵢ)}{P(A)}$', why: 'It reverses conditioning: $P(A | Bᵢ)$ is known, $P(Bᵢ | A)$ is wanted.' },
      { action: 'Expand the denominator', math: '$P(A) = ∑ P(A | Bⱼ)·P(Bⱼ)$', why: 'The law of total probability, with the sum running over all cases.' },
      { action: 'Substitute', math: '$\\displaystyle P(Bᵢ | A) = \\frac{P(A | Bᵢ)·P(Bᵢ)}{∑ P(A | Bⱼ)·P(Bⱼ)}$' },
    ],
  };

  return {
    props: {
      pageTheorems,
    proofStepsData2,
    proofStepsData,
    formulaSummaryData,
    pitfallData,
    demoUnits,
    conceptIntroFigures,
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      whenTable,
      examplesTable,
      bayesTable,
      mistakesTable,
      summaryTable,
      seoData: {
        title: "Law of Total Probability: Weighted Case Analysis | Learn Math Class",
        description: "Learn the law of total probability: when to use, splitting probability across cases, formula, diagrams, examples, relationship to Bayes' theorem and chain rule, practical applications, and common mistakes.",
        keywords: keyWords.join(", "),
        url: "/probability/total-probability",
        name: "Law of Total Probability"
      }
    }
  }
}

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps, PlaneVectors, VennRegions }

export default function TotalProbabilityPage({ pageTheorems,  proofStepsData2, proofStepsData, formulaSummaryData, pitfallData,
  seoData,
  sectionsContent,
  introContent,
  faqQuestions,
  schemas,
  whenTable,
  examplesTable,
  bayesTable,
  mistakesTable,
  summaryTable, demoUnits, conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section "cases" concept introduction — template H (open question).
  const conceptIntro = {
    beats: [
      {
        id: 'question',
        lead: `Machine 1 makes 60% of a factory's parts, 2% of them defective; machine 2 makes the other 40%, 5% defective. What share of all parts is defective?`,
        content: [
          `Averaging the two rates gives $3.5\\%$. But machine 1 makes more of the parts, so its lower rate should count for more.`,
        ],
      },
      {
        id: 'example',
        kind: 'instance',
        lead: `Counting 1,000 parts settles it: 12 + 20 = 32 are defective, so the share is 3.2%, not 3.5%.`,
        content: [
          ciTable('partsTable'),
          `The overall rate comes from adding what each machine contributes: $0.6 \\cdot 0.02 + 0.4 \\cdot 0.05 = 0.012 + 0.020 = 0.032$.`,
        ],
      },
      {
        id: 'pattern',
        lead: `Split all outcomes into cases, find the event's share within each case, and add the pieces.`,
        content: [
          `The key idea: you can divide all possible outcomes into distinct, non-overlapping scenarios. Each scenario contributes part of the final probability.`,
          `Think of it like splitting a bill at a restaurant. The total amount comes from adding what each person pays. No overlap — each dollar is counted exactly once.`,
          `With probability, the sample space gets partitioned into separate cases. An event might occur in Case 1, Case 2, or Case 3. The event's total probability comes from adding its probability within each case.`,
          `**The core phenomenon:**`,
          `overall probability = sum of case-specific contributions`,
          `This isn't a formula yet — it's the conceptual structure. You're breaking one probability question into smaller, manageable pieces.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `The **law of total probability** says that if cases $B_1, \\dots, B_n$ split the sample space without overlap, then $P(A) = P(A \\mid B_1)P(B_1) + \\cdots + P(A \\mid B_n)P(B_n)$.`,
        formula: [
          `The law is stated formally, with its conditions, in [the law of total probability](!/probability/total-probability#law).`,
        ],
        footer: `So $P(\\text{defective}) = 0.02 \\cdot 0.6 + 0.05 \\cdot 0.4 = 0.032$.`,
      },
      {
        id: 'kind',
        lead: `The answer is a weighted average of the case probabilities, each weighted by how likely its case is.`,
        content: [
          `**Visual intuition:**`,
          `Imagine a probability tree where branches split into different scenarios. Or picture blocks of the sample space, each colored differently. The event overlaps multiple blocks, and you add up how much probability it captures from each.`,
          `Each case contributes its share, and those shares sum to give the complete picture. That's the phenomenon at the heart of total probability.`,
          <div key={'unit-u_cases_0'} dangerouslySetInnerHTML={{ __html: demoUnits.u_cases_0 }} />,
          `The law states this splitting formally.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The cases must not overlap, and together they must cover every outcome.`,
        content: `Leaving out machine 2 would give only $1.2\\%$; listing a part under both machines would count it twice. When this splitting is the right tool is described in [when you need total probability](!/probability/total-probability#when).`,
      },
      {
        id: 'exit',
        content: `The rest of the page covers notation, the law itself, the tree diagram, examples, why it works, and its connection to conditional probability, the chain rule and Bayes' theorem.`,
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
        id:'when',
        title:sectionsContent.when.title,
        link:'',
        content:[
          sectionsContent.when.content,
          <DiagramFrame
            key={'feature-matrix-total-probability-when-you-need-matrix'}
            id="total-probability-when-you-need-matrix"
            title="When You Need Total Probability"
            source="/probability/total-probability"
            related={false}
          >
            <FeatureMatrix data={fm_whenTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'cases',
        title:sectionsContent.cases.title,
        link:'',
        content:[
          <ConceptIntro key={'cases-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'notation',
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
            sheet={probEventsNotationSheet}
            current={'/probability/total-probability'}
          />,
        ]
    },
    {
        id:'law',
        title:sectionsContent.law.title,
        link:'',
        content:[
          sectionsContent.law.content,
          <Theorem key={'thm-total-probability'} id="total-probability" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.law.contentAfterRule2,
          `@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[How to use the law of total probability](!/probability/methods/total-probability) →@`,
        ]
    },
    {
        id:'diagram',
        title:sectionsContent.diagram.title,
        link:'',
        content:[
          sectionsContent.diagram.content,
                  <div key={'unit-u_diagram_1'} dangerouslySetInnerHTML={{ __html: demoUnits.u_diagram_1 }} />,
          `Worked examples put numbers on the pieces.`,
        ]
    },
    {
        id:'examples',
        title:sectionsContent.examples.title,
        link:'',
        content:[
          sectionsContent.examples.content,
          <DiagramFrame
            key={'feature-matrix-total-probability-examples-matrix'}
            id="total-probability-examples-matrix"
            title="Examples"
            source="/probability/total-probability"
            related={false}
          >
            <FeatureMatrix data={fm_examplesTable} />
          </DiagramFrame>,
                  <div key={'unit-totalRun'} dangerouslySetInnerHTML={{ __html: demoUnits.totalRun }} />,
            `Averaging the three navy bars without weights, (0.8 + 0.5 + 0.1)/3 ≈ 0.47, gives the wrong answer.`,
          `@academic[punchline:Each case counts in proportion to its probability, so a rare case barely moves the total, however extreme its rate.]@`,
        ]
    },
    {
        id:'why',
        title:sectionsContent.why.title,
        link:'',
        content:[
          sectionsContent.why.content,
          <DiagramFrame
            key={'proof-steps-total-probability-law-proof'}
            id="total-probability-law-proof"
            title="Proving the law of total probability"
            source="/probability/total-probability"
            related={false}
            before={"The argument above one step at a time, from splitting $A$ across the cases to the law. Use Next and Back to move through it."}
            after={"The decisive step is adding the disjoint pieces; conditional probability only rewrites each piece as a product."}
          >
            <ProofSteps data={proofStepsData} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.why.afterProof,
                  <div key={'unit-u_why_2'} dangerouslySetInnerHTML={{ __html: demoUnits.u_why_2 }} />,
          `Conditional probability is the ingredient inside each product.`,
        ]
    },
    {
        id:'connection',
        title:sectionsContent.connection.title,
        link:'',
        content:[
          sectionsContent.connection.content,
        ]
    },
    {
        id:'chain',
        title:sectionsContent.chain.title,
        link:'',
        content:[
          sectionsContent.chain.content,
          <Theorem key={'thm-multiplication-rule'} id="multiplication-rule" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.chain.contentAfterRule1,
        ]
    },
    {
        id:'bayes',
        title:sectionsContent.bayes.title,
        link:'',
        content:[
          sectionsContent.bayes.content,
          <Theorem key={'thm-bayes-theorem'} id="bayes-theorem" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.bayes.contentAfterRule3,
          <DiagramFrame
            key={'proof-steps-total-probability-bayes-denominator-steps'}
            id="total-probability-bayes-denominator-steps"
            title="Expanding the denominator of Bayes' theorem"
            source="/probability/total-probability"
            related={false}
            before={"How the denominator is filled in, one step at a time. Use Next and Back to move through it."}
            after={"Only the denominator changes: total probability replaces $P(A)$ by a sum of products the problem supplies."}
          >
            <ProofSteps data={proofStepsData2} variant="stepper" />
          </DiagramFrame>,
          sectionsContent.bayes.afterProof,
          <DiagramFrame
            key={'feature-matrix-total-probability-relationship-bayes-theorem-matrix'}
            id="total-probability-relationship-bayes-theorem-matrix"
            title="Relationship to Bayes' Theorem"
            source="/probability/total-probability"
            related={false}
          >
            <FeatureMatrix data={fm_bayesTable} />
          </DiagramFrame>,
        ]
    },
    {
        id:'mistakes',
        title:sectionsContent.mistakes.title,
        link:'',
        content:[
          sectionsContent.mistakes.content,
          <DiagramFrame
            key={'feature-matrix-total-probability-common-mistakes-matrix'}
            id="total-probability-common-mistakes-matrix"
            title="Common Mistakes"
            source="/probability/total-probability"
            related={false}
          >
            <FeatureMatrix data={fm_mistakesTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'mistakes-mistakes'}
            id="total-probability-pitfalls"
            title="Common pitfalls with total probability and Bayes' theorem"
            source="/probability/total-probability"
            after={sectionsContent.mistakes.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'matters',
        title:sectionsContent.matters.title,
        link:'',
        content:[
          sectionsContent.matters.content,
        ]
    },
    {
        id:'other',
        title:sectionsContent.other.title,
        link:'',
        content:[
          sectionsContent.other.content,
          <DiagramFrame
            key={'concept-map-total-probability-connections'}
            id="total-probability-connections"
            title="Connections to Other Ideas"
            source="/probability/total-probability"
            related={false}
          >
            <ConceptMap data={cm_totalProbabilityRelated} variant="hub" />
          </DiagramFrame>,
        ]
    },
    {
        id:'summary',
        title:sectionsContent.summary.title,
        link:'',
        content:[
          sectionsContent.summary.content,
          <DiagramFrame
            key={'formula-summary'}
            id="total-probability-formula-summary"
            title="Total probability formulas"
            source="/probability/total-probability"
            related={{ href: '/probability/formulas', label: 'All probability formulas' }}
            after={sectionsContent.summary.formulaSheetAfter}
          >
            <FormulaSheet data={formulaSummaryData} variant="card" />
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
        title:`Total Probability FAQ`,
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
    //     id:'',
    //     title:'',
    //     link:'',
    //     content:''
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Total Probability</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in Probability Section"
   
   />
   <LessonLinks url="/probability/total-probability" />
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