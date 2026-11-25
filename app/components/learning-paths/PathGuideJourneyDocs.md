# PathGuideJourney

The "Your journey" view of the docked guide. `PathGuide` shows it in place of the banner, the "You are here" card and the steps list when the visitor clicks **Your journey** (top right of "All steps"). The header and the Previous / Next footer stay. A new page always shows the normal guide again.

## Props

| Prop | Type | Notes |
|---|---|---|
| `onBack` | function | called by the **Back** link at the top |

## Content

1. **Three numbers**
   - time on path – `progress.secondsOnPath`, shown as "47m" or "1h 5m";
   - streak – days in a row with a visit, ending today or yesterday (`progress.days`);
   - reviews taken – number of `review` events.
2. **Route so far** – chips in the order things happened: every step that was started, a navy chip for each short review (followed by the step it belongs to), and the last chip filled.
3. **Log, grouped by day** – newest day first ("Today", then "Sun, Nov 22"), oldest line first inside a day, each with its time.

| Event | Line |
|---|---|
| `start` | Started the learning path |
| `step-start` | Started step N (not for the first step, which "Started the learning path" already covers) |
| `finish-step` | Finished step N |
| `checkpoint` | Checkpoint 1 of 2 – not passed / Checkpoint 2 of 2 – passed |
| `review` | Took a short review |
| `ask` | Asked AI to explain a mistake |
| `task` | not shown, to keep the log short |

## Data

Everything comes from the active path's stored progress; the event list is capped at the last 200 (`PATHS_STORAGE.maxEvents`), so the route and the log of a very long history start in the middle.

`formatDuration(seconds)`, `dayStreak(days, now)` and `buildRoute(events, titleOf)` are exported and have no side effects.
