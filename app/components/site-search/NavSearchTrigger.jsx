'use client';
import React from 'react';
import { mediaQuery } from '@/app/lib/breakpoints';
import { useSiteSearch } from './SearchProvider';
import { TOKENS, UI_TEXT } from './searchConfig';
import { RouteIcon, SearchIcon, SparkIcon } from './searchIcons';

/**
 * NavSearchTrigger: the three entry points in the navbar, side by side –
 * Search · Ask AI · Learning paths. Ask AI is the filled (white) one.
 *
 *   Search          opens the search dialog in Search mode (Ctrl K)
 *   Ask AI          opens it in Ask AI mode
 *   Learning paths  opens it on the Learning paths tab
 *
 * variant 'auto'  (default) three labelled buttons for 1024px and up, three round
 *                 icon buttons from 768 to 1023px. The switch is a CSS media rule
 *                 (not useMediaQuery) so the server and the first client paint
 *                 agree and the navbar does not shift on load.
 * variant 'field' always the labelled buttons.
 * variant 'icon'  always the icon buttons (MyNavbar3 uses this in the bar below 768px).
 *
 * `label` is the tooltip and screen-reader name of the Search button; `hint` is its key hint.
 */

const ANIM = 'lmc-search-anim';
const STYLE = `
@keyframes lmc-search-twinkle { 0%, 100% { transform: scale(1) rotate(0); } 50% { transform: scale(.72) rotate(35deg); } }
.lmc-nst-group { display: flex; align-items: center; gap: 8px; }
.lmc-nst-btn {
  display: flex; align-items: center; justify-content: center; gap: 7px; box-sizing: border-box;
  height: 38px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 14.5px; white-space: nowrap; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.3); background: rgba(255, 255, 255, 0.15); color: ${TOKENS.white};
  transition: background .15s, border-color .15s;
}
.lmc-nst-btn:hover { background: rgba(255, 255, 255, 0.24); border-color: rgba(255, 255, 255, 0.5); }
.lmc-nst-btn:focus-visible { outline: 2px solid ${TOKENS.white}; outline-offset: 2px; }
.lmc-nst-ask { background: ${TOKENS.white}; border-color: ${TOKENS.white}; color: ${TOKENS.brand}; font-weight: 650; }
.lmc-nst-ask:hover { background: ${TOKENS.brandTint}; border-color: ${TOKENS.brandTint}; }
.lmc-nst-kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11.5px;
  padding: 2px 6px; border-radius: 5px; border: 1px solid currentColor; opacity: 0.75; line-height: 1.2;
}
.lmc-nst-icon .lmc-nst-text { display: none; }
.lmc-nst-icon .lmc-nst-btn { width: 38px; min-width: 38px; padding: 0; }
.lmc-nst-icon.lmc-nst-group { gap: 6px; }
@media ${mediaQuery.lgDown} {
  .lmc-nst-auto .lmc-nst-text { display: none; }
  .lmc-nst-auto .lmc-nst-btn { width: 38px; min-width: 38px; padding: 0; }
  .lmc-nst-auto.lmc-nst-group { gap: 6px; }
}
@media (prefers-reduced-motion: reduce) { .${ANIM} { animation: none !important; transition: none !important; } }
`;

export default function NavSearchTrigger({
  variant = 'auto',
  label = UI_TEXT.triggerLabel,
  hint = UI_TEXT.triggerHint,
}) {
  const { openSearch, openAssistant, openPaths } = useSiteSearch();
  const mode = variant === 'icon' ? 'lmc-nst-icon' : variant === 'field' ? 'lmc-nst-field' : 'lmc-nst-auto';

  return (
    <>
      <style>{STYLE}</style>
      <div className={`lmc-nst-group ${mode}`} role="group" aria-label={`${UI_TEXT.modeSearch}, ${UI_TEXT.askLabel}, ${UI_TEXT.modePaths}`}>
        <button type="button" className="lmc-nst-btn" aria-label={label} aria-haspopup="dialog" title={label} onClick={() => openSearch('')}>
          <SearchIcon size={17} />
          <span className="lmc-nst-text">{UI_TEXT.modeSearch}</span>
          <kbd className="lmc-nst-text lmc-nst-kbd">{hint}</kbd>
        </button>
        <button type="button" className="lmc-nst-btn lmc-nst-ask" aria-label={UI_TEXT.askLabel} aria-haspopup="dialog" title={UI_TEXT.askLabel} onClick={() => openAssistant('', 'pill')}>
          <SparkIcon size={17} className={ANIM} style={{ animation: 'lmc-search-twinkle 2.4s ease-in-out infinite' }} />
          <span className="lmc-nst-text">{UI_TEXT.askLabel}</span>
        </button>
        <button type="button" className="lmc-nst-btn" aria-label={UI_TEXT.modePaths} aria-haspopup="dialog" title={UI_TEXT.modePaths} onClick={() => openPaths()}>
          <RouteIcon size={17} />
          <span className="lmc-nst-text">{UI_TEXT.modePaths}</span>
        </button>
      </div>
    </>
  );
}
