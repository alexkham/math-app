# NavSearchTrigger

The three entry points in the navbar, side by side: **Search · Ask AI · Learning paths**. Each opens the shared palette on its own tab. Ask AI is the filled (white) button.

| Button | Action |
|---|---|
| Search (with the `Ctrl K` hint) | `openSearch('')` |
| Ask AI | `openAssistant('', 'pill')` |
| Learning paths | `openPaths()` |

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `'auto' \| 'field' \| 'icon'` | `'auto'` | see below |
| `label` | string | `"Search by meaning"` | tooltip and `aria-label` of the Search button |
| `hint` | string | `"Ctrl K"` | keyboard hint in the Search button |

## Variants

- `auto`: three labelled buttons (38px high) at the site's `lg` breakpoint (1024px) and up, three round 38 × 38 icon buttons below it. The switch is a CSS media rule rather than `useMediaQuery` so server and first client paint agree and the navbar does not shift on load.
- `field`: always the labelled buttons.
- `icon`: always the icon buttons. `MyNavbar3` uses this in the blue bar below 768px, where the search slot is not rendered inside the hamburger menu.

## Usage

```jsx
// default in MyNavbar3
<MyNavbar3 searchComponent={<NavSearchTrigger />} />

// mobile bar
<NavSearchTrigger variant="icon" />
```
