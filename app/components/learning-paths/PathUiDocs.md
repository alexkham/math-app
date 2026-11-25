# PathUi

Small shared pieces of the learning paths UI. Colours come from `TOKENS` in `site-search/searchConfig.js`.

| Export | Use |
|---|---|
| `buttonStyle(variant, size)` | inline style of a text button. `variant`: `'primary'` (filled), `'ghost'` (brand outline), `'quiet'` (grey outline). `size`: `'md'` (40px) or `'sm'` (34px) |
| `iconButtonStyle(accent)` | inline style of a 34px square icon button; `accent` gives it a brand border |
| `linkButtonStyle()` | inline style of a text-only button or link |
| `ProgressRing` | props `size` (48), `fraction` (0–1), `strokeWidth` (4), `label`, `labelSize` (12) |
| `MathText` | prop `text`; runs `processContent` when the text contains `$` |
| `Kicker` | small uppercase label; props `gray`, `icon` (route icon, default on), `style` |
| `PATH_BUTTON_CSS` | hover, focus and disabled rules for the classes below |

Inline styles cannot express hover or focus, so an element also gets one of these classes: `lmc-path-btn-primary`, `lmc-path-btn-ghost`, `lmc-path-btn-quiet`, `lmc-path-icon-btn`, `lmc-path-link`, `lmc-path-row`, `lmc-path-option`, `lmc-path-focus`. A component that uses them includes `PATH_BUTTON_CSS` in its own `<style>` element.

## Style elements

Write them as `<style dangerouslySetInnerHTML={{ __html: CSS }} />`, not `<style>{CSS}</style>`. React escapes quote characters in text children on the server but not in the browser, which makes the two renders differ and raises a hydration error.

## Related data files

- `pathsConfig.js` – every visible string (`PATHS_TEXT`), sizes and timings (`PATHS_SETTINGS`), storage keys (`PATHS_STORAGE`), the few extra colours (`PATH_COLORS`), `fillText()`.
- `progressStore.js` – reading and writing progress; its header comment describes the stored shape.
