// Registry of learning paths.
// Import this file only from pages/learning-paths/* (getStaticProps) and from scripts –
// never from a component that is rendered on every page (handoff v2 §9).

import probabilityFoundations from './probability-foundations';
import algebraFoundations from './algebra-foundations';
import calculusFoundations from './calculus-foundations';
import trigonometryFoundations from './trigonometry-foundations';
import linearAlgebraFoundations from './linear-algebra-foundations';
import functionsFoundations from './functions-foundations';
import combinatoricsFoundations from './combinatorics-foundations';
import setTheoryFoundations from './set-theory-foundations';
import complexNumbersFoundations from './complex-numbers-foundations';
import logicFoundations from './logic-foundations';

export const paths = [probabilityFoundations, algebraFoundations, calculusFoundations, trigonometryFoundations, linearAlgebraFoundations, functionsFoundations, combinatoricsFoundations, setTheoryFoundations, complexNumbersFoundations, logicFoundations];

export function getPath(pathId) {
  return paths.find((path) => path.id === pathId) || null;
}

export function pathsContainingStep(stepId) {
  return paths.filter((path) => path.steps.some((step) => step.id === stepId));
}

export function totalMinutes(path) {
  return path.steps.reduce((sum, step) => sum + (step.minutes || 0), 0);
}
