
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import TrigFunctionsExplorer from '../../../../app/components/trigonometry/TrigFunctionsExplorer'
import SiblingsNav from '../../../../app/components/SiblingsNav'
import SiblingsNavStandalone from '../../../../app/components/SiblingsNavStandalone'
import graphDiagrams from '../../../../app/components/trigonometry/trigFunctionsGraphDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'







export async function getStaticProps(){

  const keyWords = [
    'trigonometric functions graphs',
    'trig functions visualizer',
    'sine cosine tangent graph',
    'interactive trig graphs',
    'sin cos tan plotter',
    'csc sec cot graphs',
    'reciprocal trig functions',
    'period amplitude visualizer',
    'unit circle to graph',
    'trig function calculator',
    'angle radian degree graph',
    'asymptotes trigonometry',
    'trig function range',
    'visualize sine wave',
    'trigonometry learning tool'
  ]

    const sectionsContent={

    obj0:{
      title:`Key Terms`,
      content:`• [Period](!/trigonometry/definitions#period) — the smallest positive value $T$ such that $f(\\theta + T) = f(\\theta)$ for all $\\theta$. $\\sin$, $\\cos$, $\\sec$, $\\csc$ have [period](!/trigonometry/graphs#7) $2\\pi$; $\\tan$ and $\\cot$ have period $\\pi$.
• [Amplitude](!/trigonometry/definitions#amplitude) — half the distance between the maximum and minimum values. Defined for bounded functions only ($\\sin$ and $\\cos$ have [amplitude](!/trigonometry/graphs#6) $1$).
• [Range](!/trigonometry/functions#8) — the set of output values. $\\sin$ and $\\cos$: $[-1, 1]$. $\\sec$ and $\\csc$: $(-\\infty, -1] \\cup [1, \\infty)$. $\\tan$ and $\\cot$: all real numbers.
• [Asymptote](!/trigonometry/properties#5) — a vertical line the graph approaches but never crosses. Occurs where the function is undefined (denominator equals zero).
• [Zero](!/trigonometry/properties#4) — input value where the function equals zero. The x-axis intercepts of the curve.`,
      before:``,
      after:``,
      link:'',
    },
    obj1:{
      title:`Selecting a Function`,
      content:`The **Function** row in the controls offers six buttons — [sine](!#the-graph-of-sine), [cosine](!#the-graph-of-cosine), [tangent](!#the-graph-of-tangent), [cosecant](!#the-graph-of-cosecant), [secant](!#the-graph-of-secant), and [cotangent](!#the-graph-of-cotangent). Click any button to switch the graph instantly.

What changes when you switch:
• The plotted curve redraws with the function's characteristic shape.
• The result expression updates to use the new function name.
• The explanation panel on the right replaces its text with definitions and key features for the chosen function.

The selected function stays highlighted in dark blue, making it easy to track which curve you are viewing during a comparison session.`,
      before:``,
      after:``,
      link:'',
    },
    obj2:{
      title:`Switching Between Degrees and Radians`,
      content:`The **Unit** toggle switches the x-axis labeling and the [angle](!/trigonometry#angles) input between **deg** and **rad**.

How the conversion works:
• The underlying angle is stored internally and does not change when you switch units.
• In **deg** mode, presets show $0°$, $30°$, $45°$, $60°$, $90°$, $180°$, $270°$, $360°$.
• In **rad** mode, presets show $0$, $\\pi/6$, $\\pi/4$, $\\pi/3$, $\\pi/2$, $\\pi$, $3\\pi/2$, $2\\pi$.

Use [radians](!/trigonometry/degrees-radians#2) when working with calculus, periodicity proofs, or the **unit circle**, and [degrees](!/trigonometry/degrees-radians#1) when the problem comes from geometry or applied measurement.`,
      before:``,
      after:``,
      link:'',
    },
    obj3:{
      title:`Setting the Angle`,
      content:`Three input methods control the current angle, all linked together:

• **Slider** — drag horizontally for a continuous sweep from $-360°$ to $+360°$ in steps of $1°$.
• **Number input** — type an exact value. The unit symbol next to the box reflects the active unit.
• **Quick presets** — click any of the eight buttons to jump to a special angle.

Watching the result value update as you drag the slider builds strong intuition for how each function changes with $\\theta$. Try dragging through a full period for $\\sin$ to see the wave shape emerge.`,
      before:``,
      after:``,
      link:'',
    },
    obj4:{
      title:`Reading the Result Display`,
      content:`The **Result** field in the upper-right of the controls panel shows the current evaluation in the form:

$$f(\\theta) = \\text{value}$$

For example, with $\\sin$ selected and the angle at $\\pi/2$, the display reads $\\sin(\\pi/2) = 1.0000$.

Key behaviors:
• Values are rounded to four decimal places.
• Radian angles are formatted as fractions of $\\pi$ when possible (e.g., $\\pi/4$, $3\\pi/2$).
• When the function is mathematically undefined at the chosen angle, the display reads "undefined" instead of a number.

This makes the explorer useful as a quick lookup tool while still showing the underlying graph context.`,
      before:``,
      after:``,
      link:'',
    },
    obj5:{
      title:`Reading the Graph`,
      content:`The graph plots the selected function across a range of angle values, with a vertical marker showing your current $\\theta$.

What to look for:
• **Wave shape** — $\\sin$ and $\\cos$ trace smooth bounded oscillations between $-1$ and $1$.
• [Asymptotes](!#asymptotes-and-undefined-points) — $\\tan$, $\\cot$, $\\sec$, $\\csc$ shoot to $\\pm\\infty$ at the angles where their denominators vanish.
• [Periodicity](!#period-amplitude-and-range) — the same pattern repeats. Compare $\\theta$ and $\\theta + 2\\pi$ to confirm.
• **Zeros** — points where the curve crosses the x-axis.

Sliding the angle input animates the marker along the curve, anchoring numerical output to its visual position. Drag the plot sideways to pan the visible range, and use the mouse wheel over it — or the **x+**, **x−**, **y+** and **y−** buttons above it — to zoom in or out; **Reset** returns to the default window.`,
      before:``,
      after:``,
      link:'',
    },
    obj6:{
      title:`Comparing Functions Side by Side`,
      content:`Although only one function is shown at a time, you can build a mental overlay quickly:

• Pick a fixed angle, then click each function button in sequence and note the result values.
• Use $\\pi/4$ ($45°$) to see that $\\sin$ and $\\cos$ both equal $\\sqrt{2}/2$, while $\\tan$ equals $1$.
• At $\\pi/2$ ($90°$), $\\sin$ peaks at $1$, $\\cos$ hits zero, and $\\tan$ becomes undefined.
• Comparing $\\sin$ with $\\csc$ (or $\\cos$ with $\\sec$) at the same angle highlights the [reciprocal relationship](!#what-are-trigonometric-functions): their product equals $1$ wherever both are defined.

This pattern of stepping through functions at fixed angles is one of the fastest ways to internalize trig identities.`,
      before:``,
      after:``,
      link:'',
    },
    obj7:{
      title:`What Are Trigonometric Functions?`,
      content:`A **trigonometric function** assigns a numeric value to every angle. The three primary functions come from the **unit circle**: for a point at angle $\\theta$ on the circle, $\\cos\\theta$ is its x-coordinate, $\\sin\\theta$ is its y-coordinate, and $\\tan\\theta = \\sin\\theta / \\cos\\theta$.

The three reciprocal functions follow directly:
• $\\csc\\theta = 1/\\sin\\theta$
• $\\sec\\theta = 1/\\cos\\theta$
• $\\cot\\theta = 1/\\tan\\theta$

For full theory and definitions, see the **trigonometric functions theory page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj8:{
      title:`Period, Amplitude, and Range`,
      content:`Three properties summarize the global behavior of each function:

• **Period** — how often the pattern repeats. $\\sin$, $\\cos$, $\\sec$, $\\csc$ repeat every $2\\pi$; $\\tan$ and $\\cot$ repeat every $\\pi$.
• **Amplitude** — half the peak-to-trough distance, defined only for bounded functions. $\\sin$ and $\\cos$ have amplitude $1$.
• **Range** — the set of possible output values. $\\sin$ and $\\cos$ stay in $[-1, 1]$; $\\sec$ and $\\csc$ live outside $(-1, 1)$; $\\tan$ and $\\cot$ cover all real numbers.

For full coverage with proofs and transformations, see the **period and amplitude page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj9:{
      title:`Asymptotes and Undefined Points`,
      content:`Four of the six functions have **vertical asymptotes** — vertical lines the graph approaches but never crosses, marking inputs where the function is undefined:

• $\\tan\\theta$ and $\\sec\\theta$ are undefined where $\\cos\\theta = 0$, i.e., at $\\theta = \\pi/2 + \\pi k$.
• $\\cot\\theta$ and $\\csc\\theta$ are undefined where $\\sin\\theta = 0$, i.e., at $\\theta = \\pi k$.

The explorer reports "undefined" at these inputs and the curve appears to break in the graph. For a deeper look at why these gaps appear, see the **trig identities page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj10:{
      title:`Related Concepts and Tools`,
      content:`Continue exploring with these connected resources:

• [Unit Circle](!/visual-tools/unit-circle) — the geometric source of every trig function value.
• [Angle Explorer](!/trigonometry/visual-tools/angle-explorer) — visualize angles, quadrants, [reference angles](!/trigonometry/unit-circle#5), and related-angle relationships.
• **[Trigonometric Identities](!/trigonometry/identities)** — Pythagorean, reciprocal, quotient, and angle-sum formulas.
• [Inverse Trigonometric Functions](!/trigonometry/visual-tools/inverse-functions) — arcsin, arccos, arctan and their restricted domains, built step by step: line test, restriction, reflection across $y = x$.
• **Trig Equations Solver** — practice solving equations involving [sine](!/trigonometry/functions#1), [cosine](!/trigonometry/functions#2), and [tangent](!/trigonometry/functions#3).
• **[Special Angles Table](!/tables/special-angles)** — exact values at $0°$, $30°$, $45°$, $60°$, $90°$, and beyond.
• [Function Signs by Quadrant](!/trigonometry/visual-tools/functions-signs) — why each curve sits above or below the axis in each quadrant.
• [Trigonometric Function Parameters](!/trigonometry/visual-tools/function-parameters) — the next step from these six graphs: change $A$, $B$, $C$ and $D$ in $y = Af(Bx - C) + D$ and watch amplitude, period, phase shift and midline move on one curve.
• [Basic Trigonometric Identities](!/trigonometry/visual-tools/basic-identities) — the six functions defined on the unit circle, then traced onto these graphs.
• **Identity explorers** — the [Pythagorean Identities](!/trigonometry/visual-tools/pythagorean-identities), [Double Angle Identities](!/trigonometry/visual-tools/double-angle-identities), [Half Angle Identities](!/trigonometry/visual-tools/half-angle-identities), [Negative Angle Identities](!/trigonometry/visual-tools/negative-angle-identities) and [Supplementary Angle Identities](!/trigonometry/visual-tools/supplementary-angle-identities) tools, each of which can be read off these curves.`,
      before:``,
      after:``,
      link:'',
    },

    obj11:{
      title:`The Graph of Sine`,
      content:`**Sine** traces the classic bounded wave: the y-coordinate of the unit-circle point, plotted against the angle. Its graph oscillates smoothly between $-1$ and $1$ with no breaks and no asymptotes.`,
      before:``,
      after:`Key features, all visible in the frozen graph: period $2\\pi$ ($360°$), amplitude $1$, zeros at every integer multiple of $\\pi$, maxima at $\\pi/2 + 2\\pi k$ and minima at $-\\pi/2 + 2\\pi k$. The marker sits at $\\theta = 60°$, where $\\sin\\theta = \\sqrt{3}/2 \\approx 0.866$.

Sine is an odd function — the graph has point symmetry through the origin — and it is the [cosine](!#the-graph-of-cosine) curve shifted right by $\\pi/2$. Its reciprocal is [cosecant](!#the-graph-of-cosecant), whose asymptotes stand exactly at sine's zeros.`,
      link:'',
    },
    obj12:{
      title:`The Graph of Cosine`,
      content:`**Cosine** is the x-coordinate of the unit-circle point: the same bounded wave as sine, but starting from its maximum of $1$ at $\\theta = 0$.`,
      before:``,
      after:`Key features: period $2\\pi$, amplitude $1$, zeros at $\\pi/2 + \\pi k$, maxima at $2\\pi k$, minima at $\\pi + 2\\pi k$. At the frozen $\\theta = 60°$ the marker reads $\\cos\\theta = 1/2$.

Cosine is an even function — mirror-symmetric about the y-axis — and equals [sine](!#the-graph-of-sine) shifted left by $\\pi/2$. Its reciprocal is [secant](!#the-graph-of-secant), which diverges precisely at cosine's zeros.`,
      link:'',
    },
    obj13:{
      title:`The Graph of Tangent`,
      content:`**Tangent** is the ratio $\\sin\\theta / \\cos\\theta$ — the slope of the unit-circle ray — and its graph is a family of increasing branches separated by vertical asymptotes.`,
      before:``,
      after:`Key features: period $\\pi$ — half that of sine and cosine — with asymptotes at $\\pi/2 + \\pi k$ (where $\\cos\\theta = 0$), zeros at $\\pi k$, and a range covering all real numbers. At the frozen $\\theta = 60°$, $\\tan\\theta = \\sqrt{3} \\approx 1.732$.

Each branch climbs from $-\\infty$ to $+\\infty$ across its interval. The reciprocal is [cotangent](!#the-graph-of-cotangent), whose branches fall instead of climb and whose asymptotes sit at tangent's zeros.`,
      link:'',
    },
    obj14:{
      title:`The Graph of Cosecant`,
      content:`**Cosecant** is $1/\\sin\\theta$: a train of U-shaped branches that open away from the x-axis, riding on the peaks and valleys of the sine wave.`,
      before:``,
      after:`Key features: period $2\\pi$, vertical asymptotes at $\\pi k$ (where $\\sin\\theta = 0$), and a range of $(-\\infty, -1] \\cup [1, \\infty)$ — the curve never enters the open band between $-1$ and $1$. At the frozen $\\theta = 60°$, $\\csc\\theta = 2/\\sqrt{3} \\approx 1.155$.

Each branch touches $\\pm 1$ exactly where [sine](!#the-graph-of-sine) peaks, since a maximum of sine is a minimum of its reciprocal.`,
      link:'',
    },
    obj15:{
      title:`The Graph of Secant`,
      content:`**Secant** is $1/\\cos\\theta$: the same U-branch architecture as cosecant, positioned over the cosine wave instead.`,
      before:``,
      after:`Key features: period $2\\pi$, vertical asymptotes at $\\pi/2 + \\pi k$ (where $\\cos\\theta = 0$), range $(-\\infty, -1] \\cup [1, \\infty)$. At the frozen $\\theta = 60°$, $\\sec\\theta = 2$ exactly — the reciprocal of $\\cos 60° = 1/2$.

Its branches touch $\\pm 1$ at [cosine's](!#the-graph-of-cosine) extremes, and its asymptotes coincide with [tangent's](!#the-graph-of-tangent), since both divide by $\\cos\\theta$.`,
      link:'',
    },
    obj17:{
      title:`The Explanations Panel`,
      content:`The **Explanations** card on the right of the tool always describes the function that is currently selected. Switching the **Function** row rewrites it: sine and cosine are described as coordinates on the unit circle, tangent and cotangent as ratios with their asymptotes, and the three reciprocals by the function they invert.

Each explanation states the facts a reader needs to read the graph: the range, the period, where the zeros are, where the maxima and minima sit, and where the function is undefined. Those are exactly the features to look for on the curve — the card and the plot are meant to be read together.

The card does not change with the angle. It describes the function as a whole; the **Result** field and the marker on the curve describe the current value. Keep both in view: pick a function, read what the card says about it, then drag the angle and watch the curve do what the card promised.

Each explanation ends with a link to the full treatment of that function further down this page, where the graph is frozen at $60°$ and every feature is annotated.`,
      before:``,
      after:``,
      link:'',
    },
    obj16:{
      title:`The Graph of Cotangent`,
      content:`**Cotangent** is $\\cos\\theta / \\sin\\theta$ — tangent inverted — and its graph is a family of strictly decreasing branches.`,
      before:``,
      after:`Key features: period $\\pi$, vertical asymptotes at $\\pi k$ (where $\\sin\\theta = 0$), zeros at $\\pi/2 + \\pi k$, range all real numbers. At the frozen $\\theta = 60°$, $\\cot\\theta = 1/\\sqrt{3} \\approx 0.577$.

Cotangent's asymptotes stand at [tangent's](!#the-graph-of-tangent) zeros and vice versa — the two graphs interlock — and it shares its asymptote positions with [cosecant](!#the-graph-of-cosecant), its partner in dividing by $\\sin\\theta$.`,
      link:'',
    },

  }


  const faqQuestions = {
    obj1: {
      question: "Which trigonometric functions can I graph?",
      answer: "All six standard functions: sine, cosine, tangent, cosecant, secant, and cotangent. Click any function button to redraw the graph and update the explanation panel with that function's key properties."
    },
    obj2: {
      question: "Can I switch between degrees and radians?",
      answer: "Yes. The unit toggle switches the angle input, the preset buttons, and the result display between degrees and radians. The underlying angle is preserved during the switch, so only the labels and formatting change."
    },
    obj3: {
      question: "Why does the result sometimes say undefined?",
      answer: "Tangent and secant are undefined where cosine equals zero, and cotangent and cosecant are undefined where sine equals zero. At these angles the function values diverge to infinity, and the explorer reports undefined instead of a number."
    },
    obj4: {
      question: "How do I see the period of a function?",
      answer: "Drag the angle slider through a full sweep and watch the result oscillate. Sine, cosine, secant, and cosecant repeat every 2 pi radians (360 degrees). Tangent and cotangent repeat every pi radians (180 degrees)."
    },
    obj5: {
      question: "What are the quick angle presets for?",
      answer: "The presets jump to commonly used angles like 0, pi over 6, pi over 4, pi over 3, pi over 2, pi, 3 pi over 2, and 2 pi. These are the special angles whose trig values appear in exact form on the unit circle."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Interactive Trigonometric Functions Graphs",
      "description": "Graph and evaluate sin, cos, tan, csc, sec, and cot interactively. Switch units, drag the angle, and explore period, range, and asymptotes in real time.",
      "url": "https://www.learnmathclass.com/trigonometry/visual-tools/functions-graphs",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Six function buttons covering sin, cos, tan, csc, sec, and cot",
        "Degree and radian unit toggle with synchronized inputs",
        "Continuous angle slider from minus 360 to plus 360 degrees",
        "Numeric angle input with live unit-aware formatting",
        "Eight quick preset angles per unit covering all special positions",
        "Live result expression with four-decimal precision and undefined detection",
        "Per-function explanation panel describing range, period, zeros, and asymptotes"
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
          "name": "Trigonometry",
          "item": "https://www.learnmathclass.com/trigonometry"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Visual Tools",
          "item": "https://www.learnmathclass.com/trigonometry/visual-tools"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Trigonometric Functions Graphs",
          "item": "https://www.learnmathclass.com/trigonometry/visual-tools/functions-graphs"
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


  const introContent = {
  id: "intro",
  title: "",
  content: ``
}




  // Canonical explanations (verbatim from the component defaults, kept there as
  // fallback) plus same-page anchors to each function’s full section.
  // Framed illustration units for the per-state sections (Line 1 v5): frozen
  // graph + attached picture-reading panel, one frame, no link (own page).
  const stateUnits = {
    sin: demoUnitFrame({ svg: graphDiagrams.sin, caption: 'y = sin &#952;, frozen at &#952; = 60&#176;',
      text: 'The bounded wave between &#8722;1 and 1; the marker rides at 60&#176;, where sin &#952; = &#8730;3/2 &#8776; 0.866.' }),
    cos: demoUnitFrame({ svg: graphDiagrams.cos, caption: 'y = cos &#952;, frozen at &#952; = 60&#176;',
      text: 'The same wave started from its maximum at &#952; = 0; at the marker, cos &#952; = 1/2 exactly.' }),
    tan: demoUnitFrame({ svg: graphDiagrams.tan, caption: 'y = tan &#952;, frozen at &#952; = 60&#176;',
      text: 'Climbing branches fenced by asymptotes &#960; apart; at the marker, tan &#952; = &#8730;3 &#8776; 1.732.' }),
    csc: demoUnitFrame({ svg: graphDiagrams.csc, caption: 'y = csc &#952;, frozen at &#952; = 60&#176;',
      text: 'U-branches opening away from the axis, asymptotes standing at sine&#8217;s zeros; the marker reads csc &#952; &#8776; 1.155.' }),
    sec: demoUnitFrame({ svg: graphDiagrams.sec, caption: 'y = sec &#952;, frozen at &#952; = 60&#176;',
      text: 'The same U-branch architecture positioned over the cosine wave; at the marker, sec &#952; = 2 exactly.' }),
    cot: demoUnitFrame({ svg: graphDiagrams.cot, caption: 'y = cot &#952;, frozen at &#952; = 60&#176;',
      text: 'Strictly falling branches interlocking with tangent&#8217;s; the marker reads cot &#952; = 1/&#8730;3 &#8776; 0.577.' }),
  };

  const instructions = [
    'The **Function** row switches the curve between $\\sin$, $\\cos$, $\\tan$, $\\csc$, $\\sec$ and $\\cot$. The angle stays where it is, so the new curve appears with the marker at the same $\\theta$. [Learn more about selecting a function](!#selecting-a-function)',
    'The **Unit** buttons switch every angle on the page between degrees and radians: the axis labels, the angle box, the preset buttons and the result. [Learn more about degrees and radians](!#switching-between-degrees-and-radians)',
    'Drag the **Angle** slider, or type an exact value in the box beside it, to move the marker along the curve from $-360°$ to $360°$. [Learn more about setting the angle](!#setting-the-angle)',
    'The **Quick** buttons jump straight to the special angles $0$, $\\frac{\\pi}{6}$, $\\frac{\\pi}{4}$, $\\frac{\\pi}{3}$, $\\frac{\\pi}{2}$, $\\pi$, $\\frac{3\\pi}{2}$ and $2\\pi$. [Learn more about the presets](!#setting-the-angle)',
    'The **Result** field reads the current value, such as $\\sin(\\frac{\\pi}{2}) = 1.0000$, and says **undefined** where the function has no value. [Learn more about the result display](!#reading-the-result-display)',
    'On the graph, the red marker sits at the current angle and dashed lines mark asymptotes. Drag the plot to pan, scroll or use the **x±** and **y±** buttons to zoom, and **Reset** to restore the view. [Learn more about reading the graph](!#reading-the-graph)',
    'Hold the angle fixed and click through the functions to compare their values at one point — the fastest way to see reciprocal and quotient relationships. [Learn more about comparing functions](!#comparing-functions-side-by-side)',
    'The **Explanations** card describes the selected function: range, period, zeros, extrema and undefined points. [Learn more about the explanations panel](!#the-explanations-panel)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real TrigFunctionsExplorer.
     One range input (angle, -360..360). Starts at 90 degrees, radians. */
  const demos = {
    'selecting-a-function': {
      title: 'The function row',
      script: [
        { say: `TAP cos
Graph redraws: cosine wave.
Marker stays at the same angle.` },
        { click: { button: 'cos', exact: true } },
        { wait: 2200 },
        { say: `TAP tan
Branches + dashed asymptotes.
Result: tan(π/2) = undefined.` },
        { click: { button: 'tan', exact: true } },
        { wait: 2400 },
        { say: `TAP csc
U-shaped branches.
1/sin. Asymptotes where sin = 0.` },
        { click: { button: 'csc', exact: true } },
        { wait: 2400 },
        { say: `TAP cot
Falling branches.
cot(π/2) = 0. Crosses the axis here.` },
        { click: { button: 'cot', exact: true } },
        { wait: 2400 },
        { say: `TAP sin
Back to the wave.
sin(π/2) = 1. The peak.` },
        { click: { button: 'sin', exact: true } },
        { wait: 2200 },
      ],
    },
    'setting-the-angle': {
      title: 'Angle, units and presets',
      script: [
        { say: `DRAG ANGLE → 30°
Marker slides along the curve.
Result: sin(π/6) = 0.5000.` },
        { slide: { range: 0 }, to: 30, ms: 1500 },
        { wait: 2200 },
        { say: `TAP deg
Axis, box, presets, result: all in degrees.
sin(30°) = 0.5000.` },
        { click: { button: 'deg', exact: true } },
        { wait: 2400 },
        { say: `TAP PRESET 45°
Jump to a special angle.
sin(45°) = 0.7071.` },
        { click: { button: '45°', exact: true } },
        { wait: 2400 },
        { say: `DRAG ANGLE → 210°
Marker drops below the axis.
sin(210°) = −0.5000. Quadrant III.` },
        { slide: { range: 0 }, to: 210, ms: 1500 },
        { wait: 2400 },
        { say: `TAP rad
Same angle, radian labels: 7π/6.
Presets relabel in π.` },
        { click: { button: 'rad', exact: true } },
        { wait: 2400 },
      ],
    },
    'reading-the-result-display': {
      title: 'Result and comparison',
      script: [
        { say: `TAP PRESET π/4
Result: sin(π/4) = 0.7071.` },
        { click: { button: 'π/4', exact: true } },
        { wait: 2200 },
        { say: `TAP cos
Same angle. cos(π/4) = 0.7071.
Equal to sin here.` },
        { click: { button: 'cos', exact: true } },
        { wait: 2400 },
        { say: `TAP tan
tan(π/4) = 1.0000.
sin ÷ cos = 1.` },
        { click: { button: 'tan', exact: true } },
        { wait: 2400 },
        { say: `TAP PRESET π/2
tan(π/2) = undefined.
Marker on an asymptote.` },
        { click: { button: 'π/2', exact: true } },
        { wait: 2400 },
        { say: `TAP cot
cot(π/2) = 0.0000.
Reciprocal turns ∞ into 0.` },
        { click: { button: 'cot', exact: true } },
        { wait: 2400 },
      ],
    },
  }

  const explanations = {
    sin: `**sin(θ)** is the y-coordinate of the point on the unit circle at angle θ. Range: [-1, 1]. Period: 2π. Zeros at integer multiples of π. Maxima at π/2 + 2πk, minima at -π/2 + 2πk. [Full treatment](!#the-graph-of-sine)`,
    cos: `**cos(θ)** is the x-coordinate of the point on the unit circle at angle θ. Range: [-1, 1]. Period: 2π. Zeros at π/2 + πk. Maxima at 2πk, minima at π + 2πk. [Full treatment](!#the-graph-of-cosine)`,
    tan: `**tan(θ) = sin(θ) / cos(θ)**. Period: π. Vertical asymptotes where cos(θ) = 0, i.e. at π/2 + πk. Range: all real numbers. Zeros at integer multiples of π. [Full treatment](!#the-graph-of-tangent)`,
    csc: `**csc(θ) = 1 / sin(θ)**. Period: 2π. Vertical asymptotes where sin(θ) = 0. Range: (-∞, -1] ∪ [1, ∞). Reciprocal of sin. [Full treatment](!#the-graph-of-cosecant)`,
    sec: `**sec(θ) = 1 / cos(θ)**. Period: 2π. Vertical asymptotes where cos(θ) = 0. Range: (-∞, -1] ∪ [1, ∞). Reciprocal of cos. [Full treatment](!#the-graph-of-secant)`,
    cot: `**cot(θ) = cos(θ) / sin(θ)**. Period: π. Vertical asymptotes where sin(θ) = 0, i.e. at πk. Range: all real numbers. Reciprocal of tan. [Full treatment](!#the-graph-of-cotangent)`,
  };


   return {
      props:{
      relatedTools: getRelatedTools('functions-graphs'),
         sectionsContent,
         introContent,
         faqQuestions,
         schemas,
         explanations,
         instructions,
         demos,
         stateUnits,
          seoData: {
        title: "Trig Functions Graphs: Interactive Visualizer | Learn Math Class",
        description: "Graph sin, cos, tan, csc, sec, and cot interactively. Drag the angle, switch units, and explore period, range, and asymptotes with live results.",
        hubDescription: "An interactive trigonometric functions visualizer that graphs sine, cosine, tangent, cosecant, secant, and cotangent in real time. Switch between degrees and radians, drag the angle slider through a full rotation, jump to special-angle presets, and watch live function values, periods, ranges, and asymptotes update on the plot and in the explanation panel.",
        category: "Functions",
        keywords: keyWords.join(", "),
        url: "/trigonometry/visual-tools/functions-graphs",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="40" x2="74" y2="40" stroke="#B5D4F4" stroke-width="0.9"/><line x1="12" y1="12" x2="12" y2="68" stroke="#B5D4F4" stroke-width="0.9"/><line x1="27" y1="38" x2="27" y2="42" stroke="#B5D4F4" stroke-width="0.8"/><line x1="42" y1="38" x2="42" y2="42" stroke="#B5D4F4" stroke-width="0.8"/><line x1="57" y1="38" x2="57" y2="42" stroke="#B5D4F4" stroke-width="0.8"/><path d="M 12 19 C 22 19, 32 61, 42 61 C 52 61, 62 19, 72 19" fill="none" stroke="#97C459" stroke-width="1.8"/><path d="M 12 40 C 22 12, 32 12, 42 40 C 52 68, 62 68, 72 40" fill="none" stroke="#FAC775" stroke-width="1.8"/><text x="20" y="76" font-family="Georgia,serif" font-size="7" fill="#FAC775" text-anchor="middle">sin</text><text x="40" y="76" font-family="Georgia,serif" font-size="7" fill="#C0DD97" text-anchor="middle">cos</text></svg>`,
        name: "Interactive Trigonometric Functions Graphs"
      },

       }
    }
   }

export default function TrigFunctionsGraphsPage({relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, instructions, demos, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <TrigFunctionsExplorer explanations={explanations}/>
    </ToolDemoPlayer>
  )


  const genericSections=[
    {
        id:'key-terms',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },
    {
        id:'selecting-a-function',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          demo('selecting-a-function'),
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'switching-between-degrees-and-radians',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'setting-the-angle',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          demo('setting-the-angle'),
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'reading-the-result-display',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          demo('reading-the-result-display'),
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'reading-the-graph',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'comparing-functions-side-by-side',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'the-explanations-panel',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
        ]
    },
    {
        id:'what-are-trigonometric-functions',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'period-amplitude-and-range',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'asymptotes-and-undefined-points',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'related-concepts-and-tools',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'the-graph-of-sine',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <div key={'u-sin'} dangerouslySetInnerHTML={{ __html: stateUnits['sin'] }} />,
          sectionsContent.obj11.after,
        ]
    },
    {
        id:'the-graph-of-cosine',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <div key={'u-cos'} dangerouslySetInnerHTML={{ __html: stateUnits['cos'] }} />,
          sectionsContent.obj12.after,
        ]
    },
    {
        id:'the-graph-of-tangent',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'u-tan'} dangerouslySetInnerHTML={{ __html: stateUnits['tan'] }} />,
          sectionsContent.obj13.after,
        ]
    },
    {
        id:'the-graph-of-cosecant',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <div key={'u-csc'} dangerouslySetInnerHTML={{ __html: stateUnits['csc'] }} />,
          sectionsContent.obj14.after,
        ]
    },
    {
        id:'the-graph-of-secant',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <div key={'u-sec'} dangerouslySetInnerHTML={{ __html: stateUnits['sec'] }} />,
          sectionsContent.obj15.after,
        ]
    },
    {
        id:'the-graph-of-cotangent',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <div key={'u-cot'} dangerouslySetInnerHTML={{ __html: stateUnits['cot'] }} />,
          sectionsContent.obj16.after,
        ]
    },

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
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(schemas.webApplication)
    }}
  />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(schemas.breadcrumb)
    }}
  />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(schemas.faq)
    }}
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'0px'}}>Trigonometric Functions Graphs</h1>
   <br/>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#1e40af' />
   </div>
   <br/>
   {/* <SiblingsNav
      bg="#fafaf7"
  color="#2c5d99"
  activeColor="#143a66"
  activeBg="#dde9f7"
  topOffset='180px'
   
   > */}
    <SiblingsNavStandalone
         bg="#fafaf7"
     color="#2c5d99"
     activeColor="#143a66"
     activeBg="#dde9f7"
     topOffset='200px'
    
      />
      <div style={{width:'90%',margin:'auto'}}>
   <TrigFunctionsExplorer explanations={explanations}/>
   <ToolLinks url="/trigonometry/visual-tools/functions-graphs" />
   </div>
   {/* </SiblingsNav> */}
   <br/>
   <SectionTableOfContents sections={genericSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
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
          //  "#f2f2f2"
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