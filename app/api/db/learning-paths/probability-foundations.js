// Learning path: Probability foundations (pilot).
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages – check with `npm run check-paths`.

const probabilityFoundations = {
  id: 'probability-foundations',
  version: 1,
  title: 'Probability foundations',
  subject: 'probability',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn probability from zero',
  audience: 'High school and first-year students with no probability background',
  description:
    'Nine steps from "what can happen" to expected value. You build the language first (outcomes, events, rules), then learn how information changes a probability, and finish by attaching numbers to outcomes and averaging them.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'sample-space',
      title: 'Sample space',
      route: '/probability/sample-space',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Every probability question starts by listing what can happen. That list is the sample space, and everything later in this path is measured against it.',
      keyIdea: '$S = \\{\\text{all possible outcomes}\\}$',
      outcome: 'Write the sample space of a simple experiment such as a coin toss, a die roll or two dice.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-outcomes', label: 'Read how outcomes are listed', type: 'read', anchor: 'outcomes' },
        { id: 'tool', label: 'Try the dice roll tool', type: 'tool', route: '/probability/visual-tools/dice-roll' },
      ],
    },
    {
      id: 'events',
      title: 'Events',
      route: '/probability/events',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A question about the outcome – "is it even?" – picks out some outcomes and leaves the rest. That selection is an event, and it is events, not single outcomes, that get probabilities.',
      keyIdea: '$A \\subseteq S$',
      outcome: 'Turn a question in words into a subset of the sample space and combine two events with "and", "or" and "not".',
      tasks: [
        { id: 'read-sets', label: 'Read events as sets', type: 'read', anchor: 'sets' },
        { id: 'read-relations', label: 'Read how events relate', type: 'read', anchor: 'relations' },
        { id: 'tool', label: 'Try the Venn diagram tool', type: 'tool', route: '/probability/visual-tools/venn-diagrams' },
      ],
    },
    {
      id: 'probability-axioms',
      title: 'Probability axioms',
      route: '/probability/axioms',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Now that events exist, three short rules say what a probability is allowed to be. Every formula in the remaining steps is a consequence of these three.',
      keyIdea: '$P(A) \\ge 0, \\quad P(S) = 1, \\quad P(A \\cup B) = P(A) + P(B)$ for disjoint $A, B$',
      outcome: 'Use the three axioms to find the probability of a complement and of a union of disjoint events.',
      tasks: [
        { id: 'read-axioms', label: 'Read the three axioms', type: 'read', anchor: 'axioms' },
        { id: 'read-consequences', label: 'Read what follows from them', type: 'read', anchor: 'consequences' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$A$ and $B$ are disjoint, $P(A) = 0.3$ and $P(B) = 0.5$. What is $P(A \\cup B)$?',
            options: ['$0.15$', '$0.5$', '$0.8$', '$1$'],
            answer: 2,
            explain: 'Disjoint events cannot happen together, so their probabilities add: $0.3 + 0.5 = 0.8$.',
          },
          {
            id: 'q2',
            prompt: '$P(A) = 0.35$. What is the probability that $A$ does not happen?',
            options: ['$0.35$', '$0.65$', '$1$', '$1.35$'],
            answer: 1,
            explain: '$A$ and "not $A$" are disjoint and together make the whole sample space, so the two probabilities add to $1$: $1 - 0.35 = 0.65$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the basic rules', route: '/probability/rules', anchor: 'basic', minutes: 4 },
        },
      },
    },
    {
      id: 'conditional-probability',
      title: 'Conditional probability',
      route: '/probability/conditional-probability',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'So far the sample space was fixed. Here you learn what happens when you find out that some event $B$ occurred: $B$ becomes the new sample space and every probability is measured inside it.',
      keyIdea: '$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$',
      outcome: 'Compute $P(A \\mid B)$ from given probabilities or from a list of outcomes, and explain why we divide by $P(B)$.',
      tasks: [
        { id: 'read-formula', label: 'Read the formula', type: 'read', anchor: 'formula' },
        { id: 'tool', label: 'Try the visualizer', type: 'tool', route: '/probability/visual-tools/conditional-probability' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cap B) = 0.2$. What is $P(A \\mid B)$?',
            options: ['$0.2$', '$0.4$', '$0.5$', '$0.8$'],
            answer: 2,
            explain: 'Divide the overlap by $P(B)$: $0.2 / 0.4 = 0.5$.',
          },
          {
            id: 'q2',
            prompt: 'A fair die is rolled and you are told the result is even. What is the probability that it is greater than $3$?',
            options: ['$1/3$', '$1/2$', '$2/3$', '$1$'],
            answer: 2,
            explain: 'The new sample space is $\\{2, 4, 6\\}$. Two of its three outcomes, $4$ and $6$, are greater than $3$, so the answer is $2/3$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the multiplication rule', route: '/probability/rules', anchor: 'multy', minutes: 4 },
        },
      },
    },
    {
      id: 'independence',
      title: 'Independence',
      route: '/probability/independence',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Conditioning usually changes a probability. Independence is the special case where it changes nothing: knowing $B$ happened tells you nothing about $A$.',
      keyIdea: '$P(A \\cap B) = P(A)\\,P(B)$',
      outcome: 'Test whether two events are independent and tell independent events apart from disjoint ones.',
      tasks: [
        { id: 'read-meaning', label: 'Read what independence means', type: 'read', anchor: 'meaning' },
        { id: 'read-formula', label: 'Read the formula', type: 'read', anchor: 'formula' },
        { id: 'read-examples', label: 'Read the examples', type: 'read', anchor: 'examples' },
      ],
    },
    {
      id: 'total-probability',
      title: 'Law of total probability',
      route: '/probability/total-probability',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Some probabilities are hard to find directly but easy inside each of several cases. This law puts the cases back together, weighting each one by how likely it is.',
      keyIdea: '$P(A) = \\sum_i P(A \\mid B_i)\\,P(B_i)$',
      outcome: 'Split a probability over cases that cover everything without overlap, and add the weighted pieces.',
      tasks: [
        { id: 'read-law', label: 'Read the law', type: 'read', anchor: 'law' },
        { id: 'tool', label: 'Try the visualizer', type: 'tool', route: '/probability/visual-tools/total-probability' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Box 1 is chosen with probability $0.4$ and Box 2 with probability $0.6$. A red ball is drawn with probability $0.5$ from Box 1 and $0.25$ from Box 2. What is the probability of drawing red?',
            options: ['$0.25$', '$0.35$', '$0.375$', '$0.75$'],
            answer: 1,
            explain: 'Weight each case by its probability: $0.5 \\cdot 0.4 + 0.25 \\cdot 0.6 = 0.2 + 0.15 = 0.35$.',
          },
          {
            id: 'q2',
            prompt: 'A die is rolled. Which pair of cases can be used in the law of total probability?',
            options: [
              '$\\{1, 2\\}$ and $\\{2, 3, 4, 5, 6\\}$',
              '"even" and "odd"',
              '$\\{1, 2, 3\\}$ and $\\{5, 6\\}$',
              '"even" and "greater than $3$"',
            ],
            answer: 1,
            explain: 'The cases must cover every outcome and must not overlap. Only "even" and "odd" do both.',
          },
        ],
        onFail: {
          review: { title: 'Review: the conditional probability formula', route: '/probability/conditional-probability', anchor: 'formula', minutes: 4 },
        },
      },
    },
    {
      id: 'bayes-theorem',
      title: 'Bayes\' theorem',
      route: '/probability/bayes-theorem',
      minutes: 12,
      kind: 'milestone',
      optional: false,
      track: 'core',
      essence:
        'You know how likely the evidence is under each cause; you want how likely each cause is given the evidence. Bayes\' theorem turns the conditional around, using the two previous steps together.',
      keyIdea: '$P(A \\mid B) = \\dfrac{P(B \\mid A)\\,P(A)}{P(B)}$',
      outcome: 'Reverse a conditional probability and explain why a positive result on a good test can still leave the cause unlikely.',
      tasks: [
        { id: 'read-words', label: 'Read the theorem in words', type: 'read', anchor: 'words' },
        { id: 'read-formula', label: 'Read the formula', type: 'read', anchor: 'formula' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$P(A) = 0.2$, $P(B \\mid A) = 0.5$ and $P(B) = 0.4$. What is $P(A \\mid B)$?',
            options: ['$0.1$', '$0.2$', '$0.25$', '$0.5$'],
            answer: 2,
            explain: '$P(A \\mid B) = \\dfrac{0.5 \\cdot 0.2}{0.4} = \\dfrac{0.1}{0.4} = 0.25$.',
          },
          {
            id: 'q2',
            prompt: 'A condition affects $1\\%$ of people. A test is positive for $90\\%$ of those who have it and for $10\\%$ of those who do not. A person tests positive. How likely is it that they have the condition?',
            options: ['$1\\%$', 'about $8\\%$', 'about $50\\%$', '$90\\%$'],
            answer: 1,
            explain: '$P(\\text{positive}) = 0.9 \\cdot 0.01 + 0.1 \\cdot 0.99 = 0.108$, so the answer is $0.009 / 0.108 \\approx 0.083$. Most positives come from the large healthy group.',
          },
        ],
        onFail: {
          review: { title: 'Review: the law of total probability', route: '/probability/total-probability', anchor: 'law', minutes: 5 },
        },
      },
    },
    {
      id: 'random-variables',
      title: 'Random variables',
      route: '/probability/random-variables',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Events answer yes-or-no questions. To ask "how many?" or "how much?" you attach a number to every outcome. That rule is a random variable, and it is what lets you average.',
      keyIdea: '$X : S \\to \\mathbb{R}$',
      outcome: 'Define a random variable for an experiment and read a statement such as $P(X = 2)$ as the probability of an event.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-types', label: 'Read the two types', type: 'read', anchor: 'types' },
        { id: 'read-probability', label: 'Read how probabilities are written', type: 'read', anchor: 'probability' },
      ],
    },
    {
      id: 'expected-value',
      title: 'Expected value',
      route: '/probability/expected-value',
      minutes: 12,
      kind: 'milestone',
      optional: false,
      track: 'core',
      essence:
        'The last step sums up a random variable in one number: its long-run average, where each value counts in proportion to its probability.',
      keyIdea: '$E[X] = \\sum_x x\\,P(X = x)$',
      outcome: 'Compute the expected value of a discrete random variable from its table of values and probabilities.',
      tasks: [
        { id: 'read-discrete', label: 'Read the discrete case', type: 'read', anchor: 'discrete' },
        { id: 'tool', label: 'Try the visualizer', type: 'tool', route: '/probability/visual-tools/expected-value' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$X$ takes the values $0, 1, 2$ with probabilities $0.5, 0.3, 0.2$. What is $E[X]$?',
            options: ['$0.7$', '$1$', '$1.5$', '$3$'],
            answer: 0,
            explain: '$0 \\cdot 0.5 + 1 \\cdot 0.3 + 2 \\cdot 0.2 = 0.7$.',
          },
          {
            id: 'q2',
            prompt: 'A game costs $2$ to play. It pays $10$ with probability $0.1$ and nothing otherwise. What is the expected net gain per game?',
            options: ['$-2$', '$-1$', '$0$', '$1$'],
            answer: 1,
            explain: 'The expected payout is $10 \\cdot 0.1 = 1$. After the cost of $2$ the expected net gain is $1 - 2 = -1$.',
          },
        ],
        onFail: {
          review: { title: 'Review: what a random variable is', route: '/probability/random-variables', anchor: 'definition', minutes: 4 },
        },
      },
    },
  ],
};

export default probabilityFoundations;
