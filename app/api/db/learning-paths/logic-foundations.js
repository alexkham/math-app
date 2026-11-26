// Learning path: Logic foundations. Texts approved by the owner 2026-11-26.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the propositional-logic lessons they
// are NAMES ('definition', 'truth_table', 'contigency' – spelled as on the page). The two
// truth-tables lessons use NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle
// shifts them, and `npm run check-paths` cannot see that – re-read the anchors after editing them.

const logicFoundations = {
  id: 'logic-foundations',
  version: 1,
  title: 'Logic foundations',
  subject: 'logic',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn logic from zero',
  audience: 'Students starting logic',
  description:
    'Nine steps from what a proposition is to statements that hold in both directions. You first learn how formulas are built and how a truth table gives them a value, then study "if … then" and its related forms, and finish with formulas that are always true, always false, or equal in meaning.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'propositional-logic',
      title: 'Propositional logic',
      route: '/logic/propositional-logic',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Propositional logic studies statements that are either true or false and the ways to join them.',
      keyIdea: '$\\neg P, \\ P \\land Q, \\ P \\lor Q$',
      outcome: 'Say what a proposition is and what syntax and semantics each deal with.',
      tasks: [
        { id: 'read-overview', label: 'Read the overview', type: 'read', anchor: 'intro' },
        { id: 'read-syntax', label: 'Read about syntax', type: 'read', anchor: 'syntax' },
        { id: 'read-semantics', label: 'Read about semantics', type: 'read', anchor: 'semantics' },
      ],
    },
    {
      id: 'logic-syntax',
      title: 'Building formulas',
      route: '/logic/propositional-logic/syntax',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Formulas are built from letters, connectives and brackets by a few fixed rules. Anything built another way is not a formula.',
      keyIdea: '$\\neg\\varphi, \\ (\\varphi \\land \\psi)$',
      outcome: 'Tell a well-formed formula from a badly formed one.',
      tasks: [
        { id: 'read-alphabet', label: 'Read the alphabet', type: 'read', anchor: 'alphabet' },
        { id: 'read-formation', label: 'Read the formation rules', type: 'read', anchor: 'formation' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Which of these is a well-formed formula?',
            options: ['$P \\land \\lor Q$', '$(P \\to Q$', '$\\neg(P \\lor Q)$', '$P \\neg Q$'],
            answer: 2,
            explain:
              '$P \\lor Q$ is a formula, and negating a formula gives a formula. The others have two connectives in a row, an open bracket, or a negation used to join two letters.',
          },
          {
            id: 'q2',
            prompt: 'Which of these is an atomic proposition?',
            options: ['$\\neg P$', '$P \\land Q$', '$Q$', '$(P \\to Q)$'],
            answer: 2,
            explain: 'An atomic proposition is a single letter. The others are built from letters with a connective.',
          },
        ],
        onFail: {
          review: { title: 'Review: syntax', route: '/logic/propositional-logic', anchor: 'syntax', minutes: 4 },
        },
      },
    },
    {
      id: 'logic-semantics',
      title: 'Truth values',
      route: '/logic/propositional-logic/semantics',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The truth value of a formula follows from the values of its letters. A truth table lists every case.',
      keyIdea: '$2^n$ rows',
      outcome: 'Read a truth table and sort a formula as always true, always false, or mixed.',
      tasks: [
        { id: 'read-intro', label: 'Read the introduction to semantics', type: 'read', anchor: 'intro' },
        { id: 'read-three-kinds', label: 'Read the three kinds of formulas', type: 'read', anchor: 'contigency' },
        { id: 'tool', label: 'Try the syntax tree and truth table tool', type: 'tool', route: '/logic/propositional-logic/syntax/tree-builder' },
      ],
    },
    {
      id: 'implication',
      title: 'Implication',
      route: '/logic/propositional-logic/semantics/implication',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: '"If $P$ then $Q$" fails in exactly one case: $P$ true and $Q$ false.',
      keyIdea: '$P \\to Q$',
      outcome: 'Give the truth value of an implication in every case.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-truth-table', label: 'Read the truth table', type: 'read', anchor: 'truth_table' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'In which case is $P \\to Q$ false?',
            options: ['$P$ true, $Q$ true', '$P$ true, $Q$ false', '$P$ false, $Q$ true', '$P$ false, $Q$ false'],
            answer: 1,
            explain: 'An implication fails only when its first part holds and its second part does not.',
          },
          {
            id: 'q2',
            prompt: '$P$ is false and $Q$ is true. What is the truth value of $P \\to Q$?',
            options: ['True', 'False', 'It depends on what $P$ means', 'It has no truth value'],
            answer: 0,
            explain: 'When $P$ is false the implication makes no demand, so it is true whatever $Q$ is.',
          },
        ],
        onFail: {
          review: { title: 'Review: logical implication', route: '/logic/propositional-logic/semantics', anchor: 'implication', minutes: 4 },
        },
      },
    },
    {
      id: 'contrapositive',
      title: 'Converse, inverse and contrapositive',
      route: '/logic/truth-tables/implications',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Reversing an implication changes its meaning. Reversing and negating both parts does not.',
      keyIdea: '$P \\to Q \\equiv \\neg Q \\to \\neg P$',
      outcome: 'Form the converse, inverse and contrapositive and say which one is equivalent.',
      tasks: [
        { id: 'read-related-forms', label: 'Read the related forms', type: 'read', anchor: '2' },
        { id: 'read-contrapositive', label: 'Read the contrapositive', type: 'read', anchor: '8' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is the contrapositive of $P \\to Q$?',
            options: ['$Q \\to P$', '$\\neg P \\to \\neg Q$', '$\\neg Q \\to \\neg P$', '$\\neg P \\to Q$'],
            answer: 2,
            explain: 'The contrapositive swaps the two parts and negates both.',
          },
          {
            id: 'q2',
            prompt: 'Which form is logically equivalent to $P \\to Q$?',
            options: ['The converse', 'The inverse', 'The contrapositive', 'None of them'],
            answer: 2,
            explain: '$P \\to Q$ and $\\neg Q \\to \\neg P$ are false in the same single case: $P$ true and $Q$ false.',
          },
        ],
        onFail: {
          review: {
            title: 'Review: the truth table of implication',
            route: '/logic/propositional-logic/semantics/implication',
            anchor: 'truth_table',
            minutes: 4,
          },
        },
      },
    },
    {
      id: 'tautology',
      title: 'Tautologies',
      route: '/logic/propositional-logic/semantics/tautology',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'A tautology is true in every row of its truth table, whatever its letters stand for.',
      keyIdea: '$P \\lor \\neg P$',
      outcome: 'Test whether a formula is a tautology.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-vs-contradiction', label: 'Read tautology vs contradiction', type: 'read', anchor: 'tautology_vs_contradiction' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Which formula is a tautology?',
            options: ['$P \\to (P \\land Q)$', '$(P \\land Q) \\to P$', '$P \\lor Q$', '$P \\land \\neg P$'],
            answer: 1,
            explain: 'Whenever $P \\land Q$ is true, $P$ is true, so no row makes the implication false.',
          },
          {
            id: 'q2',
            prompt: 'How many rows does the truth table of a formula with $3$ variables have?',
            options: ['$3$', '$6$', '$8$', '$9$'],
            answer: 2,
            explain: 'Each variable is true or false: $2 \\cdot 2 \\cdot 2 = 2^3 = 8$ rows.',
          },
        ],
        onFail: {
          review: { title: 'Review: the three kinds of formulas', route: '/logic/propositional-logic/semantics', anchor: 'contigency', minutes: 4 },
        },
      },
    },
    {
      id: 'contradiction',
      title: 'Contradictions',
      route: '/logic/propositional-logic/semantics/contradiction',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A contradiction is false in every row. Negating a tautology gives one, and the other way round.',
      keyIdea: '$P \\land \\neg P$',
      outcome: 'Recognise a contradiction and relate it to a tautology.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-as-laws', label: 'Read contradictions as logic laws', type: 'read', anchor: 'contradictions_as_laws' },
        { id: 'read-vs-tautology', label: 'Read contradiction vs tautology', type: 'read', anchor: 'contradiction_vs_tautology' },
      ],
    },
    {
      id: 'logical-equivalences',
      title: 'Logical equivalences',
      route: '/logic/propositional-logic/semantics/equivalences',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'Two formulas are equivalent when their truth-table columns match in every row.',
      keyIdea: '$\\neg(P \\land Q) \\equiv \\neg P \\lor \\neg Q$',
      outcome: "Check an equivalence and apply De Morgan's laws.",
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: 'definition' },
        { id: 'read-laws', label: 'Read the fundamental equivalences', type: 'read', anchor: 'laws' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            // The braces keep the formula in one piece when the prompt wraps in the narrow guide.
            prompt: 'Which formula is equivalent to ${\\neg(P \\land Q)}$?',
            options: ['$\\neg P \\land \\neg Q$', '$\\neg P \\lor \\neg Q$', '$P \\lor Q$', '$\\neg P \\to Q$'],
            answer: 1,
            explain: 'De Morgan\'s law: the negation goes to each part and the connective flips from "and" to "or".',
          },
          {
            id: 'q2',
            prompt: 'When are two formulas logically equivalent?',
            options: [
              'When they use the same letters',
              'When their truth-table columns match in every row',
              'When both are true in at least one row',
              'When one is a tautology',
            ],
            answer: 1,
            explain: 'Equivalent formulas have the same truth value in every possible case, so no row can tell them apart.',
          },
        ],
        onFail: {
          review: { title: 'Review: logical equivalences', route: '/logic/propositional-logic/semantics', anchor: 'equivalences', minutes: 4 },
        },
      },
    },
    {
      id: 'biconditional',
      title: 'The biconditional',
      route: '/logic/truth-tables/biconditionals',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        '"$P$ if and only if $Q$" is true exactly when both parts have the same truth value.',
      keyIdea: '$P \\leftrightarrow Q$',
      outcome: 'Give the truth value of a biconditional and split it into two implications.',
      tasks: [
        { id: 'read-biconditional', label: 'Read what a biconditional is', type: 'read', anchor: '1' },
        { id: 'read-basic', label: 'Read the basic biconditional', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the equivalence checker', type: 'tool', route: '/logic/propositional-logic/semantics/equivalence-validator' },
      ],
    },
  ],
};

export default logicFoundations;
