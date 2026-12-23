// functions.methods.js (functions)
// Single data source for /functions/methods (hub) and
// /functions/methods/[view] (leaf pages).
//
// Item states are derived (see app/components/methods/resolveMethodRefs.js):
//   no slug            → atomic card on the hub, anchor '#<id>'
//   slug + page        → live leaf page '/functions/methods/<slug>'
//   slug, no page      → planned card on the hub (dimmed, no link)
// `indexed: false` keeps a leaf noindex until it meets the release criteria.

import { ruleUrl } from '../../../methods/ruleAnchors';

// Inline link to a rule / lesson through the anchor map (same tab).
const link = (id, text) => `[${text}](!${ruleUrl(id)})`;

const HUB = '/functions/methods';

const functionsMethods = {
  hubPath: HUB,
  hubLabel: 'functions methods',
  variant: 'clean',
  filterStickyTop: 70,

  methods: [
    // ═══ I. Atomic ═════════════════════════════════════════════════════
    {
      id: 'evaluate-function',
      name: 'How to evaluate a function',
      subtitle: 'Substitution',
      glyph: 'f(a)',
      level: 'atomic',
      tag: 'Atomic',
      category: 'atomic',
      when: 'A function is given by a formula and you need its output at a number or an expression: $f(5)$, $f(-x)$, $f(a + 2)$, or $f(g(x))$.',
      formula: 'f(x) = x^2 + 1 \\;\\Rightarrow\\; f(a + 2) = (a + 2)^2 + 1',
      fields: {
        steps: [
          '1. Replace every $x$ in the formula with the input, written in brackets.',
          '2. Simplify with the usual order of operations.',
        ],
        worked_example: '$f(x) = 2x^2 - 3x + 1:\\quad f(5) = 2(5)^2 - 3(5) + 1 = 50 - 15 + 1 = 36$',
      },
      links: [
        { url: ruleUrl('lesson.fn.basics.6'), label: 'Evaluating functions (lesson)' },
        { url: ruleUrl('lesson.fn.basics.5'), label: 'Function notation (lesson)' },
      ],
    },
    {
      id: 'function-arithmetic',
      name: 'How to add, subtract, multiply or divide two functions',
      subtitle: 'Operations on functions',
      glyph: 'f ± g',
      level: 'atomic',
      tag: 'Atomic',
      category: 'atomic',
      when: 'Two functions are combined with an operation sign: $(f + g)(x)$, $(f - g)(4)$, $(fg)(x)$, $\\left(\\frac{f}{g}\\right)(x)$.',
      formula: '(f \\pm g)(x) = f(x) \\pm g(x), \\quad (fg)(x) = f(x)\\,g(x), \\quad \\left(\\tfrac{f}{g}\\right)(x) = \\tfrac{f(x)}{g(x)},\\ g(x) \\neq 0',
      fields: {
        steps: [
          '1. Combine the outputs: put each formula in brackets and apply the operation.',
          '2. Simplify; the domain is the overlap of both domains, minus the zeros of the denominator for a quotient.',
        ],
        worked_example: '$f(x) = x^2,\\ g(x) = 2x + 1:\\quad (f - g)(x) = x^2 - (2x + 1) = x^2 - 2x - 1, \\quad (f - g)(4) = 7$',
      },
      links: [
        { url: ruleUrl('fn.sum-of-functions'), label: 'Sum of functions' },
        { url: ruleUrl('fn.quotient-of-functions'), label: 'Quotient of functions' },
        { url: ruleUrl('lesson.fn.arithmetic.6'), label: 'Evaluation at a point (lesson)' },
      ],
    },

    // ═══ II. Composite — leaf pages ═════════════════════════════════════
    {
      id: 'find-domain',
      slug: 'find-domain',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="48" x2="72" y2="48" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="20" y1="10" x2="20" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="20" y="46" width="50" height="4" fill="#FAC775"/><path d="M20.4 42.9 L21.0 39.6 L21.7 38.2 L22.3 37.2 L23.0 36.3 L23.6 35.5 L24.3 34.8 L24.9 34.2 L25.5 33.6 L26.2 33.0 L26.8 32.5 L27.5 32.0 L28.1 31.5 L28.8 31.0 L29.4 30.6 L30.1 30.1 L30.7 29.7 L31.4 29.3 L32.0 28.9 L32.6 28.5 L33.3 28.2 L33.9 27.8 L34.6 27.4 L35.2 27.1 L35.9 26.8 L36.5 26.4 L37.2 26.1 L37.8 25.8 L38.5 25.5 L39.1 25.2 L39.7 24.9 L40.4 24.6 L41.0 24.3 L41.7 24.0 L42.3 23.7 L43.0 23.4 L43.6 23.1 L44.3 22.9 L44.9 22.6 L45.5 22.3 L46.2 22.1 L46.8 21.8 L47.5 21.6 L48.1 21.3 L48.8 21.1 L49.4 20.8 L50.1 20.6 L50.7 20.3 L51.4 20.1 L52.0 19.9 L52.6 19.6 L53.3 19.4 L53.9 19.2 L54.6 18.9 L55.2 18.7 L55.9 18.5 L56.5 18.3 L57.2 18.1 L57.8 17.8 L58.5 17.6 L59.1 17.4 L59.7 17.2 L60.4 17.0 L61.0 16.8 L61.7 16.6 L62.3 16.4 L63.0 16.2 L63.6 16.0 L64.3 15.8 L64.9 15.6 L65.5 15.4 L66.2 15.2 L66.8 15.0 L67.5 14.8 L68.1 14.6 L68.8 14.4 L69.4 14.2 L70.1 14.0 L70.7 13.8 L71.4 13.7 L72.0 13.5" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="48" r="2.4" fill="#185FA5"/><text x="40" y="70" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle">allowed inputs</text></svg>`,
      name: 'How to find the domain of a function',
      description: 'List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.',
      uses: ['nonzero denominator', 'even-root rule', 'log argument rule', 'intersection'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Find the Domain of a Function | Learn Math Class',
        description: 'Find the domain of a function: list denominators, even roots and logs, solve each condition, intersect the results. Worked examples and common mistakes.',
        keywords: ['how to find the domain of a function', 'domain of a function', 'domain in interval notation', 'domain of rational functions', 'domain of square root functions'],
      },
      page: {
        h1: 'How to Find the Domain of a Function',
        lead:
          'The domain is the set of inputs the formula accepts. Start from all real numbers, remove what each operation forbids, and keep only the inputs that pass every test at once.',
        recognize:
          'The question asks "for which $x$ is $f$ defined?", "state the domain", or needs the domain before graphing, composing or inverting. The formula contains an operation that can fail: a fraction such as $\\frac{1}{x - 2}$, an even root such as $\\sqrt{6 - 2x}$, a logarithm such as $\\ln(x^2 - 4)$, or a tangent. Test: scan the formula for denominators, even roots and logs. If there are none, the domain is $\\mathbb{R}$.',
        recognizeNote: `Domain and its notation are defined in the ${link('lesson.fn.domain', 'domain lesson')}.`,
        methods: [
          {
            name: 'From the formula',
            tag: 'usual',
            preferred: true,
            formula: '\\text{Dom}(f) = \\{x \\in \\mathbb{R} : \\text{every operation in } f \\text{ is defined}\\}',
            body: `Write one condition per risky operation and intersect them (${link('lesson.fn.domain.8', 'combined functions')}).`,
          },
          {
            name: 'From the graph',
            tag: 'graph',
            formula: '\\text{Dom}(f) = \\text{shadow of the graph on the } x\\text{-axis}',
            body: `Read how far the graph reaches left and right, with open and solid endpoints (${link('lesson.fn.domain.9', 'domain from a graph')}).`,
          },
          {
            name: 'From the context',
            tag: 'word problem',
            formula: '0 \\leq t \\leq 10',
            body: `Keep only inputs that make sense: no negative lengths, whole numbers for counts (${link('lesson.fn.domain.10', 'domain from context')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = \\dfrac{\\sqrt{x + 1}}{x - 3}$',
          items: [
            {
              title: 'List the operations that can fail.',
              body: 'Mark every denominator, even root and logarithm. Polynomials, odd roots, sine and cosine accept every real number.',
              state: 'root $\\sqrt{x + 1}$, denominator $x - 3$',
            },
            {
              title: 'Write one condition for each.',
              body: `Denominator $\\neq 0$ (${link('lesson.fn.domain.4', 'rational functions')}), radicand $\\geq 0$ (${link('lesson.fn.domain.5', 'radical functions')}), log argument $> 0$ (${link('lesson.fn.domain.6', 'logarithms')}).`,
              state: '$x + 1 \\geq 0$ and $x - 3 \\neq 0$',
            },
            {
              title: 'Solve each condition.',
              body: 'Linear conditions take one line. A quadratic condition needs a sign chart, as in [solving quadratic inequalities](!/algebra/inequalities/methods/quadratic-inequalities).',
              state: '$x \\geq -1$ and $x \\neq 3$',
            },
            {
              title: 'Intersect the conditions.',
              body: 'Every condition must hold at the same time, so keep only the overlap and write it in interval notation.',
              state: '$[-1, 3) \\cup (3, \\infty)$',
            },
            {
              title: 'Check a boundary and a point outside.',
              body: 'An included endpoint must give a real output; a value just outside must fail.',
              state: '$f(-1) = \\frac{0}{-4} = 0$ ✓, $f(-2)$ needs $\\sqrt{-1}$ ✗',
            },
          ],
        },
        examples: [
          {
            title: 'a rational function',
            badge: 'denominator',
            lines: [
              { math: '$g(x) = \\dfrac{5}{x^2 - 9}$: set $x^2 - 9 = 0$', why: 'denominator must not be zero' },
              { math: '$(x - 3)(x + 3) = 0 \\Rightarrow x = \\pm 3$', why: 'factor and solve' },
              { math: '$(-\\infty, -3) \\cup (-3, 3) \\cup (3, \\infty)$', why: 'remove both values', answer: true },
            ],
          },
          {
            title: 'a square root with a negative coefficient',
            badge: 'radical',
            lines: [
              { math: '$f(x) = \\sqrt{6 - 2x}$: need $6 - 2x \\geq 0$', why: 'radicand not negative' },
              { math: '$-2x \\geq -6 \\Rightarrow x \\leq 3$', why: 'divide by $-2$, flip the sign' },
              { math: '$(-\\infty, 3]$', why: '$\\sqrt{0} = 0$ is allowed', answer: true },
            ],
          },
          {
            title: 'a log plus a root',
            badge: 'combined',
            lines: [
              { math: '$g(x) = \\ln(x - 1) + \\sqrt{5 - x}$', why: 'two restrictions' },
              { math: '$x - 1 > 0 \\Rightarrow x > 1$', why: 'log argument positive' },
              { math: '$5 - x \\geq 0 \\Rightarrow x \\leq 5$', why: 'radicand not negative' },
              { math: '$(1, 5]$', why: 'both conditions at once', answer: true },
            ],
          },
        ],
        examplesAfter: 'Watch the excluded inputs drop out of the graph in the [domain visualizer](!/functions/visual-tools/domain).',
        visual: {
          caption:
            'Think of each risky operation as a gate on the number line. A denominator closes single points, an even root closes everything on one side of a boundary, and a logarithm does the same but also closes the boundary itself. The domain is what is left open after every gate has acted, which is why the conditions are joined with "and", never "or". On the graph, the domain is the shadow the curve casts on the $x$-axis.',
        },
        pitfalls: [
          {
            title: 'Cancelling before finding the domain',
            wrong: '$\\frac{x^2 - 4}{x - 2} = x + 2$, so the domain is $\\mathbb{R}$',
            right: 'read the original denominator: $x \\neq 2$, domain $(-\\infty, 2) \\cup (2, \\infty)$',
          },
          {
            title: 'Not flipping the inequality',
            wrong: '$-2x \\geq -6 \\Rightarrow x \\geq 3$',
            right: '$-2x \\geq -6 \\Rightarrow x \\leq 3$; at $x = 4$ the radicand is $-2$',
          },
          {
            title: 'Joining the conditions with "or"',
            wrong: '$x > 1$ or $x \\leq 5$: every real number',
            right: '$x > 1$ and $x \\leq 5$: $(1, 5]$',
          },
          {
            title: 'Excluding the zeros of the numerator',
            wrong: '$\\frac{x}{x - 1}$: remove $x = 0$ and $x = 1$',
            right: 'remove only $x = 1$; $f(0) = 0$ is a valid output',
          },
        ],
        related: ['find-range', 'compose-functions', 'find-asymptotes'],
        builtOn: [
          { label: 'Domain of rational functions (lesson)', url: ruleUrl('lesson.fn.domain.4') },
          { label: 'Domain of radical functions (lesson)', url: ruleUrl('lesson.fn.domain.5') },
          { label: 'Domain of logarithmic functions (lesson)', url: ruleUrl('lesson.fn.domain.6') },
          { label: 'Domain of combined functions (lesson)', url: ruleUrl('lesson.fn.domain.8') },
        ],
      },
    },
    {
      id: 'find-range',
      slug: 'find-range',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="10" y1="50" x2="72" y2="50" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="24" y1="8" x2="24" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><rect x="22" y="12" width="4" height="38" fill="#FAC775"/><path d="M24.0 31.1 L24.6 29.6 L25.2 28.1 L25.8 26.6 L26.4 25.1 L27.0 23.7 L27.6 22.3 L28.2 21.0 L28.8 19.7 L29.4 18.6 L30.0 17.5 L30.6 16.4 L31.2 15.5 L31.8 14.7 L32.4 13.9 L33.0 13.3 L33.6 12.8 L34.2 12.4 L34.8 12.1 L35.4 11.9 L36.0 11.8 L36.6 11.9 L37.2 12.1 L37.8 12.4 L38.4 12.8 L39.0 13.3 L39.6 14.0 L40.2 14.7 L40.8 15.6 L41.4 16.5 L42.0 17.6 L42.6 18.7 L43.2 19.9 L43.8 21.1 L44.4 22.5 L45.0 23.8 L45.6 25.3 L46.2 26.7 L46.8 28.2 L47.4 29.7 L48.0 31.2 L48.6 32.8 L49.2 34.3 L49.8 35.7 L50.4 37.2 L51.0 38.6 L51.6 40.0 L52.2 41.3 L52.8 42.5 L53.4 43.7 L54.0 44.8 L54.6 45.8 L55.2 46.8 L55.8 47.6 L56.4 48.3 L57.0 48.9 L57.6 49.4 L58.2 49.8 L58.8 50.1 L59.4 50.3 L60.0 50.3 L60.6 50.2 L61.2 50.0 L61.8 49.7 L62.4 49.3 L63.0 48.7 L63.6 48.1 L64.2 47.3 L64.8 46.5 L65.4 45.5 L66.0 44.5 L66.6 43.3 L67.2 42.1 L67.8 40.9 L68.4 39.5 L69.0 38.2 L69.6 36.7 L70.2 35.3 L70.8 33.8 L71.4 32.3 L72.0 30.8" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="44" y="72" font-family="Georgia,serif" font-size="6.6" fill="#185FA5" text-anchor="middle">outputs reached</text></svg>`,
      name: 'How to find the range of a function',
      description: 'Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.',
      uses: ['vertex', 'end behavior', 'solve for x', 'domain'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Find the Range of a Function | Learn Math Class',
        description: 'Find the range of a function: track the lowest and highest outputs, use the vertex and end behavior, or solve y = f(x) for x. Worked examples and mistakes.',
        keywords: ['how to find the range of a function', 'range of a function', 'range in interval notation', 'range of a quadratic', 'range of a rational function'],
      },
      page: {
        h1: 'How to Find the Range of a Function',
        lead:
          'The range is the set of outputs the function actually produces. Find where the outputs bottom out or top out, check whether those values are reached, and see how far the outputs run in each direction.',
        recognize:
          'The question asks "what values can $f(x)$ take?", "state the range", or needs the range to give the domain of an inverse. Typical inputs: a quadratic $x^2 - 4x + 1$, a shifted root $\\sqrt{x - 1} + 2$, a reciprocal $\\frac{1}{x - 3}$, a function on a closed interval. Test: find the domain first, then ask where the outputs are smallest and largest on it.',
        recognizeNote: `Range and its notation are defined in the ${link('lesson.fn.range', 'range lesson')}.`,
        methods: [
          {
            name: 'Track the lowest and highest outputs',
            tag: 'usual',
            preferred: true,
            formula: 'm \\leq f(x) \\leq M \\;\\Rightarrow\\; \\text{range} \\subseteq [m, M]',
            body: `Use the vertex, the endpoints and the end behavior (${link('lesson.fn.range.5', 'range by behavior')}).`,
          },
          {
            name: 'Solve for x',
            tag: 'algebraic',
            formula: 'y = f(x) \\;\\Rightarrow\\; x = \\ldots(y)',
            body: `Keep every $y$ for which a real $x$ in the domain exists (${link('lesson.fn.range.4', 'range algebraically')}).`,
          },
          {
            name: 'From the graph',
            tag: 'graph',
            formula: '\\text{range} = \\text{shadow of the graph on the } y\\text{-axis}',
            body: `Read the lowest and highest heights the curve reaches (${link('lesson.fn.range.6', 'range from a graph')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = x^2 - 4x + 1$',
          items: [
            {
              title: 'Find the domain.',
              body: 'The range depends on which inputs are allowed; a restricted domain can cut the range.',
              state: '$\\mathbb{R}$',
            },
            {
              title: 'Find where the function turns or starts.',
              body: `For a quadratic, use the ${link('fn.vertex-from-coefficients', 'vertex formula')} $x = -\\frac{b}{2a}$. For a root, use the starting point; on an interval, use the endpoints too.`,
              state: '$x = -\\frac{-4}{2} = 2$',
            },
            {
              title: 'Evaluate the function there.',
              body: 'This output is a candidate for the lowest or highest value.',
              state: '$f(2) = 4 - 8 + 1 = -3$',
              atomic: 'evaluate-function',
            },
            {
              title: 'Read the end behavior.',
              body: 'Ask where the outputs go as $x$ moves to the ends of the domain or toward an excluded value.',
              state: '$a = 1 > 0$: $f(x) \\to \\infty$ at both ends',
            },
            {
              title: 'Write the range.',
              body: 'Use a bracket for a value that is reached and a parenthesis for one that is only approached.',
              state: '$[-3, \\infty)$',
            },
          ],
        },
        examples: [
          {
            title: 'a shifted square root',
            badge: 'starting point',
            lines: [
              { math: '$f(x) = \\sqrt{x - 1} + 2$ on $[1, \\infty)$', why: 'domain first' },
              { math: '$\\sqrt{x - 1}$ takes every value $\\geq 0$', why: 'starts at $0$, grows forever' },
              { math: '$[2, \\infty)$', why: 'add $2$ to every output', answer: true },
            ],
          },
          {
            title: 'a reciprocal',
            badge: 'solve for x',
            lines: [
              { math: '$y = \\dfrac{1}{x - 3} \\Rightarrow x = 3 + \\dfrac{1}{y}$', why: 'solve for $x$' },
              { math: 'a real $x$ exists for every $y \\neq 0$', why: '$\\frac{1}{y}$ needs $y \\neq 0$' },
              { math: '$(-\\infty, 0) \\cup (0, \\infty)$', why: '$0$ is never an output', answer: true },
            ],
          },
          {
            title: 'a quadratic on a closed interval',
            badge: 'restricted domain',
            lines: [
              { math: '$f(x) = x^2$ on $[-1, 3]$', why: '' },
              { math: '$f(-1) = 1$, $f(3) = 9$', why: 'endpoint outputs' },
              { math: '$f(0) = 0$ at the vertex inside', why: 'the curve turns inside' },
              { math: '$[0, 9]$', why: 'lowest $0$, highest $9$', answer: true },
            ],
          },
        ],
        examplesAfter: 'Move a parabola or a root and watch the output interval change in the [range visualizer](!/functions/visual-tools/range).',
        visual: {
          caption:
            'The range is the shadow the graph casts on the $y$-axis. Shine a light from the side: the lowest point of the curve sets the bottom of the shadow and the highest point sets the top. If the curve keeps climbing, the shadow runs to infinity. If it only creeps toward a level, like $2^x$ toward $0$, the shadow stops just short of it, which is why that end gets a parenthesis.',
        },
        pitfalls: [
          {
            title: 'Taking the y-intercept as the vertex height',
            wrong: '$f(x) = x^2 - 4x + 1$ has range $[1, \\infty)$ because $f(0) = 1$',
            right: 'the vertex is at $x = 2$: $f(2) = -3$, range $[-3, \\infty)$',
          },
          {
            title: 'Using only the endpoint outputs',
            wrong: '$x^2$ on $[-1, 3]$: range $[f(-1), f(3)] = [1, 9]$',
            right: 'the vertex lies inside: $f(0) = 0$, range $[0, 9]$',
          },
          {
            title: 'Forgetting that a square root is never negative',
            wrong: '$y = \\sqrt{x} \\Rightarrow x = y^2$, so the range is $\\mathbb{R}$',
            right: '$\\sqrt{x} \\geq 0$ always: range $[0, \\infty)$',
          },
          {
            title: 'Closing an end that is only approached',
            wrong: 'the range of $2^x$ is $[0, \\infty)$',
            right: '$2^x > 0$ for every $x$: range $(0, \\infty)$',
            note: `The ranges of the common families are collected in ${link('lesson.fn.range.7', 'range of common function types')}.`,
          },
        ],
        related: ['find-domain', 'find-inverse', 'analyze-function'],
        builtOn: [
          { label: 'Range by analyzing behavior (lesson)', url: ruleUrl('lesson.fn.range.5') },
          { label: 'Range algebraically (lesson)', url: ruleUrl('lesson.fn.range.4') },
          { label: 'Vertex from coefficients', url: ruleUrl('fn.vertex-from-coefficients') },
        ],
      },
    },
    {
      id: 'compose-functions',
      slug: 'compose-functions',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><text x="6" y="33" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">x</text><line x1="10" y1="30" x2="16" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="16,27 16,33 20,30" fill="#185FA5"/><rect x="21" y="21" width="16" height="18" rx="3" fill="#FDF0D5" stroke="#FAC775" stroke-width="0.9"/><text x="29" y="34" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">g</text><line x1="37" y1="30" x2="43" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="43,27 43,33 47,30" fill="#185FA5"/><rect x="48" y="21" width="16" height="18" rx="3" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.9"/><text x="56" y="34" font-family="Georgia,serif" font-size="9" fill="#042C53" text-anchor="middle" font-style="italic">f</text><line x1="64" y1="30" x2="70" y2="30" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="70,27 70,33 74,30" fill="#185FA5"/><text x="40" y="58" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">f(g(x))</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">inner first</text></svg>`,
      name: 'How to compose two functions',
      description: 'Feed the inner function into the outer one: substitute the whole formula, simplify, then check the domain.',
      uses: ['substitution', 'domain of a composition', 'order matters'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Compose Two Functions | Learn Math Class',
        description: 'Compose two functions step by step: find the inner function, substitute it into the outer one, simplify and find the domain. Examples and common mistakes.',
        keywords: ['how to compose functions', 'composition of functions', 'f of g of x', 'composite function examples', 'domain of a composite function'],
      },
      page: {
        h1: 'How to Compose Two Functions',
        lead:
          'Composing means using the output of one function as the input of another. In $(f \\circ g)(x) = f(g(x))$ the inner function $g$ acts first, and its whole formula goes in wherever $f$ has an $x$.',
        recognize:
          'The question shows a small circle or nested brackets: $(f \\circ g)(x)$, $(g \\circ f)(4)$, $f(g(x))$, $f(f(x))$. Typical tasks: a formula for the composite, its value at one number, or its domain. Test: read the expression from the right. The function written last (closest to $x$) acts first.',
        recognizeNote: `Composition is defined in the ${link('lesson.fn.composition', 'function composition lesson')}.`,
        methods: [
          {
            name: 'Formula first',
            tag: 'usual',
            preferred: true,
            formula: '(f \\circ g)(x) = f(g(x))',
            body: `Substitute the whole inner formula into the outer one (${link('fn.composition-of-functions', 'composition of functions')}), then simplify.`,
          },
          {
            name: 'Inside out at a point',
            tag: 'one value',
            formula: '(f \\circ g)(a) = f\\big(g(a)\\big)',
            body: `For one input, compute $g(a)$ first and then evaluate $f$ at that number (${link('lesson.fn.composition.3', 'evaluating at a point')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = x^2 - 4$, $g(x) = 2x + 1$, find $(f \\circ g)(x)$',
          items: [
            {
              title: 'Identify the inner function.',
              body: 'In $f \\circ g$ the function on the right acts first.',
              state: 'inner $g(x) = 2x + 1$, outer $f$',
            },
            {
              title: 'Substitute the whole inner formula into the outer one.',
              body: 'Replace every $x$ in $f$ with $(2x + 1)$, keeping the brackets.',
              state: '$f(g(x)) = (2x + 1)^2 - 4$',
              atomic: 'evaluate-function',
            },
            {
              title: 'Expand and simplify.',
              body: 'Expand the brackets only after the substitution.',
              state: '$4x^2 + 4x + 1 - 4 = 4x^2 + 4x - 3$',
            },
            {
              title: 'Find the domain.',
              body: `Use the ${link('fn.domain-of-a-composition', 'domain of a composition')}: $x$ must be in the domain of $g$, and $g(x)$ in the domain of $f$.`,
              state: 'both are polynomials: $\\mathbb{R}$',
            },
            {
              title: 'Check at one point.',
              body: 'Compare the formula with the inside-out value at an easy input.',
              state: '$g(1) = 3$, $f(3) = 5$; $4 + 4 - 3 = 5$ ✓',
            },
          ],
        },
        examples: [
          {
            title: 'a value at one point',
            badge: 'inside out',
            lines: [
              { math: '$f(x) = x^2 + 1$, $g(x) = 3x - 2$; find $(f \\circ g)(4)$', why: '' },
              { math: '$g(4) = 3(4) - 2 = 10$', why: 'inner function first' },
              { math: '$(f \\circ g)(4) = f(10) = 101$', why: 'then the outer one', answer: true },
            ],
          },
          {
            title: 'the other order',
            badge: 'formula',
            lines: [
              { math: '$f(x) = x^2 - 4$, $g(x) = 2x + 1$; find $(g \\circ f)(x)$', why: '$f$ acts first now' },
              { math: '$g(f(x)) = 2(x^2 - 4) + 1$', why: 'substitute all of $f(x)$' },
              { math: '$(g \\circ f)(x) = 2x^2 - 7$', why: 'differs from $f \\circ g$', answer: true },
            ],
          },
          {
            title: 'a composite with a restricted domain',
            badge: 'domain',
            lines: [
              { math: '$f(x) = \\sqrt{x}$, $g(x) = x - 3$', why: '' },
              { math: '$(f \\circ g)(x) = \\sqrt{x - 3}$', why: 'substitute' },
              { math: '$g(x) \\geq 0 \\Rightarrow x \\geq 3$', why: '$f$ needs a non-negative input' },
              { math: 'domain $[3, \\infty)$', why: '', answer: true },
            ],
          },
        ],
        examplesAfter: 'Follow an input through both machines in the [composition visualizer](!/functions/visual-tools/composition).',
        visual: {
          caption:
            'Picture two machines in a row. The input enters $g$, and whatever comes out is fed straight into $f$. Swapping the machines changes what each one receives, which is why $f \\circ g$ and $g \\circ f$ are usually different. An input can be lost at either machine: if $g$ rejects it, or if $g$ produces something $f$ cannot accept. That is where the two domain conditions come from.',
        },
        pitfalls: [
          {
            title: 'Multiplying instead of composing',
            wrong: '$(f \\circ g)(4) = f(4) \\cdot g(4) = 17 \\cdot 10 = 170$',
            right: '$(f \\circ g)(4) = f(g(4)) = f(10) = 101$',
          },
          {
            title: 'Distributing to the first term only',
            wrong: '$2(x^2 - 4) + 1 = 2x^2 - 4 + 1 = 2x^2 - 3$',
            right: '$2(x^2 - 4) + 1 = 2x^2 - 8 + 1 = 2x^2 - 7$',
          },
          {
            title: 'Reading the domain from the simplified formula',
            wrong: '$f(x) = x^2$, $g(x) = \\sqrt{x}$: $f(g(x)) = x$, domain $\\mathbb{R}$',
            right: '$g(-4)$ does not exist, so the domain is $[0, \\infty)$',
          },
          {
            title: 'Composing in the wrong order',
            wrong: '$(f \\circ g)(x) = g(f(x))$',
            right: '$(f \\circ g)(x) = f(g(x))$: the right-hand function acts first',
            note: `See ${link('lesson.fn.composition.6', 'non-commutativity')} in the lesson.`,
          },
        ],
        related: ['decompose-functions', 'verify-inverse', 'find-domain'],
        builtOn: [
          { label: 'Composition of functions', url: ruleUrl('fn.composition-of-functions') },
          { label: 'Domain of a composition', url: ruleUrl('fn.domain-of-a-composition') },
          { label: 'Finding composite functions (lesson)', url: ruleUrl('lesson.fn.composition.4') },
        ],
      },
    },
    {
      id: 'decompose-functions',
      slug: 'decompose-functions',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="18" width="70" height="30" rx="4" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.9"/><text x="40" y="27.5" font-family="Georgia,serif" font-size="8.0" fill="#042C53" text-anchor="middle" font-style="italic">h(x) = &#8730;(x&#178; + 1)</text><text x="40" y="40.5" font-family="Georgia,serif" font-size="7.111111111111111" fill="#042C53" text-anchor="middle" font-style="italic">g = x&#178; + 1, f = &#8730;u</text><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">find inner and outer</text></svg>`,
      name: 'How to decompose a function into two functions',
      description: 'Read the order of operations on $x$: the last operation is the outer function, everything before it the inner one.',
      uses: ['order of operations', 'composition', 'check by composing'],
      level: 'composite',
      tag: 'Composite',
      meta: '4 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Decompose a Function into Two Functions | Learn Math Class',
        description: 'Decompose a function as f(g(x)): read the order of operations on x, take the last one as the outer function, then compose back to check. Worked examples.',
        keywords: ['how to decompose a function', 'decomposition of functions', 'find f and g such that h = f(g(x))', 'inner and outer function', 'decomposing composite functions'],
      },
      page: {
        h1: 'How to Decompose a Function into Two Functions',
        lead:
          'Decomposing reverses composition: you write a given $h$ as $f(g(x))$ with simpler $f$ and $g$. Follow what the formula does to $x$; the last operation becomes the outer function.',
        recognize:
          'The question asks "find $f$ and $g$ such that $h = f \\circ g$", or you need the inner part for the chain rule or for a substitution. Typical forms: a power of a bracket $(3x - 7)^5$, a root of an expression $\\sqrt{x^2 + 1}$, a constant over a power $\\frac{4}{(x + 2)^3}$. Test: is there a block of $x$-terms that is then treated as one unit?',
        recognizeNote: `Decomposition is covered in the lesson section ${link('lesson.fn.composition.9', 'Decomposing Functions')}.`,
        steps: {
          traceLabel: 'On $h(x) = \\sqrt{x^2 + 1}$',
          items: [
            {
              title: 'Read the order of operations on x.',
              body: 'Say what happens to the input first, second and last, as if you were computing $h(2)$.',
              state: 'square, add $1$, take the root',
            },
            {
              title: 'Make the last operation the outer function.',
              body: 'Write it with a plain $x$ as its input.',
              state: '$f(x) = \\sqrt{x}$',
            },
            {
              title: 'Make everything before it the inner function.',
              body: 'The inner function is the block the outer one acts on.',
              state: '$g(x) = x^2 + 1$',
            },
            {
              title: 'Compose back to check.',
              body: 'Substitute $g$ into $f$ and compare with $h$.',
              state: '$f(g(x)) = \\sqrt{x^2 + 1} = h(x)$ ✓',
              atomic: 'evaluate-function',
            },
          ],
        },
        examples: [
          {
            title: 'a power of a bracket',
            badge: '2 layers',
            lines: [
              { math: '$h(x) = (3x - 7)^5$', why: 'form $3x - 7$, then fifth power' },
              { math: '$g(x) = 3x - 7$, $f(x) = x^5$', why: 'last step is outside' },
              { math: '$f(g(x)) = (3x - 7)^5 = h(x)$ ✓', why: 'compose back', answer: true },
            ],
          },
          {
            title: 'a constant over a power',
            badge: 'keep the constant',
            lines: [
              { math: '$h(x) = \\dfrac{4}{(x + 2)^3}$', why: 'add $2$, cube, divide into $4$' },
              { math: '$g(x) = x + 2$, $f(x) = \\dfrac{4}{x^3}$', why: 'the $4$ stays in $f$' },
              { math: '$f(g(x)) = \\dfrac{4}{(x + 2)^3} = h(x)$ ✓', why: 'compose back', answer: true },
            ],
          },
          {
            title: 'three layers',
            badge: '$f \\circ g \\circ k$',
            lines: [
              { math: '$h(x) = \\sqrt{(x - 1)^2 + 4}$', why: 'subtract, square and add, root' },
              { math: '$k(x) = x - 1$, $g(x) = x^2 + 4$, $f(x) = \\sqrt{x}$', why: 'innermost to outermost' },
              { math: '$h = f \\circ g \\circ k$', why: 'brackets can be grouped either way', answer: true },
            ],
          },
        ],
        examplesAfter: `To build composites in the other direction, see [composing two functions](!${HUB}/compose-functions).`,
        visual: {
          caption:
            'A formula is a recipe read from the inside out. Evaluating $\\sqrt{x^2 + 1}$ at $x = 2$, you first compute $2^2 + 1 = 5$ and only then take $\\sqrt{5}$. The part you finish first is the inner function; the final step is the outer one. Split the recipe at a different place and you get a different, equally valid decomposition. Trace one input through both stages in the [composition visualizer](!/functions/visual-tools/composition).',
        },
        pitfalls: [
          {
            title: 'Swapping inner and outer',
            wrong: '$h(x) = (3x - 7)^5$ with $f(x) = 3x - 7$, $g(x) = x^5$',
            right: 'that gives $f(g(x)) = 3x^5 - 7$; the power acts last, so $f(x) = x^5$',
          },
          {
            title: 'Losing a constant',
            wrong: '$\\frac{4}{(x + 2)^3}$ with $f(x) = \\frac{1}{x^3}$, $g(x) = x + 2$',
            right: '$f(x) = \\frac{4}{x^3}$; check by composing back',
          },
          {
            title: 'Giving a decomposition that does nothing',
            wrong: '$(x + 1)^2$ with $f(x) = (x + 1)^2$ and $g(x) = x$',
            right: '$f(x) = x^2$, $g(x) = x + 1$: each part does real work',
            note: 'The first one is correct but useless; questions expect neither part to be $x$ itself.',
          },
        ],
        related: ['compose-functions', 'graph-transformations'],
        builtOn: [
          { label: 'Decomposing functions (lesson)', url: ruleUrl('lesson.fn.composition.9') },
          { label: 'Composition of functions', url: ruleUrl('fn.composition-of-functions') },
          { label: 'Composition associativity', url: ruleUrl('fn.composition-associativity') },
        ],
      },
    },
    {
      id: 'find-inverse',
      slug: 'find-inverse',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="35" x2="72" y2="35" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="62" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="14" y1="61" x2="66" y2="9" stroke="#9DB8D6" stroke-width="0.9" stroke-dasharray="2,2" stroke-linecap="round"/><path d="M8.0 33.1 L8.6 33.0 L9.2 33.0 L9.8 32.9 L10.4 32.8 L11.0 32.7 L11.6 32.7 L12.3 32.6 L12.9 32.5 L13.5 32.4 L14.1 32.3 L14.7 32.3 L15.3 32.2 L15.9 32.1 L16.5 32.0 L17.1 31.9 L17.7 31.8 L18.3 31.7 L18.9 31.5 L19.6 31.4 L20.2 31.3 L20.8 31.2 L21.4 31.1 L22.0 30.9 L22.6 30.8 L23.2 30.7 L23.8 30.5 L24.4 30.4 L25.0 30.2 L25.6 30.0 L26.2 29.9 L26.8 29.7 L27.5 29.5 L28.1 29.3 L28.7 29.2 L29.3 29.0 L29.9 28.8 L30.5 28.5 L31.1 28.3 L31.7 28.1 L32.3 27.9 L32.9 27.6 L33.5 27.4 L34.1 27.1 L34.8 26.9 L35.4 26.6 L36.0 26.3 L36.6 26.0 L37.2 25.7 L37.8 25.4 L38.4 25.1 L39.0 24.8 L39.6 24.4 L40.2 24.1 L40.8 23.7 L41.4 23.3 L42.0 22.9 L42.7 22.5 L43.3 22.1 L43.9 21.7 L44.5 21.2 L45.1 20.8 L45.7 20.3 L46.3 19.8 L46.9 19.3 L47.5 18.8 L48.1 18.2 L48.7 17.7 L49.3 17.1 L50.0 16.5 L50.6 15.9 L51.2 15.2 L51.8 14.6 L52.4 13.9 L53.0 13.2 L53.6 12.4 L54.2 11.7 L54.8 10.9 L55.4 10.1 L56.0 9.3 L56.6 8.4" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M41.2 66.0 L41.5 66.0 L41.9 64.4 L42.3 61.5 L42.7 59.1 L43.1 57.0 L43.5 55.2 L43.9 53.6 L44.3 52.1 L44.7 50.7 L45.1 49.5 L45.5 48.3 L45.8 47.2 L46.2 46.2 L46.6 45.3 L47.0 44.4 L47.4 43.5 L47.8 42.7 L48.2 42.0 L48.6 41.2 L49.0 40.5 L49.4 39.9 L49.7 39.2 L50.1 38.6 L50.5 38.0 L50.9 37.5 L51.3 36.9 L51.7 36.4 L52.1 35.9 L52.5 35.4 L52.9 34.9 L53.3 34.4 L53.7 34.0 L54.0 33.6 L54.4 33.1 L54.8 32.7 L55.2 32.3 L55.6 31.9 L56.0 31.5 L56.4 31.2 L56.8 30.8 L57.2 30.4 L57.6 30.1 L57.9 29.7 L58.3 29.4 L58.7 29.1 L59.1 28.8 L59.5 28.4 L59.9 28.1 L60.3 27.8 L60.7 27.5 L61.1 27.2 L61.5 26.9 L61.8 26.7 L62.2 26.4 L62.6 26.1 L63.0 25.9 L63.4 25.6 L63.8 25.3 L64.2 25.1 L64.6 24.8 L65.0 24.6 L65.4 24.3 L65.8 24.1 L66.1 23.9 L66.5 23.6 L66.9 23.4 L67.3 23.2 L67.7 23.0 L68.1 22.8 L68.5 22.5 L68.9 22.3 L69.3 22.1 L69.7 21.9 L70.0 21.7 L70.4 21.5 L70.8 21.3 L71.2 21.1 L71.6 20.9 L72.0 20.7" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="76" font-family="Georgia,serif" font-size="6.6" fill="#185FA5" text-anchor="middle">swap x and y, solve</text></svg>`,
      name: 'How to find the inverse of a function',
      description: 'Check that the function is one-to-one, write $y = f(x)$, swap $x$ and $y$, and solve for $y$.',
      uses: ['one-to-one', 'swap x and y', 'domain-range swap'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Find the Inverse of a Function | Learn Math Class',
        description: 'Find the inverse of a function: check it is one-to-one, swap x and y, solve for y, restrict the domain when needed. Linear, cubic and quadratic examples.',
        keywords: ['how to find the inverse of a function', 'inverse function steps', 'swap x and y', 'inverse of a rational function', 'inverse function examples'],
      },
      page: {
        h1: 'How to Find the Inverse of a Function',
        lead:
          'The inverse $f^{-1}$ undoes $f$: it sends each output back to the input that produced it. Algebraically you swap the roles of $x$ and $y$ and solve for the new $y$.',
        recognize:
          'The question asks for $f^{-1}(x)$, "the inverse", or the input that gives a certain output. Typical forms: linear $3x - 7$, a power plus a constant $x^3 + 2$, a rational $\\frac{2x + 1}{x - 3}$, a quadratic on half its domain. Test: does every horizontal line cross the graph at most once? If not, restrict the domain first.',
        recognizeNote: `Inverses are defined in the ${link('lesson.fn.inverse', 'inverse functions lesson')}.`,
        methods: [
          {
            name: 'Swap and solve',
            tag: 'usual',
            preferred: true,
            formula: 'y = f(x) \\;\\to\\; x = f(y) \\;\\to\\; y = f^{-1}(x)',
            body: `Works for any one-to-one formula (${link('lesson.fn.inverse.4', 'finding the inverse algebraically')}).`,
          },
          {
            name: 'Undo in reverse order',
            tag: 'one x',
            formula: 'f: \\times 3,\\ -7 \\quad\\Rightarrow\\quad f^{-1}: +7,\\ \\div 3',
            body: 'When $x$ appears once, list the operations on it and undo them from last to first.',
          },
          {
            name: 'Reflect the graph',
            tag: 'graph',
            formula: '(a, b) \\in f \\iff (b, a) \\in f^{-1}',
            body: `Mirror the graph in the line $y = x$ (${link('lesson.fn.inverse.3', 'inverse as reflection')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = \\dfrac{2x + 1}{x - 3}$',
          items: [
            {
              title: 'Check that f is one-to-one.',
              body: `Use the ${link('lesson.fn.inverse.7', 'horizontal line test')}, or rewrite the formula so $x$ appears once.`,
              state: '$f(x) = 2 + \\frac{7}{x - 3}$ ✓',
            },
            {
              title: 'Write y = f(x) and swap x and y.',
              body: 'The swap records that the inverse exchanges inputs and outputs.',
              state: '$x = \\dfrac{2y + 1}{y - 3}$',
            },
            {
              title: 'Solve for y.',
              body: 'Clear the fraction, collect the $y$-terms on one side, and factor $y$ out.',
              state: '$xy - 3x = 2y + 1 \\Rightarrow y(x - 2) = 3x + 1$',
            },
            {
              title: 'Write the inverse with its domain.',
              body: `The ${link('fn.domain-range-swap-of-inverse', 'domain of the inverse')} is the range of $f$.`,
              state: '$f^{-1}(x) = \\dfrac{3x + 1}{x - 2}$, $x \\neq 2$',
            },
            {
              title: 'Check one point.',
              body: 'Send a number through $f$ and back through $f^{-1}$.',
              state: '$f(4) = 9$, $f^{-1}(9) = \\frac{28}{7} = 4$ ✓',
            },
          ],
        },
        examples: [
          {
            title: 'a linear function',
            badge: 'swap and solve',
            lines: [
              { math: '$y = 3x - 7 \\to x = 3y - 7$', why: 'swap $x$ and $y$' },
              { math: '$x + 7 = 3y$', why: 'add $7$' },
              { math: '$f^{-1}(x) = \\dfrac{x + 7}{3}$', why: 'divide by $3$', answer: true },
            ],
          },
          {
            title: 'a cube plus a constant',
            badge: 'odd power',
            lines: [
              { math: '$y = x^3 + 2 \\to x = y^3 + 2$', why: 'cubes pass the line test' },
              { math: '$y^3 = x - 2$', why: 'isolate the power' },
              { math: '$f^{-1}(x) = \\sqrt[3]{x - 2}$', why: 'cube root, any real $x$', answer: true },
            ],
          },
          {
            title: 'a quadratic on half its domain',
            badge: 'restricted',
            lines: [
              { math: '$f(x) = (x - 1)^2$, $x \\geq 1$', why: 'right half is one-to-one' },
              { math: '$x = (y - 1)^2 \\Rightarrow y - 1 = \\pm\\sqrt{x}$', why: 'swap, take roots' },
              { math: '$y \\geq 1$, so take the $+$ sign', why: 'outputs of $f^{-1}$ are inputs of $f$' },
              { math: '$f^{-1}(x) = 1 + \\sqrt{x}$, $x \\geq 0$', why: 'check: $f(3) = 4$, $f^{-1}(4) = 3$', answer: true },
            ],
          },
        ],
        examplesAfter: 'See a function and its mirror image side by side in the [inverse function visualizer](!/functions/visual-tools/inverse-function).',
        visual: {
          caption:
            'Swapping $x$ and $y$ swaps the coordinates of every point, and swapping coordinates is the same as reflecting in the line $y = x$. That is why the graph of $f^{-1}$ is the mirror image of the graph of $f$. A horizontal line crossing $f$ twice would become a vertical line crossing the mirror image twice, so the mirror image would fail to be a function. Hence the one-to-one check comes first.',
        },
        pitfalls: [
          {
            title: 'Undoing the steps in the original order',
            wrong: '$f(x) = 3x - 7 \\Rightarrow f^{-1}(x) = \\frac{x}{3} + 7$',
            right: 'undo the last step first: $f^{-1}(x) = \\frac{x + 7}{3}$',
          },
          {
            title: 'Reading the inverse as a reciprocal',
            wrong: '$f^{-1}(x) = \\dfrac{1}{3x - 7}$',
            right: '$f^{-1}(x) = \\frac{x + 7}{3}$; the $-1$ is not an exponent here',
          },
          {
            title: 'Inverting a function that is not one-to-one',
            wrong: '$f(x) = x^2 \\Rightarrow f^{-1}(x) = \\pm\\sqrt{x}$',
            right: 'restrict to $[0, \\infty)$ first: $f^{-1}(x) = \\sqrt{x}$',
          },
          {
            title: 'Taking the positive root on the left branch',
            wrong: '$f(x) = x^2$ on $(-\\infty, 0]$: $f^{-1}(x) = \\sqrt{x}$',
            right: '$f^{-1}(x) = -\\sqrt{x}$, since $f(-2) = 4$ must return $-2$',
            note: `See ${link('lesson.fn.inverse.9', 'restricting the domain')} in the lesson.`,
          },
        ],
        related: ['verify-inverse', 'find-range', 'find-domain'],
        builtOn: [
          { label: 'Inverse function definition', url: ruleUrl('fn.inverse-function-definition') },
          { label: 'Finding the inverse algebraically (lesson)', url: ruleUrl('lesson.fn.inverse.4') },
          { label: 'Domain and range swap', url: ruleUrl('fn.domain-range-swap-of-inverse') },
          { label: 'Restricting the domain (lesson)', url: ruleUrl('lesson.fn.inverse.9') },
        ],
      },
    },
    {
      id: 'verify-inverse',
      slug: 'verify-inverse',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="18" width="70" height="30" rx="4" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.9"/><text x="40" y="27.5" font-family="Georgia,serif" font-size="8.5" fill="#042C53" text-anchor="middle" font-style="italic">f(g(x)) = x</text><text x="40" y="40.5" font-family="Georgia,serif" font-size="8.5" fill="#042C53" text-anchor="middle" font-style="italic">g(f(x)) = x</text><text x="40" y="74" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">both compositions give x</text></svg>`,
      name: 'How to verify that two functions are inverses',
      description: 'Compose them in both orders; they are inverses exactly when both compositions simplify to $x$.',
      uses: ['composition', 'identity function', 'domains'],
      level: 'composite',
      tag: 'Composite',
      meta: '4 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Verify That Two Functions Are Inverses | Learn Math Class',
        description: 'Verify that two functions are inverses: compute f(g(x)) and g(f(x)), simplify both to x, and check the domains. Examples that pass and fail, and mistakes.',
        keywords: ['how to verify inverse functions', 'verify inverses by composition', 'f(g(x)) = x', 'are these functions inverses', 'inverse composition property'],
      },
      page: {
        h1: 'How to Verify That Two Functions Are Inverses',
        lead:
          'Two functions are inverses when each one undoes the other. You prove it by composing them in both orders: if both $f(g(x))$ and $g(f(x))$ simplify to $x$, then $g = f^{-1}$.',
        recognize:
          'The question gives two formulas and asks "are these inverses?", "verify that $g = f^{-1}$", or you want to check an inverse you just found. Typical pairs: $5x - 2$ and $\\frac{x + 2}{5}$, $x^3$ and $\\sqrt[3]{x}$, $x^2$ on $[0, \\infty)$ and $\\sqrt{x}$. Test: you have both formulas; no solving is needed, only substitution.',
        recognizeNote: `The test is explained in the lesson section ${link('lesson.fn.inverse.6', 'Verifying Inverses via Composition')}.`,
        methods: [
          {
            name: 'Compose both ways',
            tag: 'proof',
            preferred: true,
            formula: 'f(g(x)) = x \\quad \\text{and} \\quad g(f(x)) = x',
            body: `Both identities must hold on the right domains (${link('fn.inverse-composition-property', 'inverse composition property')}).`,
          },
          {
            name: 'Swap test points',
            tag: 'quick check',
            formula: 'f(a) = b \\;\\Rightarrow\\; g(b) = a',
            body: `A failure proves they are not inverses; a success at a few points only suggests it (${link('lesson.fn.inverse.11', 'inverse tables')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = 5x - 2$ and $g(x) = \\dfrac{x + 2}{5}$',
          items: [
            {
              title: 'Compute f(g(x)) and simplify.',
              body: 'Put the whole formula of $g$ in place of $x$ in $f$.',
              state: '$5 \\cdot \\frac{x + 2}{5} - 2 = (x + 2) - 2 = x$ ✓',
              atomic: 'evaluate-function',
            },
            {
              title: 'Compute g(f(x)) and simplify.',
              body: 'Now the other order: $f$ goes inside $g$.',
              state: '$\\frac{(5x - 2) + 2}{5} = \\frac{5x}{5} = x$ ✓',
              atomic: 'evaluate-function',
            },
            {
              title: 'Check the domains.',
              body: 'Each identity must hold on the whole domain of the inner function; the domain of $g$ must be the range of $f$.',
              state: 'both domains are $\\mathbb{R}$ ✓',
            },
            {
              title: 'State the conclusion.',
              body: 'Both compositions give $x$, so the functions are inverses. If either one fails, they are not.',
              state: '$g = f^{-1}$',
            },
          ],
        },
        examples: [
          {
            title: 'a linear pair',
            badge: 'passes',
            lines: [
              { math: '$f(x) = 2x + 6$, $g(x) = \\frac{x}{2} - 3$', why: '' },
              { math: '$f(g(x)) = 2\\left(\\frac{x}{2} - 3\\right) + 6 = x$', why: 'first order' },
              { math: '$g(f(x)) = \\frac{2x + 6}{2} - 3 = x$', why: 'second order' },
              { math: '$g = f^{-1}$', why: 'both give $x$', answer: true },
            ],
          },
          {
            title: 'a pair that fails',
            badge: 'fails',
            lines: [
              { math: '$f(x) = 3x + 1$, $g(x) = \\frac{x}{3} - 1$', why: '' },
              { math: '$f(g(x)) = 3\\left(\\frac{x}{3} - 1\\right) + 1 = x - 2$', why: 'not $x$' },
              { math: 'not inverses; $f^{-1}(x) = \\frac{x - 1}{3}$', why: 'one failure is enough', answer: true },
            ],
          },
          {
            title: 'a pair that needs a domain',
            badge: 'restricted',
            lines: [
              { math: '$f(x) = x^2$ on $[0, \\infty)$, $g(x) = \\sqrt{x}$', why: '' },
              { math: '$f(g(x)) = (\\sqrt{x})^2 = x$ for $x \\geq 0$', why: 'first order' },
              { math: '$g(f(x)) = \\sqrt{x^2} = |x| = x$ for $x \\geq 0$', why: '$|x| = x$ on this domain' },
              { math: 'inverses on $[0, \\infty)$', why: 'the restriction is essential', answer: true },
            ],
          },
        ],
        examplesAfter: `If the check fails, redo the algebra on the [finding the inverse](!${HUB}/find-inverse) page.`,
        visual: {
          caption:
            'Composing a function with its inverse is a round trip: $g$ moves the input somewhere and $f$ brings it straight back, so the composite is the identity $x \\mapsto x$. Both round trips must work, starting from either side. On a graph, inverse pairs are mirror images in the line $y = x$; compare a pair in the [inverse function visualizer](!/functions/visual-tools/inverse-function).',
        },
        pitfalls: [
          {
            title: 'Checking only one composition',
            wrong: '$f(x) = x^2$, $g(x) = \\sqrt{x}$: $f(g(x)) = x$, so they are inverses on $\\mathbb{R}$',
            right: '$g(f(x)) = |x|$, and $g(f(-2)) = 2$; they are inverses only on $[0, \\infty)$',
          },
          {
            title: 'Testing a single point',
            wrong: '$f(x) = 2x + 1$, $g(x) = x - 2$: $f(1) = 3$ and $g(3) = 1$, so $g = f^{-1}$',
            right: '$f(g(x)) = 2x - 3 \\neq x$: not inverses',
          },
          {
            title: 'Using the reciprocal as the inverse',
            wrong: '$g(x) = \\frac{1}{5x - 2}$ is the inverse of $5x - 2$',
            right: '$f(g(1)) = \\frac{5}{3} - 2 = -\\frac{1}{3} \\neq 1$: not inverses',
          },
        ],
        related: ['find-inverse', 'compose-functions'],
        builtOn: [
          { label: 'Inverse composition property', url: ruleUrl('fn.inverse-composition-property') },
          { label: 'Composition of functions', url: ruleUrl('fn.composition-of-functions') },
          { label: 'Verifying inverses (lesson)', url: ruleUrl('lesson.fn.inverse.6') },
        ],
      },
    },
    {
      id: 'graph-transformations',
      slug: 'graph-transformations',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="48" x2="72" y2="48" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="30" y1="8" x2="30" y2="60" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 9.5 L8.8 11.8 L9.6 14.0 L10.4 16.1 L11.2 18.2 L12.0 20.2 L12.8 22.2 L13.6 24.1 L14.4 26.0 L15.2 27.8 L16.0 29.5 L16.8 31.2 L17.6 32.9 L18.4 34.4 L19.2 35.9 L20.0 37.4 L20.8 38.8 L21.6 40.1 L22.4 41.4 L23.2 42.7 L24.0 43.8 L24.8 44.9 L25.6 46.0 L26.4 47.0 L27.2 48.0 L28.0 48.8 L28.8 49.7 L29.6 50.4 L30.4 51.2 L31.2 51.8 L32.0 52.4 L32.8 53.0 L33.6 53.4 L34.4 53.9 L35.2 54.2 L36.0 54.6 L36.8 54.8 L37.6 55.0 L38.4 55.2 L39.2 55.2 L40.0 55.3 L40.8 55.2 L41.6 55.2 L42.4 55.0 L43.2 54.8 L44.0 54.6 L44.8 54.2 L45.6 53.9 L46.4 53.4 L47.2 53.0 L48.0 52.4 L48.8 51.8 L49.6 51.2 L50.4 50.4 L51.2 49.7 L52.0 48.8 L52.8 48.0 L53.6 47.0 L54.4 46.0 L55.2 44.9 L56.0 43.8 L56.8 42.7 L57.6 41.4 L58.4 40.1 L59.2 38.8 L60.0 37.4 L60.8 35.9 L61.6 34.4 L62.4 32.9 L63.2 31.2 L64.0 29.5 L64.8 27.8 L65.6 26.0 L66.4 24.1 L67.2 22.2 L68.0 20.2 L68.8 18.2 L69.6 16.1 L70.4 14.0 L71.2 11.8 L72.0 9.5" fill="none" stroke="#9DB8D6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2.5,2"/><path d="M34.2 19.7 L34.8 20.9 L35.3 22.1 L35.9 23.2 L36.5 24.3 L37.1 25.4 L37.7 26.4 L38.3 27.5 L38.8 28.4 L39.4 29.4 L40.0 30.3 L40.6 31.2 L41.2 32.1 L41.7 32.9 L42.3 33.7 L42.9 34.5 L43.5 35.2 L44.1 35.9 L44.7 36.6 L45.2 37.3 L45.8 37.9 L46.4 38.5 L47.0 39.0 L47.6 39.6 L48.1 40.1 L48.7 40.5 L49.3 41.0 L49.9 41.4 L50.5 41.7 L51.1 42.1 L51.6 42.4 L52.2 42.7 L52.8 43.0 L53.4 43.2 L54.0 43.4 L54.5 43.5 L55.1 43.7 L55.7 43.8 L56.3 43.9 L56.9 43.9 L57.5 43.9 L58.0 43.9 L58.6 43.9 L59.2 43.8 L59.8 43.7 L60.4 43.5 L60.9 43.4 L61.5 43.2 L62.1 43.0 L62.7 42.7 L63.3 42.4 L63.9 42.1 L64.4 41.7 L65.0 41.4 L65.6 41.0 L66.2 40.5 L66.8 40.1 L67.3 39.6 L67.9 39.0 L68.5 38.5 L69.1 37.9 L69.7 37.3 L70.3 36.6 L70.8 35.9 L71.4 35.2 L72.0 34.5 L72.6 33.7 L73.2 32.9 L73.7 32.1 L74.3 31.2 L74.9 30.3 L75.5 29.4 L76.1 28.4 L76.7 27.5 L77.2 26.4 L77.8 25.4 L78.4 24.3 L79.0 23.2 L79.6 22.1 L80.1 20.9 L80.7 19.7" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="6.6" fill="#185FA5" text-anchor="middle">shift, stretch, reflect</text></svg>`,
      name: 'How to graph a transformed function',
      description: 'Start from the parent graph, read $a$, $b$, $h$, $k$ from $a f(b(x - h)) + k$, and move key points.',
      uses: ['parent function', 'shifts', 'stretches', 'reflections'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Graph a Transformed Function | Learn Math Class',
        description: 'Graph a transformed function: name the parent, read a, b, h, k from a f(b(x - h)) + k, apply inside changes first, then move key points. Examples, mistakes.',
        keywords: ['how to graph transformations', 'function transformations steps', 'shifts stretches reflections', 'graphing a f(b(x-h)) + k', 'transformations of parent functions'],
      },
      page: {
        h1: 'How to Graph a Transformed Function',
        lead:
          'A transformed function is a parent graph that has been shifted, stretched or reflected. Read the four numbers in $a\\,f(b(x - h)) + k$, apply the changes inside the brackets first, and move a few key points.',
        recognize:
          'The formula is a familiar parent with extra numbers: $-2(x + 3)^2 + 5$, $\\sqrt{x - 2} + 1$, $-|x + 1| + 4$, $(2x - 6)^2$. Typical tasks: sketch the graph, give the new vertex or starting point, or the new domain and range. Test: cover the extra numbers. If a parent such as $x^2$, $|x|$, $\\sqrt{x}$ or $x^3$ is left, this method applies.',
        recognizeNote: `Parent functions and the four transformations are defined in the ${link('lesson.fn.transformations', 'transformations lesson')}.`,
        methods: [
          {
            name: 'Move key points',
            tag: 'usual',
            preferred: true,
            formula: '(x, y) \\;\\to\\; \\left(\\frac{x}{b} + h,\\ a y + k\\right)',
            body: `Map the vertex and one or two more points of the parent with the ${link('fn.general-transformation', 'general transformation')}, then draw the shape through them.`,
          },
          {
            name: 'One transformation at a time',
            tag: 'step by step',
            formula: 'f(x) \\to f(bx) \\to f(b(x - h)) \\to a f(b(x - h)) \\to a f(b(x - h)) + k',
            body: `Apply the changes in this order and redraw after each (${link('lesson.fn.transformations.10', 'order of transformations')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $g(x) = -2(x + 3)^2 + 5$',
          items: [
            {
              title: 'Name the parent function and its key points.',
              body: 'Pick the vertex or starting point and one more point.',
              state: '$f(x) = x^2$: $(0, 0)$ and $(1, 1)$',
            },
            {
              title: 'Read a, b, h and k.',
              body: 'Write the inside as $b(x - h)$; a plus sign inside means $h$ is negative.',
              state: '$a = -2$, $b = 1$, $h = -3$, $k = 5$',
            },
            {
              title: 'Apply the inside changes: horizontal.',
              body: `Divide $x$-coordinates by $b$, then add $h$ (${link('fn.horizontal-translation', 'horizontal translation')}).`,
              state: 'shift left $3$: $(-3, 0)$, $(-2, 1)$',
            },
            {
              title: 'Apply the outside changes: vertical.',
              body: `Multiply $y$-coordinates by $a$ (${link('fn.vertical-dilation', 'vertical stretch')}, a reflection if $a < 0$), then add $k$.`,
              state: '$(-3, 5)$, $(-2, 3)$; opens downward',
            },
            {
              title: 'Check one point in the formula.',
              body: 'Substitute a mapped $x$ and compare with its mapped $y$.',
              state: '$g(-2) = -2(1)^2 + 5 = 3$ ✓',
              atomic: 'evaluate-function',
            },
          ],
        },
        examples: [
          {
            title: 'a shifted square root',
            badge: 'shifts',
            lines: [
              { math: '$g(x) = \\sqrt{x - 2} + 1$', why: 'parent $\\sqrt{x}$, start $(0, 0)$' },
              { math: '$(0, 0) \\to (2, 1)$, $(4, 2) \\to (6, 3)$', why: 'right $2$, up $1$' },
              { math: 'domain $[2, \\infty)$, range $[1, \\infty)$', why: 'starting point moved', answer: true },
            ],
          },
          {
            title: 'a reflected absolute value',
            badge: 'reflection',
            lines: [
              { math: '$g(x) = -|x + 1| + 4$', why: '$a = -1$, $h = -1$, $k = 4$' },
              { math: '$(0, 0) \\to (-1, 4)$, $(1, 1) \\to (0, 3)$', why: 'left $1$, flip, up $4$' },
              { math: 'V opening down, vertex $(-1, 4)$, range $(-\\infty, 4]$', why: '', answer: true },
            ],
          },
          {
            title: 'a horizontal compression',
            badge: 'factor first',
            lines: [
              { math: '$g(x) = (2x - 6)^2 = \\big(2(x - 3)\\big)^2$', why: 'factor out $b = 2$' },
              { math: '$(0, 0) \\to (3, 0)$, $(1, 1) \\to (3.5, 1)$', why: '$x \\to \\frac{x}{2} + 3$' },
              { math: 'vertex $(3, 0)$; check $g(3.5) = 1^2 = 1$', why: 'narrower parabola', answer: true },
            ],
          },
        ],
        examplesAfter: 'Drag $a$, $b$, $h$ and $k$ and watch the parent graph move in the [transformations visualizer](!/functions/visual-tools/transformations).',
        visual: {
          caption:
            'Numbers outside the parent act on outputs, so they move the graph up and down and stretch it vertically, in the direction you expect. Numbers inside act on inputs before the parent sees them, so they work backwards: $f(x - 3)$ needs an input $3$ larger to produce the same output, which shifts the graph right, and $f(2x)$ reaches each output at half the input, which squeezes the graph toward the $y$-axis.',
        },
        pitfalls: [
          {
            title: 'Shifting the wrong way',
            wrong: '$(x - 3)^2$ is $x^2$ moved left $3$',
            right: '$(x - 3)^2$ is $x^2$ moved right $3$; $x - h$ with $h = 3$',
          },
          {
            title: 'Reading the shift before factoring',
            wrong: '$(2x - 6)^2$ is shifted right $6$, vertex $(6, 0)$',
            right: '$2x - 6 = 2(x - 3)$: shift right $3$, vertex $(3, 0)$; $g(6) = 36$, not $0$',
          },
          {
            title: 'Copying the vertex sign into the bracket',
            wrong: 'vertex $(3, -2)$: $y = -2(x + 3)^2 - 2$',
            right: '$y = -2(x - 3)^2 - 2$; the bracket holds $x - h$',
          },
          {
            title: 'Stretching instead of compressing',
            wrong: '$f(2x)$ stretches the graph horizontally by $2$',
            right: '$f(2x)$ compresses it by $2$: $x$-coordinates are halved',
            note: `See ${link('fn.horizontal-dilation', 'horizontal dilation')}.`,
          },
        ],
        related: ['find-range', 'even-odd-test', 'identify-function-family'],
        builtOn: [
          { label: 'General transformation', url: ruleUrl('fn.general-transformation') },
          { label: 'Horizontal translation', url: ruleUrl('fn.horizontal-translation') },
          { label: 'Vertical dilation', url: ruleUrl('fn.vertical-dilation') },
          { label: 'Order of transformations (lesson)', url: ruleUrl('lesson.fn.transformations.10') },
        ],
      },
    },
    {
      id: 'piecewise-functions',
      slug: 'piecewise-functions',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="72" y2="40" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="10" x2="40" y2="58" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 11.0 L8.4 11.2 L8.8 11.5 L9.2 11.8 L9.6 12.1 L10.0 12.4 L10.4 12.7 L10.8 13.0 L11.2 13.3 L11.6 13.6 L12.0 13.8 L12.4 14.1 L12.8 14.4 L13.2 14.7 L13.6 15.0 L14.0 15.3 L14.4 15.6 L14.8 15.9 L15.2 16.1 L15.6 16.4 L16.0 16.7 L16.4 17.0 L16.8 17.3 L17.2 17.6 L17.6 17.9 L18.0 18.2 L18.4 18.4 L18.8 18.7 L19.2 19.0 L19.6 19.3 L20.0 19.6 L20.4 19.9 L20.8 20.2 L21.2 20.5 L21.6 20.8 L22.0 21.0 L22.4 21.3 L22.8 21.6 L23.2 21.9 L23.6 22.2 L24.0 22.5 L24.4 22.8 L24.8 23.1 L25.2 23.3 L25.6 23.6 L26.0 23.9 L26.4 24.2 L26.8 24.5 L27.2 24.8 L27.6 25.1 L28.0 25.4 L28.4 25.6 L28.8 25.9 L29.2 26.2 L29.6 26.5 L30.0 26.8 L30.4 27.1 L30.8 27.4 L31.2 27.7 L31.6 28.0 L32.0 28.2 L32.4 28.5 L32.8 28.8 L33.2 29.1 L33.6 29.4 L34.0 29.7 L34.4 30.0 L34.8 30.3 L35.2 30.5 L35.6 30.8 L36.0 31.1 L36.4 31.4 L36.8 31.7 L37.2 32.0 L37.6 32.3 L38.0 32.6 L38.4 32.8 L38.8 33.1 L39.2 33.4 L39.6 33.7 L40.0 34.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M40.0 29.2 L40.3 29.2 L40.6 29.2 L40.9 29.2 L41.2 29.2 L41.5 29.1 L41.8 29.1 L42.1 29.1 L42.3 29.0 L42.6 29.0 L42.9 28.9 L43.2 28.8 L43.5 28.8 L43.8 28.7 L44.1 28.6 L44.4 28.5 L44.7 28.5 L45.0 28.4 L45.3 28.3 L45.6 28.2 L45.9 28.0 L46.2 27.9 L46.5 27.8 L46.7 27.7 L47.0 27.5 L47.3 27.4 L47.6 27.2 L47.9 27.1 L48.2 26.9 L48.5 26.8 L48.8 26.6 L49.1 26.4 L49.4 26.2 L49.7 26.0 L50.0 25.8 L50.3 25.6 L50.6 25.4 L50.9 25.2 L51.1 25.0 L51.4 24.8 L51.7 24.6 L52.0 24.3 L52.3 24.1 L52.6 23.8 L52.9 23.6 L53.2 23.3 L53.5 23.1 L53.8 22.8 L54.1 22.5 L54.4 22.2 L54.7 21.9 L55.0 21.6 L55.3 21.3 L55.5 21.0 L55.8 20.7 L56.1 20.4 L56.4 20.1 L56.7 19.8 L57.0 19.4 L57.3 19.1 L57.6 18.7 L57.9 18.4 L58.2 18.0 L58.5 17.7 L58.8 17.3 L59.1 16.9 L59.4 16.6 L59.7 16.2 L59.9 15.8 L60.2 15.4 L60.5 15.0 L60.8 14.6 L61.1 14.1 L61.4 13.7 L61.7 13.3 L62.0 12.9 L62.3 12.4 L62.6 12.0 L62.9 11.5 L63.2 11.1 L63.5 10.6" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="74" font-family="Georgia,serif" font-size="6.6" fill="#185FA5" text-anchor="middle">pick the right piece</text></svg>`,
      name: 'How to evaluate and graph a piecewise function',
      description: 'Let the input pick the piece, find both values at each boundary, and draw each piece only on its interval.',
      uses: ['conditions', 'open and solid dots', 'continuity'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Evaluate and Graph a Piecewise Function | Learn Math Class',
        description: 'Evaluate and graph a piecewise function: pick the piece from the condition, find both values at each boundary, use open and solid dots. Examples and mistakes.',
        keywords: ['how to graph a piecewise function', 'evaluate piecewise function', 'piecewise function examples', 'open and closed dots', 'continuity of a piecewise function'],
      },
      page: {
        h1: 'How to Evaluate and Graph a Piecewise Function',
        lead:
          'A piecewise function uses different formulas on different intervals. The input decides which formula applies; the graph is each formula drawn only on its own interval, with open or solid dots at the boundaries.',
        recognize:
          'The function is written with a brace and conditions: $\\begin{cases} x + 3 & x < 1 \\\\ 2x - 1 & x \\geq 1 \\end{cases}$. Also absolute values such as $|2x - 4|$ and step functions such as tax brackets or postage rates. Typical tasks: values at given inputs, the graph, continuity at a boundary, the range. Test: does the rule change at a certain value of $x$?',
        recognizeNote: `Piecewise functions are defined in the ${link('lesson.fn.piecewise', 'piecewise functions lesson')}.`,
        steps: {
          traceLabel: 'On $f(x) = x + 3$ for $x < 1$, $f(x) = 2x - 1$ for $x \\geq 1$',
          items: [
            {
              title: 'List each piece with its interval.',
              body: 'Write the intervals in interval notation and check that they do not overlap.',
              state: '$x + 3$ on $(-\\infty, 1)$; $2x - 1$ on $[1, \\infty)$',
            },
            {
              title: 'Evaluate: let the input pick the piece.',
              body: 'Find the condition the input satisfies, then use only that formula.',
              state: '$f(-2) = 1$, $f(1) = 1$, $f(3) = 5$',
              atomic: 'evaluate-function',
            },
            {
              title: 'Find both values at each boundary.',
              body: 'Put the boundary into each neighboring formula. The piece whose condition includes it gets a solid dot; the other gets an open dot.',
              state: 'left: $1 + 3 = 4$ (open); right: $2(1) - 1 = 1$ (solid)',
            },
            {
              title: 'Draw each piece only on its interval.',
              body: 'Graph each formula as usual and erase everything outside its interval.',
              state: 'slope $1$ up to $(1, 4)$; slope $2$ from $(1, 1)$',
            },
            {
              title: 'Read off continuity, domain and range.',
              body: `Equal boundary values mean the pieces join (${link('lesson.fn.piecewise.7', 'continuity')}); the range is the union of the pieces' ranges.`,
              state: 'jump at $x = 1$; domain $\\mathbb{R}$; range $(-\\infty, 4) \\cup [1, \\infty) = \\mathbb{R}$',
            },
          ],
        },
        examples: [
          {
            title: 'evaluating at three inputs',
            badge: 'lookup first',
            lines: [
              { math: '$f(x) = 3x + 2$ for $x < 1$, $x^2 - 1$ for $x \\geq 1$', why: '' },
              { math: '$f(-2) = 3(-2) + 2 = -4$', why: '$-2 < 1$: first piece' },
              { math: '$f(1) = 1 - 1 = 0$, $f(4) = 16 - 1 = 15$', why: '$x \\geq 1$: second piece', answer: true },
            ],
          },
          {
            title: 'an absolute value as two pieces',
            badge: 'rewrite',
            lines: [
              { math: '$|2x - 4|$: $2x - 4 \\geq 0 \\iff x \\geq 2$', why: 'where the inside changes sign' },
              { math: '$2x - 4$ for $x \\geq 2$, $4 - 2x$ for $x < 2$', why: 'negate the inside when negative' },
              { math: 'check: $x = 0$ gives $4$, $x = 5$ gives $6$ ✓', why: 'matches $|{-4}|$ and $|6|$', answer: true },
            ],
          },
          {
            title: 'choosing a constant for continuity',
            badge: 'continuity',
            lines: [
              { math: '$f(x) = x^2$ for $x < 2$, $kx - 2$ for $x \\geq 2$', why: '' },
              { math: '$2^2 = 2k - 2$', why: 'both pieces meet at $x = 2$' },
              { math: '$k = 3$', why: 'solve the linear equation', answer: true },
            ],
          },
        ],
        examplesAfter: 'Build pieces and move the boundaries in the [piecewise function visualizer](!/functions/visual-tools/piecewise).',
        visual: {
          caption:
            'A piecewise graph is a set of ordinary graphs cut with scissors along vertical lines at the boundaries. Each formula keeps only the strip of the plane that its condition allows. At a cut, exactly one piece owns the boundary point, which gets the solid dot, so every vertical line still meets the graph once. If the two cut edges land at the same height, the pieces join and the function is continuous there.',
        },
        pitfalls: [
          {
            title: 'Using the wrong piece at the boundary',
            wrong: '$f(1) = 3(1) + 2 = 5$ for the pieces $x < 1$ and $x \\geq 1$',
            right: '$1 \\geq 1$ picks the second piece: $f(1) = 1^2 - 1 = 0$',
          },
          {
            title: 'Forgetting the endpoint markers',
            wrong: 'both lines drawn up to $x = 1$ with no dots',
            right: 'open dot at $(1, 4)$, solid dot at $(1, 1)$, so $f(1) = 1$',
          },
          {
            title: 'Overlapping conditions',
            wrong: '$x + 3$ for $x \\leq 1$, $2x - 1$ for $x \\geq 1$',
            right: 'use $x < 1$ and $x \\geq 1$; otherwise $f(1)$ has two values',
          },
          {
            title: 'Dropping the sign on the negative piece',
            wrong: '$|2x - 4| = 2x + 4$ for $x < 2$',
            right: '$|2x - 4| = -(2x - 4) = 4 - 2x$ for $x < 2$',
            note: `See ${link('lesson.fn.piecewise.8', 'absolute value as piecewise')}.`,
          },
        ],
        related: ['find-range', 'find-domain', 'identify-function-family'],
        builtOn: [
          { label: 'Evaluating piecewise functions (lesson)', url: ruleUrl('lesson.fn.piecewise.3') },
          { label: 'Graphing piecewise functions (lesson)', url: ruleUrl('lesson.fn.piecewise.4') },
          { label: 'Continuity of piecewise functions (lesson)', url: ruleUrl('lesson.fn.piecewise.7') },
        ],
      },
    },
    {
      id: 'even-odd-test',
      slug: 'even-odd-test',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="6" y1="38" x2="36" y2="38" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="21" y1="10" x2="21" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M6.0 10.5 L6.4 12.0 L6.8 13.4 L7.1 14.8 L7.5 16.2 L7.9 17.5 L8.2 18.8 L8.6 20.1 L9.0 21.3 L9.4 22.5 L9.8 23.6 L10.1 24.7 L10.5 25.8 L10.9 26.8 L11.2 27.8 L11.6 28.8 L12.0 29.7 L12.4 30.6 L12.8 31.4 L13.1 32.2 L13.5 33.0 L13.9 33.7 L14.2 34.4 L14.6 35.1 L15.0 35.7 L15.4 36.3 L15.8 36.8 L16.1 37.3 L16.5 37.8 L16.9 38.2 L17.2 38.6 L17.6 39.0 L18.0 39.3 L18.4 39.6 L18.8 39.8 L19.1 40.0 L19.5 40.2 L19.9 40.3 L20.2 40.4 L20.6 40.5 L21.0 40.5 L21.4 40.5 L21.8 40.4 L22.1 40.3 L22.5 40.2 L22.9 40.0 L23.3 39.8 L23.6 39.6 L24.0 39.3 L24.4 39.0 L24.8 38.6 L25.1 38.2 L25.5 37.8 L25.9 37.3 L26.2 36.8 L26.6 36.3 L27.0 35.7 L27.4 35.1 L27.8 34.4 L28.1 33.7 L28.5 33.0 L28.9 32.2 L29.2 31.4 L29.6 30.6 L30.0 29.7 L30.4 28.8 L30.8 27.8 L31.1 26.8 L31.5 25.8 L31.9 24.7 L32.2 23.6 L32.6 22.5 L33.0 21.3 L33.4 20.1 L33.8 18.8 L34.1 17.5 L34.5 16.2 L34.9 14.8 L35.2 13.4 L35.6 12.0 L36.0 10.5" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="21" y="56" font-family="Georgia,serif" font-size="5.5" fill="#185FA5" text-anchor="middle" font-style="italic">f(&#8722;x) = f(x)</text><rect x="42" y="8" width="34" height="40" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><line x1="44" y1="27" x2="74" y2="27" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="59" y1="10" x2="59" y2="44" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M44.0 44.9 L44.4 43.6 L44.8 42.4 L45.1 41.2 L45.5 40.1 L45.9 39.0 L46.2 38.0 L46.6 37.1 L47.0 36.2 L47.4 35.4 L47.8 34.6 L48.1 33.8 L48.5 33.2 L48.9 32.5 L49.2 31.9 L49.6 31.4 L50.0 30.9 L50.4 30.4 L50.8 30.0 L51.1 29.6 L51.5 29.2 L51.9 28.9 L52.2 28.6 L52.6 28.4 L53.0 28.1 L53.4 27.9 L53.8 27.8 L54.1 27.6 L54.5 27.5 L54.9 27.4 L55.2 27.3 L55.6 27.2 L56.0 27.1 L56.4 27.1 L56.8 27.1 L57.1 27.0 L57.5 27.0 L57.9 27.0 L58.2 27.0 L58.6 27.0 L59.0 27.0 L59.4 27.0 L59.8 27.0 L60.1 27.0 L60.5 27.0 L60.9 27.0 L61.2 26.9 L61.6 26.9 L62.0 26.9 L62.4 26.8 L62.8 26.7 L63.1 26.6 L63.5 26.5 L63.9 26.4 L64.2 26.2 L64.6 26.1 L65.0 25.9 L65.4 25.6 L65.8 25.4 L66.1 25.1 L66.5 24.8 L66.9 24.4 L67.2 24.0 L67.6 23.6 L68.0 23.1 L68.4 22.6 L68.8 22.1 L69.1 21.5 L69.5 20.8 L69.9 20.2 L70.2 19.4 L70.6 18.6 L71.0 17.8 L71.4 16.9 L71.8 16.0 L72.1 15.0 L72.5 13.9 L72.9 12.8 L73.2 11.6 L73.6 10.4 L74.0 9.1" fill="none" stroke="#854F0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="59" y="56" font-family="Georgia,serif" font-size="5.5" fill="#854F0B" text-anchor="middle" font-style="italic">f(&#8722;x) = &#8722;f(x)</text><text x="40" y="72" font-family="Georgia,serif" font-size="6.5" fill="#185FA5" text-anchor="middle">even, odd or neither</text></svg>`,
      name: 'How to tell if a function is even, odd or neither',
      description: 'Check that the domain is symmetric, simplify $f(-x)$, and compare it with $f(x)$ and $-f(x)$.',
      uses: ['f(-x)', 'symmetry', 'domain'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Tell if a Function Is Even, Odd or Neither | Learn Math Class',
        description: 'Tell if a function is even, odd or neither: check the domain is symmetric, simplify f(-x), compare with f(x) and -f(x). Polynomial and rational examples.',
        keywords: ['even or odd function', 'how to tell if a function is even or odd', 'f(-x) test', 'even odd neither examples', 'symmetry of a function'],
      },
      page: {
        h1: 'How to Tell if a Function Is Even, Odd or Neither',
        lead:
          'An even function gives the same output at $x$ and $-x$; an odd function gives opposite outputs. You decide by replacing $x$ with $-x$ and comparing the result with $f(x)$ and $-f(x)$.',
        recognize:
          'The question asks "even, odd or neither?", "symmetric about the $y$-axis or the origin?", or you want to halve the work of graphing. Typical forms: polynomials $x^4 - 3x^2 + 2$, $x^3 - 4x$, $x^2 + x$, and quotients such as $\\frac{x}{x^2 + 1}$. Test: is the domain symmetric about $0$? If not, the answer is neither.',
        recognizeNote: `Even and odd functions are defined in the ${link('lesson.fn.properties.1', 'properties of functions lesson')}.`,
        methods: [
          {
            name: 'Algebraic test',
            tag: 'proof',
            preferred: true,
            formula: 'f(-x) = f(x) \\;\\text{(even)}, \\qquad f(-x) = -f(x) \\;\\text{(odd)}',
            body: `Simplify $f(-x)$ and compare (${link('fn.even-function-test', 'even test')}, ${link('fn.odd-function-test', 'odd test')}).`,
          },
          {
            name: 'Graph symmetry',
            tag: 'graph',
            formula: '(x, y) \\in f \\Rightarrow (-x, y) \\text{ or } (-x, -y) \\in f',
            body: `A mirror in the $y$-axis means even; a half turn about the origin means odd (${link('lesson.fn.properties.2', 'symmetry')}).`,
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = x^3 - 4x$',
          items: [
            {
              title: 'Check that the domain is symmetric.',
              body: 'Whenever $x$ is in the domain, $-x$ must be too.',
              state: '$\\mathbb{R}$: symmetric ✓',
            },
            {
              title: 'Substitute -x for x.',
              body: 'Put $(-x)$ in brackets everywhere $x$ appears.',
              state: '$f(-x) = (-x)^3 - 4(-x)$',
              atomic: 'evaluate-function',
            },
            {
              title: 'Simplify.',
              body: 'Even powers of $-x$ lose the sign; odd powers keep it.',
              state: '$f(-x) = -x^3 + 4x$',
            },
            {
              title: 'Compare with f(x) and -f(x).',
              body: 'Write out $-f(x)$ in full before comparing.',
              state: '$-f(x) = -x^3 + 4x = f(-x)$',
            },
            {
              title: 'State the symmetry.',
              body: 'Even: mirror image in the $y$-axis. Odd: symmetric about the origin. Neither: no such symmetry.',
              state: 'odd: symmetric about the origin',
            },
          ],
        },
        examples: [
          {
            title: 'only even powers',
            badge: 'even',
            lines: [
              { math: '$f(x) = x^4 - 3x^2 + 2$', why: '' },
              { math: '$f(-x) = (-x)^4 - 3(-x)^2 + 2 = x^4 - 3x^2 + 2$', why: 'even powers lose the sign' },
              { math: '$f(-x) = f(x)$: even', why: 'mirror in the $y$-axis', answer: true },
            ],
          },
          {
            title: 'mixed powers',
            badge: 'neither',
            lines: [
              { math: '$f(x) = x^2 + x$, $f(-x) = x^2 - x$', why: 'simplify' },
              { math: '$f(x) = x^2 + x$, $-f(x) = -x^2 - x$', why: 'both candidates' },
              { math: 'neither: $f(2) = 6$, $f(-2) = 2$', why: 'matches neither one', answer: true },
            ],
          },
          {
            title: 'a quotient',
            badge: 'odd',
            lines: [
              { math: '$f(x) = \\dfrac{x}{x^2 + 1}$, domain $\\mathbb{R}$', why: 'symmetric domain' },
              { math: '$f(-x) = \\dfrac{-x}{(-x)^2 + 1} = -\\dfrac{x}{x^2 + 1}$', why: 'odd top, even bottom' },
              { math: '$f(-x) = -f(x)$: odd', why: '', answer: true },
            ],
          },
        ],
        examplesAfter: 'Compare a curve with its two mirror images in the [symmetry visualizer](!/functions/visual-tools/symmetry).',
        visual: {
          caption:
            'Replacing $x$ by $-x$ reflects the graph in the $y$-axis. If the reflected graph lands on itself, the function is even. If it lands on the graph flipped upside down, which is the same as $-f(x)$, the function is odd. For polynomials this comes down to the powers: $(-x)^n$ equals $x^n$ for even $n$ and $-x^n$ for odd $n$, and a constant behaves like an even power.',
        },
        pitfalls: [
          {
            title: 'Judging by the exponents alone',
            wrong: '$f(x) = x^3 + 1$ is odd because $3$ is odd',
            right: '$f(-x) = -x^3 + 1$, $-f(x) = -x^3 - 1$: neither',
            note: 'The constant counts as an even power.',
          },
          {
            title: 'Ignoring the domain',
            wrong: '$f(x) = x^2$ on $[-1, 3]$ is even',
            right: '$f(3)$ exists but $f(-3)$ does not: neither',
          },
          {
            title: 'Testing a single point',
            wrong: '$f(x) = x^3 - x$: $f(-1) = f(1) = 0$, so $f$ is even',
            right: '$f(-2) = -6$ and $f(2) = 6$: the function is odd',
          },
        ],
        related: ['analyze-function', 'graph-transformations'],
        builtOn: [
          { label: 'Even function test', url: ruleUrl('fn.even-function-test') },
          { label: 'Odd function test', url: ruleUrl('fn.odd-function-test') },
          { label: 'Even and odd functions (lesson)', url: ruleUrl('lesson.fn.properties.1') },
        ],
      },
    },
    {
      id: 'find-intercepts',
      slug: 'find-intercepts',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="72" y2="40" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 12.0 L8.8 13.8 L9.6 15.5 L10.4 17.2 L11.2 18.8 L12.0 20.4 L12.8 22.0 L13.6 23.5 L14.4 25.0 L15.2 26.4 L16.0 27.8 L16.8 29.1 L17.6 30.4 L18.4 31.6 L19.2 32.8 L20.0 33.9 L20.8 35.0 L21.6 36.1 L22.4 37.1 L23.2 38.1 L24.0 39.0 L24.8 39.9 L25.6 40.7 L26.4 41.5 L27.2 42.2 L28.0 42.9 L28.8 43.6 L29.6 44.2 L30.4 44.8 L31.2 45.3 L32.0 45.8 L32.8 46.2 L33.6 46.6 L34.4 46.9 L35.2 47.2 L36.0 47.4 L36.8 47.6 L37.6 47.8 L38.4 47.9 L39.2 48.0 L40.0 48.0 L40.8 48.0 L41.6 47.9 L42.4 47.8 L43.2 47.6 L44.0 47.4 L44.8 47.2 L45.6 46.9 L46.4 46.6 L47.2 46.2 L48.0 45.8 L48.8 45.3 L49.6 44.8 L50.4 44.2 L51.2 43.6 L52.0 42.9 L52.8 42.2 L53.6 41.5 L54.4 40.7 L55.2 39.9 L56.0 39.0 L56.8 38.1 L57.6 37.1 L58.4 36.1 L59.2 35.0 L60.0 33.9 L60.8 32.8 L61.6 31.6 L62.4 30.4 L63.2 29.1 L64.0 27.8 L64.8 26.4 L65.6 25.0 L66.4 23.5 L67.2 22.0 L68.0 20.4 L68.8 18.8 L69.6 17.2 L70.4 15.5 L71.2 13.8 L72.0 12.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18.6" cy="40" r="2.4" fill="#854F0B"/><circle cx="61.4" cy="40" r="2.4" fill="#854F0B"/><circle cx="40" cy="48.0" r="2.4" fill="#27500A"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.8" fill="#185FA5" text-anchor="middle">set x = 0, set y = 0</text></svg>`,
      name: 'How to find the intercepts of a function',
      description: 'Evaluate $f(0)$ for the $y$-intercept; solve $f(x) = 0$ for the $x$-intercepts and keep the solutions in the domain.',
      uses: ['f(0)', 'zeros', 'factoring', 'domain check'],
      level: 'composite',
      tag: 'Composite',
      meta: '4 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Find the Intercepts of a Function | Learn Math Class',
        description: 'Find the x- and y-intercepts of a function: evaluate f(0), solve f(x) = 0, keep only solutions in the domain. Linear, radical and rational examples, mistakes.',
        keywords: ['how to find intercepts', 'x-intercept and y-intercept', 'zeros of a function', 'find x intercepts', 'y intercept f(0)'],
      },
      page: {
        h1: 'How to Find the Intercepts of a Function',
        lead:
          'Intercepts are the points where the graph meets the axes. The $y$-intercept comes from one evaluation, $f(0)$; the $x$-intercepts come from solving $f(x) = 0$.',
        recognize:
          'The question asks for intercepts, zeros, roots, or where the graph crosses an axis. Typical forms: a line $2x - 6$, a quadratic $x^2 - 2x - 8$, a shifted root $\\sqrt{x + 4} - 1$, a rational $\\frac{x^2 - 4}{x - 2}$. Test: you need points on an axis, so one coordinate is $0$. Decide which one.',
        recognizeNote: `Intercepts are defined in the lesson section ${link('lesson.fn.graphs.6', 'Intercepts')}.`,
        steps: {
          traceLabel: 'On $f(x) = x^2 - 2x - 8$',
          items: [
            {
              title: 'Find the y-intercept: evaluate f(0).',
              body: 'If $0$ is not in the domain, there is no $y$-intercept.',
              state: '$f(0) = -8$: point $(0, -8)$',
              atomic: 'evaluate-function',
            },
            {
              title: 'Set f(x) = 0 for the x-intercepts.',
              body: `The $x$-intercepts are the ${link('lesson.fn.properties.16', 'zeros')} of the function.`,
              state: '$x^2 - 2x - 8 = 0$',
            },
            {
              title: 'Solve the equation.',
              body: `Factor when you can (${link('lesson.equations.quadratic.factoring', 'quadratics by factoring')}); otherwise use the [quadratic formula](!/algebra/equations/methods/quadratic-formula) or isolate the root or log.`,
              state: '$(x - 4)(x + 2) = 0 \\Rightarrow x = 4,\\ x = -2$',
            },
            {
              title: 'Keep the solutions in the domain and write points.',
              body: 'Reject any solution the original formula does not accept.',
              state: '$(4, 0)$ and $(-2, 0)$',
            },
          ],
        },
        examples: [
          {
            title: 'a line',
            badge: 'linear',
            lines: [
              { math: '$f(x) = 2x - 6$: $f(0) = -6$', why: '$y$-intercept $(0, -6)$' },
              { math: '$2x - 6 = 0 \\Rightarrow x = 3$', why: 'set the output to zero' },
              { math: '$(0, -6)$ and $(3, 0)$', why: '', answer: true },
            ],
          },
          {
            title: 'a shifted square root',
            badge: 'radical',
            lines: [
              { math: '$f(x) = \\sqrt{x + 4} - 1$: $f(0) = 2 - 1 = 1$', why: '$y$-intercept $(0, 1)$' },
              { math: '$\\sqrt{x + 4} = 1 \\Rightarrow x + 4 = 1$', why: 'isolate the root, square' },
              { math: '$x = -3$, in $[-4, \\infty)$ ✓', why: 'check the domain' },
              { math: '$(0, 1)$ and $(-3, 0)$', why: '', answer: true },
            ],
          },
          {
            title: 'a rational function with a hole',
            badge: 'domain check',
            lines: [
              { math: '$f(x) = \\dfrac{x^2 - 4}{x - 2}$: $f(0) = \\frac{-4}{-2} = 2$', why: '$y$-intercept $(0, 2)$' },
              { math: '$x^2 - 4 = 0 \\Rightarrow x = \\pm 2$', why: 'numerator zero' },
              { math: '$x = 2$ is not in the domain', why: 'denominator zero there' },
              { math: '$(0, 2)$ and $(-2, 0)$ only', why: 'a hole sits at $x = 2$', answer: true },
            ],
          },
        ],
        visual: {
          caption:
            'Every point on the $y$-axis has $x = 0$, and every point on the $x$-axis has $y = 0$. So an intercept question always fixes one coordinate at zero and asks for the other. Fixing $x = 0$ gives a single evaluation, so there is [at most one $y$-intercept](!/functions/graphs#at-most-one-y-intercept). Fixing $y = 0$ gives an equation, which can have no solution, one, or many, so a graph can cross the $x$-axis any number of times.',
        },
        pitfalls: [
          {
            title: 'Setting the wrong variable to zero',
            wrong: '$f(x) = 2x - 6$: put $x = 0$ to get the $x$-intercept $-6$',
            right: '$x = 0$ gives the $y$-intercept $(0, -6)$; solve $2x - 6 = 0$ for $(3, 0)$',
          },
          {
            title: 'Dividing by x and losing a zero',
            wrong: '$x^2 - 3x = 0 \\Rightarrow x = 3$',
            right: '$x(x - 3) = 0 \\Rightarrow x = 0$ or $x = 3$',
          },
          {
            title: 'Keeping a zero outside the domain',
            wrong: '$\\frac{x^2 - 4}{x - 2}$ has $x$-intercepts $(2, 0)$ and $(-2, 0)$',
            right: '$x = 2$ is excluded; only $(-2, 0)$',
          },
        ],
        related: ['analyze-function', 'find-domain', 'identify-function-family'],
        builtOn: [
          { label: 'Intercepts (lesson)', url: ruleUrl('lesson.fn.graphs.6') },
          { label: 'Zeros and roots (lesson)', url: ruleUrl('lesson.fn.properties.16') },
          { label: 'Quadratics by factoring (lesson)', url: ruleUrl('lesson.equations.quadratic.factoring') },
        ],
        facts: [
          { label: 'At most one y-intercept', url: '/functions/graphs#at-most-one-y-intercept' },
        ],
      },
    },
    {
      id: 'find-asymptotes',
      slug: 'find-asymptotes',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="8" y1="22" x2="72" y2="22" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><line x1="52" y1="8" x2="52" y2="56" stroke="#854F0B" stroke-width="0.9" stroke-dasharray="2,1.5" stroke-linecap="round"/><path d="M8.0 25.7 L8.8 25.7 L9.6 25.7 L10.4 25.7 L11.2 25.8 L12.0 25.8 L12.8 25.9 L13.6 25.9 L14.4 25.9 L15.2 26.0 L16.0 26.0 L16.8 26.1 L17.6 26.1 L18.4 26.2 L19.2 26.2 L20.0 26.3 L20.8 26.3 L21.6 26.4 L22.4 26.5 L23.2 26.5 L24.0 26.6 L24.8 26.7 L25.6 26.8 L26.4 26.8 L27.2 26.9 L28.0 27.0 L28.8 27.1 L29.6 27.2 L30.4 27.4 L31.2 27.5 L32.0 27.6 L32.8 27.8 L33.6 28.0 L34.4 28.1 L35.2 28.3 L36.0 28.5 L36.8 28.8 L37.6 29.1 L38.4 29.3 L39.2 29.7 L40.0 30.1 L40.8 30.5 L41.6 31.0 L42.4 31.6 L43.2 32.3 L44.0 33.1 L44.8 34.1 L45.6 35.4 L46.4 37.0 L47.2 39.2 L48.0 42.2 L48.8 46.7 L49.6 54.3 L50.4 60.0" fill="none" stroke="#185FA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M54.4 4.0 L55.2 4.0 L56.0 5.8 L56.8 8.8 L57.6 11.0 L58.4 12.6 L59.2 13.9 L60.0 14.9 L60.8 15.7 L61.6 16.4 L62.4 17.0 L63.2 17.5 L64.0 17.9 L64.8 18.3 L65.6 18.7 L66.4 18.9 L67.2 19.2 L68.0 19.5 L68.8 19.7 L69.6 19.9 L70.4 20.0 L71.2 20.2 L72.0 20.4" fill="none" stroke="#185FA5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="6.4" fill="#185FA5" text-anchor="middle">vertical, horizontal, slant</text></svg>`,
      name: 'How to find the asymptotes of a function',
      description: 'Factor and cancel to find holes, set the remaining denominator to zero, and compare degrees for the horizontal or slant asymptote.',
      uses: ['factoring', 'holes', 'degree comparison', 'long division'],
      level: 'composite',
      tag: 'Composite',
      meta: '5 steps · 3 examples',
      category: 'composite',
      indexed: false,
      seo: {
        title: 'How to Find the Asymptotes of a Function | Learn Math Class',
        description: 'Find vertical, horizontal and slant asymptotes: factor, cancel to find holes, set the denominator to zero, compare degrees. Rational examples and mistakes.',
        keywords: ['how to find asymptotes', 'vertical and horizontal asymptotes', 'slant asymptote', 'asymptotes of rational functions', 'holes vs vertical asymptotes'],
      },
      page: {
        h1: 'How to Find the Asymptotes of a Function',
        lead:
          'An asymptote is a line the graph approaches without settling on it. For a rational function, vertical asymptotes come from the zeros of the reduced denominator and the horizontal or slant one from comparing degrees.',
        recognize:
          'The question asks for asymptotes, holes, behavior near an excluded value, or behavior as $x \\to \\pm\\infty$. Typical forms: rational functions $\\frac{3x}{x + 4}$, $\\frac{x + 1}{x^2 - 9}$, $\\frac{x^2 + 3x + 1}{x + 1}$, and also exponentials $2^x - 3$ and logarithms $\\ln(x - 2)$. Test: is there an $x$ in a denominator, an exponent or a log?',
        recognizeNote: `Asymptotes are defined in the lesson section ${link('lesson.fn.properties.13', 'Asymptotes')}.`,
        methods: [
          {
            name: 'Rational function: factor and compare degrees',
            tag: 'usual',
            preferred: true,
            formula: 'f(x) = \\frac{P(x)}{Q(x)}: \\quad x = a \\text{ where } Q(a) = 0,\\ P(a) \\neq 0',
            body: `Vertical from the ${link('fn.vertical-asymptote-rational', 'denominator zeros')}, horizontal or slant from the degrees (${link('lesson.fn.families.8', 'rational functions')}).`,
          },
          {
            name: 'Exponential: read the shift',
            tag: 'exponential',
            formula: 'y = a\\,b^{x - h} + k \\;\\Rightarrow\\; y = k',
            body: 'The horizontal asymptote is the vertical shift; there is no vertical asymptote.',
          },
          {
            name: 'Logarithm: argument equal to zero',
            tag: 'logarithm',
            formula: 'y = \\log_b(x - h) + k \\;\\Rightarrow\\; x = h',
            body: 'The vertical asymptote is where the argument reaches $0$; there is no horizontal asymptote.',
          },
        ],
        steps: {
          traceLabel: 'On $f(x) = \\dfrac{x^2 - 1}{x^2 - 3x + 2}$',
          items: [
            {
              title: 'Factor the numerator and the denominator.',
              body: `Use the ${link('lesson.polynomials.factoring', 'factoring')} techniques for each polynomial.`,
              state: '$\\dfrac{(x - 1)(x + 1)}{(x - 1)(x - 2)}$',
            },
            {
              title: 'Cancel common factors and mark the holes.',
              body: 'A factor that cancels completely leaves a hole; find its height from the reduced formula.',
              state: 'hole at $x = 1$: $\\frac{1 + 1}{1 - 2} = -2$, point $(1, -2)$',
            },
            {
              title: 'Set the remaining denominator to zero.',
              body: 'Each zero of the reduced denominator is a vertical asymptote.',
              state: 'vertical asymptote $x = 2$',
            },
            {
              title: 'Compare the degrees.',
              body: `Equal degrees: ${link('fn.horizontal-asymptote-equal-degree', 'ratio of leading coefficients')}. Numerator lower: ${link('fn.horizontal-asymptote-numerator-lower', 'the x-axis')}.`,
              state: 'degree $2$ over degree $2$: $y = \\frac{1}{1} = 1$',
            },
            {
              title: 'Check for a slant asymptote.',
              body: 'Only when the numerator degree is exactly one more: divide and keep the linear quotient.',
              state: 'degrees are equal: no slant asymptote',
            },
          ],
        },
        examples: [
          {
            title: 'equal degrees',
            badge: 'horizontal',
            lines: [
              { math: '$f(x) = \\dfrac{3x}{x + 4}$', why: 'nothing cancels' },
              { math: '$x + 4 = 0 \\Rightarrow x = -4$', why: 'vertical asymptote' },
              { math: '$x = -4$ and $y = \\frac{3}{1} = 3$', why: 'leading coefficients', answer: true },
            ],
          },
          {
            title: 'numerator of lower degree',
            badge: 'x-axis',
            lines: [
              { math: '$f(x) = \\dfrac{x + 1}{(x - 3)(x + 3)}$', why: 'nothing cancels' },
              { math: 'vertical asymptotes $x = 3$, $x = -3$', why: 'denominator zeros' },
              { math: 'horizontal asymptote $y = 0$', why: 'degree $1 <$ degree $2$', answer: true },
            ],
          },
          {
            title: 'numerator one degree higher',
            badge: 'slant',
            lines: [
              { math: '$f(x) = \\dfrac{x^2 + 3x + 1}{x + 1}$', why: 'degree $2$ over degree $1$' },
              { math: '$f(x) = x + 2 - \\dfrac{1}{x + 1}$', why: 'long division' },
              { math: 'vertical $x = -1$, slant $y = x + 2$', why: 'the remainder term dies out', answer: true },
            ],
          },
        ],
        examplesAfter: 'For the division step, see [polynomial long division](!/algebra/polynomials/methods/polynomial-long-division). Explore the curves near their asymptotes in the [asymptotes visualizer](!/functions/visual-tools/asymptotes).',
        visual: {
          caption:
            'Near a zero of the denominator, the fraction divides by a tiny number, so the outputs blow up: that is a vertical asymptote. If the numerator is zero at the same place, the two small factors cancel and only a hole is left. Far from the origin, only the leading terms matter: $\\frac{3x}{x + 4}$ behaves like $\\frac{3x}{x} = 3$, which is why comparing degrees gives the horizontal asymptote.',
        },
        pitfalls: [
          {
            title: 'Calling a hole a vertical asymptote',
            wrong: '$\\frac{x^2 - 1}{x^2 - 3x + 2}$ has vertical asymptotes $x = 1$ and $x = 2$',
            right: '$(x - 1)$ cancels: hole at $(1, -2)$, asymptote only $x = 2$',
          },
          {
            title: 'Using leading coefficients when degrees differ',
            wrong: '$\\frac{x + 1}{x^2 - 9}$ has horizontal asymptote $y = 1$',
            right: 'numerator degree is lower: $y = 0$',
          },
          {
            title: 'Believing the graph never crosses a horizontal asymptote',
            wrong: '$\\frac{x + 1}{x^2 - 9}$ is never $0$ because $y = 0$ is its asymptote',
            right: '$f(-1) = 0$: the graph crosses $y = 0$ at $x = -1$',
          },
          {
            title: 'Forgetting the shift of an exponential',
            wrong: '$2^x - 3$ has asymptote $y = 0$',
            right: 'the graph is moved down $3$: asymptote $y = -3$',
          },
        ],
        related: ['find-domain', 'analyze-function', 'identify-function-family'],
        builtOn: [
          { label: 'Vertical asymptote of a rational function', url: ruleUrl('fn.vertical-asymptote-rational') },
          { label: 'Horizontal asymptote, equal degree', url: ruleUrl('fn.horizontal-asymptote-equal-degree') },
          { label: 'Horizontal asymptote, numerator lower', url: ruleUrl('fn.horizontal-asymptote-numerator-lower') },
          { label: 'Asymptotes (lesson)', url: ruleUrl('lesson.fn.properties.13') },
        ],
      },
    },
    {
      id: 'analyze-function',
      slug: 'analyze-function',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="32" x2="72" y2="32" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><line x1="40" y1="8" x2="40" y2="56" stroke="#9DB8D6" stroke-width="0.9" stroke-linecap="round"/><path d="M8.0 60.0 L8.8 57.8 L9.6 53.4 L10.4 49.4 L11.2 45.7 L12.0 42.2 L12.8 39.0 L13.6 36.0 L14.4 33.3 L15.2 30.8 L16.0 28.6 L16.8 26.5 L17.6 24.7 L18.4 23.1 L19.2 21.8 L20.0 20.6 L20.8 19.5 L21.6 18.7 L22.4 18.1 L23.2 17.6 L24.0 17.2 L24.8 17.0 L25.6 17.0 L26.4 17.1 L27.2 17.3 L28.0 17.6 L28.8 18.1 L29.6 18.7 L30.4 19.3 L31.2 20.0 L32.0 20.9 L32.8 21.8 L33.6 22.7 L34.4 23.8 L35.2 24.8 L36.0 26.0 L36.8 27.1 L37.6 28.3 L38.4 29.5 L39.2 30.8 L40.0 32.0 L40.8 33.2 L41.6 34.5 L42.4 35.7 L43.2 36.9 L44.0 38.0 L44.8 39.2 L45.6 40.2 L46.4 41.3 L47.2 42.2 L48.0 43.1 L48.8 44.0 L49.6 44.7 L50.4 45.3 L51.2 45.9 L52.0 46.4 L52.8 46.7 L53.6 46.9 L54.4 47.0 L55.2 47.0 L56.0 46.8 L56.8 46.4 L57.6 45.9 L58.4 45.3 L59.2 44.5 L60.0 43.4 L60.8 42.2 L61.6 40.9 L62.4 39.3 L63.2 37.5 L64.0 35.4 L64.8 33.2 L65.6 30.7 L66.4 28.0 L67.2 25.0 L68.0 21.8 L68.8 18.3 L69.6 14.6 L70.4 10.6 L71.2 6.2 L72.0 4.0" fill="none" stroke="#185FA5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="70" font-family="Georgia,serif" font-size="6" fill="#185FA5" text-anchor="middle">domain, roots, extrema, ends</text></svg>`,
      name: 'How to analyze a function',
      description: 'Work through domain, intercepts, symmetry, rise and fall, turning points, end behavior and range in a fixed order.',
      uses: ['domain', 'intercepts', 'symmetry', 'extrema', 'end behavior'],
      level: 'composite',
      tag: 'Composite',
      meta: '6 steps · 3 examples',
      category: 'composite',
      indexed: true,
      seo: {
        title: 'How to Analyze a Function | Learn Math Class',
        description: 'Analyze a function in order: domain, intercepts, symmetry, where it rises and falls, turning points, end behavior and range. Three full examples and mistakes.',
        keywords: ['how to analyze a function', 'function analysis steps', 'intervals of increase and decrease', 'end behavior of a function', 'key features of a function'],
      },
      page: {
        h1: 'How to Analyze a Function',
        lead:
          'Analyzing a function means describing its whole behavior, not one isolated fact. Go through the same checklist every time, so the features support each other and nothing is missed.',
        recognize:
          'The question asks to "describe", "analyze", "sketch" or "list the key features" of a function, or gives several questions about one graph. Typical forms: a cubic $x^3 - 3x$, a quadratic $-x^2 + 4x$, a root $\\sqrt{x + 4}$, a rational $\\frac{1}{x - 2}$. Test: more than one feature is wanted. For a single feature, use its own method page.',
        recognizeNote: `The checklist follows the lesson section ${link('lesson.fn.analyzing.1', 'Systematic Function Analysis')}.`,
        steps: {
          traceLabel: 'On $f(x) = x^3 - 3x$',
          items: [
            {
              title: 'Find the domain.',
              body: `Look for denominators, even roots and logs, as in [finding the domain](!${HUB}/find-domain).`,
              state: '$\\mathbb{R}$',
            },
            {
              title: 'Find the intercepts.',
              body: `Evaluate $f(0)$ and solve $f(x) = 0$ ([finding intercepts](!${HUB}/find-intercepts)).`,
              state: '$x(x^2 - 3) = 0$: $(0, 0)$, $(\\pm\\sqrt{3}, 0)$',
            },
            {
              title: 'Test for symmetry.',
              body: `Compare $f(-x)$ with $f(x)$ and $-f(x)$ ([even or odd](!${HUB}/even-odd-test)).`,
              state: '$f(-x) = -f(x)$: odd, symmetric about the origin',
            },
            {
              title: 'Find the turning points.',
              body: 'Read them from the graph or a table of values; with calculus, solve $f\'(x) = 0$.',
              state: '$f(-1) = 2$ local max, $f(1) = -2$ local min',
            },
            {
              title: 'Mark where it rises and falls.',
              body: `Write the intervals with $x$-values, between turning points and breaks in the domain (${link('lesson.fn.analyzing.3', 'intervals of increase and decrease')}).`,
              state: 'up on $(-\\infty, -1)$ and $(1, \\infty)$, down on $(-1, 1)$',
            },
            {
              title: 'Describe the end behavior and the range.',
              body: `Ask where $f(x)$ goes as $x \\to \\pm\\infty$ (${link('lesson.fn.analyzing.8', 'end behavior')}); the range follows.`,
              state: '$f \\to -\\infty$ on the left, $\\infty$ on the right; range $\\mathbb{R}$',
            },
          ],
        },
        examples: [
          {
            title: 'a downward parabola',
            badge: 'quadratic',
            lines: [
              { math: '$f(x) = -x^2 + 4x$, domain $\\mathbb{R}$', why: 'polynomial' },
              { math: 'intercepts $(0, 0)$ and $(4, 0)$', why: '$-x(x - 4) = 0$' },
              { math: 'vertex $(2, 4)$: maximum $4$ at $x = 2$', why: '$x = -\\frac{4}{2(-1)}$' },
              { math: 'up on $(-\\infty, 2)$, down on $(2, \\infty)$, range $(-\\infty, 4]$', why: '', answer: true },
            ],
          },
          {
            title: 'a square root',
            badge: 'radical',
            lines: [
              { math: '$f(x) = \\sqrt{x + 4}$, domain $[-4, \\infty)$', why: 'radicand $\\geq 0$' },
              { math: 'intercepts $(-4, 0)$ and $(0, 2)$', why: 'start point and $f(0)$' },
              { math: 'increasing on $[-4, \\infty)$, minimum $0$ at $x = -4$', why: 'no turning point' },
              { math: 'range $[0, \\infty)$, neither even nor odd', why: 'domain not symmetric', answer: true },
            ],
          },
          {
            title: 'a reciprocal',
            badge: 'rational',
            lines: [
              { math: '$f(x) = \\dfrac{1}{x - 2}$, domain $x \\neq 2$', why: 'denominator' },
              { math: 'no $x$-intercept; $y$-intercept $(0, -\\frac{1}{2})$', why: 'numerator never $0$' },
              { math: 'asymptotes $x = 2$, $y = 0$', why: 'denominator zero, lower degree' },
              { math: 'decreasing on $(-\\infty, 2)$ and on $(2, \\infty)$; range $y \\neq 0$', why: '', answer: true },
            ],
          },
        ],
        examplesAfter: `For the asymptote step, see [finding asymptotes](!${HUB}/find-asymptotes).`,
        visual: {
          caption:
            'Each feature narrows down what the graph can look like. The domain says where the curve exists, the intercepts pin it to the axes, symmetry lets you draw half and mirror the rest, the turning points and the rising and falling intervals give its shape, and the end behavior tells you where the arms point. Put together, these facts leave only one reasonable sketch.',
        },
        pitfalls: [
          {
            title: 'Writing intervals with y-values',
            wrong: '$x^3 - 3x$ decreases on $(-2, 2)$, between the heights of its turning points',
            right: 'intervals use $x$-values: decreasing on $(-1, 1)$',
          },
          {
            title: 'Joining intervals across a break',
            wrong: '$\\frac{1}{x - 2}$ is decreasing on $(-\\infty, 2) \\cup (2, \\infty)$',
            right: 'decreasing on each interval separately: $f(1) = -1 < f(3) = 1$',
          },
          {
            title: 'Giving the location instead of the value',
            wrong: 'the local maximum of $x^3 - 3x$ is $-1$',
            right: 'the local maximum value is $2$, reached at $x = -1$',
          },
          {
            title: 'Confusing positive with increasing',
            wrong: '$-x^2 + 4x$ is increasing on $(0, 4)$, where it is positive',
            right: 'it is positive on $(0, 4)$ but increasing only on $(-\\infty, 2)$',
            note: `See ${link('lesson.fn.analyzing.4', 'where a function is positive or negative')}.`,
          },
        ],
        related: ['find-intercepts', 'even-odd-test', 'identify-function-family'],
        builtOn: [
          { label: 'Systematic function analysis (lesson)', url: ruleUrl('lesson.fn.analyzing.1') },
          { label: 'Intervals of increase and decrease (lesson)', url: ruleUrl('lesson.fn.analyzing.3') },
          { label: 'Locating extrema (lesson)', url: ruleUrl('lesson.fn.analyzing.5') },
          { label: 'End behavior (lesson)', url: ruleUrl('lesson.fn.analyzing.8') },
        ],
      },
    },

    // ═══ III. Strategy ═════════════════════════════════════════════════
    {
      id: 'identify-function-family',
      slug: 'identify-function-family',
      hubSvg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M8.0 28.0 L8.3 27.7 L8.7 27.4 L9.0 27.2 L9.4 26.9 L9.8 26.6 L10.1 26.4 L10.5 26.1 L10.8 25.8 L11.1 25.5 L11.5 25.2 L11.9 25.0 L12.2 24.7 L12.5 24.4 L12.9 24.1 L13.2 23.9 L13.6 23.6 L14.0 23.3 L14.3 23.1 L14.6 22.8 L15.0 22.5 L15.4 22.2 L15.7 21.9 L16.0 21.7 L16.4 21.4 L16.8 21.1 L17.1 20.9 L17.5 20.6 L17.8 20.3 L18.1 20.0 L18.5 19.8 L18.9 19.5 L19.2 19.2 L19.5 18.9 L19.9 18.6 L20.2 18.4 L20.6 18.1 L21.0 17.8 L21.3 17.6 L21.6 17.3 L22.0 17.0 L22.3 16.7 L22.7 16.4 L23.0 16.2 L23.4 15.9 L23.8 15.6 L24.1 15.4 L24.4 15.1 L24.8 14.8 L25.2 14.5 L25.5 14.2 L25.8 14.0 L26.2 13.7 L26.6 13.4 L26.9 13.1 L27.2 12.9 L27.6 12.6 L27.9 12.3 L28.3 12.1 L28.7 11.8 L29.0 11.5 L29.3 11.2 L29.7 10.9 L30.1 10.7 L30.4 10.4 L30.8 10.1 L31.1 9.9 L31.4 9.6 L31.8 9.3 L32.2 9.0 L32.5 8.8 L32.8 8.5 L33.2 8.2 L33.5 7.9 L33.9 7.6 L34.2 7.4 L34.6 7.1 L35.0 6.8 L35.3 6.6 L35.7 6.3 L36.0 6.0" fill="none" stroke="#185FA5" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="22" y="33" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">linear</text><rect x="42" y="4" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 2.0 L44.4 2.0 L44.7 2.6 L45.0 3.7 L45.4 4.7 L45.8 5.7 L46.1 6.6 L46.5 7.5 L46.8 8.4 L47.1 9.3 L47.5 10.1 L47.9 10.9 L48.2 11.7 L48.5 12.5 L48.9 13.2 L49.2 13.9 L49.6 14.6 L50.0 15.2 L50.3 15.8 L50.6 16.4 L51.0 17.0 L51.4 17.5 L51.7 18.0 L52.0 18.5 L52.4 19.0 L52.8 19.4 L53.1 19.8 L53.5 20.2 L53.8 20.5 L54.1 20.8 L54.5 21.1 L54.9 21.4 L55.2 21.6 L55.5 21.8 L55.9 22.0 L56.2 22.2 L56.6 22.3 L57.0 22.4 L57.3 22.4 L57.6 22.5 L58.0 22.5 L58.3 22.5 L58.7 22.4 L59.0 22.4 L59.4 22.3 L59.8 22.2 L60.1 22.0 L60.5 21.8 L60.8 21.6 L61.2 21.4 L61.5 21.1 L61.8 20.8 L62.2 20.5 L62.5 20.2 L62.9 19.8 L63.2 19.4 L63.6 19.0 L64.0 18.5 L64.3 18.0 L64.7 17.5 L65.0 17.0 L65.3 16.4 L65.7 15.8 L66.0 15.2 L66.4 14.6 L66.8 13.9 L67.1 13.2 L67.5 12.5 L67.8 11.7 L68.2 10.9 L68.5 10.1 L68.8 9.3 L69.2 8.4 L69.5 7.5 L69.9 6.6 L70.2 5.7 L70.6 4.7 L71.0 3.7 L71.3 2.6 L71.7 2.0 L72.0 2.0" fill="none" stroke="#854F0B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="33" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">quadratic</text><rect x="6" y="40" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M8.0 55.1 L8.3 55.0 L8.7 55.0 L9.0 55.0 L9.4 55.0 L9.8 54.9 L10.1 54.9 L10.5 54.9 L10.8 54.8 L11.1 54.8 L11.5 54.8 L11.9 54.7 L12.2 54.7 L12.5 54.7 L12.9 54.6 L13.2 54.6 L13.6 54.6 L14.0 54.5 L14.3 54.5 L14.6 54.4 L15.0 54.4 L15.4 54.3 L15.7 54.3 L16.0 54.2 L16.4 54.2 L16.8 54.1 L17.1 54.1 L17.5 54.0 L17.8 53.9 L18.1 53.9 L18.5 53.8 L18.9 53.7 L19.2 53.7 L19.5 53.6 L19.9 53.5 L20.2 53.4 L20.6 53.4 L21.0 53.3 L21.3 53.2 L21.6 53.1 L22.0 53.0 L22.3 52.9 L22.7 52.8 L23.0 52.7 L23.4 52.6 L23.8 52.5 L24.1 52.4 L24.4 52.2 L24.8 52.1 L25.2 52.0 L25.5 51.9 L25.8 51.7 L26.2 51.6 L26.6 51.4 L26.9 51.3 L27.2 51.1 L27.6 51.0 L27.9 50.8 L28.3 50.6 L28.7 50.4 L29.0 50.2 L29.3 50.1 L29.7 49.9 L30.1 49.6 L30.4 49.4 L30.8 49.2 L31.1 49.0 L31.4 48.7 L31.8 48.5 L32.2 48.2 L32.5 48.0 L32.8 47.7 L33.2 47.4 L33.5 47.1 L33.9 46.8 L34.2 46.5 L34.6 46.2 L35.0 45.8 L35.3 45.5 L35.7 45.1 L36.0 44.8" fill="none" stroke="#27500A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="22" y="69" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">exponential</text><rect x="42" y="40" width="32" height="30" rx="3" fill="#ffffff" stroke="#B5D4F4" stroke-width="0.8"/><path d="M44.0 55.8 L44.4 55.8 L44.7 55.9 L45.0 56.0 L45.4 56.1 L45.8 56.1 L46.1 56.2 L46.5 56.3 L46.8 56.4 L47.1 56.5 L47.5 56.7 L47.9 56.8 L48.2 56.9 L48.5 57.1 L48.9 57.2 L49.2 57.4 L49.6 57.6 L50.0 57.8 L50.3 58.0 L50.6 58.2 L51.0 58.5 L51.4 58.8 L51.7 59.1 L52.0 59.5 L52.4 59.9 L52.8 60.3 L53.1 60.9 L53.5 61.5 L53.8 62.2 L54.1 63.0 L54.5 64.0 L54.9 65.2 L55.2 66.8 L55.5 68.0" fill="none" stroke="#0C447C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M60.5 38.0 L60.8 39.2 L61.2 40.8 L61.5 42.0 L61.8 43.0 L62.2 43.8 L62.5 44.5 L62.9 45.1 L63.2 45.7 L63.6 46.1 L64.0 46.5 L64.3 46.9 L64.7 47.2 L65.0 47.5 L65.3 47.8 L65.7 48.0 L66.0 48.2 L66.4 48.4 L66.8 48.6 L67.1 48.8 L67.5 48.9 L67.8 49.1 L68.2 49.2 L68.5 49.3 L68.8 49.5 L69.2 49.6 L69.5 49.7 L69.9 49.8 L70.2 49.9 L70.6 49.9 L71.0 50.0 L71.3 50.1 L71.7 50.2 L72.0 50.2" fill="none" stroke="#0C447C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="69" font-family="Georgia,serif" font-size="4.8" fill="#185FA5" text-anchor="middle">rational</text></svg>`,
      name: 'How to identify the family of a function',
      description: 'A decision tree from what you see in the formula to the family and the method that handles it.',
      uses: 'leads to 7 methods',
      level: 'strategy',
      tag: 'Strategy',
      meta: 'decision tree',
      category: 'strategy',
      indexed: true,
      seo: {
        title: 'How to Identify the Family of a Function (Decision Tree) | Learn Math Class',
        description: 'Identify the family of a function from its formula: pieces, x in a denominator, exponent or log, a root, a trig function, or powers only. With a decision tree.',
        keywords: ['how to identify function families', 'types of functions', 'function family decision tree', 'parent functions', 'which type of function is it'],
      },
      page: {
        h1: 'How to Identify the Family of a Function',
        lead:
          'The family of a function decides which features matter and which method to reach for. Look at where $x$ sits in the formula: in pieces, in a denominator, in an exponent, under a root, inside a trig function, or only in powers.',
        recognize:
          'You have a formula and need to know what kind of function it is before sketching, finding a range, or choosing a method. Examples: $\\frac{x + 1}{x^2 - 9}$, $3 \\cdot 2^x$, $\\sqrt{x - 2} + 1$, $\\sin 2x$, $x^3 - 3x$. Test: ignore the constants and look only at what is done to $x$.',
        recognizeNote: `The families are described in the ${link('lesson.fn.families', 'function families lesson')}.`,
        tree: {
          rootId: 'pieces',
          svgW: 1100,
          nodes: {
            pieces: {
              type: 'q',
              text: 'Is the rule given in pieces?',
              children: [
                { label: 'yes', to: 'piecewiseLeaf' },
                { label: 'no', to: 'where' },
              ],
            },
            where: {
              type: 'q',
              text: 'Where does x appear?',
              children: [
                { label: 'denominator, exponent or log', to: 'asymptoteLeaf' },
                { label: 'under a root or in bars', to: 'parentLeaf' },
                { label: 'inside sin, cos or tan', to: 'trigLeaf' },
                { label: 'only in whole powers', to: 'degree' },
              ],
            },
            degree: {
              type: 'q',
              text: 'What is the highest power?',
              children: [
                { label: '0 or 1', to: 'linearLeaf' },
                { label: '2', to: 'quadraticLeaf' },
                { label: '3 or more', to: 'polynomialLeaf' },
              ],
            },
            piecewiseLeaf: { type: 'leaf', to: 'piecewise-functions', short: 'Piecewise or step' },
            asymptoteLeaf: { type: 'leaf', to: 'find-asymptotes', short: 'Rational, exp or log' },
            parentLeaf: { type: 'leaf', to: 'graph-transformations', short: 'Root or absolute value' },
            trigLeaf: { type: 'leaf', to: 'graph-transformations', short: 'Trigonometric' },
            linearLeaf: { type: 'leaf', to: 'find-intercepts', short: 'Constant or linear' },
            quadraticLeaf: { type: 'leaf', to: 'find-range', short: 'Quadratic' },
            polynomialLeaf: { type: 'leaf', to: 'analyze-function', short: 'Higher polynomial' },
          },
          branches: [
            {
              condition: 'The rule changes at certain values of $x$, written with a brace, or it rounds to whole steps.',
              answer: `It is a piecewise function, often a ${link('lesson.fn.families.13', 'step function')}. Use [evaluating and graphing piecewise functions](!${HUB}/piecewise-functions).`,
            },
            {
              condition: '$x$ appears in a denominator, in an exponent, or inside a logarithm.',
              answer: `It is a ${link('lesson.fn.families.8', 'rational')}, ${link('lesson.fn.families.14', 'exponential')} or ${link('lesson.fn.families.15', 'logarithmic')} function. Its key features are asymptotes: use [finding asymptotes](!${HUB}/find-asymptotes).`,
            },
            {
              condition: '$x$ appears under a root or inside absolute value bars.',
              answer: `It is a ${link('lesson.fn.families.9', 'square root')}, ${link('lesson.fn.families.10', 'cube root')} or ${link('lesson.fn.families.12', 'absolute value')} function, usually a parent graph moved or stretched. Use [graphing transformations](!${HUB}/graph-transformations).`,
            },
            {
              condition: '$x$ appears inside sine, cosine or tangent.',
              answer: `It is a ${link('lesson.fn.families.16', 'trigonometric')} function: periodic, and its graph is a sine, cosine or tangent curve moved and stretched. Use [graphing sine and cosine](!/trigonometry/methods/graph-sine-cosine) or [graphing tangent](!/trigonometry/methods/graph-tangent).`,
            },
            {
              condition: '$x$ appears only in whole-number powers and the highest power is $0$ or $1$.',
              answer: `It is a ${link('lesson.fn.families.3', 'constant')} or ${link('lesson.fn.families.4', 'linear')} function; a line is fixed by its intercepts. Use [finding intercepts](!${HUB}/find-intercepts).`,
            },
            {
              condition: '$x$ appears only in whole-number powers and the highest power is $2$.',
              answer: `It is a ${link('lesson.fn.families.5', 'quadratic')} function; its vertex gives the lowest or highest output. Use [finding the range](!${HUB}/find-range).`,
            },
            {
              condition: '$x$ appears only in whole-number powers and the highest power is $3$ or more, or the formula mixes several families.',
              answer: `It is a ${link('lesson.fn.families.6', 'cubic')} or ${link('lesson.fn.families.7', 'higher-degree polynomial')}, or a combination. Run the full checklist in [analyzing a function](!${HUB}/analyze-function).`,
            },
          ],
        },
        examplesAfter: 'Browse every family side by side in the [function families gallery](!/functions/visual-tools/types).',
        related: ['graph-transformations', 'analyze-function', 'find-asymptotes'],
        builtOn: [
          { label: 'Identifying function families (lesson)', url: ruleUrl('lesson.fn.families.2') },
          { label: 'Comparing function families (lesson)', url: ruleUrl('lesson.fn.families.17') },
          { label: 'Families at a glance (lesson)', url: ruleUrl('lesson.fn.families.18') },
        ],
      },
    },
  ],

  categories: [
    { id: 'atomic', label: 'Single-rule moves', blurb: 'Atomic · one rule, applied once' },
    { id: 'composite', label: 'Domain, range, composition, inverses and graphs', blurb: 'Composite · each opens its own page' },
    { id: 'strategy', label: 'Choosing a method', blurb: 'Strategy' },
  ],

  filters: {
    level: {
      label: 'Level',
      options: [
        { value: 'atomic', label: 'Atomic' },
        { value: 'composite', label: 'Composite' },
        { value: 'strategy', label: 'Strategy' },
      ],
    },
  },

  sidebarLinks: {
    title: 'Other methods',
    links: [
      { url: '/algebra/methods', label: 'Algebra methods' },
      { url: '/calculus/methods', label: 'Calculus methods' },
      { url: '/trigonometry/methods', label: 'Trigonometry methods' },
    ],
  },
};

export default functionsMethods;
