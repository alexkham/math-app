# PathUpNextCard

The learning path card at the end of a lesson page. No props; reads `useLearningPath()`. Rendered in `pages/_app.js` between the page and the footer, so it needs nothing from the page's own markup.

| Page | Card |
|---|---|
| Current step, tasks left | "Learning path · up next", "Step 5: Independence", that step's `essence`, outlined **Continue step 4** (runs the next task) |
| Current step, all tasks done | same, with filled **Finish step 4** (last step: **Finish the learning path**) |
| Another step of the path | "Reviewing step 2" / "Looking ahead at step 5", "Your place is step 4: …", **Back to step 4** |
| The short review page | "Short review", "Your place is step 4: …", **Back to step 4** |
| Tool page, page outside the path, no active path | nothing |

## Width

Lesson pages keep a fixed contents list on the left, so a card centred in the window would sit partly under it. The card lines up with the column that most of the page's `section[id]` elements share, and is measured again when the window or the guide changes size. On a page without such sections, and below 768px, it is centred with a maximum width of 820px.
