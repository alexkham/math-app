
import React, { useState, useEffect, useRef } from "react";
import { processContent } from "../../../utils/contentProcessor";

// ---------------------------------------------------------------------------
// Scene geometry (pure). The cube is drawn in an orthographic view from the
// front-top-right. Along every axis the edge is split "a then b": the a-part
// sits at the far/bottom side, the b-part at the near/top side. So a³ is the
// back-bottom block and b³ the front-top block.
// Returns a flat list of drawing primitives: polygons, lines and texts.
// ---------------------------------------------------------------------------
const W = 760;
const H = 560;
const DIM = "#444";
const A_STROKE = "#2c5d99";
const A_TEXT = "#143a66";
const AB_STROKE = "#d4881a";
// Per block type: [top face, right face, left face, stroke, text]
const BLOCK_TYPES = [
  { name: "a³",  colors: ["#e6effa", "#cfdff3", "#b4cbe9", "#2c5d99", "#143a66"] },
  { name: "a²b", colors: ["#fef3df", "#fbe2b9", "#f5cf92", "#d4881a", "#7a4a08"] },
  { name: "ab²", colors: ["#e4f3ea", "#c9e6d6", "#a9d5bd", "#2e8b6a", "#14503a"] },
  { name: "b³",  colors: ["#fbe9f1", "#f3d0e0", "#e9b3cb", "#992c5d", "#66143a"] },
];
const NEUTRAL = ["#fdfdfb", "#f1f1ec", "#e4e4dd", "#2c5d99"];
const THETA = 32 * Math.PI / 180;   // turn around the vertical axis
const PHI = 24 * Math.PI / 180;     // camera height
const SIDE = 190;                   // cube edge in px when fully separated
const ZOOM = 1.35;                  // the closed cube is drawn this much larger
const GAP_XY = 50;                  // final horizontal gap between blocks
const GAP_Z = 150;                  // final vertical gap: lifts the top layer clear of a³
const CX = 380;
const CY = 285;

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
const mixColor = (p, q, t) => {
  const x = hexToRgb(p), y = hexToRgb(q);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

function buildCubeScene({ stage, subT, introT, a, b, highlight }) {
  const cT = Math.cos(THETA), sT = Math.sin(THETA), cP = Math.cos(PHI), sP = Math.sin(PHI);
  const inS0 = stage === 0, inS1 = stage === 1, inS2 = stage === 2, inS3 = stage === 3;

  // Stage 0 → 1 : edge marks and a / b labels fade in
  // Stage 1 → 2 : cut lines grow across the three visible faces
  // Stage 2 → 3 : blocks colour in by type (a³ → a²b → ab² → b³), then separate
  const splitOpacity = inS0 ? subT : 1;
  const lineProgress = inS1 ? subT : (inS2 || inS3) ? 1 : 0;
  const t23 = inS2 ? subT : inS3 ? 1 : 0;
  const colourT = [
    clamp01(t23 / 0.10),
    clamp01((t23 - 0.12) / 0.10),
    clamp01((t23 - 0.24) / 0.10),
    clamp01((t23 - 0.36) / 0.10),
  ];
  const sepRaw = clamp01((t23 - 0.52) / 0.48);
  const sep = sepRaw * sepRaw * (3 - 2 * sepRaw);
  const zoom = ZOOM + (1 - ZOOM) * sep;           // camera pulls back as the blocks separate
  const unit = SIDE * zoom / (a + b);
  const A = a * unit, B = b * unit;
  const gapXY = sep * GAP_XY * zoom, gapZ = sep * GAP_Z * zoom;
  const L = A + B + gapXY, LZ = A + B + gapZ;

  const proj = (x, y, z) => {
    const dx = x - L / 2, dy = y - L / 2, dz = z - LZ / 2;
    return [CX + dx * cT - dy * sT, CY + (dx * sT + dy * cT) * sP - dz * cP];
  };

  const out = [];
  const poly = (pts, fill, stroke, sw, op) => out.push({ kind: "poly", pts, fill, stroke, sw, op });
  const line = (p, q, stroke, sw, op) => out.push({ kind: "line", p, q, stroke, sw, op });
  const text = (p, t, size, fill, op, anchor, weight) => out.push({ kind: "text", p, t, size, fill, op, anchor, weight });

  const introOutline = inS0 ? clamp01(introT / 0.4) : 1;
  const introLabel = inS0 ? clamp01((introT - 0.4) / 0.3) : 1;
  const introDims = inS0 ? clamp01((introT - 0.7) / 0.3) : 1;

  const boxFaces = (x, y, z, w, d, h) => ({
    top: [proj(x, y, z + h), proj(x + w, y, z + h), proj(x + w, y + d, z + h), proj(x, y + d, z + h)],
    right: [proj(x + w, y, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x + w, y, z + h)],
    left: [proj(x, y + d, z), proj(x + w, y + d, z), proj(x + w, y + d, z + h), proj(x, y + d, z + h)],
  });
  const faceCentre = (pts) => [
    (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4,
    (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4,
  ];
  const faceArea = (pts) => Math.abs(pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % 4];
    return s + p[0] * q[1] - q[0] * p[1];
  }, 0)) / 2;
  const faceMinEdge = (pts) => Math.min(
    Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]),
    Math.hypot(pts[1][0] - pts[2][0], pts[1][1] - pts[2][1]),
  );

  if (stage < 2) {
    // One whole cube, then the cut lines.
    const S = A + B;
    const f = boxFaces(0, 0, 0, S, S, S);
    poly(f.top, NEUTRAL[0], A_STROKE, 2.2, introOutline);
    poly(f.right, NEUTRAL[1], A_STROKE, 2.2, introOutline);
    poly(f.left, NEUTRAL[2], A_STROKE, 2.2, introOutline);
    if (lineProgress > 0.001) {
      const g = lineProgress * S;
      line(proj(A, S, S), proj(A, S - g, S), A_STROKE, 1.5, 1);   // top face
      line(proj(S, A, S), proj(S - g, A, S), A_STROKE, 1.5, 1);
      line(proj(S, A, S), proj(S, A, S - g), A_STROKE, 1.5, 1);   // right face
      line(proj(S, S, A), proj(S, S - g, A), A_STROKE, 1.5, 1);
      line(proj(A, S, S), proj(A, S, S - g), A_STROKE, 1.5, 1);   // left face
      line(proj(S, S, A), proj(S - g, S, A), A_STROKE, 1.5, 1);
    }
    if (splitOpacity > 0.001) {
      const tick = (p, dx, dy) => line([p[0] - dx, p[1] - dy], [p[0] + dx, p[1] + dy], AB_STROKE, 2.5, splitOpacity);
      tick(proj(A, S, 0), 0, 6);
      tick(proj(S, A, 0), 0, 6);
      tick(proj(0, S, A), 6, 0);
    }
    const labelOpacity = (inS0 ? 1 - subT : 0) * introLabel;
    if (labelOpacity > 0.001) {
      text([CX, proj(0, 0, S)[1] - 26], "(a+b)³", 44, A_TEXT, labelOpacity, "middle", 500);
    }
  } else {
    // Eight blocks, drawn far to near.
    const labels = [];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) {
      const w = i ? B : A, d = j ? B : A, h = k ? B : A;
      const x = i ? A + gapXY : 0, y = j ? A + gapXY : 0, z = k ? A + gapZ : 0;
      const n = i + j + k;                          // number of b-edges: 0 a³, 1 a²b, 2 ab², 3 b³
      const type = BLOCK_TYPES[n];
      const t = colourT[n];
      const f = boxFaces(x, y, z, w, d, h);
      const op = highlight < 0 || highlight === n ? 1 : 0.12;
      const stroke = mixColor(NEUTRAL[3], type.colors[3], t);
      poly(f.top, mixColor(NEUTRAL[0], type.colors[0], t), stroke, 1.6, op);
      poly(f.right, mixColor(NEUTRAL[1], type.colors[1], t), stroke, 1.6, op);
      poly(f.left, mixColor(NEUTRAL[2], type.colors[2], t), stroke, 1.6, op);
      // Label goes on the largest face that no neighbour can cover.
      const candidates = [];
      if (k === 1) candidates.push(f.top);
      if (i === 1) candidates.push(f.right);
      if (j === 1) candidates.push(f.left);
      if (!candidates.length) candidates.push(f.top);
      candidates.sort((p, q) => faceArea(q) - faceArea(p));
      const c = faceCentre(candidates[0]);
      const minEdge = faceMinEdge(candidates[0]);
      const size = Math.max(12, Math.min(30, minEdge * 0.34));
      // a³ sits behind the other blocks until they separate, so its label waits for that.
      const hiddenUntilApart = n === 0 ? sep : 1;
      const labelOpacity = clamp01((t - 0.4) / 0.6) * op * hiddenUntilApart;
      if (labelOpacity > 0.001 && minEdge >= 24) labels.push([[c[0], c[1] + size * 0.32], type.name, size, type.colors[4], labelOpacity]);
    }
    labels.forEach((l) => text(l[0], l[1], l[2], l[3], l[4], "middle", 500));
  }

  // Dimension lines on the three front edges.
  const dim = (p, q, off, label, color, op, tx, ty, anchor) => {
    if (op <= 0.001) return;
    const p1 = [p[0] + off[0], p[1] + off[1]], q1 = [q[0] + off[0], q[1] + off[1]];
    const n = Math.hypot(off[0], off[1]) || 1;
    const ux = off[0] / n * 5, uy = off[1] / n * 5;
    line(p1, q1, color, 1.2, op);
    line([p1[0] - ux, p1[1] - uy], [p1[0] + ux, p1[1] + uy], color, 1.2, op);
    line([q1[0] - ux, q1[1] - uy], [q1[0] + ux, q1[1] + uy], color, 1.2, op);
    text([(p1[0] + q1[0]) / 2 + tx, (p1[1] + q1[1]) / 2 + ty], label, 20, color, op, anchor || "middle", 400);
  };
  const combinedOpacity = (inS0 ? 1 - subT : 0) * introDims;
  dim(proj(0, L, 0), proj(L, L, 0), [0, 22], "a + b", DIM, combinedOpacity, -14, 22);
  dim(proj(L, 0, 0), proj(L, L, 0), [0, 22], "a + b", DIM, combinedOpacity, 16, 22);
  dim(proj(0, L, 0), proj(0, L, LZ), [-22, 0], "a + b", DIM, combinedOpacity, -10, 6, "end");
  dim(proj(0, L, 0), proj(A, L, 0), [0, 22], "a", DIM, splitOpacity, -8, 22);
  dim(proj(A + gapXY, L, 0), proj(L, L, 0), [0, 22], "b", AB_STROKE, splitOpacity, -8, 22);
  dim(proj(L, 0, 0), proj(L, A, 0), [0, 22], "a", DIM, splitOpacity, 10, 22);
  dim(proj(L, A + gapXY, 0), proj(L, L, 0), [0, 22], "b", AB_STROKE, splitOpacity, 10, 22);
  dim(proj(0, L, 0), proj(0, L, A), [-22, 0], "a", DIM, splitOpacity, -10, 6, "end");
  dim(proj(0, L, A + gapZ), proj(0, L, LZ), [-22, 0], "b", AB_STROKE, splitOpacity, -10, 6, "end");

  return out;
}

export default function CubeOfSum({ explanations = null }) {
  const [stage, setStage] = useState(0);
  const [subT, setSubT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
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

  // Stage 0 → 1 : mark each edge as a then b
  // Stage 1 → 2 : draw the three cuts
  // Stage 2 → 3 : colour the eight blocks by type, then pull them apart
  const baseDuration = (fromStage) => {
    switch (fromStage) {
      case 0: return 1200;
      case 1: return 1300;
      case 2: return 4200;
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

  const scene = buildCubeScene({ stage, subT, introT, a, b, highlight: sorted ? highlight : -1 });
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
      We have a cube whose edge is <i>a</i> + <i>b</i>, so its volume is exactly (<i>a</i>+<i>b</i>)³.
      That&apos;s the quantity we want to understand — our whole goal is to rewrite this volume
      as a sum of simpler blocks.
    </>,
    2: <>
      Mark every edge as &quot;<i>a</i> then <i>b</i>&quot; in all three directions: width, depth and height.
      Nothing has been cut — each edge is still <i>a</i> + <i>b</i> long — but now we&apos;ve labelled
      where the splits happen. A square needed two marks; a cube needs three.
    </>,
    3: <>
      Slice the cube through each mark: one cut per direction, three cuts in all.
      They divide the cube into 2 × 2 × 2 = 8 blocks. We haven&apos;t added or removed any volume —
      the total is still (<i>a</i>+<i>b</i>)³ — we&apos;ve only re-organised it into eight blocks
      we can measure one by one.
    </>,
    4: <>
      Pull the blocks apart and sort them by shape. There is one cube <i>a</i>³,
      three slabs <i>a</i>·<i>a</i>·<i>b</i> = <i>a</i>²<i>b</i>, three bars <i>a</i>·<i>b</i>·<i>b</i> = <i>ab</i>²,
      and one small cube <i>b</i>³. Add them up and you get the identity:
      (<i>a</i>+<i>b</i>)³ = <i>a</i>³ + 3<i>a</i>²<i>b</i> + 3<i>ab</i>² + <i>b</i>³. The same volume, written two ways.
    </>,
  };

  // Fixed widths: the controls must stay in place while the user steps through.
  const btnStyle = (bg, disabled, width) => ({
    background: bg, color: "white", border: "none",
    padding: "8px 0", fontSize: 14, fontFamily: "inherit", borderRadius: 4,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1, width: width, flex: "0 0 auto",
  });

  const volumes = [a * a * a, 3 * a * a * b, 3 * a * b * b, b * b * b];
  const chips = [
    { label: <><i>a</i>³</>, title: "1 cube a³" },
    { label: <>3<i>a</i>²<i>b</i></>, title: "3 slabs a²b" },
    { label: <>3<i>ab</i>²</>, title: "3 bars ab²" },
    { label: <><i>b</i>³</>, title: "1 cube b³" },
  ];
  const sliderRow = { display: "flex", alignItems: "center", gap: 8, flex: "1 1 180px", minWidth: 160 };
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

            {/* Edge lengths */}
            <div style={{display: "flex", gap: 24, justifyContent: "center", marginTop: 18, flexWrap: "wrap", maxWidth: 520, marginLeft: "auto", marginRight: "auto"}}>
              <label style={sliderRow}>
                <span style={sliderLabel}>a</span>
                <input type="range" min={1} max={5} step={1} value={a}
                  onChange={(e) => setA(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{a}</span>
              </label>
              <label style={sliderRow}>
                <span style={sliderLabel}>b</span>
                <input type="range" min={1} max={5} step={1} value={b}
                  onChange={(e) => setB(Number(e.target.value))} style={{flex: 1}}/>
                <span style={sliderValue}>{b}</span>
              </label>
            </div>

            {/* Block count by type. After Step 4 a chip highlights its blocks. */}
            <div style={{display: "flex", gap: 8, justifyContent: "center", marginTop: 14, flexWrap: "wrap", alignItems: "center"}}>
              {chips.map((chip, n) => {
                const colors = BLOCK_TYPES[n].colors;
                const active = sorted && highlight === n;
                return (
                  <button key={n} type="button" title={chip.title} disabled={!sorted}
                    aria-pressed={active}
                    onClick={() => setHighlight(active ? -1 : n)}
                    style={{
                      width: 112, flex: "0 0 auto", padding: "6px 0", fontSize: 15, fontFamily: "inherit",
                      background: colors[0], color: colors[4],
                      border: `2px solid ${active ? colors[3] : colors[2]}`,
                      borderRadius: 4, cursor: sorted ? "pointer" : "default",
                      opacity: sorted ? 1 : 0.45,
                    }}>
                    {chip.label} = {volumes[n]}
                  </button>
                );
              })}
            </div>
            <div style={{textAlign: "center", marginTop: 10, fontSize: 17, color: "#143a66", height: 26, lineHeight: "26px"}}>
              ({a} + {b})³ = {volumes[0]} + {volumes[1]} + {volumes[2]} + {volumes[3]} = {(a + b) * (a + b) * (a + b)}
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
