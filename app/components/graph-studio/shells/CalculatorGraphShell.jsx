// Graph Studio — shell: Calculator with graph
//
// A computing tool whose result is drawn: derivative, tangent line,
// roots, integral, area between curves. The reader types the function
// (and the numbers the task needs); the answer, a short account of how
// it was found, and the graph follow as they type. What the tool works
// out is written into the scene as generated rows (read-only) and marks.
//
//   <CalculatorGraphShell task="tangent" initial={{ f: 'x^2/2', x0: 1 }} />    one tool
//   <CalculatorGraphShell tasks={['derivative', 'tangent', 'integral']} />    a choice of tools
//
// Props:
//   task / tasks     one task, or the ones to choose between (default: all)
//   initial          starting input { f, g, a, b, h, k, x0 }; a number may be text such as '2pi' or '1/3'
//   calculatorHref   address of a Calculator page: adds "Open in Calculator"
//   input            'math' (default) or 'text' (plain text boxes, for recorded demos)
//   height
//
// A task entry with `lists: true` takes lists of numbers in its two boxes: they become plain text
// boxes (labelled by `boxLabels` and `fieldTex`) and no row is drawn for them.
// An answer may carry `view` (the whole starting view) or `fit` (how far its picture reaches from the origin); the view then
// zooms out in steps so that all of it is on screen.
//
// Like every shell it holds no math: the answers come from computeTask
// (engine/compute.js).

import React, { useState, useMemo, useRef, useCallback, useEffect } from 'react';
import Graph from '../graph/Graph.jsx';
import GraphToolbar from './parts/GraphToolbar.jsx';
import FullscreenFrame, { useFullscreen } from './parts/FullscreenFrame.jsx';
import ExportModal from './parts/ExportModal.jsx';
import MathInput from './parts/MathInput.jsx';
import { Tex } from './parts/MathText.jsx';
import RichText, { Heading } from './parts/RichText.jsx';
import { createScene, computeTask, TASKS, sceneHash, rowToTex, scanDefinitions } from '../engine/index.js';
import { getTheme } from '../themes/themes.js';

const LOOK = {
  navy: '#06357A', blue: '#2563EB', amber: '#B45309', text: '#1e293b', muted: '#64748b',
  border: '#e2e8f0', soft: '#f8fafc', tint: '#eff6ff', white: '#ffffff', warn: '#b45309',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};
const DEFAULT_INPUT = { f: 'x^3 - 3x', g: 'x', a: -1, b: 2, h: 0, k: 0, x0: 1 };
const HOME = { cx: 0, cy: 0, ux: 0.025, uy: 0.025 };
const NO_DRAG = { dragPoints: false, select: false };
const NO_SPECIALS = { specialPoints: 'none' };
const TOOLBAR = { zoom: true, home: true, equalScale: true, grid: false, axes: false, theme: false, fullscreen: true, export: true };
const NUMBER_LABEL = { a: 'From a', b: 'To b', h: 'h', k: 'k', x0: 'At x₀' };
const NUMBER_KEYS = ['a', 'b', 'h', 'k', 'x0'];
// What a number box holds: 2.5, -3, 1/3, pi, 2pi, pi/2, -3pi/4, e, and an angle in degrees
// (150deg, 150°), which is turned into radians. NaN when it cannot be read.
function readNumber(text) {
  let t = String(text).replace(/−/g, '-').replace(/π/g, 'pi').replace(/\s|\*/g, '').toLowerCase();
  const degrees = /(deg|degrees|°)$/.exec(t);
  if (degrees) { const v = readNumber(t.slice(0, -degrees[0].length)); return (v * Math.PI) / 180; }
  const m = /^(-?)(\d*\.?\d*)(pi|e)?(?:\/(\d+\.?\d*))?$/.exec(t);
  if (!m || (m[2] === '' && !m[3]) || m[2] === '.') return NaN;
  const v = (m[2] === '' ? 1 : Number(m[2])) * (m[3] === 'pi' ? Math.PI : m[3] === 'e' ? Math.E : 1) / (m[4] === undefined ? 1 : Number(m[4]));
  return (m[1] ? -1 : 1) * v;
}

export default function CalculatorGraphShell(props) {
  const { task: oneTask, tasks: taskList, initial, calculatorHref, linkParam = 'scene', height = 620, style, input: inputMode = 'math' } = props;
  // inputMode 'text': plain text boxes instead of the math editor (recorded demos type into those)
  const Field = ({ value, onChange, ariaLabel, placeholder, accent }) => (inputMode === 'text' || (task && task.lists)
    ? <input type="text" value={value} onChange={ev => onChange(ev.target.value)} aria-label={ariaLabel} placeholder={placeholder} spellCheck={false} autoComplete="off"
        style={{ width: '100%', border: 'none', outline: 'none', background: 'transparent', fontSize: 16, fontFamily: '"Cambria Math", Cambria, serif', color: LOOK.navy, padding: '6px 0' }} />
    : <MathInput value={value} onChange={onChange} ariaLabel={ariaLabel} placeholder={placeholder} fontSize={16} color={LOOK.navy} accent={accent} />);
  const theme = useMemo(() => getTheme('lesson'), []);
  const fs = useFullscreen();
  const graphRef = useRef(null);

  const tasks = useMemo(() => {
    const ids = oneTask ? [oneTask] : taskList || TASKS.map(t => t.id);
    return ids.map(id => TASKS.find(t => t.id === id)).filter(Boolean);
  }, [oneTask, taskList]);
  const [taskId, setTaskId] = useState(tasks[0] ? tasks[0].id : 'derivative');
  const task = tasks.find(t => t.id === taskId) || tasks[0];
  // a starting number may be given as text ('2pi'): the box shows it as written
  const [input, setInput] = useState(() => { const o = { ...DEFAULT_INPUT, ...(initial || {}) }; for (const k of NUMBER_KEYS) if (typeof o[k] === 'string') o[k] = readNumber(o[k]); return o; });
  const [numText, setNumText] = useState(() => Object.fromEntries(NUMBER_KEYS.map(k => [k, String((initial && initial[k]) ?? DEFAULT_INPUT[k])])));
  const home = (task && task.view) || HOME;        // a task may bring its own starting view
  const [view, setView] = useState(home);
  const [exportOpen, setExportOpen] = useState(false);

  const setText = useCallback((k, t) => {
    setNumText(p => ({ ...p, [k]: t }));
    const v = readNumber(t);
    if (Number.isFinite(v)) setInput(p => ({ ...p, [k]: v }));
  }, []);

  // ---------- the answer; while the input cannot be read the last good one stays ----------
  const result = useMemo(() => computeTask(task.id, input), [task, input]);
  const lastGood = useRef({});
  if (result.ok) lastGood.current[task.id] = result;
  const shown = result.ok ? result : lastGood.current[task.id] || null;

  // an answer may say how large its picture is (`fit`, in units from the origin): the view is
  // set so that all of it shows, zooming in for a small picture and out for a large one. The sizes go in steps, so the view does not twitch as numbers are typed.
  const fitStep = shown && Number.isFinite(shown.fit) ? Math.max(-3, Math.ceil(Math.log2((shown.fit * 1.25) / 5.5))) : null;
  useEffect(() => {
    if (fitStep === null) return;
    const u = 0.02 * Math.pow(2, fitStep);
    setView({ cx: 0, cy: 0, ux: u, uy: u });
  }, [fitStep, task.id]);
  // ... or the whole view, when its picture is not centred on the origin (a bar chart of data)
  const viewKey = shown && shown.view ? JSON.stringify(shown.view) : null;
  useEffect(() => { if (viewKey) setView(JSON.parse(viewKey)); }, [viewKey, task.id]);

  // ---------- the scene: the reader's rows, then what the tool generated ----------
  const scene = useMemo(() => {
    // a task may ask for the reader's own curve to be drawn lightly, or not at all
    const rows = task.noF || task.lists ? [] : [{ id: 'f', text: `f(x) = ${input.f}`, color: LOOK.blue, width: 2.5, ...((shown && shown.base) || {}) }];
    for (const r of (shown && shown.rows) || []) rows.push({ ...r, lock: 'readonly' });
    return { ...createScene({ expressions: rows, settings: { theme: 'lesson' } }), view };
  }, [input.f, shown, view, task]);
  const onSceneChange = useCallback(next => setView(next.view), []);

  const legend = useMemo(() => {
    const names = scanDefinitions(scene.expressions.map(e => e.text));
    return scene.expressions.filter(e => !e.hidden).map(e => ({ id: e.id, color: e.color, generated: e.id !== 'f', tex: e.tex || rowToTex(e.text, names) }));
  }, [scene]);

  const calculatorLink = calculatorHref && shown
    ? calculatorHref + sceneHash({ expressions: scene.expressions.map(({ lock, tex, label, ...e }) => e), view }, linkParam || 'scene')
    : null;

  const full = fs.isFull;
  const box = bad => ({ display: 'flex', alignItems: 'center', minHeight: 40, boxSizing: 'border-box', padding: '4px 10px', background: LOOK.white, border: `1px solid ${bad ? LOOK.warn : LOOK.border}`, borderRadius: 6 });
  const badF = !result.ok && /^f\(x\)/.test(result.error || '');
  const badG = !result.ok && /^g\(x\)/.test(result.error || '');

  return (
    <FullscreenFrame fs={fs} theme="lesson">
      <div className={full ? 'gs-cg gs-cg-full' : 'gs-cg'}
        style={{ height: full ? '100%' : height, fontFamily: LOOK.font, color: LOOK.text, background: LOOK.white, border: full ? 'none' : `1px solid ${LOOK.border}`, borderRadius: full ? 0 : 10, ...(style || {}) }}>

        {/* ---------- left: the task, the input, the answer ---------- */}
        <div className="gs-cg-side" style={{ borderRight: `1px solid ${LOOK.border}`, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0 }}>
          <div style={{ padding: '12px 14px', borderBottom: `1px solid ${LOOK.border}`, background: LOOK.soft }}>
            {tasks.length > 1 ? (
              <div role="tablist" aria-label="What to work out" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {tasks.map(t => (
                  <button key={t.id} type="button" role="tab" aria-selected={t.id === task.id} onClick={() => setTaskId(t.id)}
                    style={{ padding: '5px 10px', fontSize: 12.5, fontWeight: 600, fontFamily: LOOK.font, borderRadius: 6, cursor: 'pointer', border: `1px solid ${t.id === task.id ? LOOK.blue : LOOK.border}`, background: t.id === task.id ? LOOK.blue : LOOK.white, color: t.id === task.id ? LOOK.white : LOOK.text }}>
                    {t.label}
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ fontSize: 15, fontWeight: 700, color: LOOK.navy }}>{task.label}</div>
            )}

            <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
              {!task.noF && (
              <label style={{ display: 'grid', gridTemplateColumns: '52px minmax(0, 1fr)', alignItems: 'center', gap: 8, margin: 0 }}>
                <span style={{ fontSize: 14, color: LOOK.blue }}><Tex tex={(task.fieldTex && task.fieldTex.f) || 'f(x) ='} /></span>
                <div style={box(badF)}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {Field({ value: input.f, onChange: t => setInput(p => ({ ...p, f: t })), ariaLabel: (task.boxLabels && task.boxLabels.f) || 'The function f(x)', placeholder: task.lists ? 'numbers, separated by commas' : 'type a function of x', accent: LOOK.blue })}
                  </div>
                </div>
              </label>
              )}
              {task.needs.includes('g') && (
                <label style={{ display: 'grid', gridTemplateColumns: '52px minmax(0, 1fr)', alignItems: 'center', gap: 8, margin: 0 }}>
                  <span style={{ fontSize: 14, color: LOOK.amber }}><Tex tex={(task.fieldTex && task.fieldTex.g) || 'g(x) ='} /></span>
                  <div style={box(badG)}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      {Field({ value: input.g, onChange: t => setInput(p => ({ ...p, g: t })), ariaLabel: (task.boxLabels && task.boxLabels.g) || 'The second function g(x)', placeholder: task.lists ? 'numbers, separated by commas' : 'type a second function of x', accent: LOOK.amber })}
                    </div>
                  </div>
                </label>
              )}
              {task.needs.filter(k => NUMBER_KEYS.includes(k)).length > 0 && (
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {task.needs.filter(k => NUMBER_KEYS.includes(k)).map(k => (
                    <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: LOOK.muted, margin: 0 }}>
                      {(task.labels && task.labels[k]) || NUMBER_LABEL[k]}
                      <input type="text" inputMode="decimal" value={numText[k]} onChange={ev => setText(k, ev.target.value)} aria-label={(task.labels && task.labels[k]) || NUMBER_LABEL[k]}
                        style={{ width: 72, padding: '6px 8px', fontSize: 14, fontFamily: LOOK.font, color: LOOK.navy, border: `1px solid ${Number.isFinite(readNumber(numText[k])) ? LOOK.border : LOOK.warn}`, borderRadius: 6 }} />
                    </label>
                  ))}
                </div>
              )}
            </div>
            {/* the place of the message is kept, so that nothing jumps */}
            <div role="status" style={{ minHeight: 18, marginTop: 6, fontSize: 12, lineHeight: 1.4, color: LOOK.warn }}>
              {!result.ok && result.error ? `${result.error}${shown ? ' The answer below is for the last input that worked.' : ''}` : ''}
            </div>
          </div>

          <div className="gs-cg-answer" aria-live="polite" style={{ flex: '1 1 0', minHeight: 0, overflowY: 'auto', padding: '12px 14px', fontSize: 14, lineHeight: 1.55, opacity: result.ok ? 1 : 0.5 }}>
            {shown && (
              <>
                {shown.result.map((r, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: LOOK.muted }}>{r.label}</div>
                    <div style={{ marginTop: 4, padding: '8px 10px', background: LOOK.tint, borderRadius: 6, fontSize: 16, overflowX: 'auto', overflowY: 'hidden' }}><Tex tex={`\\displaystyle ${r.tex}`} /></div>
                  </div>
                ))}
                <Heading>How it was found</Heading>
                <RichText lines={shown.steps} />
                {shown.rows.length > 0 && (
                  <>
                    <Heading>Drawn by the tool</Heading>
                    {shown.rows.map(r => (
                      <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', marginBottom: 4, border: `1px dashed ${LOOK.border}`, borderRadius: 6, background: LOOK.soft, fontSize: 14 }}>
                        <span style={{ width: 16, height: 0, borderTop: `2px solid ${r.color}`, flexShrink: 0 }} />
                        <span style={{ minWidth: 0, overflowX: 'auto' }}><Tex tex={r.tex || rowToTex(r.text, scanDefinitions(scene.expressions.map(e => e.text)))} /></span>
                        <span style={{ marginLeft: 'auto', fontSize: 11, color: LOOK.muted, whiteSpace: 'nowrap' }}>read-only</span>
                      </div>
                    ))}
                  </>
                )}
              </>
            )}
          </div>

          {calculatorLink && (
            <div className="gs-cg-link" style={{ padding: '10px 14px', borderTop: `1px solid ${LOOK.border}` }}>
              <a href={calculatorLink} target="_blank" rel="noopener" style={{ fontSize: 13, fontWeight: 600, color: LOOK.blue, textDecoration: 'none' }}>Open in Calculator →</a>
            </div>
          )}
        </div>

        {/* ---------- right: the graph ---------- */}
        <div className="gs-cg-graph" style={{ position: 'relative', minWidth: 0, minHeight: 0, background: theme.background }}>
          <Graph ref={graphRef} scene={scene} onSceneChange={onSceneChange} theme="lesson"
            annotations={(shown && shown.marks) || []} overlays={NO_SPECIALS} interaction={NO_DRAG}
            ariaLabel={task.noF || task.lists ? task.label : `${task.label} of f(x) = ${input.f}`}
            style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} />
          <div style={{ position: 'absolute', left: 10, top: 10, maxWidth: 'calc(100% - 70px)', padding: '7px 10px', background: 'rgba(255, 255, 255, 0.95)', border: `1px solid ${LOOK.border}`, borderRadius: 6, fontSize: 13, display: 'grid', gap: 5, pointerEvents: 'none' }}>
            {legend.map(row => (
              <div key={row.id} style={{ display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap', overflow: 'hidden' }}>
                <span style={{ width: 18, height: 0, borderTop: `2px solid ${row.color}`, flexShrink: 0 }} />
                <Tex tex={row.tex} />
              </div>
            ))}
          </div>
          <div className="gs-cg-tools" style={{ position: 'absolute', right: 10, bottom: 10 }}>
            <GraphToolbar graphRef={graphRef} scene={scene} onSceneChange={onSceneChange} homeView={home} theme="lesson"
              controls={TOOLBAR} fullscreen={fs} onExport={() => setExportOpen(true)}
              style={{ flexDirection: 'column', flexWrap: 'nowrap', gap: 4, padding: 4, border: `1px solid ${LOOK.border}`, borderRadius: 8 }} />
          </div>
        </div>

        <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} graphRef={graphRef} scene={scene} fileName={task.id} theme="lesson" />

        <style jsx>{`
          .gs-cg {
            display: grid;
            grid-template-columns: 380px minmax(0, 1fr);
            overflow: hidden;
            box-sizing: border-box;
          }
          @media (max-width: 900px) {
            .gs-cg:not(.gs-cg-full) {
              height: auto !important;
            }
            .gs-cg {
              grid-template-columns: minmax(0, 1fr);
              grid-template-rows: auto 340px;
            }
            .gs-cg-side {
              border-right: none !important;
              display: contents !important;
            }
            /* input first, then the graph, then the answer */
            .gs-cg-graph {
              order: 1;
              height: 340px;
            }
            .gs-cg-answer {
              order: 2;
              flex: none !important;
            }
            .gs-cg-link {
              order: 3;
            }
            /* the graph is short here: its buttons go in a row */
            .gs-cg-tools :global([role='toolbar']) {
              flex-direction: row !important;
            }
          }
        `}</style>
      </div>
    </FullscreenFrame>
  );
}
