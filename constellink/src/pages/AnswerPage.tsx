import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { PageTransition } from '@/components/PageTransition';
import { getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';
import type { PlayerIndex } from '@/types/game';

export function AnswerPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const submitPlayerAnswer = useGameStore((s) => s.submitPlayerAnswer);
  const skipCurrentQuestion = useGameStore((s) => s.skipCurrentQuestion);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidAnswerPhase =
    activeGame &&
    (activeGame.phase === 'PLAYER_ONE_ANSWERING' ||
      activeGame.phase === 'PLAYER_TWO_ANSWERING' ||
      (activeGame.phase === 'BONUS_ANSWERING' && !activeGame.bonusHandoffPending));

  useEffect(() => {
    if (!activeGame) {
      navigate('/play', { replace: true });
      return;
    }
    if (!isValidAnswerPhase) {
      navigate(getRouteForPhase(activeGame.phase), { replace: true });
    }
  }, [activeGame, isValidAnswerPhase, navigate]);

  const currentQuestion = activeGame
    ? activeGame.phase === 'BONUS_ANSWERING'
      ? activeGame.bonusQuestions[activeGame.currentQuestionIndex]
      : activeGame.questions[activeGame.currentQuestionIndex]
    : undefined;

  useEffect(() => {
    setSelectedOption(null);
    setIsSubmitting(false);
  }, [currentQuestion?.id, activeGame?.phase, activeGame?.currentQuestionIndex]);

  if (!activeGame || !isValidAnswerPhase || !currentQuestion) {
    return null;
  }

  const isBonus = activeGame.phase === 'BONUS_ANSWERING';
  const currentPlayerIdx: PlayerIndex =
    activeGame.phase === 'PLAYER_ONE_ANSWERING'
      ? 1
      : activeGame.phase === 'PLAYER_TWO_ANSWERING'
        ? 2
        : activeGame.bonusTurnPlayer;

  const currentPlayer =
    currentPlayerIdx === 1 ? activeGame.player1 : activeGame.player2;

  const questionList = isBonus ? activeGame.bonusQuestions : activeGame.questions;
  const totalCount = questionList.length;
  const displayNumber = activeGame.currentQuestionIndex + 1;
  const progressPercent = Math.round((displayNumber / totalCount) * 100);

  const isReanswer =
    !isBonus &&
    currentPlayerIdx === 1 &&
    activeGame.pendingP1ReanswerIndices.includes(activeGame.currentQuestionIndex);

  const handleConfirm = () => {
    if (selectedOption === null || isSubmitting) return;
    setIsSubmitting(true);
    submitPlayerAnswer(currentPlayerIdx, selectedOption);
  };

  const handleSkip = () => {
    if (isBonus || isSubmitting) return;
    skipCurrentQuestion(currentPlayerIdx);
    setSelectedOption(null);
  };

  return (
    <PageTransition className="relative z-10 flex min-h-[calc(100vh-4rem)] flex-col justify-center px-5 py-10 sm:px-8">
      <div className="nebula-card mx-auto w-full max-w-[720px] p-6 sm:p-9">
        {/* Header metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(155,124,255,0.2)] pb-5">
          <div className="flex items-center gap-3.5">
            <AstronomicalAvatar
              avatar={currentPlayer.avatar}
              color={currentPlayer.accentColor}
              size={44}
            />
            <div>
              <p className="font-data text-[11px] tracking-widest text-[#FF6EC7] uppercase">
                {isBonus
                  ? 'Bonus Discovery'
                  : isReanswer
                    ? 'Replacement Question'
                    : 'Personal Discovery'}
              </p>
              <p className="font-heading text-lg font-bold text-[#F4F5FF]">
                {currentPlayer.name}’s Answers
              </p>
            </div>
          </div>

          <div className="text-right font-data">
            <p className="text-[11px] text-[#A3AEC9]">QUESTION</p>
            <p className="text-base font-semibold text-[#42E8F5]">
              {String(displayNumber).padStart(2, '0')} /{' '}
              {String(totalCount).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* Cyan-to-Violet progress line */}
        <div
          aria-hidden="true"
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-[#080B18]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#42E8F5] to-[#9B7CFF] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question */}
        <div className="mt-8">
          <h1 className="font-heading text-2xl leading-snug font-bold text-[#F4F5FF] sm:text-[1.85rem]">
            {currentQuestion.prompt}
          </h1>

          <div
            role="radiogroup"
            aria-label={currentQuestion.prompt}
            className="mt-7 space-y-3"
          >
            {currentQuestion.options.map((optionText, idx) => {
              const selected = selectedOption === idx;
              const letter = String.fromCharCode(65 + idx);

              return (
                <button
                  key={`${currentQuestion.id}-${letter}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-start gap-4 rounded-xl border px-5 py-4 text-left transition-all ${
                    selected
                      ? 'border-[#42E8F5] bg-[rgba(66,232,245,0.12)] text-[#F4F5FF] shadow-[0_0_22px_rgba(66,232,245,0.18)]'
                      : 'border-[rgba(155,124,255,0.22)] bg-[#080B18]/75 text-[#A3AEC9] hover:border-[#9B7CFF] hover:text-[#F4F5FF]'
                  }`}
                >
                  <span
                    className={`font-data mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs transition-colors ${
                      selected
                        ? 'border-[#42E8F5] bg-[#42E8F5] font-semibold text-[#080B18]'
                        : 'border-[rgba(155,124,255,0.3)] text-[#9B7CFF]'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-[0.975rem] leading-relaxed">{optionText}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(155,124,255,0.2)] pt-6">
          <div>
            {!isBonus && !isReanswer && (
              <button
                type="button"
                onClick={handleSkip}
                className="btn-ghost !px-3 !py-2 text-xs text-[#A3AEC9] hover:text-[#42E8F5]"
              >
                <RefreshCw size={13} />
                Skip & Replace Question
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={selectedOption === null || isSubmitting}
            onClick={handleConfirm}
            className="btn-primary ml-auto min-w-[175px]"
          >
            Continue
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
