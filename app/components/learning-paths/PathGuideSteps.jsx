'use client';
import React, { useEffect, useState } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { CheckIcon, EyeIcon } from '../site-search/searchIcons';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT } from './pathsConfig';
import { buttonStyle, MathText } from './PathUi';

/**
 * PathGuideSteps: the "All steps" list of the docked guide. See PathGuideStepsDocs.md.
 *
 * One line per step: a dot (done ✓ / current ring / upcoming number), the title, and a tag
 * ("You are here" on the current step, "Viewing" on the step whose page is open).
 * Clicking a row opens a small detail under it: the step's essence and one button
 * (Review / Look ahead / Go to this step). Only one detail is open at a time.
 */

function tagStyle(brand) {
  return {
    fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 999, whiteSpace: 'nowrap', flex: 'none',
    color: brand ? TOKENS.brand : TOKENS.slate,
    background: brand ? TOKENS.brandTint : TOKENS.surface2,
  };
}

export default function PathGuideSteps() {
  const learningPath = useLearningPath();
  const { steps, currentIndex, viewingIndex, doneSteps, goToStep, returnToPlace } = learningPath;
  const [openIndex, setOpenIndex] = useState(-1);

  // A new page closes the open detail.
  useEffect(() => {
    setOpenIndex(-1);
  }, [viewingIndex, currentIndex]);

  if (!steps.length) return null;

  return (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {steps.map((step, index) => {
        const done = !!doneSteps[step.id];
        const isCurrent = index === currentIndex;
        const isViewed = index === viewingIndex && !isCurrent;
        const isOpen = openIndex === index;
        const isLast = index === steps.length - 1;
        const detailId = `lmc-path-step-detail-${index}`;

        let dotStyle = { border: `2px solid ${TOKENS.line}`, background: TOKENS.white, color: TOKENS.dim };
        if (done) dotStyle = { border: `2px solid ${TOKENS.brand}`, background: TOKENS.brand, color: TOKENS.white };
        else if (isCurrent) dotStyle = { border: `3px solid ${TOKENS.brand}`, background: TOKENS.white, color: TOKENS.brand };

        let nameStyle = { color: TOKENS.muted, fontWeight: 400 };
        if (isCurrent) nameStyle = { color: TOKENS.ink, fontWeight: 700 };
        else if (isViewed) nameStyle = { color: TOKENS.ink, fontWeight: 650 };
        else if (done) nameStyle = { color: TOKENS.body, fontWeight: 400 };

        return (
          <li key={step.id} style={{ position: 'relative' }}>
            {isLast ? null : (
              <span aria-hidden="true" style={{
                position: 'absolute', left: 10, top: 29, bottom: -7, width: 2,
                background: done ? TOKENS.brand : TOKENS.line,
              }} />
            )}
            <button
              type="button"
              className="lmc-path-row"
              aria-expanded={isOpen}
              aria-controls={detailId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              style={{
                display: 'flex', alignItems: 'center', gap: 11, width: 'calc(100% + 16px)', padding: '7px 8px', margin: '0 -8px',
                border: 0, background: 'none', borderRadius: 8, textAlign: 'left', fontSize: 14, fontFamily: 'inherit',
                cursor: 'pointer', position: 'relative',
              }}
            >
              <span style={{
                width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10.5,
                fontWeight: 700, flex: 'none', position: 'relative', zIndex: 1, boxSizing: 'border-box',
                boxShadow: isViewed ? `0 0 0 3px ${TOKENS.white}, 0 0 0 5px ${TOKENS.slate}` : 'none',
                ...dotStyle,
              }}>
                {done ? <CheckIcon size={11} /> : index + 1}
              </span>
              <span style={{ flex: 1, minWidth: 0, ...nameStyle }}>
                {step.title}
                {step.optional ? <span style={{ color: TOKENS.dim, fontWeight: 400 }}> {PATHS_TEXT.optional}</span> : null}
              </span>
              {isCurrent ? <span style={tagStyle(true)}>{PATHS_TEXT.youAreHere}</span> : null}
              {isViewed ? <span style={tagStyle(false)}>{PATHS_TEXT.viewing}</span> : null}
            </button>

            {isOpen ? (
              <div id={detailId} className="lmc-path-fade" style={{
                margin: '2px 0 8px 33px', padding: '10px 12px', borderRadius: 10, background: TOKENS.surface,
                fontSize: 13, lineHeight: 1.5, color: TOKENS.body,
              }}>
                <MathText text={step.essence} />
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  {isCurrent ? (
                    <button type="button" className="lmc-path-btn-ghost" onClick={returnToPlace} style={buttonStyle('ghost', 'sm')}>
                      {PATHS_TEXT.goToStep}
                    </button>
                  ) : (
                    <button type="button" className={done ? 'lmc-path-btn-quiet' : 'lmc-path-btn-ghost'} onClick={() => goToStep(index)} style={buttonStyle(done ? 'quiet' : 'ghost', 'sm')}>
                      <EyeIcon size={14} />
                      {done || index < currentIndex ? PATHS_TEXT.review : PATHS_TEXT.lookAhead}
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
