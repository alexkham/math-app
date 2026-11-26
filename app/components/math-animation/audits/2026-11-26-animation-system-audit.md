# Animation System Audit — 2026-11-26

Audit of the math animation systems in `math-app` (LearnMathClass.com), measured against one goal: **producing math lesson videos with animated writing, step by step, in a repeatable way that an LLM can help automate.**

This file is a brief for an implementing agent. Read it fully before changing code. Then read the two docs it points to.

Audited commit: `125f34bc` ("graph studio", 2026-11-25). Nothing was changed during the audit.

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

Canvas engine for animated math, written as data. About 2,600 lines. React only, no other dependencies, inline styles, one `<canvas>`.

Read first: `MathAnimation.md` in this folder. It is the full reference.

| File | Role |
|---|---|
| `MathAnimation_v2.jsx` | Engine + plain player. Exports `renderFrame(ctx, scene, theme, t, W, H)` and `evalParams(scene, t, ease)` |
| `MathAnimationFrame_v1.jsx` | Card around the player: step explanations, step buttons, segmented progress bar |
| `mathAnimationThemes_v2.js` | Themes: `sky` (default), `ice`, `azure`, `paper`, `blueprint`, `slate` |
| `mathAnimationScenes_v3.js` | Scene factories with steps: `matrixMultiplyScene`, `linearTransformScene`, `derivativeScene`, `riemannScene`. Layout helpers |
| `mathAnimationScenesCombinatorics_v2.js` | `permutationsScene`, `combinationsScene` |
| `mathAnimationVideoFrame_v1.js` | `createVideo({ scene, title, ... })` → `{ totalMs, drawFrame(ctx, ms) }`. Draws one 1080×1920 Short frame |
| `mathAnimationScenes_v2.js` | Old scenes without steps. Only `/test20` uses it |

How a scene works:

- One clock from 0 to 1 over `duration` ms.
- `params` hold named values. `tracks` move one param between `start` and `end` on the clock, with easing.
- `objects` are redrawn every frame from the params. 15 object types: `baseGrid`, `grid`, `axes`, `vector`, `curve`, `line`, `polygon`, `point`, `rects`, `area`, `label`, `readout`, `token`, `chip`, `bracket`.
- `steps: [{ at, title, text }]` are the explanations. The frame picks the current step from the same clock, so picture and text cannot drift.
- Sequences use one counter param animated 0 → n; item k reads `clamp(p.q - k, 0, 1)`.

Video export:

- `createVideo` draws frames: site name, title, enlarged animation, current step as a caption. Keeps out of YouTube's covered areas (bottom 300px, right 140px).
- Preview page `pages/test73/index.jsx` holds a `SHORTS` list. **It is gitignored.** It exists only on Alex's machine.
- Export script `export-short.cjs` lives **outside the repo**, in OneDrive: `my sites/learnmathclass/manim engine/video/`. It uses Playwright to ask the page for every frame at exact times, then joins them with Playwright's bundled ffmpeg.
- Output is WebM (VP8) only. No sound.

State:

- 6 scenes total.
- 1 Short rendered: `matrix-times-vector` (16.5 s, 2.0 MB). `matrix-product`, `derivative`, `riemann-sum`, `permutations` are listed but not rendered or checked.
- **Not on any live page.** Demo pages `/test20`, `/test21` are gitignored.
- A copy lives on `linearalgebranotes` (`components/math-animation/`) with that site's fonts and colours.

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
| Typing / write-on effect for text | **No** | **No** |
| LaTeX / fractions / roots / exponents in the picture | **No** (single-line text only) | Partly (Unicode symbols; HTML in `formula` outside the canvas) |
| Video export | Yes, Shorts only, WebM only | **No** |
| Landscape (16:9) lesson video | **No** | **No** |
| Narration / audio | **No** | **No** |
| Multi-scene lesson (scene list → one video) | **No** | **No** |
| Validation of scene data | **No** (`at` vs track `start` unchecked) | Partly (`isValid` for drags) |
| Docs good enough to prompt an LLM | Yes | Yes |
| Export tooling inside the repo | **No** (script in OneDrive, preview page gitignored) | — |
| Used on live pages | **No** | Yes |
| Example count | 6 scenes | 88 proofs |

Code health issues found:

1. `MathAnimationFrame_v1.jsx` has **its own copy of the player loop**. Fixes to one do not reach the other.
2. `linearalgebranotes` has **another copy of the engine**. Changes here will drift from it.
3. Scenes contain functions, so they cannot be stored or validated as JSON.
4. Formula layout uses **estimated** text widths (`charWidth` table), not measured ones.
5. Nothing checks that each step's `at` matches the `start` of the tracks it describes.
6. The video pipeline depends on files that are not in the repo.

---

## 4. Rules for the implementing agent

Follow these on every task.

- **Never edit a versioned file in place for a behaviour change.** Copy it to the next version (`MathAnimation_v2.jsx` → `MathAnimation_v3.jsx`), change the copy, and leave the old one working. Old versions stay in the folder. Small bug fixes that do not change behaviour may go in place; say so in the commit.
- **No Tailwind.** Inline styles, matching the existing files.
- **No new runtime dependency** in the browser bundle unless the task names it. Dev-only tools (Playwright, ffmpeg, TTS clients) are fine in scripts.
- Keep the engine **pure and deterministic**: `renderFrame(ctx, scene, theme, t, W, H)` must give the same pixels for the same `t`. Video export depends on this.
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
- Add the export script there. Alex must supply `export-short.cjs` from OneDrive; **ask for it, do not rewrite it from guesses.** If not supplied, write a new one with the same behaviour (described in `MathAnimation.md`, "Video export").
- Add a tracked render page, for example `pages/dev/video-render.jsx`, that only works in development (return 404 when `process.env.NODE_ENV === 'production'`). It exposes `window.__video = { list, load(id), totalMs, drawFrame(ms) }` for the script.
- Move the `SHORTS` list to a tracked data file: `app/components/math-animation/video/shortsList.js`.
- Add an npm script, e.g. `"video:short": "node scripts/video/export-short.cjs"`.

Done when: a fresh clone can render `matrix-times-vector` with one command, and the output matches the existing 16.5 s file in length.

#### Task 2. Render and check the 4 listed Shorts

Do: render `matrix-product`, `derivative`, `riemann-sum`, `permutations`. Save 5 stills each (`--stills`). Look at every still.

Check: no text in the bottom 300px or right 140px; nothing clipped; captions fit in 4 lines; step captions match the picture.

Done when: all 5 Shorts render, and problems found are either fixed or listed in `MathAnimation.md`.

#### Task 3. Remove the duplicated player loop

Do: create `MathAnimationFrame_v2.jsx` that uses one shared clock hook (e.g. `useAnimationClock.js`: play, pause, seek, loop, reduced-motion) also used by a new `MathAnimation_v3.jsx`. Keep `_v2` / `_v1` files untouched.

Done when: both components import the same hook; `/test20` and `/test21` behaviours (listed in "Checked" in the doc) still pass on the new versions.

#### Task 4. Scene validator

Do: add `validateScene(scene)` in `mathAnimationValidate_v1.js`. It returns a list of problems, never throws. Check at least:
- `duration` > 0; `steps[0].at === 0`; `at` values increasing and within [0, 1].
- Every track's `param` exists in `params`; `start < end`; both in [0, 1].
- Each step's `at` equals the `start` of at least one track (warn, not error).
- Every object `type` is known to the engine.
- Colour values are theme keys or valid CSS colours.
- Render 20 evenly spaced frames on an offscreen canvas; catch exceptions; flag NaN coordinates.

Add a Node script that runs the validator on every exported scene (`scenes`, `combinatoricsScenes`). Use `canvas` (npm) or `@napi-rs/canvas` as a dev dependency for the offscreen render.

Done when: all 6 scenes pass, and a deliberately broken scene shows clear messages.

#### Task 5. Put MathAnimation on live pages

Do: pick 2–3 existing lesson or visual-tool pages where a scene fits (matrix × vector, derivative as limit of secants, Riemann sums). Use `MathAnimationFrame` with the site's `processContent` as `renderText` and the site palette through `ui`. Load only on the client if needed (`next/dynamic`, `ssr: false`).

Done when: pages build in production, the animation plays on mobile width (375px), and Lighthouse shows no layout shift from the canvas.

### Phase B — Writing effects

#### Task 6. Typing / write-on text

Do (in `MathAnimation_v3.jsx`):
- Add `reveal` to `label`, `token` and `readout`: a number 0–1 or a function of params. `0` shows nothing, `1` shows all.
- Mode `type`: show the first `round(reveal * length)` characters; optional caret.
- Mode `wipe`: clip the text with a rectangle growing left to right (smoother for formulas).
- Add `progress` to `line`, `polygon` (perimeter), `vector` (shaft then head), and `bracket`, using `setLineDash` / dash offset or path length.

Done when: a demo scene types a sentence, wipes a formula in, and draws a triangle edge by edge, all driven by tracks.

#### Task 7. LaTeX in the canvas

Goal: fractions, roots, exponents, matrices inside animations, with write-on.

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

Do: `mathAnimationVideoFrame_v2.js` with a `format` option: `short` (1080×1920, current) and `lesson` (1920×1080). In `lesson`: animation large on the left or centre, step title and text on the right or bottom, progress bar, no YouTube-overlay margins.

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

Do: in a new `ProofCanvas_v2.jsx` (keep the old one), add a transition between step k and k+1:
- Objects entering `show`: fade in, and segments/circles draw on (stroke dash).
- Objects leaving: fade out.
- `hl` changes: colour/width tween.
- Duration from a prop (default ~600 ms).

The interactive page keeps working with the old canvas until Alex approves the new one.

#### Task 13. Proof → video export

Do: `proofVideo_v1.js` with `createProofVideo({ proofKey, format, ... })` → `{ totalMs, drawFrame(ctx, ms) }`.
- Render `ProofCanvas_v2` to an SVG string per frame (`renderToStaticMarkup`), draw it on canvas (`Image` from SVG blob in the browser render page), or render the scene directly in the render page DOM and let Playwright screenshot it. Pick the simpler one that is frame-exact.
- Step `title` + `formula` as captions (HTML → plain text, or render HTML into the frame).
- Use the current model's default point positions; optionally a short "drag" sweep at the end showing the result holds for other shapes (animate a `drag: true` point along a path while `isValid` is true).

Done when: 5 proofs export as Shorts and 5 as lesson videos; captions match steps; nothing clips.

Then: batch-export all 88. Keep a log of failures.

### Phase E — LLM generation

#### Task 14. Generation prompt pack

Do: a folder `math-animation/generation/` with:
- `SYSTEM_PROMPT.md` — engine reference condensed from `MathAnimation.md`: scene shape, all object types and props, easing, step rules, theme keys, layout helpers, limits, and the rules in section 4.
- `examples/` — 6–10 complete scene factories with a one-paragraph description each. Start with the 6 existing scenes plus new ones from Phase B.
- `PROOF_PROMPT.md` — same for Proof Player, with 8–10 example proofs of different kinds (triangle, circle, parallel lines, congruence, similarity).

Done when: a fresh model, given only this folder and a topic, writes a scene that passes the validator on the first or second try for 4 of 5 test topics.

#### Task 15. Generate → validate → render → review loop

Do: a script `scripts/video/generate.cjs`:
1. Input: topic + short description.
2. Call the LLM API with the prompt pack. Output: a scene factory file in `scenes/generated/` (never overwrite existing files; add a version suffix).
3. Run the validator. On failure, send errors back to the model and retry, max 3 times.
4. Render 5 stills and send them back to a vision-capable model with: "Check for overlapping text, clipped objects, unreadable sizes, and math errors." Retry with its notes, max 2 times.
5. Write a review report next to the scene. **A human approves before anything goes live.**

Done when: the loop produces 10 approved scenes from 10 topics, and the report lists the error types seen.

#### Task 16. Keep a dataset as you go

Do: every approved scene is saved as one record: `{ topic, description, sceneCode, steps, stills, videoPath, approvedAt, model, retries }` in `generation/dataset/` (or JSONL). This is the future fine-tuning set if ever needed. No action beyond saving.

### Phase F — Cross-site

#### Task 17. One engine, three sites

Do: decide with Alex how `linearalgebranotes` (and `calculusnotes`, which shares its infrastructure) should get engine updates. Options:
- A small shared package (private npm or git submodule) with the engine, themes, validator, and video frames; each site keeps its own theme defaults.
- Or a sync script that copies versioned files and reports diffs.

Do not change other repos without explicit approval.

---

## 6. Alternative directions

Present these to Alex at the decision points marked. Do not switch on your own.

| Option | Gains | Costs | When to choose |
|---|---|---|---|
| **A. Keep own engine (default)** | Full control, site look, runs in browser, no new deps | Build audio, LaTeX, MP4 yourself (Tasks 7–11) | Videos mostly short, site integration matters most |
| **B. Wrap the engine in Remotion** | Audio tracks, timeline, MP4 export, React-based, can render on server/cloud. `renderFrame` runs inside a Remotion composition on a canvas | New tool to learn; Remotion has a company licence for some commercial use (check current terms) | Long lessons with voice become the main product. Decide **before Task 9** |
| **C. Motion Canvas** | Built-in LaTeX, editor for syncing voice and animation | Full rewrite of scenes in its API; separate from the site | Video quality matters more than site reuse |
| **D. Return to Manim** (existing `manim_math` repo) | Best LaTeX write-on, large community, LLMs know its API well | Python, separate from the site, scenes not reusable on pages; double work | Only for flagship long-form videos |
| **E. Prompt-to-video services** (AnimG, CurvG) | Fastest start | Not your style, no control, vendor lock-in | Quick tests only |
| **F. Interactive first, video second** | Plays to the site's real edge (interactive tools, 88 live proofs) | Fewer videos | Video's main job is bringing traffic (Shorts → tool pages) |

Recommended order: Phase A → Phase D (Proof Player videos, biggest quick win: 88 proofs already written) → Phase B → Phase C → Phase E. Revisit option B before starting Task 9.

---

## 7. Open questions for Alex

Ask these when the related task starts.

1. Can you share `export-short.cjs` and `pages/test73/index.jsx` from your machine? (Task 1)
2. Main video target: Shorts for traffic, full lessons, or both? (Tasks 8–10, option B/F)
3. Which TTS service and voice? Any budget limit? (Task 10)
4. Which LLM API for generation? (Task 15)
5. Should video files live in the repo, in Git LFS, or outside (cloud storage)? (Tasks 2, 13)
6. Which live pages should get MathAnimation first? (Task 5)
7. Shared package or sync script for linearalgebranotes and calculusnotes? (Task 17)

---

## 8. Not verified in this audit

- The engine was read, not run. No video was rendered during the audit.
- The OneDrive export script and the gitignored test pages were not seen.
- Production build with MathAnimation was not run (also not run before, per the doc).
- The 88 proofs were counted, not each opened.
- Licence terms of Remotion and of TTS services must be checked at the time of choosing.
