
import React, { useState, useEffect, useRef } from "react";
import { processContent } from "../../../utils/contentProcessor";

// ---------------------------------------------------------------------------
// Scene geometry (pure). A rectangle with sides a + b (top) and c + d (left)
// is marked, cut into four pieces and coloured: ac top-left, bc top-right,
// ad bottom-left, bd bottom-right.
// Returns a flat list of drawing primitives: polygons, lines and texts.
// ---------------------------------------------------------------------------
const W = 760;
const H = 560;
const DIM = "#444";
const A_STROKE = "#2c5d99";
const A_TEXT = "#143a66";
const AB_STROKE = "#d4881a";
// Per piece: [fill, stroke, text]. Order: ac, ad, bc, bd.
const PIECES = [
  { name: "ac", colors: ["#dde9f7", "#2c5d99", "#143a66"] },
  { name: "ad", colors: ["#fdecd0", "#d4881a", "#7a4a08"] },
  { name: "bc", colors: ["#dcefe4", "#2e8b6a", "#14503a"] },
  { name: "bd", colors: ["#f7dde9", "#992c5d", "#66143a"] },
];
const MAX_W = 440;                  // largest drawn width of the rectangle
const MAX_H = 360;                  // largest drawn height
const GAP = 16;                     // final gap between the four pieces

const clamp01 = (x) => Math.max(0, Math.min(1, x));

function buildProductScene({ stage, subT, introT, a, b, c, d, highlight }) {
  const inS0 = stage === 0, inS1 = stage === 1, inS2 = stage === 2, inS3 = stage === 3;
  const px = Math.min(MAX_W / (a + b), MAX_H / (c + d));
  const aPx = a * px, bPx = b * px, cPx = c * px, dPx = d * px;
  const totW = aPx + bPx, totH = cPx + dPx;
  const x0 = (W - totW) / 2 + 20;
  const y0 = (H - totH) / 2 + 25;

  // Stage 0 → 1 : marks and a, b, c, d labels fade in; the a + b and c + d labels slide outward
  // Stage 1 → 2 : the two cut lines grow across the rectangle
  // Stage 2 → 3 : pieces colour in one by one (ac → ad → bc → bd), then move apart
  const splitOpacity = inS0 ? subT : 1;
  const combinedOffset = inS0 ? (32 + 33 * subT) : 65;
  const lineProgress = inS1 ? subT : (inS2 || inS3) ? 1 : 0;
  const t23 = inS2 ? subT : inS3 ? 1 : 0;
  const colourT = [
    clamp01(t23 / 0.14),
    clamp01((t23 - 0.18) / 0.14),
    clamp01((t23 - 0.36) / 0.14),
    clamp01((t23 - 0.54) / 0.14),
  ];
  const sepRaw = clamp01((t23 - 0.76) / 0.24);
  const gap = sepRaw * sepRaw * (3 - 2 * sepRaw) * GAP;
  const xa = x0 + aPx, yc = y0 + cPx;

  const out = [];
  const poly = (pts, fill, stroke, sw, op) => out.push({ kind: "poly", pts, fill, stroke, sw, op });
  const line = (p, q, stroke, sw, op) => out.push({ kind: "line", p, q, stroke, sw, op });
  const text = (p, t, size, fill, op, anchor, weight) => out.push({ kind: "text", p, t, size, fill, op, anchor, weight });
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

  const introOutline = inS0 ? clamp01(introT / 0.4) : 1;
  const introLabel = inS0 ? clamp01((introT - 0.4) / 0.3) : 1;
  const introDims = inS0 ? clamp01((introT - 0.7) / 0.3) : 1;

  // Outer rectangle (fades out when the pieces move apart)
  const outlineOpacity = introOutline * (1 - sepRaw);
  if (outlineOpacity > 0.001) poly(box(x0, y0, totW, totH), "none", A_STROKE, 2.5, outlineOpacity);

  // Cut lines
  if (lineProgress > 0.001 && sepRaw < 0.999) {
    line([xa, y0], [xa, y0 + lineProgress * totH], A_STROKE, 1.5, 1 - sepRaw);
    line([x0, yc], [x0 + lineProgress * totW, yc], A_STROKE, 1.5, 1 - sepRaw);
  }

  // Marks at the split points
  if (splitOpacity > 0.001) {
    line([xa, y0 - 6], [xa, y0 + 6], AB_STROKE, 2.5, splitOpacity * (1 - sepRaw));
    line([x0 - 6, yc], [x0 + 6, yc], AB_STROKE, 2.5, splitOpacity * (1 - sepRaw));
  }

  // The four pieces
  const cells = [
    [x0, y0, aPx, cPx],
    [x0, yc + gap, aPx, dPx],
    [xa + gap, y0, bPx, cPx],
    [xa + gap, yc + gap, bPx, dPx],
  ];
  cells.forEach((cell, n) => {
    const t = colourT[n];
    if (t <= 0.001) return;
    const piece = PIECES[n];
    const op = t * (highlight < 0 || highlight === n ? 1 : 0.15);
    poly(box(cell[0], cell[1], cell[2], cell[3]), piece.colors[0], piece.colors[1], 2, op);
    const minEdge = Math.min(cell[2], cell[3]);
    const size = Math.max(13, Math.min(40, minEdge * 0.3));
    const labelOpacity = clamp01((t - 0.4) / 0.6) * (highlight < 0 || highlight === n ? 1 : 0.15);
    if (labelOpacity > 0.001 && minEdge >= 26) {
      text([cell[0] + cell[2] / 2, cell[1] + cell[3] / 2 + size * 0.34], piece.name, size, piece.colors[2], labelOpacity, "middle", 500);
    }
  });

  // (a+b)(c+d) label inside the rectangle, only in stage 0
  const insideOpacity = (inS0 ? 1 - subT : 0) * introLabel;
  if (insideOpacity > 0.001) {
    const size = Math.max(22, Math.min(46, totW * 0.1));
    text([x0 + totW / 2, y0 + totH / 2 + size * 0.34], "(a+b)(c+d)", size, A_TEXT, insideOpacity, "middle", 500);
  }

  // Dimension lines: horizontal ones sit above the rectangle, vertical ones to its left
  const dimH = (x1, x2, offset, label, color, op) => {
    if (op <= 0.001) return;
    const y = y0 - offset;
    line([x1, y], [x2, y], color, 1.2, op);
    line([x1, y - 5], [x1, y + 5], color, 1.2, op);
    line([x2, y - 5], [x2, y + 5], color, 1.2, op);
    text([(x1 + x2) / 2, y - 8], label, 20, color, op, "middle", 400);
  };
  const dimV = (y1, y2, offset, label, color, op) => {
    if (op <= 0.001) return;
    const x = x0 - offset;
    line([x, y1], [x, y2], color, 1.2, op);
    line([x - 5, y1], [x + 5, y1], color, 1.2, op);
    line([x - 5, y2], [x + 5, y2], color, 1.2, op);
    text([x - 8, (y1 + y2) / 2 + 6], label, 20, color, op, "end", 400);
  };
  const combinedOpacity = introDims * (1 - sepRaw);
  dimH(x0, x0 + totW, combinedOffset, "a + b", DIM, combinedOpacity);
  dimV(y0, y0 + totH, combinedOffset, "c + d", DIM, combinedOpacity);
  dimH(x0, xa, 32, "a", DIM, splitOpacity);
  dimH(xa + gap, x0 + totW + gap, 32, "b", AB_STROKE, splitOpacity);
  dimV(y0, yc, 32, "c", DIM, splitOpacity);
  dimV(yc + gap, y0 + totH + gap, 32, "d", AB_STROKE, splitOpacity);

  return out;
}

export default function ProductOfBinomials({ explanations = null }) {
  const [stage, setStage] = useState(0);
  const [subT, setSubT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [a, setA] = useState(5);
  const [b, setB] = useState(3);
  const [c, setC] = useState(4);
  const [d, setD] = useState(2);
  const [highlight, setHighlight] = useState(-1);

  const stageRef = useRef(stage);
  const subTRef = useRef(subT);
  const playingRef = useRef(false);
  const speedRef = useRef(1);
  const animRef = useRef(null);
  const timerRef = useRef(null);

  // Intro animation: empty scene → outline → label → dims
  const [introT, setIntroT] = useState(0);
  const introRafRef = useRef(null);
  const playIntro = () => {
    if (introRafRef.current) cancelAnimationFrame(introRafRef.current);
    setIntroT(0);
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setIntroT(p);
      if (p < 1) introRafRef.current = requestAnimationFrame(tick);
      else introRafRef.current = null;
    };
    introRafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => { stageRef.current = stage; }, [stage]);
  useEffect(() => { subTRef.current = subT; }, [subT]);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  // Colors shared with the other identity visualizers
  const BG = "#fafaf7";
  const BTN_PRIMARY = "#2c5d99";
  const BTN_SECONDARY = "#6b7a8f";
  const BTN_NEUTRAL = "#888";

  // Stage 0 → 1 : mark the top side as a then b, the left side as c then d
  // Stage 1 → 2 : draw the two cuts
  // Stage 2 → 3 : colour the four pieces one by one, then move them apart
  const baseDuration = (fromStage) => {
    switch (fromStage) {
      case 0: return 1200;
      case 1: return 1100;
      case 2: return 3600;
      default: return 0;
    }
  };
  const transitionDuration = (fromStage) => baseDuration(fromStage) * speedRef.current;
  const restDwell = () => 700 * speedRef.current;

  const stopAll = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);
    animRef.current = null;
    timerRef.current = null;
  };

  const animateInCurrentTransition = (targetSubT, onDone) => {
    stopAll();
    const from = subTRef.current;
    const to = targetSubT;
    if (Math.abs(to - from) < 0.001) { onDone && onDone(); return; }
    const fromStage = stageRef.current;
    if (fromStage >= 3) { onDone && onDone(); return; }
    const fullDur = transitionDuration(fromStage);
    if (fullDur === 0) {
      setSubT(to); subTRef.current = to;
      onDone && onDone();
      return;
    }
    const duration = Math.max(80, fullDur * Math.abs(to - from));
    const startTime = performance.now();
    const startVal = from;
    const stepFn = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = p < 0.5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2)/2;
      const cur = startVal + (to - startVal) * eased;
      setSubT(cur); subTRef.current = cur;
      if (p < 1) animRef.current = requestAnimationFrame(stepFn);
      else { animRef.current = null; onDone && onDone(); }
    };
    animRef.current = requestAnimationFrame(stepFn);
  };

  const stepForwardOnce = (onDone) => {
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage >= 3) { onDone && onDone(false); return; }
    if (curSub >= 0.999) {
      setSubT(0); subTRef.current = 0;
      setStage(curStage + 1); stageRef.current = curStage + 1;
      requestAnimationFrame(() => stepForwardOnce(onDone));
      return;
    }
    animateInCurrentTransition(1, () => {
      const ns = stageRef.current + 1;
      setStage(ns); stageRef.current = ns;
      setSubT(0); subTRef.current = 0;
      onDone && onDone(true);
    });
  };

  const stepBackwardOnce = (onDone) => {
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage <= 0 && curSub <= 0.001) { onDone && onDone(false); return; }
    if (curSub <= 0.001) {
      const ps = curStage - 1;
      setStage(ps); stageRef.current = ps;
      setSubT(1); subTRef.current = 1;
      requestAnimationFrame(() => stepBackwardOnce(onDone));
      return;
    }
    animateInCurrentTransition(0, () => onDone && onDone(true));
  };

  const playLoop = () => {
    if (!playingRef.current) return;
    const curStage = stageRef.current;
    const curSub = subTRef.current;
    if (curStage >= 3 && curSub >= 0.999) { setPlaying(false); playingRef.current = false; return; }
    if (curSub < 0.999) {
      animateInCurrentTransition(1, () => {
        if (!playingRef.current) return;
        const ns = stageRef.current + 1;
        if (ns > 3) { setPlaying(false); playingRef.current = false; return; }
        setStage(ns); stageRef.current = ns;
        setSubT(0); subTRef.current = 0;
        if (ns >= 3) { setPlaying(false); playingRef.current = false; return; }
        timerRef.current = setTimeout(() => {
          if (playingRef.current) playLoop();
        }, restDwell());
      });
    } else {
      const ns = stageRef.current + 1;
      if (ns > 3) { setPlaying(false); playingRef.current = false; return; }
      setStage(ns); stageRef.current = ns;
      setSubT(0); subTRef.current = 0;
      timerRef.current = setTimeout(() => {
        if (playingRef.current) playLoop();
      }, restDwell());
    }
  };

  const onPlay = () => {
    if (stageRef.current >= 3) {
      // already at the end → restart from Step 1
      stopAll();
      setStage(0); stageRef.current = 0;
      setSubT(0); subTRef.current = 0;
      setHighlight(-1);
    }
    setPlaying(true); playingRef.current = true;
    playLoop();
  };
  const onPause = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
  };
  const onStepForward = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
    stepForwardOnce(() => {});
  };
  const onStepBack = () => {
    stopAll();
    setPlaying(false); playingRef.current = false;
    setHighlight(-1);
    stepBackwardOnce(() => {});
  };
  const onReset = () => {
    stopAll();
    setStage(0); stageRef.current = 0;
    setSubT(0); subTRef.current = 0;
    setPlaying(false); playingRef.current = false;
    setHighlight(-1);
    playIntro();
  };

  useEffect(() => {
    playIntro();
    return () => {
      stopAll();
      if (introRafRef.current) cancelAnimationFrame(introRafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const atStart = stage === 0 && subT < 0.001;
  const atEndOfAll = stage === 3 && subT < 0.001;
  const sorted = stage === 3;

  const scene = buildProductScene({ stage, subT, introT, a, b, c, d, highlight: sorted ? highlight : -1 });
  const round = (n) => Math.round(n * 10) / 10;

  const renderScene = () => (
    <g>
      {scene.map((item, index) => {
        if (item.kind === "poly") {
          return (
            <polygon key={index}
              points={item.pts.map((p) => `${round(p[0])},${round(p[1])}`).join(" ")}
              fill={item.fill} stroke={item.stroke} strokeWidth={item.sw}
              strokeLinejoin="round" opacity={item.op}/>
          );
        }
        if (item.kind === "line") {
          return (
            <line key={index}
              x1={round(item.p[0])} y1={round(item.p[1])} x2={round(item.q[0])} y2={round(item.q[1])}
              stroke={item.stroke} strokeWidth={item.sw} opacity={item.op}/>
          );
        }
        return (
          <text key={index} x={round(item.p[0])} y={round(item.p[1])} textAnchor={item.anchor}
            fill={item.fill} fontSize={round(item.size)} fontWeight={item.weight} fontStyle="italic"
            fontFamily="Georgia, serif" opacity={item.op}>
            {item.t}
          </text>
        );
      })}
    </g>
  );

  const stepNumber = stage === 0 ? 1 : stage === 1 ? 2 : stage === 2 ? 3 : 4;
  const titles = {
    1: <>
      We have a rectangle whose sides are <i>a</i> + <i>b</i> and <i>c</i> + <i>d</i>, so its area is exactly (<i>a</i>+<i>b</i>)(<i>c</i>+<i>d</i>).
      That&apos;s the quantity we want to understand — our whole goal is to rewrite this area
      as a sum of simpler pieces.
    </>,
    2: <>
      Mark the top side as &quot;<i>a</i> then <i>b</i>&quot; and the left side as &quot;<i>c</i> then <i>d</i>&quot;.
      The side lengths are unchanged — they are still <i>a</i> + <i>b</i> and <i>c</i> + <i>d</i> — but now we&apos;ve labelled
      where the splits happen. This is the setup that lets us cut the area into pieces
      whose sizes we can compute.
    </>,
    3: <>
      Drop a vertical line from the top mark and a horizontal line from the left mark.
      They cut the rectangle into four smaller rectangles. We haven&apos;t added or removed any area —
      the total is still (<i>a</i>+<i>b</i>)(<i>c</i>+<i>d</i>) — we&apos;ve only re-organised it into four pieces
      we can measure individually.
    </>,
    4: <>
      Each piece takes one length from the top and one from the left,
      so the four areas are <i>ac</i>, <i>ad</i>, <i>bc</i> and <i>bd</i>. Add them up and you get the identity:
      (<i>a</i>+<i>b</i>)(<i>c</i>+<i>d</i>) = <i>ac</i> + <i>ad</i> + <i>bc</i> + <i>bd</i>.
      Every term of the first bracket multiplies every term of the second. The same area, written two ways.
    </>,
  };

  // Fixed widths: the controls must stay in place while the user steps through.
  const btnStyle = (bg, disabled, width) => ({
    background: bg, color: "white", border: "none",
    padding: "8px 0", fontSize: 14, fontFamily: "inherit", borderRadius: 4,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1, width: width, flex: "0 0 auto",
  });

  const areas = [a * c, a * d, b * c, b * d];
  const chips = [
    { label: <><i>ac</i></>, title: "Piece a × c" },
    { label: <><i>ad</i></>, title: "Piece a × d" },
    { label: <><i>bc</i></>, title: "Piece b × c" },
    { label: <><i>bd</i></>, title: "Piece b × d" },
  ];
  const sliderRow = { display: "flex", alignItems: "center", gap: 8, flex: "1 1 200px", minWidth: 160 };
  const sliderLabel = { fontSize: 18, fontStyle: "italic", color: "#143a66", width: 14 };
  const sliderValue = { fontSize: 15, fontFamily: "system-ui, sans-serif", color: "#222", width: 16, textAlign: "right" };

  return (
    <div style={{
      background: BG, color: "#222",
      fontFamily: "Georgia, 'Times New Roman', serif",
      padding: 20, minHeight: "100vh", boxSizing: "border-box",
    }}>
      <div style={{maxWidth: 1320, margin: "0 auto"}}>
        <div style={{display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap"}}>

          {/* LEFT: scene + controls (kept together so step panel growth doesn't push controls) */}
          <div style={{flex: "1 1 560px", minWidth: 320}}>
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{display: "block", background: BG}}>
              {renderScene()}
            </svg>

            <div style={{display: "flex", gap: 8, justifyContent: "center", marginTop: 16, flexWrap: "wrap", alignItems: "center"}}>
              <button onClick={onStepBack} title="Step back"
                style={btnStyle(BTN_SECONDARY, atStart, 92)} disabled={atStart}>
                ◀◀ Back
              </button>
              {playing ? (
                <button onClick={onPause} title="Pause" style={btnStyle(BTN_PRIMARY, false, 92)}>
                  ⏸ Pause
                </button>
              ) : (
                <button onClick={onPlay} title="Play" style={btnStyle(BTN_PRIMARY, false, 92)}>
                  ▶ Play
                </button>
              )}
              <button onClick={onStepForward} title="Step forward"
                style={btnStyle(BTN_SECONDARY, atEndOfAll, 112)} disabled={atEndOfAll}>
                Forward ▶▶
              </button>
              <button onClick={onReset} title="Reset"
                style={btnStyle(BTN_NEUTRAL, atStart, 92)} disabled={atStart}>
                ↺ Reset
              </button>

              <div style={{display: "flex", alignItems: "center", gap: 6, marginLeft: 10}}>
                <span style={{fontSize: 13, color: "#666"}}>Speed</span>
                <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}
                  style={{
                    fontFamily: "inherit", fontSize: 14, padding: "6px 8px",
                    border: "1px solid #bbb", borderRadius: 4, background: "white", color: "#222",
                  }}>
                  <option value={2}>0.5×</option>
                  <option value={1.33}>0.75×</option>
                  <option value={1}>1×</option>
                  <option value={0.66}>1.5×</option>
                  <option value={0.5}>2×</option>
                </select>
              </div>
            </div>

            {/* Side lengths */}
            <div style={{display: "flex", gap: "12px 24px", justifyContent: "center", marginTop: 18, flexWrap: "wrap", maxWidth: 520, marginLeft: "auto", marginRight: "auto"}}>
              <label style={sliderRow}>
                <span style={sliderLabel}>a</span>
                <input type="range" min={1} max={6} step={1} value={a}
                  onChange={(e) => setA(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{a}</span>
              </label>
              <label style={sliderRow}>
                <span style={sliderLabel}>b</span>
                <input type="range" min={1} max={6} step={1} value={b}
                  onChange={(e) => setB(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{b}</span>
              </label>
              <label style={sliderRow}>
                <span style={sliderLabel}>c</span>
                <input type="range" min={1} max={6} step={1} value={c}
                  onChange={(e) => setC(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{c}</span>
              </label>
              <label style={sliderRow}>
                <span style={sliderLabel}>d</span>
                <input type="range" min={1} max={6} step={1} value={d}
                  onChange={(e) => setD(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{d}</span>
              </label>
            </div>

            {/* Area of each piece. After Step 4 a chip highlights its piece. */}
            <div style={{display: "flex", gap: 8, justifyContent: "center", marginTop: 14, flexWrap: "wrap", alignItems: "center"}}>
              {chips.map((chip, n) => {
                const colors = PIECES[n].colors;
                const active = sorted && highlight === n;
                return (
                  <button key={n} type="button" title={chip.title} disabled={!sorted}
                    aria-pressed={active}
                    onClick={() => setHighlight(active ? -1 : n)}
                    style={{
                      width: 112, flex: "0 0 auto", padding: "6px 0", fontSize: 15, fontFamily: "inherit",
                      background: colors[0], color: colors[2],
                      border: `2px solid ${active ? colors[1] : colors[0]}`,
                      borderRadius: 4, cursor: sorted ? "pointer" : "default",
                      opacity: sorted ? 1 : 0.45,
                    }}>
                    {chip.label} = {areas[n]}
                  </button>
                );
              })}
            </div>
            <div style={{textAlign: "center", marginTop: 10, fontSize: 17, color: "#143a66", height: 26, lineHeight: "26px"}}>
              ({a} + {b})({c} + {d}) = {areas[0]} + {areas[1]} + {areas[2]} + {areas[3]} = {(a + b) * (c + d)}
            </div>
          </div>

          {/* RIGHT: explanation stack */}
          <aside style={{
            flex: "1 1 460px", minWidth: 360, maxWidth: 560,
            paddingTop: 8,
          }}>
            <div style={{
              fontSize: 14, color: "#888", textTransform: "uppercase",
              letterSpacing: 1.2, marginBottom: 14, fontFamily: "system-ui, sans-serif",
            }}>
              Steps
            </div>
            <ol style={{listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 16}}>
              {[1, 2, 3, 4].map((n) => {
                const reached = stepNumber >= n;
                const isCurrent = stepNumber === n;
                if (!reached) return null;
                return (
                  <li key={n}
                    style={{
                      padding: "18px 22px",
                      borderRadius: 8,
                      background: isCurrent ? "#eaf1fb" : "#f1f1ee",
                      borderLeft: `5px solid ${isCurrent ? BTN_PRIMARY : "#cdcdc8"}`,
                      color: isCurrent ? "#143a66" : "#888",
                      filter: isCurrent ? "none" : "blur(0.5px)",
                      opacity: isCurrent ? 1 : 0.55,
                      transition: "all 0.4s ease",
                    }}>
                    <div style={{
                      fontSize: 13, letterSpacing: 0.6, marginBottom: 6,
                      fontFamily: "system-ui, sans-serif", fontWeight: 600,
                      color: isCurrent ? BTN_PRIMARY : "#999",
                    }}>
                      Step {n}
                    </div>
                    <div style={{fontSize: 19, lineHeight: 1.5}}>
                      {titles[n]}
                    </div>
                  </li>
                );
              })}
            </ol>
            {explanations && explanations[`step-${stepNumber}`] && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #ddd",
                            fontSize: 15, lineHeight: 1.55, color: "#444",
                            fontFamily: "system-ui, sans-serif" }}>
                {processContent(explanations[`step-${stepNumber}`])}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
