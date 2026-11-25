# PathGuideSteps

The "All steps" list of the docked guide. No props; reads `useLearningPath()`. Used by `PathGuide`.

One line per step:

- **Dot**: filled with a tick when done, a brand ring on the current step, a grey number otherwise. A dot with an outer ring marks the step whose page is open.
- **Title**; optional steps add "(optional)".
- **Tag**: "You are here" on the current step, "Viewing" on a viewed step that is not the current one.

Clicking a row opens a small detail under it (one at a time; it closes on a new page) with the step's `essence` and one button:

| Step | Button | Action |
|---|---|---|
| done or earlier | **Review** | `goToStep(index)` |
| later | **Look ahead** | `goToStep(index)` |
| current | **Go to this step** | `returnToPlace()` |

These buttons are outlined, never filled, so the guide keeps one filled button at a time. Minutes and meanings are not shown on every row, only in the opened detail.

Steps of the extended track are not listed unless the visitor chose it (`setTrack`).
