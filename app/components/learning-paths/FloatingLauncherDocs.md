# FloatingLauncher

One round button at the bottom right. A click opens three choices stacked above it: **Search · Ask AI · Learning path**. It closes on a choice, a click outside, or Esc. No props. Rendered once in `pages/_app.js` and once in `app/layout.js`. It replaced `FloatingAskButton`, which stays in the repo but is no longer rendered.

| Button | Action |
|---|---|
| Round button | opens / closes the three choices; with an active path it carries a small "4/9" step badge |
| Search | `openSearch('')` |
| Ask AI (filled – the main one) | `openAssistant('', 'pill')` |
| Learning path, no active path | route icon + "Learning paths"; `openPaths()` opens the dialog on that tab |
| Learning path, active path | progress ring "4/9" + "Learning path / Step 4 of 9"; toggles the docked guide open ↔ mini, on a phone opens the sheet |

## Position

Right 20px, bottom 84px, above `ScrollUpButton` – where the Ask AI pill was. It moves left by the guide's width (`--lmc-path-float`) and up by the phone bar's height (`--lmc-path-bottom`).

The labels show at every width. It is hidden while the search dialog is open and, on a phone, while the guide sheet is open.
