'use client';
import React, { useState } from 'react';
import { TOKENS } from '../site-search/searchConfig';
import { CheckIcon, ChevronIcon, SparkIcon } from '../site-search/searchIcons';
import { useSiteSearch } from '../site-search/SearchProvider';
import { useLearningPath } from './LearningPathProvider';
import { PATHS_TEXT, PATH_COLORS, fillText } from './pathsConfig';
import { buttonStyle, linkButtonStyle, Kicker, MathText } from './PathUi';

/**
 * PathCheckpoint: the short quiz of a step. See PathCheckpointDocs.md.
 *
 * Shown by PathGuideHere in place of the "You are here" card while the checkpoint is open.
 *   Question view: "Checkpoint · question 1 of 2", the prompt, options A–D. After a pick the
 *                  right option turns green, a wrong pick red, and the explanation appears;
 *                  then "Next question" / "See result". "Not now – back to the step" cancels.
 *   Pass (score ≥ passScore): green result; the checkpoint task is ticked; "Go to step N+1"
 *                  finishes the step.
 *   Fail:          amber result with "Take a short review" (goes to the step's review page),
 *                  "Try again" and "Explain my mistake" (opens Ask AI with the first missed
 *                  question and the chosen answer).
 * Answers live in the page data; there is no protection against looking them up.
 */

const OPTION_LETTERS = 'ABCD';

function plainText(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

export default function PathCheckpoint() {
  const learningPath = useLearningPath();
  const search = useSiteSearch();
  const {
    steps, currentIndex, currentStep, closeCheckpoint, recordCheckpoint, finishStep, takeReview, logEvent,
  } = learningPath;

  const [questionIndex, setQuestionIndex] = useState(0);
  const [picked, setPicked] = useState(null); // option index picked for the question on screen
  const [answers, setAnswers] = useState([]); // option index picked per finished question
  const [result, setResult] = useState(null); // { score, total, passed }

  const checkpoint = currentStep && currentStep.checkpoint;
  if (!checkpoint || !Array.isArray(checkpoint.questions) || checkpoint.questions.length === 0) return null;

  const questions = checkpoint.questions;
  const total = questions.length;
  const stepNumber = currentIndex + 1;
  const upcomingStep = steps[currentIndex + 1] || null;

  const restart = () => {
    setQuestionIndex(0);
    setPicked(null);
    setAnswers([]);
    setResult(null);
  };

  const goOn = () => {
    const allAnswers = [...answers, picked];
    if (questionIndex < total - 1) {
      setAnswers(allAnswers);
      setQuestionIndex(questionIndex + 1);
      setPicked(null);
      return;
    }
    const score = allAnswers.filter((answer, index) => answer === questions[index].answer).length;
    const passed = recordCheckpoint(currentStep.id, score, total);
    setAnswers(allAnswers);
    setResult({ score, total, passed });
  };

  const explainMistake = () => {
    const missedIndex = answers.findIndex((answer, index) => answer !== questions[index].answer);
    if (missedIndex === -1) return;
    const missed = questions[missedIndex];
    const text = fillText(PATHS_TEXT.explainPrompt, {
      step: currentStep.title,
      question: plainText(missed.prompt),
      chosen: plainText(missed.options[answers[missedIndex]]),
      correct: plainText(missed.options[missed.answer]),
    });
    logEvent('ask', currentStep.id, { questionId: missed.id });
    search.openAssistant(text, 'path');
  };

  const frameStyle = {
    border: `1px solid ${TOKENS.brandLine}`, borderRadius: 14, padding: 16,
    background: `linear-gradient(180deg, ${PATH_COLORS.hereFrom}, ${TOKENS.white})`,
  };

  // ---------- result ----------
  if (result) {
    const scoreLine = fillText(PATHS_TEXT.scoreLine, { score: result.score, total: result.total });
    if (result.passed) {
      return (
        <section role="status" aria-label={scoreLine} style={{ borderRadius: 12, padding: 14, background: PATH_COLORS.okTint }}>
          <h4 style={{ margin: '0 0 4px', fontSize: 15, color: PATH_COLORS.ok, display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckIcon size={15} />
            {scoreLine}
          </h4>
          <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.5, color: TOKENS.body }}>
            {upcomingStep
              ? fillText(PATHS_TEXT.passBody, { n: stepNumber, title: upcomingStep.title })
              : fillText(PATHS_TEXT.passBodyLast, { n: stepNumber })}
          </p>
          <button type="button" className="lmc-path-btn-primary" onClick={finishStep} style={{ ...buttonStyle('primary'), width: '100%' }}>
            {upcomingStep ? fillText(PATHS_TEXT.goToStepNumber, { n: stepNumber + 1 }) : PATHS_TEXT.finishPath}
            <ChevronIcon direction="right" size={15} />
          </button>
        </section>
      );
    }
    const review = checkpoint.onFail && checkpoint.onFail.review;
    return (
      <section role="status" aria-label={scoreLine} style={{ borderRadius: 12, padding: 14, background: PATH_COLORS.warnTint }}>
        <h4 style={{ margin: '0 0 4px', fontSize: 15, color: PATH_COLORS.warn }}>{scoreLine}</h4>
        <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.5, color: TOKENS.body }}>{PATHS_TEXT.failBody}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {review ? (
            <button type="button" className="lmc-path-btn-primary" onClick={() => takeReview(review)} style={buttonStyle('primary', 'sm')}>
              {PATHS_TEXT.takeReview}
              {review.minutes ? <span style={{ fontWeight: 400, opacity: 0.85 }}>· {fillText(PATHS_TEXT.reviewMinutes, { minutes: review.minutes })}</span> : null}
            </button>
          ) : null}
          <button type="button" className="lmc-path-btn-quiet" onClick={restart} style={buttonStyle('quiet', 'sm')}>
            {PATHS_TEXT.tryAgain}
          </button>
          <button type="button" className="lmc-path-btn-quiet" onClick={explainMistake} style={buttonStyle('quiet', 'sm')}>
            <SparkIcon size={13} />
            {PATHS_TEXT.explainMistake}
          </button>
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="button" className="lmc-path-link" onClick={closeCheckpoint} style={linkButtonStyle()}>
            {PATHS_TEXT.notNow}
          </button>
        </div>
      </section>
    );
  }

  // ---------- question ----------
  const question = questions[questionIndex];
  const hasPicked = picked !== null;
  const pickedRight = hasPicked && picked === question.answer;

  return (
    <section aria-label={fillText(PATHS_TEXT.checkpointQuestion, { n: questionIndex + 1, total })} style={frameStyle}>
      <Kicker>{fillText(PATHS_TEXT.checkpointQuestion, { n: questionIndex + 1, total })}</Kicker>
      <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.5, margin: '10px 0 12px', color: TOKENS.ink, overflowX: 'auto', overflowY: 'hidden' }}>
        <MathText text={question.prompt} />
      </div>

      <div role="group" aria-label={plainText(question.prompt)}>
        {question.options.map((option, optionIndex) => {
          const isAnswer = optionIndex === question.answer;
          const isPicked = optionIndex === picked;
          let border = TOKENS.line;
          let background = TOKENS.white;
          if (hasPicked && isAnswer) {
            border = PATH_COLORS.ok;
            background = PATH_COLORS.okTint;
          } else if (hasPicked && isPicked) {
            border = PATH_COLORS.wrong;
            background = PATH_COLORS.wrongTint;
          }
          return (
            <button
              key={optionIndex}
              type="button"
              className="lmc-path-option"
              disabled={hasPicked}
              aria-pressed={isPicked}
              onClick={() => setPicked(optionIndex)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, width: '100%', textAlign: 'left', padding: '10px 12px',
                borderRadius: 10, border: `1px solid ${border}`, background, marginBottom: 7, fontSize: 14,
                fontFamily: 'inherit', color: TOKENS.ink, cursor: hasPicked ? 'default' : 'pointer', lineHeight: 1.4,
              }}
            >
              <span style={{
                width: 22, height: 22, borderRadius: 6, background: TOKENS.surface2, display: 'grid', placeItems: 'center',
                fontSize: 12, fontWeight: 700, color: TOKENS.slate, flex: 'none',
              }}>{OPTION_LETTERS[optionIndex]}</span>
              <span style={{ minWidth: 0 }}><MathText text={option} /></span>
            </button>
          );
        })}
      </div>

      {hasPicked ? (
        <>
          <div role="status" style={{ fontSize: 13.5, lineHeight: 1.55, color: TOKENS.body, margin: '6px 0 12px' }}>
            <strong style={{ color: pickedRight ? PATH_COLORS.ok : PATH_COLORS.wrong }}>
              {pickedRight ? PATHS_TEXT.checkpointCorrect : PATHS_TEXT.checkpointWrong}
            </strong>{' '}
            <MathText text={question.explain} />
          </div>
          <button type="button" className="lmc-path-btn-primary" onClick={goOn} style={{ ...buttonStyle('primary'), width: '100%' }}>
            {questionIndex < total - 1 ? PATHS_TEXT.nextQuestion : PATHS_TEXT.seeResult}
          </button>
        </>
      ) : (
        <div style={{ marginTop: 6 }}>
          <button type="button" className="lmc-path-link" onClick={closeCheckpoint} style={linkButtonStyle()}>
            {PATHS_TEXT.notNow}
          </button>
        </div>
      )}
    </section>
  );
}
