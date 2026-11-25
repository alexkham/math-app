
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// Canonical per-family explanations live in getStaticProps below (SSR/SEO-visible);
// the component renders them as the info panel's "Family" tab.
// the main tool of the page, and of its demos, is Graph Studio's Concept tool
import ConceptShell from '@/app/components/graph-studio/shells/ConceptShell.jsx'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'
import symmetryConcept from '@/app/components/graph-studio/shells/concepts/symmetry.js'
import symmetryDiagrams from '../../../../app/components/functions/symmetry/functionSymmetryDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'


export async function getStaticProps(){

  const keyWords = [
    'function symmetry',
    'even and odd functions',
    'even function',
    'odd function',
    'symmetry visualizer',
    'f(-x) = f(x)',
    'f(-x) = -f(x)',
    'y-axis symmetry function',
    'origin symmetry function',
    'how to test even odd function',
    'function neither even nor odd',
    'symmetry of trigonometric functions',
    'symmetry of polynomial',
    'graph symmetry test',
    'mirror reflection function',
  ]

  const sectionsContent = {

    obj1: {
      title: `Getting Started with the Visualizer`,
      content: `The tool has three parts. Across the top runs a bar with the **Base function** menu and the buttons for zooming, the starting view, saving a picture and full screen. On the left is the graph. On the right is the explanation, with the controls under it.

The graph shows three curves at once: the function $f(x)$ in solid blue, its mirror in the y-axis $f(-x)$ in dashed amber, and its half turn about the origin $-f(-x)$ in dashed teal. Where two of them lie on top of each other, the dashes show through the solid line.

The tool opens with the quadratic $p(x) = x^2$, and the explanation gives the verdict: **even**, because the blue curve and the amber mirror coincide.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj2: {
      title: `Picking a Function`,
      content: `The **Base function** menu groups eleven functions by their natural symmetry:

• [Even](!#even-functions) — [Quadratic](!#symmetry-of-the-quadratic), [Absolute](!#symmetry-of-the-absolute-value), [Cosine](!#symmetry-of-cosine).
• [Odd](!#odd-functions) — [Identity](!#symmetry-of-the-identity), [Cubic](!#symmetry-of-the-cubic), [Sine](!#symmetry-of-sine), [Reciprocal](!#symmetry-of-the-reciprocal).
• [Neither](!#functions-with-neither-symmetry) — [Square root](!#symmetry-of-the-square-root), [Exponential](!#symmetry-of-the-exponential), [Logarithmic](!#symmetry-of-the-logarithm) and the [tilted parabola](!#symmetry-of-the-mixed-polynomial) $x^2 + x$.

The groups name the base function's symmetry; the verdict on the right is worked out on the transformed function at every move of a slider, so it can change.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj3: {
      title: `The Three Curves and What Overlaps Mean`,
      content: `A function has a symmetry exactly when it coincides with one of its transformed copies, so the tool draws two copies next to $f$:

• **$f(-x)$, dashed amber** — the mirror image in the y-axis. If it lies on $f$, then $f(-x) = f(x)$ for every $x$: the function is **even**.
• **$-f(-x)$, dashed teal** — the half turn about the origin. If it lies on $f$, then $-f(-x) = f(x)$, that is $f(-x) = -f(x)$: the function is **odd**.

If neither copy lies on $f$, the function is neither. The switches **Mirror f(−x)** and **Half turn −f(−x)** under the controls hide or show the two copies.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj4: {
      title: `The Verdict`,
      content: `Under **For the current setup**, the explanation gives the verdict in words: **even**, **odd**, **neither** — or **both even and odd** for the zero function, which appears when $a = 0$ and $k = 0$.

The verdict is not looked up from the base function. The tool compares $f(x)$ with $f(-x)$ and with $-f(-x)$ at sixty points across the graph every time a slider moves, so shifting $x^2$ sideways turns the verdict from even to neither at once.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj5: {
      title: `The Algebra for Each Function`,
      content: `Above the verdict, three lines work through the algebra for the chosen base function $p$:

• **Base function** — the formula of $p$.
• **Put in $-x$** — $p(-x)$, simplified.
• **So** — the comparison with $p(x)$ and $-p(x)$, and the conclusion.

For $x^2$: $(-x)^2 = x^2 = p(x)$, so even. For $\\sin x$: $\\sin(-x) = -\\sin x = -p(x)$, so odd. For $\\sqrt{x}$: $\\sqrt{-x}$ is not defined for $x > 0$, so there is nothing to compare, and the function is neither.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj6: {
      title: `Switches, Zoom and the Concepts Tab`,
      content: `Under the sliders, **Mirror f(−x)** and **Half turn −f(−x)** hide or show the two copies of the graph, which helps when the curves crowd each other.

The buttons at the top right zoom in and out, return to the starting view, save the graph as a picture and open the tool full screen. ▶ beside a slider runs it by itself, **Speed** sets how fast, and **Reset** puts back the sliders of the current tab.

Above the explanation, the **Concepts** tab holds a page that does not change with the controls: what even and odd mean, how the picture proves them, and why shifts break symmetry.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj7: {
      title: `Transforming and Breaking Symmetry`,
      content: `The sliders transform the base function into $f(x) = a \\cdot p(b(x - h)) + k$. They sit in two tabs:

• **Shifts: h, k** — $h$ moves the graph sideways and $k$ moves it up or down. A sideways shift moves the mirror line off the y-axis, so an even function stops being even; a vertical shift moves the centre of the half turn off the origin, so an odd function stops being odd.
• **Scales: a, b** — $a$ stretches or flips vertically and $b$ horizontally. They do not move the axes, so on their own they keep the symmetry: an even function stays even and an odd one stays odd.

Watch the verdict as you drag: the amber or teal copy peels away from the blue curve the moment the symmetry is lost.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj8: {
      title: `What Even and Odd Mean`,
      content: `An **even** function satisfies $f(-x) = f(x)$ for every $x$ in its [domain](!/functions/domain#1). Geometrically, folding the graph along the y-axis lands it exactly on itself. The y-axis is a mirror.

Classic examples: $x^2$, $x^4$, $|x|$, $\\cos x$, and more generally any polynomial whose terms all have even exponents.

An **odd** function satisfies $f(-x) = -f(x)$. Geometrically, rotating the graph 180° about the origin lands it on itself. Equivalently, the graph is symmetric under combined [reflection](!/functions/transformations#5) across both the x- and y-axes.

Classic examples: $x$, $x^3$, $\\sin x$, $\\tan x$, $1/x$, and any polynomial with only odd-exponent terms. Note that every odd function defined at $x = 0$ must satisfy $f(0) = -f(0)$, forcing $f(0) = 0$. Odd graphs always pass through the origin.

Most functions are **neither** even nor odd. The y-axis mirror and the origin rotation both land the graph somewhere new. This is the default state; even and odd are special properties only specific families have.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj9: {
      title: `Why Transformations Break Symmetry`,
      content: `Symmetry is a property of the function relative to specific axes — the y-axis for even, the origin for odd. Transformations move those axes around, and the symmetry breaks unless the transformation respects them.

Concretely, for $g(x) = a \\cdot f(b(x - h)) + k$:

• $h \\ne 0$ shifts the input axis. For an even base function whose mirror was the y-axis, the new mirror is now the line $x = h$. The curve is still symmetric, but not across $x = 0$, so $g(-x) \\ne g(x)$ in general.

• $k \\ne 0$ shifts every output. For an odd base function whose rotation center was the origin, the new rotation center is $(0, k)$. The graph is still 180°-symmetric, but about a point that is not the origin, so $g(-x) \\ne -g(x)$ in general.

• $a$ and $b$ rescale but do not move the axes. An [even function](!/functions/properties#1) flipped or rescaled vertically remains even (multiplying outputs preserves $f(-x) = f(x)$); an odd function rescaled or reflected remains odd.

The runtime verdict captures all of this automatically. You can use the sliders as a quick exploration of which transformations preserve which symmetries.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj10: {
      title: `Related Concepts and Tools`,
      content: `**[Even and Odd Functions](!/functions/properties#1)** — formal theory page covering definitions, proofs, sum and product rules for even and odd functions, and Fourier-series connections.

[Function Transformations](!/functions/visual-tools/transformations) — visualizer for $a$, $k$, $b$, $h$ alone, useful for separating the effects of each parameter before bringing symmetry on top.

[Domain of a Function](!/functions/visual-tools/domain) and [Range of a Function](!/functions/visual-tools/range) — companion visualizers in the same Function Properties group; together they characterize a function's structural features.

[Reflections](!/functions/visual-tools/reflections) — geometric operations on graphs; even and odd are the two special cases where a reflection or rotation lands the graph on itself.

**[Periodic Functions](!/functions/properties#15)** — a different kind of symmetry: $f(x + T) = f(x)$ for some period $T$. Sine and cosine are both periodic **and** have parity symmetry; most periodic functions only have one or the other.

[Inverse Functions](!/functions/visual-tools/inverse-function) — graph reflection across the line $y = x$; another kind of symmetric relationship between two functions, though strictly speaking not a symmetry of one graph alone.

**[Trigonometric Identities](!/trigonometry/identities)** — the identities $\\sin(-x) = -\\sin(x)$ and $\\cos(-x) = \\cos(x)$ are exactly the parity statements visualized here, written algebraically.

[Function Asymptotes](!/functions/visual-tools/asymptotes) — symmetry carries over to the [asymptotes](!/functions/properties#13): an odd function's vertical asymptotes come in $\\pm c$ pairs.

[Function Composition](!/functions/visual-tools/composition) — composing two odd functions gives an odd function, and any composition involving an even function is even.

[Functions Families Gallery](!/functions/visual-tools/types) — which families are even, which are odd, and which are neither, compared side by side.`,
      before: ``,
      after: ``,
      link: '',
    },

    obj11: {
      title: `Even Functions`,
      content: `Three functions in the menu satisfy $f(-x) = f(x)$ for every input: the [quadratic](!#symmetry-of-the-quadratic), the [absolute value](!#symmetry-of-the-absolute-value), and [cosine](!#symmetry-of-cosine). Their graphs are mirror-symmetric across the y-axis — fold the plane along the vertical axis and each curve lands on itself.

In the three-curve view this reads as a coincidence: the amber $f(-x)$ curve disappears underneath the blue $f$, while the teal $-f(x)$ hangs separate below. One overlap, one outsider — the even signature.`,
      before: ``, after: ``, link: '',
    },
    obj12: {
      title: `Symmetry of the Quadratic`,
      content: `The parabola is evenness at its most familiar: $(-x)^2 = x^2$, so negating the input changes nothing at all.`,
      before: ``,
      after: `The frozen scene shows the even signature exactly: amber hides under blue (the mirror image IS the curve), while the teal $-f(x)$ opens downward on its own. The derivation is one line — squaring destroys the sign before it can matter.

Every even power behaves identically, which is where the name "even" comes from: $x^2$, $x^4$, $x^6$ all fold onto themselves across the y-axis.

But evenness is fragile: nudge the parabola sideways with $h$ and the mirror match breaks instantly — the experiment [Transforming and Breaking Symmetry](!#transforming-and-breaking-symmetry) runs live.`,
      link: '',
    },
    obj13: {
      title: `Symmetry of the Absolute Value`,
      content: `The V-shape wears its evenness openly: $|-x| = |x|$ is practically the definition of the absolute value.`,
      before: ``,
      after: `Both arms of the V are each other's mirror image, meeting at the corner on the axis of symmetry itself. Amber under blue, teal inverted below — the same overlap pattern as the [quadratic](!#symmetry-of-the-quadratic), delivered by a piecewise function instead of a power.

The absolute value is the evenness **machine**: composing any function with $|x|$ on the input side manufactures an even result, which is exactly what the reflections tool demonstrates with $f(|x|)$.`,
      link: '',
    },
    obj14: {
      title: `Symmetry of Cosine`,
      content: `Cosine is the transcendental member of the even group: $\\cos(-x) = \\cos(x)$, a mirror symmetry the unit circle explains in one glance — angles $\\theta$ and $-\\theta$ share the same x-coordinate.`,
      before: ``,
      after: `The frozen wave shows amber vanished under blue along the entire axis — not just near the origin — and the teal flip riding exactly half a period out of phase.

Cosine's evenness is why it starts at a maximum: the curve must approach the y-axis identically from both sides, so the axis crossing is a turning point, never a slope.

Its partner [sine](!#symmetry-of-sine) carries the opposite parity — together they split every function on the circle into even and odd parts.`,
      link: '',
    },
    obj15: {
      title: `Odd Functions`,
      content: `Four families satisfy $f(-x) = -f(x)$: the [identity](!#symmetry-of-the-identity), the [cubic](!#symmetry-of-the-cubic), [sine](!#symmetry-of-sine), and the [reciprocal](!#symmetry-of-the-reciprocal). Their symmetry is rotational — spin the graph $180°$ about the origin and it lands on itself.

The three-curve view shows the odd signature: amber $f(-x)$ and teal $-f(x)$ coincide with **each other**, leaving the blue curve to match them as a rotated copy of itself. A different overlap than the even case — and the tool's verdict reads the difference automatically.`,
      before: ``, after: ``, link: '',
    },
    obj16: {
      title: `Symmetry of the Identity`,
      content: `The line $y = x$ is the smallest odd function: $-x$ is both $f(-x)$ and $-f(x)$, so the two comparison curves collapse into one.`,
      before: ``,
      after: `All the structure is visible at the origin: the line passes straight through it, as every odd function defined there must — $f(0) = -f(0)$ forces $f(0) = 0$.

The frozen scene shows amber and teal fused into a single line mirroring the blue one across the y-axis; rotating the picture half a turn about the origin swaps them back onto themselves.

Odd powers generalize the pattern: $x$, $x^3$, $x^5$ all rotate onto themselves, which is where "odd" gets its name — the [cubic](!#symmetry-of-the-cubic) is the next rung.`,
      link: '',
    },
    obj17: {
      title: `Symmetry of the Cubic`,
      content: `The cubic curls through the origin with point symmetry: $(-x)^3 = -x^3$, the sign passing cleanly through the odd power.`,
      before: ``,
      after: `Rotate the S-curve half a turn about the origin and it lands on itself — the rising right arm becomes the falling left arm. In the three-curve view, amber and teal trace one shared curve, the blue original's $180°$ twin.

The cubic also shows why odd functions have no choice at zero: the curve must pass through the origin, and its inflection sits exactly there.

Sums preserve the pattern: $x^3 + x$ stays odd, but add an even term — as in [the mixed polynomial](!#symmetry-of-the-mixed-polynomial) — and the parity shatters.`,
      link: '',
    },
    obj18: {
      title: `Symmetry of Sine`,
      content: `Sine is the wave with rotational symmetry: $\\sin(-x) = -\\sin(x)$, each crest on the right matched by a trough on the left.`,
      before: ``,
      after: `On the unit circle the identity is geometric: angles $\\theta$ and $-\\theta$ have opposite y-coordinates. On the graph it is the odd overlap — amber and teal sharing one curve, the blue wave rotating onto itself about the origin.

Sine and [cosine](!#symmetry-of-cosine) make the canonical even/odd pair, and their parities drive the trigonometric even-odd identities: every negative-angle formula in trigonometry is one of these two symmetries restated.`,
      link: '',
    },
    obj19: {
      title: `Symmetry of the Reciprocal`,
      content: `The hyperbola $1/x$ is odd around its own singularity: $1/(-x) = -1/x$, the two branches trading places under a half-turn.`,
      before: ``,
      after: `The first-quadrant branch rotates exactly onto the third-quadrant branch — origin symmetry that survives even though the function is not defined **at** the origin. Oddness never required $f(0)$ to exist; it only constrains the points that do.

The frozen view shows the familiar coincidence of amber and teal, here split across two disconnected pieces — a reminder that symmetry is a property of the whole point set, not of a connected curve.`,
      link: '',
    },
    obj20: {
      title: `Functions with Neither Symmetry`,
      content: `Four families answer "neither": the [square root](!#symmetry-of-the-square-root), the [exponential](!#symmetry-of-the-exponential), the [logarithm](!#symmetry-of-the-logarithm), and [the mixed polynomial](!#symmetry-of-the-mixed-polynomial) $x^2 + x$ — and they fail for three **different** reasons.

The root and the logarithm never get to take the test: their domains exclude the negative inputs the comparison needs. The exponential takes it and fails both halves. The mixed polynomial fails because its terms disagree — one even, one odd, no shared verdict. Three failure modes, all visible as three genuinely different curves in the frozen scenes.`,
      before: ``, after: ``, link: '',
    },
    obj21: {
      title: `Symmetry of the Square Root`,
      content: `The square root cannot be even or odd for the simplest reason: $\\sqrt{-x}$ does not exist where $\\sqrt{x}$ does — the comparison has nowhere to happen.`,
      before: ``,
      after: `The frozen scene shows the disqualification visually: blue lives on the right, amber entirely on the left, teal below-right — three curves with almost no common ground. Symmetry questions need a domain symmetric about zero, and $[0, \\infty)$ is anything but.

This is the "domain blocks the comparison" verdict in the tool — a third answer distinct from failing the test, because the test itself never runs.

The [logarithm](!#symmetry-of-the-logarithm) fails identically; one-sided domains and parity are simply incompatible.`,
      link: '',
    },
    obj22: {
      title: `Symmetry of the Exponential`,
      content: `The exponential takes the symmetry test on a full domain and fails both halves: $e^{-x} = 1/e^x$, which is neither $e^x$ nor $-e^x$.`,
      before: ``,
      after: `The three curves are three genuinely different objects: blue growth, amber decay (its y-axis mirror), and teal negative growth (its flip). No overlaps anywhere — the visual definition of "neither".

Yet the failure is structured: $e^{-x}$ is the **reciprocal** of $e^x$, a multiplicative symmetry the additive even/odd test cannot see. Some functions are asymmetric; the exponential is symmetric in a different currency.

Its even and odd parts have names — $\\cosh$ and $\\sinh$ — the standard decomposition applied to the most famous "neither" function.`,
      link: '',
    },
    obj23: {
      title: `Symmetry of the Logarithm`,
      content: `The logarithm shares the square root's disqualification: defined only for $x > 0$, it has no mirror-side values to compare.`,
      before: ``,
      after: `The frozen picture makes "neither" look like territory: blue climbs on the right, amber (the mirror $\\ln(-x)$) occupies the left half-plane, teal dives on the right — no two curves share a domain, let alone coincide.

The algebra line simply reports "undefined for $x > 0$" — the honest verdict when the comparison cannot be evaluated.

Interestingly, the amber curve $\\ln(-x)$ **is** a legitimate function — it is the [y-axis reflection](!#symmetry-of-the-square-root) of the logarithm — it just is not equal to the original, which is what evenness would demand.`,
      link: '',
    },
    obj24: {
      title: `Symmetry of the Mixed Polynomial`,
      content: `The sum $x^2 + x$ is the textbook parity-breaker: an even term plus an odd term, whose symmetries cancel rather than combine.`,
      before: ``,
      after: `Compute the test: $f(-x) = x^2 - x$. That matches neither $f(x) = x^2 + x$ nor $-f(x) = -x^2 - x$ — the even term keeps its sign, the odd term flips, and the mixture agrees with nothing.

The frozen scene shows three distinct parabolas, the amber one being the blue's mirror — a **shifted-looking** twin, not a coincident one.

The example generalizes into the decomposition theorem: every function splits uniquely as even part plus odd part — here literally $x^2$ plus $x$, the two terms this polynomial was built from.`,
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
      question: "What does the Function Symmetry Visualizer do?",
      answer: "It draws a function together with its mirror image in the y-axis, f(-x), and its half turn about the origin, -f(-x). When the function lies on its mirror it is even; when it lies on its half turn it is odd. The verdict is worked out on the transformed function every time a slider moves, so you can watch shifts break the symmetry."
    },
    obj2: {
      question: "What is an even function?",
      answer: "A function is even when f(-x) = f(x) for every x in its domain. Geometrically, the graph is symmetric across the y-axis — folding the plane along the y-axis lands the graph exactly on itself. Classic examples include x squared, the absolute value function, cosine, and any polynomial whose terms all have even exponents."
    },
    obj3: {
      question: "What is an odd function?",
      answer: "A function is odd when f(-x) = -f(x). Geometrically, the graph is symmetric about the origin — rotating it 180 degrees around the origin lands it back on itself. Classic examples include x, x cubed, sine, tangent, and the reciprocal function. Every odd function defined at zero must pass through the origin, since f(0) must equal -f(0)."
    },
    obj4: {
      question: "How do transformations affect symmetry?",
      answer: "Vertical and horizontal scaling preserve whatever symmetry the base function had. Horizontal shifts h break even symmetry because they move the mirror axis off the y-axis. Vertical shifts k break odd symmetry because they move the rotation center off the origin. The visualizer detects the symmetry of the transformed function at runtime, so the verdict can disagree with the family group when sliders break the symmetry."
    },
    obj5: {
      question: "Why does the tool draw two copies of the graph?",
      answer: "Because each symmetry is a coincidence with one copy. The mirror f(-x), dashed amber, lies on the graph exactly when the function is even; the half turn -f(-x), dashed teal, lies on it exactly when the function is odd. If neither does, the function is neither. Each copy can be hidden with its switch."
    },
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Function Symmetry Visualizer",
      "description": "Interactive visualizer for even, odd, and neither function symmetry. Plots f(x), f(-x), and -f(-x) together and detects which curves coincide.",
      "url": "https://www.learnmathclass.com/functions/visual-tools/symmetry",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Eleven base functions grouped by natural symmetry: even, odd, and neither",
        "Three curves on one graph: f(x), its mirror f(-x) and its half turn -f(-x)",
        "A verdict — even, odd, neither or both — worked out on the transformed function at every change",
        "The algebra for each base function: substitute -x, simplify, compare",
        "Shift sliders that break symmetry and scale sliders that keep it, in separate tabs",
        "A play button on every slider",
        "A Concepts tab on even and odd functions and why transformations break symmetry"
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
          "name": "Function Symmetry",
          "item": "https://www.learnmathclass.com/functions/visual-tools/symmetry"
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
  // three-curve scene + attached picture-reading panel, no link (own page).
  const EVEN_TEXT = 'Amber f(&#8722;x) hides under the blue curve &#8212; the mirror image IS the function &#8212; while teal &#8722;f(x) hangs separate.';
  const ODD_TEXT = 'Amber f(&#8722;x) and teal &#8722;f(x) trace one shared curve: the blue original&#8217;s half-turn twin.';
  const stateUnits = {
    quadratic: demoUnitFrame({ svg: symmetryDiagrams.quadratic, caption: 'x&#178;: even, frozen', text: EVEN_TEXT }),
    absolute: demoUnitFrame({ svg: symmetryDiagrams.absolute, caption: '|x|: even, frozen',
      text: 'Both arms mirror across the y-axis; amber under blue, the teal flip pointing down. The corner sits on the axis of symmetry itself.' }),
    cosine: demoUnitFrame({ svg: symmetryDiagrams.cosine, caption: 'cos(x): even, frozen',
      text: 'Amber vanished under blue along the whole wave; the teal flip rides half a period out of phase.' }),
    identity: demoUnitFrame({ svg: symmetryDiagrams.identity, caption: 'x: odd, frozen',
      text: 'Amber and teal fuse into one line &#8212; f(&#8722;x) and &#8722;f(x) are literally the same &#8212; mirroring the blue identity.' }),
    cubic: demoUnitFrame({ svg: symmetryDiagrams.cubic, caption: 'x&#179;: odd, frozen', text: ODD_TEXT }),
    sine: demoUnitFrame({ svg: symmetryDiagrams.sine, caption: 'sin(x): odd, frozen',
      text: 'Every right-side crest matched by a left-side trough; amber and teal share one curve.' }),
    reciprocal: demoUnitFrame({ svg: symmetryDiagrams.reciprocal, caption: '1/x: odd, frozen',
      text: 'The two branches rotate onto each other about the origin &#8212; symmetry surviving a hole at its own center.' }),
    sqrt: demoUnitFrame({ svg: symmetryDiagrams.sqrt, caption: '&#8730;x: neither, frozen',
      text: 'Blue on the right, amber marooned on the left, teal below: three curves with no common ground &#8212; the domain never allowed the test.' }),
    exponential: demoUnitFrame({ svg: symmetryDiagrams.exponential, caption: 'e&#739;: neither, frozen',
      text: 'Growth, decay, and negative growth &#8212; three genuinely different curves, no overlap anywhere.' }),
    logarithmic: demoUnitFrame({ svg: symmetryDiagrams.logarithmic, caption: 'ln(x): neither, frozen',
      text: 'Blue right, amber left, teal diving &#8212; no two curves even share a domain.' }),
    quadraticPlusLinear: demoUnitFrame({ svg: symmetryDiagrams.quadraticPlusLinear, caption: 'x&#178; + x: neither, frozen',
      text: 'Three distinct parabolas: the even term keeps its sign, the odd term flips, and the mixture agrees with nothing.' }),
  };

  // Canonical per-family explanations for the info panel's Family tab
  // (SSR/SEO-visible; the component has no built-in per-family texts).
  const explanations = {
    quadratic:
      '**Quadratic** $x^2$ — even: $(-x)^2 = x^2$, the sign destroyed before it can matter. Amber coincides with blue.\n\n' +
      '[Learn more about the quadratic](!#symmetry-of-the-quadratic) · [Even functions](!#even-functions)',
    absolute:
      '**Absolute value** $|x|$ — even by definition: $|-x| = |x|$. The evenness machine of the whole library.\n\n' +
      '[Learn more about the absolute value](!#symmetry-of-the-absolute-value) · [Even functions](!#even-functions)',
    cosine:
      '**Cosine** — even: angles $\\theta$ and $-\\theta$ share an x-coordinate on the unit circle, so $\\cos(-x) = \\cos(x)$.\n\n' +
      '[Learn more about cosine](!#symmetry-of-cosine) · [Even functions](!#even-functions)',
    identity:
      '**Identity** $x$ — odd, minimally: $f(-x)$ and $-f(x)$ are the same expression, $-x$.\n\n' +
      '[Learn more about the identity](!#symmetry-of-the-identity) · [Odd functions](!#odd-functions)',
    cubic:
      '**Cubic** $x^3$ — odd: the sign passes through the odd power, and the S-curve rotates onto itself about the origin.\n\n' +
      '[Learn more about the cubic](!#symmetry-of-the-cubic) · [Odd functions](!#odd-functions)',
    sine:
      '**Sine** — odd: $\\sin(-x) = -\\sin(x)$, opposite y-coordinates for opposite angles.\n\n' +
      '[Learn more about sine](!#symmetry-of-sine) · [Odd functions](!#odd-functions)',
    reciprocal:
      '**Reciprocal** $1/x$ — odd around its own singularity: the branches trade places under a half-turn.\n\n' +
      '[Learn more about the reciprocal](!#symmetry-of-the-reciprocal) · [Odd functions](!#odd-functions)',
    sqrt:
      '**Square root** $\\sqrt{x}$ — neither: the one-sided domain never lets the comparison run.\n\n' +
      '[Learn more about the square root](!#symmetry-of-the-square-root) · [Neither group](!#functions-with-neither-symmetry)',
    exponential:
      '**Exponential** $e^x$ — neither: $e^{-x} = 1/e^x$ fails both halves of the test; its even and odd parts are cosh and sinh.\n\n' +
      '[Learn more about the exponential](!#symmetry-of-the-exponential) · [Neither group](!#functions-with-neither-symmetry)',
    logarithmic:
      '**Logarithm** $\\ln(x)$ — neither: defined only for $x > 0$, so parity has no mirror side to check.\n\n' +
      '[Learn more about the logarithm](!#symmetry-of-the-logarithm) · [Neither group](!#functions-with-neither-symmetry)',
    quadraticPlusLinear:
      '**Mixed polynomial** $x^2 + x$ — neither: even term plus odd term, whose parities cancel rather than combine.\n\n' +
      '[Learn more about the mixed polynomial](!#symmetry-of-the-mixed-polynomial) · [Neither group](!#functions-with-neither-symmetry)',
  };

  const instructions = [
    'Pick a function in the **Base function** menu at the top; the groups **Even**, **Odd** and **Neither** name its natural symmetry. [Learn more about picking a function](!#picking-a-function)',
    'The graph shows $f(x)$ in blue, its mirror $f(-x)$ in dashed amber and its half turn $-f(-x)$ in dashed teal: blue and amber together mean even, blue and teal together mean odd. [Learn more about the three curves](!#the-three-curves-and-what-overlaps-mean)',
    'The explanation gives the verdict — even, odd, neither, or both — worked out on the transformed function. [Learn more about the verdict](!#the-verdict)',
    'The tabs **Shifts: h, k** and **Scales: a, b** hold the sliders of $f(x) = a \\cdot p(b(x - h)) + k$: shifts break symmetry, scales keep it. [Learn more about transforming](!#transforming-and-breaking-symmetry)',
    '▶ runs a slider by itself and **Reset** puts back the sliders of the tab; the switches hide either copy of the graph. [Learn more about the switches and the Concepts tab](!#switches-zoom-and-the-concepts-tab)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the Concept tool (ConceptShell with
     the symmetry data). It opens on Quadratic, tab Shifts: h, k. Range inputs:
     tab Shifts = 0 h, 1 k; tab Scales = 0 a, 1 b. The Base function menu is a <select>. */
  const demos = {
    'picking-a-function': {
      title: 'Picking a function',
      script: [
        { say: `PICK Cosine
Even: the amber mirror lies
right on the blue curve.` },
        { set: 'select', value: 'cosine' },
        { wait: 2800 },
        { say: `PICK Sine
Odd: now the teal half turn
lies on the blue curve.` },
        { set: 'select', value: 'sine' },
        { wait: 2800 },
        { say: `PICK Exponential
Neither: both copies
land somewhere else.` },
        { set: 'select', value: 'exponential' },
        { wait: 2800 },
      ],
    },
    'the-three-curves-and-what-overlaps-mean': {
      title: 'The three curves',
      script: [
        { say: `PICK Cubic
x³ is odd: blue and teal coincide,
the amber mirror does not.` },
        { set: 'select', value: 'cubic' },
        { wait: 3000 },
        { say: `UNTICK Half turn −f(−x)
Only f and its mirror are left:
they are clearly different.` },
        { set: { css: 'input[type="checkbox"]', nth: 1 }, value: false },
        { wait: 2800 },
      ],
    },
    'the-verdict': {
      title: 'Verdict and algebra',
      script: [
        { say: `PICK x² + x
(−x)² + (−x) = x² − x:
neither x² + x nor −x² − x.` },
        { set: 'select', value: 'tilted' },
        { wait: 3200 },
        { say: `PICK Absolute
|−x| = |x|: even.` },
        { set: 'select', value: 'absolute' },
        { wait: 2800 },
      ],
    },
    'transforming-and-breaking-symmetry': {
      title: 'Transforming and breaking symmetry',
      script: [
        { say: `DRAG h → 1.5
(x − 1.5)²: the mirror line moves to x = 1.5.
Verdict: neither.` },
        { slide: { range: 0 }, to: 1.5, ms: 1500 },
        { wait: 2800 },
        { say: `DRAG h → 0
Back on the y-axis: even again.` },
        { slide: { range: 0 }, to: 0, ms: 1200 },
        { wait: 2400 },
        { say: `TAP Scales: a, b
DRAG a → −2
Stretched and flipped: still even.` },
        { click: { button: 'Scales' } },
        { wait: 500 },
        { slide: { range: 0 }, to: -2, ms: 1500 },
        { wait: 2800 },
      ],
    },
  }

  return {
    props: {
      instructions,
      demos,
      relatedTools: getRelatedTools('functions-symmetry'),
      sectionsContent,
      introContent,
      faqQuestions,
      schemas,
      explanations,
      stateUnits,
      seoData: {
        title: "Function Symmetry Visualizer | Even, Odd, or Neither",
        description: "Plot f(x), f(-x), and -f(-x) together to see whether a function is even, odd, or neither. Watch transformations break symmetry in real time.",
        keywords: keyWords.join(", "),
        url: "/functions/visual-tools/symmetry",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="56" x2="74" y2="56" stroke="#B5D4F4" stroke-width="0.9"/><line x1="40" y1="10" x2="40" y2="64" stroke="#B5D4F4" stroke-width="1.1" stroke-dasharray="3,2.5"/><path d="M 14 20 Q 27 41 40 41" fill="none" stroke="#97C459" stroke-width="2"/><path d="M 40 41 Q 53 41 66 20" fill="none" stroke="#FAC775" stroke-width="2"/><path d="M 24 16 L 20 16 L 22 13 M 20 16 L 22 19" fill="none" stroke="#B5D4F4" stroke-width="1"/><path d="M 56 16 L 60 16 L 58 13 M 60 16 L 58 19" fill="none" stroke="#B5D4F4" stroke-width="1"/><line x1="20" y1="16" x2="60" y2="16" stroke="#B5D4F4" stroke-width="0.9" stroke-dasharray="2.5,2"/><text x="40" y="72" font-family="Georgia,serif" font-size="8" fill="#E6F1FB" text-anchor="middle" font-style="italic">even</text></svg>`,
        name: "Function Symmetry Visualizer",
        hubDescription: "See whether any function is even, odd, or neither by plotting f(x) alongside its y-axis reflection f(-x) and its origin rotation -f(-x) on one graph. Overlapping curves prove the symmetry visually, a verdict states the result, and the algebra for each base function walks through the test. Transformation sliders let you watch shifts break even or odd symmetry in real time.",
        category: "Function Properties",
        subCategory: ""
      },
    }
  }
}


export default function FunctionSymmetryPage({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      renderText={processContent}
    >
      <ConceptShell concept={symmetryConcept} height={560} />
    </ToolDemoPlayer>
  )
  const withDemo = (row) => ({ ...row, content: [demo(row.id), ...row.content] })


  const unit = (key) => <div key={'u-' + key} dangerouslySetInnerHTML={{ __html: stateUnits[key] }} />;

  const genericSections = [
    { id:'getting-started-with-the-visualizer', title:sectionsContent.obj1.title, link:sectionsContent.obj1.link, content:[sectionsContent.obj1.content] },
    { id:'picking-a-function', title:sectionsContent.obj2.title, link:sectionsContent.obj2.link, content:[demo('picking-a-function'), sectionsContent.obj2.content] },
    { id:'the-three-curves-and-what-overlaps-mean', title:sectionsContent.obj3.title, link:sectionsContent.obj3.link, content:[demo('the-three-curves-and-what-overlaps-mean'), sectionsContent.obj3.content] },
    { id:'the-verdict', title:sectionsContent.obj4.title, link:sectionsContent.obj4.link, content:[demo('the-verdict'), sectionsContent.obj4.content] },
    { id:'the-algebra-for-each-function', title:sectionsContent.obj5.title, link:sectionsContent.obj5.link, content:[sectionsContent.obj5.content] },
    { id:'switches-zoom-and-the-concepts-tab', title:sectionsContent.obj6.title, link:sectionsContent.obj6.link, content:[sectionsContent.obj6.content] },
    { id:'transforming-and-breaking-symmetry', title:sectionsContent.obj7.title, link:sectionsContent.obj7.link, content:[demo('transforming-and-breaking-symmetry'), sectionsContent.obj7.content] },
    { id:'what-even-and-odd-mean', title:sectionsContent.obj8.title, link:sectionsContent.obj8.link, content:[sectionsContent.obj8.content] },
    { id:'why-transformations-break-symmetry', title:sectionsContent.obj9.title, link:sectionsContent.obj9.link, content:[sectionsContent.obj9.content] },
    { id:'even-functions', title:sectionsContent.obj11.title, link:sectionsContent.obj11.link, content:[sectionsContent.obj11.content] },
    { id:'symmetry-of-the-quadratic', title:sectionsContent.obj12.title, link:sectionsContent.obj12.link, content:[sectionsContent.obj12.content, unit('quadratic'), sectionsContent.obj12.after] },
    { id:'symmetry-of-the-absolute-value', title:sectionsContent.obj13.title, link:sectionsContent.obj13.link, content:[sectionsContent.obj13.content, unit('absolute'), sectionsContent.obj13.after] },
    { id:'symmetry-of-cosine', title:sectionsContent.obj14.title, link:sectionsContent.obj14.link, content:[sectionsContent.obj14.content, unit('cosine'), sectionsContent.obj14.after] },
    { id:'odd-functions', title:sectionsContent.obj15.title, link:sectionsContent.obj15.link, content:[sectionsContent.obj15.content] },
    { id:'symmetry-of-the-identity', title:sectionsContent.obj16.title, link:sectionsContent.obj16.link, content:[sectionsContent.obj16.content, unit('identity'), sectionsContent.obj16.after] },
    { id:'symmetry-of-the-cubic', title:sectionsContent.obj17.title, link:sectionsContent.obj17.link, content:[sectionsContent.obj17.content, unit('cubic'), sectionsContent.obj17.after] },
    { id:'symmetry-of-sine', title:sectionsContent.obj18.title, link:sectionsContent.obj18.link, content:[sectionsContent.obj18.content, unit('sine'), sectionsContent.obj18.after] },
    { id:'symmetry-of-the-reciprocal', title:sectionsContent.obj19.title, link:sectionsContent.obj19.link, content:[sectionsContent.obj19.content, unit('reciprocal'), sectionsContent.obj19.after] },
    { id:'functions-with-neither-symmetry', title:sectionsContent.obj20.title, link:sectionsContent.obj20.link, content:[sectionsContent.obj20.content] },
    { id:'symmetry-of-the-square-root', title:sectionsContent.obj21.title, link:sectionsContent.obj21.link, content:[sectionsContent.obj21.content, unit('sqrt'), sectionsContent.obj21.after] },
    { id:'symmetry-of-the-exponential', title:sectionsContent.obj22.title, link:sectionsContent.obj22.link, content:[sectionsContent.obj22.content, unit('exponential'), sectionsContent.obj22.after] },
    { id:'symmetry-of-the-logarithm', title:sectionsContent.obj23.title, link:sectionsContent.obj23.link, content:[sectionsContent.obj23.content, unit('logarithmic'), sectionsContent.obj23.after] },
    { id:'symmetry-of-the-mixed-polynomial', title:sectionsContent.obj24.title, link:sectionsContent.obj24.link, content:[sectionsContent.obj24.content, unit('quadraticPlusLinear'), sectionsContent.obj24.after] },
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
      <h1 className='title' style={{marginTop:'0px',marginBottom:'0px'}}>Function Symmetry</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#2563EB' />
   </div>
   <br/>
      <br/>
      <div style={{ width: '94%', maxWidth: 1280, margin: '0 auto 300px' }}>
        <ConceptShell concept={symmetryConcept} height={660} />
        <ToolLinks url="/functions/visual-tools/symmetry" />
      </div>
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