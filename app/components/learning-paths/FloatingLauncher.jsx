'use client';
import React, { useEffect, useRef, useState } from 'react';
import { TOKENS, UI_TEXT } from '../site-search/searchConfig';
import { CloseIcon, RouteIcon, SearchIcon, SparkIcon } from '../site-search/searchIcons';
import { useSiteSearch } from '../site-search/SearchProvider';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, fillText } from './pathsConfig';
import { ProgressRing } from './PathUi';

/**
 * FloatingLauncher: one round button at the bottom right. A click opens three choices above it –
 * Search · Ask AI · Learning path. It closes on a choice, a click outside, or Esc.
 * See FloatingLauncherDocs.md. Replaces FloatingAskButton (kept in the repo, no longer rendered).
 *
 *   Search         opens the search dialog in Search mode
 *   Ask AI         opens it in Ask AI mode (the filled button: the main one of the three)
 *   Learning path  no active path: route icon + "Learning paths", opens the dialog on that tab
 *                  active path:    progress ring "4/9" + "Learning path / Step 4 of 9";
 *                                  toggles the docked guide (open ↔ mini), on a phone opens the sheet
 *
 * Position: same as the old pill (right 20px, bottom 84px, above ScrollUpButton). It moves left by the
 * guide's width (--lmc-path-float) and up by the phone bar's height (--lmc-path-bottom).
 * With an active path the round button carries a small "4/9" step badge.
 * Hidden while the search dialog or the phone sheet is open.
 */

const LAUNCHER_CSS = `
.lmc-path-launch { transition: right 0.22s cubic-bezier(0.2, 0.8, 0.2, 1); }
.lmc-path-launch-btn:hover { background: ${TOKENS.surface2} !important; color: ${TOKENS.ink} !important; }
.lmc-path-launch-btn.lmc-path-launch-ask:hover { background: ${TOKENS.brandHover} !important; color: ${TOKENS.white} !important; }
.lmc-path-launch-btn:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }
.lmc-path-launch-btn.lmc-path-launch-ask:focus-visible { outline-color: ${TOKENS.ink}; }
.lmc-path-launch-toggle:hover { background: ${TOKENS.brandHover} !important; }
.lmc-path-launch-toggle:focus-visible { outline: 2px solid ${TOKENS.ink}; outline-offset: 2px; }
.lmc-path-launch-menu { animation: lmc-path-launch-in 0.16s ease-out; }
@keyframes lmc-path-launch-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .lmc-path-launch { transition: none; } .lmc-path-launch-menu { animation: none; } }
`;

function iconCircle(variant) {
  const base = { width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: 'none' };
  if (variant === 'ask') return { ...base, background: 'rgba(255, 255, 255, 0.18)', color: TOKENS.white };
  if (variant === 'path') return { ...base, background: TOKENS.brandTint, color: TOKENS.brand };
  return { ...base, background: TOKENS.surface2, color: TOKENS.slate };
}

export default function FloatingLauncher() {
  const search = useSiteSearch();
  const learningPath = useLearningPath();
  const { ready, progress, path, steps, currentIndex, doneCount, guideMode, viewport, sheetOpen, setGuideMode, setSheetOpen } = learningPath;

  const hasActivePath = ready && !!progress && !!path && steps.length > 0;
  const isMobile = viewport === 'mobile';
  const hidden = search.isOpen || (isMobile && hasActivePath && sheetOpen);

  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  useEffect(() => { if (hidden) setOpen(false); }, [hidden]);
  const choose = (action) => () => { setOpen(false); action(); };

  const onPathClick = () => {
    if (!hasActivePath) {
      search.openPaths();
      return;
    }
    if (isMobile) setSheetOpen(true);
    else setGuideMode(guideMode === 'open' ? 'mini' : 'open');
  };

  const buttonBase = {
    height: 46, border: `1px solid ${TOKENS.line}`, borderRadius: 999, background: TOKENS.white, display: 'flex', alignItems: 'center', gap: 8,
    padding: '0 14px 0 8px', fontSize: 14.5, fontWeight: 650, fontFamily: 'inherit', color: TOKENS.slate,
    whiteSpace: 'nowrap', cursor: 'pointer', boxShadow: '0 8px 22px rgba(15, 23, 42, 0.16)',
  };
  const stepNumber = currentIndex + 1;
  const stepLine = fillText(PATHS_TEXT.stepOf, { n: stepNumber, total: steps.length });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: LAUNCHER_CSS }} />
      <div
        ref={rootRef}
        className="lmc-path-launch"
        style={{
          position: 'fixed',
          right: `calc(20px + var(${PATHS_SETTINGS.floatVariable}, 0px))`,
          bottom: `calc(84px + var(${PATHS_SETTINGS.bottomVariable}, 0px))`,
          zIndex: 99990,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10,
          visibility: hidden ? 'hidden' : 'visible', pointerEvents: hidden ? 'none' : 'auto',
        }}
      >
        {open && (
        <div id="lmc-path-launch-menu" className="lmc-path-launch-menu" role="group" aria-label={PATHS_TEXT.launcherLabel} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
        <button type="button" className="lmc-path-launch-btn" aria-label={UI_TEXT.modeSearch} aria-haspopup="dialog" title={PATHS_TEXT.launcherSearchTitle} onClick={choose(() => search.openSearch(''))} style={buttonBase}>
          <span style={iconCircle('search')}><SearchIcon size={17} /></span>
          <span className="lmc-path-launch-label">{UI_TEXT.modeSearch}</span>
        </button>

        <button
          type="button"
          className="lmc-path-launch-btn lmc-path-launch-ask"
          aria-label={UI_TEXT.askLabel}
          aria-haspopup="dialog"
          title={UI_TEXT.askLabel}
          onClick={choose(() => search.openAssistant('', 'pill'))}
          style={{ ...buttonBase, background: TOKENS.brand, borderColor: TOKENS.brand, color: TOKENS.white }}
        >
          <span style={iconCircle('ask')}><SparkIcon size={17} /></span>
          <span className="lmc-path-launch-label">{UI_TEXT.askLabel}</span>
        </button>

        {hasActivePath ? (
          <button
            type="button"
            className="lmc-path-launch-btn"
            aria-label={`${PATHS_TEXT.feature}. ${stepLine}`}
            aria-expanded={isMobile ? sheetOpen : guideMode === 'open'}
            title={PATHS_TEXT.launcherPathTitle}
            onClick={choose(onPathClick)}
            style={{ ...buttonBase, color: TOKENS.brand }}
          >
            <span style={{ ...iconCircle('path'), position: 'relative' }}>
              <ProgressRing size={34} fraction={steps.length ? doneCount / steps.length : 0} strokeWidth={3} label={`${stepNumber}/${steps.length}`} labelSize={10.5} />
            </span>
            <span className="lmc-path-launch-label" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.15 }}>
              {PATHS_TEXT.feature}
              <small style={{ fontSize: 11, fontWeight: 600, color: TOKENS.muted }}>{stepLine}</small>
            </span>
          </button>
        ) : (
          <button type="button" className="lmc-path-launch-btn" aria-label={PATHS_TEXT.featurePlural} aria-haspopup="dialog" title={PATHS_TEXT.launcherBrowseTitle} onClick={choose(onPathClick)} style={buttonBase}>
            <span style={iconCircle('path')}><RouteIcon size={17} /></span>
            <span className="lmc-path-launch-label">{PATHS_TEXT.featurePlural}</span>
          </button>
        )}
        </div>
        )}

        <button
          type="button"
          className="lmc-path-launch-toggle"
          aria-label={PATHS_TEXT.launcherLabel}
          aria-expanded={open}
          aria-controls="lmc-path-launch-menu"
          title={PATHS_TEXT.launcherLabel}
          onClick={() => setOpen((v) => !v)}
          style={{
            position: 'relative', width: 54, height: 54, borderRadius: '50%', border: 0, padding: 0, display: 'grid', placeItems: 'center',
            background: TOKENS.brand, color: TOKENS.white, boxShadow: TOKENS.pillShadow, cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          {open ? <CloseIcon size={22} /> : <SparkIcon size={22} />}
          {hasActivePath && !open && (
            <span style={{
              position: 'absolute', top: -6, right: -6, minWidth: 26, height: 20, padding: '0 5px', boxSizing: 'border-box', borderRadius: 999,
              display: 'grid', placeItems: 'center', background: TOKENS.white, color: TOKENS.brand, border: `1px solid ${TOKENS.line}`,
              fontSize: 10.5, fontWeight: 700, lineHeight: 1,
            }}>{stepNumber}/{steps.length}</span>
          )}
        </button>
      </div>
    </>
  );
}
