'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { ChevronIcon, CloseIcon, CompassIcon, DoubleChevronIcon, EyeIcon, HistoryIcon, ReturnIcon, RouteIcon } from '../site-search/searchIcons';
import { useSiteSearch } from '../site-search/SearchProvider';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, PATH_COLORS, fillText } from './pathsConfig';
import { buttonStyle, iconButtonStyle, linkButtonStyle, Kicker, ProgressRing, PATH_BUTTON_CSS } from './PathUi';
import PathGuideHere from './PathGuideHere';
import PathGuideSteps from './PathGuideSteps';
import PathGuideJourney from './PathGuideJourney';

/**
 * PathGuide: the docked learning path guide. See PathGuideDocs.md.
 *
 * Rendered once in pages/_app.js and app/layout.js, inside LearningPathProvider.
 * It shows only while a learning path is active, and stays mounted across page changes.
 *
 * Desktop (768px and wider), a column on the right under the navbar:
 *   open – 360px.  mini – 72px.
 *   Window 1440px and wider: the page is pushed by the guide's width.
 *   Narrower: the page is pushed by 72px only and the open guide lies over the page.
 * The pushing is done with two CSS variables on <html>:
 *   --lmc-path-dock    width the page wrapper pads by (see pages/_app.js)
 *   --lmc-path-float   width the fixed buttons (launcher, scroll-up) shift by
 * Mobile (below 768px):
 *   mini – a 64px bar along the bottom edge.
 *   open – a bottom sheet (78% of the height) with a backdrop; the backdrop, the chevron or Esc fold it.
 *   The sheet is not remembered: every new page starts as the bar.
 *   --lmc-path-bottom  height the page wrapper and the fixed buttons lift by
 */

const FLOAT_VARIABLE = PATHS_SETTINGS.floatVariable;
const BOTTOM_VARIABLE = PATHS_SETTINGS.bottomVariable;

/* Phone, path active: the centred scroll-to-bottom button would sit beside the launcher, so it is hidden. */
const PHONE_ACTIVE_CSS = 'button[aria-label="Scroll to bottom"] { display: none !important; }';

const GUIDE_CSS = `
${PATH_BUTTON_CSS}
@keyframes lmc-path-fade-in { from { opacity: 0; } to { opacity: 1; } }
.lmc-path-fade { animation: lmc-path-fade-in 0.15s; }
.lmc-path-guide { transition: width 0.22s cubic-bezier(0.2, 0.8, 0.2, 1); }
.lmc-path-nav-btn:hover:not(:disabled) { border-color: ${TOKENS.brandLine} !important; background: ${TOKENS.surface} !important; }
.lmc-path-nav-btn:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }
.lmc-path-nav-btn:disabled { opacity: 0.4; cursor: default !important; }
/* The scroll-up button has no class of its own; it moves left with the guide. */
button[aria-label="Scroll to top"] { right: calc(20px + var(${FLOAT_VARIABLE}, 0px)) !important; }
/* Lesson pages have their own fixed tool sidebar on the right edge (OperaSidebar, CSS module classes).
   It and its panel move left of the guide; a margin does it whatever their own right offset is. */
[class*="OperaSidebar_sidebar__"], [class*="OperaSidebar_panel__"] { margin-right: var(${FLOAT_VARIABLE}, 0px); }
/* On a phone the guide is a bar along the bottom edge: the fixed buttons lift above it. */
button[aria-label="Scroll to top"], button[aria-label="Scroll to bottom"] { margin-bottom: var(${BOTTOM_VARIABLE}, 0px); }
@keyframes lmc-path-sheet-in { from { transform: translateY(40px); opacity: 0; } to { transform: none; opacity: 1; } }
.lmc-path-sheet { animation: lmc-path-sheet-in 0.25s; }
@media (prefers-reduced-motion: reduce) {
  .lmc-path-fade { animation: none; }
  .lmc-path-guide { transition: none; }
  .lmc-path-sheet { animation: none; }
}
`;

function useNavbarBottom() {
  const [bottom, setBottom] = useState(PATHS_SETTINGS.navbarFallbackHeight);
  useEffect(() => {
    const measure = () => {
      const navbar = document.querySelector('nav');
      if (!navbar) return;
      const style = window.getComputedStyle(navbar);
      // Only a navbar that stays at the top of the window takes room from the guide.
      if (style.position !== 'fixed' && style.position !== 'sticky') {
        setBottom(0);
        return;
      }
      const rect = navbar.getBoundingClientRect();
      if (rect.height > 0) setBottom(Math.max(0, Math.round(rect.bottom)));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  return bottom;
}

function StateBanner() {
  const learningPath = useLearningPath();
  const { situation, currentIndex, currentStep, viewingIndex, viewingStep, reviewPage, returnToPlace } = learningPath;
  if (situation === 'current' || situation === 'tool' || situation === 'overview' || !currentStep) return null;

  const stepNumber = currentIndex + 1;
  const isOff = situation === 'off';
  let title = PATHS_TEXT.offTitle;
  let body = fillText(PATHS_TEXT.offBody, { n: stepNumber, title: currentStep.title });
  if (reviewPage) {
    title = reviewPage.title || PATHS_TEXT.reviewPageTitle;
    body = PATHS_TEXT.reviewPageBody;
  } else if (situation === 'reviewing' && viewingStep) {
    title = fillText(PATHS_TEXT.reviewingTitle, { n: viewingIndex + 1, title: viewingStep.title });
    body = PATHS_TEXT.reviewingBody;
  } else if (situation === 'ahead' && viewingStep) {
    title = fillText(PATHS_TEXT.aheadTitle, { n: viewingIndex + 1, title: viewingStep.title });
    body = PATHS_TEXT.aheadBody;
  }

  return (
    <div role="status" style={{
      borderRadius: 12, padding: '12px 14px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'flex-start',
      background: isOff ? PATH_COLORS.warnTint : TOKENS.surface2,
      border: `1px solid ${isOff ? PATH_COLORS.warnLine : TOKENS.line}`,
    }}>
      <span style={{
        width: 30, height: 30, borderRadius: 9, display: 'grid', placeItems: 'center', flex: 'none',
        background: TOKENS.white, color: isOff ? PATH_COLORS.warn : TOKENS.slate,
      }}>
        {isOff ? <CompassIcon size={16} /> : <EyeIcon size={16} />}
      </span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: TOKENS.ink }}>{title}</div>
        <div style={{ fontSize: 13, color: TOKENS.body, margin: '2px 0 10px', lineHeight: 1.45 }}>{body}</div>
        <button type="button" className="lmc-path-btn-primary" onClick={returnToPlace} style={buttonStyle('primary', 'sm')}>
          <ReturnIcon size={14} />
          {fillText(PATHS_TEXT.backToStep, { n: stepNumber })}
        </button>
      </div>
    </div>
  );
}

function FooterNav() {
  const learningPath = useLearningPath();
  const { steps, currentIndex, viewingIndex, situation, goToStep } = learningPath;
  if (situation === 'off') return null;

  const baseIndex = viewingIndex !== -1 ? viewingIndex : currentIndex;
  const previousIndex = baseIndex - 1;
  const nextIndex = baseIndex + 1;
  const previousStep = steps[previousIndex] || null;
  const nextStep = steps[nextIndex] || null;

  const navButton = (step, index, label, side) => (
    <button
      type="button"
      className="lmc-path-nav-btn"
      disabled={!step}
      onClick={() => goToStep(index)}
      style={{
        flex: 1, minWidth: 0, height: 48, borderRadius: 10, border: `1px solid ${TOKENS.line}`, background: TOKENS.white,
        display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', fontFamily: 'inherit', cursor: 'pointer',
        color: TOKENS.ink, textAlign: side === 'next' ? 'right' : 'left', flexDirection: side === 'next' ? 'row-reverse' : 'row',
      }}
    >
      <ChevronIcon direction={side === 'next' ? 'right' : 'left'} size={16} style={{ color: TOKENS.slate }} />
      <span style={{ minWidth: 0, flex: 1 }}>
        <span style={{ display: 'block', fontSize: 11, color: TOKENS.muted, fontWeight: 600 }}>{label}</span>
        <span style={{ display: 'block', fontSize: 13.5, fontWeight: 650, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {step ? step.title : '–'}
        </span>
      </span>
    </button>
  );

  return (
    <div style={{ flex: 'none', borderTop: `1px solid ${TOKENS.line}`, padding: '10px 12px', display: 'flex', gap: 8 }}>
      {navButton(previousStep, previousIndex, PATHS_TEXT.previousStep, 'previous')}
      {navButton(nextStep, nextIndex, nextIndex > currentIndex ? PATHS_TEXT.lookAhead : PATHS_TEXT.nextStep, 'next')}
    </div>
  );
}

function OpenGuide({ onCollapse, mobile = false }) {
  const learningPath = useLearningPath();
  const { path, steps, doneCount, currentIndex, viewingIndex, situation, pausePath } = learningPath;
  const fraction = steps.length ? doneCount / steps.length : 0;
  const [view, setView] = useState('guide'); // 'guide' | 'journey'

  // A new page always shows the guide again.
  useEffect(() => {
    setView('guide');
  }, [viewingIndex, situation]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, width: mobile ? '100%' : PATHS_SETTINGS.guideOpenWidth }}>
      <div style={{ padding: mobile ? '8px 18px 14px' : '16px 18px 14px', borderBottom: `1px solid ${TOKENS.line}`, flex: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Kicker>{PATHS_TEXT.feature}</Kicker>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 3, color: TOKENS.ink }}>{path.title}</div>
          </div>
          <button type="button" className="lmc-path-icon-btn" onClick={onCollapse} title={mobile ? PATHS_TEXT.minimize : PATHS_TEXT.collapse} aria-label={mobile ? PATHS_TEXT.minimize : PATHS_TEXT.collapse} style={iconButtonStyle()}>
            {mobile ? <ChevronIcon direction="down" size={16} /> : <DoubleChevronIcon direction="right" size={16} />}
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, fontSize: 12.5, color: TOKENS.muted }}>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={doneCount}
            aria-label={fillText(PATHS_TEXT.stepsDone, { done: doneCount, total: steps.length })}
            style={{ flex: 1, height: 6, borderRadius: 3, background: TOKENS.surface2, overflow: 'hidden' }}
          >
            <div style={{ height: '100%', width: `${fraction * 100}%`, background: TOKENS.brand, borderRadius: 3 }} />
          </div>
          <span>{fillText(PATHS_TEXT.stepsDone, { done: doneCount, total: steps.length })}</span>
          <a
            className="lmc-path-link"
            href={`${PATHS_SETTINGS.hubRoute}/${path.id}#step-${currentIndex + 1}`}
            style={{ ...linkButtonStyle(), fontSize: 12.5 }}
          >
            {PATHS_TEXT.overview}
          </a>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px 18px', minHeight: 0 }}>
        {view === 'journey' ? <PathGuideJourney onBack={() => setView('guide')} /> : (
          <>
        <StateBanner />
        <PathGuideHere />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '22px 0 8px' }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: TOKENS.muted }}>
            {PATHS_TEXT.allSteps}
          </span>
          <button type="button" className="lmc-path-link" onClick={() => setView('journey')} style={linkButtonStyle()}>
            <HistoryIcon size={14} />
            {PATHS_TEXT.yourJourney}
          </button>
        </div>
        <PathGuideSteps />
        <div style={{ marginTop: 22, paddingTop: 14, borderTop: `1px solid ${TOKENS.line}`, textAlign: 'center' }}>
          <button type="button" className="lmc-path-link" onClick={pausePath} title={PATHS_TEXT.pauseNote} style={{ ...linkButtonStyle(), color: TOKENS.muted }}>
            {PATHS_TEXT.pausePath}
          </button>
          <div style={{ fontSize: 12, color: TOKENS.dim, marginTop: 4, lineHeight: 1.4 }}>{PATHS_TEXT.pauseNote}</div>
        </div>
          </>
        )}
      </div>

      <FooterNav />
    </div>
  );
}

function MiniGuide({ onExpand }) {
  const learningPath = useLearningPath();
  const { steps, doneCount, currentIndex, currentStep, viewingStep, situation, returnToPlace } = learningPath;
  const fraction = steps.length ? doneCount / steps.length : 0;
  const stepNumber = currentIndex + 1;
  const away = situation !== 'current';
  const verticalText = situation === 'off' ? PATHS_TEXT.offShort : (viewingStep || currentStep || {}).title || '';
  const backLabel = fillText(PATHS_TEXT.backToStep, { n: stepNumber });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '14px 0', height: '100%', width: PATHS_SETTINGS.guideMiniWidth, boxSizing: 'border-box' }}>
      <div style={{ fontSize: 10, fontWeight: 700, color: TOKENS.muted, textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'center', lineHeight: 1.2 }}>
        Learning<br />path
      </div>
      <button
        type="button"
        className="lmc-path-focus"
        onClick={onExpand}
        title={PATHS_TEXT.expand}
        aria-label={`${PATHS_TEXT.expand}. ${fillText(PATHS_TEXT.stepOf, { n: stepNumber, total: steps.length })}`}
        style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', borderRadius: '50%' }}
      >
        <ProgressRing size={48} fraction={fraction} strokeWidth={4} label={`${stepNumber}/${steps.length}`} />
      </button>
      {away ? (
        <button type="button" className="lmc-path-icon-btn" onClick={returnToPlace} title={backLabel} aria-label={backLabel} style={iconButtonStyle(true)}>
          <ReturnIcon size={16} />
        </button>
      ) : null}
      <button
        type="button"
        className="lmc-path-focus"
        onClick={onExpand}
        tabIndex={-1}
        aria-hidden="true"
        style={{
          writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: 13, fontWeight: 650,
          color: situation === 'off' ? PATH_COLORS.warn : TOKENS.ink, maxHeight: 300, overflow: 'hidden',
          textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: 'none', border: 0, padding: '6px 0',
          cursor: 'pointer', fontFamily: 'inherit',
        }}
      >
        {verticalText}
      </button>
      <div style={{ flex: 1 }} />
      <button type="button" className="lmc-path-icon-btn" onClick={onExpand} title={PATHS_TEXT.expand} aria-label={PATHS_TEXT.expand} style={iconButtonStyle()}>
        <DoubleChevronIcon direction="left" size={16} />
      </button>
    </div>
  );
}

function MobileBar({ onExpand }) {
  const learningPath = useLearningPath();
  const { steps, doneCount, currentIndex, currentStep, viewingIndex, viewingStep, situation, reviewPage, returnToPlace } = learningPath;
  const fraction = steps.length ? doneCount / steps.length : 0;
  const stepNumber = currentIndex + 1;
  const isOff = situation === 'off';
  const isLooking = situation === 'reviewing' || situation === 'ahead';
  const away = situation !== 'current';

  let where = fillText(PATHS_TEXT.stepOf, { n: stepNumber, total: steps.length });
  let title = currentStep ? currentStep.title : '';
  let lineColor = TOKENS.brand;
  if (isOff) {
    where = PATHS_TEXT.offShort;
    title = fillText(PATHS_TEXT.backTo, { title });
    lineColor = PATH_COLORS.warn;
  } else if (reviewPage) {
    where = PATHS_TEXT.reviewPageTitle;
    title = reviewPage.title || title;
    lineColor = TOKENS.slate;
  } else if (isLooking && viewingStep) {
    where = fillText(situation === 'ahead' ? PATHS_TEXT.aheadShort : PATHS_TEXT.reviewingShort, { n: viewingIndex + 1 });
    title = viewingStep.title;
    lineColor = TOKENS.slate;
  }
  const backLabel = fillText(PATHS_TEXT.backToStep, { n: stepNumber });
  const plainButton = { background: 'none', border: 0, padding: 0, cursor: 'pointer', fontFamily: 'inherit', color: TOKENS.ink };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: '100%', padding: '0 12px', boxSizing: 'border-box' }}>
      <button type="button" className="lmc-path-focus" onClick={onExpand} aria-hidden="true" tabIndex={-1} style={{ ...plainButton, borderRadius: '50%' }}>
        <ProgressRing size={44} fraction={fraction} strokeWidth={4} label={`${stepNumber}/${steps.length}`} />
      </button>
      <button
        type="button"
        className="lmc-path-focus"
        onClick={onExpand}
        aria-label={`${PATHS_TEXT.expand}. ${where}. ${title}`}
        style={{ ...plainButton, flex: 1, minWidth: 0, textAlign: 'left' }}
      >
        <span style={{ display: 'block', fontSize: 11, fontWeight: 700, color: lineColor, textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {fillText(PATHS_TEXT.barLine, { feature: PATHS_TEXT.feature, where })}
        </span>
        <span style={{ display: 'block', fontSize: 14, fontWeight: 650, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {title}
        </span>
      </button>
      {away ? (
        <button type="button" className="lmc-path-btn-primary" onClick={returnToPlace} title={backLabel} aria-label={backLabel} style={{ ...buttonStyle('primary', 'sm'), flex: 'none' }}>
          <ReturnIcon size={14} />
        </button>
      ) : null}
      <button type="button" className="lmc-path-icon-btn" onClick={onExpand} title={PATHS_TEXT.expand} aria-label={PATHS_TEXT.expand} style={iconButtonStyle()}>
        <ChevronIcon direction="up" size={16} />
      </button>
    </div>
  );
}

/** Slim prompt for a visitor who opened a lesson from an overview page and has no active path. */
function OverviewPrompt({ isMobile }) {
  const learningPath = useLearningPath();
  const { invitation, startPath, dismissInvitation, navigate } = learningPath;
  if (!invitation) return null;
  const line = fillText(PATHS_TEXT.partOf, { path: invitation.pathTitle, n: invitation.stepNumber });
  const backToOverview = () => {
    const url = `${PATHS_SETTINGS.hubRoute}/${invitation.pathId}#step-${invitation.stepNumber}`;
    dismissInvitation();
    navigate(url);
  };
  return (
    <aside
      aria-label={PATHS_TEXT.feature}
      className="lmc-path-prompt"
      style={isMobile ? {
        position: 'fixed', left: 0, right: 0, bottom: 0, minHeight: PATHS_SETTINGS.mobileBarHeight, padding: '8px 12px',
        background: TOKENS.white, borderTop: `1px solid ${TOKENS.line}`, boxShadow: '0 -6px 20px rgba(15, 23, 42, 0.08)',
        zIndex: PATHS_SETTINGS.guideZIndex, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', boxSizing: 'border-box',
        color: TOKENS.ink, fontSize: 13.5,
      } : {
        position: 'fixed', right: 20, bottom: 150, width: 320, padding: 14, borderRadius: 14, background: TOKENS.white,
        border: `1px solid ${TOKENS.brandLine}`, boxShadow: '0 14px 34px rgba(15, 23, 42, 0.18)', zIndex: PATHS_SETTINGS.guideZIndex,
        display: 'flex', flexDirection: 'column', gap: 10, boxSizing: 'border-box', color: TOKENS.ink, fontSize: 13.5,
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: GUIDE_CSS }} />
      <div role="status" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
        <RouteIcon size={14} style={{ color: TOKENS.brand }} />
        <span style={{ minWidth: 0 }}>{line}</span>
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flex: 'none' }}>
        <button type="button" className="lmc-path-btn-primary" onClick={() => startPath(invitation.pathId, { navigate: false })} style={buttonStyle('primary', 'sm')}>
          {PATHS_TEXT.startThePath}
        </button>
        <button type="button" className="lmc-path-btn-quiet" onClick={backToOverview} style={buttonStyle('quiet', 'sm')}>
          {PATHS_TEXT.backToOverview}
        </button>
        <button type="button" className="lmc-path-icon-btn" onClick={dismissInvitation} title={PATHS_TEXT.dismiss} aria-label={PATHS_TEXT.dismiss} style={{ ...iconButtonStyle(), marginLeft: 'auto' }}>
          <CloseIcon size={14} />
        </button>
      </div>
    </aside>
  );
}

export default function PathGuide() {
  const learningPath = useLearningPath();
  const search = useSiteSearch();
  const { ready, progress, path, guideMode, viewport, sheetOpen, invitation, setGuideMode, setSheetOpen } = learningPath;
  const navbarBottom = useNavbarBottom();

  const isActive = ready && !!progress && !!path;
  const isMobile = viewport === 'mobile';
  const isOpen = isMobile ? sheetOpen : guideMode === 'open';
  const liesOverPage = isOpen && (isMobile || viewport === 'narrow');
  const guideWidth = isOpen ? PATHS_SETTINGS.guideOpenWidth : PATHS_SETTINGS.guideMiniWidth;
  const reservedWidth = liesOverPage ? PATHS_SETTINGS.guideMiniWidth : guideWidth;

  // Reserve room in the page and move the fixed buttons.
  useEffect(() => {
    const root = document.documentElement;
    const clear = () => {
      root.style.removeProperty(PATHS_SETTINGS.dockVariable);
      root.style.removeProperty(FLOAT_VARIABLE);
      root.style.removeProperty(BOTTOM_VARIABLE);
    };
    clear();
    if (!isActive) {
      if (ready && invitation && isMobile) root.style.setProperty(BOTTOM_VARIABLE, `${PATHS_SETTINGS.mobileBarHeight}px`);
      return clear;
    }
    if (isMobile) {
      root.style.setProperty(BOTTOM_VARIABLE, `${PATHS_SETTINGS.mobileBarHeight}px`);
    } else {
      root.style.setProperty(PATHS_SETTINGS.dockVariable, `${reservedWidth}px`);
      root.style.setProperty(FLOAT_VARIABLE, `${guideWidth}px`);
    }
    return clear;
  }, [isActive, isMobile, reservedWidth, guideWidth, ready, invitation]);

  const fold = useCallback(() => {
    if (isMobile) setSheetOpen(false);
    else setGuideMode('mini');
  }, [isMobile, setSheetOpen, setGuideMode]);

  const unfold = useCallback(() => {
    if (isMobile) setSheetOpen(true);
    else setGuideMode('open');
  }, [isMobile, setSheetOpen, setGuideMode]);

  // Esc folds a guide that lies over the page (not while the search dialog is open: Esc belongs to it).
  const searchIsOpen = search.isOpen;
  useEffect(() => {
    if (!isActive || !liesOverPage || searchIsOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') fold();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isActive, liesOverPage, searchIsOpen, fold]);

  // The page behind the phone sheet does not scroll.
  const sheetShown = isActive && isMobile && sheetOpen;
  useEffect(() => {
    if (!sheetShown) return undefined;
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [sheetShown]);

  if (!isActive) return ready ? <OverviewPrompt isMobile={isMobile} /> : null;

  if (isMobile) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: GUIDE_CSS + PHONE_ACTIVE_CSS }} />
        {sheetOpen ? (
          <div
            className="lmc-path-fade"
            onClick={fold}
            aria-hidden="true"
            style={{ position: 'fixed', inset: 0, background: TOKENS.backdrop, zIndex: PATHS_SETTINGS.sheetZIndex }}
          />
        ) : null}
        <aside
          aria-label={PATHS_TEXT.feature}
          className={sheetOpen ? 'lmc-path-guide-mobile lmc-path-sheet' : 'lmc-path-guide-mobile'}
          style={sheetOpen ? {
            position: 'fixed', left: 0, right: 0, bottom: 0, height: PATHS_SETTINGS.mobileSheetHeight,
            background: TOKENS.white, borderRadius: '20px 20px 0 0', overflow: 'hidden',
            boxShadow: '0 -20px 50px rgba(15, 23, 42, 0.25)', zIndex: PATHS_SETTINGS.sheetZIndex + 1,
            color: TOKENS.ink, fontSize: 14, lineHeight: 1.4, display: 'flex', flexDirection: 'column',
          } : {
            position: 'fixed', left: 0, right: 0, bottom: 0, height: PATHS_SETTINGS.mobileBarHeight,
            background: TOKENS.white, borderTop: `1px solid ${TOKENS.line}`,
            boxShadow: '0 -6px 20px rgba(15, 23, 42, 0.08)', zIndex: PATHS_SETTINGS.guideZIndex,
            color: TOKENS.ink, fontSize: 14, lineHeight: 1.4, boxSizing: 'border-box',
          }}
        >
          {sheetOpen ? (
            <>
              <div aria-hidden="true" style={{ width: 40, height: 5, borderRadius: 3, background: TOKENS.line, margin: '8px auto 0', flex: 'none' }} />
              <div style={{ flex: 1, minHeight: 0 }}>
                <OpenGuide onCollapse={fold} mobile />
              </div>
            </>
          ) : <MobileBar onExpand={unfold} />}
        </aside>
      </>
    );
  }

  return (
    <aside
      aria-label={PATHS_TEXT.feature}
      className="lmc-path-guide"
      style={{
        position: 'fixed', top: navbarBottom, right: 0, bottom: 0, width: guideWidth, overflow: 'hidden',
        background: TOKENS.white, borderLeft: `1px solid ${TOKENS.line}`, zIndex: PATHS_SETTINGS.guideZIndex,
        boxShadow: liesOverPage ? '-18px 0 40px rgba(15, 23, 42, 0.16)' : 'none',
        color: TOKENS.ink, fontSize: 14, lineHeight: 1.4, boxSizing: 'border-box',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: GUIDE_CSS }} />
      {isOpen
        ? <OpenGuide onCollapse={fold} />
        : <MiniGuide onExpand={unfold} />}
    </aside>
  );
}
