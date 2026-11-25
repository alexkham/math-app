'use client';
import React from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { ChevronIcon, HistoryIcon } from '../site-search/searchIcons';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT, fillText } from './pathsConfig';
import { dayKey } from './progressStore';
import { linkButtonStyle, Kicker } from './PathUi';

/**
 * PathGuideJourney: the "Your journey" view of the docked guide. See PathGuideJourneyDocs.md.
 *
 *   <PathGuideJourney onBack={() => …} />
 *
 * Three small numbers (time on the path, day streak, reviews taken), the route so far as chips
 * in the order things happened, and a short log grouped by day. Everything is read from the
 * progress of the active path: `events` (last 200), `secondsOnPath` and `days`.
 */

/** 2820 → '47m', 3900 → '1h 5m', 40 → '1m' (anything under a minute still counts as one once started) */
export function formatDuration(seconds) {
  const total = Math.max(0, Math.floor((Number(seconds) || 0) / 60));
  if (seconds > 0 && total === 0) return fillText(PATHS_TEXT.durationMinutes, { m: 1 });
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (!hours) return fillText(PATHS_TEXT.durationMinutes, { m: minutes });
  return minutes ? fillText(PATHS_TEXT.durationHoursMinutes, { h: hours, m: minutes }) : fillText(PATHS_TEXT.durationHours, { h: hours });
}

/** Days in a row that end today or yesterday. `days` holds 'YYYY-MM-DD' keys in local time. */
export function dayStreak(days, now = new Date()) {
  const visited = new Set(Array.isArray(days) ? days : []);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!visited.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (visited.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** The route as it happened: every step that was started, with short reviews in between. */
export function buildRoute(events, titleOf) {
  const route = [];
  const push = (item) => {
    const last = route[route.length - 1];
    if (last && last.kind === item.kind && last.label === item.label) return;
    route.push(item);
  };
  (events || []).forEach((event) => {
    if (event.t === 'step-start' && event.stepId) push({ kind: 'step', label: titleOf(event.stepId) });
    if (event.t === 'review') {
      push({ kind: 'review', label: (event.data && event.data.title) || PATHS_TEXT.reviewPageTitle });
      if (event.stepId) push({ kind: 'step', label: titleOf(event.stepId) }); // back to the step afterwards
    }
  });
  return route;
}

/** One short line per event worth showing; task ticks are left out to keep the log short. */
function logLine(event, numberOf, isFirstStepStart) {
  const n = event.stepId ? numberOf(event.stepId) : 0;
  switch (event.t) {
    case 'start':
      return PATHS_TEXT.logStarted;
    case 'step-start':
      return isFirstStepStart || !n ? null : fillText(PATHS_TEXT.logStepStarted, { n });
    case 'finish-step':
      return n ? fillText(PATHS_TEXT.logStepFinished, { n }) : null;
    case 'checkpoint': {
      const data = event.data || {};
      return fillText(data.passed ? PATHS_TEXT.logCheckpointPassed : PATHS_TEXT.logCheckpointFailed, { score: data.score, total: data.total });
    }
    case 'review':
      return PATHS_TEXT.logReview;
    case 'ask':
      return PATHS_TEXT.logAsked;
    default:
      return null;
  }
}

function dayLabel(key, todayKey) {
  if (key === todayKey) return PATHS_TEXT.today;
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function clockTime(iso) {
  const date = new Date(iso);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export default function PathGuideJourney({ onBack }) {
  const learningPath = useLearningPath();
  const { progress, path, steps } = learningPath;
  if (!progress || !path) return null;

  const allSteps = path.steps || [];
  const titleOf = (stepId) => (allSteps.find((step) => step.id === stepId) || {}).title || stepId;
  const numberOf = (stepId) => steps.findIndex((step) => step.id === stepId) + 1;

  const events = progress.events || [];
  const reviewCount = events.filter((event) => event.t === 'review').length;
  const streak = dayStreak(progress.days);
  const route = buildRoute(events, titleOf);

  // Log: newest day first, oldest line first inside a day.
  const todayKey = dayKey();
  const groups = [];
  let seenFirstStepStart = false;
  events.forEach((event) => {
    const isFirstStepStart = event.t === 'step-start' && !seenFirstStepStart;
    if (event.t === 'step-start') seenFirstStepStart = true;
    const text = logLine(event, numberOf, isFirstStepStart);
    if (!text) return;
    const key = dayKey(new Date(event.at));
    let group = groups.find((item) => item.key === key);
    if (!group) {
      group = { key, lines: [] };
      groups.push(group);
    }
    group.lines.push({ time: clockTime(event.at), text });
  });
  groups.sort((a, b) => b.key.localeCompare(a.key));

  const stats = [
    [formatDuration(progress.secondsOnPath), PATHS_TEXT.statTime],
    [fillText(streak === 1 ? PATHS_TEXT.statDay : PATHS_TEXT.statDays, { n: streak }), PATHS_TEXT.statStreak],
    [String(reviewCount), reviewCount === 1 ? PATHS_TEXT.statReview : PATHS_TEXT.statReviews],
  ];
  const sectionLabel = { fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: TOKENS.muted, margin: '16px 0 6px' };

  return (
    <section aria-label={PATHS_TEXT.yourJourney}>
      <button type="button" className="lmc-path-link" onClick={onBack} style={{ ...linkButtonStyle(), color: TOKENS.slate, fontSize: 13.5, marginBottom: 12 }}>
        <ChevronIcon direction="left" size={15} />
        {PATHS_TEXT.back}
      </button>
      <Kicker gray icon={false} style={{ marginBottom: 10 }}>
        <HistoryIcon size={12} />
        {PATHS_TEXT.yourJourney}
      </Kicker>

      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {stats.map(([value, label]) => (
          <div key={label} style={{ flex: 1, minWidth: 0, border: `1px solid ${TOKENS.line}`, borderRadius: 10, padding: '9px 10px' }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: TOKENS.ink }}>{value}</div>
            <div style={{ fontSize: 11.5, color: TOKENS.muted }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ ...sectionLabel, marginTop: 0 }}>{PATHS_TEXT.routeSoFar}</div>
      <ol style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, margin: '0 0 6px', padding: 0, listStyle: 'none' }}>
        {route.map((item, index) => {
          const isNow = index === route.length - 1;
          let chip = { background: TOKENS.surface2, color: TOKENS.body, fontWeight: 400 };
          if (item.kind === 'review') chip = { background: TOKENS.navyTint, color: TOKENS.navy, fontWeight: 400 };
          if (isNow) chip = { background: TOKENS.brand, color: TOKENS.white, fontWeight: 600 };
          return (
            <li key={index} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {index > 0 ? <span aria-hidden="true" style={{ color: TOKENS.dim, fontSize: 12 }}>→</span> : null}
              <span style={{ fontSize: 12.5, padding: '4px 9px', borderRadius: 999, ...chip }}>{item.label}</span>
            </li>
          );
        })}
      </ol>

      {groups.map((group) => (
        <div key={group.key}>
          <div style={sectionLabel}>{dayLabel(group.key, todayKey)}</div>
          {group.lines.map((line, index) => (
            <div key={index} style={{ display: 'flex', gap: 10, padding: '5px 0', fontSize: 13.5, color: TOKENS.body, lineHeight: 1.45 }}>
              <span style={{ color: TOKENS.dim, fontSize: 12, minWidth: 40, paddingTop: 1 }}>{line.time}</span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
