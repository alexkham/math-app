// Learning path: Complex numbers foundations. Texts approved by the owner 2026-11-25.
// Data model and rules: learning-paths-agent-handoff_v2.md §5.
// Anchors are the section ids of the rendered lesson pages. On the complex numbers lessons they are
// NUMBERS BY POSITION ('1', '2', …): a section inserted in the middle of a lesson shifts them,
// and `npm run check-paths` cannot see that – re-read the anchors after editing these lessons.

const complexNumbersFoundations = {
  id: 'complex-numbers-foundations',
  version: 1,
  title: 'Complex numbers foundations',
  subject: 'complex-numbers',
  level: 'beginner',
  tier: 'free',
  indexed: false,
  intent: 'Learn complex numbers from zero',
  audience: 'Students starting complex numbers',
  description:
    "Ten steps from the imaginary unit to solving equations. You first learn what the imaginary unit is and how to write and calculate with complex numbers, then see them as points in the plane with a size and a direction, and finish with powers, Euler's formula and polynomial equations.",
  differsFrom: [],
  seo: { title: '', description: '', keywords: [] },
  steps: [
    {
      id: 'imaginary-unit',
      title: 'The imaginary unit',
      route: '/complex-numbers/imaginary-numbers',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'No real number squares to $-1$, so a new number $i$ is defined to do it. Its powers repeat every four steps.',
      keyIdea: '$i^2 = -1$',
      outcome: 'Say what $i$ is and find any power of $i$.',
      tasks: [
        { id: 'read-necessity', label: 'Read why a new number is needed', type: 'read', anchor: '1' },
        { id: 'read-powers', label: 'Read the powers of i', type: 'read', anchor: '5' },
        { id: 'tool', label: 'Try the powers of i tool', type: 'tool', route: '/complex-numbers/visual-tools/i-powers' },
      ],
    },
    {
      id: 'algebraic-form',
      title: 'The algebraic form',
      route: '/complex-numbers/algebraic-form',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence: 'Every complex number tidies into one shape: a real number plus a real number times $i$.',
      keyIdea: '$z = a + bi$',
      outcome: 'Write a complex number as $a + bi$ and name its real and imaginary parts.',
      tasks: [
        { id: 'read-standard-form', label: 'Read the standard form', type: 'read', anchor: '1' },
        { id: 'read-parts', label: 'Read the real and imaginary parts', type: 'read', anchor: '2' },
        { id: 'read-equality', label: 'Read equality of complex numbers', type: 'read', anchor: '3' },
      ],
    },
    {
      id: 'complex-operations',
      title: 'Operations',
      route: '/complex-numbers/operations',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Addition works part by part. Multiplication needs all four products, and $i^2 = -1$ moves one of them into the real part.',
      keyIdea: '$(1 + 2i)(3 + 4i) = -5 + 10i$',
      outcome: 'Add and multiply two complex numbers.',
      tasks: [
        { id: 'read-addition', label: 'Read addition', type: 'read', anchor: '1' },
        { id: 'read-multiplication', label: 'Read multiplication', type: 'read', anchor: '3' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is $(2 + 3i) + (4 - i)$?',
            options: ['$6 + 4i$', '$6 + 2i$', '$8 + 2i$', '$6 - 3i$'],
            answer: 1,
            explain: 'Real parts: $2 + 4 = 6$. Imaginary parts: $3 - 1 = 2$.',
          },
          {
            id: 'q2',
            prompt: 'What is $(1 + i)(2 + 3i)$?',
            options: ['$2 + 3i$', '$5 + 5i$', '$-1 + 5i$', '$2 + 5i$'],
            answer: 2,
            explain: 'All four products: $2 + 3i + 2i + 3i^2$. Since $i^2 = -1$, this is $2 - 3 + 5i = -1 + 5i$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the standard form', route: '/complex-numbers/algebraic-form', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'complex-conjugate',
      title: 'The conjugate',
      route: '/complex-numbers/complex-conjugate',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'The conjugate keeps the real part and flips the sign of the imaginary part. It turns a complex denominator into a real one.',
      keyIdea: '$\\bar{z} = a - bi$',
      outcome: 'Find a conjugate and use it to divide.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition of the conjugate', type: 'read', anchor: '1' },
        { id: 'read-division', label: 'Read how it is used to divide', type: 'read', anchor: '7' },
        { id: 'tool', label: 'Try the conjugate tool', type: 'tool', route: '/complex-numbers/visual-tools/complex-conjugate' },
      ],
    },
    {
      id: 'complex-plane',
      title: 'The complex plane',
      route: '/complex-numbers/geometric-representation',
      minutes: 8,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        'A complex number is a point in a plane: the real part goes across, the imaginary part goes up.',
      keyIdea: '$a + bi \\leftrightarrow (a, b)$',
      outcome: 'Plot a complex number and read one off the plane.',
      tasks: [
        { id: 'read-axes', label: 'Read the two axes', type: 'read', anchor: '2' },
        { id: 'read-plotting', label: 'Read plotting complex numbers', type: 'read', anchor: '3' },
        { id: 'tool', label: 'Try the complex plane tool', type: 'tool', route: '/complex-numbers/visual-tools/complex-explorer' },
      ],
    },
    {
      id: 'modulus',
      title: 'The modulus',
      route: '/complex-numbers/absolute-value',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'The modulus is the distance of the point from the origin. It is the size of a complex number.',
      keyIdea: '$|z| = \\sqrt{a^2 + b^2}$',
      outcome: 'Find the modulus of a complex number.',
      tasks: [
        { id: 'read-definition', label: 'Read the definition of the modulus', type: 'read', anchor: '1' },
        { id: 'read-conjugate', label: 'Read the modulus and the conjugate', type: 'read', anchor: '3' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is $|6 - 8i|$?',
            options: ['$14$', '$2$', '$10$', '$100$'],
            answer: 2,
            explain: '$\\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$.',
          },
          {
            id: 'q2',
            prompt: '$z = 2 + 3i$. What is $z \\cdot \\bar{z}$?',
            options: ['$13$', '$-5$', '$4 + 9i$', '$5$'],
            answer: 0,
            explain: 'A number times its conjugate is the square of its modulus: $2^2 + 3^2 = 13$.',
          },
        ],
        onFail: {
          review: { title: 'Review: plotting complex numbers', route: '/complex-numbers/geometric-representation', anchor: '3', minutes: 4 },
        },
      },
    },
    {
      id: 'trigonometric-form',
      title: 'The trigonometric form',
      route: '/complex-numbers/trigonometric-form',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence: 'The same point can be given by a distance and an angle instead of across and up.',
      keyIdea: '$z = r(\\cos\\theta + i\\sin\\theta)$',
      outcome: 'Find the argument and write a number in trigonometric form.',
      tasks: [
        { id: 'read-argument', label: 'Read the argument', type: 'read', anchor: '3' },
        { id: 'read-form', label: 'Read the trigonometric form', type: 'read', anchor: '7' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is the argument of $-3$?',
            options: ['$0$', '$\\frac{\\pi}{2}$', '$\\pi$', '$-\\frac{\\pi}{2}$'],
            answer: 2,
            explain: '$-3$ lies on the negative real axis, half a turn from the positive real axis.',
          },
          {
            id: 'q2',
            prompt: 'Which number is $2\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right)$?',
            options: ['$2$', '$2i$', '$-2$', '$1 + i$'],
            answer: 1,
            explain: '$\\cos\\frac{\\pi}{2} = 0$ and $\\sin\\frac{\\pi}{2} = 1$, so the number is $2(0 + i) = 2i$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the definition of the modulus', route: '/complex-numbers/absolute-value', anchor: '1', minutes: 4 },
        },
      },
    },
    {
      id: 'exponential-form',
      title: 'The exponential form',
      route: '/complex-numbers/exponential-form',
      minutes: 9,
      kind: 'lesson',
      optional: false,
      track: 'core',
      essence:
        "Euler's formula packs cosine and sine into one exponential, so the angle is written once.",
      keyIdea: '$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$',
      outcome: 'Read and write a complex number as $re^{i\\theta}$.',
      tasks: [
        { id: 'read-euler', label: "Read Euler's formula", type: 'read', anchor: '1' },
        { id: 'read-form', label: 'Read the exponential form', type: 'read', anchor: '4' },
        { id: 'tool', label: "Try the Euler's formula tool", type: 'tool', route: '/complex-numbers/visual-tools/euler-formula' },
      ],
    },
    {
      id: 'de-moivre',
      title: "De Moivre's theorem",
      route: '/complex-numbers/demoivre-theorem',
      minutes: 11,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'Raising to a power raises the modulus to that power and multiplies the angle by it.',
      keyIdea: '$z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$',
      outcome: 'Find a power of a complex number from its modulus and angle.',
      tasks: [
        { id: 'read-formula', label: "Read De Moivre's formula", type: 'read', anchor: '2' },
        { id: 'read-powers', label: 'Read how to apply it to powers', type: 'read', anchor: '4' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What is $(\\cos 20^\\circ + i\\sin 20^\\circ)^3$?',
            options: [
              '$\\cos 23^\\circ + i\\sin 23^\\circ$',
              '$\\cos 60^\\circ + i\\sin 60^\\circ$',
              '$3\\cos 20^\\circ + 3i\\sin 20^\\circ$',
              '$\\cos^3 20^\\circ + i\\sin^3 20^\\circ$',
            ],
            answer: 1,
            explain: 'The angle is multiplied by the power: $3 \\cdot 20^\\circ = 60^\\circ$.',
          },
          {
            id: 'q2',
            prompt: '$z$ has modulus $2$ and argument $30^\\circ$. What are the modulus and argument of $z^4$?',
            options: ['$8$ and $120^\\circ$', '$16$ and $120^\\circ$', '$16$ and $34^\\circ$', '$2$ and $120^\\circ$'],
            answer: 1,
            explain: 'The modulus is raised to the power, $2^4 = 16$, and the angle is multiplied by it, $4 \\cdot 30^\\circ = 120^\\circ$.',
          },
        ],
        onFail: {
          review: { title: 'Review: the trigonometric form', route: '/complex-numbers/trigonometric-form', anchor: '7', minutes: 4 },
        },
      },
    },
    {
      id: 'complex-equations',
      title: 'Equations with complex solutions',
      route: '/complex-numbers/equations-polynomials',
      minutes: 10,
      kind: 'checkpoint',
      optional: false,
      track: 'core',
      essence:
        'With complex numbers every polynomial equation has solutions, as many as its degree.',
      keyIdea: '$x^2 + 1 = 0 \\Rightarrow x = \\pm i$',
      outcome: 'Solve a simple equation with no real solution and say how many roots a polynomial has.',
      tasks: [
        { id: 'read-equations', label: 'Read equations with complex solutions', type: 'read', anchor: '1' },
        { id: 'read-theorem', label: 'Read the Fundamental Theorem of Algebra', type: 'read', anchor: '2' },
        { id: 'check', label: 'Answer 2 checkpoint questions', type: 'checkpoint' },
      ],
      checkpoint: {
        passScore: 2,
        questions: [
          {
            id: 'q1',
            prompt: 'What are the solutions of $x^2 + 9 = 0$?',
            options: ['$x = \\pm 3$', '$x = \\pm 3i$', '$x = 3i$ only', 'There are none'],
            answer: 1,
            explain: '$x^2 = -9$ gives $x = \\pm\\sqrt{-9} = \\pm 3i$.',
          },
          {
            id: 'q2',
            prompt: 'How many complex roots does a polynomial of degree $5$ have, counting repeated roots?',
            options: ['$1$', '$2$', '$5$', '$10$'],
            answer: 2,
            explain: 'By the Fundamental Theorem of Algebra a polynomial of degree $n$ factors into $n$ linear factors, so it has $n$ roots.',
          },
        ],
        onFail: {
          review: { title: 'Review: square roots of negative numbers', route: '/complex-numbers/imaginary-numbers', anchor: '2', minutes: 4 },
        },
      },
    },
  ],
};

export default complexNumbersFoundations;
