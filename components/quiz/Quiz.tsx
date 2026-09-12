"use client";

import React, { useState } from "react";
import { quizQuestions, quizRatings } from "@/data/quiz";
import { QuizQuestion } from "@/types/quiz";
import { CheckCircle2, XCircle, Award, RotateCcw, Sparkles, BookOpen, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";
import { soundSynth } from "@/lib/soundEffects";

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const question: QuizQuestion = quizQuestions[currentIdx];

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (isAnswered) return;

    setSelectedOptionId(optionId);
    setIsAnswered(true);

    if (isCorrect) {
      soundSynth.playBronzeChime(440);
      setScore((prev) => prev + 1);
    } else {
      soundSynth.playClick();
    }
  };

  const handleNextQuestion = () => {
    soundSynth.playClick();
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      // Quiz Complete
      setQuizCompleted(true);
      soundSynth.playBronzeChime(520);
      // Trigger festive golden confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#d4af37", "#f5cb42", "#ffffff", "#e09f3e"],
        });
      } catch {
        // Fallback silently if canvas-confetti is not available
      }
    }
  };

  const handleRestartQuiz = () => {
    soundSynth.playClick();
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setQuizCompleted(false);
  };

  // Find user's rating badge
  const rating =
    quizRatings.find((r) => score >= r.minScore && score <= r.maxScore) || quizRatings[quizRatings.length - 1];

  return (
    <section id="quiz" className="relative w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span>Curatorial Certification</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-100 tracking-wider">
          The Connoisseur&apos;s Challenge
        </h2>
        <p className="font-editorial text-sm sm:text-lg text-stone-300 max-w-2xl mx-auto">
          Test your mastery of 5,000 years of Indian art, metallurgy, and sacred iconography.
        </p>
      </div>

      {quizCompleted ? (
        /* Final Score & Badge Result View */
        <div className="bg-[#0f0f14] border border-amber-500/40 rounded-2xl p-6 sm:p-12 text-center space-y-6 shadow-[0_10px_50px_rgba(0,0,0,0.9)] animate-in fade-in duration-500">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-amber-400 bg-amber-950/30 text-amber-300 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(212,175,55,0.5)]">
            <Award className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] sm:text-xs font-mono text-amber-400 uppercase tracking-widest">
              CURATORIAL EVALUATION RESULT
            </span>
            <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold text-amber-100">
              {rating.title}
            </h3>
            <span className="font-serif text-amber-300 text-base sm:text-lg italic block">{rating.badge}</span>
          </div>

          <div className="p-4 sm:p-6 rounded-xl bg-black/60 border border-stone-800 max-w-md mx-auto space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between text-stone-300">
              <span>Final Verified Score</span>
              <span className="text-amber-300 font-bold text-sm sm:text-base">
                {score} / {quizQuestions.length} ({Math.round((score / quizQuestions.length) * 100)}%)
              </span>
            </div>
            <p className="font-editorial text-xs sm:text-sm text-stone-400 pt-2 border-t border-stone-800 leading-relaxed">
              {rating.evaluation}
            </p>
          </div>

          {/* Action Buttons with 44px min height */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              onClick={handleRestartQuiz}
              className="w-full sm:w-auto min-h-[44px] px-8 py-3.5 rounded-full border border-amber-400 bg-amber-950/50 hover:bg-amber-900/60 text-amber-200 font-mono text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg focus:outline-none focus:ring-1 focus:ring-amber-400"
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>REPLAY QUIZ</span>
            </button>
            <a
              href="#timeline"
              className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 rounded-full border border-stone-800 hover:border-amber-500/40 text-stone-400 hover:text-stone-200 font-mono text-xs tracking-wider uppercase transition-all flex items-center justify-center"
            >
              REVISIT THE TIMELINE
            </a>
          </div>
        </div>
      ) : (
        /* Question Card View */
        <div className="bg-[#0c0c10] border border-stone-800 rounded-2xl p-4 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
          {/* Progress Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-stone-400 border-b border-stone-800/80 pb-3 sm:pb-4 gap-2">
            <span className="text-amber-400 font-semibold uppercase tracking-wider">
              QUESTION 0{question.id} / 0{quizQuestions.length}
            </span>
            <span className="bg-stone-900 px-2.5 py-1 rounded text-stone-300 text-[11px] self-start sm:self-auto">
              {question.periodName} ({question.era})
            </span>
          </div>

          {/* Question Text */}
          <h3 className="font-display text-lg sm:text-2xl font-semibold text-stone-100 leading-snug">
            {question.question}
          </h3>

          {/* Options Grid */}
          <div className="space-y-2.5 sm:space-y-3 pt-1">
            {question.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle = "border-stone-800 bg-[#121216] text-stone-300 hover:border-amber-500/50 hover:bg-stone-900";

              if (isAnswered) {
                if (opt.isCorrect) {
                  btnStyle = "border-emerald-500 bg-emerald-950/30 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.3)]";
                } else if (isSelected && !opt.isCorrect) {
                  btnStyle = "border-rose-500 bg-rose-950/30 text-rose-200";
                } else {
                  btnStyle = "border-stone-900 bg-stone-950/40 text-stone-500 opacity-50";
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
                  disabled={isAnswered}
                  className={`w-full min-h-[48px] text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 font-editorial text-sm sm:text-lg focus:outline-none focus:ring-1 focus:ring-amber-400 ${btnStyle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-full border border-current text-xs font-mono flex items-center justify-center shrink-0 uppercase font-bold">
                      {opt.id}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </div>

                  {isAnswered && opt.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {isAnswered && isSelected && !opt.isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Answer Feedback & Curatorial Explanation */}
          {isAnswered && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#14141a] border border-amber-500/30 space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs font-mono tracking-widest text-amber-300 font-semibold uppercase">
                  HISTORICAL EXPLANATION
                </span>
              </div>
              <p className="font-editorial text-xs sm:text-base text-stone-200 leading-relaxed">
                {question.explanation}
              </p>
              <div className="text-[11px] sm:text-xs font-mono text-stone-400 pt-1 border-t border-stone-800">
                <span className="text-amber-400">Context: </span>
                {question.historicalContext}
              </div>

              {/* Next Question Button with 44px min height */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-full border border-amber-400 bg-amber-950/50 hover:bg-amber-900/60 text-amber-200 text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.3)] focus:outline-none focus:ring-1 focus:ring-amber-400"
                >
                  <span>
                    {currentIdx < quizQuestions.length - 1 ? "NEXT QUESTION" : "SEE YOUR RATING"}
                  </span>
                  <ChevronRight className="w-4 h-4 text-amber-400 shrink-0" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
