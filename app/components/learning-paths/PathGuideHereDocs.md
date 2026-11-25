# PathGuideHere

The "You are here" card of the docked guide. No props; reads `useLearningPath()`. Used by `PathGuide`.

## What it shows

| Page | Card |
|---|---|
| The current step's lesson, or one of its tool pages | kicker "You are here", step number and title, "Step 4 of 9 · 1 of 3 tasks done", the step's `essence`, the task list, **one** filled main button |
| Any other page | kicker "Your place", dimmed, number + title + counts only. The banner above carries the only button |
| While the checkpoint runs | `PathCheckpoint` instead of the card |

Tasks: done = ticked and struck through, next = bold.

## Main button

Its label is the next task:

| Next task | Label | Action (`runNextTask`) |
|---|---|---|
| `read` | the task's `label` | scrolls to the section, ticks the task |
| `tool` | the label with "Try" turned into "Open" ("Open the Venn diagram tool"); otherwise "Open the visualizer" | ticks the task, opens the tool page |
| `checkpoint` | "Start the checkpoint" | opens the checkpoint |
| none left | "Finish step 4" (last open step: "Finish the learning path") | finishes the step |

A task may carry its own `action` text in the path data; it then replaces the label above.

On a tool page a **Back to step N** link sits under the main button. When the whole path is finished the button is replaced by a green "Learning path finished" line.

`mainActionLabel(task)` is exported for reuse.
