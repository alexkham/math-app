// Learning path: Combinatorics foundations. Texts approved by the owner 2026-11-25.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On most combinatorics lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.
// The permutations and combinations lessons use names instead ('logic', 'without', 'combinations').

const combinatoricsFoundations = {
  id: 'combinatorics-foundations',
  version: 1,
  title: 'Combinatorics foundations',
  subject: 'combinatorics',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn combinatorics from zero',
  audience: 'Students starting combinatorics',
  description:
    "Seven steps from the two basic counting rules to counting with overlaps. You first learn when to add and when to multiply, then count ordered arrangements and unordered selections, and finish with Pascal's triangle, the binomial theorem and inclusion–exclusion.",
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'combinatorics-basics',
      title: 'What combinatorics counts',
      route: '/combinatorics/basics',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Combinatorics answers one question: in how many ways can this be done? Two rules, adding and multiplying, carry the whole subject.',
      keyIdea: '$3 + 4 = 7, \\ 3 \\cdot 4 = 12$',
      outcome: 'Say what combinatorics counts and tell an ordered arrangement from an unordered selection.',
      tasks: [
        { id: 'read-intro', label: 'Read what combinatorics is', type: 'read', anchor: 'intro' },
        { id: 'read-principles', label: 'Read the counting principles', type: 'read', anchor: '1' },
        { id: 'read-perm-comb', label: 'Read permutations and combinations', type: 'read', anchor: '3' },
      ],
    },
    {
      id: 'counting-principles',
      title: 'Counting principles',
      route: '/combinatorics/counting-principles',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'Alternatives add; stages multiply. Which rule applies depends on how one outcome is built.',
      keyIdea: '$m_1 \\cdot m_2 \\cdots m_k$',
      outcome: 'Decide whether a count adds or multiplies and compute it.',
      tasks: [
        { id: 'read-addition', label: 'Read the addition rule', type: 'read', anchor: '1' },
        { id: 'read-multiplication', label: 'Read the multiplication rule', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'A shop has $4$ shirts and $3$ pairs of trousers. How many outfits of one shirt and one pair of trousers are there?',
            options: ['$7$', '$12$', '$24$', '$64$'],
            answer: 1,
            explain: 'An outfit needs a shirt and trousers: two stages, so the counts multiply, $4 \\cdot 3 = 12$.',
          },
          {
            id: 'q2',
            prompt: 'A student takes one book home: one of $5$ novels or one of $3$ biographies. How many choices are there?',
            options: ['$15$', '$2$', '$8$', '$125$'],
            answer: 2,
            explain: 'One choice from two separate groups: the counts add, $5 + 3 = 8$.',
          },
        ],
        onFail: {
          review: { title: 'Review: counting principles', route: '/combinatorics/basics', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'permutations',
      title: 'Permutations',
      route: '/combinatorics/permutations',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'A permutation is an ordered arrangement. Fill the places one at a time and multiply the choices.',
      keyIdea: '$P(n, r) = \\frac{n!}{(n-r)!}$',
      outcome: 'Count the orders of all items and of a few items taken from a larger group.',
      tasks: [
        { id: 'read-logic', label: 'Read the logic behind permutations', type: 'read', anchor: 'logic' },
        { id: 'read-partial', label: 'Read partial permutations', type: 'read', anchor: 'without' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'In how many orders can $5$ different books stand on a shelf?',
            options: ['$25$', '$15$', '$60$', '$120$'],
            answer: 3,
            explain: '$5$ choices for the first place, then $4$, $3$, $2$, $1$: $5! = 120$.',
          },
          {
            id: 'q2',
            prompt: '$8$ runners race for gold, silver and bronze. In how many ways can the medals be given?',
            options: ['$24$', '$56$', '$336$', '$512$'],
            answer: 2,
            explain: 'Three places filled in turn from $8$ runners: $8 \\cdot 7 \\cdot 6 = 336$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the multiplication rule', route: '/combinatorics/counting-principles', anchor: '2', minutes: 4 },
        },
      },
    },
    {
      id: 'combinations',
      title: 'Combinations',
      route: '/combinatorics/combinations',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'When order does not matter, the ordered count repeats every group. Dividing by the repeats gives the combinations.',
      keyIdea: '$\\binom{n}{r} = \\frac{n!}{r!\\,(n-r)!}$',
      outcome: 'Count the ways to choose a group and tell a combination from a permutation.',
      tasks: [
        { id: 'read-simple', label: 'Read simple combinations', type: 'read', anchor: 'combinations' },
        { id: 'tool', label: 'Try the combination tool', type: 'tool', route: '/combinatorics/visual-tools/combination' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'In how many ways can $2$ people be chosen from $5$ for a team?',
            options: ['$20$', '$10$', '$25$', '$7$'],
            answer: 1,
            explain: 'There are $5 \\cdot 4 = 20$ ordered picks, and each pair appears twice: $20 \\div 2 = 10$.',
          },
          {
            id: 'q2',
            prompt: 'Which of these is counted by a combination?',
            options: [
              'The orders of $3$ runners on a podium',
              'A $4$-digit PIN code',
              'A hand of $5$ cards from a deck',
              'The seating of $6$ guests in a row',
            ],
            answer: 2,
            explain: 'In a hand of cards only which cards you hold matters, not the order they were dealt in.',
          },
        ],
        onFail: {
          review: { title: 'Review: partial permutations', route: '/combinatorics/permutations', anchor: 'without', minutes: 4 },
        },
      },
    },
    {
      id: 'binomial-coefficient',
      title: 'The binomial coefficient',
      route: '/combinatorics/binomial-coefficient',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        "The number of ways to choose $k$ from $n$ is also an entry of Pascal's triangle, built only by adding.",
      keyIdea: '$\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$',
      outcome: "Compute a binomial coefficient and read one off Pascal's triangle.",
      tasks: [
        { id: 'read-definition', label: 'Read the definition', type: 'read', anchor: '1' },
        { id: 'read-pascal', label: "Read Pascal's triangle", type: 'read', anchor: '3' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is $\\binom{6}{2}$?',
            options: ['$12$', '$30$', '$36$', '$15$'],
            answer: 3,
            explain: '$\\frac{6 \\cdot 5}{2} = 15$: thirty ordered picks, each pair counted twice.',
          },
          {
            id: 'q2',
            prompt: "Row $4$ of Pascal's triangle is $1, 4, 6, 4, 1$. What is $\\binom{5}{2}$ in the next row?",
            options: ['$6$', '$10$', '$8$', '$5$'],
            answer: 1,
            explain: 'Each entry is the sum of the two above it: $4 + 6 = 10$.',
          },
        ],
        onFail: {
          review: { title: 'Review: simple combinations', route: '/combinatorics/combinations', anchor: 'combinations', minutes: 4 },
        },
      },
    },
    {
      id: 'binomial-theorem',
      title: 'The binomial theorem',
      route: '/combinatorics/binomial-theorem',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        "The coefficients of $(a + b)^n$ are a row of Pascal's triangle, because each term comes from choosing which factors give a $b$.",
      keyIdea: '$\\binom{n}{k} a^{n-k} b^k$',
      outcome: "Expand a small power of a sum using a row of Pascal's triangle.",
      tasks: [
        { id: 'read-theorem', label: 'Read the theorem', type: 'read', anchor: '1' },
        { id: 'read-expansions', label: 'Read the worked expansions', type: 'read', anchor: '5' },
        { id: 'tool', label: "Try the Pascal's triangle tool", type: 'tool', route: '/combinatorics/visual-tools/pascal-triangle' },
      ],
    },
    {
      id: 'inclusion-exclusion',
      title: 'Inclusion–exclusion',
      route: '/combinatorics/inclusion-exclusion',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Adding the sizes of two overlapping sets counts the overlap twice. Subtract it once and the count is right.',
      keyIdea: '$|A \\cup B| = |A| + |B| - |A \\cap B|$',
      outcome: 'Count the members of a union of two or three overlapping sets.',
      tasks: [
        { id: 'read-two-sets', label: 'Read the two-set case', type: 'read', anchor: '1' },
        { id: 'read-three-sets', label: 'Read the three-set case', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Of $40$ people, $25$ drink tea, $20$ drink coffee and $10$ drink both. How many drink at least one of the two?',
            options: ['$45$', '$55$', '$35$', '$30$'],
            answer: 2,
            explain: '$25 + 20$ counts the $10$ who drink both twice: $45 - 10 = 35$.',
          },
          {
            id: 'q2',
            prompt: 'How many whole numbers from $1$ to $20$ are divisible by $2$ or by $5$?',
            options: ['$14$', '$12$', '$10$', '$16$'],
            answer: 1,
            explain: '$10$ multiples of $2$ plus $4$ multiples of $5$, minus the $2$ multiples of $10$ counted twice: $12$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the addition rule', route: '/combinatorics/counting-principles', anchor: '1', minutes: 4 },
        },
      },
    },
  ],
};

export default combinatoricsFoundations;
