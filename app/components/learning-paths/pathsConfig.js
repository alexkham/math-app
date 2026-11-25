/**
 * Data for the learning paths UI. Data only, no JSX.
 *
 * PATHS_STORAGE   browser storage keys and limits
 * PATHS_SETTINGS  sizes, widths and timings
 * PATHS_TEXT      every visible string of the learning paths UI, in one place
 * PATH_COLORS     the few colours the search TOKENS do not have (done, off the path)
 * fillText        replaces {name} placeholders in a PATHS_TEXT string
 *
 * Colours come from TOKENS in ../site-search/searchConfig.js.
 */

export const PATHS_STORAGE = {
  progressKey: 'lmc-paths-v1', // localStorage
  cameFromKey: 'lmc-paths-came-from', // sessionStorage
  maxEvents: 200,
};

export const PATHS_SETTINGS = {
  runtimeBase: '/learning-paths', // public/learning-paths/<id>.json and index.json
  hubRoute: '/learning-paths',
  guideOpenWidth: 360,
  guideMiniWidth: 72,
  guideZIndex: 9990, // under the navbar (10000) and its panels
  navbarFallbackHeight: 60,
  mobileBarHeight: 64,
  mobileSheetHeight: '78%',
  pushFromWidth: 1440, // window width from which the open guide pushes the page; below it lies over the page
  dockVariable: '--lmc-path-dock', // set on <html>; the page wrapper pads by it
  floatVariable: '--lmc-path-float', // width the fixed buttons on the right shift by
  bottomVariable: '--lmc-path-bottom', // height of the phone bar; page and fixed buttons lift by it
  sheetZIndex: 100050, // phone sheet: over the floating buttons, under the search dialog (100100)
  timeFlushSeconds: 15,
};

/** Green for done / passed and the site amber for "off the path". Everything else comes from TOKENS. */
export const PATH_COLORS = {
  ok: '#15803d',
  okTint: '#ecfdf3',
  warn: '#b45309',
  warnTint: '#fff7ed',
  warnLine: '#fed7aa',
  wrong: '#dc2626',
  wrongTint: '#fef2f2',
  hereFrom: '#f7f8ff',
};

export const PATHS_TEXT = {
  feature: 'Learning path',
  featurePlural: 'Learning paths',
  youAreHere: 'You are here',
  yourPlace: 'Your place',
  stepOf: 'Step {n} of {total}',
  stepsDone: '{done} of {total} steps done',
  tasksDone: '{done} of {total} tasks done',
  backToStep: 'Back to step {n}',
  previousStep: 'Previous step',
  nextStep: 'Next step',
  lookAhead: 'Look ahead',
  yourJourney: 'Your journey',
  allSteps: 'All steps',
  upNext: 'Learning path · up next',
  overview: 'Overview',
  optional: '(optional)',
  viewing: 'Viewing',
  // main button, by task type
  openTool: 'Open the visualizer',
  startCheckpoint: 'Start the checkpoint',
  finishStep: 'Finish step {n}',
  finishPath: 'Finish the learning path',
  pathFinished: 'Learning path finished',
  // state banners
  reviewingTitle: 'Reviewing step {n}: {title}',
  reviewingBody: 'Looking back doesn\'t change your progress.',
  aheadTitle: 'Looking ahead at step {n}: {title}',
  aheadBody: 'Looking ahead doesn\'t change your progress.',
  reviewPageTitle: 'Short review',
  reviewPageBody: 'When you are done here, go back and try the checkpoint again.',
  offTitle: 'You left the learning path',
  offBody: 'This page isn\'t part of it. Your place is saved: step {n}, {title}.',
  offShort: 'Off the path',
  reviewingShort: 'Reviewing {n}',
  aheadShort: 'Looking ahead {n}',
  // step rows
  review: 'Review',
  goToStep: 'Go to this step',
  toolBack: 'Back to the lesson',
  collapse: 'Collapse',
  minimize: 'Minimize',
  barLine: '{feature} · {where}',
  backTo: 'Back to: {title}',
  expand: 'Open the learning path',
  allPaths: 'All learning paths',
  pathFinishedBody: 'You finished every step. Well done.',
  pausePath: 'Pause this learning path',
  pauseNote: 'Your progress is kept. Continue any time from Learning paths.',
  // your journey
  routeSoFar: 'Route so far',
  today: 'Today',
  statTime: 'time on path',
  statStreak: 'streak',
  statDay: '{n} day',
  statDays: '{n} days',
  statReview: 'review taken',
  statReviews: 'reviews taken',
  durationMinutes: '{m}m',
  durationHours: '{h}h',
  durationHoursMinutes: '{h}h {m}m',
  logStarted: 'Started the learning path',
  logStepStarted: 'Started step {n}',
  logStepFinished: 'Finished step {n}',
  logCheckpointPassed: 'Checkpoint {score} of {total} – passed',
  logCheckpointFailed: 'Checkpoint {score} of {total} – not passed',
  logReview: 'Took a short review',
  logAsked: 'Asked AI to explain a mistake',
  // core / extended
  trackLabel: 'Version of this path',
  trackCore: 'Core',
  trackExtended: 'Extended',
  trackCoreNote: '{n} steps · {time}',
  trackExtendedNote: '{n} steps · {time}',
  extendedTag: 'Extended',
  // hub and overview pages
  hubTitle: 'Learning paths',
  hubIntro: 'A learning path is an ordered route through the lessons of this site, with a few tasks and a short checkpoint at each step. Your progress is saved in this browser.',
  hubContinue: 'Continue at step {n}',
  hubStart: 'See the path',
  hubProgress: '{done} of {total} steps done',
  overviewFor: 'For',
  overviewLevel: 'Level',
  overviewTime: 'Time',
  overviewSteps: 'Steps',
  howDiffers: 'How this path differs',
  stepsHeading: 'The steps',
  youWillBeAbleTo: 'You\'ll be able to:',
  openLesson: 'Open the lesson',
  stepMinutes: '{m} min',
  stepDone: 'Done',
  dismiss: 'Close',
  // launcher and search dialog tab
  launcherLabel: 'Search, Ask AI and learning paths',
  launcherSearchTitle: 'Search the site by meaning',
  launcherPathTitle: 'Open or fold your learning path',
  launcherBrowseTitle: 'Browse learning paths',
  loadingList: 'Loading learning paths…',
  continueYourPath: 'Continue your learning path',
  yourPlaceLine: 'Your place: step {n} · {title}',
  continueLabel: 'Continue',
  noPathsMatch: 'No learning path matches.',
  tierFree: 'Free',
  tierPro: 'Pro',
  stepsCount: '{n} steps',
  aboutMinutes: 'about {m}m',
  aboutHours: 'about {h}h',
  aboutHoursMinutes: 'about {h}h {m}m',
  startThisPath: 'Start this learning path',
  continueAtStep: 'Continue at step {n}',
  tryFirstSteps: 'Try the first 2 steps free',
  seeOverview: 'See full overview',
  back: 'Back',
  // checkpoint
  checkpointQuestion: 'Checkpoint · question {n} of {total}',
  checkpointCorrect: 'Correct.',
  checkpointWrong: 'Not quite.',
  nextQuestion: 'Next question',
  seeResult: 'See result',
  notNow: 'Not now – back to the step',
  scoreLine: '{score} of {total} correct',
  passBody: 'Step {n} is complete. Next up: {title}.',
  passBodyLast: 'Step {n} is complete. That was the last step.',
  goToStepNumber: 'Go to step {n}',
  failBody: 'Almost. A short review usually fixes this, then you come back here.',
  takeReview: 'Take a short review',
  reviewMinutes: '{minutes} min',
  tryAgain: 'Try again',
  explainMistake: 'Explain my mistake',
  explainPrompt: 'In a checkpoint on "{step}" I was asked: {question} I chose "{chosen}", but the correct answer is "{correct}". Explain my mistake.',
  // on lesson pages
  markerLabel: 'Step {n}, task {task}: {label}',
  markerDone: 'Done',
  upNextStep: 'Step {n}: {title}',
  continueStep: 'Continue step {n}',
  lastStepKicker: 'Learning path · last step',
  lastStepTitle: 'This is the last step of {path}',
  reviewingStep: 'Reviewing step {n}',
  lookingAheadStep: 'Looking ahead at step {n}',
  yourPlaceIs: 'Your place is step {n}: {title}',
  // came from an overview page without an active path
  partOf: 'Part of {path} · step {n}',
  startThePath: 'Start the path',
  backToOverview: 'Back to overview',
  // runtime files missing (local development only)
  prepare: 'Open /learning-paths once to prepare the learning paths.',
  loading: 'Loading the learning path…',
};

/** fillText('Step {n} of {total}', { n: 4, total: 9 }) → 'Step 4 of 9' */
export function fillText(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (whole, name) => (values[name] !== undefined ? String(values[name]) : whole));
}
