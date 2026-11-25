'use client';
import React from 'react';
import Link from 'next/link';
import { TOKENS } from '../site-search/searchConfig';
import { ChevronIcon } from '../site-search/searchIcons';
import { mediaQuery } from '@/app/lib/breakpoints';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, fillText } from './pathsConfig';
import { Kicker, ProgressRing } from './PathUi';
import { formatMinutes, TierBadge } from './PathsPaletteView';

/**
 * PathsHub: the body of /learning-paths. See PathsHubDocs.md.
 *
 *   <PathsHub paths={list built in getStaticProps} />
 *
 * A short intro, then every learning path grouped by subject. A card shows the title, the Free / Pro
 * badge, the intent, and level · steps · time, and links to the path's overview page.
 * Once the browser has read the visitor's progress, a card of a started path also shows a progress
 * ring and "Continue at step N".
 */

const HUB_CSS = `
.lmc-path-hub-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.lmc-path-hub-card:hover { border-color: ${TOKENS.brandLine} !important; box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08); }
.lmc-path-hub-card:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }
@media ${mediaQuery.tabletDown} {
  .lmc-path-hub { padding: 0 16px 60px !important; }
  .lmc-path-hub h1 { font-size: 28px !important; }
  .lmc-path-hub-grid { grid-template-columns: minmax(0, 1fr); }
}
`;

function capitalize(text) {
  const value = String(text || '').replace(/-/g, ' ');
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function PathsHub({ paths = [] }) {
  const learningPath = useLearningPath();
  const { ready, allProgress = {}, doneSteps } = learningPath;

  const subjects = [];
  paths.forEach((entry) => {
    let group = subjects.find((item) => item.subject === entry.subject);
    if (!group) {
      group = { subject: entry.subject, entries: [] };
      subjects.push(group);
    }
    group.entries.push(entry);
  });

  return (
    <main className="lmc-path-hub" style={{ maxWidth: 980, margin: '0 auto', padding: '0 24px 80px', color: TOKENS.ink, boxSizing: 'border-box' }}>
      <style dangerouslySetInnerHTML={{ __html: HUB_CSS }} />
      <h1 style={{ fontSize: 36, lineHeight: 1.2, margin: '6px 0 14px', color: TOKENS.navy }}>{PATHS_TEXT.hubTitle}</h1>
      <p style={{ fontSize: 17, lineHeight: 1.7, color: TOKENS.body, margin: '0 0 30px', maxWidth: 760 }}>{PATHS_TEXT.hubIntro}</p>

      {subjects.map((group) => (
        <section key={group.subject} aria-labelledby={`lmc-path-subject-${group.subject}`} style={{ marginBottom: 34 }}>
          <h2 id={`lmc-path-subject-${group.subject}`} style={{ fontSize: 22, margin: '0 0 14px', color: TOKENS.navy }}>{capitalize(group.subject)}</h2>
          <div className="lmc-path-hub-grid">
            {group.entries.map((entry) => {
              const progress = ready ? allProgress[entry.id] : null;
              const placeIndex = progress ? Math.max(0, entry.steps.findIndex((step) => step.id === progress.currentStepId)) : -1;
              const done = ready ? entry.steps.filter((step) => !!doneSteps[step.id]).length : 0;
              const meta = [capitalize(entry.level), fillText(PATHS_TEXT.stepsCount, { n: entry.steps.length }), formatMinutes(entry.totalMinutes)].join(' · ');
              return (
                <Link
                  key={entry.id}
                  href={`${PATHS_SETTINGS.hubRoute}/${entry.id}`}
                  className="lmc-path-hub-card"
                  style={{
                    display: 'flex', gap: 14, alignItems: 'flex-start', padding: 18, borderRadius: 14, textDecoration: 'none',
                    border: `1px solid ${TOKENS.line}`, background: TOKENS.white, color: TOKENS.ink,
                  }}
                >
                  {progress ? (
                    <ProgressRing size={46} fraction={entry.steps.length ? done / entry.steps.length : 0} strokeWidth={4} label={`${done}/${entry.steps.length}`} labelSize={11} />
                  ) : null}
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>
                      {entry.title}
                      <TierBadge tier={entry.tier} />
                    </span>
                    <span style={{ display: 'block', fontSize: 15, color: TOKENS.body, margin: '4px 0 6px', lineHeight: 1.5 }}>{entry.intent}</span>
                    <span style={{ display: 'block', fontSize: 13, color: TOKENS.muted }}>{meta}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 10, fontSize: 14, fontWeight: 600, color: TOKENS.brand }}>
                      {progress ? fillText(PATHS_TEXT.hubContinue, { n: placeIndex + 1 }) : PATHS_TEXT.hubStart}
                      <ChevronIcon direction="right" size={14} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      {paths.length === 0 ? <Kicker gray icon={false}>{PATHS_TEXT.noPathsMatch}</Kicker> : null}
    </main>
  );
}
