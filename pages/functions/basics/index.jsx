// import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
// import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
// import IntroSection from '@/app/components/page-components/section/IntroContentSection'
// import Sections from '@/app/components/page-components/section/Sections'
// import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
// import React from 'react'
// import '../../pages.css'
// import Head from 'next/head'
// import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
// import NotationSection from '@/app/components/page-components/content-components/NotationSection'
// import { tableHeaders } from '@/app/styles/theme'


// export async function getStaticProps(){

//   const keyWords = [
//     'functions in math',
//     'what is a function',
//     'function definition',
//     'function notation',
//     'f(x) notation',
//     'evaluating functions',
//     'domain and range',
//     'vertical line test',
//     'input output math',
//     'function vs relation',
//     'function examples',
//     'types of functions',
//     'function representations',
//     'independent dependent variable'
//   ]

//   const linkStyle = 'color: inherit; text-decoration: underline;'

//   // ---------- TABLES ----------

//   // obj2 — comparison: function vs relation, with example diagnostics
//   const obj2Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.comparison}">Property or example</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Relation?</th>
//       <th style="${tableHeaders.comparison} text-align: center;">Function?</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any set of input–output pairs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a relation with each input mapped to exactly one output</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness requirement</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none — same input may map to many outputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every input has exactly one output</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Example: {(1, 2), (1, 3), (2, 5)}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Example: {(1, 2), (2, 3), (3, 5)}</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Example: x² + y² = 1 (unit circle)</td>
//       <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
//       <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj4 — aggregation: four representations with trade-offs
//   const obj4Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Representation</th>
//       <th style="${tableHeaders.aggregation}">What it gives</th>
//       <th style="${tableHeaders.aggregation}">Strength</th>
//       <th style="${tableHeaders.aggregation}">Limitation</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit formula relating input to output</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">precise; computable at any allowed input</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">abstract — overall behavior is hard to see</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Table</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">specific input–output pairs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">concrete values; easy direct lookup</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">behavior between listed inputs must be inferred</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">visual curve over the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reveals shape, trends, and extreme values at a glance</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exact values must be estimated</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Verbal description</td>
//       <td style="padding: 12px 15px; color: #34495e;">the rule stated in words</td>
//       <td style="padding: 12px 15px; color: #34495e;">connects to context and meaning</td>
//       <td style="padding: 12px 15px; color: #34495e;">less precise than symbolic forms</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj8 — aggregation: function diagnostic across each representation
//   const obj8Table = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.aggregation}">Representation</th>
//       <th style="${tableHeaders.aggregation}">Diagnostic test</th>
//       <th style="${tableHeaders.aggregation}">Example of failure</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set of ordered pairs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scan for an input that appears twice with different outputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{(2, 5), (3, 7), (2, 9)} — input 2 maps to both 5 and 9</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Table</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check the input column for duplicates pointing to different outputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 4 listed twice with different y-values</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical line test — any vertical line crossing the curve more than once</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unit circle x² + y² = 1 — vertical lines through the interior hit twice</td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve for y and check whether each x gives a unique value</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y² = x — for x = 4 both y = 2 and y = −2 satisfy</td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Verbal description</td>
//       <td style="padding: 12px 15px; color: #34495e;">analyze the rule for ambiguity in the output</td>
//       <td style="padding: 12px 15px; color: #34495e;">&quot;assign each person their sibling&quot; — people may have none or many</td>
//     </tr>
//   </tbody>
// </table>
// `

//   // obj11 — summary capstone: the landscape of function subtopics
//   const summaryTable = `
// <table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
//   <thead>
//     <tr>
//       <th style="${tableHeaders.summary}">Topic</th>
//       <th style="${tableHeaders.summary}">What it covers</th>
//       <th style="${tableHeaders.summary}">Page</th>
//     </tr>
//   </thead>
//   <tbody>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the set of allowed inputs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/domain" style="${linkStyle}">Domain</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the set of outputs the function actually produces</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/range" style="${linkStyle}">Range</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphs</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">visual representation of functions as curves</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/graphs" style="${linkStyle}">Graphs</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Analyzing functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where it increases, decreases, and reaches extreme values</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/analyzing" style="${linkStyle}">Analyzing Functions</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Properties</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">symmetry, monotonicity, boundedness, continuity</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/properties" style="${linkStyle}">Properties</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Arithmetic</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combining functions through addition, subtraction, multiplication, division</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/arithmetic" style="${linkStyle}">Arithmetic</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transformations</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts, stretches, compressions, reflections</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/transformations" style="${linkStyle}">Transformations</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Composition</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">chaining one function&apos;s output into another as input</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/composition" style="${linkStyle}">Composition</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversing the process — recovering input from output</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/inverse" style="${linkStyle}">Inverse</a></td>
//     </tr>
//     <tr>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Piecewise functions</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">different rules on different intervals of the domain</td>
//       <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/piecewise" style="${linkStyle}">Piecewise</a></td>
//     </tr>
//     <tr style="background: #f8f9fa;">
//       <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Function families</td>
//       <td style="padding: 12px 15px; color: #34495e;">groups by shared structure — linear, quadratic, exponential, and more</td>
//       <td style="padding: 12px 15px; color: #34495e;"><a href="/functions/families" style="${linkStyle}">Families</a></td>
//     </tr>
//   </tbody>
// </table>
// `


//   const sectionsContent = {
//     obj0 : {
//   title: `Key Terms`,
//   content: `
// ## Core Concepts
 
// • [Function](!/functions/definitions#function) — a rule assigning exactly one output to each input
// • [Relation](!/functions/definitions#relation) — any set of ordered pairs, with no uniqueness requirement
// • [Domain](!/functions/definitions#domain) — the set of all valid inputs
// • [Range](!/functions/definitions#range) — the set of all outputs actually produced
// • [Independent Variable](!/functions/definitions#independent_variable) — the input, chosen freely
// • [Dependent Variable](!/functions/definitions#dependent_variable) — the output, determined by the input
 
// ## Types & Classification
 
// • [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs always produce distinct outputs
// • [Even Function](!/functions/definitions#even_function) — satisfies $f(-x) = f(x)$, symmetric about the $y$-axis
// • [Odd Function](!/functions/definitions#odd_function) — satisfies $f(-x) = -f(x)$, symmetric about the origin
// • [Piecewise Function](!/functions/definitions#piecewise_function) — different rules on different parts of the domain
 
// ## Operations
 
// • [Composition of Functions](!/functions/definitions#composition_of_functions) — output of one function feeds into another: $f(g(x))$
// • [Inverse Function](!/functions/definitions#inverse_function) — reverses the original: $f^{-1}(f(x)) = x$
 
// ## Function Families
 
// • [Parent Function](!/functions/definitions#parent_function) — simplest representative of a family
// • [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, constant rate of change
// • [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabolic shape
// • [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, flat line
// • [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shaped
 
// ## Graph Features
 
// • [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$
// • [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
// • [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
// • [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
// ## Transformations
 
// • [Transformation](!/functions/definitions#transformation) — shift, reflect, stretch, or compress a graph
// • [Translation](!/functions/definitions#translation) — slide the graph without changing shape
// • [Reflection](!/functions/definitions#reflection) — flip the graph across an axis
// • [Dilation](!/functions/definitions#dilation) — stretch or compress the graph
// `,
//   before: ``,
//   after: `
 
// @span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
//   link: '',
// },
 

//   obj1: {
//     title: `What is a Function`,
//     content: `A function is a rule that assigns exactly one output to each input. The input is a value chosen from some allowed set, the output is the value the rule produces, and the defining requirement is uniqueness: each input yields one and only one output.

// This uniqueness is what separates functions from more general relationships. A relationship might associate a single input with multiple outputs — given a person's age, there could be many people with that age. A function cannot do this. Given an input, the output is determined completely. There is no ambiguity, no choice, no list of possibilities.

// The notation $f(x) = x^2 + 1$ defines a function. The rule says: take the input $x$, square it, add one. For $x = 3$, the output is $f(3) = 10$. For $x = -2$, the output is $f(-2) = 5$. Each input produces exactly one result.

// Multiple inputs can share the same output — both $f(2)$ and $f(-2)$ equal $5$ in the example above — and this is perfectly acceptable. The restriction runs only one direction: one input, one output. The reverse, one output coming from multiple inputs, is allowed.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj2: {
//     title: `Functions vs Relations`,
//     content: `A relation is any set of ordered pairs — any collection of input-output associations, with no restrictions on how many outputs an input can have. Every function is a relation, but not every relation is a function.

// The relation $\\{(1, 2), (1, 3), (2, 5)\\}$ is not a function because the input $1$ is paired with two different outputs, $2$ and $3$. There is no single answer to "what output does $1$ produce?" The relation $\\{(1, 2), (2, 3), (3, 5)\\}$ is a function because each input appears exactly once.

// The equation $x^2 + y^2 = 1$ defines a relation: the set of all points on the unit circle. But it is not a function of $x$, because most $x$-values correspond to two $y$-values. At $x = 0$, both $y = 1$ and $y = -1$ satisfy the equation. A function would have to choose one or the other.

// The distinction matters because functions have predictable behavior that relations lack. Knowing the input determines the output — this is the property that makes functions useful for modeling, calculation, and analysis. The table below sets the two ideas side by side and shows the example diagnostics that separate them.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj3: {
//     title: `The Vertical Line Test`,
//     content: `The vertical line test determines whether a graph represents a function. If every vertical line intersects the graph at most once, the graph is a function. If any vertical line intersects the graph more than once, the graph is not a function.

// The test works because a vertical line consists of all points with a fixed $x$-value. If the line crosses the graph twice, those two intersection points have the same $x$-coordinate but different $y$-coordinates — meaning the same input produces two different outputs, violating the definition of a function.

// A parabola opening upward passes the test: every vertical line hits it at most once. A circle fails: vertical lines through the interior hit it twice. A horizontal line passes: each vertical line intersects it exactly once. A vertical line fails spectacularly: a single vertical line intersects it infinitely many times.

// The test applies only to graphs in the standard $xy$-plane where $x$ represents input and $y$ represents output. It is a visual check, useful for quickly identifying whether a curve could represent a function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj4: {
//     title: `Representing Functions`,
//     content: `Functions can be represented in multiple forms, each with its own advantages.

// An equation gives an explicit formula: $f(x) = 3x - 7$ tells exactly how to compute the output from any input. Equations are precise, compact, and allow calculation at any point in the domain.

// A table lists specific input-output pairs. It shows concrete values but only at selected points — the function's behavior between listed values must be inferred or interpolated.

// A graph displays the function visually, showing shape, trends, and features at a glance. It reveals where the function increases or decreases, where it reaches maximum or minimum values, and how it behaves across its entire [domain](!/functions/domain). Reading exact values from a graph requires estimation.

// A verbal description explains the rule in words: "the function that doubles its input and subtracts five." Verbal forms connect functions to real-world contexts but lack the precision of equations.

// Each representation captures the same underlying relationship. Converting between them — writing an equation from a graph, building a table from an equation, describing a pattern in words — is a fundamental skill. The table below pairs each representation with what it gives, where it shines, and where it falls short.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   notation: {
//     title: `Function Notation`,
//     lead: `The grammar of the whole subject in one mark: what $f(x)$ names, which letters take its place, and how substitution reads. Everything here — and the interval, composition, and inverse marks met later — is catalogued among the [function symbols](!/math-symbols/functions), with [LaTeX](!/latex) code for each; the [mathematical keyboard](!/keyboard) types them directly.`,
//     inherited: `The domain and interval marks are owned by [expressing domains](!/functions/domain#2), the circle $\\circ$ by [composition](!/functions/composition#2), and the $f^{-1}$ superscript by [inverse functions](!/functions/inverse#2).`,
//     entries: [
//       {
//         id: 'f-of-x',
//         tex: `$f(x)$`,
//         read: `f of x`,
//         means: `One mark, two jobs: $f$ names the rule, $f(x)$ its output at $x$ — "f of x", never "f times x". The parentheses are application, not multiplication, and $f(x)$ is a single object.`,
//         cases: `Named versus anonymous: $f(x) = x^2 + 1$ can be referenced later by name; the bare expression $x^2 + 1$ cannot — naming turns a rule into an object.`,
//         confusedWith: `A product. Reading $f(x)$ as $f \\cdot x$ makes $\\frac{f(x)}{f(y)}$ "cancel" to $\\frac{x}{y}$ — the same cancellation error the [trig abbreviations](!/trigonometry/right-triangle#notation) suffer.`,
//       },
//       {
//         id: 'letter-wardrobe',
//         tex: `$g(t)$ · $P(n)$`,
//         read: `g of t; P of n`,
//         means: `The letter wardrobe: $f, g, h$ queue up as function names, and the input letter signals context — $t$ for time, $n$ for counting numbers, $x$ for a generic real. Same grammar, different costume.`,
//         cases: `Two functions in one problem take consecutive names — the $f$ and $g$ that feed [composition](!/functions/composition); capitals mark context-laden rules ($P$ for population, $A$ for area), and subscripted names $f_1, f_2$ enumerate families.`,
//         confusedWith: `New mathematics. $g(t) = 3t - 7$ and $f(x) = 3x - 7$ are the same rule — renaming letters changes nothing, and treating each letter set as a new species multiplies the subject needlessly.`,
//       },
//       {
//         id: 'evaluation-at',
//         tex: `$f(a)$ · $f(x+1)$`,
//         read: `f at a; f of x plus one`,
//         means: `Substitution notation: whatever sits in the parentheses replaces the variable wholesale. $f(3)$ is a number, $f(a)$ a value at an unspecified point, $f(x+1)$ a new expression — **Evaluating Functions** below runs the mechanics.`,
//         cases: `Compound inputs keep their parentheses through the substitution — $f(a+2) = (a+2)^2 + 1$, brackets intact; dropping them is the order-of-operations error **Evaluating Functions** below warns about.`,
//         confusedWith: `Distribution. $f(x+1) \\neq f(x) + 1$ and $f(x+1) \\neq f(x) + f(1)$ — the input shifts, the output does whatever the rule says; linearity is a property some functions have, not a notation rule.`,
//       },
//     ],
//     symbolsHref: `/math-symbols/functions`,
//     symbolsLabel: `All function symbols`,
//     parentHref: `/functions`,
//     parentLabel: `Functions`,
//   },

//   obj6: {
//     title: `Evaluating Functions`,
//     content: `Evaluating a function means finding the output for a given input. The process depends on how the function is represented.

// From an equation, evaluation is substitution. To find $f(5)$ when $f(x) = 2x^2 - 3x + 1$, replace every $x$ with $5$:

// $$f(5) = 2(5)^2 - 3(5) + 1 = 50 - 15 + 1 = 36$$

// From a table, evaluation is lookup. Find the input value in one column and read the corresponding output from the other column. If the exact input is not listed, the table does not directly provide the answer.

// From a graph, evaluation is geometric. Locate the input value on the horizontal axis, move vertically to the curve, then read the output from the vertical axis. Precision depends on the scale and clarity of the graph.

// Evaluating with expressions as input requires careful substitution. For $f(x) = x^2 + 1$, finding $f(a + 2)$ means replacing $x$ with $a + 2$:

// $$f(a + 2) = (a + 2)^2 + 1 = a^2 + 4a + 4 + 1 = a^2 + 4a + 5$$

// The parentheses around $a + 2$ are essential — without them, order of operations produces errors.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj7: {
//     title: `Input, Output, and Variables`,
//     content: `The input to a function is called the independent variable — its value is chosen freely from the allowed set. The output is the dependent variable — its value depends on, and is determined by, the input.

// Convention uses $x$ for the independent variable and $y$ for the dependent variable, so $y = f(x)$ states that $y$ is determined by $x$ through the function $f$. But variables can be named anything. A function describing position over time might use $t$ for time and $s$ for position: $s = f(t)$.

// The set of all allowed inputs is the [domain](!/functions/domain). The set of all possible outputs is the [range](!/functions/range). Together, domain and range describe what goes in and what comes out.

// The language of dependence appears throughout applications. "Revenue depends on price." "Temperature depends on time." "Height depends on age." Each statement implies a functional relationship, with the second quantity determined by the first. Identifying which variable is independent and which is dependent is essential for setting up function models correctly.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj8: {
//     title: `Determining Whether a Relationship is a Function`,
//     content: `Different representations require different tests to determine whether a relationship qualifies as a function.

// From a set of ordered pairs, check for repeated inputs with different outputs. The set $\\{(2, 5), (3, 7), (2, 9)\\}$ is not a function because $2$ appears twice with different outputs. The set $\\{(2, 5), (3, 7), (4, 5)\\}$ is a function — the repeated output $5$ causes no problem.

// From a table, examine the input column. If any input value appears more than once with different corresponding outputs, the table does not represent a function.

// From a graph, apply the vertical line test. If any vertical line crosses the graph more than once, the relationship is not a function.

// From an equation, consider whether solving for $y$ yields a unique value for each $x$. The equation $y = x^2$ defines a function: each $x$ gives exactly one $y$. The equation $y^2 = x$ does not define $y$ as a function of $x$: for $x = 4$, both $y = 2$ and $y = -2$ satisfy the equation.

// From a verbal description, analyze the rule. "Assign to each person their biological mother" defines a function. "Assign to each person their sibling" does not — a person may have multiple siblings or none.

// The table below collects the diagnostic in each representation along with an example of a relation that fails the test.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj9: {
//     title: `Special Values`,
//     content: `Certain outputs carry particular significance and receive special attention.

// The zeros of a function are the input values where the output equals zero — the solutions to $f(x) = 0$. On a graph, zeros correspond to $x$-intercepts, the points where the curve crosses the horizontal axis. Finding zeros is central to solving equations: the equation $x^2 - 5x + 6 = 0$ asks for the zeros of $f(x) = x^2 - 5x + 6$.

// The $y$-intercept is the output when the input is zero, namely $f(0)$. On a graph, this is the point where the curve crosses the vertical axis. Not every function has a $y$-intercept — if $0$ is not in the domain, $f(0)$ does not exist.

// Undefined points are inputs where the function has no output. Division by zero, square roots of negative numbers, and logarithms of non-positive numbers all produce undefined results. The function $f(x) = 1/x$ is undefined at $x = 0$. The function $g(x) = \\sqrt{x}$ is undefined for $x < 0$ when restricted to real outputs.

// Identifying these special values — where the function equals zero, where it is undefined, where it crosses the axes — anchors the analysis of any function.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj10: {
//     title: `Functions in Context`,
//     content: `Functions model relationships in the real world. The input and output carry units, the domain reflects physical constraints, and the function values have practical meaning.

// A function $C(n)$ might give the cost in dollars to produce $n$ items. Here $n$ must be a non-negative integer (or non-negative real, if fractional production makes sense), and $C(n)$ represents actual currency. The statement $C(100) = 450$ means producing $100$ items costs $\\$450$.

// A function $d(t)$ might give the distance in meters traveled after $t$ seconds. The domain might be $[0, 10]$ if the motion is observed for ten seconds. The zeros of $d$ indicate when the object is at the starting position. The [range](!/functions/range) indicates how far the object travels.

// Interpreting functions in context means translating between mathematical statements and real-world meaning. What does $f(5) = 20$ mean? What does it mean for the function to be increasing? What real-world constraint limits the domain?

// Context also imposes restrictions absent from pure mathematics. Time cannot be negative, populations must be non-negative integers, percentages lie between $0$ and $100$. These constraints shape the [domain](!/functions/domain) when functions model reality.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

//   obj11: {
//     title: `The Landscape of Function Topics`,
//     content: `The concept of function branches into interconnected topics, each exploring a different aspect of how functions behave and how they relate to one another.

// [Domain](!/functions/domain) and [range](!/functions/range) describe what goes in and what comes out — the allowed inputs and the resulting outputs.

// [Graphs](!/functions/graphs) provide visual representation, turning algebraic rules into geometric objects that can be seen, traced, and compared.

// [Analyzing functions](!/functions/analyzing) means systematically describing behavior: where the function increases, where it decreases, where it reaches extreme values.

// [Properties](!/functions/properties) characterize functions by their features — symmetry, monotonicity, boundedness, continuity, and more.

// [Arithmetic](!/functions/arithmetic) combines functions through addition, subtraction, multiplication, and division, building new functions from existing ones.

// [Transformations](!/functions/transformations) shift, stretch, compress, and reflect graphs, showing how changes to the formula affect the picture.

// [Composition](!/functions/composition) chains functions together, using the output of one as the input to another.

// [Inverse functions](!/functions/inverse) reverse the process, recovering input from output when such reversal is possible.

// [Piecewise functions](!/functions/piecewise) use different rules on different intervals, capturing relationships that change behavior at boundaries.

// [Function families](!/functions/families) group functions by shared structure — linear, quadratic, exponential, and others — each with characteristic shapes and properties.

// The table below gives the same listing in scannable form, with a link to the dedicated page for each topic — useful as navigation or as a study reference when arriving at this hub from elsewhere.`,
//     before: ``,
//     after: ``,
//     link: '',
//   },

// }

// const introContent = {
//   id: "intro",
//   title: "The Input-Output Machine",
//   content: `A function is a rule that takes an input and produces exactly one output. Give it a number, and it returns a number — always the same output for the same input, never ambiguous, never uncertain. This consistency is what makes functions the central object of study in mathematics: they capture relationships that are predictable and repeatable.

// The notation $f(x)$ names both the rule and its output. The letter $f$ identifies the function, the variable $x$ represents an arbitrary input, and $f(x)$ denotes the output that results. From this simple framework emerges the machinery for describing motion, growth, change, and structure across every branch of mathematics and its applications.`
// }



//   const faqQuestions = {
//     obj1: {
//       question: "What is a function in math?",
//       answer: "A function is a rule that assigns exactly one output to each input. The defining requirement is uniqueness: each input yields one and only one output, with no ambiguity or choice involved."
//     },
//     obj2: {
//       question: "What is the difference between a function and a relation?",
//       answer: "A relation is any set of ordered pairs with no restrictions, while a function requires each input to have exactly one output. Every function is a relation, but not every relation is a function."
//     },
//     obj3: {
//       question: "How does the vertical line test work?",
//       answer: "The vertical line test determines if a graph represents a function. If every vertical line intersects the graph at most once, it is a function. If any vertical line crosses the graph more than once, it is not a function."
//     },
//     obj4: {
//       question: "What does f(x) notation mean?",
//       answer: "The notation f(x) names a function and its output simultaneously. The letter f identifies the function rule, while f(x) denotes the output when the input is x. The parentheses do not indicate multiplication."
//     },
//     obj5: {
//       question: "How do you evaluate a function?",
//       answer: "Evaluating a function means finding the output for a given input. From an equation, substitute the input value for the variable. From a table, look up the input and read the output. From a graph, locate the input on the horizontal axis and read the corresponding output."
//     }
//   }

//   const seoData = {
//     title: "Functions Basics: Definition, Notation & Tests | Learn Math Class",
//     description: "Functions from the ground up: the definition and uniqueness rule, functions versus relations, the vertical line test, notation and evaluation, the four representations, special values, and functions in context.",
//     keywords: keyWords.join(", "),
//     url: "/functions/basics",
//     name: "Functions Basics"
//   }

//   const schemas = {
//     learningResource: {
//       "@context": "https://schema.org",
//       "@type": "LearningResource",
//       "name": seoData.name,
//       "description": seoData.description,
//       "url": "https://www.learnmathclass.com" + seoData.url,
//       "inLanguage": "en-US",
//       "learningResourceType": "Explanation",
//       "educationalLevel": "High School, College",
//       "educationalUse": "Learning",
//       "audience": {
//         "@type": "EducationalAudience",
//         "educationalRole": "student"
//       },
//       "about": {
//         "@type": "Thing",
//         "name": "Functions Basics"
//       },
//       "teaches": [
//         "Definition of a function and the uniqueness requirement",
//         "Difference between functions and relations",
//         "Vertical line test for identifying functions",
//         "Function notation and evaluating functions",
//         "Multiple representations of functions",
//         "Independent and dependent variables"
//       ],
//       "keywords": keyWords.join(", "),
//       "author": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "publisher": {
//         "@type": "Organization",
//         "name": "Learn Math Class"
//       },
//       "datePublished": "2024-01-15",
//       "dateModified": new Date().toISOString()
//     },
//     breadcrumb: {
//       "@context": "https://schema.org",
//       "@type": "BreadcrumbList",
//       "itemListElement": [
//         {
//           "@type": "ListItem",
//           "position": 1,
//           "name": "Home",
//           "item": "https://www.learnmathclass.com"
//         },
//         {
//           "@type": "ListItem",
//           "position": 2,
//           "name": "Functions",
//           "item": "https://www.learnmathclass.com/functions"
//         },
//         {
//           "@type": "ListItem",
//           "position": 3,
//           "name": "Basics",
//           "item": "https://www.learnmathclass.com/functions/basics"
//         }
//       ]
//     },
//     faq: {
//       "@context": "https://schema.org",
//       "@type": "FAQPage",
//       "mainEntity": Object.keys(faqQuestions).map(key => ({
//         "@type": "Question",
//         "name": faqQuestions[key].question,
//         "acceptedAnswer": {
//           "@type": "Answer",
//           "text": faqQuestions[key].answer
//         }
//       }))
//     }
//   }

//    return {
//       props:{
//          sectionsContent,
//          introContent,
//          obj2Table,
//          obj4Table,
//          obj8Table,
//          summaryTable,
//          faqQuestions,
//          schemas,
//           seoData: {
//         title: "Functions Basics: Definition, Notation & Tests | Learn Math Class",
//         // Surfaced on the /functions hub via buildSectionData extraction.
//         hubDescription: "The complete first course in functions on one page: what a function is and the uniqueness rule that defines it, functions versus relations, the vertical line test, notation and evaluation, the four ways to represent a function, independent and dependent variables, special values, real-world context, and a guided map of every function topic in the section.",
//         description: "Functions from the ground up: the definition and uniqueness rule, functions versus relations, the vertical line test, notation and evaluation, the four representations, special values, and functions in context.",
//         keywords: keyWords.join(", "),
//         url: "/functions/basics",
//          name: "Functions Basics"
//       },
//        }
//     }
//    }

// export default function FunctionsBasicsPage({
//   seoData,
//   sectionsContent,
//   introContent,
//   obj2Table,
//   obj4Table,
//   obj8Table,
//   summaryTable,
//   faqQuestions,
//   schemas
// }) {

//   const tableWrapStyle = { margin: '20px auto', width: '100%' }

//   const genericSections=[
//      {
//         id:'0',
//         title:sectionsContent.obj0.title,
//         link:sectionsContent.obj0.link,
//         content:[
//           sectionsContent.obj0.content,
//         ]
//     },
//     {
//         id:'1',
//         title:sectionsContent.obj1.title,
//         link:sectionsContent.obj1.link,
//         content:[
//           sectionsContent.obj1.content,
//         ]
//     },
//     {
//         id:'2',
//         title:sectionsContent.obj2.title,
//         link:sectionsContent.obj2.link,
//         content:[
//           sectionsContent.obj2.content,
//           <div
//             key={'obj2-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj2Table }}
//           />,
//         ]
//     },
//     {
//         id:'3',
//         title:sectionsContent.obj3.title,
//         link:sectionsContent.obj3.link,
//         content:[
//           sectionsContent.obj3.content,
//         ]
//     },
//     {
//         id:'4',
//         title:sectionsContent.obj4.title,
//         link:sectionsContent.obj4.link,
//         content:[
//           sectionsContent.obj4.content,
//           <div
//             key={'obj4-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj4Table }}
//           />,
//         ]
//     },
//     {
//         id:'5',
//         title:sectionsContent.notation.title,
//         link:``,
//         content:[
//           <NotationSection
//             key={'notation'}
//             title={sectionsContent.notation.title}
//             lead={sectionsContent.notation.lead}
//             inherited={sectionsContent.notation.inherited}
//             entries={sectionsContent.notation.entries}
//             symbolsHref={sectionsContent.notation.symbolsHref}
//             symbolsLabel={sectionsContent.notation.symbolsLabel}
//             parentHref={sectionsContent.notation.parentHref}
//             parentLabel={sectionsContent.notation.parentLabel}
//             theme={'navy'}
//           />,
//         ]
//     },
//     {
//         id:'6',
//         title:sectionsContent.obj6.title,
//         link:sectionsContent.obj6.link,
//         content:[
//           sectionsContent.obj6.content,
//         ]
//     },
//     {
//         id:'7',
//         title:sectionsContent.obj7.title,
//         link:sectionsContent.obj7.link,
//         content:[
//           sectionsContent.obj7.content,
//         ]
//     },
//     {
//         id:'8',
//         title:sectionsContent.obj8.title,
//         link:sectionsContent.obj8.link,
//         content:[
//           sectionsContent.obj8.content,
//           <div
//             key={'obj8-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: obj8Table }}
//           />,
//         ]
//     },
//     {
//         id:'9',
//         title:sectionsContent.obj9.title,
//         link:sectionsContent.obj9.link,
//         content:[
//           sectionsContent.obj9.content,
//         ]
//     },
//     {
//         id:'10',
//         title:sectionsContent.obj10.title,
//         link:sectionsContent.obj10.link,
//         content:[
//           sectionsContent.obj10.content,
//         ]
//     },
//     {
//         id:'11',
//         title:sectionsContent.obj11.title,
//         link:sectionsContent.obj11.link,
//         content:[
//           sectionsContent.obj11.content,
//           <div
//             key={'summary-table'}
//             style={tableWrapStyle}
//             dangerouslySetInnerHTML={{ __html: summaryTable }}
//           />,
//         ]
//     },

// ]

//   return (
//    <>
//    <Head>
//   <title>{seoData.title}</title>
//   <meta name="description" content={seoData.description} />
//   <meta name="keywords" content={seoData.keywords} />
//   <link rel="canonical" href={`https://www.learnmathclass.com${seoData.url}`} />

//   <meta property="og:title" content={seoData.title} />
//   <meta property="og:description" content={seoData.description} />
//   <meta property="og:url" content={`https://www.learnmathclass.com${seoData.url}`} />
//   <meta property="og:type" content="article" />
//   <meta property="og:site_name" content="Learn Math Class" />

//   <meta name="twitter:card" content="summary" />
//   <meta name="twitter:title" content={seoData.title} />
//   <meta name="twitter:description" content={seoData.description} />

//   <meta name="robots" content="index, follow" />

//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{
//       __html: JSON.stringify(schemas.learningResource)
//     }}
//   />

//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{
//       __html: JSON.stringify(schemas.breadcrumb)
//     }}
//   />

//   <script
//     type="application/ld+json"
//     dangerouslySetInnerHTML={{
//       __html: JSON.stringify(schemas.faq)
//     }}
//   />
// </Head>
//    {/* <GenericNavbar/> */}
//    <br/>
//    <br/>
//    <br/>
//    <br/>
//     <OperaSidebar
//            side='right'
//            // topOffset='65px'
//            sidebarWidth='45px'
//            panelWidth='200px'
//            iconColor='white'
//            panelBackgroundColor='#f2f2f2'
//          />
//    <Breadcrumb/>
//    <br/>
//    <br/>
//    <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Functions Basics: Definition, Notation, and Representations</h1>
//    <br/>
//    <br/>
//    <SectionTableOfContents sections={genericSections}
//     showSecondaryNav={true}
//          secondaryNavMode="siblings"  // or "children"
//          secondaryNavTitle="More in this Section"

//    />
//    <br/>
//    <br/>
//    <br/>
//     <IntroSection
//           id={introContent.id}
//           title={introContent.title}
//           content={introContent.content}
//            backgroundColor='#f9fafb'
//           //  "#f2f2f2"
//           textColor="#06357a"
//         />
//    <br/>
//        <KeyTermsCard
//      id="0"
//      title={sectionsContent.obj0.title}
//      content={sectionsContent.obj0.content}
//      after={sectionsContent.obj0.after}
//      variant="light"
//    />
//    <br/>
//    <Sections sections={genericSections.slice(1)}/>
//    <br/>
//    <br/>
//    <br/>
//    {/* <ScrollUpButton/> */}
//    </>
//   )
// }


import SkillsToLearn from '@/app/components/infographics/SkillsToLearn/SkillsToLearn'
import Breadcrumb from '@/app/components/breadcrumb/Breadcrumb'
import OperaSidebar from '@/app/components/nav-bar/OperaSidebar'
import IntroSection from '@/app/components/page-components/section/IntroContentSection'
import Sections from '@/app/components/page-components/section/Sections'
import SectionTableOfContents from '@/app/components/page-components/section/SectionTableofContents'
import React from 'react'
import '../../pages.css'
import Head from 'next/head'
import KeyTermsCard from '@/app/components/page-components/KeyTermsCard'
import NotationSection from '@/app/components/page-components/content-components/NotationSection'
import FAQSection from '../../../app/components/page-components/faq-component/FAQSection'
import { tableHeaders } from '@/app/styles/theme'
import demoUnitFrame from '@/app/components/demo-unit/demoUnitFrame'
import renderSetElementsV2 from '@/app/utils/illustrations/set-theory/relationships/setElements.v2'
import renderLineTest from '@/app/utils/illustrations/functions/graphs/lineTest'
import TopDownTree from '@/app/components/infographics/TopDownTree/TopDownTree'
import DiagramFrame from '@/app/components/infographics/DiagramsFrameV2'
import FeatureMatrix from '@/app/components/infographics/FeatureMatrix/FeatureMatrix'
import TaxonomyOutline from '@/app/components/infographics/TaxonomyOutline/TaxonomyOutline'
import ConceptIntro from '@/app/components/concept-intro/ConceptIntro'
import NotationCheatSheet from '@/app/components/infographics/NotationCheatSheet/NotationCheatSheet'
import functionsNotationSheet from '@/app/components/infographics/NotationCheatSheet/sheets/functions'
import MistakeFix from '@/app/components/infographics/MistakeFix/MistakeFix'
import LessonLinks from '@/app/components/graph-studio/pages/LessonLinks.jsx'
import { GraphPictureLive } from '@/app/components/graph-studio/lesson'
import { scenePicture } from '@/app/components/graph-studio/lesson-build'

// Surfaced on the section hub via buildSectionData extraction.
const hubMeta = {
  svg: `<svg width="160" height="160" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="20" width="28" height="22" rx="4" fill="#185FA5" stroke="#185FA5" stroke-width="0.9"/><text x="40" y="35" font-family="Georgia,serif" font-size="13" fill="#ffffff" text-anchor="middle" font-style="italic">f</text><text x="10" y="34" font-family="Georgia,serif" font-size="10" fill="#042C53" text-anchor="middle" font-style="italic">x</text><line x1="15" y1="31" x2="24" y2="31" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="24,28 24,34 28,31" fill="#185FA5"/><line x1="54" y1="31" x2="62" y2="31" stroke="#185FA5" stroke-width="1.2" stroke-linecap="round"/><polygon points="62,28 62,34 66,31" fill="#185FA5"/><text x="72" y="34" font-family="Georgia,serif" font-size="8" fill="#042C53" text-anchor="middle" font-style="italic">f(x)</text><text x="40" y="60" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle">one input,</text><text x="40" y="70" font-family="Georgia,serif" font-size="7" fill="#185FA5" text-anchor="middle">exactly one output</text></svg>`,
}

// FeatureMatrix 2026-11-14: replaces the table summaryTable ("The Landscape of Function Topics"); converted from the table's own cells.
const fm_summaryTable = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Topic","features":[{"id":"c1","name":"What it covers","type":"text"},{"id":"c2","name":"Page","type":"text"}],"items":[{"id":"r1","name":"Domain","values":{"c1":"the set of allowed inputs","c2":"[Domain](!/functions/domain)"}},{"id":"r2","name":"Range","values":{"c1":"the set of outputs the function actually produces","c2":"[Range](!/functions/range)"}},{"id":"r3","name":"Graphs","values":{"c1":"visual representation of functions as curves","c2":"[Graphs](!/functions/graphs)"}},{"id":"r4","name":"Analyzing functions","values":{"c1":"where it increases, decreases, and reaches extreme values","c2":"[Analyzing Functions](!/functions/analyzing)"}},{"id":"r5","name":"Properties","values":{"c1":"symmetry, monotonicity, boundedness, continuity","c2":"[Properties](!/functions/properties)"}},{"id":"r6","name":"Arithmetic","values":{"c1":"combining functions through addition, subtraction, multiplication, division","c2":"[Arithmetic](!/functions/arithmetic)"}},{"id":"r7","name":"Transformations","values":{"c1":"shifts, stretches, compressions, reflections","c2":"[Transformations](!/functions/transformations)"}},{"id":"r8","name":"Composition","values":{"c1":"chaining one function's output into another as input","c2":"[Composition](!/functions/composition)"}},{"id":"r9","name":"Inverse functions","values":{"c1":"reversing the process — recovering input from output","c2":"[Inverse](!/functions/inverse)"}},{"id":"r10","name":"Piecewise functions","values":{"c1":"different rules on different intervals of the domain","c2":"[Piecewise](!/functions/piecewise)"}},{"id":"r11","name":"Function families","values":{"c1":"groups by shared structure — linear, quadratic, exponential, and more","c2":"[Families](!/functions/families)"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj8Table ("Determining Whether a Relationship is a Function"); converted from the table's own cells.
const fm_obj8Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Representation","features":[{"id":"c1","name":"Diagnostic test","type":"text"},{"id":"c2","name":"Example of failure","type":"text"}],"items":[{"id":"r1","name":"Set of ordered pairs","values":{"c1":"scan for an input that appears twice with different outputs","c2":"{(2, 5), (3, 7), (2, 9)} — input 2 maps to both 5 and 9"}},{"id":"r2","name":"Table","values":{"c1":"check the input column for duplicates pointing to different outputs","c2":"x = 4 listed twice with different y-values"}},{"id":"r3","name":"Graph","values":{"c1":"vertical line test — any vertical line crossing the curve more than once","c2":"unit circle x² + y² = 1 — vertical lines through the interior hit twice"}},{"id":"r4","name":"Equation","values":{"c1":"solve for y and check whether each x gives a unique value","c2":"y² = x — for x = 4 both y = 2 and y = −2 satisfy"}},{"id":"r5","name":"Verbal description","values":{"c1":"analyze the rule for ambiguity in the output","c2":"\"assign each person their sibling\" — people may have none or many"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj4Table ("Representing Functions"); converted from the table's own cells.
const fm_obj4Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Representation","features":[{"id":"c1","name":"What it gives","type":"text"},{"id":"c2","name":"Strength","type":"text"},{"id":"c3","name":"Limitation","type":"text"}],"items":[{"id":"r1","name":"Equation","values":{"c1":"explicit formula relating input to output","c2":"precise; computable at any allowed input","c3":"abstract — overall behavior is hard to see"}},{"id":"r2","name":"Table","values":{"c1":"specific input–output pairs","c2":"concrete values; easy direct lookup","c3":"behavior between listed inputs must be inferred"}},{"id":"r3","name":"Graph","values":{"c1":"visual curve over the domain","c2":"reveals shape, trends, and extreme values at a glance","c3":"exact values must be estimated"}},{"id":"r4","name":"Verbal description","values":{"c1":"the rule stated in words","c2":"connects to context and meaning","c3":"less precise than symbolic forms"}}]};

// FeatureMatrix 2026-11-14: replaces the table obj2Table ("Functions vs Relations"); converted from the table's own cells.
const fm_obj2Table = {"theme":{"title":"#06357A","navy":"#06357A","blue":"#2563EB","bar":"#2563EB","tagInk":"#06357A","sparkLine":"#06357A"},"verdicts":{"yes":{"label":"Yes","mark":"✓","color":"#2563EB","bg":"#dbeafe"},"no":{"label":"No","mark":"✕","color":"#475569","bg":"#f1f5f9"}},"corner":"Property or example","features":[{"id":"c1","name":"Relation?","type":"text"},{"id":"c2","name":"Function?","type":"text"}],"items":[{"id":"r1","name":"Definition","values":{"c1":"any set of input–output pairs","c2":"a relation with each input mapped to exactly one output"}},{"id":"r2","name":"Uniqueness requirement","values":{"c1":"none — same input may map to many outputs","c2":"every input has exactly one output"}},{"id":"r3","name":"Example: {(1, 2), (1, 3), (2, 5)}","values":{"c1":"✓","c2":"✗"}},{"id":"r4","name":"Example: {(1, 2), (2, 3), (3, 5)}","values":{"c1":"✓","c2":"✓"}},{"id":"r5","name":"Example: x² + y² = 1 (unit circle)","values":{"c1":"✓","c2":"✗"}}]};


// Skills list 2026-11-14: every skill links to its how-to page in the Methods tier.
const skillsToLearn = {
  title: false,
  lede: "Each skill opens its step-by-step method page.",
  groups: [
    { title: "Functions methods", items: [
      { skill: "Evaluate a function", href: "/functions/methods#evaluate-function", desc: "A function is given by a formula and you need its output at a number or an expression: $f(5)$, $f(-x)$, $f(a + 2)$, or $f(g(x))$.", level: "atomic" },
      { skill: "Find the domain of a function", href: "/functions/methods/find-domain", desc: "List every operation that can fail (denominators, even roots, logs), solve each condition, and intersect the results.", level: "composite" },
      { skill: "Find the range of a function", href: "/functions/methods/find-range", desc: "Find the lowest and highest outputs from the vertex, the endpoints and the end behavior, or solve $y = f(x)$ for $x$.", level: "composite" },
      { skill: "Identify the family of a function", href: "/functions/methods/identify-function-family", desc: "A decision tree from what you see in the formula to the family and the method that handles it.", level: "strategy" },
    ] },
  ],
  hub: { href: "/functions/methods", label: "All functions methods" },
};

import Theorem from '@/app/components/page-components/rules/theorem/Theorem'
import FunctionGraph from '@/app/components/page-components/rules/pictures/FunctionGraph'
import MappingDiagram from '@/app/components/page-components/rules/pictures/MappingDiagram'
import MatrixSteps from '@/app/components/page-components/rules/pictures/patterns/MatrixSteps'
import { withFactWidgets } from '@/app/components/page-components/learning-widgets/fact-widget/placeFacts'

export async function getStaticProps(){
  const { getPageFactData } = await import('@/app/utils/getPageFacts.mjs')
  const { pageFactData } = await getPageFactData('/functions/basics')
  const { getPageRuleData } = await import('@/app/utils/getPageRules.mjs')
  const { pageTheorems } = await getPageRuleData('/functions/basics')

  const keyWords = [
    'functions in math',
    'what is a function',
    'function definition',
    'function notation',
    'f(x) notation',
    'evaluating functions',
    'domain and range',
    'vertical line test',
    'input output math',
    'function vs relation',
    'function examples',
    'types of functions',
    'function representations',
    'independent dependent variable'
  ]

  const linkStyle = 'color: inherit; text-decoration: underline;'

  // ---------- TABLES ----------

  // obj2 — comparison: function vs relation, with example diagnostics
  const obj2Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.comparison}">Property or example</th>
      <th style="${tableHeaders.comparison} text-align: center;">Relation?</th>
      <th style="${tableHeaders.comparison} text-align: center;">Function?</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Definition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">any set of input–output pairs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">a relation with each input mapped to exactly one output</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Uniqueness requirement</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">none — same input may map to many outputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">every input has exactly one output</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Example: {(1, 2), (1, 3), (2, 5)}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Example: {(1, 2), (2, 3), (3, 5)}</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Example: x² + y² = 1 (unit circle)</td>
      <td style="padding: 12px 15px; color: #27ae60; text-align: center; font-weight: bold; font-size: 18px;">✓</td>
      <td style="padding: 12px 15px; color: #e74c3c; text-align: center; font-weight: bold; font-size: 18px;">✗</td>
    </tr>
  </tbody>
</table>
`

  // obj4 — aggregation: four representations with trade-offs
  const obj4Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Representation</th>
      <th style="${tableHeaders.aggregation}">What it gives</th>
      <th style="${tableHeaders.aggregation}">Strength</th>
      <th style="${tableHeaders.aggregation}">Limitation</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">explicit formula relating input to output</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">precise; computable at any allowed input</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">abstract — overall behavior is hard to see</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Table</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">specific input–output pairs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">concrete values; easy direct lookup</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">behavior between listed inputs must be inferred</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">visual curve over the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reveals shape, trends, and extreme values at a glance</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">exact values must be estimated</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Verbal description</td>
      <td style="padding: 12px 15px; color: #34495e;">the rule stated in words</td>
      <td style="padding: 12px 15px; color: #34495e;">connects to context and meaning</td>
      <td style="padding: 12px 15px; color: #34495e;">less precise than symbolic forms</td>
    </tr>
  </tbody>
</table>
`

  // obj8 — aggregation: function diagnostic across each representation
  const obj8Table = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.aggregation}">Representation</th>
      <th style="${tableHeaders.aggregation}">Diagnostic test</th>
      <th style="${tableHeaders.aggregation}">Example of failure</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Set of ordered pairs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">scan for an input that appears twice with different outputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">{(2, 5), (3, 7), (2, 9)} — input 2 maps to both 5 and 9</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Table</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">check the input column for duplicates pointing to different outputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">x = 4 listed twice with different y-values</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graph</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">vertical line test — any vertical line crossing the curve more than once</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">unit circle x² + y² = 1 — vertical lines through the interior hit twice</td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Equation</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">solve for y and check whether each x gives a unique value</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">y² = x — for x = 4 both y = 2 and y = −2 satisfy</td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Verbal description</td>
      <td style="padding: 12px 15px; color: #34495e;">analyze the rule for ambiguity in the output</td>
      <td style="padding: 12px 15px; color: #34495e;">&quot;assign each person their sibling&quot; — people may have none or many</td>
    </tr>
  </tbody>
</table>
`

  // obj11 — summary capstone: the landscape of function subtopics
  const summaryTable = `
<table class="styled-table" style="border-collapse: collapse; width: 95%;margin:auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead>
    <tr>
      <th style="${tableHeaders.summary}">Topic</th>
      <th style="${tableHeaders.summary}">What it covers</th>
      <th style="${tableHeaders.summary}">Page</th>
    </tr>
  </thead>
  <tbody>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the set of allowed inputs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/domain" style="${linkStyle}">Domain</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Range</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">the set of outputs the function actually produces</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/range" style="${linkStyle}">Range</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Graphs</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">visual representation of functions as curves</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/graphs" style="${linkStyle}">Graphs</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Analyzing functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">where it increases, decreases, and reaches extreme values</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/analyzing" style="${linkStyle}">Analyzing Functions</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Properties</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">symmetry, monotonicity, boundedness, continuity</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/properties" style="${linkStyle}">Properties</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Arithmetic</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">combining functions through addition, subtraction, multiplication, division</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/arithmetic" style="${linkStyle}">Arithmetic</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Transformations</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">shifts, stretches, compressions, reflections</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/transformations" style="${linkStyle}">Transformations</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Composition</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">chaining one function&apos;s output into another as input</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/composition" style="${linkStyle}">Composition</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Inverse functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">reversing the process — recovering input from output</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/inverse" style="${linkStyle}">Inverse</a></td>
    </tr>
    <tr>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; font-weight: bold; color: #06357a;">Piecewise functions</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;">different rules on different intervals of the domain</td>
      <td style="padding: 12px 15px; border-bottom: 1px solid #ddd; color: #34495e;"><a href="/functions/piecewise" style="${linkStyle}">Piecewise</a></td>
    </tr>
    <tr style="background: #f8f9fa;">
      <td style="padding: 12px 15px; font-weight: bold; color: #06357a;">Function families</td>
      <td style="padding: 12px 15px; color: #34495e;">groups by shared structure — linear, quadratic, exponential, and more</td>
      <td style="padding: 12px 15px; color: #34495e;"><a href="/functions/families" style="${linkStyle}">Families</a></td>
    </tr>
  </tbody>
</table>
`


  // Concept introduction (section 1, "What is a Function") — template G,
  // exclusion. Running instance: six rules sorted by whether each input gets
  // exactly one output. Old obj1 text is kept in sectionsContent.obj1, unused;
  // its fact aside, four passages and the functionOrNot demo frame with its
  // line are carried in unchanged.
  const ciCell = 'padding: 10px 15px; border-bottom: 1px solid #ddd; color: #34495e; text-align: center;'
  const ciRow = (cells, opts = {}) => `<tr${opts.shade ? ' style="background: #f8f9fa;"' : ''}>` +
    cells.map((c, i) => `<td style="${ciCell}${opts.last ? ' border-bottom: none;' : ''}${opts.color && (opts.cols ? opts.cols.includes(i) : true) ? ` color: ${opts.color}; font-weight: bold;` : ''}">${c}</td>`).join('') + '</tr>'
  const ciTableOpen = (heads) => `
<table class="styled-table" style="border-collapse: collapse; width: auto; min-width: 60%; margin: 18px auto; background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-radius: 8px; overflow: hidden; font-family: Arial, sans-serif;">
  <thead><tr>${heads.map((h) => `<th style="${tableHeaders.aggregation} text-align: center;">${h}</th>`).join('')}</tr></thead>
  <tbody>`
  const ciRuleTable = ciTableOpen(['rule', 'outputs for one input', 'function?']) +
    ciRow(['A: each country → its capital', 'exactly one', 'yes'], { color: '#2563EB', cols: [2] }) +
    ciRow(['B: each age → a person of that age', 'many people, no single answer', 'no'], { shade: true }) +
    ciRow(['C: x → x² + 1', 'exactly one', 'yes'], { color: '#2563EB', cols: [2] }) +
    ciRow(['D: x → a number whose square is x', 'two for x = 4: 2 and −2', 'no'], { shade: true }) +
    ciRow(['E: each person → their birthday', 'exactly one', 'yes'], { color: '#2563EB', cols: [2] }) +
    ciRow(['F: x → a number bigger than x', 'infinitely many', 'no'], { shade: true, last: true }) +
    '</tbody></table>'

  const sectionsContent = {
    obj0 : {
  title: `Key Terms`,
  content: `
## Core Concepts
 
• [Function](!/functions/definitions#function) — a rule assigning exactly one output to each input
• [Relation](!/functions/definitions#relation) — any set of ordered pairs, with no uniqueness requirement
• [Domain](!/functions/definitions#domain) — the set of all valid inputs
• [Range](!/functions/definitions#range) — the set of all outputs actually produced
• [Independent Variable](!/functions/definitions#independent_variable) — the input, chosen freely
• [Dependent Variable](!/functions/definitions#dependent_variable) — the output, determined by the input
 
## Types & Classification
 
• [One-to-One Function](!/functions/definitions#one_to_one_function) — distinct inputs always produce distinct outputs
• [Even Function](!/functions/definitions#even_function) — satisfies $f(-x) = f(x)$, symmetric about the $y$-axis
• [Odd Function](!/functions/definitions#odd_function) — satisfies $f(-x) = -f(x)$, symmetric about the origin
• [Piecewise Function](!/functions/definitions#piecewise_function) — different rules on different parts of the domain
 
## Operations
 
• [Composition of Functions](!/functions/definitions#composition_of_functions) — output of one function feeds into another: $f(g(x))$
• [Inverse Function](!/functions/definitions#inverse_function) — reverses the original: $f^{-1}(f(x)) = x$
 
## Function Families
 
• [Parent Function](!/functions/definitions#parent_function) — simplest representative of a family
• [Linear Function](!/functions/definitions#linear_function) — $f(x) = mx + b$, constant rate of change
• [Quadratic Function](!/functions/definitions#quadratic_function) — $f(x) = ax^2 + bx + c$, parabolic shape
• [Constant Function](!/functions/definitions#constant_function) — $f(x) = c$, flat line
• [Absolute Value Function](!/functions/definitions#absolute_value_function) — $f(x) = |x|$, V-shaped
 
## Graph Features
 
• [Zero of a Function](!/functions/definitions#zero_of_a_function) — input where $f(x) = 0$
• [Asymptote](!/functions/definitions#asymptote) — a line the graph approaches without reaching
• [Local Maximum](!/functions/definitions#local_maximum) — a peak relative to nearby values
• [Local Minimum](!/functions/definitions#local_minimum) — a valley relative to nearby values
 
## Transformations
 
• [Transformation](!/functions/definitions#transformation) — shift, reflect, stretch, or compress a graph
• [Translation](!/functions/definitions#translation) — slide the graph without changing shape
• [Reflection](!/functions/definitions#reflection) — flip the graph across an axis
• [Dilation](!/functions/definitions#dilation) — stretch or compress the graph
`,
  before: ``,
  after: `
 
@span[backgroundColor:#e3f2fd,padding:4px 8px,borderRadius:4px,fontSize:12px]:[See All Function Definitions](!/functions/definitions) →@`,
  link: '',
},
 

  obj1: {
    title: `What is a Function`,
    content: `A function is a rule that assigns exactly one output to each input. The input is a value chosen from some allowed set, the output is the value the rule produces, and the defining requirement is uniqueness: each input yields one and only one output.


This uniqueness is what separates functions from more general relationships. A relationship might associate a single input with multiple outputs — given a person's age, there could be many people with that age. A function cannot do this. Given an input, the output is determined completely. There is no ambiguity, no choice, no list of possibilities.

The notation $f(x) = x^2 + 1$ defines a function. The rule says: take the input $x$, square it, add one. For $x = 3$, the output is $f(3) = 10$. For $x = -2$, the output is $f(-2) = 5$. Each input produces exactly one result.

Multiple inputs can share the same output — both $f(2)$ and $f(-2)$ equal $5$ in the example above — and this is perfectly acceptable. The restriction runs only one direction: one input, one output. The reverse, one output coming from multiple inputs, is allowed.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj2: {
    title: `Functions vs Relations`,
    content: `A relation is any set of ordered pairs — any collection of input-output associations, with no restrictions on how many outputs an input can have.

`,
  contentAfterRule1: `

The relation $\\{(1, 2), (1, 3), (2, 5)\\}$ is not a function because the input $1$ is paired with two different outputs, $2$ and $3$. There is no single answer to "what output does $1$ produce?" The relation $\\{(1, 2), (2, 3), (3, 5)\\}$ is a function because each input appears exactly once.


The equation $x^2 + y^2 = 1$ defines a relation: the set of all points on the unit circle. But it is not a function of $x$, because most $x$-values correspond to two $y$-values. At $x = 0$, both $y = 1$ and $y = -1$ satisfy the equation. A function would have to choose one or the other.

The distinction matters because functions have predictable behavior that relations lack. Knowing the input determines the output — this is the property that makes functions useful for modeling, calculation, and analysis. The table below sets the two ideas side by side and shows the example diagnostics that separate them.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj3: {
    title: `The Vertical Line Test`,
    content: `@fact[failed-line-test-still-function-of-y]@

The vertical line test determines whether a graph represents a function.

`,
  contentAfterRule2: `

The test works because a vertical line consists of all points with a fixed $x$-value. If the line crosses the graph twice, those two intersection points have the same $x$-coordinate but different $y$-coordinates — meaning the same input produces two different outputs, violating the definition of a function.

@academic[pitfall,aside:true,width:35%:Testing with horizontal lines
Checking $y = x^2$ with the horizontal line $y = 4$ finds two crossings, at $x = -2$ and $x = 2$, and rejects the graph. Two inputs sharing the output $4$ is allowed, so the graph is still a function; only vertical lines decide it.
[Read more](!#pitfall-testing-with-horizontal-lines)]@

A parabola opening upward passes the test: every vertical line hits it at most once. A circle fails: vertical lines through the interior hit it twice. A horizontal line passes: each vertical line intersects it exactly once. A vertical line fails spectacularly: a single vertical line intersects it infinitely many times.

The test applies only to graphs in the standard $xy$-plane where $x$ represents input and $y$ represents output. It is a visual check, useful for quickly identifying whether a curve could represent a function.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj4: {
    title: `Representing Functions`,
    content: `Functions can be represented in multiple forms, each with its own advantages.

An equation gives an explicit formula: $f(x) = 3x - 7$ tells exactly how to compute the output from any input. Equations are precise, compact, and allow calculation at any point in the domain.

A table lists specific input-output pairs. It shows concrete values but only at selected points — the function's behavior between listed values must be inferred or interpolated.

A graph displays the function visually, showing shape, trends, and features at a glance. It reveals where the function increases or decreases, where it reaches maximum or minimum values, and how it behaves across its entire [domain](!/functions/domain). Reading exact values from a graph requires estimation.

A verbal description explains the rule in words: "the function that doubles its input and subtracts five." Verbal forms connect functions to real-world contexts but lack the precision of equations.

Each representation captures the same underlying relationship. Converting between them — writing an equation from a graph, building a table from an equation, describing a pattern in words — is a fundamental skill. The table below pairs each representation with what it gives, where it shines, and where it falls short.`,
    before: ``,
    after: ``,
    link: '',
  },

  notation: {
    title: `Function Notation`,
    lead: `The grammar of the whole subject in one mark: what $f(x)$ names, which letters take its place, and how substitution reads. Everything here — and the interval, composition, and inverse marks met later — is catalogued among the [function symbols](!/math-symbols/functions), with [LaTeX](!/latex) code for each; the [mathematical keyboard](!/keyboard) types them directly.`,
    inherited: `The domain and interval marks are owned by [expressing domains](!/functions/domain#2), the circle $\\circ$ by [composition](!/functions/composition#2), and the $f^{-1}$ superscript by [inverse functions](!/functions/inverse#2).`,
    entries: [
      {
        id: 'f-of-x',
        tex: `$f(x)$`,
        read: `f of x`,
        means: `One mark, two jobs: $f$ names the rule, $f(x)$ its output at $x$ — "f of x", never "f times x". The parentheses are application, not multiplication, and $f(x)$ is a single object.`,
        cases: `Named versus anonymous: $f(x) = x^2 + 1$ can be referenced later by name; the bare expression $x^2 + 1$ cannot — naming turns a rule into an object.`,
        confusedWith: `A product. Reading $f(x)$ as $f \\cdot x$ makes $\\frac{f(x)}{f(y)}$ "cancel" to $\\frac{x}{y}$ — the same cancellation error the [trig abbreviations](!/trigonometry/right-triangle#notation) suffer.`,
      },
      {
        id: 'letter-wardrobe',
        tex: `$g(t)$ · $P(n)$`,
        read: `g of t; P of n`,
        means: `The letter wardrobe: $f, g, h$ queue up as function names, and the input letter signals context — $t$ for time, $n$ for counting numbers, $x$ for a generic real. Same grammar, different costume.`,
        cases: `Two functions in one problem take consecutive names — the $f$ and $g$ that feed [composition](!/functions/composition); capitals mark context-laden rules ($P$ for population, $A$ for area), and subscripted names $f_1, f_2$ enumerate families.`,
        confusedWith: `New mathematics. $g(t) = 3t - 7$ and $f(x) = 3x - 7$ are the same rule — renaming letters changes nothing, and treating each letter set as a new species multiplies the subject needlessly.`,
      },
      {
        id: 'evaluation-at',
        tex: `$f(a)$ · $f(x+1)$`,
        read: `f at a; f of x plus one`,
        means: `Substitution notation: whatever sits in the parentheses replaces the variable wholesale. $f(3)$ is a number, $f(a)$ a value at an unspecified point, $f(x+1)$ a new expression — **Evaluating Functions** below runs the mechanics.`,
        cases: `Compound inputs keep their parentheses through the substitution — $f(a+2) = (a+2)^2 + 1$, brackets intact; dropping them is the order-of-operations error **Evaluating Functions** below warns about.`,
        confusedWith: `Distribution. $f(x+1) \\neq f(x) + 1$ and $f(x+1) \\neq f(x) + f(1)$ — the input shifts, the output does whatever the rule says; linearity is a property some functions have, not a notation rule.`,
      },
    ],
    symbolsHref: `/math-symbols/functions`,
    symbolsLabel: `All function symbols`,
    parentHref: `/functions`,
    parentLabel: `Functions`,
  },

  obj6: {
    title: `Evaluating Functions`,
    content: `Evaluating a function means finding the output for a given input. The process depends on how the function is represented.

From an equation, evaluation is substitution. To find $f(5)$ when $f(x) = 2x^2 - 3x + 1$, replace every $x$ with $5$:

@academic[formula_callout:Evaluating Functions
$$f(5) = 2(5)^2 - 3(5) + 1 = 50 - 15 + 1 = 36$$]@

From a table, evaluation is lookup. Find the input value in one column and read the corresponding output from the other column. If the exact input is not listed, the table does not directly provide the answer.

From a graph, evaluation is geometric. Locate the input value on the horizontal axis, move vertically to the curve, then read the output from the vertical axis. Precision depends on the scale and clarity of the graph.

Evaluating with expressions as input requires careful substitution. For $f(x) = x^2 + 1$, finding $f(a + 2)$ means replacing $x$ with $a + 2$:

@academic[formula_callout:Evaluating Functions
$$f(a + 2) = (a + 2)^2 + 1 = a^2 + 4a + 4 + 1 = a^2 + 4a + 5$$]@

@academic[pitfall,aside:true,width:35%:Squaring a sum term by term
Writing $(a + 2)^2$ as $a^2 + 4$ gives $f(a + 2) = a^2 + 5$, which at $a = 1$ is $6$, not $f(3) = 10$. The square has a middle term: $(a + 2)^2 = a^2 + 4a + 4$, so $f(a + 2) = a^2 + 4a + 5$.
[Read more](!#pitfall-squaring-a-sum-term-by-term)]@

The parentheses around $a + 2$ are essential — without them, order of operations produces errors.

Once the substitution is written, the rest is ordinary algebra: the bracket is expanded and like terms are collected. The result is a new expression in $a$, the output of $f$ for every input of the form $a + 2$.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj7: {
    title: `Input, Output, and Variables`,
    content: `The input to a function is called the independent variable — its value is chosen freely from the allowed set. The output is the dependent variable — its value depends on, and is determined by, the input.

Convention uses $x$ for the independent variable and $y$ for the dependent variable, so $y = f(x)$ states that $y$ is determined by $x$ through the function $f$. But variables can be named anything. A function describing position over time might use $t$ for time and $s$ for position: $s = f(t)$.

The set of all allowed inputs is the [domain](!/functions/domain). The set of all possible outputs is the [range](!/functions/range). Together, domain and range describe what goes in and what comes out.

The language of dependence appears throughout applications. "Revenue depends on price." "Temperature depends on time." "Height depends on age." Each statement implies a functional relationship, with the second quantity determined by the first. Identifying which variable is independent and which is dependent is essential for setting up function models correctly.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj8: {
    title: `Determining Whether a Relationship is a Function`,
    content: `Different representations require different tests to determine whether a relationship qualifies as a function.

From a set of ordered pairs, check for repeated inputs with different outputs. The set $\\{(2, 5), (3, 7), (2, 9)\\}$ is not a function because $2$ appears twice with different outputs. The set $\\{(2, 5), (3, 7), (4, 5)\\}$ is a function — the repeated output $5$ causes no problem.

From a table, examine the input column. If any input value appears more than once with different corresponding outputs, the table does not represent a function.

From a graph, apply the vertical line test. If any vertical line crosses the graph more than once, the relationship is not a function.

From an equation, consider whether solving for $y$ yields a unique value for each $x$. The equation $y = x^2$ defines a function: each $x$ gives exactly one $y$. The equation $y^2 = x$ does not define $y$ as a function of $x$: for $x = 4$, both $y = 2$ and $y = -2$ satisfy the equation.

@academic[pitfall,aside:true,width:35%:Dropping the negative root
Solving $y^2 = x$ as $y = \\sqrt{x}$ keeps one root and makes the equation look like a function. At $x = 9$ both $y = 3$ and $y = -3$ satisfy it, since $y = \\pm\\sqrt{x}$; it does not define $y$ as a function of $x$.
[Read more](!#pitfall-dropping-the-negative-root)]@

Solving for $y$ is where the equation test is decided. What matters is how many values of $y$ the solved form returns for a single $x$: exactly one for every $x$ means a function, two or more for any $x$ means a relation that is not a function.

From a verbal description, analyze the rule. "Assign to each person their biological mother" defines a function. "Assign to each person their sibling" does not — a person may have multiple siblings or none.

The table below collects the diagnostic in each representation along with an example of a relation that fails the test.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj9: {
    title: `Special Values`,
    content: `Certain outputs carry particular significance and receive special attention.

The zeros of a function are the input values where the output equals zero — the solutions to $f(x) = 0$. On a graph, zeros correspond to $x$-intercepts, the points where the curve crosses the horizontal axis. Finding zeros is central to solving equations: the equation $x^2 - 5x + 6 = 0$ asks for the zeros of $f(x) = x^2 - 5x + 6$.

The $y$-intercept is the output when the input is zero, namely $f(0)$. On a graph, this is the point where the curve crosses the vertical axis.

@fact[function-may-lack-y-intercept]@

@academic[pitfall,aside:true,width:35%:Confusing zeros with the y-intercept
Answering "find the zeros of $f(x) = x^2 - 5x + 6$" with $f(0) = 6$ finds the $y$-intercept instead. The zeros solve $f(x) = 0$: $(x - 2)(x - 3) = 0$, so $x = 2$ and $x = 3$.
[Read more](!#pitfall-confusing-zeros-with-the-y-intercept)]@

Zeros and the $y$-intercept both involve setting something equal to zero, which is why they sit side by side here. For zeros, the output is set to $0$ and the equation is solved for the input; for the $y$-intercept, the input is set to $0$ and the output is computed. On a graph, the first are read on the horizontal axis, the second on the vertical one.

Undefined points are inputs where the function has no output. Division by zero, square roots of negative numbers, and logarithms of non-positive numbers all produce undefined results. The function $f(x) = 1/x$ is undefined at $x = 0$. The function $g(x) = \\sqrt{x}$ is undefined for $x < 0$ when restricted to real outputs.

Identifying these special values — where the function equals zero, where it is undefined, where it crosses the axes — anchors the analysis of any function.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj10: {
    title: `Functions in Context`,
    content: `Functions model relationships in the real world. The input and output carry units, the domain reflects physical constraints, and the function values have practical meaning.

A function $C(n)$ might give the cost in dollars to produce $n$ items. Here $n$ must be a non-negative integer (or non-negative real, if fractional production makes sense), and $C(n)$ represents actual currency. The statement $C(100) = 450$ means producing $100$ items costs $450$ dollars.

A function $d(t)$ might give the position in meters, measured from the starting point, after $t$ seconds. The domain might be $[0, 10]$ if the motion is observed for ten seconds. The zeros of $d$ indicate when the object is at the starting position. The [range](!/functions/range) indicates how far from the start the object gets.

@academic[pitfall,aside:true,width:35%:Reading function values backwards
Reading $d(4) = 12$ as "after $12$ seconds the object has gone $4$ meters" swaps input and output. The input sits inside the parentheses, $t = 4$ seconds; the output is the distance, $12$ meters.
[Read more](!#pitfall-reading-function-values-backwards)]@

Interpreting functions in context means translating between mathematical statements and real-world meaning. What does $f(5) = 20$ mean? What does it mean for the function to be increasing? What real-world constraint limits the domain?

Context also imposes restrictions absent from pure mathematics. Time cannot be negative, populations must be non-negative integers, percentages lie between $0$ and $100$. These constraints shape the [domain](!/functions/domain) when functions model reality.`,
    before: ``,
    after: ``,
    link: '',
  },

  obj12: {
    title: `Common Pitfalls`,
    content: `Six mistakes come up again and again in first work with functions. Five are marked where they happen in the sections above; rejecting a shared output is the one that **What is a Function** already points out. Here each is worked through in full, with the wrong and the right working side by side.`,
    before: ``,
    after: `Each slip misreads the definition of a function. Only an input with two outputs disqualifies a relation, so shared outputs and horizontal lines decide nothing; $(a + 2)^2$ has a middle term; $y^2 = x$ gives two values of $y$; a zero is an input that gives $0$, not the $y$-intercept; and in $d(4) = 12$ the number in brackets is the input. Substituting a number, or attaching the units, catches each slip.`,
    link: '',
  },

  obj11: {
    title: `The Landscape of Function Topics`,
    content: `The concept of function branches into interconnected topics, each exploring a different aspect of how functions behave and how they relate to one another.

[Domain](!/functions/domain) and [range](!/functions/range) describe what goes in and what comes out — the allowed inputs and the resulting outputs.

[Graphs](!/functions/graphs) provide visual representation, turning algebraic rules into geometric objects that can be seen, traced, and compared.

[Analyzing functions](!/functions/analyzing) means systematically describing behavior: where the function increases, where it decreases, where it reaches extreme values.

[Properties](!/functions/properties) characterize functions by their features — symmetry, monotonicity, boundedness, continuity, and more.

[Arithmetic](!/functions/arithmetic) combines functions through addition, subtraction, multiplication, and division, building new functions from existing ones.

[Transformations](!/functions/transformations) shift, stretch, compress, and reflect graphs, showing how changes to the formula affect the picture.

[Composition](!/functions/composition) chains functions together, using the output of one as the input to another.

[Inverse functions](!/functions/inverse) reverse the process, recovering input from output when such reversal is possible.

[Piecewise functions](!/functions/piecewise) use different rules on different intervals, capturing relationships that change behavior at boundaries.

[Function families](!/functions/families) group functions by shared structure — linear, quadratic, exponential, and others — each with characteristic shapes and properties.

The table below gives the same listing in scannable form, with a link to the dedicated page for each topic — useful as navigation or as a study reference when arriving at this hub from elsewhere.`,
    before: ``,
    after: ``,
    link: '',
  },

  faq: {
    title: `Functions FAQ`,
  },
}

const introContent = {
  id: "intro",
  title: "The Input-Output Machine",
  content: `A function is a rule that takes an input and produces exactly one output. Give it a number, and it returns a number — always the same output for the same input, never ambiguous, never uncertain. This consistency is what makes functions the central object of study in mathematics: they capture relationships that are predictable and repeatable.

The notation $f(x)$ names both the rule and its output. The letter $f$ identifies the function, the variable $x$ represents an arbitrary input, and $f(x)$ denotes the output that results. From this simple framework emerges the machinery for describing motion, growth, change, and structure across every branch of mathematics and its applications.`
}



// FAQ pass 2026-10-31: cut "How does the vertical line test work?" (restates
// the h2 The Vertical Line Test) and renumbered. Kept the other four. Added
// the circle (figure card under the vertical line test), functions with no
// formula (fact box in What is a Function) and f(x + 1) against f(x) + 1
// (notation card).
const faqQuestions = {
  obj1: {
    question: "Does f(x) mean f multiplied by x?",
    answer: "No. The brackets signal function application, not multiplication: f(x) names the output produced when x is fed in. Reading it as a product is one of the most persistent beginner errors, and it makes expressions like f(x + 2) look as though they can be expanded. They cannot; the whole of x + 2 is the input.",
    sectionId: "5"
  },
  obj2: {
    question: "Can one input give two different outputs?",
    answer: "No, and this is the entire rule that separates functions from relations. Each input must produce exactly one output. A rule assigning two values to a single input is still a relation, but it is not a function. Nothing else about the assignment matters, including whether it can be written as a formula.",
    sectionId: "2"
  },
  obj3: {
    question: "Can two different inputs give the same output?",
    answer: "Yes. Functions restrict outputs per input, not inputs per output. Squaring sends both 3 and −3 to 9, and that is perfectly legitimate. Only when a function never repeats an output is it called one-to-one, which is a stronger and separate condition needed for inverses to exist.",
    sectionId: "2"
  },
  obj4: {
    question: "What is the difference between the independent and dependent variable?",
    answer: "The independent variable is the input you choose freely, usually written x. The dependent variable is the output the rule produces, usually written y or f(x), and its value depends on the choice made. Which is which is a statement about the direction of the relationship, not about the letters used.",
    sectionId: "7"
  },
  obj5: {
    question: "Is a circle the graph of a function?",
    answer: "No. A vertical line through the inside of a circle meets it twice: on $x^2 + y^2 = 4$ the line $x = 1$ hits $y = \\sqrt{3}$ and $y = -\\sqrt{3}$, so one input has two outputs. Cutting the circle along the $x$-axis fixes this. The upper half $y = \\sqrt{4 - x^2}$ and the lower half $y = -\\sqrt{4 - x^2}$ each pass the vertical line test and are functions.",
    sectionId: "3"
  },
  obj6: {
    question: "Does every function have a formula?",
    answer: "No, almost none do. A formula is a finite string of symbols, so all formulas can be listed one after another, but the functions from $\\mathbb{R}$ to $\\mathbb{R}$ are far too many to list. Nearly every function pairs inputs with outputs in a way no formula can write. A table, a graph or a rule in words, such as each person → their birthday, defines a function just as well.",
    sectionId: "1"
  },
  obj7: {
    question: "Is f(x + 1) the same as f(x) + 1?",
    answer: "No, not in general. $f(x + 1)$ feeds the new input $x + 1$ into the rule, while $f(x) + 1$ runs the rule on $x$ and adds $1$ to the result. For $f(x) = x^2 + 1$, $f(x + 1) = (x + 1)^2 + 1 = x^2 + 2x + 2$, but $f(x) + 1 = x^2 + 2$, and the two agree only at $x = 0$. The brackets mean application, so nothing distributes over them.",
    sectionId: "5"
  }
}

  const seoData = {
    title: "Functions Basics: Definition, Notation & Tests | Learn Math Class",
    description: "Functions from the ground up: the definition and uniqueness rule, functions versus relations, the vertical line test, notation and evaluation, the four representations, special values, and functions in context.",
    keywords: keyWords.join(", "),
    url: "/functions/basics",
    name: "Functions Basics"
  }

  const schemas = {
    learningResource: {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      "name": seoData.name,
      "description": seoData.description,
      "url": "https://www.learnmathclass.com" + seoData.url,
      "inLanguage": "en-US",
      "learningResourceType": "Explanation",
      "educationalLevel": "High School, College",
      "educationalUse": "Learning",
      "audience": {
        "@type": "EducationalAudience",
        "educationalRole": "student"
      },
      "about": {
        "@type": "Thing",
        "name": "Functions Basics"
      },
      "teaches": [
        "Definition of a function and the uniqueness requirement",
        "Difference between functions and relations",
        "Vertical line test for identifying functions",
        "Function notation and evaluating functions",
        "Multiple representations of functions",
        "Independent and dependent variables"
      ],
      "keywords": keyWords.join(", "),
      "author": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Learn Math Class"
      },
      "datePublished": "2024-01-15",
      "dateModified": new Date().toISOString()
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
          "name": "Basics",
          "item": "https://www.learnmathclass.com/functions/basics"
        }
      ]
    },
  }

  const seFunctionOrNot = {
    kind: 'pairing',
    svgTitle: 'A function assigns one output to each input; a relation may assign two',
    style: { primary: '#2563EB', primaryLight: '#DBEAFE', secondary: '#06357A', secondaryLight: '#E8EEF7', result: '#B45309', resultFill: '#FDF3E3', text: '#1E3A5F' },
    panels: [
      { leftName: 'input x', rightName: 'f(x) = x² + 1', left: ['−2', '0', '2', '3'], right: ['1', '5', '10'],
        pairs: [[0, 1], [1, 0], [2, 1], [3, 2]], verdict: 'a function: one arrow leaves each input', ok: true },
      { leftName: 'number', rightName: 'its square roots', left: ['1', '4', '9'], right: ['−3', '−2', '−1', '1', '2', '3'],
        pairs: [[0, 2], [0, 3], [1, 1], [1, 4], [2, 0], [2, 5]], verdict: 'not a function: 4 goes to 2 and to −2', ok: false },
    ],
  };

  const ltParabolaCircle = {
    kind: 'vertical',
    svgTitle: 'Vertical line test: a parabola passes, a circle fails',
    panels: [
      { title: 'y = x² − 1', curve: { type: 'graph', f: (x) => x * x - 1, from: -2, to: 2 }, lines: [-1.5, 0.5, 1.5], verdict: 'one crossing per line: a function' },
      { title: 'x² + y² = 4', curve: { type: 'circle', r: 2 }, lines: [1], verdict: 'x = 1 crosses twice: not a function' },
    ],
    caption: 'Two crossings on one vertical line = one input with two outputs',
  };

  const conceptIntroFigures = {
    ruleTable: ciRuleTable,
  };

  const demoUnits = {
    functionOrNot: demoUnitFrame({
      svg: renderSetElementsV2(seFunctionOrNot),
      caption: 'One output per input',
      text: 'Left: f(x) = x&#178; + 1 on four inputs. Exactly one arrow leaves each input; &#8722;2 and 2 both land on 5, which is allowed &#8212; sharing an output breaks nothing. Right: pairing each number with its square roots sends 4 to both 2 and &#8722;2 (and 1, 9 likewise), so an input has two outputs and the rule is not a function.',
    }),
    verticalLineTest: demoUnitFrame({
      svg: renderLineTest(ltParabolaCircle),
      caption: 'A parabola passes, a circle fails',
      text: 'Each dashed line holds x fixed. On the parabola y = x&#178; &#8722; 1 every such line meets the curve exactly once, so each input has one output. On the circle x&#178; + y&#178; = 4 the line x = 1 meets it at y = &#8730;3 and y = &#8722;&#8730;3: one input, two outputs, so the circle is not the graph of a function.',
    }),
  };

  const representationTree = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Four ways to present one function',
    preface: 'The same function can be given by an equation, a table, a graph or words. Each shows something the others hide.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Precision against overview',
    conclusion: 'Equations are exact, graphs show the overall shape, tables give values at chosen points, and words tie the function to its context.',
    root: { name: 'Representing a function', sub: '4 forms' },
    children: [
      { id: 'eq', name: 'Equation', items: [ { label: 'Gives', text: 'an explicit formula' }, { label: 'Strength', text: 'precise and compact' } ] },
      { id: 'tab', name: 'Table', items: [ { label: 'Gives', text: 'input-output pairs at selected points' } ], flag: true, warn: 'values in between must be inferred' },
      { id: 'graph', name: 'Graph', items: [ { label: 'Gives', text: 'shape, trends and extrema at a glance' } ], flag: true, warn: 'exact values are only estimates' },
      { id: 'verbal', name: 'Verbal', items: [ { label: 'Gives', text: 'the rule in words' }, { label: 'Strength', text: 'ties to context, but imprecise' } ] },
    ],
  };

  const functionTopicsOutline = {
    prefaceLabel: 'Before you read',
    prefaceTitle: 'Eleven topics, one subject',
    preface: 'The functions section covers eleven topics. Each one studies a different aspect of how an input becomes an output.',
    conclusionLabel: 'Takeaway',
    conclusionTitle: 'Start with what goes in and what comes out',
    conclusion: 'Domain and range come first: what goes in and what comes out. The rest build on them.',
    showLevels: true,
    nodes: [
      { id: 'root', name: 'Function topics', children: [
        { id: 'io', name: 'What goes in and comes out', children: [
          { id: 'dom', name: '[Domain](!/functions/domain)', def: 'the set of allowed inputs' },
          { id: 'ran', name: '[Range](!/functions/range)', def: 'outputs the function actually produces' },
        ] },
        { id: 'see', name: 'Seeing and describing', children: [
          { id: 'gr', name: '[Graphs](!/functions/graphs)', def: 'functions drawn as curves' },
          { id: 'an', name: '[Analyzing](!/functions/analyzing)', def: 'increases, decreases, extreme values' },
          { id: 'pr', name: '[Properties](!/functions/properties)', def: 'symmetry, monotonicity, boundedness, continuity' },
        ] },
        { id: 'build', name: 'Building new functions', children: [
          { id: 'ar', name: '[Arithmetic](!/functions/arithmetic)', def: 'addition, subtraction, multiplication, division' },
          { id: 'tr', name: '[Transformations](!/functions/transformations)', def: 'shifts, stretches, compressions, reflections' },
          { id: 'co', name: '[Composition](!/functions/composition)', def: "chaining one function's output into another" },
          { id: 'in', name: '[Inverse](!/functions/inverse)', def: 'recovering input from output' },
        ] },
        { id: 'kinds', name: 'Kinds of functions', children: [
          { id: 'pw', name: '[Piecewise](!/functions/piecewise)', def: 'different rules on different intervals' },
          { id: 'fa', name: '[Families](!/functions/families)', def: 'groups by shared structure' },
        ] },
      ] },
    ],
  };

  // MistakeFix batch 10, 2026-11-03: the "Common Pitfalls" entries, moved word for word
  // out of sectionsContent.obj12 into the MistakeFix data (trace layout).
  const pitfallData = {
    mistakes: [
      { id: 'rejecting-a-shared-output', name: `Rejecting a shared output`, errorAt: 1,
        what: `When checking whether a rule is a function, two inputs with the same output are counted as a violation. The definition restricts each input to one output; it says nothing against an output being reached more than once.`,
        wrong: [`For $f(x) = x^2$, $f(2) = 4$ and $f(-2) = 4$,`, `So one output comes from two inputs and $f$ is declared not a function.`],
        right: [`For $f(x) = x^2$, $f(2) = 4$ and $f(-2) = 4$,`, `Each input has exactly one output, $2 \\mapsto 4$ and $-2 \\mapsto 4$, so $f$ is a function. In the same way $\\{(2, 5), (3, 7), (4, 5)\\}$ is a function even though $5$ appears twice.`],
        why: `The condition is remembered as "one input, one output" and then applied in both directions. The two-way version is a different, stronger property, being one-to-one, which matters later for inverses.`,
        check: `Look only for a repeated input with different outputs. Repeated outputs never decide the question.` },
      { id: 'testing-with-horizontal-lines', name: `Testing with horizontal lines`, errorAt: 0,
        what: `The line test is run with horizontal lines instead of vertical ones. A horizontal line collects points with the same $y$-value, so two crossings mean two inputs share one output, which a function is allowed to do.`,
        wrong: [`The line $y = 4$ meets $y = x^2$ at $(-2, 4)$ and $(2, 4)$; two crossings, so the graph is rejected.`],
        right: [`A vertical line $x = c$ meets $y = x^2$ only at $(c, c^2)$, one point for every $c$, so $y = x^2$ is a function.`],
        why: `The horizontal line test looks the same and is taught soon after, as the test for one-to-one functions.`,
        check: `Ask what the line holds fixed. A vertical line fixes the input $x$, and the definition of a function is a statement about one input at a time.` },
      { id: 'squaring-a-sum-term-by-term', name: `Squaring a sum term by term`, errorAt: 0,
        what: `When a function is evaluated at an expression, the substitution is done correctly but the bracket is expanded as if $(a + 2)^2$ were $a^2 + 2^2$.`,
        wrong: [`$f(a + 2) = (a + 2)^2 + 1 = a^2 + 4 + 1 = a^2 + 5$.`],
        right: [`$(a + 2)^2 = (a + 2)(a + 2) = a^2 + 2a + 2a + 4 = a^2 + 4a + 4$, so $f(a + 2) = a^2 + 4a + 5$.`],
        why: `Squaring does pass through products, $(2a)^2 = 4a^2$, and the same move is carried over to sums, where it fails.`,
        check: `Substitute a number. At $a = 1$ the input is $3$ and $f(3) = 3^2 + 1 = 10$; the right result gives $1 + 4 + 5 = 10$, the wrong one gives $1 + 5 = 6$.` },
      { id: 'dropping-the-negative-root', name: `Dropping the negative root`, errorAt: 0,
        what: `To test an equation, it is solved for $y$, but an even root is taken with only its positive value, so the equation seems to give one $y$ per $x$.`,
        wrong: [`$y^2 = x$ gives $y = \\sqrt{x}$, one value for each $x$, so the equation is declared a function.`],
        right: [`$y^2 = x$ gives $y = \\pm\\sqrt{x}$. At $x = 9$ both $y = 3$ and $y = -3$ satisfy $y^2 = 9$: one input, two outputs, so $y$ is not a function of $x$. The equation $y = \\sqrt{x}$ on its own is a function; it describes only the upper half of the curve.`],
        why: `The radical sign means the non-negative root, so writing $\\sqrt{x}$ quietly discards the second solution.`,
        check: `Pick one $x > 0$ and substitute both candidate values of $y$ into the original equation. If both work, the equation is not a function of $x$.` },
      { id: 'confusing-zeros-with-the-y-intercept', name: `Confusing zeros with the y-intercept`, errorAt: 1,
        what: `Both ideas involve zero. Asked for the zeros, $f(0)$ is computed, which sets the input to zero instead of the output.`,
        wrong: [`For $f(x) = x^2 - 5x + 6$, $f(0) = 0 - 0 + 6 = 6$,`, `So the zero is given as $6$.`],
        right: [`For $f(x) = x^2 - 5x + 6$, $f(0) = 0 - 0 + 6 = 6$,`, `Solve $x^2 - 5x + 6 = 0$. Factoring gives $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$; indeed $f(2) = 4 - 10 + 6 = 0$ and $f(3) = 9 - 15 + 6 = 0$. The value $6$ is the $y$-intercept, the point $(0, 6)$.`],
        why: `The word "zero" appears in both definitions, once for the output and once for the input.`,
        check: `A zero is an input, and substituting it must give $0$. Here $f(6) = 36 - 30 + 6 = 12$, not $0$, so $6$ is not a zero.` },
      { id: 'reading-function-values-backwards', name: `Reading function values backwards`, errorAt: 0,
        what: `In a statement such as $d(4) = 12$ from a real context, the two numbers are swapped: the output is read as the input and the other way round.`,
        wrong: [`$d(4) = 12$ is read as "after $12$ seconds the object has gone $4$ meters", which is the statement $d(12) = 4$.`],
        right: [`The number inside the parentheses is the input, $t = 4$ seconds, and the value of the function is the output, $12$ meters. So after $4$ seconds the object has gone $12$ meters. In the same way $C(100) = 450$ says that $100$ items cost $450$ dollars.`],
        why: `In everyday speech the quantity being asked about often comes first, and once both are plain numbers nothing on the page says which is which.`,
        check: `Attach the units. The input of $d$ is measured in seconds and its output in meters, so $d(4) = 12$ reads "at $4$ seconds, $12$ meters". The domain helps too: if the motion is observed on $[0, 10]$, a time of $12$ seconds is not even an allowed input.` },
    ],
  };

  // small graphs for this lesson (Graph Studio lesson figures)
  const gsFigures = {
    specialValues: scenePicture({"expressions":[{"text":"y = x^2 - 5x + 6","color":"#2563EB","width":2.5}],"view":{"cx":2.5,"cy":3,"ux":0.0125,"uy":0.03}}, {"width":560,"height":320,"annotations":[{"type":"point","x":2,"y":0,"style":"solid","color":"#B45309","label":"zero"},{"type":"point","x":3,"y":0,"style":"solid","color":"#B45309","label":"zero"},{"type":"point","x":0,"y":6,"style":"solid","color":"#06357A","label":"y-intercept"}]}),
  }
   return {
      props:{
        pageFactData,
        pageTheorems,
    gsFigures,
    pitfallData,
    functionTopicsOutline,
    representationTree,
         sectionsContent,
         introContent,
         obj2Table,
         obj4Table,
         obj8Table,
         summaryTable,
         faqQuestions,
         schemas,
         demoUnits,
         conceptIntroFigures,
          seoData: {
        title: "Functions Basics: Definition, Notation & Tests | Learn Math Class",
        // Surfaced on the /functions hub via buildSectionData extraction.
        hubDescription: "The complete first course in functions on one page: what a function is and the uniqueness rule that defines it, functions versus relations, the vertical line test, notation and evaluation, the four ways to represent a function, independent and dependent variables, special values, real-world context, and a guided map of every function topic in the section.",
        description: "Functions from the ground up: the definition and uniqueness rule, functions versus relations, the vertical line test, notation and evaluation, the four representations, special values, and functions in context.",
        keywords: keyWords.join(", "),
        url: "/functions/basics",
         name: "Functions Basics"
      },
       }
    }
   }

const THEOREM_COMPONENTS = { FunctionGraph, MappingDiagram, MatrixSteps }

const FACT_COMPONENTS = { FunctionGraph }

export default function FunctionsBasicsPage({ pageFactData, pageTheorems,  gsFigures, pitfallData,functionTopicsOutline, representationTree, 
  seoData,
  sectionsContent,
  introContent,
  obj2Table,
  obj4Table,
  obj8Table,
  summaryTable,
  faqQuestions,
  schemas,
  demoUnits,
  conceptIntroFigures
}) {

  const tableWrapStyle = { margin: '20px auto', width: '100%' }

  const ciTable = (key) => <div key={key} dangerouslySetInnerHTML={{ __html: conceptIntroFigures[key] }} />

  // Section 1 concept introduction — template G (exclusion).
  const conceptIntro = {
    beats: [
      {
        id: 'candidates',
        lead: `Six rules that match inputs to outputs. Which of them can be relied on to give one definite answer?`,
        content: [
          `A: country → capital. B: age → a person of that age. C: $x \\to x^2 + 1$. D: $x \\to$ a number whose square is $x$. E: person → birthday. F: $x \\to$ a number bigger than $x$.`,
        ],
      },
      {
        id: 'sort',
        kind: 'instance',
        lead: `Counting the outputs for one input settles it: A, C and E always give exactly one; B, D and F do not.`,
        content: [
          ciTable('ruleTable'),
        ],
      },
      {
        id: 'fault',
        lead: `B, D and F leave a choice: given the input, the output is still not decided.`,
        content: [
          `This uniqueness is what separates functions from more general relationships. A relationship might associate a single input with multiple outputs — given a person's age, there could be many people with that age. A function cannot do this. Given an input, the output is determined completely. There is no ambiguity, no choice, no list of possibilities.`,
        ],
      },
      {
        id: 'definition',
        kind: 'definition',
        statement: `A [function](!/functions/definitions#function) is a rule that assigns exactly one output to each allowed input.`,
        formula: [
          `A function is a rule that assigns exactly one output to each input. The input is a value chosen from some allowed set, the output is the value the rule produces, and the defining requirement is uniqueness: each input yields one and only one output.`,
        ],
        footer: `So A, C and E are functions; B, D and F are not.`,
      },
      {
        id: 'kind',
        lead: `A function is a rule written as f(x): name the input, and the output follows.`,
        content: [
          `The notation $f(x) = x^2 + 1$ defines a function. The rule says: take the input $x$, square it, add one. For $x = 3$, the output is $f(3) = 10$. For $x = -2$, the output is $f(-2) = 5$. Each input produces exactly one result.`,
          <div key={'unit-functionOrNot'} dangerouslySetInnerHTML={{ __html: demoUnits.functionOrNot }} />,
          `The test is only about arrows leaving an input: several arrows arriving at one output are fine.`,
        ],
      },
      {
        id: 'caveat',
        lead: `The rule works in one direction only: one input gives one output, but one output may come from many inputs.`,
        content: [
          `Multiple inputs can share the same output — both $f(2)$ and $f(-2)$ equal $5$ in the example above — and this is perfectly acceptable. The restriction runs only one direction: one input, one output. The reverse, one output coming from multiple inputs, is allowed.`,
          `Rules that allow several outputs are relations, compared with functions in [functions vs relations](!/functions/basics#2).`,
        ],
      },
      {
        id: 'exit',
        content: `The rest of the page covers functions and relations, domain and range, notation, ways of representing functions, and the main types of functions.`,
      },
    ],
  }

  const genericSections=[
     {
        id:'0',
        title:sectionsContent.obj0.title,
        link:sectionsContent.obj0.link,
        content:[
          sectionsContent.obj0.content,
        ]
    },
    {
        id:'1',
        title:sectionsContent.obj1.title,
        link:sectionsContent.obj1.link,
        content:[
          `@fact[different-formulas-same-function,layout:compact]@`,
          <ConceptIntro key={'obj1-intro'} data={conceptIntro} />,
        ]
    },
    {
        id:'2',
        title:sectionsContent.obj2.title,
        link:sectionsContent.obj2.link,
        content:[
          sectionsContent.obj2.content,
          <Theorem key={'thm-function-is-relation'} id="function-is-relation" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj2.contentAfterRule1,
          <DiagramFrame
            key={'feature-matrix-basics-functions-vs-relations-matrix'}
            id="basics-functions-vs-relations-matrix"
            title="Functions vs Relations"
            source="/functions/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj2Table} />
          </DiagramFrame>,
          `@academic[punchline:A function is a relation that keeps one promise: every input gets exactly one output.]@`,
        ]
    },
    {
        id:'3',
        title:sectionsContent.obj3.title,
        link:sectionsContent.obj3.link,
        content:[
          sectionsContent.obj3.content,
          <Theorem key={'thm-vertical-line-test'} id="vertical-line-test" data={pageTheorems} components={THEOREM_COMPONENTS} />,
          sectionsContent.obj3.contentAfterRule2,
          <div key={'unit-verticalLineTest'} dangerouslySetInnerHTML={{ __html: demoUnits.verticalLineTest }} />,
          `The upper half alone, y = √(4 − x²), passes the test: cutting the circle along the x-axis leaves two functions.`,
        ]
    },
    {
        id:'4',
        title:sectionsContent.obj4.title,
        link:sectionsContent.obj4.link,
        content:[
          sectionsContent.obj4.content,
          <DiagramFrame
            key={'feature-matrix-basics-representing-functions-matrix'}
            id="basics-representing-functions-matrix"
            title="Representing Functions"
            source="/functions/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj4Table} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj4-diagram'}
            id="function-representations-tree"
            title="Four ways to represent a function"
            source="/functions/basics"
          >
            <TopDownTree data={representationTree} />
          </DiagramFrame>,
        ]
    },
    {
        id:'5',
        title:sectionsContent.notation.title,
        link:``,
        content:[
          <NotationSection
            key={'notation'}
            title={sectionsContent.notation.title}
            lead={sectionsContent.notation.lead}
            inherited={sectionsContent.notation.inherited}
            entries={sectionsContent.notation.entries}
            symbolsHref={sectionsContent.notation.symbolsHref}
            symbolsLabel={sectionsContent.notation.symbolsLabel}
            parentHref={sectionsContent.notation.parentHref}
            parentLabel={sectionsContent.notation.parentLabel}
            theme={'navy'}
          />,
          <NotationCheatSheet
            key={'notation-sheet'}
            sheet={functionsNotationSheet}
            current={'/functions/basics'}
          />,
        ]
    },
    {
        id:'6',
        title:sectionsContent.obj6.title,
        link:sectionsContent.obj6.link,
        content:[
          sectionsContent.obj6.content,
        ]
    },
    {
        id:'7',
        title:sectionsContent.obj7.title,
        link:sectionsContent.obj7.link,
        content:[
          sectionsContent.obj7.content,
        ]
    },
    {
        id:'8',
        title:sectionsContent.obj8.title,
        link:sectionsContent.obj8.link,
        content:[
          sectionsContent.obj8.content,
          <DiagramFrame
            key={'feature-matrix-basics-determining-whether-relationship-is-matrix'}
            id="basics-determining-whether-relationship-is-matrix"
            title="Determining Whether a Relationship is a Function"
            source="/functions/basics"
            related={false}
          >
            <FeatureMatrix data={fm_obj8Table} />
          </DiagramFrame>,
          `@academic[punchline:Every test, in every representation, asks the same question: does some input have more than one output?]@`,
        ]
    },
    {
        id:'9',
        title:sectionsContent.obj9.title,
        link:sectionsContent.obj9.link,
        content:[
          sectionsContent.obj9.content,
          <GraphPictureLive key={'gs-specialValues'} picture={gsFigures.specialValues} caption={"The zeros of $f(x) = x^2 - 5x + 6$ are $x = 2$ and $x = 3$, where the curve meets the $x$-axis. Its $y$-intercept is $f(0) = 6$."} calculatorHref="/functions/calculators/graphing-calculator" explorerHref="/functions/visual-tools/function-explorer" />,
          "Three points, and the parabola is already easy to place. That is why the zeros and the $y$-intercept are the first things to look for.", /* gs-remark: the closing words after the small graph */
        ]
    },
    {
        id:'10',
        title:sectionsContent.obj10.title,
        link:sectionsContent.obj10.link,
        content:[
          sectionsContent.obj10.content,
        ]
    },
    {
        id:'pitfalls',
        title:sectionsContent.obj12.title,
        link:sectionsContent.obj12.link,
        content:[
          sectionsContent.obj12.content,
          <DiagramFrame
            key={'obj12-mistakes'}
            id="function-basics-pitfalls"
            title="Common pitfalls in first work with functions"
            source="/functions/basics"
            after={sectionsContent.obj12.after}
          >
            <MistakeFix data={pitfallData} variant="trace" />
          </DiagramFrame>,
        ]
    },
    {
        id:'11',
        title:sectionsContent.obj11.title,
        link:sectionsContent.obj11.link,
        content:[
          sectionsContent.obj11.content,
          <DiagramFrame
            key={'feature-matrix-basics-landscape-function-topics-matrix'}
            id="basics-landscape-function-topics-matrix"
            title="The Landscape of Function Topics"
            source="/functions/basics"
            related={false}
          >
            <FeatureMatrix data={fm_summaryTable} />
          </DiagramFrame>,
          <DiagramFrame
            key={'obj11-diagram'}
            id="function-topics-outline"
            title="The function topics in four groups"
            source="/functions/basics"
          >
            <TaxonomyOutline data={functionTopicsOutline} variant="outline" exportable={false} showToolbar={false} framed={false} />
          </DiagramFrame>,
        ]
    },

    {
        id:'skills',
        title:'Skills You Should Learn',
        link:``,
        content:[
          <SkillsToLearn key={'skills-to-learn'} data={skillsToLearn} />,
        ]
    },
    // faq: rendered component — must be built here, not in getStaticProps
    {
        id:'faq',
        title:sectionsContent.faq.title,
        link:``,
        content:[
          <div key={'faq-wrap'} style={{width:'80%',margin:'auto'}}>
            <FAQSection
              faqQuestions={faqQuestions}
              theme={'leftBorder'}
              width={'100%'}
              openFirst={false}
            />
          </div>,
        ]
    },
]

  const factSections = withFactWidgets(genericSections, pageFactData, FACT_COMPONENTS)

  return (
   <>
   <Head>
  <title>{seoData.title}</title>
  <meta name="description" content={seoData.description} />
  <meta name="keywords" content={seoData.keywords} />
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
      __html: JSON.stringify(schemas.learningResource)
    }}
  />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(schemas.breadcrumb)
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
   <h1 className='title' style={{marginTop:'0px',marginBottom:'10px'}}>Functions Basics: Definition, Notation, and Representations</h1>
   <br/>
   <br/>
   <SectionTableOfContents sections={factSections}
    showSecondaryNav={true}
         secondaryNavMode="siblings"  // or "children"
         secondaryNavTitle="More in this Section"

   />
   <LessonLinks url="/functions/basics" />
   <br/>
   <br/>
   <br/>
    <IntroSection
          id={introContent.id}
          title={introContent.title}
          content={introContent.content}
           backgroundColor='#f9fafb'
          //  "#f2f2f2"
          textColor="#06357a"
        />
   <br/>
       <KeyTermsCard
     id="0"
     title={sectionsContent.obj0.title}
     content={sectionsContent.obj0.content}
     after={sectionsContent.obj0.after}
     variant="light"
   />
   <br/>
   <Sections sections={factSections.slice(1)}/>
   <br/>
   <br/>
   <br/>
   {/* <ScrollUpButton/> */}
   </>
  )
}