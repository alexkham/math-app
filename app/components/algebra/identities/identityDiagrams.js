// Static SVG diagrams for the four algebraic-identity visualizers (Line 1).
// Each diagram freezes one visualizer at the arrival state of one of its four
// steps (stage N, sub-transition 0 — plus completed intro), replicating each
// component's own geometry, palette, and Dim dimension-line renderer:
//   SquareOfSum        a=5 b=3 PX=55, 760x560
//   SquareOfDifference a=7 b=3 PX=50, 760x560 (step 4 frozen fully exploded)
//   SquareOfTrinomial  a=4 b=2 c=3 PX=50, 840x660 (step 4 frozen fully exploded)
//   DifferenceOfSquares a=7 b=3 PX=50, 760x560 (step 4 frozen settled, shifted layout)
//   CubeOfSum          a=3 b=2, 760x560 orthographic 3D view (step 4 frozen fully separated)
//   ProductOfBinomials a=5 b=3 c=4 d=2, 760x560 (step 4 frozen with the pieces apart)
//   SquareOfMultinomial 4 terms 5, 3, 4, 2, 760x560 (step 4 frozen unfolded)
// Georgia serif italics match the components' fonts; oscillating stages are
// frozen at their fully-separated phase, the clearest teaching frame.

const G_FONT = "Georgia, 'Times New Roman', serif";
const DIM = '#444';

// ---- shared Dim renderer (ported verbatim) ----
const dim = (x1, y1, x2, y2, label, offset = 28, side = -1, color = DIM, fontSize = 20) => {
  const horiz = y1 === y2;
  let lx1 = x1, ly1 = y1, lx2 = x2, ly2 = y2, tx, ty, anchor = 'middle';
  if (horiz) {
    const off = offset * side;
    ly1 = ly2 = y1 + off;
    tx = (x1 + x2) / 2;
    ty = ly1 + (off > 0 ? 18 : -8);
  } else {
    const off = offset * side;
    lx1 = lx2 = x1 + off;
    tx = lx1 + (off > 0 ? 8 : -8);
    ty = (y1 + y2) / 2 + 6;
    anchor = off > 0 ? 'start' : 'end';
  }
  let s = `<line x1="${lx1}" y1="${ly1}" x2="${lx2}" y2="${ly2}" stroke="${color}" stroke-width="1.2"/>`;
  if (horiz) {
    s += `<line x1="${x1}" y1="${ly1 - 5}" x2="${x1}" y2="${ly1 + 5}" stroke="${color}" stroke-width="1.2"/>`;
    s += `<line x1="${x2}" y1="${ly2 - 5}" x2="${x2}" y2="${ly2 + 5}" stroke="${color}" stroke-width="1.2"/>`;
  } else {
    s += `<line x1="${lx1 - 5}" y1="${y1}" x2="${lx1 + 5}" y2="${y1}" stroke="${color}" stroke-width="1.2"/>`;
    s += `<line x1="${lx2 - 5}" y1="${y2}" x2="${lx2 + 5}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`;
  }
  s += `<text x="${tx}" y="${ty}" text-anchor="${anchor}" fill="${color}" font-size="${fontSize}" font-style="italic" font-family="${G_FONT}">${label}</text>`;
  return s;
};

const txt = (x, y, size, fill, t, extra = '') =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${size}" font-weight="500" font-style="italic" font-family="${G_FONT}" ${extra}>${t}</text>`;
const rect = (x, y, w, h, fill, stroke, sw = 2, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} ${extra}/>`;

const wrap = (W, H, inner) =>
  `<svg width="560" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" ` +
  `style="border:1px solid #cbd5e1;background:#fafaf7;border-radius:12px;max-width:100%;display:block;margin:12px auto">` +
  `<rect width="${W}" height="${H}" fill="#fafaf7"/>` + inner + `</svg>`;

// ============ Square of a Sum ============
const sumFrame = (step) => {
  const PX = 55, a = 5, b = 3, W = 760, H = 560;
  const aPx = a * PX, bPx = b * PX, totalPx = aPx + bPx;
  const sqX = (W - totalPx) / 2, sqY = (H - totalPx) / 2 + 25;
  const A_FILL = '#dde9f7', A_STROKE = '#2c5d99', A_TEXT = '#143a66';
  const AB_FILL = '#fdecd0', AB_STROKE = '#d4881a', AB_TEXT = '#7a4a08';
  const B_FILL = '#f7dde9', B_STROKE = '#992c5d', B_TEXT = '#66143a';
  let s = '';

  if (step === 4) {
    s += rect(sqX, sqY, aPx, aPx, A_FILL, A_STROKE);
    s += txt(sqX + aPx / 2, sqY + aPx / 2 + 14, 42, A_TEXT, 'a²');
    s += rect(sqX + aPx, sqY + aPx, bPx, bPx, B_FILL, B_STROKE);
    s += txt(sqX + aPx + bPx / 2, sqY + aPx + bPx / 2 + 10, 28, B_TEXT, 'b²');
    s += rect(sqX + aPx, sqY, bPx, aPx, AB_FILL, AB_STROKE);
    s += txt(sqX + aPx + bPx / 2, sqY + aPx / 2 + 10, 26, AB_TEXT, 'ab');
    s += rect(sqX, sqY + aPx, aPx, bPx, AB_FILL, AB_STROKE);
    s += txt(sqX + aPx / 2, sqY + aPx + bPx / 2 + 10, 26, AB_TEXT, 'ab');
  }
  s += rect(sqX, sqY, totalPx, totalPx, 'none', A_STROKE, 2.5);
  if (step >= 3) {
    s += `<line x1="${sqX + aPx}" y1="${sqY}" x2="${sqX + aPx}" y2="${sqY + totalPx}" stroke="${A_STROKE}" stroke-width="1.5"/>`;
    s += `<line x1="${sqX}" y1="${sqY + aPx}" x2="${sqX + totalPx}" y2="${sqY + aPx}" stroke="${A_STROKE}" stroke-width="1.5"/>`;
  }
  if (step >= 2) {
    s += `<line x1="${sqX + aPx}" y1="${sqY - 6}" x2="${sqX + aPx}" y2="${sqY + 6}" stroke="${AB_STROKE}" stroke-width="2.5"/>`;
    s += `<line x1="${sqX - 6}" y1="${sqY + aPx}" x2="${sqX + 6}" y2="${sqY + aPx}" stroke="${AB_STROKE}" stroke-width="2.5"/>`;
  }
  if (step === 1) {
    s += txt(sqX + totalPx / 2, sqY + totalPx / 2 + 20, 56, A_TEXT, '(a+b)²');
  }
  const combinedOffset = step === 1 ? 32 : 65;
  s += dim(sqX, sqY, sqX + totalPx, sqY, 'a + b', combinedOffset, -1);
  s += dim(sqX, sqY, sqX, sqY + totalPx, 'a + b', combinedOffset, -1);
  if (step >= 2) {
    s += dim(sqX, sqY, sqX + aPx, sqY, 'a', 32, -1);
    s += dim(sqX + aPx, sqY, sqX + totalPx, sqY, 'b', 32, -1, AB_STROKE);
    s += dim(sqX, sqY, sqX, sqY + aPx, 'a', 32, -1);
    s += dim(sqX, sqY + aPx, sqX, sqY + totalPx, 'b', 32, -1, AB_STROKE);
  }
  return wrap(W, H, s);
};

// ============ Square of a Difference ============
const diffFrame = (step) => {
  const PX = 50, a = 7, b = 3, W = 760, H = 560;
  const aPx = a * PX, bPx = b * PX, ambPx = (a - b) * PX;
  const sqX = (W - aPx) / 2, sqY = (H - aPx) / 2 + 10;
  const ambX = sqX, ambY = sqY + bPx;
  const topX = sqX, topY = sqY;
  const rightX = sqX + ambPx;
  const cornerX = sqX + ambPx, cornerY = sqY;
  const A_FILL = '#dde9f7', A_STROKE = '#2c5d99', A_TEXT = '#143a66';
  const AB_FILL = '#fdecd0', AB_STROKE = '#d4881a', AB_TEXT = '#7a4a08';
  const B_FILL = '#f7dde9', B_STROKE = '#992c5d', B_TEXT = '#66143a';
  let s = '';

  const splitDims = () => {
    let d = '';
    d += dim(sqX, sqY, sqX, sqY + bPx, 'b', 32, -1, B_STROKE);
    d += dim(sqX, sqY + bPx, sqX, sqY + aPx, 'a − b', 32, -1);
    d += dim(sqX, sqY, sqX, sqY + aPx, 'a', 70, -1);
    d += dim(sqX, sqY, sqX + ambPx, sqY, 'a − b', 32, -1);
    d += dim(sqX + ambPx, sqY, sqX + aPx, sqY, 'b', 32, -1, B_STROKE);
    d += dim(sqX, sqY, sqX + aPx, sqY, 'a', 70, -1);
    return d;
  };

  if (step === 1) {
    s += rect(sqX, sqY, aPx, aPx, A_FILL, A_STROKE, 2.5);
    s += txt(sqX + aPx / 2, sqY + aPx / 2 + 18, 56, A_TEXT, 'a²');
    s += dim(sqX, sqY, sqX, sqY + aPx, 'a', 32, -1);
    s += dim(sqX, sqY, sqX + aPx, sqY, 'a', 32, -1);
  } else if (step === 2) {
    s += rect(sqX, sqY, aPx, aPx, A_FILL, A_STROKE, 2.5);
    s += txt(sqX + aPx / 2, sqY + aPx / 2 + 18, 56, A_TEXT, 'a²');
    s += rect(cornerX, cornerY, bPx, bPx, B_FILL, B_STROKE);
    s += txt(cornerX + bPx / 2, cornerY + bPx / 2 + 10, 28, B_TEXT, 'b²');
    s += splitDims();
  } else if (step === 3) {
    s += rect(ambX, ambY, ambPx, ambPx, A_FILL, A_STROKE, 2.5);
    s += txt(ambX + ambPx / 2, ambY + ambPx / 2 + 12, 32, A_TEXT, '(a−b)²');
    // top strip group (in place) with its b² corner
    s += rect(topX, topY, ambPx, bPx, AB_FILL, AB_STROKE);
    s += txt(topX + ambPx / 2, topY + bPx / 2 + 8, 22, AB_TEXT, 'ab');
    s += rect(cornerX, cornerY, bPx, bPx, B_FILL, B_STROKE);
    s += txt(cornerX + bPx / 2, cornerY + bPx / 2 + 8, 22, B_TEXT, 'b²');
    // right strip group (in place)
    s += rect(rightX, sqY + bPx, bPx, ambPx, AB_FILL, AB_STROKE);
    s += txt(rightX + bPx / 2, sqY + bPx + ambPx / 2 + 8, 22, AB_TEXT, 'ab');
    // dashed (a−b)² outline
    s += rect(ambX, ambY, ambPx, ambPx, 'none', A_STROKE, 2.5, 'stroke-dasharray="6 4"');
    s += splitDims();
  } else {
    // step 4: fully exploded (oscillation frozen at maximum separation)
    const liftDy = -120, shiftDx = 130;
    s += rect(ambX, ambY, ambPx, ambPx, A_FILL, A_STROKE, 2.5);
    s += txt(ambX + ambPx / 2, ambY + ambPx / 2 + 12, 32, A_TEXT, '(a−b)²');
    s += `<g transform="translate(0, ${liftDy})">`;
    s += rect(topX, topY, ambPx, bPx, AB_FILL, AB_STROKE);
    s += txt(topX + ambPx / 2, topY + bPx / 2 + 8, 22, AB_TEXT, 'ab');
    s += rect(cornerX, cornerY, bPx, bPx, B_FILL, B_STROKE);
    s += txt(cornerX + bPx / 2, cornerY + bPx / 2 + 8, 22, B_TEXT, 'b²');
    s += `</g>`;
    s += `<g transform="translate(${shiftDx}, 0)">`;
    s += rect(rightX, sqY + bPx, bPx, ambPx, AB_FILL, AB_STROKE);
    s += txt(rightX + bPx / 2, sqY + bPx + ambPx / 2 + 8, 22, AB_TEXT, 'ab');
    s += `</g>`;
    s += splitDims();
  }
  return wrap(W, H, s);
};

// ============ Square of a Trinomial ============
const triFrame = (step) => {
  const PX = 50, a = 4, b = 2, c = 3, W = 840, H = 660;
  const aPx = a * PX, bPx = b * PX, cPx = c * PX;
  const sidePx = aPx + bPx + cPx;
  const sqX = (W - sidePx) / 2, sqY = (H - sidePx) / 2 + 40;
  const colX = [sqX, sqX + aPx, sqX + aPx + bPx];
  const colW = [aPx, bPx, cPx];
  const rowY = [sqY, sqY + aPx, sqY + aPx + bPx];
  const rowH = [aPx, bPx, cPx];
  const names = ['a', 'b', 'c'];
  const A_TEXT = '#143a66', A_STROKE = '#2c5d99';
  const palettes = {
    aa: { fill: '#cfdef5', stroke: '#2c5d99', text: '#143a66' },
    bb: { fill: '#f4cdd9', stroke: '#992c5d', text: '#66143a' },
    cc: { fill: '#d8ebc6', stroke: '#5a8a3a', text: '#2f4d1a' },
    ab: { fill: '#fce4b8', stroke: '#d4881a', text: '#7a4a08' },
    ac: { fill: '#dcd4ee', stroke: '#6a4caf', text: '#3a2870' },
    bc: { fill: '#f7d9c2', stroke: '#c25e1e', text: '#6e2f08' },
  };
  const cx = sqX + sidePx / 2, cy = sqY + sidePx / 2;
  const explodeP = step === 4 ? 1 : 0;
  const explodeMag = 70;
  let s = '';

  if (step <= 2) {
    s += rect(sqX, sqY, sidePx, sidePx, 'none', A_STROKE, 2.5);
  }
  if (step === 1) {
    s += txt(cx, cy + 22, 56, A_TEXT, '(a+b+c)²');
  }
  if (step >= 3) {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const x = colX[j], y = rowY[i], w = colW[j], h = rowH[i];
      const ccx = x + w / 2, ccy = y + h / 2;
      const dx = ccx - cx, dy = ccy - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const ox = (dx / dist) * explodeP * explodeMag;
      const oy = (dy / dist) * explodeP * explodeMag;
      const key = [names[i], names[j]].sort().join('');
      const pal = palettes[key];
      const label = i === j ? `${names[i]}²` : key;
      const fs = Math.min(w, h) * 0.32;
      s += `<g transform="translate(${ox.toFixed(1)}, ${oy.toFixed(1)})">`;
      s += rect(x, y, w, h, pal.fill, pal.stroke);
      s += txt(ccx, ccy + fs * 0.34, fs, pal.text, label);
      s += `</g>`;
    }
  }
  if (step === 1) {
    s += dim(sqX, sqY, sqX + sidePx, sqY, 'a+b+c', 32, -1);
    s += dim(sqX, sqY, sqX, sqY + sidePx, 'a+b+c', 32, -1);
  } else {
    for (let k = 0; k < 3; k++) {
      s += dim(colX[k], sqY, colX[k] + colW[k], sqY, names[k], 32, -1);
      s += dim(sqX, rowY[k], sqX, rowY[k] + rowH[k], names[k], 32, -1);
    }
    if (step < 4) {
      s += dim(sqX, sqY, sqX + sidePx, sqY, 'a+b+c', 70, -1);
      s += dim(sqX, sqY, sqX, sqY + sidePx, 'a+b+c', 78, -1);
    }
  }
  return wrap(W, H, s);
};

// ============ Difference of Squares ============
const dosFrame = (step) => {
  const PX = 50, a = 7, b = 3, W = 760, H = 560;
  const aPx = a * PX, bPx = b * PX;
  const shifted = step === 4;
  const sqX = shifted ? (W - aPx) / 2 - bPx / 2 - 10 : (W - aPx) / 2;
  const sqY = (H - aPx) / 2 - 10;
  const b2X = sqX + (a - b) * PX, b2Y = sqY;
  const A_FILL = '#dde9f7', A_STROKE = '#2c5d99', A_TEXT = '#143a66';
  const B_FILL = '#fdecd0', B_STROKE = '#d4881a', B_TEXT = '#7a4a08';
  const BG = '#fafaf7';
  const topW = (a - b) * PX, topH = bPx;
  const botX = sqX, botY = sqY + bPx, botW = aPx, botH = (a - b) * PX;
  const targetX = botX + botW, targetY = botY, targetW = bPx, targetH = (a - b) * PX;
  let s = '';

  if (step <= 3) {
    s += rect(sqX, sqY, aPx, aPx, A_FILL, null);
    const removed = step === 3;
    if (removed) s += rect(b2X, b2Y, bPx, bPx, BG, null);
    // outer boundary segments (removal-aware)
    s += `<line x1="${sqX}" y1="${sqY}" x2="${sqX}" y2="${sqY + aPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    s += `<line x1="${sqX}" y1="${sqY + aPx}" x2="${sqX + aPx}" y2="${sqY + aPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    s += `<line x1="${sqX}" y1="${sqY}" x2="${b2X}" y2="${sqY}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    s += `<line x1="${sqX + aPx}" y1="${b2Y + bPx}" x2="${sqX + aPx}" y2="${sqY + aPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    if (!removed) {
      s += `<line x1="${b2X}" y1="${sqY}" x2="${sqX + aPx}" y2="${sqY}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
      s += `<line x1="${sqX + aPx}" y1="${sqY}" x2="${sqX + aPx}" y2="${b2Y + bPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    } else {
      s += `<line x1="${b2X}" y1="${sqY}" x2="${b2X}" y2="${b2Y + bPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
      s += `<line x1="${b2X}" y1="${b2Y + bPx}" x2="${sqX + aPx}" y2="${b2Y + bPx}" stroke="${A_STROKE}" stroke-width="2.5"/>`;
    }
    if (step >= 2) {
      s += `<line x1="${sqX}" y1="${sqY + topH}" x2="${sqX + topW}" y2="${sqY + topH}" stroke="${A_STROKE}" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>`;
    }
    if (step === 2) {
      s += rect(b2X, b2Y, bPx, bPx, '#f7dde9', '#992c5d', 2.5);
      s += txt(b2X + bPx / 2, b2Y + bPx / 2 + 12, 32, '#66143a', 'b²');
      s += txt(sqX + (a - b) * PX / 2, sqY + aPx * 0.7, 48, A_TEXT, 'a²');
    }
    if (step === 1) {
      s += txt(sqX + aPx / 2, sqY + aPx / 2 + 18, 64, A_TEXT, 'a²');
    }
    if (step === 3) {
      s += txt(b2X + bPx / 2, b2Y + bPx / 2 - 4, 22, '#66143a', 'b²', 'opacity="0.55"');
      s += `<text x="${b2X + bPx / 2}" y="${b2Y + bPx / 2 + 18}" text-anchor="middle" fill="#66143a" font-size="13" font-style="italic" opacity="0.7">(removed)</text>`;
      s += txt(sqX + topW / 2, sqY + topH / 2 + 7, 20, A_TEXT, '(a − b) · b');
      s += txt(botX + botW / 2, botY + botH / 2 + 8, 24, A_TEXT, 'a · (a − b)');
    }
    s += dim(sqX, sqY, sqX, sqY + aPx, 'a', 32, -1);
    if (step === 1) {
      s += dim(sqX, sqY, sqX + aPx, sqY, 'a', 32, -1);
    } else {
      s += dim(sqX, sqY, b2X, sqY, 'a − b', 32, -1);
      s += dim(b2X, sqY, sqX + aPx, sqY, 'b', 32, -1, '#992c5d');
      s += dim(b2X + bPx, b2Y, b2X + bPx, b2Y + bPx, 'b', 32, 1, '#992c5d');
      s += dim(sqX + aPx, sqY + bPx, sqX + aPx, sqY + aPx, 'a − b', 32, 1);
    }
  } else {
    // step 4: settled rectangle a·(a−b) with the rotated (a−b)·b piece in place
    s += rect(botX, botY, botW, botH, A_FILL, A_STROKE, 2.5);
    s += txt(botX + botW / 2, botY + botH / 2 + 8, 24, A_TEXT, 'a · (a − b)');
    s += rect(botX, botY, botW + targetW, botH, 'none', '#222', 2.5);
    const cxp = targetX + targetW / 2, cyp = targetY + targetH / 2;
    s += `<g transform="translate(${cxp},${cyp}) rotate(-90) translate(${-topW / 2},${-topH / 2})">`;
    s += rect(0, 0, topW, topH, A_FILL, A_STROKE, 2.5);
    s += txt(topW / 2, topH / 2 + 7, 18, A_TEXT, '(a − b) · b');
    s += `</g>`;
    s += dim(botX, botY + botH, targetX + targetW, botY + botH, 'a + b', 32, 1);
    s += dim(targetX + targetW, targetY, targetX + targetW, targetY + targetH, 'a − b', 32, 1);
    s += dim(botX, botY, botX + botW, botY, 'a', 32, -1);
    s += dim(targetX, targetY, targetX + targetW, targetY, 'b', 32, -1, B_STROKE);
  }
  return wrap(W, H, s);
};

// ============ Cube of a Sum ============
// Scene geometry copied verbatim from CubeOfSum.jsx (buildCubeScene and its
// constants), a=3 b=2, 760x560. Step 4 is frozen fully separated.
const cubFrame = (() => {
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

  const r = (n) => Math.round(n * 10) / 10;
  const toMarkup = (item) => {
    if (item.kind === 'poly') {
      return `<polygon points="${item.pts.map((q) => r(q[0]) + ',' + r(q[1])).join(' ')}" fill="${item.fill}" stroke="${item.stroke}" stroke-width="${item.sw}" stroke-linejoin="round" opacity="${r(item.op)}"/>`;
    }
    if (item.kind === 'line') {
      return `<line x1="${r(item.p[0])}" y1="${r(item.p[1])}" x2="${r(item.q[0])}" y2="${r(item.q[1])}" stroke="${item.stroke}" stroke-width="${item.sw}" opacity="${r(item.op)}"/>`;
    }
    return `<text x="${r(item.p[0])}" y="${r(item.p[1])}" text-anchor="${item.anchor}" fill="${item.fill}" font-size="${r(item.size)}" font-weight="${item.weight}" font-style="italic" font-family="${G_FONT}" opacity="${r(item.op)}">${item.t}</text>`;
  };
  return (step) => wrap(W, H, buildCubeScene({ stage: step - 1, subT: 0, introT: 1, a: 3, b: 2, highlight: -1 }).map(toMarkup).join(''));
})();

// ============ Product of Two Binomials ============
// Scene geometry copied verbatim from ProductOfBinomials.jsx (buildProductScene
// and its constants), a=5 b=3 c=4 d=2, 760x560. Step 4 is frozen with the pieces apart.
const pobFrame = (() => {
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

  const r = (n) => Math.round(n * 10) / 10;
  const toMarkup = (item) => {
    if (item.kind === 'poly') {
      return `<polygon points="${item.pts.map((q) => r(q[0]) + ',' + r(q[1])).join(' ')}" fill="${item.fill}" stroke="${item.stroke}" stroke-width="${item.sw}" stroke-linejoin="round" opacity="${r(item.op)}"/>`;
    }
    if (item.kind === 'line') {
      return `<line x1="${r(item.p[0])}" y1="${r(item.p[1])}" x2="${r(item.q[0])}" y2="${r(item.q[1])}" stroke="${item.stroke}" stroke-width="${item.sw}" opacity="${r(item.op)}"/>`;
    }
    return `<text x="${r(item.p[0])}" y="${r(item.p[1])}" text-anchor="${item.anchor}" fill="${item.fill}" font-size="${r(item.size)}" font-weight="${item.weight}" font-style="italic" font-family="${G_FONT}" opacity="${r(item.op)}">${item.t}</text>`;
  };
  return (step) => wrap(W, H, buildProductScene({ stage: step - 1, subT: 0, introT: 1, a: 5, b: 3, c: 4, d: 2, highlight: -1 }).map(toMarkup).join(''));
})();

// ============ Square of a Multinomial ============
// Scene geometry copied verbatim from SquareOfMultinomial.jsx (buildMultinomialScene
// and its constants), 4 terms with lengths 5, 3, 4, 2, 760x560. Step 4 is frozen unfolded.
const mulFrame = (() => {
  const W = 760;
  const H = 560;
  const DIM = "#444";
  const A_FILL = "#dde9f7";
  const A_STROKE = "#2c5d99";
  const A_TEXT = "#143a66";
  const AB_STROKE = "#d4881a";
  const FLASH = "#e8590c";
  const LETTERS = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  const LENGTHS = [5, 3, 4, 2, 3, 2, 3, 2, 3, 2];   // drawn length of each term, in grid units
  const TERM_CHOICES = [2, 3, 4, 5, 6];        // one-click choices
  const MIN_TERMS = 2;
  const MAX_TERMS = 10;                        // the input field accepts up to this many
  const SIDE = 440;                            // drawn side of the square in px
  // One colour per pair of twins: [fill, stroke, text]
  const PAIR_COLORS = [
    ["#fdecd0", "#d4881a", "#7a4a08"], ["#dcefe4", "#2e8b6a", "#14503a"], ["#f7dde9", "#992c5d", "#66143a"],
    ["#e6e1f7", "#5b4bb0", "#32277a"], ["#fbe3da", "#c2552d", "#6e2b12"], ["#e9f2d5", "#5f8f1f", "#2c4a0a"],
    ["#d6f0f0", "#1f8a8a", "#0d4c4c"], ["#fde0e0", "#c24545", "#6e1c1c"], ["#fbf3c9", "#a8890f", "#5c4a05"],
    ["#dfe3fb", "#3f51b5", "#1f2a6b"], ["#d9f5e6", "#1d9e75", "#085041"], ["#ffe6cc", "#d2691e", "#7a3a0c"],
    ["#f1dcf7", "#8e44ad", "#4a1f5c"], ["#d9effb", "#1e88c8", "#0c4a70"], ["#efe6d8", "#8a6d3b", "#4a3716"],
  ];

  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const pairList = (n) => {
    const pairs = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
    return pairs;
  };
  const sumLabel = (n, sep) => (n <= 4
    ? LETTERS.slice(0, n).join(sep)
    : `a${sep}b${sep}…${sep}${LETTERS[n - 1]}`);

  function buildMultinomialScene({ stage, subT, introT, n, foldT, flash }) {
    const inS0 = stage === 0, inS1 = stage === 1, inS2 = stage === 2, inS3 = stage === 3;
    let total = 0;
    for (let i = 0; i < n; i++) total += LENGTHS[i];
    const unit = SIDE / total;
    const pos = [0];
    for (let i = 0; i < n; i++) pos.push(pos[i] + LENGTHS[i] * unit);
    const x0 = (W - SIDE) / 2 + 20;
    const y0 = (H - SIDE) / 2 + 30;
    const pairs = pairList(n);

    // Stage 0 → 1 : marks and the term labels fade in; the combined label slides outward
    // Stage 1 → 2 : grid lines grow across the square
    // Stage 2 → 3 : diagonal squares colour in, then each pair of twins together
    const splitOpacity = inS0 ? subT : 1;
    const combinedOffset = inS0 ? (32 + 33 * subT) : 65;
    const lineProgress = inS1 ? subT : (inS2 || inS3) ? 1 : 0;
    const t23 = inS2 ? subT : inS3 ? 1 : 0;
    const squaresT = clamp01(t23 / 0.2);
    const pairStep = 0.7 / pairs.length;
    const pairT = (k) => clamp01((t23 - 0.26 - k * pairStep) / (pairStep * 0.8));

    const out = [];
    const poly = (pts, fill, stroke, sw, op, title) => out.push({ kind: "poly", pts, fill, stroke, sw, op, title });
    const line = (p, q, stroke, sw, op) => out.push({ kind: "line", p, q, stroke, sw, op });
    const text = (p, t, size, fill, op, anchor, weight) => out.push({ kind: "text", p, t, size, fill, op, anchor, weight });
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    // Flip a point over the diagonal of the square: t = 0 in place, t = 1 mirrored.
    const flip = (p, t) => {
      const u = p[0] - x0, v = p[1] - y0;
      const along = (u + v) / 2, across = (u - v) / 2 * Math.cos(Math.PI * t);
      return [x0 + along + across, y0 + along - across];
    };
    const labelSize = (w, h) => Math.max(12, Math.min(38, Math.min(w, h) * 0.34));

    const introOutline = inS0 ? clamp01(introT / 0.4) : 1;
    const introLabel = inS0 ? clamp01((introT - 0.4) / 0.3) : 1;
    const introDims = inS0 ? clamp01((introT - 0.7) / 0.3) : 1;

    // Outer square
    poly(box(x0, y0, SIDE, SIDE), "none", A_STROKE, 2.5, introOutline);

    // Grid lines
    if (lineProgress > 0.001) {
      for (let i = 1; i < n; i++) {
        line([x0 + pos[i], y0], [x0 + pos[i], y0 + lineProgress * SIDE], A_STROKE, 1.5, 1);
        line([x0, y0 + pos[i]], [x0 + lineProgress * SIDE, y0 + pos[i]], A_STROKE, 1.5, 1);
      }
    }

    // Diagonal squares
    if (squaresT > 0.001) {
      for (let i = 0; i < n; i++) {
        const s = LENGTHS[i] * unit;
        poly(box(x0 + pos[i], y0 + pos[i], s, s), A_FILL, A_STROKE, 2, squaresT, `${LETTERS[i]} × ${LETTERS[i]} = ${LETTERS[i]}²`);
        const size = labelSize(s, s);
        const op = clamp01((squaresT - 0.4) / 0.6);
        if (op > 0.001) text([x0 + pos[i] + s / 2, y0 + pos[i] + s / 2 + size * 0.34], `${LETTERS[i]}²`, size, A_TEXT, op, "middle", 500);
      }
    }

    // Twin pairs. Lower twins first, then the upper twins, which may be folding over.
    const upper = [];
    pairs.forEach((pair, k) => {
      const t = pairT(k);
      if (t <= 0.001) return;
      const i = pair[0], j = pair[1];
      const colors = PAIR_COLORS[k % PAIR_COLORS.length];
      const name = LETTERS[i] + LETTERS[j];
      const wi = LENGTHS[i] * unit, wj = LENGTHS[j] * unit;
      const size = labelSize(wi, wj);
      const labelOp = clamp01((t - 0.4) / 0.6);
      // lower twin: column i, row j
      poly(box(x0 + pos[i], y0 + pos[j], wi, wj), colors[0], colors[1], 2, t, `${LETTERS[i]} × ${LETTERS[j]} = ${name}`);
      const centre = [x0 + pos[i] + wi / 2, y0 + pos[j] + wj / 2 + size * 0.34];
      const singleOp = labelOp * clamp01(1 - foldT / 0.45);
      const doubleOp = labelOp * clamp01((foldT - 0.55) / 0.45);
      if (singleOp > 0.001) text(centre, name, size, colors[2], singleOp, "middle", 500);
      if (doubleOp > 0.001) text(centre, `2${name}`, size, colors[2], doubleOp, "middle", 600);
      // upper twin: column j, row i
      upper.push({ pts: box(x0 + pos[j], y0 + pos[i], wj, wi), colors, name, size, t, labelOp, title: `${LETTERS[j]} × ${LETTERS[i]} = ${name}` });
    });
    upper.forEach((cell) => {
      const pts = cell.pts.map((p) => flip(p, foldT));
      poly(pts, cell.colors[0], cell.colors[1], 2, cell.t * (foldT > 0.999 ? 0 : 1), cell.title);
      const op = cell.labelOp * clamp01(1 - foldT * 3);
      if (op > 0.001) {
        const cx = (pts[0][0] + pts[2][0]) / 2, cy = (pts[0][1] + pts[2][1]) / 2;
        text([cx, cy + cell.size * 0.34], cell.name, cell.size, cell.colors[2], op, "middle", 500);
      }
    });

    // The diagonal, shown once everything is coloured
    const diagonalOpacity = clamp01((t23 - 0.9) / 0.1) * 0.55;
    if (diagonalOpacity > 0.001) {
      const pieces = 44;
      for (let k = 0; k < pieces; k += 2) {
        line([x0 + SIDE * k / pieces, y0 + SIDE * k / pieces], [x0 + SIDE * (k + 1) / pieces, y0 + SIDE * (k + 1) / pieces], "#333", 1.4, diagonalOpacity);
      }
    }

    // Marks at the split points
    if (splitOpacity > 0.001) {
      for (let i = 1; i < n; i++) {
        line([x0 + pos[i], y0 - 6], [x0 + pos[i], y0 + 6], AB_STROKE, 2.5, splitOpacity);
        line([x0 - 6, y0 + pos[i]], [x0 + 6, y0 + pos[i]], AB_STROKE, 2.5, splitOpacity);
      }
    }

    // (a+b+…)² label inside the square, only in stage 0
    const insideOpacity = (inS0 ? 1 - subT : 0) * introLabel;
    if (insideOpacity > 0.001) {
      text([x0 + SIDE / 2, y0 + SIDE / 2 + 16], `(${sumLabel(n, "+")})²`, n <= 3 ? 52 : 44, A_TEXT, insideOpacity, "middle", 500);
    }

    // L-shaped border added by the last term
    if (flash > 0.001 && n > 2) {
      const p = pos[n - 1];
      const pts = [[x0 + p, y0], [x0 + SIDE, y0], [x0 + SIDE, y0 + SIDE], [x0, y0 + SIDE], [x0, y0 + p], [x0 + p, y0 + p]];
      poly(pts, "none", FLASH, 4, flash);
    }

    // Dimension lines
    const dimH = (x1, x2, offset, label, op) => {
      if (op <= 0.001) return;
      const y = y0 - offset;
      line([x1, y], [x2, y], DIM, 1.2, op);
      line([x1, y - 5], [x1, y + 5], DIM, 1.2, op);
      line([x2, y - 5], [x2, y + 5], DIM, 1.2, op);
      text([(x1 + x2) / 2, y - 8], label, 20, DIM, op, "middle", 400);
    };
    const dimV = (y1, y2, offset, label, op) => {
      if (op <= 0.001) return;
      const x = x0 - offset;
      line([x, y1], [x, y2], DIM, 1.2, op);
      line([x - 5, y1], [x + 5, y1], DIM, 1.2, op);
      line([x - 5, y2], [x + 5, y2], DIM, 1.2, op);
      text([x - 8, (y1 + y2) / 2 + 6], label, 20, DIM, op, "end", 400);
    };
    // The combined label is written once, above the square. The left line keeps only its length.
    dimH(x0, x0 + SIDE, combinedOffset, sumLabel(n, " + "), introDims);
    dimV(y0, y0 + SIDE, combinedOffset, "", introDims);
    for (let i = 0; i < n; i++) {
      dimH(x0 + pos[i], x0 + pos[i + 1], 32, LETTERS[i], splitOpacity);
      dimV(y0 + pos[i], y0 + pos[i + 1], 32, LETTERS[i], splitOpacity);
    }

    return out;
  }

  const r = (n) => Math.round(n * 10) / 10;
  const toMarkup = (item) => {
    if (item.kind === 'poly') {
      return `<polygon points="${item.pts.map((q) => r(q[0]) + ',' + r(q[1])).join(' ')}" fill="${item.fill}" stroke="${item.stroke}" stroke-width="${item.sw}" stroke-linejoin="round" opacity="${r(item.op)}"/>`;
    }
    if (item.kind === 'line') {
      return `<line x1="${r(item.p[0])}" y1="${r(item.p[1])}" x2="${r(item.q[0])}" y2="${r(item.q[1])}" stroke="${item.stroke}" stroke-width="${item.sw}" opacity="${r(item.op)}"/>`;
    }
    return `<text x="${r(item.p[0])}" y="${r(item.p[1])}" text-anchor="${item.anchor}" fill="${item.fill}" font-size="${r(item.size)}" font-weight="${item.weight}" font-style="italic" font-family="${G_FONT}" opacity="${r(item.op)}">${item.t}</text>`;
  };
  return (step) => wrap(W, H, buildMultinomialScene({ stage: step - 1, subT: 0, introT: 1, n: 4, foldT: 0, flash: 0 }).map(toMarkup).join(''));
})();

const identityDiagrams = {
  'sum-1': sumFrame(1), 'sum-2': sumFrame(2), 'sum-3': sumFrame(3), 'sum-4': sumFrame(4),
  'diff-1': diffFrame(1), 'diff-2': diffFrame(2), 'diff-3': diffFrame(3), 'diff-4': diffFrame(4),
  'tri-1': triFrame(1), 'tri-2': triFrame(2), 'tri-3': triFrame(3), 'tri-4': triFrame(4),
  'dos-1': dosFrame(1), 'dos-2': dosFrame(2), 'dos-3': dosFrame(3), 'dos-4': dosFrame(4),
  'cub-1': cubFrame(1), 'cub-2': cubFrame(2), 'cub-3': cubFrame(3), 'cub-4': cubFrame(4),
  'pob-1': pobFrame(1), 'pob-2': pobFrame(2), 'pob-3': pobFrame(3), 'pob-4': pobFrame(4),
  'mul-1': mulFrame(1), 'mul-2': mulFrame(2), 'mul-3': mulFrame(3), 'mul-4': mulFrame(4),
};

export default identityDiagrams;
