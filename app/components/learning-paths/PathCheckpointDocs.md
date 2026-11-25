# PathCheckpoint

The short quiz of a step. No props; reads `useLearningPath()` and `useSiteSearch()`. `PathGuideHere` shows it in place of the "You are here" card while `checkpointOpen` is true, on the current step's lesson page or one of its tool pages.

## Flow

1. **Question**: "Checkpoint · question 1 of 2", the prompt, options A–D. "Not now – back to the step" cancels.
2. **After a pick**: the right option turns green, a wrong pick red, and "Correct." / "Not quite." with the question's `explain` appears. Then **Next question** or **See result**.
3. **Result**
   - **Pass** (score ≥ `passScore`): green, "2 of 2 correct". The checkpoint task is ticked. **Go to step N+1** finishes the step (last step: **Finish the learning path**).
   - **Fail**: amber, with
     - **Take a short review** – opens `checkpoint.onFail.review` (route + anchor) and logs it; the guide shows that page with a grey banner and "Back to step N";
     - **Try again** – restarts the questions;
     - **Explain my mistake** – opens Ask AI with the first missed question, the chosen answer and the right answer as the question (`openAssistant(text, 'path')`), and logs an `ask` event.

Every finished run is stored with `recordCheckpoint(stepId, score, total)`.

## Data

`step.checkpoint` in the path file: `passScore`, `questions[] { id, prompt, options[2–4], answer, explain }`, `onFail.review { title, route, anchor, minutes }`. Prompts, options and explanations go through `processContent`, so `$…$` math works. Keep each formula short: one long formula cannot wrap in the 360px guide.

The answers are part of the path's runtime file. That is accepted for free paths; there is no protection against looking them up.
