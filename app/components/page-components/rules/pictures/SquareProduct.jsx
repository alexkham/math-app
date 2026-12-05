// SquareProduct.jsx
// Picture for "the product of two square matrices of order n is a square matrix of order n":
//   A (n × n) · B (n × n) = AB (n × n): three boxes of one shape.
// Built from the rows-and-columns pattern (./patterns/MatrixGrid.jsx).
//
// Used as tab content of <Theorem>:  { component: 'SquareProduct', props: { n: 3 } }
// Props: n         order of the square matrices in the drawing (default 3)
//        caption   false -> no caption

import React from 'react';
import { MatrixGrid, MatrixName, CELL as U, MATRIX_COLORS, PICTURE_INK as INK, PICTURE_MUTED as MUTED } from './patterns/MatrixGrid';

const { blue: BLUE, amber: AMBER, gray: GRAY } = MATRIX_COLORS;

const SquareProduct = ({ n = 3, caption = true }) => {
  const S = n * U;
  const padX = 24;
  const sign = 40;
  const cy = 14 + S / 2;
  const sizeY = cy + S / 2 + 20;
  const H = sizeY + 14;
  const aX = padX + S / 2;
  const bX = aX + S + sign;
  const rX = bX + S + sign;
  const W = rX + S / 2 + padX;

  return (
    <figure style={{ margin: '6px 0 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" style={{ display: 'block', width: '100%', maxWidth: Math.round(W * 1.15), height: 'auto', margin: '0 auto' }}
        aria-label="A and B are square matrices of order n. Their product AB is a square matrix of order n as well.">
        <g fontFamily="inherit" fontSize="13" fill={MUTED} textAnchor="middle">
          <MatrixGrid cx={aX} cy={cy} rows={n} cols={n} color={BLUE} mark="row" />
          <MatrixName x={aX} y={cy + 6}>A</MatrixName>
          <text x={aX} y={sizeY}>n × n</text>
          <text x={aX + S / 2 + sign / 2} y={cy + 6} fontSize="20" fill={INK}>·</text>
          <MatrixGrid cx={bX} cy={cy} rows={n} cols={n} color={AMBER} mark="col" />
          <MatrixName x={bX} y={cy + 6}>B</MatrixName>
          <text x={bX} y={sizeY}>n × n</text>
          <text x={bX + S / 2 + sign / 2} y={cy + 6} fontSize="18" fill={INK}>=</text>
          <MatrixGrid cx={rX} cy={cy} rows={n} cols={n} color={GRAY} cells={[[0, 0]]} />
          <MatrixName x={rX} y={cy + 6} size={16}>AB</MatrixName>
          <text x={rX} y={sizeY}>n × n</text>
        </g>
      </svg>
      {caption && (
        <figcaption style={{ fontSize: 14, color: MUTED, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
          A row of A has n entries and a column of B has n entries, so every product exists. The result keeps the order n.
        </figcaption>
      )}
    </figure>
  );
};

export default SquareProduct;
