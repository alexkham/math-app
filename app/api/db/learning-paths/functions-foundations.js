// Learning path: Functions foundations. Texts approved by the owner 2026-11-24.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the functions lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.

const functionsFoundations = {
  id: 'functions-foundations',
  version: 1,
  title: 'Functions foundations',
  subject: 'functions',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn functions from zero',
  audience: 'Students starting functions',
  description:
    'Nine steps from the idea of a function to its inverse. You first learn what a function is, what may go in and what comes out, then how to read its graph and its behaviour, and finish by moving, combining and reversing functions.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'function-basics',
      title: 'What a function is',
      route: '/functions/basics',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A function is a rule that gives exactly one output for each input. Everything else in the subject is about such rules.',
      keyIdea: '$y = f(x)$',
      outcome: 'Tell whether a rule or a graph is a function and read the notation.',
      tasks: [
        { id: 'read-function', label: 'Read what a function is', type: 'read', anchor: '1' },
        { id: 'read-line-test', label: 'Read the vertical line test', type: 'read', anchor: '3' },
        { id: 'read-notation', label: 'Read the function notation', type: 'read', anchor: '5' },
      ],
    },
    {
      id: 'domain',
      title: 'Domain',
      route: '/functions/domain',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'Not every number may go in. The domain is the set of inputs the rule accepts.',
      keyIdea: '$\\frac{1}{x - 4}: \\ x \\ne 4$',
      outcome: 'Find the domain of a fraction and of a square root.',
      tasks: [
        { id: 'read-rational', label: 'Read the domain of rational functions', type: 'read', anchor: '4' },
        { id: 'read-radical', label: 'Read the domain of radical functions', type: 'read', anchor: '5' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is the domain of $f(x) = \\frac{1}{x - 4}$?',
            options: ['All real numbers', '$x > 4$', 'All real numbers except $4$', 'All real numbers except $0$'],
            answer: 2,
            explain: 'The denominator is zero only at $x = 4$. Every other number can go in.',
          },
          {
            id: 'q2',
            prompt: 'What is the domain of $f(x) = \\sqrt{x - 3}$?',
            options: ['$x > 3$', '$x \\ge 3$', '$x \\ge 0$', '$x \\le 3$'],
            answer: 1,
            explain: 'A square root needs $x - 3 \\ge 0$, so $x \\ge 3$. The value $3$ itself is allowed, because $\\sqrt{0} = 0$.',
          },
        ],
        onFail: {
          review: { title: 'Review: what a function is', route: '/functions/basics', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'range',
      title: 'Range',
      route: '/functions/range',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The range is the set of outputs that really come out. It is easiest to read off a graph.',
      keyIdea: '$f(x) = x^2: \\ y \\ge 0$',
      outcome: 'Say what the range is and read it from a graph.',
      tasks: [
        { id: 'read-range', label: 'Read what the range is', type: 'read', anchor: '1' },
        { id: 'read-from-graph', label: 'Read how to find it from a graph', type: 'read', anchor: '6' },
        { id: 'tool', label: 'Try the range tool', type: 'tool', route: '/functions/visual-tools/range' },
      ],
    },
    {
      id: 'function-graphs',
      title: 'Graphs',
      route: '/functions/graphs',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Plot every input with its output and the function becomes a curve you can read at a glance.',
      keyIdea: '$(x, \\ f(x))$',
      outcome: 'Read a graph as a set of points and find its intercepts.',
      tasks: [
        { id: 'read-graph', label: 'Read the graph of a function', type: 'read', anchor: '2' },
        { id: 'read-intercepts', label: 'Read the intercepts', type: 'read', anchor: '6' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is the $y$-intercept of $f(x) = 2x + 6$?',
            options: ['$2$', '$-3$', '$6$', '$3$'],
            answer: 2,
            explain: 'The graph crosses the vertical axis where $x = 0$: $f(0) = 6$.',
          },
          {
            id: 'q2',
            prompt: 'Where is the $x$-intercept of $f(x) = 2x + 6$?',
            options: ['$x = 6$', '$x = 3$', '$x = -3$', '$x = -6$'],
            answer: 2,
            explain: 'The graph crosses the horizontal axis where the output is zero: $2x + 6 = 0$ gives $x = -3$.',
          },
        ],
        onFail: {
          review: { title: 'Review: representing functions', route: '/functions/basics', anchor: '4', minutes: 4 },
        },
      },
    },
    {
      id: 'function-properties',
      title: 'Properties',
      route: '/functions/properties',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A few properties describe how a function behaves: its symmetry and where it rises or falls.',
      keyIdea: '$f(-x) = f(x)$',
      outcome: 'Test a function for even or odd symmetry and name where it increases.',
      tasks: [
        { id: 'read-even-odd', label: 'Read even and odd functions', type: 'read', anchor: '1' },
        { id: 'read-increasing', label: 'Read increasing and decreasing', type: 'read', anchor: '6' },
        { id: 'tool', label: 'Try the symmetry tool', type: 'tool', route: '/functions/visual-tools/symmetry' },
      ],
    },
    {
      id: 'function-families',
      title: 'Function families',
      route: '/functions/families',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Functions come in families with one shape each. Lines and parabolas are the first two to know.',
      keyIdea: '$f(x) = ax^2 + bx + c$',
      outcome: 'Recognise a linear and a quadratic function from its formula and its graph.',
      tasks: [
        { id: 'read-linear', label: 'Read linear functions', type: 'read', anchor: '4' },
        { id: 'read-quadratic', label: 'Read quadratic functions', type: 'read', anchor: '5' },
        { id: 'tool', label: 'Try the function families tool', type: 'tool', route: '/functions/visual-tools/types' },
      ],
    },
    {
      id: 'function-transformations',
      title: 'Transformations',
      route: '/functions/transformations',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Adding a number outside or inside the formula slides the whole graph without changing its shape.',
      keyIdea: '$g(x) = f(x - h) + k$',
      outcome: 'Say how a graph moves when a number is added outside or inside.',
      tasks: [
        { id: 'read-vertical', label: 'Read vertical translations', type: 'read', anchor: '3' },
        { id: 'read-horizontal', label: 'Read horizontal translations', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'How does the graph of $g(x) = f(x) + 3$ differ from the graph of $f$?',
            options: ['It is $3$ units to the right', 'It is $3$ units to the left', 'It is $3$ units up', 'It is $3$ units down'],
            answer: 2,
            explain: 'A number added outside the function is added to every output, so every point moves up by $3$.',
          },
          {
            id: 'q2',
            prompt: 'How does the graph of $y = (x - 2)^2$ differ from the graph of $y = x^2$?',
            options: ['It is $2$ units to the left', 'It is $2$ units to the right', 'It is $2$ units up', 'It is $2$ units down'],
            answer: 1,
            explain: 'A change inside works the opposite way to its sign: $x - 2$ moves the graph right by $2$. The lowest point moves from $x = 0$ to $x = 2$.',
          },
        ],
        onFail: {
          review: { title: 'Review: quadratic functions', route: '/functions/families', anchor: '5', minutes: 4 },
        },
      },
    },
    {
      id: 'composition',
      title: 'Composition',
      route: '/functions/composition',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'Feed the output of one function into another and you get a new function.',
      keyIdea: '$(f \\circ g)(x) = f(g(x))$',
      outcome: 'Evaluate a composition at a point, working from the inside out.',
      tasks: [
        { id: 'read-composition', label: 'Read what composition is', type: 'read', anchor: '1' },
        { id: 'read-evaluating', label: 'Read how to evaluate at a point', type: 'read', anchor: '3' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$f(x) = 2x + 1$ and $g(x) = x^2$. Find $f(g(3))$.',
            options: ['$13$', '$19$', '$49$', '$63$'],
            answer: 1,
            explain: 'Inside first: $g(3) = 9$. Then $f(9) = 2 \\cdot 9 + 1 = 19$.',
          },
          {
            id: 'q2',
            prompt: 'With the same functions, find $g(f(3))$.',
            options: ['$19$', '$37$', '$49$', '$63$'],
            answer: 2,
            explain: 'Inside first: $f(3) = 7$. Then $g(7) = 49$. The order matters: this is not $f(g(3))$.',
          },
        ],
        onFail: {
          review: { title: 'Review: evaluating functions', route: '/functions/basics', anchor: '6', minutes: 4 },
        },
      },
    },
    {
      id: 'function-inverses',
      title: 'Inverse functions',
      route: '/functions/inverse',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'An inverse runs a function backwards: from the output to the input it came from.',
      keyIdea: '$f^{-1}(f(x)) = x$',
      outcome: 'Find the inverse of a simple function by swapping and solving.',
      tasks: [
        { id: 'read-inverse', label: 'Read what an inverse function is', type: 'read', anchor: '1' },
        { id: 'read-finding', label: 'Read how to find it', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find the inverse of $f(x) = 2x + 3$.',
            options: ['$\\frac{x}{2} - 3$', '$\\frac{x - 3}{2}$', '$\\frac{1}{2x + 3}$', '$2x - 3$'],
            answer: 1,
            explain: 'Write $y = 2x + 3$, swap to $x = 2y + 3$, and solve: $y = \\frac{x - 3}{2}$.',
          },
          {
            id: 'q2',
            prompt: '$f(4) = 9$. What is $f^{-1}(9)$?',
            options: ['$9$', '$4$', '$\\frac{1}{9}$', '$\\frac{1}{4}$'],
            answer: 1,
            explain: 'The inverse returns the input that produced the output: $f$ sends $4$ to $9$, so $f^{-1}$ sends $9$ back to $4$.',
          },
        ],
        onFail: {
          review: { title: 'Review: what composition is', route: '/functions/composition', anchor: '1', minutes: 4 },
        },
      },
    },
  ],
};

export default functionsFoundations;
