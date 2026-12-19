import { YOUTUBE_CHANNEL_URL, YOUTUBE_CHANNEL_LABEL } from '@/app/utils/siteLinks';

const CustomSvgIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
  );

  const CustomSearch=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>

  )

  const CustomCalculator=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calculator"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
  )

  const CustomVisual=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
  )
  
const CustomTable=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-table"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>
)

const CustomKeyboard=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-keyboard"><path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>
)

const CustomWrench=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
)

const CustomConvert=()=>(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left-right"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>
)


// Red YouTube mark. It keeps its own colors (the sidebar passes a white `color`).
const YouTubeIcon = ({ className, size = 24 }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1.5" y="5" width="21" height="14" rx="4" fill="#e62117" />
    <path d="M10 9.2v5.6l4.8-2.8z" fill="#ffffff" />
  </svg>
)

     export const mainSidebarMenu = [
  { id: 1, icon: CustomVisual, tooltip: 'Visual Tools', 
    content: [
        { text: 'Visual Base Converter', url: '/arithmetic/visual-tools/base-converter' },
        { text: 'Square Root Visualizer', url: '/visual-tools/square-root' },
        { text: 'Determinant Visual Calculator', url: '/linear-algebra/visual-tools/matrix-determinant' },
        { text: 'Gauss Elimination Calculator', url: '/linear-algebra/visual-tools/gauss-elimination' },
        { text: 'Matrix Multiplication Visualizer', url: '/visual-tools/matrix-multiplication' },
        // { text: 'Matric Transposition', url: '/linear-algebra/visual-tools/matrix-transpose' },
        { text: 'Permutations Visualizer', url: '/combinatorics/permutations/permutations-visualizer' },
        { text: 'Unit Circle Visualizer', url: '/visual-tools/unit-circle' },
        { text: 'Angle Quadrants Visualizer', url: '/trigonometry/visual-tools/functions-signs' },
        { text: 'Matrix Types Generator', url: '/linear-algebra/visual-tools/matrix-types' },
        { text: 'Syntax Tree Builder', url: '/logic/propositional-logic/syntax/tree-builder' },
        { text: 'Fractions Visualizer', url: '/visual-tools/fractions-visualizer' },
        { text: 'Discrete Distributions Visualizer', url: '/probability/visual-tools/distributions/binomial' },
        { text: 'Continuous Distributions Visualizer', url: '/probability/visual-tools/distributions/normal' },
    ] },
  { id: 2, icon: CustomCalculator, tooltip: 'Calculators', content:[
    { text: 'Statistics Calculator', url: '/calculators/statistics-calculator' },
    { text: 'Probability Calculator', url: '/probability/calculators' },
    { text: 'Trigonometry Calculator', url: '/calculators/trigonometry-calculator' },
    { text: 'Quadratic Equations  Calculator', url: '/algebra/calculators/equations/quadratic' },
    { text: 'Root Calculator', url: '/calculators/root-calculator' },
    { text: 'Logarithm Calculator', url: '/calculators/log-calculator' },
    { text: 'Exponent Calculator', url: '/calculators/exponent-calculator' },
    { text: 'Factoring Calculator', url: '/algebra/calculators/factoring' },
    { text: 'Polynomial Calculator', url: '/algebra/calculators/polynomial' },
    { text: 'Logical Equivalence Validator', url: '/logic/propositional-logic/semantics/equivalence-validator' },
    { text: 'Percentage Calculator', url: '/calculators/percentage-calculator' },
    { text: 'Modulo Calculator', url: '/calculators/modulo-calculator' },
    { text: 'Factorial Calculator', url: '/calculators/factorial-calculator' },
    { text: 'Fraction Calculator', url: '/calculators/fraction-calculator' },
    { text: 'Combinatorics Calculator', url: '/combinatorics/calculator' },
    { text: 'Complex Numbers Calculator', url: '/calculators/complex-numbers' },
    { text: 'Conditional Probability Calculator', url: '/probability/calculators/conditional-probability' },
    { text: 'Joint Probability Calculator', url: '/probability/calculators/joint-probability' },
    { text: 'Linear Equations Solver', url: '/algebra/calculators/equations/linear' },
   
  ]},
  // { id: 3, icon: FileText, tooltip: 'Files', content: 'FilesComponent' },
  // { id: 4, icon: Settings, tooltip: 'Settings', content: 'SettingsComponent' },
  { id: 3, icon: CustomTable, tooltip: 'Tables', 
    content:[ 
        { text: 'Probability Tables', url: '/tables' },
        { text: 'Arithmetics Tables', url: '/tables' },
        { text: 'Mathematical Symbols', url: '/math-symbols' },
        { text: 'Truth Tables', url: '/logic/truth-tables' },
        { text: 'Angle Conversion Table', url: '/tables/angle-conversion' },
        { text: 'Trigonometry Tables', url: '/tables' },
        
    ] },
  { id: 4, icon: CustomKeyboard, tooltip: 'Mathematical Keyboard', 
    content: [
        { text: 'Mathematical Keyboard', url: '/keyboard' },
    ] },
  // { id: 5, icon: Settings, tooltip: 'Settings2', content:  `Settings panel goes here.\n\nEmpty lines are preserved.

  //      Indentation is also kept.` },

  { id: 5, icon: CustomConvert, tooltip: 'Converters', 
    content: [
        { text: 'Angle Converter', url: '/converters/degree-radians' },
        { text: 'Normal Forms Converter', url: '/logic/propositional-logic/syntax/normal-forms' },
        { text: 'Base Converter', url: '/converters/base-converter' },
       
    ] },
  { id: 6, icon: CustomWrench, tooltip: 'Other Tools', 
    content: [
        { text: 'Truth Tables Generator', url: '/logic/truth-tables' },
        { text: 'Venn Diagrams Generator', url: '/set-theory/visual-tools/venn-generator' },
    ] },
  { id: 'youtube', icon: YouTubeIcon, tooltip: YOUTUBE_CHANNEL_LABEL, href: YOUTUBE_CHANNEL_URL, external: true, separatorBefore: true },
];