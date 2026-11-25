# FloatingAskButton

The fixed "Ask AI" pill at the bottom right, stacked above `ScrollUpButton` (right 20px, bottom 20px, 50 × 50). Rendered once in `pages/_app.js` and once in `app/layout.js`, with `mode="assistant"`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `mode` | `'search' \| 'assistant'` | `'search'` | `'search'` opens the palette in Search mode (`openSearch('')`); `'assistant'` opens it in Ask AI mode (`openAssistant('', 'pill')`) |
| `label` | string | `"Ask AI"` | visible label and `aria-label` (`UI_TEXT.askLabel`) |
| `right` | string | `"20px"` | |
| `bottom` | string | `"84px"` | leaves room for `ScrollUpButton` |
| `zIndex` | number | `99990` | below the navbar's mobile menu (100000), above page content |

## Behaviour

- Brand blue pill, 52px high, white spark in a translucent ring, blue-tinted shadow, darker on hover.
- Below 768px: a 52 × 52 round icon-only button (CSS media rule, no layout shift on load).
- Hidden (`visibility: hidden`) while the palette is open. It stays mounted so focus can return to it on close.

## Usage

```jsx
// pages/_app.js and app/layout.js, inside <SearchProvider> and <AssistantProvider>, after <ScrollUpButton/>
<FloatingAskButton mode="assistant" />
```

> Not rendered since 2026-11-22: `FloatingLauncher` (app/components/learning-paths) took its place. The file stays in the repo.
