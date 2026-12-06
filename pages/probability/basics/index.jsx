import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import React from 'react'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import '../../pages.css'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Sections from '@/app/components/page-components/section/Sections'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Head from 'next/head';
import MyList from '@/app/components/page-components/lists/MyList'
import TreeStructure2 from '@/app/components/tree-structure/TreeItem2'
import { probabilityConceptsData } from '@/app/api/db/diagrams/probability/concepts'
import { setsProbabilityData } from '@/app/api/db/diagrams/probability/setsProbability'
import { probabilityFunctionData } from '@/app/api/db/diagrams/probability/probabilityFunction'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import FAQSection from '@/app/components/page-components/faq-component/FAQSection'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import SetDiagram from '@/app/components/infographics/SetDiagram/SetDiagram'

// SetDiagram (operations + probability + condition) 2026-11-15: the page's die example, A = even and B = greater than 3.
const setDiagramTheme = { title: '#06357A', navy: '#06357A', blue: '#2563EB', gold: '#B45309', goldInk: '#B45309', circle: '#06357A', setLabel: '#06357A', hatch: '#06357A', pickInk: '#B45309' };
const dependentEventsDiagram = {
  labels: { elementsThat: 'Outcomes that', elements: 'Outcomes' },
  sets: [{ id: 'A' }, { id: 'B' }],
  regionNames: { A: 'only $A$', AB: 'both $A$ and $B$', B: 'only $B$', '': 'neither' },
  elements: [
    { label: '2', in: ['A'] }, { label: '4', in: ['A', 'B'] }, { label: '6', in: ['A', 'B'] }, { label: '5', in: ['B'] }, { label: '1', in: [] }, { label: '3', in: [] },
  ],
  given: 'One die roll: $A$ = even, $B$ = greater than $3$',
  initial: 'a',
  operations: [
    { id: 'a', name: 'Even', notation: '$A$', regions: ['A', 'AB'], rule: 'are even', result: '$\\{2, 4, 6\\}$',
      prob: { calc: '$\\frac{3}{6} = \\frac{1}{2}$' } },
    { id: 'b', name: 'Greater than 3', notation: '$B$', regions: ['AB', 'B'], rule: 'are greater than $3$', result: '$\\{4, 5, 6\\}$',
      prob: { calc: '$\\frac{3}{6} = \\frac{1}{2}$' } },
    { id: 'both', name: 'Both', notation: '$A \\cap B$', regions: ['AB'], rule: 'are even and greater than $3$', result: '$\\{4, 6\\}$',
      prob: { calc: '$\\frac{2}{6} = \\frac{1}{3}$', note: 'Not $P(A)\\,P(B) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$: the events are dependent.' } },
  ],
  probability: {
    conditions: [
      { id: 'b', label: 'given $B$', notation: '$B$', regions: ['AB', 'B'], sets: ['B'],
        note: 'With $A$ selected: $P(A \\mid B) = \\frac{2/6}{3/6} = \\frac{2}{3}$, while $P(A) = \\frac{1}{2}$. Knowing $B$ changes the chance of $A$.' },
    ],
  },
};

// Surfaced on the /probability hub via buildSectionData extraction.
const hubMeta = {
  name: 'Probability Basics',
  hubDescription: 'The complete conceptual tour of probability on one page: sample spaces and events, the Kolmogorov axioms, the full tree of probability rules, combinatorial counting, random variables and their distributions, conditional probability and independence, and the probability function that underlies it all — illustrated with diagrams and a comprehensive key-terms map into the definitions glossary.',
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="26" height="26" rx="5" fill="#ffffff" stroke="#185FA5" stroke-width="1.3"/><circle cx="17" cy="19" r="2.2" fill="#042C53"/><circle cx="23" cy="25" r="2.2" fill="#042C53"/><circle cx="29" cy="31" r="2.2" fill="#042C53"/><circle cx="56" cy="25" r="13" fill="#FAC775" stroke="#854F0B" stroke-width="1.3"/><text x="56" y="29" font-family="Georgia,serif" font-size="10" fill="#854F0B" text-anchor="middle" font-weight="700">H</text><text x="40" y="60" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">P(A) = 3/6</text><text x="40" y="74" font-family="Georgia,serif" font-size="5.8" fill="#185FA5" text-anchor="middle">chance as a number in [0, 1]</text></svg>`,
}

// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Probability methods", items: [
      { skill: "List a sample space", href: "/probability/methods/sample-space", desc: "Write down every possible outcome of an experiment with a list, a grid or a tree, then count it.", level: "composite" },
      { skill: "Find a probability by counting outcomes", href: "/probability/methods/classical-probability", desc: "Equally likely outcomes: count the favorable ones, count all of them, divide.", level: "composite" },
      { skill: "Find a probability with the complement rule", href: "/probability/methods#complement-rule", desc: "The event is easier to describe by what does not happen: \"at least one\", \"not all\", \"no six\".", level: "atomic" },
      { skill: "Find the probability of A or B", href: "/probability/methods#addition-rule", desc: "The question says \"or\": a heart or a king, an even number or a number above $4$, rain or wind.", level: "atomic" },
      { skill: "Find a conditional probability", href: "/probability/methods/conditional-probability", desc: "The probability of A given B: divide the overlap by the probability of the condition.", level: "composite" },
      { skill: "Solve a probability problem with a tree diagram", href: "/probability/methods/tree-diagrams", desc: "One level per stage: label the branches, multiply along each path, add the paths you want.", level: "composite" },
    ] },
  ],
  hub: { href: "/probability/methods", label: "All probability methods" },
};

export async function getStaticProps() {
  

  // const probabilityTOCTreeData = {
  //   "Introduction to Probability": {
  //     explanation: "Foundation concepts and historical development of probability theory",
  //     url: "/probability/introduction"
  //   },
  //   "Basic Definitions & Notation": {
  //     "Sample Space": {
  //       explanation: "The set of all possible outcomes of a random experiment",
  //       url: "/probability/sample-space"
  //     },
  //     "Events": {
  //       explanation: "Subsets of the sample space representing outcomes of interest",
  //       url: "/probability/events"
  //     },
  //     "Axioms of Probability": {
  //       explanation: "The fundamental mathematical rules that define probability measures",
  //       url: "/probability/axioms"
  //     }
  //   },
  //   "Probability Rules": {
  //     "Complement Rule": {
  //       explanation: "P(A^c) = 1 - P(A) for any event A",
  //       url: "/probability/complement-rule"
  //     },
  //     "Addition Rule": {
  //       explanation: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
  //       url: "/probability/addition-rule"
  //     },
  //     "Inclusion–Exclusion Principle": {
  //       explanation: "Generalization of addition rule for multiple events",
  //       url: "/probability/inclusion-exclusion"
  //     },
  //     "Monotonicity & Boole's Inequality": {
  //       explanation: "If A ⊆ B, then P(A) ≤ P(B); P(∪Ai) ≤ ΣP(Ai)",
  //       url: "/probability/monotonicity-boole"
  //     },
  //     "Multiplication & Chain Rules": {
  //       explanation: "P(A ∩ B) = P(A|B)P(B) and its generalizations",
  //       url: "/probability/multiplication-chain"
  //     },
  //     "Law of Total Probability": {
  //       explanation: "P(A) = ΣP(A|Bi)P(Bi) for partition {Bi}",
  //       url: "/probability/total-probability"
  //     },
  //     "Bayes' Theorem": {
  //       explanation: "P(A|B) = P(B|A)P(A) / P(B) - updating beliefs with evidence",
  //       url: "/probability/bayes-theorem"
  //     }
  //   },
  //   "Classical / Combinatorial Probability": {
  //     "Equally-likely models (Laplace's rule)": {
  //       explanation: "P(A) = |A| / |S| when all outcomes are equally likely",
  //       url: "/probability/laplace-rule"
  //     },
  //     "Permutations vs. Combinations": {
  //       explanation: "Counting arrangements (order matters) vs selections (order doesn't matter)",
  //       url: "/probability/permutations-combinations"
  //     },
  //     "Ordered vs. Unordered Draws": {
  //       explanation: "Sampling with and without regard to sequence",
  //       url: "/probability/ordered-unordered"
  //     },
  //     "Counting Tools: Factorials & Binomial Coefficients": {
  //       explanation: "n! and C(n,k) = n!/(k!(n-k)!) for combinatorial calculations",
  //       url: "/probability/counting-tools"
  //     }
  //   },
  //   "Discrete Probability Distributions": {
  //     "Uniform": {
  //       explanation: "All outcomes have equal probability: P(X = k) = 1/n",
  //       url: "/probability/discrete-uniform"
  //     },
  //     "Binomial": {
  //       explanation: "Number of successes in n trials: P(X = k) = C(n,k)p^k(1-p)^(n-k)",
  //       url: "/probability/binomial"
  //     },
  //     "Poisson": {
  //       explanation: "Rare events in fixed intervals: P(X = k) = λ^k e^(-λ) / k!",
  //       url: "/probability/poisson"
  //     },
  //     "Geometric": {
  //       explanation: "Number of trials until first success: P(X = k) = (1-p)^(k-1)p",
  //       url: "/probability/geometric"
  //     }
  //   },
  //   "Continuous Probability Distributions": {
  //     "Uniform": {
  //       explanation: "Constant density over interval [a,b]: f(x) = 1/(b-a)",
  //       url: "/probability/continuous-uniform"
  //     },
  //     "Normal (Gaussian)": {
  //       explanation: "Bell curve distribution: f(x) = (1/σ√(2π))e^(-(x-μ)²/(2σ²))",
  //       url: "/probability/normal"
  //     },
  //     "Exponential": {
  //       explanation: "Time between events: f(x) = λe^(-λx) for x ≥ 0",
  //       url: "/probability/exponential"
  //     },
  //     "Gamma & Beta": {
  //       explanation: "Flexible distributions for positive values and proportions",
  //       url: "/probability/gamma-beta"
  //     }
  //   },
  //   "Conditional Probability & Independence": {
  //     "Overview": {
  //       explanation: "P(A|B) = P(A∩B)/P(B) and when P(A|B) = P(A)",
  //       url: "/probability/conditional-independence"
  //     }
  //   },
  //   "Expectation & Variance": {
  //     "Overview": {
  //       explanation: "E[X] = Σx P(X=x) and Var(X) = E[(X-μ)²] - measures of center and spread",
  //       url: "/probability/expectation-variance"
  //     }
  //   },
  //   "Limit Theorems": {
  //     "Law of Large Numbers": {
  //       explanation: "Sample averages converge to expected value as n → ∞",
  //       url: "/probability/law-large-numbers"
  //     },
  //     "Central Limit Theorem": {
  //       explanation: "Sample means approach normal distribution regardless of population distribution",
  //       url: "/probability/central-limit-theorem"
  //     }
  //   },
  //   "Stochastic Processes & Markov Chains": {
  //     "Overview": {
  //       explanation: "Random processes evolving over time, memoryless property",
  //       url: "/probability/stochastic-markov"
  //     }
  //   },
  //   "Applications & Case Studies": {
  //     "Overview": {
  //       explanation: "Real-world problems solved using probability theory",
  //       url: "/probability/applications"
  //     }
  //   },
  //   "Interactive Simulations & Tools": {
  //     "Overview": {
  //       explanation: "Computational tools for exploring probability concepts",
  //       url: "/probability/simulations"
  //     }
  //   },
  //   "Exercises & Assessments": {
  //     "Overview": {
  //       explanation: "Practice problems and evaluation materials",
  //       url: "/probability/exercises"
  //     }
  //   }
  // };

  
  const probabilityRulesTreeData = {
    "Basic Axiomatic Properties": {
      "Non-negativity & Bounds": {
        url: "/probability/rules#basic",
        explanation: "The probability of any event lies between 0 and 1, inclusive."
      },
      "Empty-Set Rule": {
        url: "/probability/rules#basic",
        explanation: "The probability of the empty event (impossible outcome) is zero."
      }
    },
  
    "Set-Operation Rules": {
      "Complement Rule": {
        url: "/probability/rules#set",
        explanation: "The probability of the complement of A equals one minus the probability of A."
      },
      "Difference Rule": {
        url: "/probability/rules#set",
        explanation: "The probability of A without B equals P(A) minus P(A ∩ B)."
      },
      "Subset Absorption": {
        url: "/probability/rules#set",
        explanation: "If B ⊆ A, then A ∩ B has probability P(B) and A ∪ B has probability P(A)."
      },
      "Complement Absorption": {
        url: "/probability/rules#set",
        explanation: "If A ⊆ Bᶜ, then A ∩ Bᶜ has probability P(A) and A ∪ Bᶜ has probability P(Bᶜ)."
      },
      "Mutual Exclusivity": {
        url: "/probability/rules#set",
        explanation: "If A ∩ B = ∅, then P(A ∩ B)=0 and P(A ∪ B)=P(A)+P(B)."
      }
    },
  
    "Additive & Inequality Rules": {
      "Addition Rule": {
        url: "/probability/rules#additive",
        explanation: "P(A ∪ B) equals P(A) + P(B) minus P(A ∩ B)."
      },
      "Inclusion–Exclusion Principle": {
        url: "/probability/rules#additive",
        explanation: "General method for P(⋃Ai) by alternately adding and subtracting intersections."
      },
      "Monotonicity & Boole’s Inequality": {
        url: "/probability/rules#additive",
        explanation: "If A ⊆ B then P(A)≤P(B), and P(⋃Ai)≤∑P(Ai)."
      }
    },
  
    "Multiplicative & Conditional Rules": {
      "Multiplication & Chain Rules": {
        url: "/probability/rules#multy",
        explanation: "Compute joint probabilities via P(A ∩ B)=P(B)P(A|B) and its n-term extension."
      },
      "Law of Total Probability": {
        url: "/probability/rules#multy",
        explanation: "Express P(A) as a weighted sum over a partition: ∑P(A|Bi)P(Bi)."
      },
      "Bayes’ Theorem": {
        url: "/probability/rules#multy",
        explanation: "Relates P(B|A) to P(A|B) and the prior probabilities P(B) and P(A)."
      }
    }
  };
  

  
  

   const sectionContent = {
    obj0: {
  title: `Key Terms`,
  content: `
## Foundations
 
- [Probability](!/probability/definitions#probability) — a number in $[0,1]$ assigned to each event
- [Random Experiment](!/probability/definitions#random_experiment) — a process whose outcome is uncertain
- [Sample Space](!/probability/definitions#sample_space) — the set $\\Omega$ of all possible outcomes
- [Event](!/probability/definitions#event) — a subset $A \\subseteq \\Omega$ of the sample space
- [Elementary Event](!/probability/definitions#elementary_event) — an event containing exactly one outcome
- [Relative Frequency](!/probability/definitions#relative_frequency) — proportion of times an event occurs in $n$ trials
- [Probability Measure](!/probability/definitions#probability_measure) — the function $P$ assigning values in $[0,1]$ to events
- [Equally Likely Events](!/probability/definitions#equally_likely_events) — events each assigned equal probability
 
## Conditional Probability & Independence
 
- [Conditional Probability](!/probability/definitions#conditional_probability) — $P(A \\mid B)$, probability of $A$ given $B$ occurred
- [Independent Events](!/probability/definitions#independent_events) — events where $P(A \\cap B) = P(A) \\cdot P(B)$
- [Mutual Exclusiveness](!/probability/definitions#mutual_exclusiveness) — events with $A \\cap B = \\emptyset$
 
## Random Variables
 
- [Random Variable](!/probability/definitions#random_variable) — a function $X: \\Omega \\to \\mathbb{R}$
- [Discrete Random Variable](!/probability/definitions#discrete_random_variable) — a random variable with countable range
- [Continuous Random Variable](!/probability/definitions#continuous_random_variable) — a random variable taking values in an interval
- [Bernoulli Experiment](!/probability/definitions#bernoulli_experiment) — a two-outcome experiment: success or failure
- [Sequence of Bernoulli Trials](!/probability/definitions#sequence_of_bernoulli_trials) — repeated independent Bernoulli experiments with constant $p$
- [Function of a Random Variable](!/probability/definitions#function_of_random_variable) — a new variable $Y = g(X)$
 
## Distribution Functions
 
- [Probability Mass Function](!/probability/definitions#probability_mass_function) — $p_X(x) = P(X = x)$ for discrete variables
- [Probability Density Function](!/probability/definitions#probability_density_function) — $f_X(x)$ such that $P(a \\leq X \\leq b) = \\int_a^b f_X(x)\\,dx$
- [Cumulative Distribution Function](!/probability/definitions#cumulative_distribution_function) — $F_X(x) = P(X \\leq x)$
- [PDF of a Transformed Variable](!/probability/definitions#pdf_of_transformed_variable) — density of $Y = g(X)$ derived from density of $X$
 
## Measures
 
- [Expected Value](!/probability/definitions#expected_value) — $E[X]$, the weighted average of all values of $X$
- [Variance](!/probability/definitions#variance) — $\\operatorname{Var}(X) = E[(X-\\mu)^2]$, spread around the mean
- [Standard Deviation](!/probability/definitions#standard_deviation) — $\\sigma = \\sqrt{\\operatorname{Var}(X)}$
- [Covariance](!/probability/definitions#covariance) — $\\operatorname{Cov}(X,Y)$, joint variability of two random variables
- [Correlation Coefficient](!/probability/definitions#correlation_coefficient) — $\\rho_{XY}$, normalized linear dependence
- [Conditional Expectation](!/probability/definitions#conditional_expectation) — $E[X \\mid Y = y]$, expected value given information
- [Conditional Variance](!/probability/definitions#conditional_variance) — $\\operatorname{Var}(X \\mid Y = y)$, spread given information
- [Moment](!/probability/definitions#moment) — $E[X^k]$, a numerical summary of distribution shape
- [Moment Generating Function](!/probability/definitions#moment_generating_function) — $M_X(t) = E[e^{tX}]$, encodes all moments
 
## Discrete Distributions
 
- [Bernoulli Distribution](!/probability/definitions#bernoulli_distribution) — distribution for a single success/failure trial
- [Binomial Distribution](!/probability/definitions#binomial_distribution) — counts successes in $n$ independent Bernoulli trials
- [Geometric Distribution](!/probability/definitions#geometric_distribution) — number of trials until first success
- [Negative Binomial Distribution](!/probability/definitions#negative_binomial_distribution) — trials needed to achieve $r$ successes
- [Poisson Distribution](!/probability/definitions#poisson_distribution) — counts events in a fixed interval at constant rate $\\lambda$
- [Discrete Uniform Distribution](!/probability/definitions#uniform_distribution_discrete) — equal probability across a finite set of values
- [Hypergeometric Distribution](!/probability/definitions#hypergeometric_distribution) — successes in $n$ draws without replacement
 
## Continuous Distributions
 
- [Normal Distribution](!/probability/definitions#normal_distribution) — symmetric bell-shaped distribution with parameters $\\mu$, $\\sigma^2$
- [Exponential Distribution](!/probability/definitions#exponential_distribution) — waiting time between events at constant rate $\\lambda$
 
## Multivariate Probability
 
- [Bivariate Random Variable](!/probability/definitions#bivariate_random_variable) — a pair $(X, Y)$ considered jointly
- [N-Variate Random Variables](!/probability/definitions#n_variate_random_variables) — a vector $(X_1, \\ldots, X_n)$ of random variables
- [Joint PMF](!/probability/definitions#joint_pmf) — $p_{X,Y}(x,y) = P(X = x, Y = y)$
- [Joint PDF](!/probability/definitions#joint_pdf) — $f_{X,Y}(x,y)$, joint density for continuous variables
- [Joint CDF](!/probability/definitions#joint_cdf) — $F_{X,Y}(x,y) = P(X \\leq x, Y \\leq y)$
- [Marginal Distribution](!/probability/definitions#marginal_distribution) — distribution of one variable from a joint distribution
- [Conditional PMF](!/probability/definitions#conditional_pmf) — $p_{X|Y}(x \\mid y)$ for discrete variables
- [Conditional PDF](!/probability/definitions#conditional_pdf) — $f_{X|Y}(x \\mid y)$ for continuous variables
- [Independent Random Variables](!/probability/definitions#independent_random_variables) — variables where joint distribution factorizes
- [Uncorrelated Random Variables](!/probability/definitions#uncorrelated_random_variables) — variables with $\\operatorname{Cov}(X,Y) = 0$
- [Orthogonal Random Variables](!/probability/definitions#orthogonal_random_variables) — variables with $E[XY] = 0$
 
## Set Operations
 
- [Union of Sets](!/probability/definitions#union_of_sets) — $A \\cup B$, all outcomes in $A$ or $B$
- [Intersection of Sets](!/probability/definitions#intersection_of_sets) — $A \\cap B$, outcomes in both $A$ and $B$
- [Complement of a Set](!/probability/definitions#complement_of_set) — $A^c$, all outcomes in $\\Omega$ not in $A$
- [Disjoint Sets](!/probability/definitions#disjoint_sets) — sets with $A \\cap B = \\emptyset$
- [Null Set](!/probability/definitions#null_set) — $\\emptyset$, the empty set representing an impossible event
- [Venn Diagram](!/probability/definitions#venn_diagram) — graphical representation of sets as overlapping circles
 
## Visual Tools
 
- [Probability Tree](!/probability/definitions#probability_tree) — a branching diagram for sequential random processes`,
  before: ``,
  after: `
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Probability Definitions](!/probability/definitions) →@`,
  link: '',
},
 
      concepts:{
        title:'Main Concepts',
        description:`@academic[theorem: The Sample Space (Ω), is the collection of all different results that the experiment may produce.]@
        The [sample space](!/probability/sample-space) can be **finite** (for example, in the dice‐rolling scenario or coin flipping) or **infinite** (for instance, selecting a real number).
        In addition, we may divide [sample spaces](!/probability/sample-space) by outcome types into  **discrete** or **continuous**.
        Often times, defining or calculating proper [sample space](!/probability/sample-space) for any given case may pose serious challenge and demands experience and certain analytic skills.
         Although in the case of a dice roll the collection of possible outcomes may seem self‐evident, the sample space plays an important role in conducting more complex experiments. Typically, a researcher will take the sample space and partition it into subsets in order to draw various conclusions.
       In any practical application, accurately defining the sample space is essential to solving probability problems.
        
       In probability theory, the objects to which probabilities are assigned are called [events](!/probability/events).
By definition, an [event](!/probability/events) is any subset of the [sample space](!/probability/sample-space). This includes single outcomes, collections of outcomes, the empty set, and the entire sample space itself.
       @academic[theorem:Probability Event is simply any subset of the sample space.]@
         @academic[example:Example
   In case of dice roll the sample space would be $S = \\{1, 2, 3, 4, 5, 6\\}$]@
   **Some possible events:**
 Event $A = \\{2, 4, 6\\}$ (rolling an even number)
 Event $B = \\{5\\}$ (rolling exactly 5)
 Event $C = \\{1, 2, 3, 4, 5, 6\\}$ (any outcome - certain event)
 Event $D = \\{\\}$ (impossible event)
 As the definition states and the example shows, [probability event](!/probability/events) may include one or more outcomes. It is a set of results counting as one event.         
 @academic[theorem:Probability is a function that assigns to each event in the sample space a real number in $[0,1]$ where total probability value of the entire sample space $P(S)=1$.]@
 @academic[theorem:This number is calculated as a ratio $P(E) = \\frac{\\text{Number of favorable outcomes for event E}}{\\text{Total number of possible outcomes in the sample space S}}$, when all outcomes in $S$ are equally likely]@
 Probability function satisfies three basic [axioms](!/probability#axioms) of probability.

@academic[pitfall,aside:true,width:35%:Treating unequal outcomes as equally likely
Taking the eleven possible sums $2, 3, \\ldots, 12$ of two dice as the sample space gives $P(\\text{sum} = 7) = \\frac{1}{11}$. The sums are not equally likely; counting the $36$ ordered pairs of faces gives $\\frac{6}{36} = \\frac{1}{6}$.
[Read more](!#pitfall-treating-unequal-outcomes-as-equally-likely)]@

The ratio counts outcomes, so its result depends on which list of outcomes is taken as the sample space. For a single die the six faces are the natural list. For two dice there is a choice between the $36$ ordered pairs of faces and the $11$ possible sums, and the two lists give different answers to the same question.
 `
         
      },
      set:{
        title:`Set Theory & Event Algebra`,
        content:`

This apparent contradiction reveals why probability theory fundamentally operates with [sets](!/set-theory) rather than isolated points. We don't manipulate individual outcomes; instead, we work with collections or groups of outcomes. An event isn't a single dot—it's a [set](!/set-theory) of possible outcomes that satisfy our condition of interest.

This set-theoretic foundation makes perfect sense: when we ask "what's the probability of rolling an even number on a die," we're really asking about the set $ \\{2, 4, 6\\}$, not about individual outcomes in isolation.

By treating [events](!/probability/events) as sets, we gain access to the full power of [set theory](!/set-theory) and algebra of sets laws for probability calculations. This mathematical framework provides elegant tools for combining and manipulating events—operations like union and intersection become natural ways to express complex probabilistic relationships, while concepts such as subsets and complements offer systematic approaches to analyzing event dependencies and exclusions.
`,
        before:`When we conceptualize probability, we naturally think of [sample spaces](!/probability#concepts) as collections of individual outcomes—dots scattered across our mathematical landscape.`,
        between:`However, this intuitive picture presents a fundamental challenge: if we treat each outcome as a geometric point, it has zero area by definition.
        @academic[example:Consider the classical probability formula:
         $P(E) = \\frac{\\text{Number of favorable outcomes for event E}}{\\text{Total number of possible outcomes in the sample space S}}$.
         It gives each of the $n$ outcomes a mass of $\\frac{1}{n}$. If instead we treated outcomes as geometric points (dots), each with zero "probability mass," we'd face the paradox that every single outcome has probability zero, yet their sum must equal one.]@`,
        after:`To visualize these relationships between events-as-sets, we use [Venn diagrams](!/set-theory/visual-tools/venn-generator)—powerful tools that illustrate unions, intersections, complements, and other set operations that form the algebraic backbone of probability theory.`,
        svg:``

      },
      axioms:{
        title:`Basic Axioms of Probability`,
        link:'/probability/axioms',
        description:`The three Kolmogorov axioms provide a minimal yet complete framework for assigning consistent probabilities to events, laying the groundwork for all of probability theory.  From these principles flow essential rules—such as the addition rule for disjoint events and Bayes’ theorem—as well as many useful corollaries that drive rigorous problem‐solving in statistics, science, and engineering.
`

      },

      rules:{
        title:`Rules of Probability`,
        link:`/probability/rules`,
        before:`Probability rules translate the [axioms](!/probability#axioms) of probability into practical tools for quantifying uncertainty. By systematically combining events—through complements, unions, intersections, and conditioning—they form the backbone of both classical (combinatorial) analyses and more advanced topics.`,
        after:`With these rules in hand, you’re ready to tackle sections on combinatorial models, discrete and continuous distributions, conditional probability, Bayesian inference, and beyond. Refer back to our overall probability breakdown to see how each subtopic weaves together in your learning journey.`

      },
      combinatorial:{
        title:' Combinatorial Probability',
        link:'',
        before:``,
        after:``,
        description:`

Counting is the oldest tool in probability. Long before axioms or distributions, questions about games of chance were settled by listing the equally likely ways a game could unfold and dividing the favorable cases by the total. The hard part was rarely the division; it was finding a list of cases that really are equally likely.

**Why Combinatorial Counting Remains Essential**
Even with powerful general tools—[probability distributions](!/probability#distributions), [conditional‐probability](!/probability#conditional) identities, and [set algebra theorems](!/probability#set)—the direct application of [combinatorial](!/combinatorics) principles is often the most effective method:

 **Fundamental Combinatorial Rules**
  Employ the basic counting principle, permutations $P(n,k)$, combinations $\\binom{n}{k}$, and related identities (e.g. the binomial coefficient) to enumerate equally likely outcomes directly.

 **Simplicity**
  When all outcomes share equal likelihood, computing $\\binom{n}{k}$ or $n\\times(n-1)\\times\\cdots$ is more straightforward than constructing full distribution tables or applying Bayes’s theorem.

**Transparency**
  A step-by-step combinatorial argument—through case analysis or symmetry—makes explicit how each arrangement or selection contributes to the overall probability, avoiding opaque algebraic manipulation.

 **Efficiency for Small Sample Spaces**
  In problems involving a modest number of cards, dice, or slots, direct computation of permutations or combinations typically requires fewer conceptual steps than invoking general-purpose formulas.

 **Conceptual Insight**
  Deriving results via combinatorial identities deepens understanding of why certain events are more prevalent, reinforcing intuition that may be obscured by formulaic approaches.

 **Problem-Specific Customization**
  Combinatorics allows tailored strategies—case distinctions, bijective mappings, or the inclusion–exclusion principle—adapted to a problem’s unique constraints, rather than forcing it into a universal template.
`

      },
      distributions:{
        title:`Random Variables and Distributions`,
        before:`As we defined earlier, sample space $S$ is the full list of “all that can happen” in a given experiment.
But are all outcomes equally likely?
**The answer is: it depends.**
 As we know from everyday experience, some experiments—like flipping a fair coin or rolling a fair die—assign the same probability to each outcome, while in others certain outcomes carry more weight.
To capture how those weights are assigned—and how they change when we look at different features of the same experiment—we need the formal notion of a probability distribution.
In many problems, interest centers not on the raw outcomes themselves but on some numerical feature of those outcomes—what we call a [random variable](!/probability/random-variables). 
@academic[theorem:A Random Variable is simply a rule that assigns a number to every elementary outcome in the sample space.]@ 
By doing this, it becomes possible to talk about averages, variances and more, using the full toolbox of arithmetic and calculus.
@academic[theorem:The Probability Distribution of a [random variable](!/probability/random-variables) then tells us how likely each numerical value is to happen.]@
 It does this by gathering together all the elementary outcomes that map to the same number (or fall into the same range) and adding up their probabilities. Even when every outcome in the sample space is equally likely—say, each face of a fair die—different choices of [random variable](!/probability/random-variables) (for example, the face value itself versus “even or odd,” or “number of sixes in two rolls”) will group those outcomes differently. As a result, each of those measurements has its own distinct distribution, reflecting the particular way it “reads” the experiment. 
 At its heart, working with a probability distribution is simply about **deciding how to spread out your “degree of belief”** over every thing that could happen, and then using that spread to answer questions about uncertainty.

• **Assigning weight:** You begin by giving each possible outcome a nonnegative number (its weight), in such a way that all the weights add up to one.
• **Capturing uncertainty:** Those weights encode exactly how confident you are in each outcome, from “almost impossible” to “almost certain.”
• **Calculating what matters:** Once the weights are set, you can systematically compute things like “how much total weight falls in this region of outcomes,” or “what’s the average we’d expect,” or “how wildly outcomes vary.”
• **Guiding decisions:** With those calculations in hand, you can compare different spreads of belief, choose actions that maximize your expected gain, or measure how risky a plan is.
There are many different probability distributions—each with its own characteristic pattern—but they can be broadly classified into two main categories: [discrete distributions](!/probability/distributions/discrete), which assign probabilities to countable outcomes, and [continuous distributions](!/probability/distributions/continuous), which use density functions over intervals of real numbers.
`,
svg:
`
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg width="822" height="600" style="margin-left:200px;margin-top:-50px;" viewBox="0 140 1044 324" style="margin-left: 200px; margin-top: -100px; fill:none;stroke:none;fill-rule:evenodd;clip-rule:evenodd;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:1.5;" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<style class="text-font-style fontImports" data-font-family="Roboto">@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&amp;display=block');</style>
<g id="items" style="isolation: isolate">
<g id="blend" style="mix-blend-mode: normal">
<g id="g-root-cp_2_g-2_1cxecuc1hw5k3s-fill" data-item-order="-466118" transform="translate(518, 110)">
<g id="cp_2_g-2_1cxecuc1hw5k3s-fill" stroke="none" fill="#95bdff">
<g><path d="M 490 10L 10 10L 10 124.227C 50.2747 127.291 82 160.941 82 202C 82 243.059 50.2747 276.709 10 279.773L 10 394L 490 394L 490 10Z"></path></g>
</g>
</g>
<g id="g-root-cp_0_g-0_18hkupw1hw5kw2-fill" data-item-order="-466114" transform="translate(446, 236)">
<g id="cp_0_g-0_18hkupw1hw5kw2-fill" stroke="none" fill="#484848">
<g><path d="M 76 142C 112.451 142 142 112.451 142 76C 142 39.5492 112.451 10 76 10C 39.5492 10 10 39.5492 10 76C 10 112.451 39.5492 142 76 142ZM 103.2699 84.8789C 103.5027 85.4801 103.6191 86.159 103.6191 86.9154C 103.6191 87.8658 103.3766 88.7192 102.8917 89.4756C 102.4262 90.2321 101.6989 90.8236 100.7097 91.2503C 99.7399 91.677 98.4986 91.8904 96.9858 91.8904C 95.7444 91.8904 94.6001 91.7643 93.5527 91.5122C 92.5248 91.26 91.6326 90.8527 90.8761 90.2902C 90.1391 89.7278 89.5669 88.9907 89.1596 88.0791C 88.7523 87.1675 88.5487 86.0523 88.5487 84.7334L 79.7915 84.7334C 79.7915 87.1191 80.2861 89.1847 81.2753 90.9303C 82.2645 92.6759 83.5834 94.1112 85.232 95.2361C 86.9 96.3611 88.7523 97.2048 90.7889 97.7673C 92.8254 98.3103 94.891 98.5819 96.9858 98.5819C 99.3132 98.5819 101.4177 98.32 103.299 97.7963C 105.1804 97.2727 106.7999 96.5065 108.1576 95.498C 109.5153 94.4894 110.553 93.2578 111.271 91.8031C 111.988 90.3484 112.347 88.6998 112.347 86.8572C 112.347 85.1116 112.046 83.5503 111.445 82.1732C 110.844 80.7961 109.9517 79.5645 108.7686 78.4783C 107.5855 77.3922 106.1114 76.4127 104.3464 75.5399C 102.6008 74.6671 100.574 73.8816 98.2659 73.1833C 96.8888 72.7566 95.6766 72.3202 94.6292 71.8741C 93.5818 71.428 92.6993 70.9528 91.9817 70.4485C 91.2641 69.9442 90.721 69.4012 90.3525 68.8193C 90.0033 68.2374 89.8288 67.5877 89.8288 66.87C 89.8288 65.9197 90.0809 65.0662 90.5852 64.3098C 91.0895 63.534 91.8459 62.923 92.8545 62.4769C 93.8631 62.0114 95.1238 61.7787 96.6366 61.7787C 98.2077 61.7787 99.5072 62.0502 100.5352 62.5933C 101.5825 63.1364 102.3583 63.8831 102.8626 64.8335C 103.3863 65.7645 103.6482 66.8506 103.6482 68.092L 112.318 68.092C 112.318 65.5705 111.668 63.3303 110.369 61.3714C 109.0886 59.4124 107.2848 57.8705 104.9574 56.7455C 102.6299 55.6206 99.9048 55.0581 96.7821 55.0581C 94.4934 55.0581 92.389 55.3393 90.4688 55.9018C 88.5681 56.4643 86.9194 57.2692 85.5229 58.3166C 84.1265 59.3445 83.0403 60.5859 82.2645 62.0405C 81.4887 63.4758 81.1008 65.0759 81.1008 66.8409C 81.1008 68.6641 81.4693 70.2643 82.2063 71.6414C 82.9627 73.0185 83.9907 74.2307 85.2902 75.278C 86.6091 76.306 88.122 77.2079 89.8288 77.9837C 91.555 78.7595 93.3782 79.4578 95.2983 80.0785C 97.0246 80.6215 98.4307 81.1452 99.5169 81.6495C 100.603 82.1538 101.4468 82.6678 102.048 83.1915C 102.6493 83.6957 103.0566 84.2582 103.2699 84.8789ZM 77.6095 55.64L 67.8923 55.64L 58.2921 87.8835L 48.7198 55.64L 39.0608 55.64L 53.7238 98L 56.4586 98L 62.8592 98L 77.6095 55.64Z"></path></g>
</g>
</g>
<g id="g-root-cp_1_g-1_v6qtfo1hw5jb8-fill" data-item-order="-466110" transform="translate(26, 110)">
<g id="cp_1_g-1_v6qtfo1hw5jb8-fill" stroke="none" fill="#4e88e7">
<g><path d="M 490 10L 10 10L 10 394L 490 394L 490 279.773C 449.725 276.709 418 243.059 418 202C 418 160.941 449.725 127.291 490 124.227L 490 10Z"></path></g>
</g>
</g>
<g id="g-root-tx_discrete_zpoozo1hw6x37-fill" data-item-order="0" transform="translate(266, 248)">
<g id="tx_discrete_zpoozo1hw6x37-fill" stroke="none" fill="#ffffff">
<g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="12" y="34" dominant-baseline="ideographic">Discrete </tspan><tspan x="12" y="58" dominant-baseline="ideographic">Distributions</tspan></text></g>
</g>
</g>
<g id="g-root-tx_continuo_1hi7nno1hw6ww5-fill" data-item-order="0" transform="translate(638, 248)">
<g id="tx_continuo_1hi7nno1hw6ww5-fill" stroke="none" fill="#ffffff">
<g><text style="font: bold 20px Roboto, sans-serif; white-space: pre;" font-weight="bold" font-size="20px" font-family="Roboto, sans-serif"><tspan x="25.18" y="34" dominant-baseline="ideographic">Continuous </tspan><tspan x="12.76" y="58" dominant-baseline="ideographic">Distributions</tspan></text></g>
</g>
</g>
<g id="g-root-tx_usedforc_7r5381hw6xvw-fill" data-item-order="0" transform="translate(266, 308)">
<g id="tx_usedforc_7r5381hw6xvw-fill" stroke="none" fill="#ffffff">
<g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="12" y="28" dominant-baseline="ideographic">Used for countable </tspan><tspan x="12" y="46" dominant-baseline="ideographic">data</tspan></text></g>
</g>
</g>
<g id="g-root-tx_usedform_vb451g1hw6z9q-fill" data-item-order="0" transform="translate(614, 308)">
<g id="tx_usedform_vb451g1hw6z9q-fill" stroke="none" fill="#ffffff">
<g><text style="font: 15px Roboto, sans-serif; white-space: pre;" font-size="15px" font-family="Roboto, sans-serif"><tspan x="13.56" y="28" dominant-baseline="ideographic">Used for measurable </tspan><tspan x="122.31" y="46" dominant-baseline="ideographic">data</tspan></text></g>
</g>
</g>
<g id="g-root-ic_poll_1qa3tdw1hw5kp3-stroke" data-item-order="0" transform="translate(50, 206)">
<g id="ic_poll_1qa3tdw1hw5kp3-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="1">
<g><path d="M 62 198C 62 184.745178 51.254833 174 38 174C 24.745167 174 14.000001 184.745178 14.000001 198M 22 150C 22 158.836563 29.163445 166 38 166C 46.836555 166 54 158.836563 54 150C 54 141.163437 46.836555 134 38 134C 29.163445 134 22 141.163437 22 150M 130 198C 130 184.745178 119.254837 174 106 174C 92.745171 174 82 184.745178 82 198M 198 198C 198 184.745178 187.254837 174 174 174C 160.745178 174 150 184.745178 150 198M 90 150C 90 158.836563 97.163445 166 106 166C 114.836555 166 122 158.836563 122 150C 122 141.163437 114.836555 134 106 134C 97.163445 134 90 141.163437 90 150M 158 150C 158 158.836563 165.163437 166 174 166C 182.836563 166 190 158.836563 190 150C 190 141.163437 182.836563 134 174 134C 165.163437 134 158 141.163437 158 150M 22 114L 22 70L 54 70L 54 114M 90 114L 90 14L 122 14L 122 114M 158 114L 158 54L 190 54L 190 114M 14 114L 198 114"></path></g>
</g>
</g>
<g id="g-root-ic_moun_145i7441hw5ix5-stroke" data-item-order="0" transform="translate(782, 206)">
<g id="ic_moun_145i7441hw5ix5-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="1">
<g><path d="M 198 186L 18 186C 15.790861 186 14 184.209137 14 182L 14 26M 112.975998 134.18399C 114.431999 142.184006 116.639999 162 138 162M 34 162C 45.57655 161.984573 55.492233 153.707474 57.576 142.320007L 67.175995 89.751999C 68.376434 83.213867 72.873352 77.761841 79.06369 75.339462C 85.254028 72.917084 92.256943 73.869049 97.576004 77.856003M 74 162C 85.576546 161.984573 95.492233 153.707474 97.576004 142.320007L 107.176003 89.751999C 108.911362 80.708267 116.82328 74.170189 126.032005 74.170189C 135.240723 74.170189 143.152649 80.708267 144.888 89.751999L 154.488007 142.320007C 156.567368 153.683823 166.447601 161.953781 178 162"></path></g>
</g>
</g>
<g id="g-root-cp_2_g-2_1cxecuc1hw5k3s-stroke" data-item-order="-466118" transform="translate(518, 110)">
<g id="cp_2_g-2_1cxecuc1hw5k3s-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="1">
<g><path d="M 490 10L 10 10L 10 124.2273C 50.2747 127.2911 82 160.9406 82 202C 82 243.0594 50.2747 276.7089 10 279.7727L 10 394L 490 394L 490 10Z"></path></g>
</g>
</g>
<g id="g-root-cp_0_g-0_18hkupw1hw5kw2-stroke" data-item-order="-466114" transform="translate(446, 236)">
<g id="cp_0_g-0_18hkupw1hw5kw2-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="1">
<g><path d="M 76 142C 112.4508 142 142 112.4508 142 76C 142 39.5492 112.4508 10 76 10C 39.5492 10 10 39.5492 10 76C 10 112.4508 39.5492 142 76 142ZM 103.2699 84.8789C 103.5027 85.4801 103.6191 86.159 103.6191 86.9154C 103.6191 87.8658 103.3766 88.7192 102.8917 89.4756C 102.4262 90.2321 101.6989 90.8236 100.7097 91.2503C 99.7399 91.677 98.4986 91.8904 96.9858 91.8904C 95.7444 91.8904 94.6001 91.7643 93.5527 91.5122C 92.5248 91.26 91.6326 90.8527 90.8761 90.2902C 90.1391 89.7278 89.5669 88.9907 89.1596 88.0791C 88.7523 87.1676 88.5487 86.0523 88.5487 84.7334L 79.7915 84.7334C 79.7915 87.1191 80.2861 89.1847 81.2753 90.9303C 82.2645 92.6759 83.5834 94.1112 85.232 95.2361C 86.9 96.3611 88.7523 97.2048 90.7889 97.7673C 92.8254 98.3103 94.891 98.5819 96.9858 98.5819C 99.3132 98.5819 101.4177 98.32 103.299 97.7963C 105.1804 97.2727 106.7999 96.5065 108.1576 95.498C 109.5153 94.4894 110.553 93.2578 111.2706 91.8031C 111.9883 90.3484 112.3471 88.6998 112.3471 86.8572C 112.3471 85.1116 112.0465 83.5503 111.4452 82.1732C 110.8439 80.7961 109.9517 79.5645 108.7686 78.4783C 107.5855 77.3922 106.1114 76.4127 104.3464 75.5399C 102.6008 74.6671 100.5739 73.8816 98.2659 73.1833C 96.8888 72.7566 95.6766 72.3202 94.6292 71.8741C 93.5818 71.428 92.6993 70.9528 91.9817 70.4485C 91.2641 69.9442 90.721 69.4012 90.3525 68.8193C 90.0033 68.2374 89.8288 67.5877 89.8288 66.87C 89.8288 65.9197 90.0809 65.0662 90.5852 64.3098C 91.0895 63.534 91.8459 62.923 92.8545 62.4769C 93.8631 62.0114 95.1238 61.7787 96.6366 61.7787C 98.2077 61.7787 99.5072 62.0502 100.5352 62.5933C 101.5825 63.1364 102.3583 63.8831 102.8626 64.8335C 103.3863 65.7645 103.6482 66.8506 103.6482 68.092L 112.318 68.092C 112.318 65.5705 111.6682 63.3303 110.3687 61.3714C 109.0886 59.4124 107.2848 57.8705 104.9574 56.7455C 102.6299 55.6206 99.9048 55.0581 96.7821 55.0581C 94.4934 55.0581 92.389 55.3393 90.4688 55.9018C 88.5681 56.4643 86.9194 57.2692 85.5229 58.3166C 84.1265 59.3445 83.0403 60.5859 82.2645 62.0405C 81.4887 63.4758 81.1008 65.0759 81.1008 66.8409C 81.1008 68.6641 81.4693 70.2643 82.2063 71.6414C 82.9627 73.0184 83.9907 74.2307 85.2902 75.278C 86.6091 76.306 88.122 77.2079 89.8288 77.9837C 91.555 78.7595 93.3782 79.4578 95.2983 80.0785C 97.0246 80.6215 98.4307 81.1452 99.5169 81.6495C 100.603 82.1538 101.4468 82.6678 102.048 83.1915C 102.6493 83.6957 103.0566 84.2582 103.2699 84.8789ZM 77.6095 55.64L 67.8923 55.64L 58.2921 87.8835L 48.7198 55.64L 39.0608 55.64L 53.7238 98L 62.8592 98L 77.6095 55.64Z"></path></g>
</g>
</g>
<g id="g-root-cp_1_g-1_v6qtfo1hw5jb8-stroke" data-item-order="-466110" transform="translate(26, 110)">
<g id="cp_1_g-1_v6qtfo1hw5jb8-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="4" stroke="#ffffff" stroke-width="1">
<g><path d="M 490 10L 10 10L 10 394L 490 394L 490 279.7727C 449.7253 276.7089 418 243.0594 418 202C 418 160.9406 449.7253 127.2911 490 124.2273L 490 10Z"></path></g>
</g>
</g>
</g>
</g>
</svg>
`,
        description:``,
        link:`/probability/distributions`

      },
      conditional:{
        title:`Conditional Probability & Independence`,
        before:`@academic[example:Conditional probability is simply the chance of something happening once you already know something else has happened. It tells you how your outlook on an event shifts when you gain new information about another event's occurrence.]@
`,
        after:``,
        link:'/probability/conditional-probability',
        description:`When you learn about [conditional probability](!/probability/conditional-probability), you’re really seeing how knowing that one event happened (B) changes your “bet” on another event (A).  That change (or lack of change) is exactly what we mean by dependence or independence:

 **Dependent events**:
  If knowing that B occurred **does** change your opinion about $A$, then $A$ and $B$ are **dependent**.
    $P(A\\mid B)\\;\\neq\\;P(A).$
  Or in simple words: “Once I see $B$ happen, my chance of $A$ goes up or down compared to what I thought before.”

 **Independent events**:
  If knowing that $B$ occurred **doesn’t** change your opinion about likelihood of $A$, then $A$ and $B$ are [independent](!/probability/independence).
 \t\t\t\t\t\t$P(A\\mid B)\\;=\\;P(A)$
 Equivalently, the fact that $B$ happened gives you zero new information about $A$.

 **The multiplication rule for independent events is**:
    $P(A\\cap B)\\;=\\;P(A)\\,P(B)$
  **The intuition behind it**:
  If two events don’t influence each other, the probability that both happen is just the product of their individual chances. In other words, to find the chance of A and B occurring together, you multiply P(A) by P(B).

@academic[pitfall,aside:true,width:35%:Multiplying dependent events
For one die roll, with $A$ = even and $B$ = greater than $3$, the product gives $P(A \\cap B) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$. But $A \\cap B = \\{4, 6\\}$, so $P(A \\cap B) = \\frac{2}{6} = \\frac{1}{3}$: the events are dependent.
[Read more](!#pitfall-multiplying-dependent-events)]@

The product formula rests on the condition that knowing $B$ leaves the chance of $A$ unchanged. That condition is a property of the particular experiment and the particular pair of events, and it can be tested directly by comparing $P(A \\mid B)$ with $P(A)$. When the two differ, $P(A \\cap B)$ is found from the conditional probability instead, as $P(B)\\,P(A \\mid B)$.

`,

      },
      symbols:{
        title:'Probability Symbols Reference',
        description:`Our [Probability Symbols page](!/math-symbols/probability) delivers a systematic reference for notation used in probability theory and statistics. This collection serves as an essential guide for students and professionals working with statistical concepts.
The reference organizes symbols into practical categories including probability notations (P(A), P(A|B)), random variables and distributions (f_X(x), F_X(x)), and common distribution families (Bin(n,p), N(μ,σ²)). It extends to advanced topics like statistical measures (E(X), Var(X)), hypothesis testing parameters (H₀, α, p-value), and information theory metrics (H(X), I(X;Y)).
Specialized sections cover moment generating functions (M_X(t)), key probability inequalities (Markov's, Chebyshev's), Bayesian methods, and regression analysis notation—all presented with precise LaTeX formatting to support academic writing and research in probability and statistics.`,
link:'/math-symbols/probability'
      },
      function:{
        title:'Probability Function',
        description:`**Almost every probability topic ultimately relies on a single idea:**
A probability function describes how probability is distributed across all possible outcomes of a [random variable](!/probability#distributions).
This rule is called a probability function, and it is the mathematical relation that turns a vague notion of uncertainty into something precise and analyzable.

A [probability function](!/probability/probability-function) specifies how likely each possible value of a [random variable](!/probability#distributions) is.
It determines how probability is distributed across the outcomes and forms the basis on which all familiar probability [distributions](!/probability#distributions) are built. Whether we study simple models like coin tossing or more structured distributions that arise in statistics, the probability function is always the mechanism operating underneath.
`,
after:`Because of its central role, this concept receives its own dedicated [page](!/probability/probability-function), where the idea is developed more formally and connected to the structure of probability distributions.
If you want to understand what a distribution really is, the probability function is the natural place to begin.`,
link:'/probability/probability-function'
      },
      pitfalls:{
        title:`Common Pitfalls`,
        content:`Each of the two mistakes below is marked where it happens in the sections above; here each is worked through in full, with the wrong and the right working side by side.`,
        after: `Both slips use a formula outside its conditions. The ratio of favourable to all outcomes needs equally likely outcomes, and $P(A)\\,P(B)$ needs independent events. Comparing two outcomes on the list, or checking that the answer is a possible probability for the experiment, catches both.`,
      },


    }



  const introContent = {
    id: "intro",
    title: "Introduction to Probability Section",
    content: `**Probability** is a field of mathematics that deals with  **uncertainty** and provides tools to measure and analyze how likely events are to occur. It begins with basic concepts such as outcomes, events, and sample spaces, forming the foundation for calculating likelihoods.
Central to probability is the concept of **probability measures**, which assign values between 0 and 1 to **events**, indicating their **likelihood**. An impossible event has probability 0, and a certain event has probability 1. Key principles include **independence** (events that do not influence each other) and **conditional probability**, which considers the likelihood of an event given that another has occurred.
Probability also introduces **random variables**, which assign numerical values to outcomes. These variables are categorized as either **discrete** (taking specific values, like rolling a dice) or **continuous**(taking any value within a range, like measuring temperature). Important measures such as **expectancy(average value)** and **variance(spread or variability)** are used to summarize the behavior of **random variables**.
Advanced topics include **distributions**, such as the **binomial**, **normal**, and **Poisson distributions**, which model specific types of random phenomena. These tools are essential for understanding patterns in **random processes** and making informed predictions.
Probability is widely applied in science, engineering, finance, and everyday decision-making. It forms the basis for statistics, enabling data-driven insights and predictions, and supports fields like machine learning, risk analysis, and quantum mechanics. By studying probability, students develop skills to reason about uncertainty and draw conclusions from incomplete information.`
  }


  const axiomsData = [
    {
      title: 'Non-negativity axiom',
      text: 'For any event A, P(A) ≥ 0 (together with the other two axioms this gives P(A) ≤ 1).'
    },
    {
      title: 'Normalization axiom',
      text: '$P(S) = 1$, meaning the whole sample space S has probability exactly 1'
    },
    {
      title: 'Countable additivity axiom',
      text: 'If A₁, A₂, … are disjoint, then P(⋃ᵢ Aᵢ) = ∑ᵢ P(Aᵢ).'
    }
  ];

  const keyWords = [
    'probability',
    'learn probability',
    'probability formulas',
    'probability theory',
    'probability distributions',
    'probability concepts',
    'random variables',
    'probability basics'
  ]

  const canonicalUrl = 'https://www.learnmathclass.com/probability/basics'
  const lastModified = new Date().toISOString()

  // FAQ pass 2026-11-01: new FAQ section (the page had none). Questions come
  // from material no heading asks: the Pascal-Fermat fact box and the list of
  // reasons to count (Combinatorial Probability), the fractions fact box (Set
  // Theory), the multiplying-dependent-events pitfall (Conditional Probability)
  // and the uncorrelated and orthogonal entries of the Key Terms box.
  const faqQuestions = {
    obj1: {
      question: "How did Pascal and Fermat split the stakes of an unfinished game?",
      answer: "By counting equally likely endings. One player needed $2$ more wins and the other $3$, so at most $4$ more rounds would settle the game. Fermat imagined all $4$ rounds played out, even past the deciding one, which makes the $2^4 = 16$ win-loss sequences equally likely. The first player wins at least $2$ of the $4$ rounds in $6 + 4 + 1 = 11$ of them, so the stakes split $11 : 5$. This exchange of letters in 1654 is often taken as the start of probability theory.",
      sectionId: "combinatorial"
    },
    obj2: {
      question: "When is counting outcomes easier than using a probability formula?",
      answer: "When the outcomes are equally likely and there are not too many of them. For a few cards, dice or slots, counting with permutations $P(n,k)$ and combinations $\\binom{n}{k}$ usually takes fewer steps than building a distribution table or applying the Bayes theorem, and it shows where each arrangement comes from. The method rests on one condition: the list being counted must really consist of equally likely cases, which is where most counting mistakes start.",
      sectionId: "combinatorial"
    },
    obj3: {
      question: "What is the chance that a random number between 0 and 1 is a fraction?",
      answer: "Zero. The fractions in $[0,1]$ can be listed one by one, each single number has probability $0$ when the number is picked uniformly, and countable additivity adds countably many zeros to $0$. So the number is irrational with probability $1$. This is no contradiction: additivity covers only countable sums, and the uncountably many points of $[0,1]$ can together carry a total of $1$ while each carries nothing. That is why probability is assigned to sets of outcomes rather than to single points.",
      sectionId: "set"
    },
    obj4: {
      question: "Can you find P(A and B) by multiplying P(A) and P(B)?",
      answer: "Only when $A$ and $B$ are independent. On one roll of a fair die, take $A$ = even and $B$ = greater than $3$. The product gives $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$, but both happen only on $4$ and $6$, so $P(A \\cap B) = \\frac{2}{6} = \\frac{1}{3}$. A quick check: every probability for one roll is a whole number of sixths, and $\\frac{1}{4}$ is not. In general use $P(A \\cap B) = P(B)\\,P(A \\mid B)$, here $\\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$.",
      sectionId: "conditional"
    },
    obj5: {
      question: "What is the difference between uncorrelated and orthogonal random variables?",
      answer: "Uncorrelated means $\\operatorname{Cov}(X,Y) = 0$, that is $E[XY] = E[X]\\,E[Y]$; orthogonal means $E[XY] = 0$. Since $\\operatorname{Cov}(X,Y) = E[XY] - E[X]\\,E[Y]$, the two conditions are the same when at least one of the variables has mean $0$; otherwise no pair can satisfy both. Two independent fair dice are uncorrelated, yet $E[XY] = 3.5 \\cdot 3.5 = 12.25$, so they are not orthogonal.",
      sectionId: "0"
    }
  }

  // MistakeFix batch 16, 2026-11-04: the "Common Pitfalls" entries, moved word for word
  // out of sectionContent.pitfalls into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'treating-unequal-outcomes-as-equally-likely', name: `Treating unequal outcomes as equally likely`, errorAt: 0,
        what: `The ratio of favorable outcomes to all outcomes is applied to a list of outcomes that are not equally likely. The ratio counts outcomes, so it gives the right probability only when every outcome on the list carries the same weight.`,
        wrong: [`Two dice are rolled, and the sample space is taken as the possible sums $2, 3, \\ldots, 12$. That is $11$ outcomes, one of them favorable:
$$P(\\text{sum} = 7) = \\frac{1}{11}$$`],
        right: [`The equally likely outcomes are the $36$ ordered pairs (first die, second die). Six of them give a sum of $7$: $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$.`, `$$P(\\text{sum} = 7) = \\frac{6}{36} = \\frac{1}{6}$$`],
        why: `The question is about the sum, so the sums look like the natural outcomes. The list of sums does not show that different sums arise from different numbers of pairs.`,
        check: `Compare two outcomes on the list. A sum of $2$ arises only from $(1,1)$, with probability $\\frac{1}{36}$, while a sum of $7$ arises in six ways; the two cannot have the same probability.` },
      { id: 'multiplying-dependent-events', name: `Multiplying dependent events`, errorAt: 0,
        what: `The probability that two events both happen is found as $P(A)\\,P(B)$ without checking that the events are independent. The product formula holds only when knowing one event leaves the chance of the other unchanged.`,
        wrong: [`One roll of a fair die; $A$ = even $= \\{2, 4, 6\\}$, $B$ = greater than $3$ $= \\{4, 5, 6\\}$.`, `$$P(A \\cap B) = P(A)\\,P(B) = \\frac{1}{2} \\cdot \\frac{1}{2}$$
$$= \\frac{1}{4}$$`],
        right: [`$A \\cap B = \\{4, 6\\}$, two of the six faces.`, `$$P(A \\cap B) = \\frac{2}{6} = \\frac{1}{3}$$`, `The same result comes from the conditional probability: $P(B)\\,P(A \\mid B) = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$.`],
        why: `The product rule is short and is often the first rule met for "and", so it is applied by habit, and independence is assumed instead of checked.`,
        check: `With six equally likely faces, every probability for one roll is a whole number of sixths, and $\\frac{1}{4}$ is not. Comparing $P(A \\mid B) = \\frac{2/6}{3/6} = \\frac{2}{3}$ with $P(A) = \\frac{1}{2}$ shows the events are dependent.` },
    ],
  };

  return {
    props: {
    pitfallData,
      faqQuestions,
      sectionContent,
      introContent,
      keyWords,
      canonicalUrl,
      lastModified,
      axiomsData,
      probabilityRulesTreeData,
      // probabilityTOCTreeData,
    }
  }
}

export default function ProbabilityBasicsPage({ pitfallData, 
  sectionContent, 
  introContent, 
  keyWords,
  canonicalUrl,
  lastModified,
  axiomsData,
  probabilityRulesTreeData,
  // probabilityTOCTreeData,
  faqQuestions,

}) {
  // Reconstruct sections with React components
  const probabilitySections = [
     {
        id:'0',
        title:sectionContent.obj0.title,
        link:sectionContent.obj0.link,
        content:[
          sectionContent.obj0.content,
          sectionContent.obj0.after,
        ]
    },
    {
      id: 'concepts',
      title: sectionContent.concepts.title, 
     
      content: sectionContent.concepts.description
    },
    {
      id:'set',
      title:'Set Theory & Event Algebra',
      content:[
        sectionContent.set.before,
        probabilityConceptsData["Sample Space"].svg,
        sectionContent.set.between,
        probabilityConceptsData["Zero Probability Paradox"].svg,
        sectionContent.set.content,
        setsProbabilityData["Events as Sets in Probability"].svg,
        sectionContent.set.after,
        `@academic[punchline:Probability lives on sets of outcomes, not on single points, so the algebra of sets becomes the algebra of events.]@`,
      ]

    },
    {
      id: 'axioms',
      title: sectionContent.axioms.title, 
      link:sectionContent.axioms.link,
      content: [
        sectionContent.axioms.description,
        <MyList
        key={1}
        data={axiomsData}
        type="dot"     // • marker
        boxed={true}
        compact={false}
        divided={false}
        color="blue"
        width="600px"
        // math={true}
        article={true}  // <-- treats each item as {title, text}
        centered={false}
       
      />
      
      ]
    },
    {

      id:'rules',
      title:sectionContent.rules.title,
      link:sectionContent.rules.link,
      content:[
        sectionContent.rules.before,
        <TreeStructure2
        key={1}
        data={probabilityRulesTreeData} 
        // expandTopLevel={true} 
        viewMode="parsed" />,
        sectionContent.rules.after
      ]

    },
    {
      id:'combinatorial',
      title:sectionContent.combinatorial.title,
      link:'',
      content:[
        sectionContent.combinatorial.description,
      ]

    },
    {
      id:'distributions',
      title:sectionContent.distributions.title,
      link:sectionContent.distributions.link,
      content:[
        sectionContent.distributions.before,

        // sectionContent.distributions.svg,
         <div key={'dist'} style={{
                    textAlign: 'center',
                    transform: 'scale(0.98)',
                    transformOrigin: 'center',
                    marginTop:'50px',
                    marginLeft:'-150px'
                  }} dangerouslySetInnerHTML={{ 
                    __html:   sectionContent.distributions.svg,
                  }} />,
        `@academic[punchline:One experiment can carry many distributions: each random variable regroups the same total probability of 1 by its own values.]@`,
               

        
      ]

    },
    {

      id:'conditional',
      title:sectionContent.conditional.title,
      link:sectionContent.conditional.link,
      content:[
        sectionContent.conditional.before,
        sectionContent.conditional.description,
        <DiagramFrame
          key={'set-diagram-dependent-events'}
          id="dependent-events-die"
          title="How knowing B changes the chance of A"
          source="/probability/basics"
          related={false}
          before={'The die example as a picture. Select $A$, then switch the condition to "given $B$": only the outcomes inside $B$ stay in play, and the chance of $A$ changes.'}
        >
          <SetDiagram data={dependentEventsDiagram} variant="operations" theme={setDiagramTheme} />
        </DiagramFrame>,

      ]

    },
    {
      id:'function',
      title:sectionContent.function.title,
      link:sectionContent.function.link,
      content:[
        sectionContent.function.description,
         <div key={'function'} style={{
                    textAlign: 'center',
                    transform: 'scale(0.98)',
                    transformOrigin: 'center',
                    marginTop:'50px',
                    marginLeft:'-150px'
                  }} dangerouslySetInnerHTML={{ 
                    __html:   probabilityFunctionData["Central Role of Probability Function"].svg,
                  }} />,
        sectionContent.function.after,

      ]

    },
    {
      id:'pitfalls',
      title:sectionContent.pitfalls.title,
      link:'',
      content:[
        sectionContent.pitfalls.content,
        <DiagramFrame
          key={'pitfalls-mistakes'}
          id="probability-basics-pitfalls"
          title="Common pitfalls with basic probability"
          source="/probability/basics"
          after={sectionContent.pitfalls.after}
        >
          <MistakeFix data={pitfallData} variant="trace" />
        </DiagramFrame>,
      ]
    },
    {
      id: 'symbols',
      title: sectionContent.symbols.title, // Give it a proper title
      link: sectionContent.symbols.link, // Optional
      content: [
        {
          content:sectionContent.symbols.description,
          layout: 'horizontal',
          position: 'center', // or 'left' if you prefer
          width: 8 // full width
        }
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
        title:`Probability Basics FAQ`,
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Probability Basics - Learn Mathematics",
    "description": "Comprehensive guide to probability theory including formulas, distributions, and core concepts. Learn about random variables, probability measures, and their applications.",
    "keywords": keyWords.join(", "),
    "url": canonicalUrl,
    "dateModified": lastModified,
    "inLanguage": "en-US",
    "mainEntity": {
      "@type": "Article",
      "name": "Probability Basics",
      "dateModified": lastModified,
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      }
    }
  }

  const pageTitle = "Probability Basics: Concepts, Rules & Distributions | Learn Math Class"
  const pageDescription = "The full conceptual tour of probability: sample spaces, events, axioms, rules, combinatorial counting, random variables, distributions, conditional probability, and the probability function - with diagrams and interactive lists."

  return (
    <>
      <Head>
        {/* Essential Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={keyWords.join(", ")} />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        
        {/* Canonical URL */}
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Learn Math Class" />
        <meta property="og:locale" content="en_US" />
        <meta property="article:modified_time" content={lastModified} />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        {/* Additional Meta Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Structured Data */}
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      {/* <GenericNavbar/> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar 
        side='right'
        topOffset='55px' 
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      /> 
      <Breadcrumb/>
     
      <main>
        <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>
          Probability Basics: Concepts, Rules, and Distributions
        </h1>
        <SectionTableOfContents sections={probabilitySections}
         showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "siblings"
         secondaryNavTitle="More in this Section" />
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <IntroSection 
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
          backgroundColor="#f2f2f2"
          textColor="#06357a"
        />
        <br/>
          <KeyTermsCard
  id="0"
  title={sectionContent.obj0.title}
  content={sectionContent.obj0.content}
  after={sectionContent.obj0.after}
  variant="light"
/>
        <br/>
        <Sections sections={probabilitySections.slice(1)}/>
        <br/>
        <br/>
        <br/>
        {/* <ScrollUpButton/> */}
      </main>
    </>
  )
}