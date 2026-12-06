import React from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, Unlock } from 'lucide-react';
import { CRITERIA } from '../data/tasks';
import MathFormula from './MathFormula';

export default function CriterionSelector({
  task,
  selectedCriterion,
  partTwoUnlocked,
  onSelectCriterion,
  onContinueAnyway,
  readOnly = false
}) {
  const isCorrectSelection = selectedCriterion === task.correctCriterion;
  const wrongHint =
    selectedCriterion && !isCorrectSelection
      ? task.criterionHints?.[selectedCriterion] ||
        'Dieses Kriterium passt hier nicht optimal. Prüfe die Struktur der Reihenglieder noch einmal genau.'
      : null;

  return (
    <section aria-labelledby="criterion-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <div>
          <h3 id="criterion-heading" className="text-lg font-semibold text-[#0c2138]">
            Schritt 1: Passendes Kriterium auswählen
          </h3>
          <p className="mt-1 text-sm text-[#46607a]">
            Wähle aus den sechs Kriterien das geeignete Verfahren für die gegebene Reihe aus ({task.criterionPoints}{' '}
            {task.criterionPoints === 1 ? 'Punkt' : 'Punkte'}).
          </p>
        </div>
        {!readOnly && selectedCriterion && !isCorrectSelection && (
          <span className="text-xs font-medium text-[#8a5d10] whitespace-nowrap">
            Auswahl vor Abgabe änderbar
          </span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="Auswahl der sechs Konvergenz- und Divergenzkriterien"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {CRITERIA.map((criterion) => {
          const isSelected = selectedCriterion === criterion.id;
          const isExpected = criterion.id === task.correctCriterion;

          let cardClass =
            'bg-white border-[#cde0ef] text-[#0c2138] hover:border-[#6f9cc4] hover:bg-[#f7fbff]';

          if (readOnly) {
            if (isSelected && isExpected) {
              cardClass = 'bg-[#eef7f3] border-[#1b654d] text-[#0c2138]';
            } else if (isSelected && !isExpected) {
              cardClass = 'bg-[#fdf2f2] border-[#c85a5e] text-[#0c2138]';
            } else if (!isSelected && isExpected) {
              cardClass = 'bg-[#eef7f3]/70 border-[#1b654d] border-dashed text-[#0c2138]';
            } else {
              cardClass = 'bg-[#f8fbfe] border-[#ddeaf4] text-[#46607a] opacity-75';
            }
          } else if (isSelected) {
            cardClass = isExpected
              ? 'bg-[#eef7f3] border-[#1b654d] ring-1 ring-[#1b654d] text-[#0c2138]'
              : 'bg-[#fbf5e7] border-[#b8862b] ring-1 ring-[#b8862b] text-[#0c2138]';
          }

          return (
            <button
              key={criterion.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={readOnly}
              onClick={() => onSelectCriterion(criterion.id)}
              className={`min-h-[88px] text-left rounded-xl border p-4 transition-all flex flex-col justify-between gap-2 ${cardClass} ${
                readOnly ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-semibold text-[15px] leading-snug">{criterion.name}</span>
                  {isSelected && !readOnly && isExpected && (
                    <CheckCircle2 className="w-4 h-4 text-[#124a38] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {isSelected && !readOnly && !isExpected && (
                    <HelpCircle className="w-4 h-4 text-[#9a6e1d] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {readOnly && isExpected && (
                    <CheckCircle2 className="w-4 h-4 text-[#124a38] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {readOnly && isSelected && !isExpected && (
                    <AlertCircle className="w-4 h-4 text-[#a61e22] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[#46607a]">{criterion.subtitle}</p>
              </div>
              <div className="text-xs text-[#2c4763] overflow-x-auto pt-1">
                {criterion.tex ? (
                  <MathFormula tex={criterion.tex} ariaLabel={criterion.formula} />
                ) : (
                  <span className="font-mono-tabular">{criterion.formula}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback & Unlock Controls (Pre-Submission) */}
      {!readOnly && selectedCriterion && isCorrectSelection && (
        <div
          role="status"
          className="rounded-xl border border-[#a8d5c0] bg-[#eef7f3] p-4 flex items-start gap-3 text-sm text-[#124a38]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#124a38]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Passendes Kriterium ausgewählt</p>
            <p className="mt-0.5 text-[#1d5743]">
              Die Rechenschritte sind nun freigeschaltet.
            </p>
          </div>
        </div>
      )}

      {!readOnly && wrongHint && (
        <div
          role="status"
          className="rounded-xl border border-[#e5c478] bg-[#fbf5e7] p-4 space-y-3 text-sm text-[#66440c]"
        >
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#9a6e1d]" aria-hidden="true" />
            <div>
              <p className="font-semibold">Hinweis zur Kriterienauswahl</p>
              <p className="mt-1 leading-relaxed">{wrongHint}</p>
              <p className="mt-1.5 text-xs text-[#7c5616]">
                Du kannst deine Auswahl jederzeit ändern, bevor du die Aufgabe endgültig abgibst.
              </p>
            </div>
          </div>

          {!partTwoUnlocked && (
            <div className="pt-1 pl-8">
              <button
                type="button"
                onClick={onContinueAnyway}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#0c2138] bg-white border border-[#d6b66f] rounded-lg hover:bg-[#fffaf0] cursor-pointer whitespace-nowrap"
              >
                <Unlock className="w-3.5 h-3.5 text-[#9a6e1d]" aria-hidden="true" />
                Trotzdem mit dieser Auswahl fortfahren
              </button>
            </div>
          )}
        </div>
      )}

      {!readOnly && !selectedCriterion && (
        <div className="rounded-xl border border-[#d4e4f2] bg-[#f5fafe] p-3.5 text-sm text-[#46607a]">
          Wähle oben zunächst eines der sechs Kriterien aus, um die sortierbaren Rechenschritte freizuschalten.
        </div>
      )}
    </section>
  );
}
