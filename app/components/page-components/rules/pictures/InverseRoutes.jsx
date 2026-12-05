// InverseRoutes.jsx
// Picture for "(AB)^-1 = B^-1 A^-1": two routes from the same pair of matrices to the same matrix.
//   route 1: A · B  -> multiply -> AB -> invert -> (AB)^-1
//   route 2: A · B  -> invert each, swap the order -> B^-1 · A^-1 -> multiply -> B^-1 A^-1
// Same layout as ProductRoutes.jsx (transpose of a product). All matrices are square, so the shapes do not
// change; A stays blue and B stays amber, and an inverted matrix is drawn as the same box filled dark.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'InverseRoutes', props: { n: 3 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        caption   false -> no caption

import React, { useId } from 'react';
import { MatrixGrid as Box, MatrixName as Name, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, gray: GRAY, green: GREEN } = MATRIX_COLORS;

const Inv = ({ size = 11 }) => <tspan fontSize={size} fontStyle="normal" dy="-7">−1</tspan>;

const InverseRoutes = ({ n = 3, caption = true }) => {
  const arrow = `inverse-arrow-${useId().replace(/:/g, '')}`;
  const s = n * U;
  const gap = 28; // room for the product dot between two boxes
  const padX = 40;
  const leftW = 2 * s + gap;
  const leftMid = padX + leftW / 2;
  const arrowLen = 130;
  const rightMid = padX + leftW + arrowLen + 20 + s / 2;
  const labelW = 120; // "(AB)^-1 = B^-1 A^-1" beside the result
  const W = rightMid + s / 2 + labelW;

  const topMid = 34 + s / 2;
  const sizeGap = 20;
  const downLen = 66;
  const downTop = topMid + s / 2 + sizeGap + 12;
  const botMid = downTop + downLen + 18 + s / 2;
  const H = botMid + s / 2 + sizeGap + 30;

  const x1 = leftMid - gap / 2 - s / 2;
  const x2 = leftMid + gap / 2 + s / 2;
  const leftEdge = x2 + s / 2;
  const resLeft = rightMid - s / 2;
  const sizeY = (mid) => mid + s / 2 + sizeGap;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.05), height: 'auto', margin: '0 auto' }}
        aria-label="Two routes from A and B to the same matrix. Route one: multiply A and B, then invert the product. Route two: invert A and B, swap their order, then multiply.">
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={MUTED} />
          </marker>
        </defs>
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <text x={leftMid} y="16" fontSize="12" fontWeight="600" fill="#06357A" letterSpacing=".04em">START</text>

          <Box cx={x1} cy={topMid} rows={n} cols={n} color={BLUE} />
          <Name x={x1} y={topMid + 6}>A</Name>
          <text x={x1} y={sizeY(topMid)}>n × n</text>
          <text x={leftMid} y={topMid + 6} fontSize="18" fill={INK}>·</text>
          <Box cx={x2} cy={topMid} rows={n} cols={n} color={AMBER} />
          <Name x={x2} y={topMid + 6}>B</Name>
          <text x={x2} y={sizeY(topMid)}>n × n</text>

          <line x1={leftEdge + 22} y1={topMid} x2={resLeft - 18} y2={topMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(leftEdge + 22 + resLeft - 18) / 2} y={topMid - 10} fontWeight="600" fill={INK}>multiply</text>

          <Box cx={rightMid} cy={topMid} rows={n} cols={n} color={GRAY} />
          <Name x={rightMid} y={topMid + 6}>AB</Name>
          <text x={rightMid} y={sizeY(topMid)}>n × n</text>

          <line x1={leftMid} y1={downTop} x2={leftMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={leftMid + 12} y={downTop + downLen / 2 - 4} textAnchor="start" fontWeight="600" fill={INK}>invert each,</text>
          <text x={leftMid + 12} y={downTop + downLen / 2 + 13} textAnchor="start" fontWeight="600" fill={INK}>swap the order</text>

          <line x1={rightMid} y1={downTop} x2={rightMid} y2={downTop + downLen} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={rightMid + 12} y={downTop + downLen / 2 + 5} textAnchor="start" fontWeight="600" fill={INK}>invert</text>

          <Box cx={x1} cy={botMid} rows={n} cols={n} color={AMBER} mark="all" />
          <Name x={x1} y={botMid + 6}>B<Inv /></Name>
          <text x={x1} y={sizeY(botMid)}>n × n</text>
          <text x={leftMid} y={botMid + 6} fontSize="18" fill={INK}>·</text>
          <Box cx={x2} cy={botMid} rows={n} cols={n} color={BLUE} mark="all" />
          <Name x={x2} y={botMid + 6}>A<Inv /></Name>
          <text x={x2} y={sizeY(botMid)}>n × n</text>

          <line x1={leftEdge + 22} y1={botMid} x2={resLeft - 18} y2={botMid} stroke={MUTED} strokeWidth="1.5" markerEnd={`url(#${arrow})`} />
          <text x={(leftEdge + 22 + resLeft - 18) / 2} y={botMid - 10} fontWeight="600" fill={INK}>multiply</text>

          <Box cx={rightMid} cy={botMid} rows={n} cols={n} color={GREEN} mark="all" strokeWidth={2} />
          <text x={rightMid} y={sizeY(botMid)}>n × n</text>
          <Name x={rightMid + s / 2 + 14} y={botMid - 6} size={17} anchor="start" halo={false}>(AB)<Inv /></Name>
          <Name x={rightMid + s / 2 + 14} y={botMid + 18} size={17} anchor="start" halo={false}>= B<Inv /><tspan dy="7">A</tspan><Inv /></Name>
          <text x={rightMid} y={sizeY(botMid) + 22} fontSize="12" fontWeight="600" fill="#15803D" letterSpacing=".04em">SAME MATRIX</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          Multiply, then invert. Or invert each matrix, swap the order, then multiply. Both routes end at the same matrix.
          <br />
          A dark box is an inverse. <i>B</i> (amber) comes first in the lower row.
        </figcaption>
      )}
    </figure>
  );
};

export default InverseRoutes;
