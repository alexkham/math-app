// Learning path: Set theory foundations. Texts approved by the owner 2026-11-25.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On most set theory lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.
// The laws lesson (/set-theory/rules) uses names instead ('complement', 'de_morgan').

const setTheoryFoundations = {
  id: 'set-theory-foundations',
  version: 1,
  title: 'Set theory foundations',
  subject: 'set-theory',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn set theory from zero',
  audience: 'Students starting set theory',
  description:
    'Seven steps from what a set is to measuring its size. You first learn how sets are written and when one sits inside another, then combine and compare sets, picture them with Venn diagrams, and finish with the laws of sets and counting their elements.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'set-basics',
      title: 'What a set is',
      route: '/set-theory/basics',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A set is a collection decided only by which objects belong to it. Order and repeats in the writing change nothing.',
      keyIdea: '$\\{1, 2, 3\\} = \\{3, 1, 2\\}$',
      outcome: 'Say what a set is and read a set written as a list or by a rule.',
      tasks: [
        { id: 'read-set', label: 'Read what a set is', type: 'read', anchor: '1' },
        { id: 'read-notation', label: 'Read the notation', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the set builder tool', type: 'tool', route: '/set-theory/visual-tools/set-builder' },
      ],
    },
    {
      id: 'subsets',
      title: 'Subsets',
      route: '/set-theory/subsets',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'One set is a subset of another when every one of its elements is also in the other. A single missing element breaks it.',
      keyIdea: '$A \\subseteq B$',
      outcome: 'Test whether a set is a subset and count the subsets of a small set.',
      tasks: [
        { id: 'read-subsets', label: 'Read what a subset is', type: 'read', anchor: '1' },
        { id: 'read-number', label: 'Read the number of subsets', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$B = \\{2, 4, 6, 8\\}$. Which set is a subset of $B$?',
            options: ['$\\{2, 3\\}$', '$\\{4, 8\\}$', '$\\{0, 2\\}$', '$\\{6, 10\\}$'],
            answer: 1,
            explain: 'Both $4$ and $8$ are in $B$. Each of the other sets has an element that $B$ lacks.',
          },
          {
            id: 'q2',
            prompt: 'How many subsets does a set with $4$ elements have?',
            options: ['$8$', '$4$', '$16$', '$15$'],
            answer: 2,
            explain: 'Each element is either in or out: $2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^4 = 16$, counting the empty set and the set itself.',
          },
        ],
        onFail: {
          review: { title: 'Review: what a set is', route: '/set-theory/basics', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'set-operations',
      title: 'Set operations',
      route: '/set-theory/operations',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Union pools two sets, taking each element once. Intersection keeps only what the two share.',
      keyIdea: '$A \\cup B, \\ A \\cap B$',
      outcome: 'Find the union and the intersection of two sets.',
      tasks: [
        { id: 'read-union', label: 'Read the union', type: 'read', anchor: '1' },
        { id: 'read-intersection', label: 'Read the intersection', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$A = \\{1, 2, 3, 4\\}$ and $B = \\{3, 4, 5\\}$. What is $A \\cup B$?',
            options: ['$\\{3, 4\\}$', '$\\{1, 2, 3, 4, 5\\}$', '$\\{1, 2, 5\\}$', '$\\{1, 2, 3, 4, 3, 4, 5\\}$'],
            answer: 1,
            explain: 'The union holds every element of either set, each written once.',
          },
          {
            id: 'q2',
            prompt: 'With the same sets, what is $A \\cap B$?',
            options: ['$\\{1, 2\\}$', '$\\{5\\}$', '$\\{1, 2, 3, 4, 5\\}$', '$\\{3, 4\\}$'],
            answer: 3,
            explain: 'Only $3$ and $4$ belong to both sets.',
          },
        ],
        onFail: {
          review: { title: 'Review: operations on sets', route: '/set-theory/basics', anchor: '5', minutes: 4 },
        },
      },
    },
    {
      id: 'set-relationships',
      title: 'How sets relate',
      route: '/set-theory/relationships',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Two sets can be equal, share some elements, or share none. Each case has its own name.',
      keyIdea: '$A \\cap B = \\emptyset$',
      outcome: 'Tell equal, overlapping and disjoint sets apart.',
      tasks: [
        { id: 'read-equal', label: 'Read equal sets', type: 'read', anchor: '1' },
        { id: 'read-disjoint', label: 'Read disjoint sets', type: 'read', anchor: '3' },
        { id: 'read-overlapping', label: 'Read overlapping sets', type: 'read', anchor: '4' },
      ],
    },
    {
      id: 'venn-diagrams',
      title: 'Venn diagrams',
      route: '/set-theory/venn-diagrams',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Two overlapping circles in a rectangle cut it into four regions. Every operation is a choice of regions to shade.',
      keyIdea: '$2^2 = 4$ regions',
      outcome: 'Name the regions of a two-set diagram and shade the one an operation asks for.',
      tasks: [
        { id: 'read-two-set', label: 'Read two-set Venn diagrams', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the two-set Venn tool', type: 'tool', route: '/set-theory/visual-tools/two-sets-basic-venn' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'How many regions does a two-set Venn diagram have, counting the area outside both circles?',
            options: ['$2$', '$3$', '$4$', '$8$'],
            answer: 2,
            explain: 'Only $A$, only $B$, both, and neither: four regions.',
          },
          {
            id: 'q2',
            prompt: 'Which part of a two-set diagram is shaded for $A \\cap B$?',
            options: [
              'Both circles entirely',
              'Only the overlap',
              'Everything outside circle $A$',
              'Circle $A$ without the overlap',
            ],
            answer: 1,
            explain: 'The intersection holds the elements in both sets, and those lie in the overlap of the circles.',
          },
        ],
        onFail: {
          review: { title: 'Review: intersection', route: '/set-theory/operations', anchor: '2', minutes: 4 },
        },
      },
    },
    {
      id: 'set-laws',
      title: 'Laws of sets',
      route: '/set-theory/rules',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Set operations follow fixed laws. The complement of a union is the intersection of the complements.',
      keyIdea: '$(A \\cup B)^c = A^c \\cap B^c$',
      outcome: "Apply the complement laws and De Morgan's laws.",
      tasks: [
        { id: 'read-complement', label: 'Read the complement laws', type: 'read', anchor: 'complement' },
        { id: 'read-de-morgan', label: "Read De Morgan's laws", type: 'read', anchor: 'de_morgan' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Which set equals $(A \\cup B)^c$?',
            options: ['$A^c \\cup B^c$', '$A^c \\cap B^c$', '$A \\cap B$', '$U$'],
            answer: 1,
            explain: "Outside the union means outside $A$ and also outside $B$: De Morgan's law for union.",
          },
          {
            id: 'q2',
            prompt: 'What is $A \\cup A^c$?',
            options: ['$\\emptyset$', '$A$', '$U$', '$A^c$'],
            answer: 2,
            explain: 'Every element is either in $A$ or in its complement, so together they give the universal set.',
          },
        ],
        onFail: {
          review: { title: 'Review: complement', route: '/set-theory/operations', anchor: '3', minutes: 4 },
        },
      },
    },
    {
      id: 'cardinality',
      title: 'Cardinality',
      route: '/set-theory/cardinality',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'The cardinality of a set is the number of its elements. When two sets overlap, the shared elements are counted once.',
      keyIdea: '$|A \\cup B| = |A| + |B| - |A \\cap B|$',
      outcome: 'Find the size of a finite set and of a union of two sets.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition of cardinality', type: 'read', anchor: '1' },
        { id: 'read-finite', label: 'Read finite sets', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is the cardinality of $\\{2, 4, 6, 8, 10\\}$?',
            options: ['$10$', '$5$', '$30$', '$2$'],
            answer: 1,
            explain: 'Cardinality is the number of elements, and the set has five.',
          },
          {
            id: 'q2',
            prompt: '$|A| = 8$, $|B| = 5$ and $|A \\cap B| = 3$. What is $|A \\cup B|$?',
            options: ['$13$', '$16$', '$10$', '$3$'],
            answer: 2,
            explain: '$8 + 5$ counts the $3$ shared elements twice: $13 - 3 = 10$.',
          },
        ],
        onFail: {
          review: { title: 'Review: union', route: '/set-theory/operations', anchor: '1', minutes: 4 },
        },
      },
    },
  ],
};

export default setTheoryFoundations;
