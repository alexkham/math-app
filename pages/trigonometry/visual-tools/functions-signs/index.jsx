
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import MobileFit from '@/app/components/mobile-fit/MobileFit'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import Quadrants from '../../../../app/components/trigonometry/Quadrants'
import signsDiagrams from '../../../../app/components/trigonometry/quadrantSignsDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import SiblingsNav from '../../../../app/components/SiblingsNav'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'



export async function getStaticProps(){

  const keyWords = [
    'trig functions signs by quadrant',
    'sin cos tan signs',
    'ASTC rule trigonometry',
    'all students take calculus',
    'CAST rule trigonometry',
    'quadrant signs calculator',
    'trigonometric signs visualizer',
    'unit circle quadrants',
    'sign of sine cosine tangent',
    'reciprocal trig signs',
    'csc sec cot signs',
    'trigonometry quadrant rules',
    'positive negative trig values',
    'interactive quadrants tool',
    'trig sign chart'
  ]

    const sectionsContent={

    obj0:{
      title:`Key Terms`,
      content:`• [Quadrant](!/trigonometry/unit-circle#4) — one of four regions the x-axis and y-axis divide the plane into. Numbered I, II, III, IV counterclockwise starting from the upper right.
• [Reference angle](!/trigonometry/definitions#reference_angle) — the acute angle between the terminal ray and the x-axis. Always between $0°$ and $90°$.
• [ASTC rule](!/trigonometry/unit-circle#4) — mnemonic identifying which functions are positive in each quadrant: **A**ll, **S**ine, **T**angent, **C**osine.
• [Coordinate signs](!/trigonometry/unit-circle#4) — Q1 $(+,+)$, Q2 $(-,+)$, Q3 $(-,-)$, Q4 $(+,-)$. The radius $r$ is always positive.
• [Reciprocal pair](!/trigonometry/functions#7) — $\\sin/\\csc$, $\\cos/\\sec$, $\\tan/\\cot$. Each pair shares the same sign in every quadrant.`,
      before:``,
      after:``,
      link:'',
    },
    obj1:{
      title:`Selecting a Quadrant`,
      content:`Four large buttons at the top represent quadrants [I](!#coordinate-signs-in-quadrant-i), [II](!#coordinate-signs-in-quadrant-ii), [III](!#coordinate-signs-in-quadrant-iii), and [IV](!#coordinate-signs-in-quadrant-iv). Each button shows the [angle](!/trigonometry#angles) range in both [degrees](!/trigonometry/degrees-radians#1) and [radians](!/trigonometry/degrees-radians#2).

Two ways to select:
• Click any quadrant button.
• Press the keys **1**, **2**, **3**, or **4** for the matching quadrant.

When you select a quadrant:
• Its color highlights both the button and the corresponding region of the [unit circle](!/trigonometry/unit-circle#1).
• A point and radius appear inside that region of the circle.
• The coordinate panel updates with the matching x-sign and y-sign.
• The explanation panel and function summary refresh with values for the new quadrant.`,
      before:``,
      after:``,
      link:'',
    },
    obj2:{
      title:`Choosing a Function`,
      content:`Six buttons let you switch between the trigonometric functions — [sine](!#sine-in-quadrant-i), [cosine](!#cosine-in-quadrant-i), [tangent](!#tangent-in-quadrant-i), [cosecant](!#cosecant-in-quadrant-i), [secant](!#secant-in-quadrant-i), and [cotangent](!#cotangent-in-quadrant-i).

What changes when you switch:
• The header of the **Explanation Panel** updates to show $f(\\theta)$ in the selected quadrant.
• A large $+$ or $-$ symbol displays the function's sign.
• The reasoning text below derives the sign from the coordinate signs and the function's definition.

The same six functions also appear in the **Function Summary** grid below the panel, where you can see every sign for the current quadrant at once.`,
      before:``,
      after:``,
      link:'',
    },
    obj3:{
      title:`Reading the Unit Circle Diagram`,
      content:`The interactive **unit circle** anchors the entire tool. The selected quadrant is shaded in its color, and a colored radius runs from the origin to a sample point inside it.

What the diagram shows:
• Solid axes labeled $+x$, $-x$, $+y$, $-y$.
• Roman numeral labels **I**, **II**, **III**, **IV** in each region.
• A point $(x, y)$ on the circle with dashed lines dropping to the axes.
• A radius labeled $r$, always positive, from origin to point.

This setup makes the connection between coordinate signs and function signs visible: $x$ and $y$ change sign across quadrants, but $r$ never does.`,
      before:``,
      after:``,
      link:'',
    },
    obj4:{
      title:`Reading the Coordinate Panel`,
      content:`Below the unit circle, the **Coordinate Panel** lists the algebraic facts that determine every sign in the current quadrant.

Fields shown:
• **x-coordinate** — colored green for $+$ or red for $-$.
• **y-coordinate** — colored green for $+$ or red for $-$.
• **radius (r)** — always positive.
• **Reference angle** — the angle range in degrees and radians.

Memorizing the four x and y sign patterns is the single most important step in mastering trig signs. The panel surfaces them so you can see all four at once by clicking through the quadrants.`,
      before:``,
      after:``,
      link:'',
    },
    obj5:{
      title:`Reading the Explanation Panel`,
      content:`The **Explanation Panel** combines the current function and quadrant into a single, color-coded summary.

Three pieces of information:
• **Header** — names the function and quadrant, colored to match the selected region.
• **Sign** — a large $+$ or $-$ symbol gives the answer at a glance.
• **Mathematical Reasoning** — a sentence derives the sign from the function's definition (e.g., $\\tan\\theta = y/x$) and the coordinate signs of the quadrant.

Toggle the **Hide / Show Explanations** button at the top of the page to remove the reasoning text and use the tool as a quick sign reference.`,
      before:``,
      after:``,
      link:'',
    },
    obj6:{
      title:`Using the Function Summary Grid`,
      content:`The **Function Summary** at the bottom shows all six functions and their signs for the current quadrant in a compact grid.

Why it is useful:
• Verify the **ASTC** pattern at a glance — for example, in Q3 only $\\tan$ and $\\cot$ are positive.
• Confirm reciprocal pairs share signs ($\\sin$ matches $\\csc$, $\\cos$ matches $\\sec$, $\\tan$ matches $\\cot$).
• Click any cell to make that function the active selection in the explanation panel above.

Cycling through quadrants while keeping an eye on this grid is the fastest way to internalize the full sign chart.`,
      before:``,
      after:``,
      link:'',
    },
    obj7:{
      title:`Why Function Signs Depend on Quadrant`,
      content:`The trigonometric functions are defined as ratios involving the coordinates of a point on the unit circle:

$$\\sin\\theta = \\frac{y}{r}, \\quad \\cos\\theta = \\frac{x}{r}, \\quad \\tan\\theta = \\frac{y}{x}$$

Because $r > 0$ everywhere, the signs of these ratios depend entirely on the signs of $x$ and $y$. Since $x$ and $y$ flip sign as the terminal ray crosses an axis, each function takes on a predictable sign in each quadrant.

For deeper coverage of these definitions, see the **trigonometric functions theory page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj8:{
      title:`The ASTC Mnemonic`,
      content:`The **ASTC rule** (also called **CAST**) summarizes which functions are positive in each quadrant:

• [Q1](!#coordinate-signs-in-quadrant-i) — **A**ll six functions are positive.
• [Q2](!#coordinate-signs-in-quadrant-ii) — only **S**ine (and its reciprocal $\\csc$) are positive.
• [Q3](!#coordinate-signs-in-quadrant-iii) — only **T**angent (and its reciprocal $\\cot$) are positive.
• [Q4](!#coordinate-signs-in-quadrant-iv) — only **C**osine (and its reciprocal $\\sec$) are positive.

Common phrase: **A**ll **S**tudents **T**ake **C**alculus. Walking quadrants counterclockwise from Q1, the first letter of each word names the positive function family.

For full context, see the **ASTC rule page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj9:{
      title:`Reciprocal Functions Share Signs`,
      content:`A reciprocal of a number always has the same sign as the number itself, since $1/(+x)$ is positive and $1/(-x)$ is negative.

Applied to trigonometry:
• $\\csc\\theta = 1/\\sin\\theta$ shares its sign with $\\sin\\theta$.
• $\\sec\\theta = 1/\\cos\\theta$ shares its sign with $\\cos\\theta$.
• $\\cot\\theta = 1/\\tan\\theta$ shares its sign with $\\tan\\theta$.

This means you only need to memorize the signs of three functions ($\\sin$, $\\cos$, $\\tan$). The other three follow automatically. For more, see the **reciprocal identities page**.`,
      before:``,
      after:``,
      link:'',
    },
    obj10:{
      title:`Related Concepts and Tools`,
      content:`Continue exploring with these connected resources:

• [Unit Circle](!/visual-tools/unit-circle) — the geometric setup behind every quadrant rule.
• [Angle Explorer](!/trigonometry/visual-tools/angle-explorer) — visualize any angle, its quadrant, and its reference angle.
• [Trigonometric Functions Graphs](!/trigonometry/visual-tools/functions-graphs) — see how signs translate into the shapes of $\\sin$, $\\cos$, and $\\tan$ curves.
• **Reference Angle Calculator** — reduce any angle to a first-quadrant equivalent.
• **[Trigonometric Identities](!/trigonometry/identities)** — Pythagorean, reciprocal, and quotient identities that interact with these signs.
• **[Special Angles Table](!/tables/special-angles)** — exact values across all four quadrants.
• [Angle Types Explorer](!/trigonometry/visual-tools/angle-types) — how an angle's classification decides the quadrant it lands in.
• [Basic Trigonometric Identities](!/trigonometry/visual-tools/basic-identities) — reciprocal pairs share a sign; the identities explain why.`,
      before:``,
      after:``,
      link:'',
    },

    obj11:{
      title:`Coordinate Signs in Quadrant I`,
      content:`**Quadrant I** spans $0°$–$90°$ ($0$ to $\\pi/2$ in radians): the x-coordinate is **positive**, the y-coordinate is **positive**, and the radius $r$ is always positive. Every function sign in this quadrant follows from those three facts. Its ASTC letter is **A** — all six functions positive.`,
      before:``,
      after:`Function by function here: [sine](!#sine-in-quadrant-i) +, [cosine](!#cosine-in-quadrant-i) +, [tangent](!#tangent-in-quadrant-i) +, [cosecant](!#cosecant-in-quadrant-i) +, [secant](!#secant-in-quadrant-i) +, [cotangent](!#cotangent-in-quadrant-i) +.`,
      link:'',
    },
    obj12:{
      title:`Coordinate Signs in Quadrant II`,
      content:`**Quadrant II** spans $90°$–$180°$ ($\\pi/2$ to $\\pi$ in radians): the x-coordinate is **negative**, the y-coordinate is **positive**, and the radius $r$ is always positive. Every function sign in this quadrant follows from those three facts. Its ASTC letter is **S** — only [sine](!/trigonometry/functions#1) and its reciprocal positive.`,
      before:``,
      after:`Function by function here: [sine](!#sine-in-quadrant-ii) +, [cosine](!#cosine-in-quadrant-ii) −, [tangent](!#tangent-in-quadrant-ii) −, [cosecant](!#cosecant-in-quadrant-ii) +, [secant](!#secant-in-quadrant-ii) −, [cotangent](!#cotangent-in-quadrant-ii) −.`,
      link:'',
    },
    obj13:{
      title:`Coordinate Signs in Quadrant III`,
      content:`**Quadrant III** spans $180°$–$270°$ ($\\pi$ to $3\\pi/2$ in radians): the x-coordinate is **negative**, the y-coordinate is **negative**, and the radius $r$ is always positive. Every function sign in this quadrant follows from those three facts. Its ASTC letter is **T** — only [tangent](!/trigonometry/functions#3) and its reciprocal positive.`,
      before:``,
      after:`Function by function here: [sine](!#sine-in-quadrant-iii) −, [cosine](!#cosine-in-quadrant-iii) −, [tangent](!#tangent-in-quadrant-iii) +, [cosecant](!#cosecant-in-quadrant-iii) −, [secant](!#secant-in-quadrant-iii) −, [cotangent](!#cotangent-in-quadrant-iii) +.`,
      link:'',
    },
    obj14:{
      title:`Coordinate Signs in Quadrant IV`,
      content:`**Quadrant IV** spans $270°$–$360°$ ($3\\pi/2$ to $2\\pi$ in radians): the x-coordinate is **positive**, the y-coordinate is **negative**, and the radius $r$ is always positive. Every function sign in this quadrant follows from those three facts. Its ASTC letter is **C** — only [cosine](!/trigonometry/functions#2) and its reciprocal positive.`,
      before:``,
      after:`Function by function here: [sine](!#sine-in-quadrant-iv) −, [cosine](!#cosine-in-quadrant-iv) +, [tangent](!#tangent-in-quadrant-iv) −, [cosecant](!#cosecant-in-quadrant-iv) −, [secant](!#secant-in-quadrant-iv) +, [cotangent](!#cotangent-in-quadrant-iv) −.`,
      link:'',
    },
    obj15:{
      title:`Sine in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), sine is **positive**: $\\sin\\theta = y/r$, and the y-coordinate is positive there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sin 45° = \\frac{\\sqrt{2}}{2}$ (\\approx 0.707). Its reciprocal partner, [cosecant](!#cosecant-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj16:{
      title:`Cosine in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), cosine is **positive**: $\\cos\\theta = x/r$, and the x-coordinate is positive there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cos 45° = \\frac{\\sqrt{2}}{2}$ (\\approx 0.707). Its reciprocal partner, [secant](!#secant-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj17:{
      title:`Tangent in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), tangent is **positive**: $\\tan\\theta = y/x$, and y is positive and x is positive, so their ratio is positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\tan 45° = 1$. Its reciprocal partner, [cotangent](!#cotangent-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj18:{
      title:`Cosecant in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), [cosecant](!/trigonometry/functions#4) is **positive**: $\\csc\\theta = r/y$, and it inherits sine's sign — y is positive, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\csc 45° = \\sqrt{2}$ (\\approx 1.414). Its reciprocal partner, [sine](!#sine-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj19:{
      title:`Secant in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), [secant](!/trigonometry/functions#5) is **positive**: $\\sec\\theta = r/x$, and it inherits cosine's sign — x is positive, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sec 45° = \\sqrt{2}$ (\\approx 1.414). Its reciprocal partner, [cosine](!#cosine-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj20:{
      title:`Cotangent in Quadrant I`,
      content:`In **Quadrant I** ($0°$–$90°$), [cotangent](!/trigonometry/functions#6) is **positive**: $\\cot\\theta = x/y$, and y is positive and x is positive, so their ratio is positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cot 45° = 1$. Its reciprocal partner, [tangent](!#tangent-in-quadrant-i), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant I](!#coordinate-signs-in-quadrant-i).`,
      link:'',
    },
    obj21:{
      title:`Sine in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), sine is **positive**: $\\sin\\theta = y/r$, and the y-coordinate is positive there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sin 135° = \\frac{\\sqrt{2}}{2}$ (\\approx 0.707). Its reciprocal partner, [cosecant](!#cosecant-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj22:{
      title:`Cosine in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), cosine is **negative**: $\\cos\\theta = x/r$, and the x-coordinate is negative there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cos 135° = -\\frac{\\sqrt{2}}{2}$ (\\approx -0.707). Its reciprocal partner, [secant](!#secant-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj23:{
      title:`Tangent in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), tangent is **negative**: $\\tan\\theta = y/x$, and y is positive and x is negative, so their ratio is negative.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\tan 135° = -1$. Its reciprocal partner, [cotangent](!#cotangent-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj24:{
      title:`Cosecant in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), cosecant is **positive**: $\\csc\\theta = r/y$, and it inherits sine's sign — y is positive, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\csc 135° = \\sqrt{2}$ (\\approx 1.414). Its reciprocal partner, [sine](!#sine-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj25:{
      title:`Secant in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), secant is **negative**: $\\sec\\theta = r/x$, and it inherits cosine's sign — x is negative, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sec 135° = -\\sqrt{2}$ (\\approx -1.414). Its reciprocal partner, [cosine](!#cosine-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj26:{
      title:`Cotangent in Quadrant II`,
      content:`In **Quadrant II** ($90°$–$180°$), cotangent is **negative**: $\\cot\\theta = x/y$, and y is positive and x is negative, so their ratio is negative.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cot 135° = -1$. Its reciprocal partner, [tangent](!#tangent-in-quadrant-ii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant II](!#coordinate-signs-in-quadrant-ii).`,
      link:'',
    },
    obj27:{
      title:`Sine in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), sine is **negative**: $\\sin\\theta = y/r$, and the y-coordinate is negative there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sin 225° = -\\frac{\\sqrt{2}}{2}$ (\\approx -0.707). Its reciprocal partner, [cosecant](!#cosecant-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj28:{
      title:`Cosine in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), cosine is **negative**: $\\cos\\theta = x/r$, and the x-coordinate is negative there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cos 225° = -\\frac{\\sqrt{2}}{2}$ (\\approx -0.707). Its reciprocal partner, [secant](!#secant-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj29:{
      title:`Tangent in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), tangent is **positive**: $\\tan\\theta = y/x$, and y is negative and x is negative, so their ratio is positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\tan 225° = 1$. Its reciprocal partner, [cotangent](!#cotangent-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj30:{
      title:`Cosecant in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), cosecant is **negative**: $\\csc\\theta = r/y$, and it inherits sine's sign — y is negative, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\csc 225° = -\\sqrt{2}$ (\\approx -1.414). Its reciprocal partner, [sine](!#sine-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj31:{
      title:`Secant in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), secant is **negative**: $\\sec\\theta = r/x$, and it inherits cosine's sign — x is negative, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sec 225° = -\\sqrt{2}$ (\\approx -1.414). Its reciprocal partner, [cosine](!#cosine-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj32:{
      title:`Cotangent in Quadrant III`,
      content:`In **Quadrant III** ($180°$–$270°$), cotangent is **positive**: $\\cot\\theta = x/y$, and y is negative and x is negative, so their ratio is positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cot 225° = 1$. Its reciprocal partner, [tangent](!#tangent-in-quadrant-iii), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant III](!#coordinate-signs-in-quadrant-iii).`,
      link:'',
    },
    obj33:{
      title:`Sine in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), sine is **negative**: $\\sin\\theta = y/r$, and the y-coordinate is negative there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sin 315° = -\\frac{\\sqrt{2}}{2}$ (\\approx -0.707). Its reciprocal partner, [cosecant](!#cosecant-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },
    obj34:{
      title:`Cosine in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), cosine is **positive**: $\\cos\\theta = x/r$, and the x-coordinate is positive there while $r$ stays positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cos 315° = \\frac{\\sqrt{2}}{2}$ (\\approx 0.707). Its reciprocal partner, [secant](!#secant-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },
    obj35:{
      title:`Tangent in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), tangent is **negative**: $\\tan\\theta = y/x$, and y is negative and x is positive, so their ratio is negative.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\tan 315° = -1$. Its reciprocal partner, [cotangent](!#cotangent-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },
    obj36:{
      title:`Cosecant in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), cosecant is **negative**: $\\csc\\theta = r/y$, and it inherits sine's sign — y is negative, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\csc 315° = -\\sqrt{2}$ (\\approx -1.414). Its reciprocal partner, [sine](!#sine-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },
    obj37:{
      title:`Secant in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), secant is **positive**: $\\sec\\theta = r/x$, and it inherits cosine's sign — x is positive, $r$ positive.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\sec 315° = \\sqrt{2}$ (\\approx 1.414). Its reciprocal partner, [cosine](!#cosine-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },
    obj38:{
      title:`Cotangent in Quadrant IV`,
      content:`In **Quadrant IV** ($270°$–$360°$), cotangent is **negative**: $\\cot\\theta = x/y$, and y is negative and x is positive, so their ratio is negative.`,
      before:``,
      after:`At the sample angle the diagram freezes, $\\cot 315° = -1$. Its reciprocal partner, [tangent](!#tangent-in-quadrant-iv), carries the same sign here; the underlying coordinate facts are in [coordinate signs in Quadrant IV](!#coordinate-signs-in-quadrant-iv).`,
      link:'',
    },

  }


  const faqQuestions = {
    obj1: {
      question: "Why does sine of an angle change sign between quadrants?",
      answer: "Sine is defined as y divided by r. The radius r is always positive, so the sign of sine matches the sign of the y-coordinate. Because y is positive in quadrants I and II and negative in quadrants III and IV, sine flips sign across the x-axis."
    },
    obj2: {
      question: "What is the ASTC rule?",
      answer: "ASTC summarizes which trig functions are positive in each quadrant: All in Q1, Sine in Q2, Tangent in Q3, Cosine in Q4. The common memory phrase All Students Take Calculus walks the quadrants counterclockwise starting from Q1."
    },
    obj3: {
      question: "Do reciprocal functions have the same signs as their counterparts?",
      answer: "Yes. Cosecant matches sine, secant matches cosine, and cotangent matches tangent in every quadrant. The reciprocal of a positive number is positive and the reciprocal of a negative number is negative, so the signs always agree."
    },
    obj4: {
      question: "How do I select a quadrant in the tool?",
      answer: "Click any of the four quadrant buttons at the top, or press the number keys 1, 2, 3, or 4 on your keyboard. The unit circle highlights the chosen region and the explanation panel updates instantly."
    },
    obj5: {
      question: "Why is the radius always positive in trigonometry?",
      answer: "The radius r is the distance from the origin to a point on the unit circle, and distance is non-negative by definition. This means the sign of every trig ratio depends only on the signs of the x and y coordinates, never on r."
    }
  }


  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Interactive Trigonometric Functions Signs by Quadrants",
      "description": "Visualize how sin, cos, tan, csc, sec, and cot change sign across quadrants. Interactive unit circle with ASTC rule, coordinate signs, and step-by-step reasoning.",
      "url": "https://www.learnmathclass.com/trigonometry/visual-tools/functions-signs",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Interactive unit circle highlighting any of the four quadrants",
        "Six function buttons for sin, cos, tan, csc, sec, and cot",
        "Coordinate panel showing x-sign, y-sign, radius, and angle range",
        "Explanation panel with derivation of each sign from coordinate ratios",
        "All-functions summary grid for the current quadrant",
        "Toggle to hide or show step-by-step explanations",
        "Keyboard shortcuts (1-4) for fast quadrant switching",
        "Built-in ASTC mnemonic and definitions reference"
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
          "name": "Functions Signs by Quadrants",
          "item": "https://www.learnmathclass.com/trigonometry/visual-tools/functions-signs"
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




  // Canonical explanations (verbatim from the component templates, kept there
  // as fallback) plus same-page anchors to each state’s full section.
  // Framed illustration units for the per-state sections (Line 1 v5): frozen
  // quadrant scene + attached picture-reading panel. Built in loops - the 28
  // states are fully systematic (4 quadrants x (coords + 6 functions)).
  const ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
  const QSIGN = { 1: { x: '+', y: '+' }, 2: { x: '&#8722;', y: '+' }, 3: { x: '&#8722;', y: '&#8722;' }, 4: { x: '+', y: '&#8722;' } };
  const FSIGN = {
    sin: { 1: '+', 2: '+', 3: '&#8722;', 4: '&#8722;', why: 'sine is the y-coordinate' },
    cos: { 1: '+', 2: '&#8722;', 3: '&#8722;', 4: '+', why: 'cosine is the x-coordinate' },
    tan: { 1: '+', 2: '&#8722;', 3: '+', 4: '&#8722;', why: 'tangent divides y by x' },
    csc: { 1: '+', 2: '+', 3: '&#8722;', 4: '&#8722;', why: 'cosecant inherits sine&#8217;s sign' },
    sec: { 1: '+', 2: '&#8722;', 3: '&#8722;', 4: '+', why: 'secant inherits cosine&#8217;s sign' },
    cot: { 1: '+', 2: '&#8722;', 3: '+', 4: '&#8722;', why: 'cotangent inherits tangent&#8217;s sign' },
  };
  const FNAME = { sin: 'Sine', cos: 'Cosine', tan: 'Tangent', csc: 'Cosecant', sec: 'Secant', cot: 'Cotangent' };
  const stateUnits = {};
  for (let q = 1; q <= 4; q++) {
    stateUnits['q' + q] = demoUnitFrame({
      svg: signsDiagrams.quadrants[q],
      caption: 'Quadrant ' + ROMAN[q] + ', frozen',
      text: 'The reference point sits where x is ' + QSIGN[q].x + ' and y is ' + QSIGN[q].y +
        ' &#8212; the two coordinate signs from which every function sign in this quadrant follows.',
    });
    for (const f of Object.keys(FSIGN)) {
      stateUnits['q' + q + '-' + f] = demoUnitFrame({
        svg: signsDiagrams.combos[q][f],
        caption: FNAME[f] + ' in Quadrant ' + ROMAN[q] + ': ' + FSIGN[f][q],
        text: 'The frozen scene marks the ' + (FSIGN[f][q] === '+' ? 'positive' : 'negative') +
          ' value: ' + FSIGN[f].why + ', and in Quadrant ' + ROMAN[q] + ' that makes it ' +
          (FSIGN[f][q] === '+' ? 'positive.' : 'negative.'),
      });
    }
  }

  const instructions = [
    'The four **quadrant** buttons, **Q1** to **Q4**, move the sample point into that quadrant and recolour the diagram. [Learn more about selecting a quadrant](!#selecting-a-quadrant)',
    'The **function** buttons choose which of $\\sin$, $\\cos$, $\\tan$, $\\csc$, $\\sec$, $\\cot$ is being signed. [Learn more about choosing a function](!#choosing-a-function)',
    'The unit circle shows the point, its radius and the dashed drops to both axes, with the selected quadrant shaded. [Learn more about the diagram](!#reading-the-unit-circle-diagram)',
    'The coordinate panel states the sign of $x$ and $y$ in the current quadrant and the resulting sign of the function. [Learn more about the coordinate panel](!#reading-the-coordinate-panel)',
    'The explanation panel says why the function has that sign; **Hide Explanations** folds it away and **Show Explanations** brings it back. [Learn more about the explanation panel](!#reading-the-explanation-panel)',
    'The summary grid lists all six functions with their sign in the current quadrant; click an entry to select that function. [Learn more about the summary grid](!#using-the-function-summary-grid)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real Quadrants tool.
     Quadrant buttons are matched by their 'Qn:' prefix. */
  const demos = {
    'selecting-a-quadrant': {
      title: 'Quadrants and signs',
      script: [
        { say: `TAP Q2
Point moves to 90°–180°.
x negative, y positive.
sin = y → POSITIVE.` },
        { click: { button: 'Q2:' } },
        { wait: 2600 },
        { say: `TAP Q3
Both coordinates negative.
sin → NEGATIVE.` },
        { click: { button: 'Q3:' } },
        { wait: 2400 },
        { say: `TAP Q4
x positive, y negative.
sin → NEGATIVE.` },
        { click: { button: 'Q4:' } },
        { wait: 2400 },
        { say: `TAP Q1
Both positive.
All six functions POSITIVE.` },
        { click: { button: 'Q1:' } },
        { wait: 2400 },
        { say: `TAP cos
cos = x.
Q1: POSITIVE. Negative in Q2 and Q3.` },
        { click: { button: 'cos', exact: true } },
        { wait: 2600 },
      ],
    },
    'choosing-a-function': {
      title: 'One quadrant, six functions',
      script: [
        { say: `TAP Q3
x < 0. y < 0.` },
        { click: { button: 'Q3:' } },
        { wait: 2000 },
        { say: `TAP tan
tan = y ÷ x = (−) ÷ (−).
POSITIVE in Q3.` },
        { click: { button: 'tan', exact: true } },
        { wait: 2600 },
        { say: `TAP cos
cos = x.
NEGATIVE in Q3.` },
        { click: { button: 'cos', exact: true } },
        { wait: 2400 },
        { say: `TAP sec
sec = 1 / cos.
Same sign as cos: NEGATIVE.` },
        { click: { button: 'sec', exact: true } },
        { wait: 2400 },
        { say: `TAP cot
cot = x ÷ y.
Same sign as tan: POSITIVE.` },
        { click: { button: 'cot', exact: true } },
        { wait: 2600 },
      ],
    },
    'reading-the-explanation-panel': {
      title: 'The explanation panel',
      script: [
        { say: `TAP Q2
Panel explains the signs in Q2.` },
        { click: { button: 'Q2:' } },
        { wait: 2400 },
        { say: `TAP csc
csc = 1 / sin.
Sin positive in Q2 → csc POSITIVE.` },
        { click: { button: 'csc', exact: true } },
        { wait: 2600 },
        { say: `TAP Hide Explanations
Panel gone. Diagram and grid only.` },
        { click: { button: 'Hide Explanations', exact: true } },
        { wait: 2200 },
        { say: `TAP Show Explanations
Panel back. Same quadrant, same function.` },
        { click: { button: 'Show' } },
        { wait: 2200 },
        { say: `TAP Q4
Panel rewrites for Q4.
csc → NEGATIVE.` },
        { click: { button: 'Q4:' } },
        { wait: 2600 },
      ],
    },
  }

  const explanations = {
    sin: {
      1: `sin θ = y/r. Since y is positive and r is always positive, sin θ is positive. [Full treatment](!#sine-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `sin θ = y/r. Since y is positive and r is always positive, sin θ is positive. [Full treatment](!#sine-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `sin θ = y/r. Since y is negative and r is always positive, sin θ is negative. [Full treatment](!#sine-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `sin θ = y/r. Since y is negative and r is always positive, sin θ is negative. [Full treatment](!#sine-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
    cos: {
      1: `cos θ = x/r. Since x is positive and r is always positive, cos θ is positive. [Full treatment](!#cosine-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `cos θ = x/r. Since x is negative and r is always positive, cos θ is negative. [Full treatment](!#cosine-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `cos θ = x/r. Since x is negative and r is always positive, cos θ is negative. [Full treatment](!#cosine-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `cos θ = x/r. Since x is positive and r is always positive, cos θ is positive. [Full treatment](!#cosine-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
    tan: {
      1: `tan θ = y/x. Since y is positive and x is positive, tan θ is positive. [Full treatment](!#tangent-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `tan θ = y/x. Since y is positive and x is negative, tan θ is negative. [Full treatment](!#tangent-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `tan θ = y/x. Since y is negative and x is negative, tan θ is positive. [Full treatment](!#tangent-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `tan θ = y/x. Since y is negative and x is positive, tan θ is negative. [Full treatment](!#tangent-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
    csc: {
      1: `csc θ = r/y = 1/sin θ. Since r is always positive and y is positive, csc θ is positive. [Full treatment](!#cosecant-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `csc θ = r/y = 1/sin θ. Since r is always positive and y is positive, csc θ is positive. [Full treatment](!#cosecant-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `csc θ = r/y = 1/sin θ. Since r is always positive and y is negative, csc θ is negative. [Full treatment](!#cosecant-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `csc θ = r/y = 1/sin θ. Since r is always positive and y is negative, csc θ is negative. [Full treatment](!#cosecant-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
    sec: {
      1: `sec θ = r/x = 1/cos θ. Since r is always positive and x is positive, sec θ is positive. [Full treatment](!#secant-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `sec θ = r/x = 1/cos θ. Since r is always positive and x is negative, sec θ is negative. [Full treatment](!#secant-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `sec θ = r/x = 1/cos θ. Since r is always positive and x is negative, sec θ is negative. [Full treatment](!#secant-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `sec θ = r/x = 1/cos θ. Since r is always positive and x is positive, sec θ is positive. [Full treatment](!#secant-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
    cot: {
      1: `cot θ = x/y. Since x is positive and y is positive, cot θ is positive. [Full treatment](!#cotangent-in-quadrant-i) · [Quadrant I coordinates](!#coordinate-signs-in-quadrant-i)`,
      2: `cot θ = x/y. Since x is negative and y is positive, cot θ is negative. [Full treatment](!#cotangent-in-quadrant-ii) · [Quadrant II coordinates](!#coordinate-signs-in-quadrant-ii)`,
      3: `cot θ = x/y. Since x is negative and y is negative, cot θ is positive. [Full treatment](!#cotangent-in-quadrant-iii) · [Quadrant III coordinates](!#coordinate-signs-in-quadrant-iii)`,
      4: `cot θ = x/y. Since x is positive and y is negative, cot θ is negative. [Full treatment](!#cotangent-in-quadrant-iv) · [Quadrant IV coordinates](!#coordinate-signs-in-quadrant-iv)`,
    },
  };


   return {
      props:{
      relatedTools: getRelatedTools('trigonometry-functions-signs'),
         sectionsContent,
         introContent,
         faqQuestions,
         schemas,
         explanations,
         instructions,
         demos,
         stateUnits,
          seoData: {
        title: "ASTC Quadrant Diagram: Trig Function Signs | Learn Math Class",
        description: "The ASTC rule (All Students Take Calculus) as an interactive diagram: see which of sin, cos, tan, csc, sec and cot are positive in each quadrant of the unit circle, with step-by-step reasoning.",
        hubDescription: "An interactive quadrant explorer that shows the sign of every trigonometric function in each of the four quadrants. Click a quadrant or press 1-4, pick a function, and watch the unit circle, coordinate signs, ASTC rule, and step-by-step reasoning update together. A clean way to internalize why sine, cosine, tangent, and their reciprocals flip sign as the angle moves around the circle.",
        category: "Functions",
        keywords: keyWords.join(", "),
        url: "/trigonometry/visual-tools/functions-signs",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="12" width="28" height="28" fill="#C0DD97" fill-opacity="0.35"/><rect x="12" y="12" width="28" height="28" fill="#B5D4F4" fill-opacity="0.35"/><rect x="12" y="40" width="28" height="28" fill="#FAC775" fill-opacity="0.35"/><rect x="40" y="40" width="28" height="28" fill="#F4C0D1" fill-opacity="0.35"/><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1.2"/><line x1="10" y1="40" x2="70" y2="40" stroke="#185FA5" stroke-width="1"/><line x1="40" y1="10" x2="40" y2="70" stroke="#185FA5" stroke-width="1"/><text x="53" y="31" font-family="Georgia,serif" font-size="13" fill="#173404" text-anchor="middle">A</text><text x="27" y="31" font-family="Georgia,serif" font-size="13" fill="#042C53" text-anchor="middle">S</text><text x="27" y="59" font-family="Georgia,serif" font-size="13" fill="#412402" text-anchor="middle">T</text><text x="53" y="59" font-family="Georgia,serif" font-size="13" fill="#4B1528" text-anchor="middle">C</text></svg>`,
        name: "Interactive Trigonometric Functions Signs by Quadrants"
      },

       }
    }
   }

export default function FunctionsSignsPage({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <Quadrants explanations={explanations}/>
    </ToolDemoPlayer>
  )



  // The ASTC diagram as a static picture and a table. Added 2026-12-31: the
  // searches for this page are "astc diagram", "astc quadrant", "astc graph".
  const astcRows = [
    ['I', '0° to 90°', 'A — All', '+', '+', '+'],
    ['II', '90° to 180°', 'S — Sine', '+', '−', '−'],
    ['III', '180° to 270°', 'T — Tangent', '−', '−', '+'],
    ['IV', '270° to 360°', 'C — Cosine', '−', '+', '−'],
  ];
  const astcCell = { border: '1px solid #cbd5e1', padding: '6px 12px', textAlign: 'center' };
  const astcHead = { ...astcCell, background: '#f1f5f9', fontWeight: 700 };
  const astcSection = {
    id: 'astc-quadrant-diagram',
    title: 'ASTC Quadrant Diagram: Signs of Trig Functions by Quadrant',
    link: '',
    content: [
      `ASTC is the rule for the signs of the trigonometric functions in the four quadrants. Going counterclockwise from Quadrant I, the letters say which functions are positive: **A**ll, **S**ine, **T**angent, **C**osine. A common way to remember the order is "All Students Take Calculus".`,
      <figure key={'astc-figure'} style={{ margin: '20px auto', maxWidth: '760px', textAlign: 'center' }}>
        <img
          src="/images/astc-quadrant-diagram.svg"
          alt="ASTC quadrant diagram showing which trigonometric functions are positive in each of the four quadrants: all in I, sine in II, tangent in III, cosine in IV"
          width="1000"
          height="900"
          style={{ width: '100%', height: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px' }}
        />
        <figcaption style={{ fontSize: '14px', color: '#475569', marginTop: '8px' }}>
          The ASTC diagram: the bold lines in each quadrant are the positive functions.{' '}
          <a href="/images/astc-quadrant-diagram.png" target="_blank" rel="noopener">Open the diagram as a PNG image</a>
        </figcaption>
      </figure>,
      `The same rule as a table. Cosecant has the sign of sine, secant the sign of cosine, and cotangent the sign of tangent.`,
      <div key={'astc-table'} style={{ overflowX: 'auto', margin: '16px 0' }}>
        <table style={{ borderCollapse: 'collapse', margin: '0 auto', fontSize: '16px' }}>
          <thead>
            <tr>
              {['Quadrant', 'Angles', 'ASTC', 'sin θ', 'cos θ', 'tan θ'].map((h) => (
                <th key={h} style={astcHead}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {astcRows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} style={astcCell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>,
      `The reason behind the rule: on the unit circle, cosine is the x-coordinate of the point and sine is the y-coordinate. The sign of each follows the sign of that coordinate in the quadrant, and tangent is sine divided by cosine. Pick a quadrant in the tool at the top of the page to see it for any of the six functions.`,
    ],
  };

  const genericSections=[
    astcSection,
    {
        id:'key-terms',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },
    {
        id:'selecting-a-quadrant',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          demo('selecting-a-quadrant'),
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'choosing-a-function',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          demo('choosing-a-function'),
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'reading-the-unit-circle-diagram',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'reading-the-coordinate-panel',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
        ]
    },
    {
        id:'reading-the-explanation-panel',
        title:sectionsContent.obj5.title,
        link:sectionsContent.obj5.link,
        content:[
          demo('reading-the-explanation-panel'),
          sectionsContent.obj5.content,
        ]
    },
    {
        id:'using-the-function-summary-grid',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'why-function-signs-depend-on-quadrant',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'the-astc-mnemonic',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'reciprocal-functions-share-signs',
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
        id:'coordinate-signs-in-quadrant-i',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <div key={'u-q1'} dangerouslySetInnerHTML={{ __html: stateUnits['q1'] }} />,
          sectionsContent.obj11.after,
        ]
    },
    {
        id:'coordinate-signs-in-quadrant-ii',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <div key={'u-q2'} dangerouslySetInnerHTML={{ __html: stateUnits['q2'] }} />,
          sectionsContent.obj12.after,
        ]
    },
    {
        id:'coordinate-signs-in-quadrant-iii',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'u-q3'} dangerouslySetInnerHTML={{ __html: stateUnits['q3'] }} />,
          sectionsContent.obj13.after,
        ]
    },
    {
        id:'coordinate-signs-in-quadrant-iv',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <div key={'u-q4'} dangerouslySetInnerHTML={{ __html: stateUnits['q4'] }} />,
          sectionsContent.obj14.after,
        ]
    },
    {
        id:'sine-in-quadrant-i',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <div key={'u-q1-sin'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-sin'] }} />,
          sectionsContent.obj15.after,
        ]
    },
    {
        id:'cosine-in-quadrant-i',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <div key={'u-q1-cos'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-cos'] }} />,
          sectionsContent.obj16.after,
        ]
    },
    {
        id:'tangent-in-quadrant-i',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <div key={'u-q1-tan'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-tan'] }} />,
          sectionsContent.obj17.after,
        ]
    },
    {
        id:'cosecant-in-quadrant-i',
        title:sectionsContent.obj18.title,
        link:sectionsContent.obj18.link,
        content:[
          sectionsContent.obj18.content,
          <div key={'u-q1-csc'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-csc'] }} />,
          sectionsContent.obj18.after,
        ]
    },
    {
        id:'secant-in-quadrant-i',
        title:sectionsContent.obj19.title,
        link:sectionsContent.obj19.link,
        content:[
          sectionsContent.obj19.content,
          <div key={'u-q1-sec'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-sec'] }} />,
          sectionsContent.obj19.after,
        ]
    },
    {
        id:'cotangent-in-quadrant-i',
        title:sectionsContent.obj20.title,
        link:sectionsContent.obj20.link,
        content:[
          sectionsContent.obj20.content,
          <div key={'u-q1-cot'} dangerouslySetInnerHTML={{ __html: stateUnits['q1-cot'] }} />,
          sectionsContent.obj20.after,
        ]
    },
    {
        id:'sine-in-quadrant-ii',
        title:sectionsContent.obj21.title,
        link:sectionsContent.obj21.link,
        content:[
          sectionsContent.obj21.content,
          <div key={'u-q2-sin'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-sin'] }} />,
          sectionsContent.obj21.after,
        ]
    },
    {
        id:'cosine-in-quadrant-ii',
        title:sectionsContent.obj22.title,
        link:sectionsContent.obj22.link,
        content:[
          sectionsContent.obj22.content,
          <div key={'u-q2-cos'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-cos'] }} />,
          sectionsContent.obj22.after,
        ]
    },
    {
        id:'tangent-in-quadrant-ii',
        title:sectionsContent.obj23.title,
        link:sectionsContent.obj23.link,
        content:[
          sectionsContent.obj23.content,
          <div key={'u-q2-tan'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-tan'] }} />,
          sectionsContent.obj23.after,
        ]
    },
    {
        id:'cosecant-in-quadrant-ii',
        title:sectionsContent.obj24.title,
        link:sectionsContent.obj24.link,
        content:[
          sectionsContent.obj24.content,
          <div key={'u-q2-csc'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-csc'] }} />,
          sectionsContent.obj24.after,
        ]
    },
    {
        id:'secant-in-quadrant-ii',
        title:sectionsContent.obj25.title,
        link:sectionsContent.obj25.link,
        content:[
          sectionsContent.obj25.content,
          <div key={'u-q2-sec'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-sec'] }} />,
          sectionsContent.obj25.after,
        ]
    },
    {
        id:'cotangent-in-quadrant-ii',
        title:sectionsContent.obj26.title,
        link:sectionsContent.obj26.link,
        content:[
          sectionsContent.obj26.content,
          <div key={'u-q2-cot'} dangerouslySetInnerHTML={{ __html: stateUnits['q2-cot'] }} />,
          sectionsContent.obj26.after,
        ]
    },
    {
        id:'sine-in-quadrant-iii',
        title:sectionsContent.obj27.title,
        link:sectionsContent.obj27.link,
        content:[
          sectionsContent.obj27.content,
          <div key={'u-q3-sin'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-sin'] }} />,
          sectionsContent.obj27.after,
        ]
    },
    {
        id:'cosine-in-quadrant-iii',
        title:sectionsContent.obj28.title,
        link:sectionsContent.obj28.link,
        content:[
          sectionsContent.obj28.content,
          <div key={'u-q3-cos'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-cos'] }} />,
          sectionsContent.obj28.after,
        ]
    },
    {
        id:'tangent-in-quadrant-iii',
        title:sectionsContent.obj29.title,
        link:sectionsContent.obj29.link,
        content:[
          sectionsContent.obj29.content,
          <div key={'u-q3-tan'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-tan'] }} />,
          sectionsContent.obj29.after,
        ]
    },
    {
        id:'cosecant-in-quadrant-iii',
        title:sectionsContent.obj30.title,
        link:sectionsContent.obj30.link,
        content:[
          sectionsContent.obj30.content,
          <div key={'u-q3-csc'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-csc'] }} />,
          sectionsContent.obj30.after,
        ]
    },
    {
        id:'secant-in-quadrant-iii',
        title:sectionsContent.obj31.title,
        link:sectionsContent.obj31.link,
        content:[
          sectionsContent.obj31.content,
          <div key={'u-q3-sec'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-sec'] }} />,
          sectionsContent.obj31.after,
        ]
    },
    {
        id:'cotangent-in-quadrant-iii',
        title:sectionsContent.obj32.title,
        link:sectionsContent.obj32.link,
        content:[
          sectionsContent.obj32.content,
          <div key={'u-q3-cot'} dangerouslySetInnerHTML={{ __html: stateUnits['q3-cot'] }} />,
          sectionsContent.obj32.after,
        ]
    },
    {
        id:'sine-in-quadrant-iv',
        title:sectionsContent.obj33.title,
        link:sectionsContent.obj33.link,
        content:[
          sectionsContent.obj33.content,
          <div key={'u-q4-sin'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-sin'] }} />,
          sectionsContent.obj33.after,
        ]
    },
    {
        id:'cosine-in-quadrant-iv',
        title:sectionsContent.obj34.title,
        link:sectionsContent.obj34.link,
        content:[
          sectionsContent.obj34.content,
          <div key={'u-q4-cos'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-cos'] }} />,
          sectionsContent.obj34.after,
        ]
    },
    {
        id:'tangent-in-quadrant-iv',
        title:sectionsContent.obj35.title,
        link:sectionsContent.obj35.link,
        content:[
          sectionsContent.obj35.content,
          <div key={'u-q4-tan'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-tan'] }} />,
          sectionsContent.obj35.after,
        ]
    },
    {
        id:'cosecant-in-quadrant-iv',
        title:sectionsContent.obj36.title,
        link:sectionsContent.obj36.link,
        content:[
          sectionsContent.obj36.content,
          <div key={'u-q4-csc'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-csc'] }} />,
          sectionsContent.obj36.after,
        ]
    },
    {
        id:'secant-in-quadrant-iv',
        title:sectionsContent.obj37.title,
        link:sectionsContent.obj37.link,
        content:[
          sectionsContent.obj37.content,
          <div key={'u-q4-sec'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-sec'] }} />,
          sectionsContent.obj37.after,
        ]
    },
    {
        id:'cotangent-in-quadrant-iv',
        title:sectionsContent.obj38.title,
        link:sectionsContent.obj38.link,
        content:[
          sectionsContent.obj38.content,
          <div key={'u-q4-cot'} dangerouslySetInnerHTML={{ __html: stateUnits['q4-cot'] }} />,
          sectionsContent.obj38.after,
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
   <h1 className='title' style={{marginTop:'-50px',marginBottom:'-50px'}}>Trig Function Signs by Quadrant (ASTC)</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
   <br/>
   <SiblingsNav 
      bg="#fafaf7"
  color="#2c5d99"
  activeColor="#143a66"
  activeBg="#dde9f7"
  topOffset='200px'
   >
   {/* zoom, not transform: scale keeps the full layout height and leaves empty space above and below the tool */}
   <div style={{ zoom: 0.9}}>
   <MobileFit>
   <Quadrants explanations={explanations}/>
   </MobileFit>
   <ToolLinks url="/trigonometry/visual-tools/functions-signs" />
   </div>
   </SiblingsNav>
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