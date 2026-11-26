# Animation System Audit — 2026-11-26

Audit of the math animation systems in `math-app` (LearnMathClass.com), measured against one goal: **producing math lesson videos with animated writing, step by step, in a repeatable way that an LLM can help automate.**

This file is a brief for an implementing agent. Read it fully before changing code. Then read the two docs it points to.

Audited commit: `125f34bc` ("graph studio", 2026-11-25). Nothing was changed during the audit.

**Status update, 2026-11-26 (later the same day).** The file was brought in line with the folder as it is now. What changed since the audit, all uncommitted:

- Every file lost the version in its name (`MathAnimation_v2.jsx` is now `MathAnimation.jsx`, and so on). The old scenes file without steps was removed. Alex's rule: no versions in file names in the code base. Section 4 and the tasks were rewritten to match.
- Real math in the canvas was built (Task 7): object types `formula` and `formulaMorph`, named parts, writing stroke by stroke, rotation, morphing.
- Video captions draw math written between `$` signs.
- A second Short was rendered (`derivative-definition`).
- `calculusnotes` got its own copy of the engine.

Tasks are marked **DONE**, **PARTLY DONE** or left as they were (open).

---

## 1. Background: decisions already made

These come from the discussion that led to this audit. Do not reopen them unless a task says so.

- **No video-generation AI models** (Sora, Veo, Runway and similar). They cannot keep equations and symbols exact.
- **Code-to-video is the chosen path.** An animation is code or data; rendering it is deterministic. An LLM writes the scene; the engine renders it.
- **Own engine, not Manim.** The site already has a JavaScript engine that runs in the browser and matches the site's look.
- **No fine-tuning yet.** Current LLMs already write this kind of animation code from good docs and examples. The existing scenes and proofs are the example set. Fine-tuning is only worth it later, if prompting with docs fails on the house style.
- **Training data, if ever needed, comes from our own scenes.** Every scene we write is a (description → scene code → video) example we own outright. Khan Academy videos are not a source (CC BY-NC-SA, partner videos excluded, non-commercial only).
- **Outside tools seen and not chosen:** AnimG, CurvG, TMA.live (prompt → Manim video services), TheoremExplainAgent (research system: planner agent + Manim coding agent). Useful as reference. TheoremExplainAgent's main failure types are the same risks we face: invented API functions, broken LaTeX, and layout overlap.

---

## 2. What exists

### 2.1 MathAnimation — `app/components/math-animation/`

Canvas engine for animated math, written as data. About 3,100 lines. React, inline styles, one `<canvas>`. One runtime dependency, `mathjax-full` 3.2.2, used only by the formula file and loaded in the browser when the first formula is drawn.

Read first: `MathAnimation.md` in this folder. It is the full reference.

| File | Role |
|---|---|
| `MathAnimation.jsx` | Engine + plain player. Exports `renderFrame(ctx, scene, theme, t, W, H)`, `evalParams(scene, t, ease)`, and `registerObjectType` / `onRedrawRequest` so another file can add an object type |
| `MathAnimationFrame.jsx` | Card around the player: step explanations, step buttons, segmented progress bar |
| `mathAnimationThemes.js` | Themes: `sky` (default), `ice`, `azure`, `paper`, `blueprint`, `slate` |
| `mathAnimationScenes.js` | Scene factories with steps: `matrixMultiplyScene`, `linearTransformScene`, `derivativeScene`, `riemannScene`. Layout helpers |
| `mathAnimationScenesCombinatorics.js` | `permutationsScene`, `combinationsScene` |
| `mathAnimationFormula.js` | Object types `formula` and `formulaMorph`: LaTeX drawn as real math through MathJax. Named parts, writing, rotation, morphing. Exports `formulaSize`, `formulaPart`, `formulaPartNames`, `drawFormulaAt`, `whenFormulasIdle` |
| `mathAnimationScenesFormula.js` | `derivationScene` (line by line, parts travel between lines, optional writing), `morphScene` (one expression turning into the next), five ready scenes in `formulaScenes` |
| `mathAnimationVideoFrame.js` | `createVideo({ scene, title, ... })` → `{ totalMs, drawFrame(ctx, ms) }`. Draws one 1080×1920 Short frame. Captions draw math between `$` signs |

How a scene works:

- One clock from 0 to 1 over `duration` ms.
- `params` hold named values. `tracks` move one param between `start` and `end` on the clock, with easing.
- `objects` are redrawn every frame from the params. 17 object types: `baseGrid`, `grid`, `axes`, `vector`, `curve`, `line`, `polygon`, `point`, `rects`, `area`, `label`, `readout`, `token`, `chip`, `bracket`, and from the formula file `formula`, `formulaMorph`.
- `steps: [{ at, title, text }]` are the explanations. The frame picks the current step from the same clock, so picture and text cannot drift.
- Sequences use one counter param animated 0 → n; item k reads `clamp(p.q - k, 0, 1)`.

Formulas (built after the audit, see `MathAnimation.md`, "Formulas"):

- `{ type: 'formula', tex, at, size, color, ... }` draws LaTeX as real math: fractions, roots, exponents, integrals, limits.
- A piece marked `\part{name}{...}` in the LaTeX can be moved, scaled, rotated, faded and coloured on its own.
- `write: 0..1` writes the formula symbol by symbol: each outline is traced, then filled.
- `formulaMorph` turns one formula into another: shared symbols slide to their new places, the rest fade.
- MathJax runs in the browser, not at build time. A formula can appear a moment after the rest on first load; the video export waits for it.

Video export:

- `createVideo` draws frames: site name, title, enlarged animation, current step as a caption. Keeps out of YouTube's covered areas (bottom 300px, right 140px). Math between `$` signs in a caption is drawn as math.
- Preview page `pages/test73/index.jsx` holds a `SHORTS` list of 10 entries. **It is gitignored.** It exists only on Alex's machine.
- Export script `export-short.cjs` lives **outside the repo**, in OneDrive: `my sites/learnmathclass/manim engine/video/`. It uses Playwright to ask the page for every frame at exact times, then joins them with Playwright's bundled ffmpeg.
- Output is WebM (VP8) only. No sound.

State:

- 11 scenes total: the 6 from the audit plus 5 formula scenes (`derivativeFromDefinition`, `definiteIntegral`, `definiteIntegralWritten`, `expandSquare`, `powerRule`).
- 2 Shorts rendered: `matrix-times-vector` (16.5 s, 2.0 MB) and `derivative-definition` (20.7 s, 2.2 MB, formulas with travelling parts and math captions). The other 8 entries are not rendered to a file. Single frames of `definite-integral`, `expand-square`, `integral-written` and `power-rule` were looked at; `matrix-product`, `derivative`, `riemann-sum`, `permutations` were not.
- **Not on any live page.** Demo pages `/test20`, `/test21`, `/test73` (video preview), `/test74` (formulas) are gitignored.
- Copies live on `linearalgebranotes` and `calculusnotes` (`components/math-animation/` on both) with those sites' fonts and colours. They have the engine, the frame and the first 6 scenes only: no formulas, no video export.
- All of the work after the audit is uncommitted, on all three sites.

### 2.2 Proof Player — `app/components/geometry/proof-player/`

Step-by-step geometric proofs on a draggable SVG canvas. About 11,800 lines, 88 proof files.

Read first: `ProofPlayerDocs.md` in that folder.

- `engine/` — `math.js` (geometry helpers), `composites.js` (triangle/quad/polygon → primitives), `resolver.js` (point types, resolve, drag rules).
- `render/` — SVG primitives, annotations (ticks, right angles, parallel arrows), type registry.
- `player/` — `ProofCanvas.jsx` (scene + model → `<svg>`, interactive or static), `ProofPlayer.jsx` (controls, step log), `useProofModel.js` (live model, drag, validity guard).
- `buildScenes.js` — proof → `[{ phase, title, formula, canvas: { show, hl } }]`.
- `proofDiagrams.js` — static SVG stills through `renderToStaticMarkup`.
- `proofs/*.js` — one proof per file, plain data: `model` (points, params, composites, objects), `steps` (`phase`, `just`, `title`, `formula` as HTML, `show`, `hl`).

State:

- **Live on the site** through `pages/geometry/visual-tools/[view].jsx` and `visual-tools-registry.json`.
- Interactive: points can be dragged; `isValid` guards bad shapes.
- Steps are **discrete**: each step switches which objects are shown and highlighted. There is no motion between steps.
- **No video export.**

### 2.3 Other animation code (not part of this brief)

- `app/components/animations/DerivativeAnimation.jsx` — one standalone component.
- Many one-off animated tools across `app/components/` (trigonometry, probability, linear algebra, combinatorics). Each has its own code. Not reusable as a system.
- `ToolDemoPlayer` — animated how-to demos for visual-tool pages (UI walkthroughs, not math animation).
- `manim_math` repo (private, last push Jan 2025) and the OneDrive "manim engine" folder — earlier Manim work. Not used by the site.

---

## 3. Gap analysis

| Capability | MathAnimation | Proof Player |
|---|---|---|
| Declarative scene format | Yes (JS objects with functions) | Yes (plain data) |
| Step explanations in sync | Yes | Yes |
| Smooth motion between states | Yes | **No** (discrete steps) |
| Write-on effect for curves/lines | Partly (`curve.progress`, `axes.progress`) | No |
| Typing / write-on effect for text | Partly: formulas can be written stroke by stroke (`write`). Plain `label` / `token` text still cannot | **No** |
| LaTeX / fractions / roots / exponents in the picture | Yes (`formula` object) | Partly (Unicode symbols; HTML in `formula` outside the canvas) |
| Animating a piece of a formula on its own | Yes (named parts) | No |
| One formula morphing into another | Yes (`formulaMorph`; symbols slide or fade, outlines are not bent) | No |
| Math in video captions | Yes | — |
| Video export | Yes, Shorts only, WebM only | **No** |
| Landscape (16:9) lesson video | **No** | **No** |
| Narration / audio | **No** | **No** |
| Multi-scene lesson (scene list → one video) | **No** | **No** |
| Validation of scene data | **No** (`at` vs track `start` unchecked) | Partly (`isValid` for drags) |
| Docs good enough to prompt an LLM | Yes | Yes |
| Export tooling inside the repo | **No** (script in OneDrive, preview page gitignored) | — |
| Used on live pages | **No** | Yes |
| Example count | 11 scenes | 88 proofs |

Code health issues found:

1. `MathAnimationFrame.jsx` has **its own copy of the player loop**. Fixes to one do not reach the other.
2. `linearalgebranotes` and `calculusnotes` each have **another copy of the engine**. They have already drifted: neither has the formula file or the video frame.
3. Scenes contain functions, so they cannot be stored or validated as JSON.
4. Layouts built from `token` objects (matrix scenes, listings) use **estimated** text widths (`charWidth` table), not measured ones. `formula` objects are measured (`formulaSize`, `formulaPart`).
5. Nothing checks that each step's `at` matches the `start` of the tracks it describes.
6. The video pipeline depends on files that are not in the repo.
7. Formulas were checked in Chromium only. They rely on drawing an SVG picture onto the canvas and on `Path2D`; Firefox and Safari were not tried.
8. `mathjax-full` 3.2.2 is marked deprecated by its authors in favour of version 4. It installs and works.

---

## 4. Rules for the implementing agent

Follow these on every task.

- **No versions in file names.** Alex's rule, 2026-11-26: files in the code base carry their plain name (`MathAnimation.jsx`), never `_v1`, `_v2`, `V2`. A change is made in the file itself. The earlier rule in this audit (copy to the next version and keep the old one) is withdrawn. Where a task needs the old behaviour to stay available beside a new one, the new file gets its own plain name, agreed with Alex.
- **No Tailwind.** Inline styles, matching the existing files.
- **No new runtime dependency** in the browser bundle unless the task names it. Dev-only tools (Playwright, ffmpeg, TTS clients) are fine in scripts. One exists already: `mathjax-full`, added for formulas on Alex's go-ahead and loaded only when a formula is drawn.
- Keep the engine **pure and deterministic**: `renderFrame(ctx, scene, theme, t, W, H)` must give the same pixels for the same `t`. Video export depends on this. One exception to know: a formula is not drawn until MathJax and its picture have loaded, so the export waits (`whenFormulasIdle`) and draws the frame again.
- Use theme colour keys (`primary`, `accent`, `ghost`, `axis`, `text`), never fixed colours, inside scenes.
- Update `MathAnimation.md` (and `ProofPlayerDocs.md` where relevant) in the same commit as the code. Update the "Last updated" date and the "Checked and not checked" section honestly.
- In JSX text outside string literals, escape `'` and `"` as `&apos;` and `&quot;`.
- One functional unit per file. Do not mix unrelated components in one file.
- Run lint. For anything touching pages, run a production build (`next build`); this has never been checked for MathAnimation.
- Test pages under `pages/testNN/` are gitignored by convention. Any page or script the pipeline **needs** must be committed somewhere tracked (see Task 1).

---

## 5. Tasks

Ordered by value and by dependency. Each task lists what to do and how to know it is done.

### Phase A — Make what exists solid

#### Task 1. Bring the video pipeline into the repo

Why: the export script and preview page live only on one machine. Nothing else can be built on them.

Do:
- Create `scripts/video/` (or another tracked folder; check `.gitignore` first).
- Add the export script there. It is `export-short.cjs` in OneDrive, `my sites/learnmathclass/manim engine/video/`, on Alex's machine; copy that one, **do not rewrite it from guesses.** If it cannot be reached, write a new one with the same behaviour (described in `MathAnimation.md`, "Video export").
- Add a tracked render page, for example `pages/dev/video-render.jsx`, that only works in development (return 404 when `process.env.NODE_ENV === 'production'`). It exposes `window.__video = { list, load(id), totalMs, drawFrame(ms) }` for the script. The current page (`pages/test73/index.jsx`) exposes `window.__mathShort = { id, totalMs, ready, frame(ms, quality) }`; `frame` waits for formulas before returning the picture, and the new page must do the same.
- Move the `SHORTS` list to a tracked data file: `app/components/math-animation/video/shortsList.js`.
- Add an npm script, e.g. `"video:short": "node scripts/video/export-short.cjs"`.

Done when: a fresh clone can render `matrix-times-vector` with one command, and the output matches the existing 16.5 s file in length.

#### Task 2. Render and check the listed Shorts — PARTLY DONE

Status: 2 of 10 are rendered (`matrix-times-vector`, `derivative-definition`).

Do: render the other 8: `matrix-product`, `derivative`, `riemann-sum`, `permutations`, `definite-integral`, `expand-square`, `integral-written`, `power-rule`. Save 5 stills each (`--stills`). Look at every still.

Check: no text in the bottom 300px or right 140px; nothing clipped; captions fit in 4 lines; step captions match the picture.

Done when: all 10 Shorts render, and problems found are either fixed or listed in `MathAnimation.md`.

#### Task 3. Remove the duplicated player loop

Do: move the loop into one shared clock hook (e.g. `useAnimationClock.js`: play, pause, seek, loop, reduced-motion, redraw on request) and make both `MathAnimation.jsx` and `MathAnimationFrame.jsx` use it. The change is made in the two files themselves.

Done when: both components import the same hook; `/test20`, `/test21` and `/test74` behaviours (listed in "Checked" in the doc) still pass.

#### Task 4. Scene validator

Do: add `validateScene(scene)` in `mathAnimationValidate.js`. It returns a list of problems, never throws. Check at least:
- `duration` > 0; `steps[0].at === 0`; `at` values increasing and within [0, 1].
- Every track's `param` exists in `params`; `start < end`; both in [0, 1].
- Each step's `at` equals the `start` of at least one track (warn, not error).
- Every object `type` is known to the engine, including `formula` and `formulaMorph`.
- For formulas: the LaTeX is readable by MathJax; every name in `parts` is marked with `\part{name}` in the `tex`.
- Colour values are theme keys or valid CSS colours.
- Render 20 evenly spaced frames on an offscreen canvas; catch exceptions; flag NaN coordinates.

Add a Node script that runs the validator on every exported scene (`scenes`, `combinatoricsScenes`, `formulaScenes`). Use `canvas` (npm) or `@napi-rs/canvas` as a dev dependency for the offscreen render. Formula scenes measure their parts in a browser page, so their render check has to run in a browser (Playwright), not in plain Node.

Done when: all 11 scenes pass, and a deliberately broken scene shows clear messages.

#### Task 5. Put MathAnimation on live pages

Do: pick 2–3 existing lesson or visual-tool pages where a scene fits (matrix × vector, derivative as limit of secants, Riemann sums). Use `MathAnimationFrame` with the site's `processContent` as `renderText` and the site palette through `ui`. Load only on the client if needed (`next/dynamic`, `ssr: false`).

Done when: pages build in production, the animation plays on mobile width (375px), and Lighthouse shows no layout shift from the canvas.

### Phase B — Writing effects

#### Task 6. Typing / write-on text — PARTLY DONE

Status: writing exists for formulas only (`write` on the `formula` object, built with Task 7). Nothing below is built yet.

Do (in `MathAnimation.jsx`):
- Add `reveal` to `label`, `token` and `readout`: a number 0–1 or a function of params. `0` shows nothing, `1` shows all.
- Mode `type`: show the first `round(reveal * length)` characters; optional caret.
- Mode `wipe`: clip the text with a rectangle growing left to right (smoother for formulas).
- Add `progress` to `line`, `polygon` (perimeter), `vector` (shaft then head), and `bracket`, using `setLineDash` / dash offset or path length.

Done when: a demo scene types a sentence, wipes a formula in, and draws a triangle edge by edge, all driven by tracks.

#### Task 7. LaTeX in the canvas — DONE, built differently

Goal: fractions, roots, exponents, matrices inside animations, with write-on.

What was built (`mathAnimationFormula.js`, `mathAnimationScenesFormula.js`; reference in `MathAnimation.md`, "Formulas"):

| Planned below | Built |
|---|---|
| TeX → SVG at build time, stored as a JSON map | MathJax runs in the browser, loaded on first use. Nothing is generated or stored. `mathjax-full` is a runtime dependency |
| Object type `tex` with `key` | Object type `formula` with the LaTeX string itself in `tex` |
| Draw with `Path2D` per glyph | A finished formula is drawn as a picture made from the SVG. `Path2D` per glyph is used while writing and for morphing |
| `reveal` modes `fade`, `wipe`, `stroke` | `opacity` (fade) and `write` (stroke outlines, then fill). No wipe |
| Addressing parts by glyph index ranges | Named parts: `\part{name}{...}` in the LaTeX, with `shift`, `scale`, `rotate`, `opacity`, `color` per part |
| — | Extra: `formulaMorph` (one formula into another), `derivationScene` (parts travel between lines), `morphScene` |

Left open from the "Done when" line: the stroke effect was looked at in one size and in the `sky` theme; formulas in general were looked at in `sky`, `paper` and `blueprint`, not in all 6 themes; there is no validator yet (Task 4). Matrices in LaTeX (`pmatrix`) were not tried.

Decision still open for Alex: keep MathJax in the browser, or move to the build-time plan below (smaller bundle, no wait on first load, but every formula must be known in advance).

Original plan, kept for reference:

Approach:
- Render TeX to SVG **at build time or in a dev script**, not in the browser bundle, using MathJax (`mathjax-full`, SVG output, `fontCache: 'none'`). Output is SVG paths.
- Store results as a generated JSON map `{ key: { width, height, depth, paths: [{ d, transform }] } }` in `math-animation/tex/`.
- New object type `tex`: `at`, `key` (or `src` + build step), `size`, `align`, `color`, `reveal`.
- Draw with `new Path2D(d)` per glyph.
- `reveal` modes: `fade`, `wipe` (clip), `stroke` (stroke glyph outlines with dash offset, then fill — the "handwriting" look, similar to Manim's `Write`).
- Add a sub-element addressing scheme if possible (e.g. by glyph index ranges) so steps can highlight or move parts of a formula.

Alternative if MathJax is too heavy for the dev script: KaTeX HTML is not usable on canvas; do not use it for this.

Done when: a scene writes `\frac{d}{dx}x^2 = 2x` with the stroke effect, at three sizes, in all 6 themes, and the validator knows the `tex` type.

### Phase C — Lesson videos

#### Task 8. Landscape layout

Do: in `mathAnimationVideoFrame.js`, add a `format` option: `short` (1080×1920, current) and `lesson` (1920×1080). In `lesson`: animation large on the left or centre, step title and text on the right or bottom, progress bar, no YouTube-overlay margins.

Done when: the same scene exports in both formats without code changes to the scene.

#### Task 9. Multi-scene lessons

Do: a lesson file format, e.g. `lessons/<id>.js`:

```js
export default {
  id: 'derivative-intro',
  title: 'What is a derivative?',
  format: 'lesson',
  theme: 'sky',
  parts: [
    { scene: derivativeScene({ a: 1 }), title: 'Secant lines' },
    { scene: texScene({ ... }), title: 'The limit' },
  ],
  transition: { type: 'fade', ms: 400 },
}
```

`createLessonVideo(lesson)` returns `{ totalMs, drawFrame(ctx, ms) }` by placing parts on one timeline. The render page and script accept lessons as well as Shorts.

Done when: a 3-part lesson exports as one file with transitions and correct captions.

#### Task 10. Narration

Do:
- Each step gets an optional `say` field (defaults to `text` with HTML/markup stripped).
- A script `scripts/video/narrate.cjs` sends each step's `say` to a TTS service and saves `audio/<lesson>/<part>-<step>.mp3`, plus a manifest with durations. **Ask Alex which TTS service and voice before choosing.** Options to offer: OpenAI TTS, ElevenLabs, Google Cloud TTS, Azure, or local Piper.
- Timing: the step's length on the timeline becomes `max(animation length of that step, audio length + padding)`. Implement by **retiming**: map scene clock segments `[at_i, at_{i+1}]` onto real time so each segment lasts as long as its audio. Tracks keep their relative timing inside a step.
- Mux audio with ffmpeg after frames are rendered.

Done when: one lesson exports with voice, every step's caption appears as its audio starts, and no step cuts off its audio.

#### Task 11. MP4 output

Do: detect a system ffmpeg (`ffmpeg -version`); if present, write H.264 MP4 (`-c:v libx264 -pix_fmt yuv420p -preset veryfast -crf 20`, AAC audio). Fall back to WebM with a clear message.

Done when: MP4 plays in a browser, on a phone, and uploads to YouTube.

### Phase D — Proof Player as video

#### Task 12. Smooth step transitions in Proof Player

Proofs switch states instantly. For video they need motion.

Do: in a new canvas file beside `ProofCanvas.jsx` (keep the old one; plain name without a version, agreed with Alex), add a transition between step k and k+1:
- Objects entering `show`: fade in, and segments/circles draw on (stroke dash).
- Objects leaving: fade out.
- `hl` changes: colour/width tween.
- Duration from a prop (default ~600 ms).

The interactive page keeps working with the old canvas until Alex approves the new one.

#### Task 13. Proof → video export

Do: `proofVideo.js` with `createProofVideo({ proofKey, format, ... })` → `{ totalMs, drawFrame(ctx, ms) }`.
- Render the new canvas from Task 12 to an SVG string per frame (`renderToStaticMarkup`), draw it on canvas (`Image` from SVG blob in the browser render page), or render the scene directly in the render page DOM and let Playwright screenshot it. Pick the simpler one that is frame-exact.
- Step `title` + `formula` as captions (HTML → plain text, or render HTML into the frame).
- Use the current model's default point positions; optionally a short "drag" sweep at the end showing the result holds for other shapes (animate a `drag: true` point along a path while `isValid` is true).

Done when: 5 proofs export as Shorts and 5 as lesson videos; captions match steps; nothing clips.

Then: batch-export all 88. Keep a log of failures.

### Phase E — LLM generation

#### Task 14. Generation prompt pack

Do: a folder `math-animation/generation/` with:
- `SYSTEM_PROMPT.md` — engine reference condensed from `MathAnimation.md`: scene shape, all object types and props, easing, step rules, theme keys, layout helpers, limits, and the rules in section 4.
- `examples/` — 6–10 complete scene factories with a one-paragraph description each. Start with the 11 existing scenes (6 picture scenes, 5 formula scenes).
- `PROOF_PROMPT.md` — same for Proof Player, with 8–10 example proofs of different kinds (triangle, circle, parallel lines, congruence, similarity).

Done when: a fresh model, given only this folder and a topic, writes a scene that passes the validator on the first or second try for 4 of 5 test topics.

#### Task 15. Generate → validate → render → review loop

Do: a script `scripts/video/generate.cjs`:
1. Input: topic + short description.
2. Call the LLM API with the prompt pack. Output: a scene factory file in `scenes/generated/` (never overwrite existing files; a new attempt gets its own plain name, no version suffix).
3. Run the validator. On failure, send errors back to the model and retry, max 3 times.
4. Render 5 stills and send them back to a vision-capable model with: "Check for overlapping text, clipped objects, unreadable sizes, and math errors." Retry with its notes, max 2 times.
5. Write a review report next to the scene. **A human approves before anything goes live.**

Done when: the loop produces 10 approved scenes from 10 topics, and the report lists the error types seen.

#### Task 16. Keep a dataset as you go

Do: every approved scene is saved as one record: `{ topic, description, sceneCode, steps, stills, videoPath, approvedAt, model, retries }` in `generation/dataset/` (or JSONL). This is the future fine-tuning set if ever needed. No action beyond saving.

### Phase F — Cross-site

#### Task 17. One engine, three sites

Status: both sites have a hand-made copy (engine, frame, themes, first 6 scenes, docs), with plain file names since 2026-11-26. Neither has formulas or video export.

Do: decide with Alex how `linearalgebranotes` and `calculusnotes` should get engine updates. Options:
- A small shared package (private npm or git submodule) with the engine, themes, validator, and video frames; each site keeps its own theme defaults.
- Or a sync script that copies the files and reports diffs.

Do not change other repos without explicit approval.

---

## 6. Alternative directions

Present these to Alex at the decision points marked. Do not switch on your own.

| Option | Gains | Costs | When to choose |
|---|---|---|---|
| **A. Keep own engine (default)** | Full control, site look, runs in browser. LaTeX is built (Task 7) | Build audio, landscape, lessons, MP4 yourself (Tasks 8–11) | Videos mostly short, site integration matters most |
| **B. Wrap the engine in Remotion** | Audio tracks, timeline, MP4 export, React-based, can render on server/cloud. `renderFrame` runs inside a Remotion composition on a canvas | New tool to learn; Remotion has a company licence for some commercial use (check current terms) | Long lessons with voice become the main product. Decide **before Task 9** |
| **C. Motion Canvas** | Built-in LaTeX, editor for syncing voice and animation | Full rewrite of scenes in its API; separate from the site | Video quality matters more than site reuse |
| **D. Return to Manim** (existing `manim_math` repo) | Bends one symbol into another (our morph only slides or fades), large community, LLMs know its API well | Python, separate from the site, scenes not reusable on pages; double work | Only for flagship long-form videos |
| **E. Prompt-to-video services** (AnimG, CurvG) | Fastest start | Not your style, no control, vendor lock-in | Quick tests only |
| **F. Interactive first, video second** | Plays to the site's real edge (interactive tools, 88 live proofs) | Fewer videos | Video's main job is bringing traffic (Shorts → tool pages) |

Recommended order: Phase A → Phase D (Proof Player videos, biggest quick win: 88 proofs already written) → rest of Phase B (Task 6) → Phase C → Phase E. Revisit option B before starting Task 9.

---

## 7. Open questions for Alex

Ask these when the related task starts.

1. Answered: `export-short.cjs` (OneDrive) and `pages/test73/index.jsx` both exist on Alex's machine. Left to decide: the tracked folder they move to. (Task 1)
2. Main video target: Shorts for traffic, full lessons, or both? (Tasks 8–10, option B/F)
3. Which TTS service and voice? Any budget limit? (Task 10)
4. Which LLM API for generation? (Task 15)
5. Should video files live in the repo, in Git LFS, or outside (cloud storage)? (Tasks 2, 13)
6. Which live pages should get MathAnimation first? (Task 5)
7. Shared package or sync script for linearalgebranotes and calculusnotes? (Task 17)
8. Formulas: keep MathJax in the browser, or move to build time? (Task 7)
9. Should formulas and video export go to linearalgebranotes and calculusnotes too? (Task 17)

---

## 8. Not verified

In the audit itself:

- The engine was read, not run. No video was rendered during the audit.
- The OneDrive export script and the gitignored test pages were not seen.
- Production build with MathAnimation was not run (also not run before, per the doc).
- The 88 proofs were counted, not each opened.
- Licence terms of Remotion and of TTS services must be checked at the time of choosing.

Checked since, by the session that did the work (headless Chromium, dev server):

- `/test20` and `/test21`: 21 of 21 animations play, no console errors, after the formula work and after the rename.
- `/test74`: derivations with travelling parts, a plot with formula labels, parts animated on their own, a morph chain, lines written out, a part growing while it travels, a part turning. Frames were looked at.
- `derivative-definition` exported twice as a file; frames taken from the same page were looked at, the file itself was not opened.
- Lint on the folder is clean on math-app; 0 errors and 4 known warnings on the other two sites.

Still not checked anywhere:

- A production build, on any of the three sites.
- Any browser other than Chromium.
- Dragging the progress bar and the keyboard arrows.
- Phone width for the formula demos.
