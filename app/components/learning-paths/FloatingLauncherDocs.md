# FloatingLauncher

The fixed bar at the bottom right: **Search · Ask AI · Learning path**. No props. Rendered once in `pages/_app.js` and once in `app/layout.js`. It replaced `FloatingAskButton`, which stays in the repo but is no longer rendered.

| Button | Action |
|---|---|
| Search | `openSearch('')` |
| Ask AI (filled – the main one) | `openAssistant('', 'pill')` |
| Learning path, no active path | route icon + "Learning paths"; `openPaths()` opens the dialog on that tab |
| Learning path, active path | progress ring "4/9" + "Learning path / Step 4 of 9"; toggles the docked guide open ↔ mini, on a phone opens the sheet |

## Position

Right 20px, bottom 84px, above `ScrollUpButton` – where the Ask AI pill was. It moves left by the guide's width (`--lmc-path-float`) and up by the phone bar's height (`--lmc-path-bottom`).

Below 768px the labels are hidden and the bar is three round buttons. It is hidden while the search dialog is open and, on a phone, while the guide sheet is open.
