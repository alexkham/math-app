// Learning path: Calculus foundations. Texts approved by the owner 2026-11-24.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the calculus lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.

const calculusFoundations = {
  id: 'calculus-foundations',
  version: 1,
  title: 'Calculus foundations',
  subject: 'calculus',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn calculus from zero',
  audience: 'Students starting calculus',
  description:
    'Ten steps from the idea of a limit to the fundamental theorem of calculus. You first learn limits and continuity, then the derivative and its rules, then the integral, and finish where the two meet.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'limits',
      title: 'Limits',
      route: '/calculus/limits',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Calculus starts with one question: what value does a function head towards near a point, even if it has no value there?',
      keyIdea: '$\\lim_{x \\to a} f(x) = L$',
      outcome: 'Say what a limit is and spot when one does not exist.',
      tasks: [
        { id: 'read-idea', label: 'Read the central idea of a limit', type: 'read', anchor: '1' },
        { id: 'read-fail', label: 'Read when a limit fails to exist', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the limit explorer', type: 'tool', route: '/calculus/visual-tools/limit' },
      ],
    },
    {
      id: 'evaluating-limits',
      title: 'Evaluating limits',
      route: '/calculus/limits/evaluating',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Most limits are found by putting the number in. When that gives $0/0$, factor and cancel first.',
      keyIdea: '$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4$',
      outcome: 'Find a limit by substitution or by factoring and canceling.',
      tasks: [
        { id: 'read-substitution', label: 'Read direct substitution', type: 'read', anchor: '1' },
        { id: 'read-factoring', label: 'Read factoring and canceling', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
            options: ['$0$', '$3$', '$6$', 'It does not exist'],
            answer: 2,
            explain: 'Substituting gives $0/0$, so factor: $\\frac{(x - 3)(x + 3)}{x - 3} = x + 3$, and $x + 3 \\to 6$.',
          },
          {
            id: 'q2',
            prompt: 'Find $\\lim_{x \\to 2} (x^2 + 3x)$.',
            options: ['$0$', '$7$', '$10$', 'It does not exist'],
            answer: 2,
            explain: 'A polynomial allows direct substitution: $2^2 + 3 \\cdot 2 = 10$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the central idea of a limit', route: '/calculus/limits', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'continuity',
      title: 'Continuity',
      route: '/calculus/limits/continuity',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A function is continuous where its limit and its value agree. That is the condition the later theorems need.',
      keyIdea: '$\\lim_{x \\to a} f(x) = f(a)$',
      outcome: 'Check the three conditions at a point and name the type of break.',
      tasks: [
        { id: 'read-definition', label: 'Read the formal definition', type: 'read', anchor: '2' },
        { id: 'read-types', label: 'Read the types of discontinuities', type: 'read', anchor: '4' },
        { id: 'tool', label: 'Try the continuity checker', type: 'tool', route: '/calculus/visual-tools/continuity' },
      ],
    },
    {
      id: 'derivative',
      title: 'The derivative',
      route: '/calculus/derivatives',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The slope of a curve at one point is a limit of slopes between two points. That limit is the derivative.',
      keyIdea: '$f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$',
      outcome: 'Explain the derivative as a slope and read both notations.',
      tasks: [
        { id: 'read-quotient', label: 'Read the difference quotient and its limit', type: 'read', anchor: '1' },
        { id: 'read-notation', label: 'Read the derivative notation', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the derivative visualizer', type: 'tool', route: '/calculus/visual-tools/derivative' },
      ],
    },
    {
      id: 'differentiation-rules',
      title: 'Differentiation rules',
      route: '/calculus/derivatives/rules',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Nobody takes the limit each time. A few rules turn differentiation into algebra.',
      keyIdea: '$\\frac{d}{dx} x^n = n x^{n-1}$',
      outcome: 'Differentiate a power and a function inside a function.',
      tasks: [
        { id: 'read-power', label: 'Read the power rule', type: 'read', anchor: '2' },
        { id: 'read-chain', label: 'Read the chain rule', type: 'read', anchor: '7' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Differentiate $x^5$.',
            options: ['$x^4$', '$5x^4$', '$5x^5$', '$4x^5$'],
            answer: 1,
            explain: 'Bring the exponent down in front and lower it by one: $5x^4$.',
          },
          {
            id: 'q2',
            prompt: 'Differentiate $(x^2 + 1)^3$.',
            options: ['$3(x^2 + 1)^2$', '$6x$', '$6x(x^2 + 1)^2$', '$3x^2(x^2 + 1)^2$'],
            answer: 2,
            explain: 'Outer function first, then times the derivative of the inner one: $3(x^2 + 1)^2 \\cdot 2x = 6x(x^2 + 1)^2$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the difference quotient', route: '/calculus/derivatives', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'common-derivatives',
      title: 'Common derivatives',
      route: '/calculus/derivatives/common',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Four derivatives outside the polynomials come up everywhere and are worth knowing by sight.',
      keyIdea: '$\\frac{d}{dx} \\sin x = \\cos x$',
      outcome: 'Give the derivative of $\\sin x$, $\\cos x$, $e^x$ and $\\ln x$.',
      tasks: [
        { id: 'read-trig', label: 'Read sine and cosine', type: 'read', anchor: '4' },
        { id: 'read-exponential', label: 'Read exponential functions', type: 'read', anchor: '6' },
        { id: 'read-logarithm', label: 'Read logarithmic functions', type: 'read', anchor: '7' },
      ],
    },
    {
      id: 'graph-analysis',
      title: 'Reading a graph with the derivative',
      route: '/calculus/derivatives/graph-analysis',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'The sign of the derivative tells where a graph rises and falls, and so where its peaks and valleys are.',
      keyIdea: '$f\'(c) = 0$',
      outcome: 'Find the critical points and decide which are peaks and which are valleys.',
      tasks: [
        { id: 'read-critical', label: 'Read critical points', type: 'read', anchor: '4' },
        { id: 'read-first-test', label: 'Read the first derivative test', type: 'read', anchor: '5' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Where is the critical point of $f(x) = x^2 - 4x$?',
            options: ['$x = 0$', '$x = 2$', '$x = 4$', '$x = -2$'],
            answer: 1,
            explain: 'The derivative is $2x - 4$, and it is zero at $x = 2$.',
          },
          {
            id: 'q2',
            prompt: 'The derivative changes from positive to negative at $c$. What does $f$ have there?',
            options: ['A local maximum', 'A local minimum', 'Neither', 'A break in the graph'],
            answer: 0,
            explain: 'Positive then negative means the function rises and then falls, so $c$ is a peak: a local maximum.',
          },
        ],
        onFail: {
          review: { title: 'Review: the power rule', route: '/calculus/derivatives/rules', anchor: '2', minutes: 4 },
        },
      },
    },
    {
      id: 'antiderivatives',
      title: 'Antiderivatives',
      route: '/calculus/integrals/indefinite',
      minutes: 9,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Integration starts by running differentiation backwards: which function has this derivative?',
      keyIdea: '$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C$',
      outcome: 'Find the antiderivative of a power and explain the $+ C$.',
      tasks: [
        { id: 'read-antiderivatives', label: 'Read what an antiderivative is', type: 'read', anchor: '1' },
        { id: 'read-formulas', label: 'Read the basic formulas', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $\\int x^3 \\, dx$.',
            options: ['$3x^2 + C$', '$x^4 + C$', '$\\frac{x^4}{4} + C$', '$\\frac{x^3}{3} + C$'],
            answer: 2,
            explain: 'Raise the exponent by one and divide by the new exponent: $\\frac{x^4}{4} + C$. Check: its derivative is $x^3$.',
          },
          {
            id: 'q2',
            prompt: 'Which is not an antiderivative of $2x$?',
            options: ['$x^2$', '$x^2 + 5$', '$x^2 - 17$', '$2x^2$'],
            answer: 3,
            explain: 'The derivative of $2x^2$ is $4x$. The other three differ from $x^2$ only by a constant, so each has derivative $2x$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the power rule', route: '/calculus/derivatives/rules', anchor: '2', minutes: 4 },
        },
      },
    },
    {
      id: 'definite-integral',
      title: 'The definite integral',
      route: '/calculus/integrals/definite',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The area under a curve is trapped between sums of thin rectangles. Their limit is the definite integral.',
      keyIdea: '$\\int_a^b f(x) \\, dx$',
      outcome: 'Read a definite integral as area with sign.',
      tasks: [
        { id: 'read-riemann', label: 'Read the Riemann sum construction', type: 'read', anchor: '1' },
        { id: 'read-signed-area', label: 'Read the signed area', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the Riemann sum tool', type: 'tool', route: '/calculus/visual-tools/riemann-sum' },
      ],
    },
    {
      id: 'fundamental-theorem',
      title: 'The fundamental theorem',
      route: '/calculus/integrals/rules',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'The two halves of calculus meet: an area is found with an antiderivative, with no rectangles.',
      keyIdea: '$\\int_a^b f(x) \\, dx = F(b) - F(a)$',
      outcome: 'Evaluate a definite integral with an antiderivative.',
      tasks: [
        { id: 'read-part-2', label: 'Read the fundamental theorem, part 2', type: 'read', anchor: '6' },
        { id: 'tool', label: 'Try the fundamental theorem tool', type: 'tool', route: '/calculus/visual-tools/fundamental-theorem' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $\\int_0^3 x^2 \\, dx$.',
            options: ['$3$', '$6$', '$9$', '$27$'],
            answer: 2,
            explain: 'An antiderivative is $\\frac{x^3}{3}$, so the integral is $\\frac{27}{3} - 0 = 9$.',
          },
          {
            id: 'q2',
            prompt: 'Find $\\int_1^3 2x \\, dx$.',
            options: ['$4$', '$6$', '$8$', '$9$'],
            answer: 2,
            explain: 'An antiderivative is $x^2$, so the integral is $3^2 - 1^2 = 8$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the basic antiderivative formulas', route: '/calculus/integrals/indefinite', anchor: '4', minutes: 4 },
        },
      },
    },
  ],
};

export default calculusFoundations;
