'use client';
import React from 'react';
import Link from 'next/link';
import { TOKENS } from '../site-search/searchConfig';
import { ChevronIcon, RouteIcon } from '../site-search/searchIcons';
import { mediaQuery } from '@/app/lib/breakpoints';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, fillText } from './pathsConfig';
import { formatMinutes } from './PathsPaletteView';

/**
 * PathEntranceLink: the entrance to a subject's learning paths on its landing page.
 * See PathEntranceLinkDocs.md.
 *
 *   <PathEntranceLink paths={sectionData.learningPaths} />
 *
 * Rule: a subject landing page shows a link to every learning path of that subject, and nothing
 * when the subject has none. The list comes from buildSectionData (build time), so a new path
 * gets its entrance without touching any page.
 * Each line is a link to the path's overview page: "Learn probability from zero · 9 steps · about 1h 29m".
 * After the browser has read the visitor's progress, a started path reads "Continue at step N".
 */

const ENTRANCE_CSS = `
.lmc-path-entrance-link:hover { border-color: ${TOKENS.brand} !important; background: ${TOKENS.white} !important; }
.lmc-path-entrance-link:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }
@media ${mediaQuery.tabletDown} {
  .lmc-path-entrance { padding: 12px 16px !important; }
  .lmc-path-entrance-link { flex-wrap: wrap; }
}
`;

export default function PathEntranceLink({ paths = [] }) {
  const learningPath = useLearningPath();
  const { ready, allProgress = {} } = learningPath;
  if (!Array.isArray(paths) || paths.length === 0) return null;

  return (
    <aside className="lmc-path-entrance" aria-label={PATHS_TEXT.featurePlural} style={{ padding: '16px 48px', boxSizing: 'border-box' }}>
      <style dangerouslySetInnerHTML={{ __html: ENTRANCE_CSS }} />
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 10 }}>
        {paths.map((entry) => {
          const progress = ready ? allProgress[entry.id] : null;
          const stepIds = entry.stepIds || [];
          const placeIndex = progress ? Math.max(0, stepIds.indexOf(progress.currentStepId)) : -1;
          const facts = [fillText(PATHS_TEXT.stepsCount, { n: stepIds.length }), formatMinutes(entry.totalMinutes)].join(' · ');
          return (
            <Link
              key={entry.id}
              href={`${PATHS_SETTINGS.hubRoute}/${entry.id}`}
              className="lmc-path-entrance-link"
              style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 14, textDecoration: 'none',
                border: `1px solid ${TOKENS.brandLine}`, background: TOKENS.brandTint, color: TOKENS.ink,
                fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
              }}
            >
              <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: '50%', background: TOKENS.white, color: TOKENS.brand, display: 'grid', placeItems: 'center', flex: 'none' }}>
                <RouteIcon size={20} />
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: TOKENS.brand }}>
                  {PATHS_TEXT.feature}
                </span>
                <span style={{ display: 'block', fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>{entry.intent || entry.title}</span>
                <span style={{ display: 'block', fontSize: 13.5, color: TOKENS.muted }}>{entry.title} · {facts}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 14.5, fontWeight: 600, color: TOKENS.brand, flex: 'none' }}>
                {progress ? fillText(PATHS_TEXT.hubContinue, { n: placeIndex + 1 }) : PATHS_TEXT.hubStart}
                <ChevronIcon direction="right" size={15} />
              </span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
