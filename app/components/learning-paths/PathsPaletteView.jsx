'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { CheckIcon, ChevronIcon } from '../site-search/searchIcons';
import { useSiteSearch } from '../site-search/SearchProvider';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_SETTINGS, PATHS_TEXT, fillText } from './pathsConfig';
import { buttonStyle, linkButtonStyle, Kicker, ProgressRing, PATH_BUTTON_CSS } from './PathUi';

/**
 * PathsPaletteView: the body of the search dialog's "Learning paths" tab. See PathsPaletteViewDocs.md.
 *
 *   <PathsPaletteView filter={text typed in the dialog header} isMobile={below 768px} />
 *
 * Left:  a "Continue your learning path" card (only when the visitor has progress), then every path.
 * Right: a preview of the selected path – title, meta, numbered step titles (done steps ticked),
 *        the main button (Start this learning path / Continue at step N) and a link to the overview page.
 * Phone: the list first; tapping a path shows its preview full width with a Back button.
 *
 * Data: /learning-paths/index.json, fetched the first time the tab is opened and kept in memory.
 * The registry is never imported here – this view is part of every page bundle.
 */

let listCache = null;

async function loadList() {
  if (listCache) return listCache;
  try {
    const response = await fetch(`${PATHS_SETTINGS.runtimeBase}/index.json`);
    if (!response.ok) return null;
    const data = await response.json();
    if (Array.isArray(data)) listCache = data;
    return listCache;
  } catch {
    return null;
  }
}

export function formatMinutes(minutes) {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (!hours) return fillText(PATHS_TEXT.aboutMinutes, { m: rest });
  return rest ? fillText(PATHS_TEXT.aboutHoursMinutes, { h: hours, m: rest }) : fillText(PATHS_TEXT.aboutHours, { h: hours });
}

function capitalize(text) {
  const value = String(text || '').replace(/-/g, ' ');
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function pathMeta(entry) {
  return [capitalize(entry.subject), fillText(PATHS_TEXT.stepsCount, { n: entry.steps.length }), formatMinutes(entry.totalMinutes), capitalize(entry.level)]
    .filter(Boolean).join(' · ');
}

export function TierBadge({ tier = 'free' }) {
  const pro = tier === 'pro';
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, marginLeft: 6, verticalAlign: 'middle',
      background: pro ? TOKENS.ink : TOKENS.surface2, color: pro ? TOKENS.white : TOKENS.slate,
    }}>{pro ? PATHS_TEXT.tierPro : PATHS_TEXT.tierFree}</span>
  );
}

export default function PathsPaletteView({ filter = '', isMobile = false }) {
  const search = useSiteSearch();
  const learningPath = useLearningPath();
  const { activePathId, allProgress = {}, doneSteps, startPath } = learningPath;

  const [list, setList] = useState(listCache);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showPreview, setShowPreview] = useState(false); // phone only

  useEffect(() => {
    let cancelled = false;
    loadList().then((data) => {
      if (cancelled) return;
      if (data) setList(data);
      else setFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const needle = filter.trim().toLowerCase();
  const visible = useMemo(() => {
    if (!list) return [];
    if (!needle) return list;
    return list.filter((entry) => [entry.title, entry.subject, entry.intent].join(' ').toLowerCase().includes(needle));
  }, [list, needle]);

  // The path to continue: the active one, else the one visited last.
  const continueId = useMemo(() => {
    if (activePathId && allProgress[activePathId]) return activePathId;
    const ids = Object.keys(allProgress);
    const stamp = (id) => String((allProgress[id].lastPosition || {}).at || allProgress[id].started || '');
    return ids.sort((a, b) => stamp(b).localeCompare(stamp(a)))[0] || null;
  }, [activePathId, allProgress]);

  if (failed) {
    return <div role="status" style={{ flex: 1, padding: 28, fontSize: 14, color: TOKENS.muted }}>{PATHS_TEXT.prepare}</div>;
  }
  if (!list) {
    return <div role="status" style={{ flex: 1, padding: 28, fontSize: 14, color: TOKENS.muted }}>{PATHS_TEXT.loadingList}</div>;
  }

  const placeOf = (entry) => {
    const progress = allProgress[entry.id];
    if (!progress) return null;
    const index = Math.max(0, entry.steps.findIndex((step) => step.id === progress.currentStepId));
    const done = entry.steps.filter((step) => !!doneSteps[step.id]).length;
    return { stepNumber: index + 1, stepTitle: entry.steps[index] ? entry.steps[index].title : '', done, fraction: entry.steps.length ? done / entry.steps.length : 0 };
  };

  const start = (entry) => {
    search.closeSearch();
    startPath(entry.id);
  };

  const selected = visible.find((entry) => entry.id === selectedId) || visible[0] || null;
  const continueEntry = list.find((entry) => entry.id === continueId) || null;
  const continuePlace = continueEntry ? placeOf(continueEntry) : null;

  const listPane = (
    <div style={{
      width: isMobile ? '100%' : 430, flex: isMobile ? 1 : 'none', overflowY: 'auto', padding: 16, boxSizing: 'border-box',
      borderRight: isMobile ? 0 : `1px solid ${TOKENS.line}`,
    }}>
      {continueEntry && continuePlace && !needle ? (
        <div className="lmc-path-continue" style={{
          display: 'flex', gap: 14, alignItems: 'center', padding: 16, borderRadius: 14, marginBottom: 20,
          border: `1px solid ${TOKENS.brandLine}`, background: TOKENS.brandTint, flexWrap: isMobile ? 'wrap' : 'nowrap',
        }}>
          <ProgressRing size={48} fraction={continuePlace.fraction} strokeWidth={5} label={`${Math.round(continuePlace.fraction * 100)}%`} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <Kicker icon={false}>{PATHS_TEXT.continueYourPath}</Kicker>
            <div style={{ fontWeight: 700, fontSize: 16, marginTop: 2, color: TOKENS.ink }}>{continueEntry.title}</div>
            <div style={{ fontSize: 13, color: TOKENS.muted }}>
              {fillText(PATHS_TEXT.yourPlaceLine, { n: continuePlace.stepNumber, title: continuePlace.stepTitle })}
            </div>
          </div>
          <button type="button" className="lmc-path-btn-primary" onClick={() => start(continueEntry)} style={{ ...buttonStyle('primary'), flex: 'none' }}>
            {PATHS_TEXT.continueLabel}
          </button>
        </div>
      ) : null}

      <Kicker gray icon={false} style={{ marginBottom: 10 }}>{PATHS_TEXT.allPaths}</Kicker>
      {visible.length === 0 ? (
        <div style={{ fontSize: 14, color: TOKENS.muted, padding: '8px 2px' }}>{PATHS_TEXT.noPathsMatch}</div>
      ) : visible.map((entry) => {
        const isSelected = !isMobile && selected && selected.id === entry.id;
        return (
          <button
            key={entry.id}
            type="button"
            className="lmc-path-card"
            aria-pressed={isSelected}
            onClick={() => { setSelectedId(entry.id); setShowPreview(true); }}
            style={{
              display: 'flex', gap: 12, alignItems: 'center', width: '100%', textAlign: 'left', padding: 12, borderRadius: 12,
              border: `1px solid ${isSelected ? TOKENS.brand : TOKENS.line}`, background: TOKENS.white, marginBottom: 8,
              fontFamily: 'inherit', cursor: 'pointer', color: TOKENS.ink,
            }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 700, fontSize: 14.5 }}>
                {entry.title}
                <TierBadge tier={entry.tier} />
              </span>
              <span style={{ display: 'block', fontSize: 12.5, color: TOKENS.muted, marginTop: 2 }}>{pathMeta(entry)}</span>
            </span>
            <ChevronIcon direction="right" size={16} style={{ color: TOKENS.slate }} />
          </button>
        );
      })}
    </div>
  );

  let previewPane = null;
  if (selected) {
    const place = placeOf(selected);
    let mainLabel = PATHS_TEXT.startThisPath;
    if (place) mainLabel = fillText(PATHS_TEXT.continueAtStep, { n: place.stepNumber });
    else if (selected.tier === 'pro') mainLabel = PATHS_TEXT.tryFirstSteps;
    previewPane = (
      <div style={{ flex: 1, minWidth: 0, overflowY: 'auto', padding: isMobile ? 16 : '22px 24px', background: TOKENS.surface, boxSizing: 'border-box' }}>
        {isMobile ? (
          <button type="button" className="lmc-path-link" onClick={() => setShowPreview(false)} style={{ ...linkButtonStyle(), color: TOKENS.slate, marginBottom: 12 }}>
            <ChevronIcon direction="left" size={15} />
            {PATHS_TEXT.back}
          </button>
        ) : null}
        <Kicker gray>{PATHS_TEXT.feature}</Kicker>
        <div style={{ fontSize: 20, fontWeight: 700, margin: '4px 0 2px', color: TOKENS.ink }}>
          {selected.title}
          <TierBadge tier={selected.tier} />
        </div>
        <div style={{ fontSize: 13, color: TOKENS.muted }}>{pathMeta(selected)}</div>
        {selected.intent ? <div style={{ fontSize: 14, color: TOKENS.body, marginTop: 8 }}>{selected.intent}</div> : null}
        <ol style={{ listStyle: 'none', padding: 0, margin: '12px 0 18px' }}>
          {selected.steps.map((step, index) => {
            const done = !!doneSteps[step.id];
            return (
              <li key={step.id} style={{ padding: '8px 0', borderBottom: `1px solid ${TOKENS.line}`, fontSize: 13.5, display: 'flex', gap: 10, alignItems: 'center', color: TOKENS.body }}>
                <span style={{ color: done ? TOKENS.brand : TOKENS.dim, fontWeight: 700, width: 16, flex: 'none', display: 'grid', placeItems: 'center' }}>
                  {done ? <CheckIcon size={12} /> : index + 1}
                </span>
                <span>{step.title}{done ? <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}> (done)</span> : null}</span>
              </li>
            );
          })}
        </ol>
        <button type="button" className="lmc-path-btn-primary" onClick={() => start(selected)} style={{ ...buttonStyle('primary'), width: '100%' }}>
          {mainLabel}
        </button>
        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <a className="lmc-path-link" href={`${PATHS_SETTINGS.hubRoute}/${selected.id}`} style={linkButtonStyle()}>
            {PATHS_TEXT.seeOverview}
            <ChevronIcon direction="right" size={14} />
          </a>
        </div>
      </div>
    );
  }

  const css = `${PATH_BUTTON_CSS}
.lmc-path-card:hover { border-color: ${TOKENS.brandLine} !important; }
.lmc-path-card:focus-visible { outline: 2px solid ${TOKENS.brand}; outline-offset: 2px; }`;

  return (
    <div style={{ flex: 1, display: 'flex', minHeight: 0, minWidth: 0 }}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {isMobile ? (showPreview && previewPane ? previewPane : listPane) : (
        <>
          {listPane}
          {previewPane}
        </>
      )}
    </div>
  );
}
