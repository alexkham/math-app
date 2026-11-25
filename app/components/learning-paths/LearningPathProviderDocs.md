# LearningPathProvider

Context for the learning paths feature: which path is active, the visitor's progress, and every action on it. No UI.

Mounted once in `pages/_app.js` and once in `app/layout.js`, inside `<AssistantProvider>`. Read it with `useLearningPath()`; outside a provider the hook returns inert values instead of throwing.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | node | – | |
| `fullPageNavigation` | boolean | `false` | `true` in `app/layout.js`: the App Router cannot client-navigate into Pages Router routes, so links open with a full page load |

## Where the data comes from

- **Path data**: `/learning-paths/<id>.json`, fetched when a path becomes active and kept in memory for the page load. The registry in `app/api/db/learning-paths` is never imported here.
- **Progress**: `progressStore.js` (localStorage key `lmc-paths-v1`). Storage is read once after mount, so the server render and the first client render are identical (`ready` is `false` until then).
- **Current page**: `usePathname()` from `next/navigation`, which works under both routers.

## Context value

| Name | Meaning |
|---|---|
| `ready` | storage has been read |
| `activePathId`, `path`, `loading` | the active path; `path` is its runtime data or `null` |
| `filesMissing` | the runtime file returned 404 (local development before `/learning-paths` was opened once) |
| `progress` | stored progress of the active path |
| `doneSteps` | `{ stepId: isoDate }`, shared by all paths |
| `allProgress`, `pausedPathIds` | progress of every started path, for the hub, the overview and the dialog tab |
| `steps` | steps of the chosen track (extended steps only when chosen) |
| `currentIndex`, `currentStep`, `stepTasks`, `nextTask` | the visitor's place and its tasks |
| `viewingIndex`, `viewingStep` | the step whose page is open, `-1` / `null` when the page is not a step |
| `situation` | see below |
| `reviewPage` | set while the visitor is on the short review page taken after a failed checkpoint |
| `doneCount`, `isComplete` | |
| `guideMode` | `'open'` or `'mini'` (desktop; stored). Not chosen yet: open on wide windows, mini otherwise |
| `viewport` | `'mobile'` (below 768px), `'narrow'` (768–1439px), `'wide'` (1440px and up) |
| `sheetOpen` | phone only: the guide is open as a bottom sheet. Not stored; folds on every new page |
| `checkpointOpen` | the checkpoint of the current step is running |
| `invitation` | `{ pathId, pathTitle, stepId, stepNumber, route }` when the visitor opened this lesson from an overview page and has no active path |
| `pathContext` | `{ id, stepId, stepNumber, stepTitle, essence, outcome }` for Ask AI (later phase) |

### `situation`

| Value | The page is … | Guide shows |
|---|---|---|
| `current` | the current step's lesson | full "You are here" card |
| `tool` | the route of a task of the current step | full card + "Back to step N" link; no banner |
| `reviewing` | an earlier step, or the short review page | grey banner |
| `ahead` | a later step | grey banner |
| `overview` | `/learning-paths` or `/learning-paths/<id>` | no banner |
| `off` | anything else | amber banner, footer hidden |

Routes are compared by pathname only (no hash, no query, no trailing slash).

## Actions

| Action | What it does |
|---|---|
| `startPath(id, { navigate = true, track })` | makes the path active; `track` (`'core'` or `'extended'`) picks the version (pausing another active one), creates or restores its progress, goes to the visitor's place |
| `pausePath()` | no active path; progress is kept |
| `resumePath(id?, options)` | `startPath` for the given or the most recently visited paused path |
| `goToStep(index)` | opens a step's page; does not change progress |
| `returnToPlace()` | opens the current step's page at the anchor of the next reading task |
| `completeTask(stepId, taskId)` | ticks a task |
| `runNextTask()` | reading task: tick + scroll to the section; tool task: tick + open the tool; checkpoint task: open the checkpoint; no task left: `finishStep()` |
| `finishStep()` | marks the step done (for every path that contains it), moves to the next open step and opens its page |
| `recordCheckpoint(stepId, score, total)` | stores the attempt; ticks the checkpoint task on a pass; returns `true` on a pass |
| `takeReview(review)` | remembers the review page and opens it |
| `setTrack('core' \| 'extended')`, `setGuideMode('open' \| 'mini')`, `setSheetOpen(bool)` | |
| `openCheckpoint()`, `closeCheckpoint()` | |
| `logEvent(type, stepId, data)` | adds a line to the journey log |
| `dismissInvitation()` | hides the overview prompt and clears its note |
| `navigate(url)` | `navigateToUrl` with the right router |

## Behaviour to know

- **Time on path** counts one second per second while the tab is visible and the page is not `off`; it is written every 15 seconds and when the tab is hidden.
- **GA4** (`trackPath` in `site-search/assistantClient.js`): `path_start`, `path_step_finish`, `path_checkpoint`, `path_return`, `path_off`. `path_off` fires once each time the visitor leaves the path.
- **Other tabs**: a `storage` event reloads the progress.
- **Home page**: it runs under the App Router, so going to or from it reloads the page. Everything comes back from storage.
- The checkpoint closes when the visitor leaves the current step's lesson and tool pages.
