'use client';
import React from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { CheckIcon, ChevronIcon, ReturnIcon } from '../site-search/searchIcons';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT, PATH_COLORS, fillText } from './pathsConfig';
import { buttonStyle, linkButtonStyle, Kicker, MathText } from './PathUi';
import PathCheckpoint from './PathCheckpoint';

/**
 * PathGuideHere: the "You are here" card of the docked guide. See PathGuideHereDocs.md.
 *
 * Shows the visitor's current step: number, title, tasks and ONE main button that runs the next task.
 * When the visitor is on another page (reviewing, looking ahead, off the path) the card shrinks
 * to number + title and its kicker reads "Your place" – the banner above it carries the only button.
 * While the step's checkpoint is open, PathCheckpoint is shown instead of the card.
 */

/** Label of the main button for a task. A task may carry its own `action` text. */
export function mainActionLabel(task) {
  if (!task) return '';
  if (task.action) return task.action;
  if (task.type === 'checkpoint') return PATHS_TEXT.startCheckpoint;
  if (task.type === 'tool') return /^try\s/i.test(task.label) ? task.label.replace(/^try\s/i, 'Open ') : PATHS_TEXT.openTool;
  return task.label;
}

export default function PathGuideHere() {
  const learningPath = useLearningPath();
  const {
    steps, currentIndex, currentStep, stepTasks, nextTask, situation, isComplete, doneSteps,
    checkpointOpen, runNextTask, returnToPlace,
  } = learningPath;
  if (!currentStep) return null;
  // While the checkpoint runs it takes the card's place.
  if (checkpointOpen && (situation === 'current' || situation === 'tool') && currentStep.checkpoint) return <PathCheckpoint key={currentStep.id} />;

  const stepNumber = currentIndex + 1;
  const away = situation !== 'current' && situation !== 'tool';
  const onTool = situation === 'tool';
  const tasks = currentStep.tasks || [];
  const tasksDoneCount = tasks.filter((task) => stepTasks[task.id]).length;
  const stepIsDone = !!doneSteps[currentStep.id];
  const isLastOpenStep = !nextTask && steps.every((step) => step.id === currentStep.id || step.optional || !!doneSteps[step.id]);

  let mainLabel = mainActionLabel(nextTask);
  if (!nextTask) mainLabel = isLastOpenStep ? PATHS_TEXT.finishPath : fillText(PATHS_TEXT.finishStep, { n: stepNumber });

  const numberCircle = (
    <span style={{
      width: 38, height: 38, borderRadius: '50%', border: `3px solid ${TOKENS.brand}`, display: 'grid',
      placeItems: 'center', fontWeight: 800, color: TOKENS.brand, flex: 'none', background: TOKENS.white, fontSize: 15,
    }}>{stepNumber}</span>
  );

  return (
    <section
      aria-label={away ? PATHS_TEXT.yourPlace : PATHS_TEXT.youAreHere}
      style={{
        border: `1px solid ${TOKENS.brandLine}`, borderRadius: 14, padding: 16,
        background: `linear-gradient(180deg, ${PATH_COLORS.hereFrom}, ${TOKENS.white})`,
        opacity: away ? 0.6 : 1,
      }}
    >
      <Kicker style={{ marginBottom: 10 }}>{away ? PATHS_TEXT.yourPlace : PATHS_TEXT.youAreHere}</Kicker>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {numberCircle}
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.25, color: TOKENS.ink }}>{currentStep.title}</div>
          <div style={{ fontSize: 12.5, color: TOKENS.muted, marginTop: 2 }}>
            {fillText(PATHS_TEXT.stepOf, { n: stepNumber, total: steps.length })}
            {' · '}
            {fillText(PATHS_TEXT.tasksDone, { done: tasksDoneCount, total: tasks.length })}
          </div>
        </div>
      </div>

      {away ? null : (
        <>
          <p style={{ fontSize: 13.5, color: TOKENS.body, lineHeight: 1.55, margin: '12px 0' }}>
            <MathText text={currentStep.essence} />
          </p>

          <ul style={{ margin: '0 0 14px', padding: 0, listStyle: 'none' }}>
            {tasks.map((task) => {
              const done = !!stepTasks[task.id];
              const isNext = !!nextTask && nextTask.id === task.id;
              return (
                <li key={task.id} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 0', fontSize: 13.5, color: TOKENS.body }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: '50%', display: 'grid', placeItems: 'center', flex: 'none',
                    border: `2px solid ${done || isNext ? TOKENS.brand : TOKENS.dim}`,
                    background: done ? TOKENS.brand : 'transparent', color: TOKENS.white, boxSizing: 'border-box',
                  }}>
                    {done ? <CheckIcon size={10} /> : null}
                  </span>
                  <span style={{
                    color: done ? TOKENS.muted : isNext ? TOKENS.ink : TOKENS.body,
                    textDecoration: done ? 'line-through' : 'none',
                    fontWeight: isNext ? 650 : 400,
                  }}>
                    {task.label}
                    {done ? <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}> (done)</span> : null}
                  </span>
                </li>
              );
            })}
          </ul>

          {isComplete && stepIsDone ? (
            <div role="status" style={{ borderRadius: 10, padding: '10px 12px', background: PATH_COLORS.okTint, color: PATH_COLORS.ok, fontSize: 13.5, fontWeight: 600, display: 'flex', gap: 8, alignItems: 'center' }}>
              <CheckIcon size={15} />
              <span>{PATHS_TEXT.pathFinished}</span>
            </div>
          ) : (
            <button type="button" className="lmc-path-btn-primary" onClick={runNextTask} style={{ ...buttonStyle('primary'), width: '100%' }}>
              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{mainLabel}</span>
              <ChevronIcon direction="right" size={15} />
            </button>
          )}

          {onTool ? (
            <div style={{ marginTop: 10, textAlign: 'center' }}>
              <button type="button" className="lmc-path-link" onClick={returnToPlace} style={linkButtonStyle()}>
                <ReturnIcon size={14} />
                {fillText(PATHS_TEXT.backToStep, { n: stepNumber })}
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
