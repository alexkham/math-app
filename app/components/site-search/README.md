# Site search UI

The visible part of the semantic site search and of the Ask AI assistant. One shared dialog with three modes: **Search** (navbar trigger, hero field, `Ctrl+K` / `⌘+K`, the launcher), **Ask AI** (the launcher, the "Ask AI" row in results, `Ctrl/⌘+Enter`, the mode switch in the header) and **Learning paths** (the launcher, the mode switch). The learning paths feature itself lives in `app/components/learning-paths/`; see the section at the end.

| File | Role |
|---|---|
| `SearchProvider.jsx` | context: `isOpen`, `mode` (`'search'`, `'assistant'`, `'paths'`), `openSearch()`, `openAssistant()`, `openPaths()`, `setMode()`, `closeSearch()`, `useSiteSearch()`; global shortcut, scroll lock, focus return |
| `AssistantProvider.jsx` | context for the Ask AI conversation: `messages`, `ask()`, `stop()`, `reset()`, `retry()`, `usePage`; survives closing the dialog and client-side navigation |
| `SearchPalette.jsx` | the dialog shell and the whole Search mode, mounted once per router: `pages/_app.js` and `app/layout.js`; in Learning paths mode it shows its own filter input and `PathsPaletteView` |
| `ModeSwitch.jsx` | Search / Ask AI / Learning paths segmented control in the header |
| `AssistantHeader.jsx` | Ask AI header pieces: `PageChip` ("Using this page: …" / "Use this page") and `NewChatButton` |
| `AskAiRow.jsx` | the "Ask AI" row pinned on top of results and the start-screen card; `useIsMac()` for the ⌘ hint |
| `AssistantView.jsx` | Ask AI body: welcome, thread, composer, disclaimer, delegated link handler |
| `AssistantMessage.jsx` | one reply: progress states, answer, notes, source chips, Copy and thumbs, error notices |
| `assistantMarkdown.jsx` | `renderAnswer(text, { streaming })`: block structure (paragraphs, lists, multi-line `$$`) then `processContent` per block |
| `assistantClient.js` | `streamAssist()` (POST `/api/assist`, SSE parsing), `parseFrames()`, `AssistError`, `trackAssistant()` and `trackPath()` (GA4) |
| `pageContext.js` | `currentPagePath()`, `currentPageTitle()` for the page chip and the request |
| `navigate.js` | `navigateToUrl()`: the one way results, answer links and source chips open a page (anchor scroll, `router.push`, or a full load under the App Router) |
| `NavSearchTrigger.jsx` | navbar entry points: Search, Ask AI, Learning paths (labelled buttons at 1024px and up, icon buttons below) |
| `FloatingAskButton.jsx` | the former fixed "Ask AI" pill. **No longer rendered** (2026-11-22): `learning-paths/FloatingLauncher.jsx` took its place. Kept in the repo |
| `HeroSearch.jsx` | large opt-in field for landing and hub pages |
| `searchConfig.js` | data only: colour tokens, kind metadata, tabs, example questions, popular links, UI strings, request settings, `ASK_SUGGESTIONS_*`, `ASSIST` |
| `searchIcons.jsx` | inline stroke SVG icons (`currentColor`), one per kind plus spark, search, close, arrow, send, stop, plus, copy, thumbs; for learning paths: route, return, check, chevron, double chevron, eye, compass, history |

Each component has its own `<Name>Docs.md` next to it. `assistantClient.js`, `assistantMarkdown.jsx`, `pageContext.js` and `navigate.js` are documented by their header comments and the sections below.

## Wiring

`pages/_app.js` wraps the tree in `<SearchProvider>` and `<AssistantProvider>` and renders `<SearchPalette />` once, after `<ScrollUpButton/>`. Inside `<AssistantProvider>` sits `<LearningPathProvider>`, which wraps the page and renders `<FloatingLauncher />` (Search · Ask AI · Learning path), `<PathGuide />`, `<PathSectionMarkers />` and, between the page and the footer, `<PathUpNextCard />`. The page and the footer are wrapped in `<div className="lmc-path-page">`, which pads by `--lmc-path-dock` (right) and `--lmc-path-bottom` so the docked guide can reserve room.
`app/layout.js` does the same for the App Router (the home page `app/page.js` lives there and never passes through `pages/_app.js`). The palette navigates with `next/navigation`, which works under both routers. Under the App Router a link opens with a full page load, so the Ask AI conversation does not survive a click there; everything else works.
`MyNavbar3` renders `<NavSearchTrigger />` in its search slot and, below 768px, `<NavSearchTrigger variant="icon" />` in the bar itself.

## API

`GET /api/search?q=<text>&limit=20` (see `pages/api/search.js`). One request per query; the tabs filter the 20 results by `kind` on the client. `source` is `semantic`, `fallback` (service unreachable, page titles only, tabs hidden) or `none` (query under 2 characters). Status 429 shows a quiet "Too many searches" note.

`POST /api/assist` with `{ page, messages }` (see `pages/api/assist.js`). `page` is the current path or `""` when the visitor removed the page chip; `messages` are the completed turns plus the new question (at most 12). The answer streams as Server-Sent Events: `sources` once, `delta` many times, then `done` or `error`. Errors before streaming are JSON: 429 `rate_limited`, 503 `busy` / `unavailable`, 400 `bad_request`; the UI maps them to the notices in `AssistantMessageDocs.md`.

## Ask AI rendering

Answers are Markdown with TeX. `assistantMarkdown.jsx` builds the block structure (paragraphs split on blank lines, `-` / `*` bullet lists, `1.` numbered lists, headings rendered bold, `$$…$$` lifted onto their own blocks even when spread over several lines) and renders the inline content of each block with `processContent`, inside a small error boundary. While streaming, an unfinished `$$` block shows "Writing a formula…" and a dangling `$` is cut, so raw TeX never flickers. `contentProcessor.js` is not modified.

## Conventions

- JavaScript and JSX, inline styles, no new dependencies, fonts inherited from the site.
- Each component renders one small `<style>` element holding its keyframes (prefixed `lmc-search-`), the `prefers-reduced-motion` rule, and, where a breakpoint must not shift layout on load, one media rule keyed to `@/app/lib/breakpoints`.
- Titles and snippets from the API may contain `$…$` TeX and go through `processContent`. Titles without TeX get query words highlighted; titles with TeX are rendered untouched.
- `topic` arrives lowercase and hyphenated (`linear-algebra`) and is capitalised for display. `pageTitle` is omitted from the breadcrumb when it equals `title`.

## Local testing

Without the search service, `/api/search` answers in fallback mode and `/api/assist` answers `503 unavailable` (useful for the error state). For real results and answers open the tunnel described in the handoff, then `npm run dev`. Place `<HeroSearch />` on a scratch page under `pages/test*` to try the hero field; do not commit it.

## Learning paths

A learning path is an ordered sequence of steps through existing lesson pages, with tasks, short checkpoints and progress saved in the browser. Code: `app/components/learning-paths/` (each component has its `<Name>Docs.md`). Data: `app/api/db/learning-paths/`. Pages: `pages/learning-paths/`.

| File | Role |
|---|---|
| `learning-paths/LearningPathProvider.jsx` | context: active path, progress, `situation` of the current page, all actions; `useLearningPath()` |
| `learning-paths/progressStore.js` | localStorage `lmc-paths-v1` and sessionStorage `lmc-paths-came-from`, with an in-memory fallback |
| `learning-paths/pathsConfig.js` | data only: every visible string, sizes, storage keys |
| `learning-paths/PathGuide.jsx` | the docked guide: 360px / 72px column on desktop, bottom bar and sheet on phones |
| `learning-paths/PathGuideHere.jsx`, `PathGuideSteps.jsx`, `PathCheckpoint.jsx`, `PathGuideJourney.jsx` | the guide's "You are here" card, steps list, checkpoint and "Your journey" view |
| `learning-paths/PathSectionMarkers.jsx`, `PathUpNextCard.jsx` | markers on the current step's sections and the card at the end of a lesson |
| `learning-paths/FloatingLauncher.jsx` | the fixed Search · Ask AI · Learning path bar |
| `learning-paths/PathsPaletteView.jsx` | body of this dialog's Learning paths tab |
| `learning-paths/PathEntranceLink.jsx` | entrance link on a subject landing page; `buildSectionData` supplies the subject's paths, `SectionFrontPage` renders it |
| `learning-paths/PathOverview.jsx`, `PathsHub.jsx` | bodies of `/learning-paths/[path]` and `/learning-paths` |
| `learning-paths/PathUi.jsx` | shared button styles, progress ring, math text |
| `app/api/db/learning-paths/<id>.js`, `index.js` | one data file per path and the registry (imported only by the two pages and the check script) |
| `app/api/db/learning-paths/writeRuntimeFiles.js` | server only: writes `public/learning-paths/<id>.json` and `index.json` from `getStaticProps` of the two pages |
| `check-learning-paths.mjs` | `npm run check-paths` (add `-- --base=http://localhost:3000` to check section anchors against a running site) |

**Mode `'paths'`.** `openPaths()` opens the dialog on the Learning paths tab; `setMode('paths')` switches to it. The header then shows a plain filter input (not the search input, so no search request is sent). Keys: Escape clears the filter, Tab stays inside the dialog, arrow keys on the mode switch move between the three tabs.

**Runtime files.** `public/learning-paths/` is generated and git-ignored. In local development the files appear when `/learning-paths` or an overview page is opened once.

**Adding a path.** Add `app/api/db/learning-paths/<id>.js`, import it in `index.js`, run `npm run check-paths`. Keep `indexed: false` until the path has been read and run through once.
