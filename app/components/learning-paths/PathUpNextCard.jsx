'use client';
import React, { useEffect, useRef, useState } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { ChevronIcon, EyeIcon, ReturnIcon } from '../site-search/searchIcons';
import { mediaQuery } from '@/app/lib/breakpoints';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT, fillText } from './pathsConfig';
import { buttonStyle, Kicker, MathText, PATH_BUTTON_CSS } from './PathUi';

/**
 * PathUpNextCard: the learning path card at the end of a lesson page. See PathUpNextCardDocs.md.
 *
 * Rendered in pages/_app.js between the page and the footer (and after the page in app/layout.js),
 * so it needs no knowledge of the page's own markup.
 *
 *   On the current step's page:  "Learning path · up next – Step 5: Independence – essence"
 *                                + "Continue step 4" (tasks remain) or "Finish step 4" (all done).
 *   On another step's page, or on the short review page:
 *                                "Your place is step 4: …" + "Back to step 4".
 *   Off the path, on a tool page, or with no active path: nothing.
 *
 * Width: lesson pages keep a fixed contents list on the left, so a card centred in the window
 * would sit partly under it. The card therefore lines up with the column the page's own
 * sections occupy (the left-most and right-most edge of its section[id] elements). On a page
 * without such sections, and on phones, it is centred, 820px wide at most.
 */

/** Left offset and width of the lesson column inside the page wrapper, or null. */
function useLessonColumn(hostRef, enabled, pageKey) {
  const [column, setColumn] = useState(null);
  useEffect(() => {
    if (!enabled) {
      setColumn(null);
      return undefined;
    }
    const measure = () => {
      const host = hostRef.current;
      const wrapper = host && host.parentElement;
      if (!wrapper) return;
      // Most sections of a lesson share one column; a few (intro, FAQ) are wider or narrower.
      // Take the column that most sections use.
      const counts = new Map();
      wrapper.querySelectorAll('section[id]').forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.width < 280) return;
        const key = `${Math.round(rect.left)}:${Math.round(rect.width)}`;
        const entry = counts.get(key) || { count: 0, left: rect.left, width: rect.width };
        entry.count += 1;
        counts.set(key, entry);
      });
      let best = null;
      counts.forEach((entry) => {
        if (!best || entry.count > best.count) best = entry;
      });
      if (!best) {
        setColumn(null);
        return;
      }
      const left = best.left;
      const right = best.left + best.width;
      const wrapperLeft = wrapper.getBoundingClientRect().left;
      const next = { left: Math.round(left - wrapperLeft), width: Math.round(right - left) };
      setColumn((previous) => (previous && previous.left === next.left && previous.width === next.width ? previous : next));
    };
    let timer = 0;
    // Measure now and once more when the layout has settled (the guide's width change is animated).
    const measureSoon = () => {
      measure();
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 450);
    };
    measureSoon();
    window.addEventListener('resize', measureSoon);
    const wrapper = hostRef.current && hostRef.current.parentElement;
    const observer = typeof ResizeObserver !== 'undefined' && wrapper ? new ResizeObserver(measureSoon) : null;
    if (observer) observer.observe(wrapper);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measureSoon);
      if (observer) observer.disconnect();
    };
  }, [hostRef, enabled, pageKey]);
  return column;
}

const CARD_CSS = `
${PATH_BUTTON_CSS}
.lmc-path-upnext { display: flex; gap: 16px; align-items: center; }
@media ${mediaQuery.tabletDown} {
  .lmc-path-upnext { flex-direction: column; align-items: stretch; }
}
`;

export default function PathUpNextCard() {
  const learningPath = useLearningPath();
  const {
    ready, progress, path, steps, situation, currentIndex, currentStep, viewingIndex, nextTask,
    reviewPage, viewport, runNextTask, returnToPlace,
  } = learningPath;

  const hostRef = useRef(null);
  const onCurrent = situation === 'current';
  const onOtherStep = situation === 'reviewing' || situation === 'ahead';
  const shown = ready && !!progress && !!path && !!currentStep && (onCurrent || onOtherStep);
  const pageKey = [situation, viewingIndex, reviewPage ? reviewPage.route : ''].join(':');
  // On a phone the page is one column: the card simply takes the full width.
  const column = useLessonColumn(hostRef, shown && viewport !== 'mobile', pageKey);
  if (!shown) return null;

  const stepNumber = currentIndex + 1;
  const upcomingStep = steps[currentIndex + 1] || null;

  let kicker;
  let title;
  let body = null;
  let action;

  if (onCurrent) {
    kicker = <Kicker>{upcomingStep ? PATHS_TEXT.upNext : PATHS_TEXT.lastStepKicker}</Kicker>;
    title = upcomingStep
      ? fillText(PATHS_TEXT.upNextStep, { n: stepNumber + 1, title: upcomingStep.title })
      : fillText(PATHS_TEXT.lastStepTitle, { path: path.title });
    body = upcomingStep ? <MathText text={upcomingStep.essence} /> : null;
    const allDone = !nextTask;
    let label = fillText(PATHS_TEXT.continueStep, { n: stepNumber });
    if (allDone) label = upcomingStep ? fillText(PATHS_TEXT.finishStep, { n: stepNumber }) : PATHS_TEXT.finishPath;
    action = (
      <button type="button" className={allDone ? 'lmc-path-btn-primary' : 'lmc-path-btn-ghost'} onClick={runNextTask} style={{ ...buttonStyle(allDone ? 'primary' : 'ghost'), flex: 'none' }}>
        {label}
        <ChevronIcon direction="right" size={15} />
      </button>
    );
  } else {
    let kickerText = PATHS_TEXT.reviewPageTitle;
    if (!reviewPage) {
      kickerText = fillText(situation === 'ahead' ? PATHS_TEXT.lookingAheadStep : PATHS_TEXT.reviewingStep, { n: viewingIndex + 1 });
    }
    kicker = (
      <Kicker gray icon={false}>
        <EyeIcon size={12} />
        {kickerText}
      </Kicker>
    );
    title = fillText(PATHS_TEXT.yourPlaceIs, { n: stepNumber, title: currentStep.title });
    action = (
      <button type="button" className="lmc-path-btn-primary" onClick={returnToPlace} style={{ ...buttonStyle('primary'), flex: 'none' }}>
        <ReturnIcon size={15} />
        {fillText(PATHS_TEXT.backToStep, { n: stepNumber })}
      </button>
    );
  }

  return (
    <div
      ref={hostRef}
      style={column
        ? { marginLeft: column.left, width: column.width, marginTop: 28, marginBottom: 40, boxSizing: 'border-box' }
        : { maxWidth: 820, margin: '28px auto 40px', padding: '0 20px', boxSizing: 'border-box' }}
    >
      <style dangerouslySetInnerHTML={{ __html: CARD_CSS }} />
      <aside
        aria-label={PATHS_TEXT.feature}
        className="lmc-path-upnext"
        style={{
          border: `1px solid ${TOKENS.line}`, borderRadius: 14, padding: 18, background: TOKENS.surface,
          color: TOKENS.ink, fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {kicker}
          <div style={{ fontSize: 18, fontWeight: 700, margin: '3px 0', lineHeight: 1.3 }}>{title}</div>
          {body ? <div style={{ fontSize: 14, color: TOKENS.muted, lineHeight: 1.5 }}>{body}</div> : null}
        </div>
        {action}
      </aside>
    </div>
  );
}
