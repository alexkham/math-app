// Graph Studio — shell: the Scenario player
//
// A prepared sequence: the reader goes through it step by step (Back,
// Next, or a step in the list) or lets it play. Each step changes the
// scene — rows appear, sliders move, the view glides — and says what is
// happening. The scenario is data; see shells/scenarios/secant-to-tangent.js.
//
//   <ScenarioShell scenario={secantToTangent} height={640} />
//
// The data:
//   title, id     name of the scenario; id names exported files
//   scene         a scene document; rows that only hold values are
//                 marked lock: 'hidden-row', rows that come later hidden: true
//   legend        [{ row, tex }] what the legend says for a drawn row
//   derived       quantities for the texts and marks, as in the Concept tool
//   readouts      [{ tex, value, decimals, steps: [3, 6] }] numbers shown on
//                 the graph (steps: from and to which step, counted from 1)
//   marks         teaching marks shown from the start
//   steps         [{ title, text: [lines], show, hide, rows, set, animate,
//                    view, marks, hold }]   (see engine/scenario.js)
//
// Texts: $…$ math, **…** bold, "- " list item, "### " heading, {{…}} a
// value of this moment ({{s | 3}} with three decimals). Like every
// shell it holds no math: steps are worked out by engine/scenario.js,
// values and marks by engine/concept.js.

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import Graph from '../graph/Graph.jsx';
import GraphToolbar from './parts/GraphToolbar.jsx';
import FullscreenFrame, { useFullscreen } from './parts/FullscreenFrame.jsx';
import ExportModal from './parts/ExportModal.jsx';
import { Tex } from './parts/MathText.jsx';
import RichText from './parts/RichText.jsx';
import {
  compileScene, rowToTex, scanDefinitions, conceptText, conceptMarks, conceptScope,
  scenarioState, scenarioTiming, scenarioFrame
} from '../engine/index.js';
import { getTheme } from '../themes/themes.js';

const LOOK = {
  navy: '#06357A', blue: '#2563EB', amber: '#B45309', text: '#1e293b', muted: '#64748b',
  border: '#e2e8f0', soft: '#f8fafc', tint: '#eff6ff', white: '#ffffff',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};
const SPEEDS = [0.5, 1, 2, 4];
const STILL = { pan: false, zoom: false, dragPoints: false, select: false };
const NO_SPECIALS = { specialPoints: 'none' };
const TOOLBAR = { zoom: false, home: false, equalScale: false, grid: false, axes: false, theme: false, fullscreen: true, export: true };

export default function ScenarioShell(props) {
  const { scenario, height = 640, style } = props;
  const theme = useMemo(() => getTheme('lesson'), []);
  const fs = useFullscreen();
  const graphRef = useRef(null);
  const steps = scenario.steps || [];
  const count = steps.length;

  const [index, setIndex] = useState(0);
  const [clock, setClock] = useState(Infinity);       // seconds since arriving at the step
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [exportOpen, setExportOpen] = useState(false);

  // the state at each step, and where the step before left things
  const states = useMemo(() => steps.map((_, i) => scenarioState(scenario, i)), [scenario]); // eslint-disable-line react-hooks/exhaustive-deps
  const ends = useMemo(() => states.map(s => scenarioFrame(s, {}, Infinity)), [states]);
  const state = states[index];
  const from = index > 0 ? { values: ends[index - 1].values, view: ends[index - 1].view } : { values: {}, view: state ? state.base.view : null };
  const timing = useMemo(() => scenarioTiming(scenario, index), [scenario, index]);
  const frame = useMemo(() => (state ? scenarioFrame(state, from, clock) : null), [state, clock]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- moving: Next plays the step's changes, Back and the list jump ----------
  const go = useCallback((i, animate) => {
    const next = Math.max(0, Math.min(count - 1, i));
    setIndex(next);
    setClock(animate ? 0 : Infinity);
  }, [count]);
  const onNext = useCallback(() => {
    if (index >= count - 1) { setPlaying(false); go(0, false); return; }
    go(index + 1, true);
  }, [index, count, go]);
  const onBack = useCallback(() => { setPlaying(false); go(index - 1, false); }, [index, go]);
  const togglePlay = useCallback(() => {
    if (playing) { setPlaying(false); return; }
    if (index >= count - 1 && clock >= timing.stay) go(0, true); else if (!Number.isFinite(clock)) setClock(timing.stay);
    setPlaying(true);
  }, [playing, index, count, clock, timing, go]);

  // the clock runs while the step is still moving, or while playing
  const running = playing || clock < timing.moving;
  useEffect(() => {
    if (!running) return undefined;
    let frameId = 0, last = performance.now();
    const tick = now => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      setClock(c => (Number.isFinite(c) ? c + dt * speed : c));
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [running, speed]);
  // playing: when the step has stayed long enough, on to the next
  useEffect(() => {
    if (!playing || clock < timing.stay) return;
    if (index >= count - 1) { setPlaying(false); return; }
    go(index + 1, true);
  }, [playing, clock, timing, index, count, go]);

  // ---------- what this moment shows ----------
  const scene = frame ? frame.scene : null;
  const functions = useMemo(() => (scene ? compileScene(scene).F : {}), [scene]);
  const scope = useMemo(
    () => (frame ? conceptScope({ values: frame.values, functions, derived: scenario.derived }) : {}),
    [frame, functions, scenario]
  );
  const marks = useMemo(
    () => (state ? conceptMarks(state.marks, scope).map(m => ({ color: LOOK.amber, width: m.type === 'point' ? 2 : 1.25, ...m })) : []),
    [state, scope]
  );
  const legend = useMemo(() => {
    if (!scene) return [];
    const names = scanDefinitions(scene.expressions.map(e => e.text));
    const list = scenario.legend || scene.expressions.filter(e => e.lock !== 'hidden-row').map(e => ({ row: e.id }));
    return list.map(item => {
      const row = scene.expressions.find(e => e.id === item.row);
      if (!row || row.hidden) return null;
      return { id: row.id, color: row.color || LOOK.blue, dashed: !!row.dashed, tex: item.tex || rowToTex(row.text, names) };
    }).filter(Boolean);
  }, [scene, scenario]);

  const onKey = e => {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); onNext(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); onBack(); }
  };

  if (!state || !scene) return null;
  const step = state.step || {};
  const lines = (Array.isArray(step.text) ? step.text : [step.text || '']).map(l => conceptText(l, scope));
  const shownReadouts = (scenario.readouts || []).filter(r => !r.steps || (index + 1 >= r.steps[0] && index + 1 <= r.steps[1]));
  const full = fs.isFull;
  const last = index === count - 1;
  const progress = Number.isFinite(clock) && timing.stay > 0 ? Math.min(1, clock / timing.stay) : 1;
  const pill = (on, disabled) => ({
    padding: '6px 14px', fontSize: 13, fontWeight: 600, fontFamily: LOOK.font, lineHeight: 1.2, borderRadius: 999, whiteSpace: 'nowrap',
    border: `1px solid ${disabled ? LOOK.border : LOOK.blue}`, background: on && !disabled ? LOOK.blue : LOOK.white,
    color: disabled ? '#94a3b8' : on ? LOOK.white : LOOK.blue, cursor: disabled ? 'default' : 'pointer'
  });

  return (
    <FullscreenFrame fs={fs} theme="lesson">
      <div className={full ? 'gs-scen gs-scen-full' : 'gs-scen'} onKeyDown={onKey} tabIndex={-1}
        style={{ height: full ? '100%' : height, fontFamily: LOOK.font, color: LOOK.text, background: LOOK.white, border: full ? 'none' : `1px solid ${LOOK.border}`, borderRadius: full ? 0 : 10, outline: 'none', ...(style || {}) }}>

        <div className="gs-scen-top" style={{ borderBottom: `1px solid ${LOOK.border}`, background: LOOK.soft }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: LOOK.navy, whiteSpace: 'nowrap' }}>{scenario.title}</div>
          <div style={{ fontSize: 12.5, color: LOOK.muted }}>Step {index + 1} of {count}</div>
          <GraphToolbar graphRef={graphRef} scene={scene} onSceneChange={() => {}} theme="lesson"
            controls={TOOLBAR} fullscreen={fs} onExport={() => { setPlaying(false); setExportOpen(true); }}
            style={{ marginLeft: 'auto', padding: 0, border: 'none', background: 'none', flexWrap: 'nowrap' }} />
        </div>

        <div className="gs-scen-body">
          {/* ---------- the graph ---------- */}
          <div className="gs-scen-graph" style={{ position: 'relative', minWidth: 0, minHeight: 0, background: theme.background }}>
            <Graph ref={graphRef} scene={scene} onSceneChange={() => {}} theme="lesson"
              annotations={marks} overlays={NO_SPECIALS} interaction={STILL}
              ariaLabel={`${scenario.title}, step ${index + 1}: ${step.title || ''}`}
              style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} />
            {legend.length > 0 && (
              <div style={{ position: 'absolute', left: 10, top: 10, maxWidth: 'calc(100% - 20px)', padding: '7px 10px', background: 'rgba(255, 255, 255, 0.95)', border: `1px solid ${LOOK.border}`, borderRadius: 6, fontSize: 13, display: 'grid', gap: 5, pointerEvents: 'none' }}>
                {legend.map(row => (
                  <div key={row.id} style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', overflow: 'hidden' }}>
                    <span style={{ width: 18, height: 0, borderTop: `2px ${row.dashed ? 'dashed' : 'solid'} ${row.color}`, flexShrink: 0 }} />
                    <Tex tex={row.tex} />
                  </div>
                ))}
              </div>
            )}
            {shownReadouts.length > 0 && (
              <div style={{ position: 'absolute', left: 10, bottom: 10, right: 10, display: 'flex', flexWrap: 'wrap', gap: 6, pointerEvents: 'none' }}>
                {shownReadouts.map((r, i) => (
                  <span key={i} style={{ padding: '2px 9px', fontSize: 12.5, borderRadius: 999, background: '#fff7ed', color: LOOK.amber, border: '1px solid #fed7aa' }}>
                    <Tex tex={`${r.tex} = ${conceptText(`{{${r.value} | ${r.decimals === undefined ? 3 : r.decimals}}}`, scope).replace('—', '\\text{—}')}`} />
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ---------- right: what is said, the controls, the list of steps ---------- */}
          <div className="gs-scen-side" style={{ borderLeft: `1px solid ${LOOK.border}`, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0 }}>
            <div className="gs-scen-text" aria-live="polite" style={{ padding: '14px 16px 8px', fontSize: 14.5, lineHeight: 1.55 }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: LOOK.muted, marginBottom: 4 }}>Step {index + 1}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: LOOK.navy, marginBottom: 8 }}>{step.title}</div>
              <RichText lines={lines} />
            </div>

            <div className="gs-scen-controls" style={{ padding: '10px 14px', borderTop: `1px solid ${LOOK.border}`, borderBottom: `1px solid ${LOOK.border}`, background: LOOK.soft }}>
              <div style={{ height: 3, borderRadius: 2, background: LOOK.border, overflow: 'hidden', marginBottom: 10 }} aria-hidden="true">
                <div style={{ width: `${((index + progress) / count) * 100}%`, height: '100%', background: LOOK.blue }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button type="button" onClick={onBack} disabled={index === 0} style={pill(false, index === 0)}>← Back</button>
                <button type="button" onClick={togglePlay} aria-pressed={playing} title={playing ? 'Pause' : 'Play the steps one after another'}
                  style={{ ...pill(playing, false), width: 38, padding: '6px 0', fontSize: 11 }}>{playing ? '❚❚' : '▶'}</button>
                {/* both labels share one place, so the button keeps its width */}
                <button type="button" onClick={onNext} style={{ ...pill(true, false), marginLeft: 'auto', display: 'inline-grid' }}>
                  <span style={{ gridArea: '1 / 1', visibility: last ? 'hidden' : 'visible' }}>Next →</span>
                  <span style={{ gridArea: '1 / 1', visibility: last ? 'visible' : 'hidden' }}>Start again</span>
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                <span style={{ fontSize: 11.5, color: LOOK.muted }}>Speed</span>
                {SPEEDS.map(s => (
                  <button key={s} type="button" onClick={() => setSpeed(s)} aria-pressed={speed === s}
                    style={{ padding: '2px 7px', minWidth: 0, fontSize: 11.5, fontFamily: LOOK.font, borderRadius: 5, cursor: 'pointer', border: `1px solid ${speed === s ? LOOK.blue : LOOK.border}`, background: speed === s ? LOOK.tint : LOOK.white, color: speed === s ? LOOK.blue : LOOK.muted }}>
                    {s}×
                  </button>
                ))}
              </div>
            </div>

            <ol className="gs-scen-list" aria-label="Steps" style={{ listStyle: 'none', margin: 0, padding: '6px 8px', overflowY: 'auto', flex: '1 1 0', minHeight: 0 }}>
              {steps.map((s, i) => (
                <li key={i}>
                  <button type="button" onClick={() => { setPlaying(false); go(i, false); }} aria-current={i === index ? 'step' : undefined}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', padding: '6px 8px', margin: '1px 0', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: LOOK.font, fontSize: 13, background: i === index ? LOOK.tint : 'none', color: i === index ? LOOK.navy : i < index ? LOOK.text : LOOK.muted, fontWeight: i === index ? 600 : 400 }}>
                    <span style={{ width: 20, height: 20, flexShrink: 0, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, border: `1.5px solid ${LOOK.blue}`, background: i === index ? LOOK.blue : i < index ? '#bfd3fb' : LOOK.white, color: i === index ? LOOK.white : LOOK.navy }}>{i + 1}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} graphRef={graphRef} scene={scene} fileName={scenario.id || 'scenario'} theme="lesson" />

        <style jsx>{`
          .gs-scen {
            display: grid;
            grid-template-rows: auto minmax(0, 1fr);
            grid-template-columns: minmax(0, 1fr);
            overflow: hidden;
            box-sizing: border-box;
          }
          .gs-scen-top {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px 16px;
            padding: 8px 12px;
            min-width: 0;
          }
          .gs-scen-body {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 360px;
            min-height: 0;
          }
          @media (max-width: 900px) {
            .gs-scen:not(.gs-scen-full) {
              height: auto !important;
            }
            .gs-scen-body {
              grid-template-columns: minmax(0, 1fr);
              grid-template-rows: 320px auto;
            }
            .gs-scen-side {
              border-left: none !important;
              border-top: 1px solid ${LOOK.border};
            }
            /* the controls stay next to the graph; the text and the list come after them */
            .gs-scen-controls {
              order: 1;
              border-top: none !important;
            }
            .gs-scen-text {
              order: 2;
            }
            .gs-scen-list {
              order: 3;
              flex: none !important;
              border-top: 1px solid ${LOOK.border};
            }
          }
        `}</style>
      </div>
    </FullscreenFrame>
  );
}
