import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Gift,
  RotateCcw,
  Send,
  Sparkles
} from 'lucide-react';
import {
  AREAS,
  TASKS,
  evaluateTaskSubmission,
  getCriterionById,
  localizeArea,
  localizeCriterion,
  localizeTask
} from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import DragDropSteps from './DragDropSteps';
import MathFormula from './MathFormula';
import { IceCrystalMark, SeriesFormula } from './WinterBackdrop';

function createInitialStepOrder(task, existingSubmission) {
  if (task.type === 'gift') {
    return [];
  }
  if (
    existingSubmission &&
    existingSubmission.answers &&
    Array.isArray(existingSubmission.answers.stepOrder) &&
    existingSubmission.answers.stepOrder.length === task.steps.length
  ) {
    return [...existingSubmission.answers.stepOrder];
  }
  return [...task.initialOrder];
}

function FestiveGiftBoxIllustration({ opened }) {
  return (
    <svg
      viewBox="0 0 220 200"
      className="w-44 h-40 sm:w-52 sm:h-48 mx-auto drop-shadow-[0_12px_24px_rgba(12,33,56,0.18)]"
      aria-hidden="true"
    >
      {/* Subtle golden glow behind opened gift */}
      {opened && (
        <g>
          <circle cx="110" cy="82" r="54" fill="rgba(229, 196, 120, 0.28)" />
          <circle cx="110" cy="76" r="34" fill="rgba(242, 214, 141, 0.35)" />
          {/* Rising golden sparkles */}
          <path d="M68 48 L71 39 L74 48 L83 51 L74 54 L71 63 L68 54 L59 51 Z" fill="#d4a548" />
          <path d="M148 38 L150 31 L152 38 L159 40 L152 42 L150 49 L148 42 L141 40 Z" fill="#d4a548" />
          <circle cx="110" cy="30" r="4" fill="#e5c478" />
          <circle cx="90" cy="54" r="3" fill="#1b654d" />
          <circle cx="132" cy="58" r="3.2" fill="#e5c478" />
        </g>
      )}

      {/* Gift box base */}
      <rect
        x="48"
        y="94"
        width="124"
        height="84"
        rx="8"
        fill="#124a38"
        stroke="#0c2138"
        strokeWidth="2"
      />
      {/* Subtle winter stripe accents */}
      <rect x="48" y="94" width="124" height="14" fill="rgba(12,33,56,0.22)" />
      {/* Vertical golden ribbon on box */}
      <rect x="99" y="94" width="22" height="84" fill="#d4a548" />
      <rect x="108" y="94" width="4" height="84" fill="#f2d68d" opacity="0.65" />

      {/* Gift lid (tilted open when unwrapped) */}
      <g
        transform={opened ? 'translate(16, -24) rotate(-14 110 86)' : 'translate(0, 0)'}
        style={{ transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <rect
          x="40"
          y="70"
          width="140"
          height="28"
          rx="6"
          fill="#0c2138"
          stroke="#e5c478"
          strokeWidth="1.8"
        />
        <rect x="99" y="70" width="22" height="28" fill="#d4a548" />
        {/* Satin golden bow */}
        <path
          d="M110 70 C90 42, 62 46, 68 64 C73 74, 96 72, 110 70 Z"
          fill="#d4a548"
          stroke="#b8862b"
          strokeWidth="1.5"
        />
        <path
          d="M110 70 C130 42, 158 46, 152 64 C147 74, 124 72, 110 70 Z"
          fill="#e5c478"
          stroke="#b8862b"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="68" r="8" fill="#f2d68d" stroke="#b8862b" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function TaskCard({
  task,
  submission,
  lang = 'en',
  onSubmitTask,
  onBackToCalendar,
  onNavigateTask,
  onOpenResults,
  allCompleted
}) {
  const [stepOrder, setStepOrder] = useState(() => createInitialStepOrder(task, submission));
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    setStepOrder(createInitialStepOrder(task, submission));
    setIsRetrying(false);
  }, [task.id]);

  const t = getTranslations(lang);
  const localizedTask = localizeTask(task, lang);
  const showResultView = Boolean(submission) && !isRetrying;
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;
  const stepsBreakdown = submission?.breakdown?.steps;
  const wrongCount = stepsBreakdown
    ? Math.max(0, stepsBreakdown.totalSteps - stepsBreakdown.exactMatches)
    : 0;

  const taskIndex = TASKS.findIndex((item) => item.id === task.id);
  const prevTask = taskIndex > 0 ? TASKS[taskIndex - 1] : null;
  const nextTask = taskIndex < TASKS.length - 1 ? TASKS[taskIndex + 1] : null;
  const areaMeta = localizeArea(AREAS[task.area], lang);
  const givenCriterion = task.correctCriterion
    ? localizeCriterion(getCriterionById(task.correctCriterion), lang)
    : null;

  function handleFinalSubmit(event) {
    event.preventDefault();
    if (showResultView) return;

    const evaluation = evaluateTaskSubmission(task, { stepOrder });
    onSubmitTask(task.id, evaluation);
    setIsRetrying(false);
  }

  function handleOpenGift() {
    if (submission) return;
    const evaluation = evaluateTaskSubmission(task, { opened: true });
    onSubmitTask(task.id, evaluation);
  }

  function handleRetryTask() {
    setIsRetrying(true);
  }

  // Dedicated First Week Completed Gift Package Experience (Day 7)
  if (localizedTask.type === 'gift') {
    const isOpened = Boolean(submission);

    return (
      <article className="space-y-6">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToCalendar}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-sm font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.backToCalendar}
          </button>

          <div className="flex items-center gap-2">
            {prevTask && (
              <button
                type="button"
                onClick={() => onNavigateTask(prevTask.id)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                {t.dayLabel(prevTask.doorNumber)}
              </button>
            )}
            {nextTask && (
              <button
                type="button"
                onClick={() => onNavigateTask(nextTask.id)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
              >
                {t.dayLabel(nextTask.doorNumber)}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Gift Package Card */}
        <div className="bg-white border border-[#e0c37e] rounded-2xl shadow-[0_12px_34px_rgba(12,33,56,0.09)] overflow-hidden">
          <header className="bg-gradient-to-r from-[#0c2138] via-[#133352] to-[#124a38] text-white px-6 sm:px-8 py-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#dbeaf7]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f2d68d] shrink-0" aria-hidden="true" />
                <span>{t.giftHeaderTag(localizedTask.doorNumber)}</span>
              </div>
              <span className="font-mono-tabular font-semibold text-[#f2d68d]">
                {isOpened
                  ? t.giftHeaderEarned(submission.earnedPoints, localizedTask.maxPoints)
                  : t.giftHeaderPending(localizedTask.maxPoints)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
              {t.dayLabel(localizedTask.doorNumber)} – {localizedTask.title}
            </h1>
          </header>

          <div className="p-6 sm:p-10 text-center space-y-6 bg-gradient-to-b from-[#fbf5e7]/55 via-white to-[#f5fafe]">
            <button
              type="button"
              onClick={handleOpenGift}
              disabled={isOpened}
              className={`block mx-auto rounded-2xl p-2 transition-transform ${
                isOpened ? 'cursor-default' : 'cursor-pointer hover:scale-[1.03]'
              }`}
              aria-label={isOpened ? t.giftBoxOpenedAria : t.giftBoxClosedAria}
            >
              <FestiveGiftBoxIllustration opened={isOpened} />
            </button>

            {!isOpened ? (
              <div className="max-w-lg mx-auto space-y-4">
                <h2 className="text-2xl font-semibold text-[#0c2138]">
                  {t.giftUnopenedHeading}
                </h2>
                <p className="text-sm sm:text-base text-[#324d69] leading-relaxed">
                  {t.giftUnopenedBodyPrefix} {localizedTask.doorNumber} {t.giftUnopenedBodyMiddle}{' '}
                  <strong className="text-[#0c2138]">{t.giftUnopenedBodyBold}</strong>{' '}
                  {t.giftUnopenedBodySuffix}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleOpenGift}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm sm:text-base font-semibold shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <Gift className="w-5 h-5" aria-hidden="true" />
                    {t.giftOpenBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-xl mx-auto space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#124a38]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  {t.giftOpenedStatus}
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0c2138]">
                  {t.giftOpenedHeading}
                </h2>
                <p className="text-sm sm:text-base text-[#324d69] leading-relaxed">
                  {t.giftOpenedBody}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onBackToCalendar}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-sm font-medium text-[#163759] cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    {t.backToAdventCalendar}
                  </button>

                  {allCompleted ? (
                    <button
                      type="button"
                      onClick={onOpenResults}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#124a38] hover:bg-[#0e3b2c] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {t.toFinalEvaluation}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : nextTask ? (
                    <button
                      type="button"
                      onClick={() => onNavigateTask(nextTask.id)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {t.nextDayBtn(nextTask.doorNumber)}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="space-y-6">
      {/* Top Task Navigation Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCalendar}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-sm font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.backToCalendar}
        </button>

        <div className="flex items-center gap-2">
          {prevTask && (
            <button
              type="button"
              onClick={() => onNavigateTask(prevTask.id)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {t.dayLabel(prevTask.doorNumber)}
            </button>
          )}
          {nextTask && (
            <button
              type="button"
              onClick={() => onNavigateTask(nextTask.id)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
            >
              {t.dayLabel(nextTask.doorNumber)}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Task Container */}
      <div className="bg-white border border-[#cde0ef] rounded-2xl shadow-[0_10px_30px_rgba(12,33,56,0.07)] overflow-hidden">
        {/* Task Header Band */}
        <header className="bg-[#0c2138] text-white px-6 sm:px-8 py-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#c7ddf0]">
            <div className="flex flex-wrap items-center gap-2">
              <IceCrystalMark className="w-4 h-4 text-[#e5c478] shrink-0" />
              <span>{t.doorLabel(localizedTask.doorNumber)}</span>
              <span aria-hidden="true">·</span>
              <span>{areaMeta.shortTitle}</span>
            </div>
            <span className="font-mono-tabular font-semibold text-[#f2d68d]">
              {submission
                ? t.taskScoreResult(submission.earnedPoints, localizedTask.maxPoints)
                : t.taskScoreMax(localizedTask.maxPoints)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
            {t.dayLabel(localizedTask.doorNumber)} – {localizedTask.title}
          </h1>

          <p className="text-sm sm:text-[15px] text-[#dcebf8] leading-relaxed max-w-3xl">
            {localizedTask.prompt}
          </p>

          {/* Featured Series Formula + Given Criterion (Days 4–6, 8–9) */}
          <div className="pt-1 flex flex-col md:flex-row md:items-stretch gap-3">
            <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-white/10 border border-white/18 px-5 py-4 max-w-full overflow-x-auto">
              <span className="text-xs font-medium text-[#e5c478] whitespace-nowrap">
                {t.givenSeriesLabel}
              </span>
              <SeriesFormula seriesDisplay={localizedTask.seriesDisplay} size="lg" tone="light" />
            </div>

            {givenCriterion && (
              <div className="flex flex-col justify-center gap-1 rounded-xl bg-[#143556]/90 border border-[#e5c478]/35 px-5 py-3.5 max-w-full overflow-x-auto">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#f2d68d]">
                  <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.givenCriterionLabel(givenCriterion.name)}</span>
                </div>
                <div className="text-xs sm:text-sm text-[#eaf3fb]">
                  <MathFormula
                    tex={givenCriterion.tex}
                    ariaLabel={givenCriterion.formula}
                  />
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Interactive Calculation Steps Form */}
        <form onSubmit={handleFinalSubmit} className="p-6 sm:p-8 space-y-6">
          <DragDropSteps
            steps={localizedTask.steps}
            order={stepOrder}
            onOrderChange={setStepOrder}
            orderHint={localizedTask.orderHint}
            readOnly={showResultView}
            lang={lang}
            title={t.stepsSectionTitle(localizedTask.stepsPoints)}
            instruction={t.stepsSectionInstruction}
            initialOrder={localizedTask.initialOrder}
          />

          {/* Submit Action (when not in locked result view) */}
          {!showResultView && (
            <div className="pt-4 border-t border-[#e7f0f8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#46607a]">{t.submitHelperText}</p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {t.submitDayBtn(localizedTask.doorNumber)}
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Post-Submission Result Card (NEVER reveals order when cards are wrong; offers direct retry!) */}
      {showResultView && (
        <section
          aria-labelledby="result-feedback-heading"
          className={`bg-white rounded-2xl border shadow-[0_10px_28px_rgba(12,33,56,0.06)] overflow-hidden ${
            isPerfect ? 'border-[#a8d5c0]' : 'border-[#ecc3c5]'
          }`}
        >
          <div
            className={`px-6 sm:px-8 py-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              isPerfect
                ? 'bg-[#eef7f3] border-[#cde5d9]'
                : 'bg-[#fdf4f4] border-[#f1d1d3]'
            }`}
          >
            <div className="flex items-start gap-3">
              {isPerfect ? (
                <CheckCircle2
                  className="w-5 h-5 text-[#124a38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="w-5 h-5 text-[#a61e22] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div>
                <h2 id="result-feedback-heading" className="text-xl font-semibold text-[#0c2138]">
                  {isPerfect ? t.feedbackPerfectHeading : t.feedbackWrongHeading(wrongCount)}
                </h2>
                <p className={`text-sm ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                  {isPerfect
                    ? t.feedbackPerfectBody(localizedTask.doorNumber)
                    : t.feedbackWrongBody}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className={`text-xs ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                {t.pointsEarnedLabel}
              </p>
              <p
                className={`text-2xl font-semibold font-mono-tabular ${
                  isPerfect ? 'text-[#124a38]' : 'text-[#a61e22]'
                }`}
              >
                {submission.earnedPoints} / {submission.maxPoints} {t.ptsUnit}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {isPerfect ? (
              <div className="rounded-xl border border-[#e5c478] bg-[#fbf5e7] p-4 space-y-1">
                <p className="text-xs font-semibold text-[#7a5410]">{t.summaryLabel}</p>
                <p className="text-sm text-[#0c2138] leading-relaxed">
                  {localizedTask.fullSolution.summary}
                </p>
                <p className="text-xs font-mono-tabular text-[#163759] pt-1">
                  {localizedTask.fullSolution.keyResult}
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#e5c478] bg-[#fbf5e7] p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#7a5410]">{t.approachHintLabel}</p>
                <p className="text-sm text-[#0c2138] leading-relaxed">{localizedTask.orderHint}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onBackToCalendar}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-sm font-medium text-[#163759] cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  {t.backToAdventCalendar}
                </button>

                {!isPerfect && (
                  <button
                    type="button"
                    onClick={handleRetryTask}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    {t.retryTaskBtn}
                  </button>
                )}
              </div>

              {allCompleted && isPerfect ? (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#124a38] hover:bg-[#0e3b2c] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  {t.toFinalEvaluation}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : nextTask ? (
                <button
                  type="button"
                  onClick={() => onNavigateTask(nextTask.id)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  {t.nextDayBtn(nextTask.doorNumber)}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  {t.toResultsOverview}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
