'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { TOKENS } from '../site-search/searchConfig';
import { CheckIcon, ChevronIcon } from '../site-search/searchIcons';
import { mediaQuery } from '@/app/lib/breakpoints';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, PATH_COLORS, fillText } from './pathsConfig';
import { writeCameFrom } from './progressStore';
import { buttonStyle, Kicker, MathText, PATH_BUTTON_CSS } from './PathUi';
import { formatMinutes, TierBadge } from './PathsPaletteView';

/**
 * PathOverview: the body of /learning-paths/[path]. See PathOverviewDocs.md.
 *
 *   <PathOverview path={overview data built in getStaticProps} />
 *
 * H1, intro (description, audience, level, time), "How this path differs" (only with sibling paths),
 * the main button, and the step list. Each step has id="step-N" – the guide's Overview link lands there.
 * The static HTML always shows "Start this learning path"; once the browser has read the visitor's
 * progress the button becomes "Continue at step N" and finished steps get a tick.
 * "Open the lesson" leaves a note in sessionStorage so the lesson page can offer to start the path.
 * All step texts come from the path data; nothing is copied from lesson pages.
 */

const OVERVIEW_CSS = `
${PATH_BUTTON_CSS}
.lmc-path-overview-link:hover { text-decoration: underline; }
.lmc-path-overview-link:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }
.lmc-path-overview-facts { display: flex; flex-wrap: wrap; gap: 8px 28px; }
@media ${mediaQuery.tabletDown} {
  .lmc-path-overview { padding: 0 16px 60px !important; }
  .lmc-path-overview h1 { font-size: 28px !important; }
  .lmc-path-overview-step { padding: 16px !important; }
}
`;

function capitalize(text) {
  const value = String(text || '');
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function PathOverview({ path }) {
  const learningPath = useLearningPath();
  const { ready, activePathId, allProgress = {}, doneSteps, startPath, setTrack } = learningPath;
  const [track, setTrackChoice] = useState('core');
  const storedTrack = ready && path && allProgress[path.id] ? allProgress[path.id].track : null;

  // A visitor who already chose a version sees that one.
  useEffect(() => {
    if (storedTrack === 'core' || storedTrack === 'extended') setTrackChoice(storedTrack);
  }, [storedTrack]);

  if (!path) return null;

  const allSteps = path.steps || [];
  const hasExtended = !!path.hasExtended;
  const steps = track === 'extended' ? allSteps : allSteps.filter((step) => step.track !== 'extended');
  const progress = ready ? allProgress[path.id] : null;
  const shownMinutes = track === 'extended' || !hasExtended ? path.totalMinutes : path.coreMinutes;
  const coreCount = allSteps.filter((step) => step.track !== 'extended').length;

  const chooseTrack = (next) => {
    setTrackChoice(next);
    // The active path follows at once; a paused or new one takes it when it is started.
    if (progress && activePathId === path.id) setTrack(next);
  };
  const start = () => startPath(path.id, hasExtended ? { track } : {});
  const placeIndex = progress ? Math.max(0, steps.findIndex((step) => step.id === progress.currentStepId)) : -1;
  const mainLabel = progress ? fillText(PATHS_TEXT.continueAtStep, { n: placeIndex + 1 }) : PATHS_TEXT.startThisPath;

  const facts = [
    [PATHS_TEXT.overviewFor, path.audience],
    [PATHS_TEXT.overviewLevel, capitalize(path.level)],
    [PATHS_TEXT.overviewSteps, String(steps.length)],
    [PATHS_TEXT.overviewTime, formatMinutes(shownMinutes)],
  ].filter(([, value]) => !!value);

  const rememberStep = (step, index) => {
    writeCameFrom({ pathId: path.id, pathTitle: path.title, stepId: step.id, stepNumber: index + 1, route: step.route });
  };

  return (
    <main className="lmc-path-overview" style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px 80px', color: TOKENS.ink, boxSizing: 'border-box' }}>
      <style dangerouslySetInnerHTML={{ __html: OVERVIEW_CSS }} />

      <Kicker>{PATHS_TEXT.feature}</Kicker>
      <h1 style={{ fontSize: 36, lineHeight: 1.2, margin: '6px 0 14px', color: TOKENS.navy }}>
        {path.title}
        <TierBadge tier={path.tier} />
      </h1>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: TOKENS.body, margin: '0 0 18px' }}>{path.description}</p>

      <dl className="lmc-path-overview-facts" style={{ margin: '0 0 22px', fontSize: 14.5 }}>
        {facts.map(([label, value]) => (
          <div key={label} style={{ display: 'flex', gap: 6 }}>
            <dt style={{ color: TOKENS.muted }}>{label}:</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{value}</dd>
          </div>
        ))}
      </dl>

      {hasExtended ? (
        <div role="radiogroup" aria-label={PATHS_TEXT.trackLabel} style={{ display: 'inline-flex', padding: 3, gap: 2, borderRadius: 11, background: TOKENS.surface2, border: `1px solid ${TOKENS.line}`, margin: '0 0 18px' }}>
          {[
            ['core', PATHS_TEXT.trackCore, fillText(PATHS_TEXT.trackCoreNote, { n: coreCount, time: formatMinutes(path.coreMinutes) })],
            ['extended', PATHS_TEXT.trackExtended, fillText(PATHS_TEXT.trackExtendedNote, { n: allSteps.length, time: formatMinutes(path.totalMinutes) })],
          ].map(([key, label, note]) => {
            const on = track === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={on}
                className="lmc-path-focus"
                onClick={() => chooseTrack(key)}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '6px 14px', border: 0, borderRadius: 8,
                  background: on ? TOKENS.white : 'transparent', color: on ? TOKENS.brand : TOKENS.muted,
                  boxShadow: on ? TOKENS.segmentShadow : 'none', fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700 }}>{label}</span>
                <span style={{ fontSize: 12, color: TOKENS.muted }}>{note}</span>
              </button>
            );
          })}
        </div>
      ) : null}
      {hasExtended ? <br /> : null}

      <button type="button" className="lmc-path-btn-primary" onClick={start} style={{ ...buttonStyle('primary'), height: 46, fontSize: 15.5, padding: '0 22px' }}>
        {mainLabel}
        <ChevronIcon direction="right" size={16} />
      </button>

      {path.differsFrom && path.differsFrom.length > 0 ? (
        <section aria-labelledby="lmc-path-differs" style={{ marginTop: 34 }}>
          <h2 id="lmc-path-differs" style={{ fontSize: 20, margin: '0 0 8px', color: TOKENS.navy }}>{PATHS_TEXT.howDiffers}</h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8, fontSize: 15.5, color: TOKENS.body }}>
            {path.differsFrom.map((sibling) => (
              <li key={sibling.id}>
                <Link className="lmc-path-overview-link" href={`${PATHS_SETTINGS.hubRoute}/${sibling.id}`} style={{ color: TOKENS.blue, fontWeight: 600, textDecoration: 'none' }}>
                  {sibling.title}
                </Link>
                {sibling.note ? ` – ${sibling.note}` : ''}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <h2 style={{ fontSize: 22, margin: '40px 0 14px', color: TOKENS.navy }}>{PATHS_TEXT.stepsHeading}</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {steps.map((step, index) => {
          const done = ready && !!doneSteps[step.id];
          const isPlace = index === placeIndex && !done;
          return (
            <li
              key={step.id}
              id={`step-${index + 1}`}
              className="lmc-path-overview-step"
              style={{
                display: 'flex', gap: 16, padding: 20, marginBottom: 14, borderRadius: 14, scrollMarginTop: 84,
                border: `1px solid ${isPlace ? TOKENS.brandLine : TOKENS.line}`, background: TOKENS.white,
                boxShadow: isPlace ? `inset 3px 0 0 ${TOKENS.brand}` : 'none',
              }}
            >
              <span aria-hidden="true" style={{
                width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: 'none', fontWeight: 800, fontSize: 14,
                border: `2px solid ${done || isPlace ? TOKENS.brand : TOKENS.line}`,
                background: done ? TOKENS.brand : TOKENS.white, color: done ? TOKENS.white : isPlace ? TOKENS.brand : TOKENS.muted,
                boxSizing: 'border-box',
              }}>
                {done ? <CheckIcon size={14} /> : index + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 18, margin: '4px 0 6px', color: TOKENS.ink }}>
                  <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{`Step ${index + 1}: `}</span>
                  {step.title}
                  {step.optional ? <span style={{ color: TOKENS.dim, fontWeight: 400, fontSize: 14 }}> {PATHS_TEXT.optional}</span> : null}
                  {step.track === 'extended' ? <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 999, color: TOKENS.navy, background: TOKENS.navyTint, verticalAlign: 'middle' }}>{PATHS_TEXT.extendedTag}</span> : null}
                  {done ? <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 700, color: PATH_COLORS.ok }}>{PATHS_TEXT.stepDone}</span> : null}
                </h3>
                <p style={{ margin: '0 0 10px', fontSize: 15.5, lineHeight: 1.65, color: TOKENS.body }}>
                  <MathText text={step.essence} />
                </p>
                {step.keyIdea ? (
                  <div style={{ margin: '0 0 10px', padding: '10px 14px', borderRadius: 9, background: TOKENS.surface, fontSize: 16, overflowX: 'auto', overflowY: 'hidden' }}>
                    <MathText text={step.keyIdea} />
                  </div>
                ) : null}
                <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6, color: TOKENS.body }}>
                  <strong style={{ color: TOKENS.ink }}>{PATHS_TEXT.youWillBeAbleTo}</strong>{' '}
                  <MathText text={step.outcome} />
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', fontSize: 14 }}>
                  <Link
                    className="lmc-path-overview-link"
                    href={step.route}
                    onClick={() => rememberStep(step, index)}
                    style={{ color: TOKENS.blue, fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {PATHS_TEXT.openLesson}
                    <ChevronIcon direction="right" size={14} />
                  </Link>
                  {step.minutes ? <span style={{ color: TOKENS.muted }}>{fillText(PATHS_TEXT.stepMinutes, { m: step.minutes })}</span> : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div style={{ marginTop: 26, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="lmc-path-btn-primary" onClick={start} style={{ ...buttonStyle('primary'), height: 46, fontSize: 15.5, padding: '0 22px' }}>
          {mainLabel}
          <ChevronIcon direction="right" size={16} />
        </button>
        <Link className="lmc-path-overview-link" href={PATHS_SETTINGS.hubRoute} style={{ color: TOKENS.blue, fontWeight: 600, textDecoration: 'none', fontSize: 14.5 }}>
          {PATHS_TEXT.allPaths}
        </Link>
      </div>
    </main>
  );
}
