import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import Head from 'next/head'
import '@/pages/pages.css'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import BasicTrigIdentitiesExplorer from '../../../../app/components/trigonometry/identities/basic-identities/BasicTrigoIdentities'
import identityDiagrams from '../../../../app/components/trigonometry/identities/basic-identities/basicIdentitiesDiagrams'
import demoUnitFrame from '../../../../app/components/demo-unit/demoUnitFrame'
import RelatedTools from '@/app/components/related-tools/RelatedTools'
import ExplanationDetails from '@/app/components/ExplanationDetails'
import ToolDemoPlayer from '@/app/components/demo-player/ToolDemoPlayer'
import { processContent } from '@/app/utils/contentProcessor'
import { getRelatedTools } from '@/app/utils/getRelatedTools'
import ToolLinks from '@/app/components/graph-studio/pages/ToolLinks.jsx'


export async function getStaticProps(){

  const keyWords = [
    'basic trigonometric identities',
    'trig identities visualizer',
    'unit circle trig functions',
    'sine cosine tangent unit circle',
    'reciprocal identities',
    'quotient identities',
    'trig function calculator',
    'sin cos tan graph',
    'csc sec cot identities',
    'trig periodicity visualization',
    'reference angle visualizer',
    'interactive trig identities',
    'six trig functions explorer',
    'learn trig identities',
    'unit circle visualizer'
  ]

    const sectionsContent={

    // obj0:{
    //   title:`Key Terms`,
    //   content:``,
    //   before:``,
    //   after:``,
    //   link:'',
  
  
    // },
    obj1:{
      title:`Getting Started`,
      content:`The explorer opens centered on the [sine](!#sine-on-the-unit-circle) function. Three controls drive everything you see:

• Drag the blue dot on the circle to rotate θ
• Use the slider below the circle for precise multi-turn rotation
• Toggle **deg** / **rad** for [angle](!/trigonometry#angles) units

The graph on the right plots the active function against θ in real time. As you move the dot, the terminal point P traces the [unit circle](!/trigonometry/unit-circle#1) and the dot on the graph tracks the function value.`,
      before:``,
      after:``,
      link:'',
    },
    obj2:{
      title:`Switching Between the Six Functions`,
      content:`Two controls swap the active function:

• The tab strip above the circle shows [sin](!#sine-on-the-unit-circle), [cos](!#cosine-on-the-unit-circle), [tan](!#tangent-on-the-unit-circle), [csc](!#cosecant-on-the-unit-circle), [sec](!#secant-on-the-unit-circle), [cot](!#cotangent-on-the-unit-circle) in order
• The formula table below the circle is also clickable — tap any row to make it active

When you switch, the diagram redraws to show the correct leg or legs and the graph swaps to that function&apos;s curve. The URL updates with a ?fn= query parameter, so any function view can be shared as a direct link.`,
      before:``,
      after:``,
      link:'',
    },
  
    obj3:{
      title:`Stepping Through the Derivation`,
      content:`Each function has a five-stage derivation accessed through the **Prev / Play / Next** controls:

1. **Place the angle** — the ray rotates and P appears on the unit circle
2. **Identify the leg or legs** — vertical for [sine](!/trigonometry/functions#1), horizontal for [cosine](!/trigonometry/functions#2), both for [tangent](!/trigonometry/functions#3)
3. **Read the value** — leg length for sin and cos, a ratio for tan and cot, a reciprocal for csc and sec
4. **Sign and range** — the quadrant logic and the [reference angle](!/trigonometry/unit-circle#5)
5. **Periodicity** — drag past 360° to see the spiral arc and coterminal ghost dots

Use Play to auto-advance or step manually with Prev and Next. The rule and description update at each stage.`,
      before:``,
      after:``,
      link:'',
    },
    obj4:{
      title:`Reading the Unit Circle Display`,
      content:`The unit circle on the left shows several elements that build up across the steps:

• The red ray from the origin marks the current angle $\\theta$
• The blue point P sits at $(\\cos\\theta, \\sin\\theta)$
• The signed leg — vertical, horizontal, or both — shows the function&apos;s geometric meaning
• A small arc near the origin marks the reference angle once revealed

Watch how each leg flips sign as P crosses an axis — the vertical leg is [sine](!#sine-step-2-drop-the-vertical-leg), the horizontal one [cosine](!#cosine-step-2-project-onto-the-x-axis). That sign flip is the geometric origin of all four quadrant sign rules.`,
      before:``,
      after:``,
      link:'',
    },
    obj5:{
      title:`Reading the Graph`,
      content:`The graph on the right plots the active function across multiple [periods](!/trigonometry/graphs#7). Key features to watch:

• A blue dot tracks the function value at the current θ
• Vertical dashed lines mark **asymptotes** — at 90° and 270° for [tan](!#tangent-on-the-unit-circle) and [sec](!#secant-on-the-unit-circle), at 0°, 180°, and 360° for [cot](!#cotangent-on-the-unit-circle) and [csc](!#cosecant-on-the-unit-circle)
• **Ghost dots** highlight [coterminal angles](!/trigonometry/degrees-radians#7) where the function takes the same value

The curve&apos;s range is fixed per function: bounded between $-1$ and $1$ for $\\sin\\theta$ and $\\cos\\theta$, unbounded for the other four.`,
      before:``,
      after:``,
      link:'',
    },
    obj6:{
      title:`Exploring Periodicity`,
      content:`The slider sweeps past 360° to reveal what makes trig functions cyclic. As θ exceeds one full turn:

• The ray keeps rotating but P returns to the same circle position
• The arc near the origin spirals outward to count the rotations
• Ghost dots appear on the graph at every coterminal angle

For [sin](!#sine-on-the-unit-circle), [cos](!#cosine-on-the-unit-circle), [csc](!#cosecant-on-the-unit-circle), and [sec](!#secant-on-the-unit-circle), this means $f(\\theta + 360°) = f(\\theta)$. For [tan](!#tangent-on-the-unit-circle) and [cot](!#cotangent-on-the-unit-circle), the period is shorter — $f(\\theta + 180°) = f(\\theta)$ — visible as twice the repetition rate on the graph.`,
      before:``,
      after:``,
      link:'',
    },
    obj7:{
      title:`The Live Formula Table`,
      content:`Below the circle, a table lists all six functions with their current values at θ:

• The **Function** column names the function with $(\\theta)$ notation
• The **Reading** column states the geometric or algebraic recipe — vertical leg, $\\sin\\theta / \\cos\\theta$, $1 / \\sin\\theta$, and so on
• The **Value at θ** column updates as you drag

Watch how reciprocal pairs move together: when $\\sin\\theta$ is small, $\\csc\\theta$ is large. When $\\cos\\theta = 0$, $\\sec\\theta$ blows up. The table makes these relationships numerical and concrete.`,
      before:``,
      after:``,
      link:'',
    },
    obj8:{
      title:`What Are the Basic Trigonometric Identities?`,
      content:`The basic identities relate the six trig functions to each other through simple ratios. They fall into two groups.

**Reciprocal identities:**

$$\\csc\\theta = \\frac{1}{\\sin\\theta} \\qquad \\sec\\theta = \\frac{1}{\\cos\\theta} \\qquad \\cot\\theta = \\frac{1}{\\tan\\theta}$$

**Quotient identities:**

$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\qquad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$$

Together they mean only two of the six functions — usually $\\sin\\theta$ and $\\cos\\theta$ — are truly independent. The other four are algebraic combinations of those two.

For broader coverage, see **trigonometric identities theory**.`,
      before:``,
      after:``,
      link:'',
    },
    obj9:{
      title:`Defining Trig Functions on the Unit Circle`,
      content:`On the unit circle, the terminal point of angle θ sits at coordinates $(\\cos\\theta, \\sin\\theta)$. From this single fact, every trig function follows:

• $\\sin\\theta$ is the y-coordinate of P
• $\\cos\\theta$ is the x-coordinate of P
• $\\tan\\theta = \\sin\\theta / \\cos\\theta$ is the slope of the ray
• $\\csc\\theta$, $\\sec\\theta$, $\\cot\\theta$ are reciprocals of the above

This definition extends trig beyond right triangles to any real angle — positive or negative, more than 360°, in any quadrant. For the right-triangle perspective, see **right triangle trigonometry**.`,
      before:``,
      after:``,
      link:'',
    },
    obj10:{
      title:`Periodicity and Reference Angles`,
      content:`Two facts make trig functions usable for any angle, no matter how large.

**Periodicity** means values repeat at a fixed interval. [Sin](!#sine-on-the-unit-circle), [cos](!#cosine-on-the-unit-circle), [csc](!#cosecant-on-the-unit-circle), and [sec](!#secant-on-the-unit-circle) have period $360°$ (or $2\\pi$). [Tan](!#tangent-on-the-unit-circle) and [cot](!#cotangent-on-the-unit-circle) have period $180°$ (or $\\pi$) because dividing two functions that both flip sign produces a function that does not.

**Reference angle** is the acute angle between the terminal ray and the x-axis. It reduces any angle to a Q1 calculation — once you know $|\\sin 30°| = 0.5$, you know $|\\sin\\theta| = 0.5$ for every coterminal or reflected angle. The quadrant supplies the sign.

For deeper coverage, see **periodicity** and **reference angles**.`,
      before:``,
      after:``,
      link:'',
    },
    obj11:{
      title:`Related Concepts and Tools`,
      content:`Explore connected topics:

[Trigonometric functions graphs](!/trigonometry/visual-tools/functions-graphs) — adjustable [amplitude](!/trigonometry/graphs#6), period, and [phase shift](!/trigonometry/graphs#8) for each function

[Functions signs by quadrant](!/trigonometry/visual-tools/functions-signs) — focused view of the four quadrant sign patterns

[Angle types explorer](!/trigonometry/visual-tools/angle-types) — acute, obtuse, reflex, and coterminal classification

[Pythagorean identity](!/trigonometry/visual-tools/pythagorean-identities) — the $\\sin^2\\theta + \\cos^2\\theta = 1$ relationship from the [unit circle](!/visual-tools/unit-circle)

[Double angle identities](!/trigonometry/visual-tools/double-angle-identities) — geometric derivations for $\\sin 2\\theta$ and $\\cos 2\\theta$

**[Unit circle](!/trigonometry/unit-circle)** — the geometric setup every identity here is read from

[Angle explorer](!/trigonometry/visual-tools/angle-explorer) — quadrants, reference angles and coterminal angles for any input angle

[Half angle identities](!/trigonometry/visual-tools/half-angle-identities) — geometric derivations for $\\sin(\\theta/2)$ and $\\cos(\\theta/2)$

[Negative angle identities](!/trigonometry/visual-tools/negative-angle-identities) — parity of the six functions under $\\theta \\to -\\theta$

[Supplementary angle identities](!/trigonometry/visual-tools/supplementary-angle-identities) — behaviour of the six functions under $\\theta \\to \\pi - \\theta$`,
      before:``,
      after:``,
      link:'',
    },

    obj12:{
      title:`Sine on the Unit Circle`,
      content:`**Sine** is the y-coordinate of the terminal point P: as the red ray rotates through $\\theta$, $\\sin\\theta$ is the signed height of P above the x-axis, bounded between $-1$ and $1$.`,
      before:``,
      after:`The explorer derives it in five stages: [place the angle](!#sine-step-1-place-the-angle), [drop the vertical leg](!#sine-step-2-drop-the-vertical-leg), [trace on the graph](!#sine-step-3-trace-on-the-graph), [reference angle](!#sine-step-4-reference-angle), and [periodicity](!#sine-step-5-periodicity).

Sine is positive in Quadrants I–II (P above the axis), negative in III–IV, odd ($\\sin(-\\theta) = -\\sin\\theta$), and has period $360°$. Its reciprocal is [cosecant](!#cosecant-on-the-unit-circle), and it pairs with [cosine](!#cosine-on-the-unit-circle) to build every other function.`,
      link:'',
    },
    obj13:{
      title:`Cosine on the Unit Circle`,
      content:`**Cosine** is the x-coordinate of the terminal point P: the signed horizontal distance from the origin to the foot of P, bounded between $-1$ and $1$.`,
      before:``,
      after:`The five-stage derivation: [place the angle](!#cosine-step-1-place-the-angle), [project onto the x-axis](!#cosine-step-2-project-onto-the-x-axis), [trace on the graph](!#cosine-step-3-trace-on-the-graph), [reference angle](!#cosine-step-4-reference-angle), and [periodicity](!#cosine-step-5-periodicity).

Cosine is positive in Quadrants I and IV (P to the right of the y-axis), even ($\\cos(-\\theta) = \\cos\\theta$), and has period $360°$. Its reciprocal is [secant](!#secant-on-the-unit-circle); together with [sine](!#sine-on-the-unit-circle) it generates the four remaining functions.`,
      link:'',
    },
    obj14:{
      title:`Tangent on the Unit Circle`,
      content:`**Tangent** is the ratio of the two legs: $\\tan\\theta = \\sin\\theta / \\cos\\theta$ — the slope of the red ray.`,
      before:``,
      after:`The derivation: [place the angle](!#tangent-step-1-place-the-angle), [read both legs](!#tangent-step-2-read-both-legs), [form the ratio](!#tangent-step-3-form-the-ratio), [sign by quadrant](!#tangent-step-4-sign-by-quadrant), and [periodicity](!#tangent-step-5-periodicity).

Tangent is unbounded, diverging at $90°$ and $270°$ where the [cosine](!#cosine-on-the-unit-circle) leg vanishes — the dashed asymptotes on the graph. Its reciprocal is [cotangent](!#cotangent-on-the-unit-circle), and its period is only $180°$.`,
      link:'',
    },
    obj15:{
      title:`Cosecant on the Unit Circle`,
      content:`**Cosecant** is the reciprocal of sine: $\\csc\\theta = 1 / \\sin\\theta$, read from the same vertical leg as [sine](!#sine-on-the-unit-circle) and then inverted.`,
      before:``,
      after:`The derivation: [place the angle](!#cosecant-step-1-place-the-angle), [identify the vertical leg](!#cosecant-step-2-identify-the-vertical-leg), [take the reciprocal](!#cosecant-step-3-take-the-reciprocal), [range and sign](!#cosecant-step-4-range-and-sign), and [periodicity](!#cosecant-step-5-periodicity).

Wherever it is defined, $|\\csc\\theta| \\ge 1$ — a small sine makes a large cosecant. It diverges at $0°$, $180°$, and $360°$, always matches sine's sign, and shares sine's $360°$ period.`,
      link:'',
    },
    obj16:{
      title:`Secant on the Unit Circle`,
      content:`**Secant** is the reciprocal of cosine: $\\sec\\theta = 1 / \\cos\\theta$, built from the horizontal leg of [cosine](!#cosine-on-the-unit-circle).`,
      before:``,
      after:`The derivation: [place the angle](!#secant-step-1-place-the-angle), [identify the horizontal leg](!#secant-step-2-identify-the-horizontal-leg), [take the reciprocal](!#secant-step-3-take-the-reciprocal), [range and sign](!#secant-step-4-range-and-sign), and [periodicity](!#secant-step-5-periodicity).

Like its partner [cosecant](!#cosecant-on-the-unit-circle), secant satisfies $|\\sec\\theta| \\ge 1$ wherever defined. It diverges at $90°$ and $270°$, matches cosine's sign, and repeats every $360°$.`,
      link:'',
    },
    obj17:{
      title:`Cotangent on the Unit Circle`,
      content:`**Cotangent** is the inverted ratio: $\\cot\\theta = \\cos\\theta / \\sin\\theta = 1 / \\tan\\theta$ — the run over the rise of the red ray.`,
      before:``,
      after:`The derivation: [place the angle](!#cotangent-step-1-place-the-angle), [read both legs](!#cotangent-step-2-read-both-legs), [form the ratio](!#cotangent-step-3-form-the-ratio), [sign by quadrant](!#cotangent-step-4-sign-by-quadrant), and [periodicity](!#cotangent-step-5-periodicity).

Cotangent diverges where the sine leg vanishes — $0°$, $180°$, $360°$ — exactly where [tangent](!#tangent-on-the-unit-circle) is zero, and shares tangent's $180°$ period and quadrant sign pattern.`,
      link:'',
    },

    obj18:{
      title:`Sine, Step 1: Place the Angle`,
      content:`The derivation of [sine](!#sine-on-the-unit-circle) starts by rotating the red ray counterclockwise from the positive x-axis through $\\theta$. The terminal point P appears where the ray meets the unit circle.`,
      before:``,
      after:`Everything that follows reads geometry off P — placing the angle in standard position is what turns "an angle" into "a point whose coordinates we can measure."`,
      link:'',
    },
    obj19:{
      title:`Sine, Step 2: Drop the Vertical Leg`,
      content:`From P, a perpendicular drops to the x-axis. The signed length of that vertical leg **is** $\\sin\\theta$: positive when P is above the axis, negative below.`,
      before:``,
      after:`This is the geometric definition — sine is not a formula but a length with a sign, which is why it can never exceed the circle's radius of $1$.`,
      link:'',
    },
    obj20:{
      title:`Sine, Step 3: Trace on the Graph`,
      content:`Plot $\\theta$ horizontally and $\\sin\\theta$ vertically: the tracking dot on the curve sits at exactly the same height as P's y-coordinate on the circle.`,
      before:``,
      after:`Dragging the dot shows the circle and the wave are the same information in two pictures — the sine wave is the circle's height unrolled along the angle axis.`,
      link:'',
    },
    obj21:{
      title:`Sine, Step 4: Reference Angle`,
      content:`The green arc marks the **reference angle** — the acute angle between the ray and the nearest x-axis. Its sine matches $\\sin\\theta$ in magnitude; the quadrant fixes the sign.`,
      before:``,
      after:`At the frozen $140°$ the reference angle is $40°$: $\\sin 140° = \\sin 40°$, positive because Quadrant II keeps the vertical leg above the axis.`,
      link:'',
    },
    obj22:{
      title:`Sine, Step 5: Periodicity`,
      content:`Past $360°$ the ray keeps rotating — the red arc spirals outward counting turns — but P returns to the same position, so $\\sin(\\theta + 360°) = \\sin\\theta$.`,
      before:``,
      after:`The ghost dots on the graph mark coterminal angles at the same height: the frozen $410°$ repeats the value of $50°$ exactly one turn earlier.`,
      link:'',
    },
    obj23:{
      title:`Cosine, Step 1: Place the Angle`,
      content:`The derivation of [cosine](!#cosine-on-the-unit-circle) begins the same way every function does: rotate the red ray through $\\theta$ and mark the terminal point P on the unit circle.`,
      before:``,
      after:`With P fixed, cosine will come from the horizontal direction — the complementary reading to sine's vertical one.`,
      link:'',
    },
    obj24:{
      title:`Cosine, Step 2: Project onto the X-Axis`,
      content:`Project P straight down (or up) onto the x-axis. The signed distance from the origin to that foot **is** $\\cos\\theta$: positive to the right of the origin, negative to the left.`,
      before:``,
      after:`The amber horizontal leg is the whole definition — cosine measures how far around the circle the angle has carried P in the x-direction.`,
      link:'',
    },
    obj25:{
      title:`Cosine, Step 3: Trace on the Graph`,
      content:`Plot $\\theta$ horizontally and $\\cos\\theta$ vertically. The tracking dot follows the length of the amber leg as the ray sweeps.`,
      before:``,
      after:`The result is the cosine wave — the same shape as sine but starting at its maximum of $1$, because at $\\theta = 0°$ the point P sits fully to the right.`,
      link:'',
    },
    obj26:{
      title:`Cosine, Step 4: Reference Angle`,
      content:`The reference angle — the acute angle between the ray and the nearest x-axis — carries cosine's magnitude; the quadrant decides the sign.`,
      before:``,
      after:`At the frozen $140°$: reference angle $40°$, so $\\cos 140° = -\\cos 40°$ — negative, because Quadrant II puts the foot of P left of the origin.`,
      link:'',
    },
    obj27:{
      title:`Cosine, Step 5: Periodicity`,
      content:`One full turn brings P back exactly: $\\cos(\\theta + 360°) = \\cos\\theta$. The spiral arc counts rotations while the value cycles.`,
      before:``,
      after:`Ghost dots on the curve mark the coterminal angles — at $410°$ the amber leg is identical to the one at $50°$.`,
      link:'',
    },
    obj28:{
      title:`Tangent, Step 1: Place the Angle`,
      content:`The derivation of [tangent](!#tangent-on-the-unit-circle) starts from the same standard position: red ray through $\\theta$, terminal point P on the circle.`,
      before:``,
      after:`Tangent will need both coordinates of P, so this single placement feeds two measurements at once.`,
      link:'',
    },
    obj29:{
      title:`Tangent, Step 2: Read Both Legs`,
      content:`Both legs light up: the blue vertical leg is $\\sin\\theta$ and the amber horizontal leg is $\\cos\\theta$. Tangent uses the pair.`,
      before:``,
      after:`Seeing the two legs together is the point of this step — tangent is not a new measurement but a relationship between the two existing ones.`,
      link:'',
    },
    obj30:{
      title:`Tangent, Step 3: Form the Ratio`,
      content:`Divide: $\\tan\\theta = \\sin\\theta / \\cos\\theta$ — rise over run, the slope of the red ray. The graph plots that ratio.`,
      before:``,
      after:`Where the amber leg shrinks to zero — $90°$ and $270°$ — the division blows up: the dashed vertical asymptotes on the graph.`,
      link:'',
    },
    obj31:{
      title:`Tangent, Step 4: Sign by Quadrant`,
      content:`Tangent is positive where the legs agree in sign — Quadrants I and III — and negative where they differ — Quadrants II and IV.`,
      before:``,
      after:`At the frozen $140°$ the blue leg is positive and the amber leg negative, so $\\tan 140°$ is negative: the tracking dot sits below the axis.`,
      link:'',
    },
    obj32:{
      title:`Tangent, Step 5: Periodicity`,
      content:`Tangent repeats every $180°$ — twice as fast as sine and cosine — because a half turn flips both legs and the two sign changes cancel in the ratio: $\\tan(\\theta + 180°) = \\tan\\theta$.`,
      before:``,
      after:`The graph fits twice as many periods into the same span; the ghost dots mark repeats every half turn, not just every full one.`,
      link:'',
    },
    obj33:{
      title:`Cosecant, Step 1: Place the Angle`,
      content:`The derivation of [cosecant](!#cosecant-on-the-unit-circle) begins with the standard placement: red ray through $\\theta$, terminal point P on the unit circle.`,
      before:``,
      after:`Cosecant is built on sine, so the vertical direction is where this derivation is headed.`,
      link:'',
    },
    obj34:{
      title:`Cosecant, Step 2: Identify the Vertical Leg`,
      content:`The blue vertical leg from P to the x-axis is $\\sin\\theta$ — the same leg the sine derivation uses.`,
      before:``,
      after:`Cosecant adds nothing geometric at this stage; it borrows sine's measurement and prepares to invert it.`,
      link:'',
    },
    obj35:{
      title:`Cosecant, Step 3: Take the Reciprocal`,
      content:`Invert the leg: $\\csc\\theta = 1 / \\sin\\theta$. The graph shows the consequence — where sine is small, cosecant is huge.`,
      before:``,
      after:`At $0°$, $180°$, and $360°$ the leg vanishes entirely and cosecant diverges: the dashed asymptotes sit exactly at sine's zeros.`,
      link:'',
    },
    obj36:{
      title:`Cosecant, Step 4: Range and Sign`,
      content:`Because $|\\sin\\theta| \\le 1$, its reciprocal satisfies $|\\csc\\theta| \\ge 1$ wherever defined — the curve never enters the band between $-1$ and $1$.`,
      before:``,
      after:`The sign always matches sine's: positive in Quadrants I–II, negative in III–IV. The frozen $140°$ gives a positive cosecant just above $1.5$.`,
      link:'',
    },
    obj37:{
      title:`Cosecant, Step 5: Periodicity`,
      content:`Cosecant inherits its cycle from sine: $\\csc(\\theta + 360°) = \\csc\\theta$. The spiral counts turns while the value repeats.`,
      before:``,
      after:`Ghost dots mark the coterminal repeats — every branch of the curve returns identically after each full rotation.`,
      link:'',
    },
    obj38:{
      title:`Secant, Step 1: Place the Angle`,
      content:`The derivation of [secant](!#secant-on-the-unit-circle) starts identically: red ray through $\\theta$, terminal point P on the circle.`,
      before:``,
      after:`Secant builds on cosine, so the horizontal leg is the one to watch.`,
      link:'',
    },
    obj39:{
      title:`Secant, Step 2: Identify the Horizontal Leg`,
      content:`The amber horizontal leg from the origin to the foot of P is $\\cos\\theta$ — the cosine measurement, reused.`,
      before:``,
      after:`As with cosecant, no new geometry appears: secant is an algebraic move performed on an existing leg.`,
      link:'',
    },
    obj40:{
      title:`Secant, Step 3: Take the Reciprocal`,
      content:`Invert the leg: $\\sec\\theta = 1 / \\cos\\theta$. The graph diverges where the amber leg vanishes — at $90°$ and $270°$, cosine's zeros.`,
      before:``,
      after:`Those are the same asymptote positions as tangent's, since both divide by $\\cos\\theta$.`,
      link:'',
    },
    obj41:{
      title:`Secant, Step 4: Range and Sign`,
      content:`Since $|\\cos\\theta| \\le 1$, the reciprocal obeys $|\\sec\\theta| \\ge 1$ — the curve stays outside the unit band, touching it only at $\\theta = 0°$, $180°$, $360°$.`,
      before:``,
      after:`The sign follows cosine: positive in Quadrants I and IV, negative in II and III. At the frozen $140°$, secant is negative.`,
      link:'',
    },
    obj42:{
      title:`Secant, Step 5: Periodicity`,
      content:`Secant repeats with cosine's full-turn cycle: $\\sec(\\theta + 360°) = \\sec\\theta$, spiral growing while the value loops.`,
      before:``,
      after:`Ghost dots on the graph mark each coterminal angle where the branch pattern recurs.`,
      link:'',
    },
    obj43:{
      title:`Cotangent, Step 1: Place the Angle`,
      content:`The derivation of [cotangent](!#cotangent-on-the-unit-circle) opens with the shared first move: red ray through $\\theta$, terminal point P.`,
      before:``,
      after:`Like tangent, cotangent will read both legs of P — just in the opposite order.`,
      link:'',
    },
    obj44:{
      title:`Cotangent, Step 2: Read Both Legs`,
      content:`Both legs appear: the blue vertical $\\sin\\theta$ and the amber horizontal $\\cos\\theta$.`,
      before:``,
      after:`The pair is the same as tangent's; the difference is entirely in which leg goes on top of the ratio.`,
      link:'',
    },
    obj45:{
      title:`Cotangent, Step 3: Form the Ratio`,
      content:`Divide the other way: $\\cot\\theta = \\cos\\theta / \\sin\\theta = 1 / \\tan\\theta$ — run over rise. The graph diverges where the sine leg vanishes: $0°$, $180°$, $360°$.`,
      before:``,
      after:`Cotangent's asymptotes sit exactly where tangent crosses zero, and vice versa — the two curves interlock.`,
      link:'',
    },
    obj46:{
      title:`Cotangent, Step 4: Sign by Quadrant`,
      content:`Cotangent shares tangent's sign pattern: positive in Quadrants I and III where the legs agree, negative in II and IV where they differ.`,
      before:``,
      after:`At the frozen $140°$ the legs disagree in sign, so $\\cot 140°$ is negative — the dot sits below the axis.`,
      link:'',
    },
    obj47:{
      title:`Cotangent, Step 5: Periodicity`,
      content:`Like tangent, cotangent repeats every half turn: $\\cot(\\theta + 180°) = \\cot\\theta$, because both legs flip sign together and the flips cancel in the ratio.`,
      before:``,
      after:`The graph packs a full copy of the curve into each $180°$ span, with ghost dots marking every repeat.`,
      link:'',
    },

  }


  const faqQuestions = {
    obj1: {
      question: "What are the basic trigonometric identities?",
      answer: "The basic identities are two groups of relationships among the six trig functions. The reciprocal identities define csc, sec, and cot as 1 over sin, 1 over cos, and 1 over tan. The quotient identities define tan and cot as the ratios sin over cos and cos over sin. Only sin and cos are truly independent; the other four are algebraic combinations of those two."
    },
    obj2: {
      question: "How are sine and cosine defined on the unit circle?",
      answer: "On the unit circle, the terminal point of angle theta has coordinates (cos theta, sin theta). The x-coordinate is cos theta and the y-coordinate is sin theta. This definition works for any real angle, positive or negative, including angles beyond 360 degrees, and extends trigonometry beyond the right-triangle setting."
    },
    obj3: {
      question: "What is the difference between reciprocal and quotient identities?",
      answer: "Reciprocal identities express one function as 1 divided by another, like sec theta equals 1 over cos theta. Quotient identities express one function as a ratio of two others, like tan theta equals sin theta over cos theta. Reciprocal identities pair functions in three couples, while quotient identities show how the four remaining functions all build from sin and cos."
    },
    obj4: {
      question: "Why does tangent have a period of 180 degrees but sine has 360?",
      answer: "Tangent is the ratio sin theta over cos theta. When theta increases by 180 degrees, both sin and cos flip sign, and a negative divided by a negative is positive. The two sign flips cancel inside the ratio, so tan returns to its original value after only half a turn. Sine and cosine themselves need a full 360-degree turn to return."
    },
    obj5: {
      question: "How do you find a trig function value for any angle?",
      answer: "First, reduce the angle to its reference angle, which is the acute angle between the terminal ray and the x-axis. Compute or recall the function value for that acute angle. Finally, determine the sign from which quadrant the original angle terminates in. The standard ASTC pattern fixes the sign for each function in each quadrant."
    }
  }

  const schemas = {
    webApplication: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Basic Trigonometric Identities Explorer",
      "description": "Explore all six trig functions on the unit circle. Drag the angle, step through derivations, and see reciprocal and quotient identities emerge visually.",
      "url": "https://www.learnmathclass.com/trigonometry/visual-tools/basic-identities",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        "Drag the terminal point around the unit circle to rotate theta",
        "Switch between sin, cos, tan, csc, sec, and cot via tabs",
        "Step through a five-stage derivation for each function",
        "Multi-turn slider sweeps past 360 degrees with spiral coterminal ghost dots",
        "Live formula table shows the reading and current value for all six functions",
        "Toggle between degrees and radians for angle display",
        "Deep-linkable URLs preserve the active function via ?fn= query parameter"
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
          "name": "Basic Trigonometric Identities",
          "item": "https://www.learnmathclass.com/trigonometry/visual-tools/basic-identities"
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




  // Framed illustration units for the per-state sections (Line 1 v5): frozen
  // circle+graph scene + attached picture-reading panel. The 30 step units are
  // systematic (6 functions x 5 shared stages), so they are built in a loop.
  const FN_LABEL = { sin: 'Sine', cos: 'Cosine', tan: 'Tangent', csc: 'Cosecant', sec: 'Secant', cot: 'Cotangent' };
  const OVERVIEW_TEXT = {
    sin: 'The vertical leg of the unit-circle triangle IS the sine; the curve on the right tracks it as the ray turns.',
    cos: 'The horizontal leg IS the cosine; the curve on the right follows the x-projection of the moving point.',
    tan: 'Tangent is the ratio of the legs &#8212; vertical over horizontal &#8212; with asymptotes wherever the horizontal leg vanishes.',
    csc: 'Cosecant flips the vertical leg into its reciprocal: U-branches blowing up wherever sine shrinks to zero.',
    sec: 'Secant flips the horizontal leg: the same U-branch architecture, with poles at cosine&#8217;s zeros.',
    cot: 'Cotangent is horizontal over vertical &#8212; tangent inverted, falling where tangent climbs.',
  };
  const STEP2_TEXT = {
    sin: 'The vertical leg lights up on the circle &#8212; the geometric quantity that IS sin&#8202;&#952;.',
    cos: 'The horizontal projection lights up &#8212; the geometric quantity that IS cos&#8202;&#952;.',
    tan: 'Both legs light up: tangent will be their ratio, vertical over horizontal.',
    csc: 'The vertical leg lights up &#8212; cosecant is about to flip it into a reciprocal.',
    sec: 'The horizontal leg lights up &#8212; secant is its reciprocal.',
    cot: 'Both legs light up: cotangent takes horizontal over vertical.',
  };
  const STEP_CAPTION = ['Step 1: the angle placed', 'Step 2: the leg highlighted', 'Step 3: pinned to the graph',
    'Step 4: reference angle at 140&#176;', 'Step 5: one turn later'];
  const STEP_TEXT_345 = [
    'The tracking dot pins the graph at &#952; = 50&#176;, tying the circle reading to the curve.',
    'At 140&#176; the reference-angle arc shows the same magnitude &#8212; the quadrant alone decides the sign.',
    'At 410&#176; the spiral overlays the 50&#176; ghost: one full turn later, the value returns exactly.',
  ];
  const stateUnits = {};
  for (const fn of ['sin', 'cos', 'tan', 'csc', 'sec', 'cot']) {
    stateUnits[fn + '-overview'] = demoUnitFrame({
      svg: identityDiagrams[fn].overview,
      caption: FN_LABEL[fn] + ' paired with its curve, frozen at 50&#176;',
      text: OVERVIEW_TEXT[fn],
    });
    for (let s = 0; s < 5; s++) {
      stateUnits[fn + '-step' + (s + 1)] = demoUnitFrame({
        svg: identityDiagrams[fn].steps[s],
        caption: FN_LABEL[fn] + ' &#8212; ' + STEP_CAPTION[s],
        text: s === 0
          ? 'The ray parks at 50&#176;: circle on the left, the ' + FN_LABEL[fn].toLowerCase() + ' graph on the right, nothing highlighted yet.'
          : s === 1 ? STEP2_TEXT[fn] : STEP_TEXT_345[s - 2],
      });
    }
  }

  const instructions = [
    'Drag the blue dot on the circle, or the **$\\theta$ slider** below it, to rotate the angle — the slider runs past $360°$ for several turns. [Learn more about getting started](!#getting-started)',
    'The **deg** / **rad** buttons switch every angle readout between degrees and radians. [Learn more about the units](!#getting-started)',
    'The six **tabs** switch the active function between $\\sin$, $\\cos$, $\\tan$, $\\csc$, $\\sec$ and $\\cot$; the circle, the graph and the steps all follow. [Learn more about switching functions](!#switching-between-the-six-functions)',
    'Press **Play**, or step with **Next ›** and **‹ Prev**, to build the function in five stages: place the angle, read the leg, trace the graph, reference angle, periodicity. **Reset** starts over. [Learn more about the derivation](!#stepping-through-the-derivation)',
    'On the unit circle, the red ray marks $\\theta$, the point $P$ sits at $(\\cos\\theta, \\sin\\theta)$, and the coloured leg shows the value being read. [Learn more about the circle](!#reading-the-unit-circle-display)',
    'The graph plots the active function over several periods, with a dot at the current angle and dashed asymptotes. [Learn more about the graph](!#reading-the-graph)',
    'Push the slider past $360°$ to see the point return to the same place and the value repeat. [Learn more about periodicity](!#exploring-periodicity)',
    'The **live table** under the circle lists all six functions with their recipe and value at $\\theta$; click a row to switch to it. [Learn more about the table](!#the-live-formula-table)',
  ]

  /* Animated demos (ToolDemoPlayer v3) against the real
     BasicTrigIdentitiesExplorer (syncQuery off). Range 0 = the θ slider,
     -360..1080 degrees. Tab = nth 0, table row = nth 1. */
  const demos = {
    'stepping-through-the-derivation': {
      title: 'The sine derivation, step by step',
      script: [
        { say: `STEP 1 IS ON: PLACE THE ANGLE
DRAG θ → 135°.
Red ray turns. Point P follows.` },
        { slide: { range: 0 }, to: 135, ms: 1500 },
        { wait: 2400 },
        { say: `TAP Next › — STEP 2
Drop the vertical leg.
Its signed length = sin θ.` },
        { click: { button: 'Next ›', exact: true } },
        { wait: 2600 },
        { say: `TAP Next › — STEP 3
Trace on the graph.
Blue dot on the wave = same value.` },
        { click: { button: 'Next ›', exact: true } },
        { wait: 2600 },
        { say: `TAP Next › — STEP 4
Reference angle: 45°.
Acute angle to the x-axis. Sets the size.` },
        { click: { button: 'Next ›', exact: true } },
        { wait: 2600 },
        { say: `TAP Next › — STEP 5
Periodicity.
Every 360°: same point, same value.` },
        { click: { button: 'Next ›', exact: true } },
        { wait: 2800 },
      ],
    },
    'exploring-periodicity': {
      title: 'Angle, turns and units',
      script: [
        { say: `DRAG θ → 150°
Quadrant II. Ray and point follow.
sin still positive.` },
        { slide: { range: 0 }, to: 150, ms: 1500 },
        { wait: 2400 },
        { say: `DRAG θ → 510°
One full turn more.
Same point. Same value. Arc spirals.` },
        { slide: { range: 0 }, to: 510, ms: 1900 },
        { wait: 2600 },
        { say: `TAP rad
Angles now in radians.
510° = 17π/6.` },
        { click: { button: 'rad', exact: true } },
        { wait: 2400 },
        { say: `DRAG θ → −60°
Negative angle: clockwise.
sin negative. Point below the axis.` },
        { slide: { range: 0 }, to: -60, ms: 1900 },
        { wait: 2600 },
        { say: `TAP deg
Back to degrees.` },
        { click: { button: 'deg', exact: true } },
        { wait: 2000 },
      ],
    },
    'the-live-formula-table': {
      title: 'Functions and the live table',
      script: [
        { say: `TAP tan(θ)
Both legs used.
tan = sin ÷ cos.` },
        { click: { button: 'tan(θ)', exact: true } },
        { wait: 2400 },
        { say: `DRAG θ → 90°
cos = 0.
tan undefined. Graph at an asymptote.` },
        { slide: { range: 0 }, to: 90, ms: 1500 },
        { wait: 2600 },
        { say: `TAP TABLE ROW csc(θ)
Row tap = tab tap.
csc = 1 / sin = 1 at 90°.` },
        { click: { button: 'csc(θ)', nth: 1 } },
        { wait: 2400 },
        { say: `TAP TABLE ROW cos(θ)
Horizontal leg. cos 90° = 0.` },
        { click: { button: 'cos(θ)', nth: 1 } },
        { wait: 2400 },
        { say: `DRAG θ → 45°
Whole value column updates.
sin = cos = 0.707. tan = 1.` },
        { slide: { range: 0 }, to: 45, ms: 1500 },
        { wait: 2600 },
      ],
    },
  }

  const explanations = {
    sin: { steps: [
      `Rotate the ray from the positive x-axis through θ counterclockwise. The terminal point P sits on the unit circle. [Full treatment](!#sine-step-1-place-the-angle) · [All about sine](!#sine-on-the-unit-circle)`,
      `From P, drop a perpendicular to the x-axis. The signed length of that leg is sin θ — positive above the x-axis, negative below. [Full treatment](!#sine-step-2-drop-the-vertical-leg) · [All about sine](!#sine-on-the-unit-circle)`,
      `Plot θ horizontally, sin θ vertically. The dot on the curve sits at the same height as P's y-coordinate on the circle. [Full treatment](!#sine-step-3-trace-on-the-graph) · [All about sine](!#sine-on-the-unit-circle)`,
      `The acute angle from the ray to the nearest x-axis. Its sine matches sin θ in magnitude; the quadrant fixes the sign. [Full treatment](!#sine-step-4-reference-angle) · [All about sine](!#sine-on-the-unit-circle)`,
      `Drag past 360° — the ray keeps rotating and the arc spirals outward, but P returns to the same circle position. So sin(θ + 360°) = sin θ. The graph shows this: the curve repeats every full turn, and ghost dots mark coterminal angles at the same height. [Full treatment](!#sine-step-5-periodicity) · [All about sine](!#sine-on-the-unit-circle)`,
    ] },
    cos: { steps: [
      `Rotate the ray through θ. P is the terminal point on the unit circle. [Full treatment](!#cosine-step-1-place-the-angle) · [All about cosine](!#cosine-on-the-unit-circle)`,
      `The signed horizontal distance from O to the foot of P is cos θ — positive to the right, negative to the left. [Full treatment](!#cosine-step-2-project-onto-the-x-axis) · [All about cosine](!#cosine-on-the-unit-circle)`,
      `Plot θ horizontally, cos θ vertically. The dot sits at the foot of the perpendicular from P. [Full treatment](!#cosine-step-3-trace-on-the-graph) · [All about cosine](!#cosine-on-the-unit-circle)`,
      `The acute angle from the ray to the nearest x-axis. Its cosine matches cos θ in magnitude; the quadrant fixes the sign. [Full treatment](!#cosine-step-4-reference-angle) · [All about cosine](!#cosine-on-the-unit-circle)`,
      `Drag past 360° — the spiral arc grows but P comes back to the same place. cos(θ + 360°) = cos θ. The curve repeats every full turn; ghost dots on the graph show coterminals at the same height. [Full treatment](!#cosine-step-5-periodicity) · [All about cosine](!#cosine-on-the-unit-circle)`,
    ] },
    tan: { steps: [
      `Rotate the ray through θ. P sits on the unit circle. [Full treatment](!#tangent-step-1-place-the-angle) · [All about tangent](!#tangent-on-the-unit-circle)`,
      `The vertical leg is sin θ, the horizontal leg is cos θ. Tangent uses both. [Full treatment](!#tangent-step-2-read-both-legs) · [All about tangent](!#tangent-on-the-unit-circle)`,
      `tan θ = sin θ / cos θ. The graph plots that ratio. It diverges where cos θ = 0 — at 90° and 270°. [Full treatment](!#tangent-step-3-form-the-ratio) · [All about tangent](!#tangent-on-the-unit-circle)`,
      `tan θ is positive when both legs have the same sign (Q1, Q3) and negative when they differ (Q2, Q4). [Full treatment](!#tangent-step-4-sign-by-quadrant) · [All about tangent](!#tangent-on-the-unit-circle)`,
      `Tangent actually repeats every 180° — twice as fast as sine and cosine. Past 360° the spiral arc grows, but tan(θ + 180°) = tan θ. The graph shows three full periods. [Full treatment](!#tangent-step-5-periodicity) · [All about tangent](!#tangent-on-the-unit-circle)`,
    ] },
    csc: { steps: [
      `Rotate the ray through θ. P sits on the unit circle. [Full treatment](!#cosecant-step-1-place-the-angle) · [All about cosecant](!#cosecant-on-the-unit-circle)`,
      `The signed vertical leg is sin θ. [Full treatment](!#cosecant-step-2-identify-the-vertical-leg) · [All about cosecant](!#cosecant-on-the-unit-circle)`,
      `csc θ = 1 / sin θ. It blows up where sin θ = 0 — at 0°, 180°, and 360°. [Full treatment](!#cosecant-step-3-take-the-reciprocal) · [All about cosecant](!#cosecant-on-the-unit-circle)`,
      `|csc θ| ≥ 1 wherever it is defined; the sign matches sin θ. [Full treatment](!#cosecant-step-4-range-and-sign) · [All about cosecant](!#cosecant-on-the-unit-circle)`,
      `csc inherits its period from sin: csc(θ + 360°) = csc θ. Drag past 360° — the spiral grows but the function value cycles. Ghost dots on the graph mark coterminals. [Full treatment](!#cosecant-step-5-periodicity) · [All about cosecant](!#cosecant-on-the-unit-circle)`,
    ] },
    sec: { steps: [
      `Rotate the ray through θ. P sits on the unit circle. [Full treatment](!#secant-step-1-place-the-angle) · [All about secant](!#secant-on-the-unit-circle)`,
      `The signed horizontal leg is cos θ. [Full treatment](!#secant-step-2-identify-the-horizontal-leg) · [All about secant](!#secant-on-the-unit-circle)`,
      `sec θ = 1 / cos θ. It blows up where cos θ = 0 — at 90° and 270°. [Full treatment](!#secant-step-3-take-the-reciprocal) · [All about secant](!#secant-on-the-unit-circle)`,
      `|sec θ| ≥ 1 wherever it is defined; the sign matches cos θ. [Full treatment](!#secant-step-4-range-and-sign) · [All about secant](!#secant-on-the-unit-circle)`,
      `sec inherits its period from cos: sec(θ + 360°) = sec θ. Drag past 360° — the function value cycles even as the spiral keeps growing. [Full treatment](!#secant-step-5-periodicity) · [All about secant](!#secant-on-the-unit-circle)`,
    ] },
    cot: { steps: [
      `Rotate the ray through θ. P sits on the unit circle. [Full treatment](!#cotangent-step-1-place-the-angle) · [All about cotangent](!#cotangent-on-the-unit-circle)`,
      `The vertical leg is sin θ, the horizontal leg is cos θ. [Full treatment](!#cotangent-step-2-read-both-legs) · [All about cotangent](!#cotangent-on-the-unit-circle)`,
      `cot θ = cos θ / sin θ = 1 / tan θ. It diverges where sin θ = 0 — at 0°, 180°, and 360°. [Full treatment](!#cotangent-step-3-form-the-ratio) · [All about cotangent](!#cotangent-on-the-unit-circle)`,
      `cot θ is positive in Q1 and Q3 and negative in Q2 and Q4 — the same sign pattern as tan θ. [Full treatment](!#cotangent-step-4-sign-by-quadrant) · [All about cotangent](!#cotangent-on-the-unit-circle)`,
      `Like tangent, cotangent repeats every 180°: cot(θ + 180°) = cot θ. The graph shows three full periods. [Full treatment](!#cotangent-step-5-periodicity) · [All about cotangent](!#cotangent-on-the-unit-circle)`,
    ] },
  };


   return {
      props:{
      relatedTools: getRelatedTools('basic-identities'),
         sectionsContent,
         introContent,
         faqQuestions,
         schemas,
         explanations,
         instructions,
         demos,
         stateUnits,
          seoData: {
        title: "Basic Trig Identities Explorer | Unit Circle Visualizer",
        description: "Explore all six trig functions on the unit circle. Drag the angle, step through derivations, and see reciprocal and quotient identities emerge visually.",
        keywords: keyWords.join(", "),
        url: "/trigonometry/visual-tools/basic-identities",
        svg: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="26" fill="none" stroke="#B5D4F4" stroke-width="1.2"/><line x1="12" y1="40" x2="68" y2="40" stroke="#B5D4F4" stroke-width="0.8"/><line x1="40" y1="12" x2="40" y2="68" stroke="#B5D4F4" stroke-width="0.8"/><line x1="40" y1="40" x2="54.91" y2="40" stroke="#85B7EB" stroke-width="2.4"/><line x1="54.91" y1="40" x2="54.91" y2="18.70" stroke="#97C459" stroke-width="2.4"/><line x1="40" y1="40" x2="54.91" y2="18.70" stroke="#FAC775" stroke-width="1.7"/><path d="M 48 40 A 8 8 0 0 0 44.59 33.45" fill="none" stroke="#FAC775" stroke-width="1.1"/><circle cx="54.91" cy="18.70" r="3" fill="#FAC775" stroke="#854F0B" stroke-width="1.1"/><text x="47" y="48" font-family="Georgia,serif" font-size="6.5" fill="#85B7EB" text-anchor="middle">cos</text><text x="64" y="31" font-family="Georgia,serif" font-size="6.5" fill="#C0DD97" text-anchor="middle">sin</text><text x="51" y="36" font-family="Georgia,serif" font-size="6.5" fill="#FAC775" text-anchor="middle" font-style="italic">&#952;</text></svg>`,
        name: "Basic Trigonometric Identities Explorer",
        hubDescription: "Drag the blue dot around the unit circle to watch sine, cosine, tangent, and their reciprocals emerge as signed legs and ratios. Switch between the six functions via tabs, step through a five-stage derivation for each, and use the multi-turn slider to explore periodicity and coterminal angles.",
        category: "Identities"
      },
        
       }
    }
   }

export default function BasicTrigIdentitiesPage({ instructions, demos,relatedTools, seoData, sectionsContent, introContent, faqQuestions, schemas, explanations, stateUnits}) {

  const demo = (id) => (
    <ToolDemoPlayer
      key={`demo-${id}`}
      script={demos[id].script}
      title={demos[id].title}
      label={`Demo: ${demos[id].title}`}
      scale={0.6}
      renderText={processContent}
    >
      <BasicTrigIdentitiesExplorer explanations={explanations} syncQuery={false}/>
    </ToolDemoPlayer>
  )


    
  const genericSections=[
    // {
    //     id:'0',
    //     title:sectionsContent.obj0.title,
    //     link:sectionsContent.obj0.link,
    //     content:[
    //       sectionsContent.obj0.content,
    //     ]
    // },
    {
        id:'getting-started',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          sectionsContent.obj1.content,
        ]
    },
    {
        id:'switching-between-the-six-functions',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
        ]
    },
    {
        id:'stepping-through-the-derivation',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          demo('stepping-through-the-derivation'),
          sectionsContent.obj3.content,
        ]
    },
    {
        id:'reading-the-unit-circle-display',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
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
        id:'exploring-periodicity',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          demo('exploring-periodicity'),
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'the-live-formula-table',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          demo('the-live-formula-table'),
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'what-are-the-basic-trigonometric-identities',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
        ]
    },
    {
        id:'defining-trig-functions-on-the-unit-circle',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
        ]
    },
    {
        id:'periodicity-and-reference-angles',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'related-concepts-and-tools',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
        ]
    },
    {
        id:'sine-on-the-unit-circle',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <div key={'u-sin-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-overview'] }} />,
          sectionsContent.obj12.after,
        ]
    },
    {
        id:'cosine-on-the-unit-circle',
        title:sectionsContent.obj13.title,
        link:sectionsContent.obj13.link,
        content:[
          sectionsContent.obj13.content,
          <div key={'u-cos-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-overview'] }} />,
          sectionsContent.obj13.after,
        ]
    },
    {
        id:'tangent-on-the-unit-circle',
        title:sectionsContent.obj14.title,
        link:sectionsContent.obj14.link,
        content:[
          sectionsContent.obj14.content,
          <div key={'u-tan-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-overview'] }} />,
          sectionsContent.obj14.after,
        ]
    },
    {
        id:'cosecant-on-the-unit-circle',
        title:sectionsContent.obj15.title,
        link:sectionsContent.obj15.link,
        content:[
          sectionsContent.obj15.content,
          <div key={'u-csc-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-overview'] }} />,
          sectionsContent.obj15.after,
        ]
    },
    {
        id:'secant-on-the-unit-circle',
        title:sectionsContent.obj16.title,
        link:sectionsContent.obj16.link,
        content:[
          sectionsContent.obj16.content,
          <div key={'u-sec-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-overview'] }} />,
          sectionsContent.obj16.after,
        ]
    },
    {
        id:'cotangent-on-the-unit-circle',
        title:sectionsContent.obj17.title,
        link:sectionsContent.obj17.link,
        content:[
          sectionsContent.obj17.content,
          <div key={'u-cot-overview'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-overview'] }} />,
          sectionsContent.obj17.after,
        ]
    },
    {
        id:'sine-step-1-place-the-angle',
        title:sectionsContent.obj18.title,
        link:sectionsContent.obj18.link,
        content:[
          sectionsContent.obj18.content,
          <div key={'u-sin-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-step1'] }} />,
          sectionsContent.obj18.after,
        ]
    },
    {
        id:'sine-step-2-drop-the-vertical-leg',
        title:sectionsContent.obj19.title,
        link:sectionsContent.obj19.link,
        content:[
          sectionsContent.obj19.content,
          <div key={'u-sin-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-step2'] }} />,
          sectionsContent.obj19.after,
        ]
    },
    {
        id:'sine-step-3-trace-on-the-graph',
        title:sectionsContent.obj20.title,
        link:sectionsContent.obj20.link,
        content:[
          sectionsContent.obj20.content,
          <div key={'u-sin-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-step3'] }} />,
          sectionsContent.obj20.after,
        ]
    },
    {
        id:'sine-step-4-reference-angle',
        title:sectionsContent.obj21.title,
        link:sectionsContent.obj21.link,
        content:[
          sectionsContent.obj21.content,
          <div key={'u-sin-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-step4'] }} />,
          sectionsContent.obj21.after,
        ]
    },
    {
        id:'sine-step-5-periodicity',
        title:sectionsContent.obj22.title,
        link:sectionsContent.obj22.link,
        content:[
          sectionsContent.obj22.content,
          <div key={'u-sin-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['sin-step5'] }} />,
          sectionsContent.obj22.after,
        ]
    },
    {
        id:'cosine-step-1-place-the-angle',
        title:sectionsContent.obj23.title,
        link:sectionsContent.obj23.link,
        content:[
          sectionsContent.obj23.content,
          <div key={'u-cos-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-step1'] }} />,
          sectionsContent.obj23.after,
        ]
    },
    {
        id:'cosine-step-2-project-onto-the-x-axis',
        title:sectionsContent.obj24.title,
        link:sectionsContent.obj24.link,
        content:[
          sectionsContent.obj24.content,
          <div key={'u-cos-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-step2'] }} />,
          sectionsContent.obj24.after,
        ]
    },
    {
        id:'cosine-step-3-trace-on-the-graph',
        title:sectionsContent.obj25.title,
        link:sectionsContent.obj25.link,
        content:[
          sectionsContent.obj25.content,
          <div key={'u-cos-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-step3'] }} />,
          sectionsContent.obj25.after,
        ]
    },
    {
        id:'cosine-step-4-reference-angle',
        title:sectionsContent.obj26.title,
        link:sectionsContent.obj26.link,
        content:[
          sectionsContent.obj26.content,
          <div key={'u-cos-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-step4'] }} />,
          sectionsContent.obj26.after,
        ]
    },
    {
        id:'cosine-step-5-periodicity',
        title:sectionsContent.obj27.title,
        link:sectionsContent.obj27.link,
        content:[
          sectionsContent.obj27.content,
          <div key={'u-cos-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['cos-step5'] }} />,
          sectionsContent.obj27.after,
        ]
    },
    {
        id:'tangent-step-1-place-the-angle',
        title:sectionsContent.obj28.title,
        link:sectionsContent.obj28.link,
        content:[
          sectionsContent.obj28.content,
          <div key={'u-tan-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-step1'] }} />,
          sectionsContent.obj28.after,
        ]
    },
    {
        id:'tangent-step-2-read-both-legs',
        title:sectionsContent.obj29.title,
        link:sectionsContent.obj29.link,
        content:[
          sectionsContent.obj29.content,
          <div key={'u-tan-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-step2'] }} />,
          sectionsContent.obj29.after,
        ]
    },
    {
        id:'tangent-step-3-form-the-ratio',
        title:sectionsContent.obj30.title,
        link:sectionsContent.obj30.link,
        content:[
          sectionsContent.obj30.content,
          <div key={'u-tan-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-step3'] }} />,
          sectionsContent.obj30.after,
        ]
    },
    {
        id:'tangent-step-4-sign-by-quadrant',
        title:sectionsContent.obj31.title,
        link:sectionsContent.obj31.link,
        content:[
          sectionsContent.obj31.content,
          <div key={'u-tan-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-step4'] }} />,
          sectionsContent.obj31.after,
        ]
    },
    {
        id:'tangent-step-5-periodicity',
        title:sectionsContent.obj32.title,
        link:sectionsContent.obj32.link,
        content:[
          sectionsContent.obj32.content,
          <div key={'u-tan-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['tan-step5'] }} />,
          sectionsContent.obj32.after,
        ]
    },
    {
        id:'cosecant-step-1-place-the-angle',
        title:sectionsContent.obj33.title,
        link:sectionsContent.obj33.link,
        content:[
          sectionsContent.obj33.content,
          <div key={'u-csc-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-step1'] }} />,
          sectionsContent.obj33.after,
        ]
    },
    {
        id:'cosecant-step-2-identify-the-vertical-leg',
        title:sectionsContent.obj34.title,
        link:sectionsContent.obj34.link,
        content:[
          sectionsContent.obj34.content,
          <div key={'u-csc-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-step2'] }} />,
          sectionsContent.obj34.after,
        ]
    },
    {
        id:'cosecant-step-3-take-the-reciprocal',
        title:sectionsContent.obj35.title,
        link:sectionsContent.obj35.link,
        content:[
          sectionsContent.obj35.content,
          <div key={'u-csc-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-step3'] }} />,
          sectionsContent.obj35.after,
        ]
    },
    {
        id:'cosecant-step-4-range-and-sign',
        title:sectionsContent.obj36.title,
        link:sectionsContent.obj36.link,
        content:[
          sectionsContent.obj36.content,
          <div key={'u-csc-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-step4'] }} />,
          sectionsContent.obj36.after,
        ]
    },
    {
        id:'cosecant-step-5-periodicity',
        title:sectionsContent.obj37.title,
        link:sectionsContent.obj37.link,
        content:[
          sectionsContent.obj37.content,
          <div key={'u-csc-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['csc-step5'] }} />,
          sectionsContent.obj37.after,
        ]
    },
    {
        id:'secant-step-1-place-the-angle',
        title:sectionsContent.obj38.title,
        link:sectionsContent.obj38.link,
        content:[
          sectionsContent.obj38.content,
          <div key={'u-sec-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-step1'] }} />,
          sectionsContent.obj38.after,
        ]
    },
    {
        id:'secant-step-2-identify-the-horizontal-leg',
        title:sectionsContent.obj39.title,
        link:sectionsContent.obj39.link,
        content:[
          sectionsContent.obj39.content,
          <div key={'u-sec-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-step2'] }} />,
          sectionsContent.obj39.after,
        ]
    },
    {
        id:'secant-step-3-take-the-reciprocal',
        title:sectionsContent.obj40.title,
        link:sectionsContent.obj40.link,
        content:[
          sectionsContent.obj40.content,
          <div key={'u-sec-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-step3'] }} />,
          sectionsContent.obj40.after,
        ]
    },
    {
        id:'secant-step-4-range-and-sign',
        title:sectionsContent.obj41.title,
        link:sectionsContent.obj41.link,
        content:[
          sectionsContent.obj41.content,
          <div key={'u-sec-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-step4'] }} />,
          sectionsContent.obj41.after,
        ]
    },
    {
        id:'secant-step-5-periodicity',
        title:sectionsContent.obj42.title,
        link:sectionsContent.obj42.link,
        content:[
          sectionsContent.obj42.content,
          <div key={'u-sec-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['sec-step5'] }} />,
          sectionsContent.obj42.after,
        ]
    },
    {
        id:'cotangent-step-1-place-the-angle',
        title:sectionsContent.obj43.title,
        link:sectionsContent.obj43.link,
        content:[
          sectionsContent.obj43.content,
          <div key={'u-cot-step1'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-step1'] }} />,
          sectionsContent.obj43.after,
        ]
    },
    {
        id:'cotangent-step-2-read-both-legs',
        title:sectionsContent.obj44.title,
        link:sectionsContent.obj44.link,
        content:[
          sectionsContent.obj44.content,
          <div key={'u-cot-step2'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-step2'] }} />,
          sectionsContent.obj44.after,
        ]
    },
    {
        id:'cotangent-step-3-form-the-ratio',
        title:sectionsContent.obj45.title,
        link:sectionsContent.obj45.link,
        content:[
          sectionsContent.obj45.content,
          <div key={'u-cot-step3'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-step3'] }} />,
          sectionsContent.obj45.after,
        ]
    },
    {
        id:'cotangent-step-4-sign-by-quadrant',
        title:sectionsContent.obj46.title,
        link:sectionsContent.obj46.link,
        content:[
          sectionsContent.obj46.content,
          <div key={'u-cot-step4'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-step4'] }} />,
          sectionsContent.obj46.after,
        ]
    },
    {
        id:'cotangent-step-5-periodicity',
        title:sectionsContent.obj47.title,
        link:sectionsContent.obj47.link,
        content:[
          sectionsContent.obj47.content,
          <div key={'u-cot-step5'} dangerouslySetInnerHTML={{ __html: stateUnits['cot-step5'] }} />,
          sectionsContent.obj47.after,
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
   <h1 className='title' style={{marginTop:'-20px',marginBottom:'0px'}}>Basic Trigonometric Identities</h1>
   <div style={{width:'80%', margin:'auto'}}>
     <ExplanationDetails title='How to use' instructions={instructions} accent='#4F46E5' />
   </div>
   <br/>
   <br/>
   <BasicTrigIdentitiesExplorer explanations={explanations}/>
   <br/>
   <ToolLinks url="/trigonometry/visual-tools/basic-identities" style={{ maxWidth: 1180, margin: '14px auto 24px' }} />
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