// Learning path: Trigonometry foundations. Texts approved by the owner 2026-11-24.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the trigonometry lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.
// The identities lesson is the exception: its ids are names ('pythagorean', 'sum').

const trigonometryFoundations = {
  id: 'trigonometry-foundations',
  version: 1,
  title: 'Trigonometry foundations',
  subject: 'trigonometry',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn trigonometry from zero',
  audience: 'Students starting trigonometry',
  description:
    'Nine steps from measuring angles to solving any triangle. You first meet sine, cosine and tangent in a right triangle, extend them to every angle on the unit circle, then learn their graphs, identities, inverses and equations, and finish with the laws of sines and cosines.',
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'degrees-radians',
      title: 'Degrees and radians',
      route: '/trigonometry/degrees-radians',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Angles are measured two ways. Radians are the measure the rest of trigonometry and calculus use.',
      keyIdea: '$180^\\circ = \\pi \\text{ rad}$',
      outcome: 'Convert an angle between degrees and radians.',
      tasks: [
        { id: 'read-radians', label: 'Read radian measurement', type: 'read', anchor: '2' },
        { id: 'read-converting', label: 'Read how to convert', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the angle explorer', type: 'tool', route: '/trigonometry/visual-tools/angle-explorer' },
      ],
    },
    {
      id: 'right-triangle-ratios',
      title: 'Right-triangle ratios',
      route: '/trigonometry/right-triangle',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'In a right triangle the ratios of the sides depend only on the angle. Those ratios are sine, cosine and tangent.',
      keyIdea: '$\\sin \\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$',
      outcome: 'Name the sides for an angle and write its three ratios.',
      tasks: [
        { id: 'read-sides', label: 'Read how the sides are named', type: 'read', anchor: '1' },
        { id: 'read-ratios', label: 'Read sine, cosine and tangent', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'A right triangle has opposite side $3$, adjacent side $4$ and hypotenuse $5$. What is $\\sin \\theta$?',
            options: ['$\\frac{3}{4}$', '$\\frac{3}{5}$', '$\\frac{4}{5}$', '$\\frac{5}{3}$'],
            answer: 1,
            explain: 'Sine is opposite over hypotenuse: $\\frac{3}{5}$.',
          },
          {
            id: 'q2',
            prompt: 'In the same triangle, what is $\\tan \\theta$?',
            options: ['$\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{3}{5}$', '$\\frac{4}{5}$'],
            answer: 0,
            explain: 'Tangent is opposite over adjacent: $\\frac{3}{4}$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the sine function', route: '/trigonometry/functions', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'unit-circle',
      title: 'The unit circle',
      route: '/trigonometry/unit-circle',
      minutes: 10,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A triangle only covers angles below $90^\\circ$. A circle of radius 1 gives sine and cosine for every angle.',
      keyIdea: '$(x, y) = (\\cos \\theta, \\sin \\theta)$',
      outcome: 'Read sine and cosine off the circle and give their signs in each quadrant.',
      tasks: [
        { id: 'read-coordinates', label: 'Read coordinates as trigonometric values', type: 'read', anchor: '2' },
        { id: 'read-quadrants', label: 'Read the four quadrants and signs', type: 'read', anchor: '4' },
        { id: 'tool', label: 'Try the unit circle', type: 'tool', route: '/visual-tools/unit-circle' },
      ],
    },
    {
      id: 'trigonometric-functions',
      title: 'The trigonometric functions',
      route: '/trigonometry/functions',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'With the circle, sine, cosine and tangent become functions of any angle, found with three small moves.',
      keyIdea: '$\\tan \\theta = \\frac{\\sin \\theta}{\\cos \\theta}$',
      outcome: 'Find the exact value of a function at a standard angle in any quadrant.',
      tasks: [
        { id: 'read-tangent', label: 'Read the tangent function', type: 'read', anchor: '3' },
        { id: 'read-evaluating', label: 'Read how to evaluate at any angle', type: 'read', anchor: '9' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Find $\\sin 150^\\circ$.',
            options: ['$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$'],
            answer: 1,
            explain: 'The reference angle is $30^\\circ$ and sine is positive in quadrant II, so the value is $\\sin 30^\\circ = \\frac{1}{2}$.',
          },
          {
            id: 'q2',
            prompt: 'At which angle is $\\tan \\theta$ undefined?',
            options: ['$0^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'],
            answer: 2,
            explain: 'Tangent is sine over cosine, and $\\cos 90^\\circ = 0$. Division by zero has no value.',
          },
        ],
        onFail: {
          review: { title: 'Review: the four quadrants and signs', route: '/trigonometry/unit-circle', anchor: '4', minutes: 4 },
        },
      },
    },
    {
      id: 'graphs',
      title: 'Graphs',
      route: '/trigonometry/graphs',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'Plot the values and a wave appears. Four numbers control its height, length and position.',
      keyIdea: '$y = A\\sin(Bx - C) + D$',
      outcome: 'Sketch one cycle of sine and say what each number in the general form does.',
      tasks: [
        { id: 'read-sine-graph', label: 'Read the graph of sine', type: 'read', anchor: '1' },
        { id: 'read-general-form', label: 'Read the general sinusoidal form', type: 'read', anchor: '5' },
        { id: 'tool', label: 'Try the function parameters tool', type: 'tool', route: '/trigonometry/visual-tools/function-parameters' },
      ],
    },
    {
      id: 'identities',
      title: 'Identities',
      route: '/trigonometry/identities',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'An identity is an equation true for every angle. Two families do most of the work.',
      keyIdea: '$\\sin^2 \\theta + \\cos^2 \\theta = 1$',
      outcome: 'Find one function from another and expand the sine or cosine of a sum.',
      tasks: [
        { id: 'read-pythagorean', label: 'Read the Pythagorean identities', type: 'read', anchor: 'pythagorean' },
        { id: 'read-sum', label: 'Read the angle sum identities', type: 'read', anchor: 'sum' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: '$\\sin \\theta = \\frac{3}{5}$ and $\\theta$ is in quadrant I. What is $\\cos \\theta$?',
            options: ['$\\frac{2}{5}$', '$\\frac{3}{4}$', '$\\frac{4}{5}$', '$\\frac{5}{4}$'],
            answer: 2,
            explain: '$\\cos^2 \\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$, and cosine is positive in quadrant I, so $\\cos \\theta = \\frac{4}{5}$.',
          },
          {
            id: 'q2',
            prompt: 'Which equals $\\sin(\\alpha + \\beta)$?',
            options: [
              '$\\sin \\alpha + \\sin \\beta$',
              '$\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$',
              '$\\cos \\alpha \\cos \\beta - \\sin \\alpha \\sin \\beta$',
              '$\\sin \\alpha \\sin \\beta + \\cos \\alpha \\cos \\beta$',
            ],
            answer: 1,
            explain: 'The sine of a sum mixes the two functions: $\\sin \\alpha \\cos \\beta + \\cos \\alpha \\sin \\beta$. Sine does not split over a sum.',
          },
        ],
        onFail: {
          review: { title: 'Review: the Pythagorean identity', route: '/trigonometry/unit-circle', anchor: '7', minutes: 4 },
        },
      },
    },
    {
      id: 'inverse-functions',
      title: 'Inverse functions',
      route: '/trigonometry/inverse-functions',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'To get the angle back from a ratio, sine must be run backwards. That only works on a restricted piece.',
      keyIdea: '$\\arcsin\\left(\\tfrac{1}{2}\\right) = \\tfrac{\\pi}{6}$',
      outcome: 'Explain why the restriction is needed and find an arcsine value.',
      tasks: [
        { id: 'read-restriction', label: 'Read why restriction is necessary', type: 'read', anchor: '1' },
        { id: 'read-arcsine', label: 'Read the arcsine function', type: 'read', anchor: '2' },
        { id: 'tool', label: 'Try the inverse functions tool', type: 'tool', route: '/trigonometry/visual-tools/inverse-functions' },
      ],
    },
    {
      id: 'trigonometric-equations',
      title: 'Trigonometric equations',
      route: '/trigonometry/equations',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Because the functions repeat, a trigonometric equation has many solutions. You find one and build the rest.',
      keyIdea: '$\\sin x = \\tfrac{1}{2}$',
      outcome: 'Solve a basic sine equation on an interval and in general.',
      tasks: [
        { id: 'read-general', label: 'Read general and restricted solutions', type: 'read', anchor: '1' },
        { id: 'read-sine-equations', label: 'Read basic sine equations', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'Solve $\\sin x = \\frac{1}{2}$ for $0 \\le x < 2\\pi$.',
            options: [
              '$\\frac{\\pi}{6}$ only',
              '$\\frac{\\pi}{6}$ and $\\frac{5\\pi}{6}$',
              '$\\frac{\\pi}{3}$ and $\\frac{2\\pi}{3}$',
              '$\\frac{\\pi}{6}$ and $\\frac{7\\pi}{6}$',
            ],
            answer: 1,
            explain: 'The reference angle is $\\frac{\\pi}{6}$. Sine is positive in quadrants I and II, which gives $\\frac{\\pi}{6}$ and $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$.',
          },
          {
            id: 'q2',
            prompt: 'How many solutions does $\\sin x = 2$ have?',
            options: ['None', 'One', 'Two', 'Infinitely many'],
            answer: 0,
            explain: 'Sine never leaves the range from $-1$ to $1$, so it cannot equal $2$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the arcsine function', route: '/trigonometry/inverse-functions', anchor: '2', minutes: 4 },
        },
      },
    },
    {
      id: 'sines-cosines-law',
      title: 'Laws of sines and cosines',
      route: '/trigonometry/sines-cosines-law',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Most triangles have no right angle. Two laws solve them from any three suitable parts.',
      keyIdea: '$c^2 = a^2 + b^2 - 2ab\\cos C$',
      outcome: 'Find a missing side with the law of sines or the law of cosines.',
      tasks: [
        { id: 'read-sines', label: 'Read the law of sines', type: 'read', anchor: '2' },
        { id: 'read-cosines', label: 'Read the law of cosines', type: 'read', anchor: '5' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'In a triangle $A = 30^\\circ$, $B = 90^\\circ$ and $b = 10$. Find $a$.',
            options: ['$5$', '$5\\sqrt{3}$', '$10$', '$20$'],
            answer: 0,
            explain: 'Law of sines: $\\frac{a}{\\sin 30^\\circ} = \\frac{10}{\\sin 90^\\circ}$, so $a = 10 \\cdot \\frac{1}{2} = 5$.',
          },
          {
            id: 'q2',
            prompt: 'In a triangle $a = 5$, $b = 8$ and $C = 60^\\circ$. Find $c$.',
            options: ['$6$', '$7$', '$\\sqrt{89}$', '$13$'],
            answer: 1,
            explain: 'Law of cosines: $c^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\frac{1}{2} = 49$, so $c = 7$.',
          },
        ],
        onFail: {
          review: { title: 'Review: finding missing sides', route: '/trigonometry/right-triangle', anchor: '4', minutes: 4 },
        },
      },
    },
  ],
};

export default trigonometryFoundations;
