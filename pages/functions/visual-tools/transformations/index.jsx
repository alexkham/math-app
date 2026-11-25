


import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// Canonical per-tab explanations live in getStaticProps below (SSR/SEO-visible);
// the component renders them as the info panel's "About" tab.
// the main tool of the page, and of its demos, is Graph Studio's Concept tool
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import transformationsConcept from '@/app/components/graph-studio/shells/concepts/transformations.js'
import transformDiagrams from '../../../../app/components/functions/transformations/functionTransformationsDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'function transformations',
    'transformations of functions',
    'function shift and scale',
    'horizontal shift',
    'vertical shift',
    'horizontal stretch',
    'vertical stretch',
    'function reflection',
    'g(x) = a f(b(x-h)) + k',
    'transformation visualizer',
    'interactive function transformation',
    'parent function transformation',
    'translate stretch reflect function',
    'function transformation rules',
    'graph transformation tool',
  ]

  const sectionsContent = {

    obj1: {
      title: `Getting Started with the Visualizer`,
      content: `The tool has three parts. Across the top runs a bar with the **Parent function** menu and the buttons for zooming, the starting view, saving a picture and full screen. On the left is the graph. On the right is the explanation, with the controls under it.

The graph shows two curves: the parent function $f(x)$ as a dashed gray curve and the transformed function $g(x) = a \\cdot f(b(x - h)) + k$ as a solid blue curve. The legend in the top corner names both. Along the bottom of the graph, four small labels show the current values of $a$, $k$, $b$ and $h$; a label turns blue as soon as its value moves away from the start.

The tool opens with the quadratic $f(x) = x^2$ and every value at its start, $a = 1$, $k = 0$, $b = 1$, $h = 0$, so the blue curve lies exactly on the gray one. Move any slider and the two separate.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Picking a Base Function`,
      content: `The **Parent function** menu lists ten base functions: linear, quadratic, cubic, reciprocal, exponential, logarithmic, sine and cosine (grouped under Trigonometric), absolute value and square root.

The parent function sets only the **starting shape**. The four transformations work the same way for every family: $a$ scales vertically, $k$ shifts vertically, $b$ scales horizontally, $h$ shifts horizontally. What differs is what they do to the family's own features — the vertex of a parabola, the [asymptote](!/functions/properties#13) of the reciprocal, the midline of a sine wave, or the start of the [domain](!/functions/domain#1) of the square root.

Changing the parent function keeps the slider values, so the same transformation can be compared across families: set $a = -1$ once and step through the menu to see each graph turned upside down.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `The Four Tabs and the Custom Tab`,
      content: `Five tabs under the explanation choose what to change:

• [V. scale](!#the-vertical-scale) — the slider for $a$ only
• [V. shift](!#the-vertical-shift) — the slider for $k$ only
• [H. scale](!#the-horizontal-scale) — the slider for $b$ only
• [H. shift](!#the-horizontal-shift) — the slider for $h$ only
• [Custom](!#combining-all-four-transformations) — all four sliders at once

A small amber dot on a tab means its value has moved from the start. Switching tabs never resets anything: a shift set in one tab stays when you open another, so a combined transformation can be built one move at a time.

**Reset** puts back only the sliders shown in the current tab; in Custom it puts back all four.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `Playing a Slider`,
      content: `Every slider has a ▶ button on its left. Press it and the value runs back and forth across its whole range on its own, while the graph, the labels and the explanation follow; press ❚❚ to stop it where it is. Dragging the slider stops it too.

The **Speed** buttons (0.5×, 1×, 2×, 4×) set how fast a playing slider moves. In Custom, several sliders can play at once, which shows how the moves combine: a shift running together with a stretch, for instance.

Playing is the quickest way to get a feel for one transformation. Play $a$ and the parabola stretches, flattens, folds onto the $x$-axis at $a = 0$ and comes back upside down.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `Reading the Two Curves`,
      content: `The graph always shows two curves:

• **Dashed gray curve** — the parent function $f(x)$. It never moves, so it is always there to compare with
• **Solid blue curve** — the transformed function $g(x) = a \\cdot f(b(x - h)) + k$. It moves, stretches and flips as the sliders change

When every value is at its start the two curves lie on top of each other. The switch **Original function f** under the controls hides or shows the gray curve; **Key points and lines** hides or shows the marks the tool adds, such as the vertex of a parabola at $(h, k)$ or the asymptote of the reciprocal.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `The Value Labels on the Graph`,
      content: `Along the bottom of the graph sit four labels, one each for $a$, $k$, $b$ and $h$, with the current value.

A label stays white while its value is at the start ($a = 1$, $b = 1$, $h = 0$, $k = 0$), which means no transformation in that direction. It turns blue as soon as the value moves. In Custom, where several moves add up, one look at the labels tells which transformations are in use and by how much.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `The Explanation Beside the Graph`,
      content: `The text on the right follows the current tab, the parent function and the slider values. It has two parts:

• **General** — what this transformation does to any function: the formula, what positive and negative values do, when it stretches and when it compresses, and when it [reflects](!/functions/visual-tools/reflections)
• **Applied to** the chosen function — what the current value does to this family: the vertex of the parabola moves to $(h, k)$, the amplitude of the sine becomes $|a|$, the asymptote of the reciprocal moves to $x = h$, and so on

While a value is still at its start, the second part says so and invites you to move the slider. In Custom it lists every move in use, each with its effect on the chosen function.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `The Four Transformations Mathematically`,
      content: `The transformed function is

$$g(x) = a \\cdot f(b(x - h)) + k$$

Each parameter controls one type of transformation:

• $a$ — **vertical scale and reflection**. Multiplies outputs by $a$. $|a| > 1$ stretches vertically; $|a| < 1$ compresses; $a < 0$ reflects across the $x$-axis.
• $k$ — **vertical shift**. Adds $k$ to every output. Positive $k$ moves the curve up, negative moves it down. Shape is unchanged.
• $b$ — **horizontal scale and reflection**. Multiplies inputs by $b$. $|b| > 1$ **compresses** horizontally (counterintuitive); $|b| < 1$ stretches; $b < 0$ reflects across the $y$-axis.
• $h$ — **horizontal shift**. Subtracts $h$ from the input. Positive $h$ moves the curve **right** (the minus sign in $f(x - h)$ is the source of the inversion).

The four transformations commute in pairs (vertical with horizontal) but not across axes. The order in $g(x) = a \\cdot f(b(x - h)) + k$ is the canonical convention.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Why Horizontal Transformations Are "Backwards"`,
      content: `The most common stumbling block in function transformations is that horizontal operations behave opposite to what intuition suggests:

• Replacing $x$ with $x - h$ moves the graph **right** by $h$, not left
• Replacing $x$ with $bx$ where $b > 1$ **compresses** the graph horizontally, not stretches it

The reason is that the substitution acts on the **input** axis, not the output. If you want $g$ to take value $f(0)$ at $x = h$ (i.e. move that feature right to $h$), you need $g(h) = f(0)$, which means the input to $f$ must equal $0$ when $x = h$ — hence $f(x - h)$. Similarly, if $b$ doubles, you reach the same input value of $f$ in half the distance, so the curve compresses.

The visualizer makes this concrete: drag $h$ to $+3$ and watch the curve slide right by three units, in spite of the minus sign in the formula. Setting $b$ to auto and watching it sweep through the same effect is the quickest cure for the confusion.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts and Tools`,
      content: `[Functions Families Gallery](!/functions/visual-tools/types) — companion tool plotting twelve standard function families with parameter sliders; the natural prerequisite for this visualizer.

**[Functions](!/functions/basics)** — general theory of functions: [domain](!/functions/visual-tools/domain), [range](!/functions/visual-tools/range), composition, inverses.

**[Graphing Functions](!/functions/graphs)** — broader treatment of graph features (intercepts, [asymptotes](!/functions/visual-tools/asymptotes), end behavior) that transformations preserve or change.

**[Parent Functions](!/functions/transformations#1)** — the canonical untransformed members of each family used as the starting point here.

**[Composition of Functions](!/functions/composition)** — how [function composition](!/functions/visual-tools/composition) relates to and generalizes the four affine transformations.

[Inverse Functions](!/functions/visual-tools/inverse-function) — reflecting a graph across the line $y = x$, a transformation not covered here but built from the same conceptual toolkit.

**Equation and Inequality Visualizers** — companion tools for solving $f(x) = n$ and $f(x) > 0$ across all the same function families.

[Piecewise Function Builder](!/functions/visual-tools/piecewise) — transforming a [piecewise function](!/functions/piecewise#1) applies the same $a$, $b$, $h$, $k$ to every branch and moves the boundaries with it.

[Function Symmetry](!/functions/visual-tools/symmetry) — a horizontal shift destroys symmetry about the $y$-axis unless the shift is zero, which is why symmetry is tested before transforming.

[Tangent Line Visualizer](!/functions/visual-tools/tangent-line) — each transformation acts on the tangent line in a predictable way: a vertical stretch by $a$ multiplies every slope by $a$.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `The Vertical Scale`,
      content: `The parameter $a$ multiplies every output: $g(x) = a \\cdot f(x)$, stretching the curve away from the x-axis or squashing it toward it.`,
      before: ``,
      after: `The frozen $a = 2$ doubles every height of the parabola: same vertex, same axis crossings, twice the climb. Values between $0$ and $1$ flatten instead; negative values add a flip across the x-axis on top of the scaling.

Two things never move under $a$: the roots (heights of zero stay zero) and the x-positions of every feature. Vertical scaling is a pure output operation — the curve's horizontal anatomy is untouchable.

The animation mode makes the special values legible: watch the curve pass through the flatline at $a = 0$ and emerge inverted on the other side.`,
      link: '',
    },
    obj12: {
      title: `The Vertical Shift`,
      content: `The parameter $k$ adds a constant to every output: $g(x) = f(x) + k$, sliding the whole curve up or down as a rigid body.`,
      before: ``,
      after: `The frozen $k = 3$ lifts the parabola's vertex from the origin to $(0, 3)$ — and every other point by exactly the same amount. Nothing about the shape changes: distances, slopes, and widths all survive.

What does change is the curve's relationship to the x-axis: roots appear, merge, and vanish as the curve rises past it. Sliding $k$ on the parabola is watching the discriminant change sign in real time.

Together with the [horizontal shift](!#the-horizontal-shift), this pair forms the rigid motions; the two scales are the shape-changers.`,
      link: '',
    },
    obj13: {
      title: `The Horizontal Scale`,
      content: `The parameter $b$ multiplies the input before the function sees it: $g(x) = f(bx)$ — and the effect runs opposite to intuition.`,
      before: ``,
      after: `The frozen $b = 2$ makes the parabola **narrower**, not wider: with the input doubled, the curve reaches each height at half the distance. Compression by $b$, not expansion — the "backwards" behavior examined in [Why Horizontal Transformations Are "Backwards"](!#why-horizontal-transformations-are-backwards).

Fractional $b$ stretches; negative $b$ adds a y-axis flip. Heights are untouched — this is the exact mirror of the [vertical scale](!#the-vertical-scale), acting on the other axis.

On the parabola, $f(2x) = 4x^2$ happens to equal a vertical scaling by $4$ — a coincidence of the quadratic worth testing against sine, where no such disguise exists.`,
      link: '',
    },
    obj14: {
      title: `The Horizontal Shift`,
      content: `The parameter $h$ shifts inputs: $g(x) = f(x - h)$, sliding the curve along the x-axis — with the sign convention that trips everyone once.`,
      before: ``,
      after: `The frozen $h = 3$ moves the vertex to $x = 3$: **subtracting** $3$ inside the parentheses moves the curve to the **right**. The rule reads backwards until you see it from the input's side — the point that used to happen at $0$ now happens at $3$, because $3 - 3 = 0$.

Like the [vertical shift](!#the-vertical-shift), this is a rigid motion: shape perfectly preserved, position changed. Every feature — vertex, roots, extrema — translates by exactly $h$.

The tool keeps the sign honest: the label on the graph shows $h = 3$ while the blue curve sits 3 units to the right of the gray one, the graph of $f(x - 3)$, so the notation and the geometry can be checked against each other.`,
      link: '',
    },
    obj15: {
      title: `Combining All Four Transformations`,
      content: `The Custom tab opens all four sliders at once, assembling the full form $g(x) = a \\cdot f(b(x - h)) + k$ — the template every transformed function in this course fits.`,
      before: ``,
      after: `The frozen combination $0.5 \\cdot f(1.5(x - 2)) + 1$ shows all four at work: widened by the vertical scale, narrowed by the horizontal one, and carried to a new vertex at $(2, 1)$ by the two shifts.

Order matters inside the formula but not on the sliders: the expression applies $h$, then $b$, then $a$, then $k$ — input operations inside-out, output operations outside-in. The tool computes the composition correctly whatever order you drag in.

Reading a transformed formula backwards into its four moves is the skill this tab drills — and it is precisely the skill needed for [tangent lines under transformation](!#the-four-transformations-mathematically), for graph sketching, and for every "describe the transformation" exam question ever set.`,
      link: '',
    },
  }


  const introContent = {
    id: "intro",
    title: "",
    content: ``
  }


  const faqQuestions = {
    obj1: {
      question: "What does the Transformations of Functions visualizer do?",
      answer: "It applies the four affine transformations — vertical scale, vertical shift, horizontal scale, and horizontal shift — to any of ten base function families. Two curves are plotted side by side: the dashed base function and the solid transformed function. Sliders let you isolate one transformation at a time or combine all four, and the explanation beside the graph describes the effect on the chosen family as the sliders move."
    },
    obj2: {
      question: "What is the general transformation formula?",
      answer: "Any combination of the four affine transformations can be written as g(x) equals a times f of b times (x minus h), plus k. Here a controls vertical scale and reflection, k is vertical shift, b is horizontal scale and reflection, and h is horizontal shift. The visualizer plots g(x) for any choice of these four parameters applied to any chosen base function."
    },
    obj3: {
      question: "Why does a positive h shift the graph to the right and not left?",
      answer: "The transformation replaces x with x minus h in the function. For g to take the same value at x equals h that f took at x equals zero, the input to f must equal zero when x equals h — which requires subtracting h from x. The minus sign in the formula and the rightward motion of the graph are two sides of the same fact: the substitution acts on the input axis, opposite to how the output moves."
    },
    obj4: {
      question: "What is the difference between the single-parameter tabs and the Custom tab?",
      answer: "Each single-parameter tab — V. scale, V. shift, H. scale, H. shift — shows the slider for one parameter, so you can study that transformation alone. The Custom tab shows all four sliders at once, so you can build combined transformations and see how the effects compound. Values carry over between tabs, and a small dot marks a tab whose value has moved."
    },
    obj5: {
      question: "Can a slider move by itself?",
      answer: "Yes. Every slider has a play button beside it. Pressed, the value runs back and forth across its whole range until you press pause or drag the slider. The Speed buttons set how fast it moves, and in the Custom tab several sliders can play at once."
    },
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Transformations of Functions Visualizer",
      "description": "Interactive visualizer for the four affine transformations applied to any of ten base function families, with side-by-side base and transformed curves.",
      "url": "https://www.learnmathclass.com/functions/visual-tools/transformations",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Ten base function families: linear, quadratic, cubic, reciprocal, exponential, logarithmic, sine, cosine, absolute value, square root",
        "Four affine transformations isolated in their own tabs plus a Custom tab combining all four",
        "Dashed base curve and solid transformed curve plotted together for instant comparison",
        "A play button on every slider that runs the value back and forth, with four speeds",
        "Value labels on the graph showing the current parameters, with active transformations highlighted",
        "An explanation beside the graph with the general rule plus its effect on the chosen function",
        "Key points and lines, such as the vertex or the asymptote, that follow the sliders"
      ],
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString(),
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "learningResourceType": "Interactive Tool",
      "educationalLevel": "High School, College",
      "keywords": keyWords.join(", ")
    },

    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.learnmathclass.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Functions",
          "item": "https://www.learnmathclass.com/functions"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/functions/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Transformations of Functions",
          "item": "https://www.learnmathclass.com/functions/visual-tools/transformations"
        }
      ]
    },

    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": Object.keys(faqQuestions).map(key => ({
        "@type": "Question",
        "name": faqQuestions[key].question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faqQuestions[key].answer
        }
      }))
    }
  }


  // Framed illustration units for the per-state sections (Line 1 v5): frozen
  // two-curve scene + attached picture-reading panel, no link (own page).
  const stateUnits = {
    a: demoUnitFrame({ svg: transformDiagrams.a, caption: 'a = 2, frozen',
      text: 'Every height doubled: same vertex, same roots, twice the climb. The gray original shows what the blue curve left behind.' }),
    k: demoUnitFrame({ svg: transformDiagrams.k, caption: 'k = 3, frozen',
      text: 'The whole parabola lifted rigidly by 3 &#8212; shape untouched, vertex now at (0, 3), roots gone above the axis.' }),
    b: demoUnitFrame({ svg: transformDiagrams.b, caption: 'b = 2, frozen',
      text: 'Input doubled means the curve narrows: each height reached at half the distance &#8212; the famous backwards behavior.' }),
    h: demoUnitFrame({ svg: transformDiagrams.h, caption: 'h = 3, frozen',
      text: 'Subtracting 3 inside the parentheses slides the curve right: the vertex now lives at x = 3.' }),
    custom: demoUnitFrame({ svg: transformDiagrams.custom, caption: 'All four at once, frozen',
      text: 'Widened by a = 0.5, narrowed by b = 1.5, carried to (2, 1) by the shifts &#8212; the full template in one picture.' }),
  };

  // Canonical per-tab explanations for the info panel's About tab
  // (SSR/SEO-visible; keyed by the tool's tab keys).
  const explanations = {
    a:
      '**Vertical scale** $g(x) = a \\cdot f(x)$ — a pure output operation: heights scale, roots and x-positions never move.\n\n' +
      '[Learn more about the vertical scale](!#the-vertical-scale) · [All five tabs](!#the-four-tabs-and-the-custom-tab)',
    k:
      '**Vertical shift** $g(x) = f(x) + k$ — a rigid slide up or down: shape preserved, axis crossings changing as the curve passes the x-axis.\n\n' +
      '[Learn more about the vertical shift](!#the-vertical-shift) · [All five tabs](!#the-four-tabs-and-the-custom-tab)',
    b:
      '**Horizontal scale** $g(x) = f(bx)$ — the backwards one: $b > 1$ compresses, fractions stretch, negatives flip across the y-axis.\n\n' +
      '[Learn more about the horizontal scale](!#the-horizontal-scale) · [All five tabs](!#the-four-tabs-and-the-custom-tab)',
    h:
      '**Horizontal shift** $g(x) = f(x - h)$ — minus inside means motion right: the input that used to happen at 0 now happens at $h$.\n\n' +
      '[Learn more about the horizontal shift](!#the-horizontal-shift) · [All five tabs](!#the-four-tabs-and-the-custom-tab)',
    custom:
      '**Custom** $g(x) = a \\cdot f(b(x - h)) + k$ — all four moves composed: input operations inside-out, output operations outside-in.\n\n' +
      '[Learn more about combining transformations](!#combining-all-four-transformations) · [All five tabs](!#the-four-tabs-and-the-custom-tab)',
  };

  const instructions = [
    'Pick a base function in the **Parent function** menu at the top. The slider values stay as they are. [Learn more about picking a base function](!#picking-a-base-function)',
    'The graph shows the parent $f(x)$ as a dashed gray curve and the transformed $g(x) = a \\cdot f(b(x - h)) + k$ as a solid blue curve. [Learn more about reading the two curves](!#reading-the-two-curves)',
    'Choose what to change with the tabs under the explanation: **V. scale** ($a$), **V. shift** ($k$), **H. scale** ($b$), **H. shift** ($h$), or **Custom** for all four. Values carry over between tabs. [Learn more about the tabs](!#the-four-tabs-and-the-custom-tab)',
    'Drag a slider, or press its ▶ to let it run by itself; **Speed** sets how fast. [Learn more about playing a slider](!#playing-a-slider)',
    'The labels along the bottom of the graph show $a$, $k$, $b$, $h$; a value away from its start turns blue. [Learn more about the labels](!#the-value-labels-on-the-graph)',
    'The text on the right gives the general rule and what the current value does to the chosen function. [Learn more about the explanation](!#the-explanation-beside-the-graph)',
    '**Reset** puts back the sliders of the current tab. The buttons at the top zoom, return to the starting view, save a picture and open full screen.',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the transformations data). It opens on Quadratic, tab V. scale. A single tab shows
     one slider (range 0); Custom shows four (0 a, 1 k, 2 b, 3 h). The parent function
     is a <select>, set by its option value. */
  const PARENT = 'select'
  const demos = {
    'picking-a-base-function': {
      title: 'Same move, different bases',
      script: [
        { say: `DRAG a → −1
Blue g = −x². Opens downward.
Dashed gray f = x² stays put.` },
        { slide: { range: 0 }, to: -1, ms: 1400 },
        { wait: 2600 },
        { say: `PICK Sine
a stays −1: g = −sin(x).
Flipped, still between −1 and 1.` },
        { set: PARENT, value: 'sine' },
        { wait: 2800 },
        { say: `PICK Exponential
g = −eˣ: the curve now lies
below the x-axis.` },
        { set: PARENT, value: 'exponential' },
        { wait: 2800 },
      ],
    },
    'the-four-tabs-and-the-custom-tab': {
      title: 'Tabs and Custom',
      script: [
        { say: `TAP H. shift, DRAG h → 2
The parabola moves 2 to the right.
Vertex at (2, 0).` },
        { click: { button: 'H. shift' } },
        { wait: 500 },
        { slide: { range: 0 }, to: 2, ms: 1300 },
        { wait: 2400 },
        { say: `TAP V. shift, DRAG k → −3
The shift right is kept.
Vertex at (2, −3).` },
        { click: { button: 'V. shift' } },
        { wait: 500 },
        { slide: { range: 0 }, to: -3, ms: 1300 },
        { wait: 2400 },
        { say: `TAP Custom
All four sliders, with h = 2 and k = −3
already set.` },
        { click: { button: 'Custom' } },
        { wait: 2400 },
        { say: `DRAG a → 0.5
g = 0.5(x − 2)² − 3:
a wider parabola, same vertex.` },
        { slide: { range: 0 }, to: 0.5, ms: 1300 },
        { wait: 2600 },
      ],
    },
    'playing-a-slider': {
      title: 'Playing a slider',
      script: [
        { say: `PRESS ▶ beside a
a runs from −3 to 3 and back.
The parabola stretches, flattens, flips.` },
        { click: 'button[aria-label="Play a"]' },
        { wait: 4200 },
        { say: `PRESS 4×
Four times as fast.` },
        { click: { button: '4×' } },
        { wait: 3000 },
        { say: `PRESS ❚❚
a stops where it is.` },
        { click: 'button[aria-label="Pause a"]' },
        { wait: 1600 },
        { say: `PRESS Reset
a goes back to 1.` },
        { click: { button: 'Reset' } },
        { wait: 1800 },
      ],
    },
    'the-explanation-beside-the-graph': {
      title: 'The explanation',
      script: [
        { say: `TAP H. scale, DRAG b → 2
g = (2x)²: squeezed toward the y-axis.` },
        { click: { button: 'H. scale' } },
        { wait: 500 },
        { slide: { range: 0 }, to: 2, ms: 1300 },
        { wait: 2400 },
        { say: `READ the right side
General: the rule for any f.
Applied: what b = 2 does to x².` },
        { wait: 3200 },
        { say: `PICK Sine
The applied part now speaks of sine:
the period becomes π.` },
        { set: PARENT, value: 'sine' },
        { wait: 3200 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('functions-transformations'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      explanations,
      stateUnits,
      seoData: {
        title: "Function Transformations Visualizer | Shift, Scale, Reflect",
        description: "Visualize the four affine transformations on ten base function families. Isolate vertical/horizontal shifts and scales or combine them, with live base + transformed plots.",
        keywords: keyWords.join(", "),
        url: "/functions/visual-tools/transformations",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="74" y2="56" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="10" x2="40" y2="66" stroke="#B5D4F4" stroke-width="0.9"/><path d="M 20 26 Q 40 62 60 26" fill="none" stroke="#B5D4F4" stroke-width="1.4" stroke-dasharray="3,2.5" opacity="0.8"/><path d="M 32 16 Q 52 44 72 16" fill="none" stroke="#FAC775" stroke-width="1.9"/><line x1="40" y1="44" x2="50" y2="32" stroke="#97C459" stroke-width="1.2" stroke-dasharray="2.5,2"/><path d="M 52 30 L 47 32 L 50 35 Z" fill="#97C459"/><circle cx="40" cy="44" r="2.4" fill="#B5D4F4" stroke="#185FA5" stroke-width="1"/><circle cx="52" cy="30" r="2.8" fill="#FAC775" stroke="#854F0B" stroke-width="1.1"/><text x="40" y="74" font-family="Georgia,serif" font-size="7" fill="#E6F1FB" text-anchor="middle" font-style="italic">a&#183;f(x&#8722;h)+k</text></svg>`,
        name: "Transformations of Functions Visualizer",
        hubDescription: "Pick a base function — linear, quadratic, cubic, reciprocal, exponential, logarithmic, sine, cosine, absolute value, or square root — and apply the four affine transformations: g(x) = a · f(b(x − h)) + k. Isolate one transformation at a time, play its slider to animate it, or combine all four in the Custom tab. The dashed base curve stays visible alongside the transformed curve so every change reads at a glance.",
        category: "Transformations",
        subCategory: ""
      },
    }
  }
}


export default function FunctionTransformationsPage({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={transformationsConcept} height={560} />
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  const unit = (key) => <div key={'u-' + key} dangerouslySetInnerHTML={{ __html: stateUnits[key] }} />;

  const genericSections = [
    { id:'getting-started-with-the-visualizer', title:sectionsContent.obj1.title, link:sectionsContent.obj1.link, content:[sectionsContent.obj1.content] },
    { id:'picking-a-base-function', title:sectionsContent.obj2.title, link:sectionsContent.obj2.link, content:[demo('picking-a-base-function'), sectionsContent.obj2.content] },
    { id:'the-four-tabs-and-the-custom-tab', title:sectionsContent.obj3.title, link:sectionsContent.obj3.link, content:[demo('the-four-tabs-and-the-custom-tab'), sectionsContent.obj3.content] },
    { id:'playing-a-slider', title:sectionsContent.obj4.title, link:sectionsContent.obj4.link, content:[demo('playing-a-slider'), sectionsContent.obj4.content] },
    { id:'reading-the-two-curves', title:sectionsContent.obj5.title, link:sectionsContent.obj5.link, content:[sectionsContent.obj5.content] },
    { id:'the-value-labels-on-the-graph', title:sectionsContent.obj6.title, link:sectionsContent.obj6.link, content:[sectionsContent.obj6.content] },
    { id:'the-explanation-beside-the-graph', title:sectionsContent.obj7.title, link:sectionsContent.obj7.link, content:[demo('the-explanation-beside-the-graph'), sectionsContent.obj7.content] },
    { id:'the-four-transformations-mathematically', title:sectionsContent.obj8.title, link:sectionsContent.obj8.link, content:[sectionsContent.obj8.content] },
    { id:'why-horizontal-transformations-are-backwards', title:sectionsContent.obj9.title, link:sectionsContent.obj9.link, content:[sectionsContent.obj9.content] },
    { id:'the-vertical-scale', title:sectionsContent.obj11.title, link:sectionsContent.obj11.link, content:[sectionsContent.obj11.content, unit('a'), sectionsContent.obj11.after] },
    { id:'the-vertical-shift', title:sectionsContent.obj12.title, link:sectionsContent.obj12.link, content:[sectionsContent.obj12.content, unit('k'), sectionsContent.obj12.after] },
    { id:'the-horizontal-scale', title:sectionsContent.obj13.title, link:sectionsContent.obj13.link, content:[sectionsContent.obj13.content, unit('b'), sectionsContent.obj13.after] },
    { id:'the-horizontal-shift', title:sectionsContent.obj14.title, link:sectionsContent.obj14.link, content:[sectionsContent.obj14.content, unit('h'), sectionsContent.obj14.after] },
    { id:'combining-all-four-transformations', title:sectionsContent.obj15.title, link:sectionsContent.obj15.link, content:[sectionsContent.obj15.content, unit('custom'), sectionsContent.obj15.after] },
    { id:'related-concepts-and-tools', title:sectionsContent.obj10.title, link:sectionsContent.obj10.link, content:[sectionsContent.obj10.content] },
  ]

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Learn Math Class" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />

        <meta name="robots" content="index, follow" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.webApplication) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
        />
      </Head>
      {/* <GenericNavbar/> */}
      <br/>
      <br/>
      <br/>
      <br/>
      <OperaSidebar
        side='right'
        // topOffset='65px'
        sidebarWidth='45px'
        panelWidth='200px'
        iconColor='white'
        panelBackgroundColor='#f2f2f2'
      />
      <Breadcrumb/>
      <br/>
      <br/>
      <h1 className='title' style={{marginTop:'0px',marginBottom:'30px'}}>Transformations of Functions</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={transformationsConcept} height={660} />
        <ToolLinks url="/functions/visual-tools/transformations" />
      </div>
      <br/>
      <SectionTableOfContents sections={genericSections}
        showSecondaryNav={true}
        secondaryNavMode="siblings"
        secondaryNavTitle="More in this Section"
      />
      <br/>
      <br/>
      <br/>
      {/* <IntroSection
        id={introContent.id}
        title={introContent.title}
        content={introContent.content}
        backgroundColor='#f9fafb'
        textColor="#06357a"
      /> */}
      <br/>
      {/* <KeyTermsCard
        id="0"
        title={sectionsContent.obj0.title}
        content={sectionsContent.obj0.content}
        after={sectionsContent.obj0.after}
        variant="light"
      /> */}
      <br/>
      <RelatedTools tools={relatedTools}/>
      <Sections sections={genericSections}/>
      <br/>
      <br/>
      <br/>
      {/* <ScrollUpButton/> */}
    </>
  )
}