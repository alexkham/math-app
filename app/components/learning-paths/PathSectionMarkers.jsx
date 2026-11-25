'use client';
import { useEffect } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT, PATH_COLORS, fillText } from './pathsConfig';

/**
 * PathSectionMarkers: marks the sections of the current step on its lesson page.
 * See PathSectionMarkersDocs.md.
 *
 * Only on the page of the visitor's CURRENT step. For every task of that step that has an
 * anchor, the section with that id gets
 *   - the class lmc-path-marked (a 3px brand line on its left edge), and
 *   - a small label above its heading: "Step 4, task 1: Read the definition"
 *     ("✓ Done · …" once the task is done).
 * Lesson page components are not edited: this works on the DOM. The page may render its
 * sections late or re-render them, so a MutationObserver puts a lost marker back.
 * Everything is removed when the visitor leaves the page or the step changes.
 * A missing anchor is skipped silently (npm run check-paths reports it).
 *
 * Renders nothing but one <style> element.
 */

const MARKED_CLASS = 'lmc-path-marked';
const LABEL_CLASS = 'lmc-path-marker-label';
const LABEL_ATTR = 'data-lmc-path-task';

const ROUTE_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8.2 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.8"/></svg>';
const CHECK_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.2 4.2L19 7"/></svg>';

const MARKERS_CSS = `
.${MARKED_CLASS} { box-shadow: inset 3px 0 0 ${TOKENS.brand}; scroll-margin-top: 76px; }
.${LABEL_CLASS} {
  display: flex; align-items: center; gap: 5px; margin: 0 0 6px; padding: 0;
  font-size: 12px; font-weight: 600; line-height: 1.3; color: ${TOKENS.brand};
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; text-align: left;
}
.${LABEL_CLASS}[data-done="true"] .lmc-path-marker-done { color: ${PATH_COLORS.ok}; display: inline-flex; align-items: center; gap: 4px; }
`;

function buildLabel(taskId) {
  const label = document.createElement('div');
  label.className = LABEL_CLASS;
  label.setAttribute(LABEL_ATTR, taskId);
  return label;
}

function fillLabel(label, text, done) {
  const state = done ? 'true' : 'false';
  if (label.getAttribute('data-done') === state && label.getAttribute('data-text') === text) return;
  label.setAttribute('data-done', state);
  label.setAttribute('data-text', text);
  label.innerHTML = done
    ? `<span class="lmc-path-marker-done">${CHECK_SVG}<span></span></span><span></span>`
    : `${ROUTE_SVG}<span></span>`;
  const spans = label.querySelectorAll('span:not(.lmc-path-marker-done)');
  if (done) {
    spans[0].textContent = `${PATHS_TEXT.markerDone} ·`;
    spans[1].textContent = text;
  } else {
    spans[0].textContent = text;
  }
}

function clearMarkers() {
  document.querySelectorAll(`.${LABEL_CLASS}`).forEach((label) => label.remove());
  document.querySelectorAll(`.${MARKED_CLASS}`).forEach((section) => section.classList.remove(MARKED_CLASS));
}

export default function PathSectionMarkers() {
  const learningPath = useLearningPath();
  const { situation, currentStep, currentIndex, stepTasks } = learningPath;

  const active = situation === 'current' && !!currentStep;
  const stepId = currentStep ? currentStep.id : '';
  // One string that changes whenever a task of the step is ticked.
  const doneKey = currentStep ? currentStep.tasks.map((task) => (stepTasks[task.id] ? '1' : '0')).join('') : '';

  useEffect(() => {
    if (!active) return undefined;
    const stepNumber = currentIndex + 1;
    const marks = currentStep.tasks
      .map((task, taskIndex) => ({ task, taskIndex }))
      .filter(({ task }) => !!task.anchor && (!task.route || task.route === currentStep.route));

    const apply = () => {
      marks.forEach(({ task, taskIndex }) => {
        const section = document.getElementById(task.anchor);
        if (!section) return;
        if (!section.classList.contains(MARKED_CLASS)) section.classList.add(MARKED_CLASS);
        let label = section.querySelector(`.${LABEL_CLASS}[${LABEL_ATTR}="${task.id}"]`);
        if (!label) {
          label = buildLabel(task.id);
          const heading = section.querySelector('h1, h2, h3');
          if (heading && heading.parentNode) heading.parentNode.insertBefore(label, heading);
          else section.insertBefore(label, section.firstChild);
        }
        const text = fillText(PATHS_TEXT.markerLabel, { n: stepNumber, task: taskIndex + 1, label: task.label });
        fillLabel(label, text, !!stepTasks[task.id]);
      });
    };

    apply();
    // Put markers back when the page renders its sections late or again.
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
    });
    const root = document.querySelector('.lmc-path-page') || document.body;
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      clearMarkers();
    };
    // currentStep and stepTasks are covered by stepId and doneKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, stepId, doneKey, currentIndex]);

  return <style dangerouslySetInnerHTML={{ __html: MARKERS_CSS }} />;
}
