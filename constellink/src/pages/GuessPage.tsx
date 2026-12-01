import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { PageTransition } from '@/components/PageTransition';
import { getConstellationById } from '@/data/constellations';
import { formatPartnerPrompt } from '@/data/questions';
import { getGuessForCurrentSlot, getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';
import type { PlayerIndex } from '@/types/game';
import { playChime } from '@/utils/sound';

export function GuessPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const settings = useGameStore((s) => s.settings);
  const submitPlayerGuess = useGameStore((s) => s.submitPlayerGuess);
  const continueAfterGuess = useGameStore((s) => s.continueAfterGuess);
  const launchBonusRound = useGameStore((s) => s.launchBonusRound);
  const proceedFromBonusToReveal = useGameStore((s) => s.proceedFromBonusToReveal);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [recentEdgeId, setRecentEdgeId] = useState<string | null>(null);

  const isGuessRoutePhase =
    activeGame &&
    (activeGame.phase === 'PLAYER_ONE_GUESSING' ||
      activeGame.phase === 'PLAYER_TWO_GUESSING' ||
      activeGame.phase === 'BONUS_SETUP' ||
      (activeGame.phase === 'BONUS_GUESSING' && !activeGame.bonusHandoffPending));

  useEffect(() => {
    if (!activeGame) {
      navigate('/play', { replace: true });
      return;
    }
    if (!isGuessRoutePhase) {
      navigate(getRouteForPhase(activeGame.phase), { replace: true });
    }
  }, [activeGame, isGuessRoutePhase, navigate]);

  const currentGuessRecord = activeGame ? getGuessForCurrentSlot(activeGame) : undefined;

  useEffect(() => {
    if (!currentGuessRecord) {
      setSelectedOption(null);
      setRecentEdgeId(null);
    } else {
      setSelectedOption(currentGuessRecord.selectedOptionIndex);
      setRecentEdgeId(currentGuessRecord.unlockedEdgeId);
    }
  }, [
    activeGame?.phase,
    activeGame?.currentQuestionIndex,
    activeGame?.bonusTurnPlayer,
    currentGuessRecord,
  ]);

  if (!activeGame || !isGuessRoutePhase) {
    return null;
  }

  const constellation = getConstellationById(activeGame.constellationId);
  const isMystery = activeGame.constellationMode === 'mystery';

  const p1Connections = activeGame.unlockedEdges.filter(
    (e) => e.unlockedBy === 1,
  ).length;
  const p2Connections = activeGame.unlockedEdges.filter(
    (e) => e.unlockedBy === 2,
  ).length;
  const isConstellationComplete =
    activeGame.unlockedEdges.length >= activeGame.requiredConnections;

  // =========================================================
  // BONUS SETUP INTERLUDE
  // =========================================================
  if (activeGame.phase === 'BONUS_SETUP') {
    const remaining = Math.max(
      0,
      activeGame.requiredConnections - activeGame.unlockedEdges.length,
    );
    return (
      <PageTransition className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1220px] items-center px-5 py-10 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="nebula-card space-y-6 p-7 lg:col-span-5">
            <p className="font-data text-xs tracking-[0.2em] text-[#FFD166] uppercase">
              Optional Bonus Round
            </p>
            <h1 className="text-page-heading font-heading font-bold text-[#F4F5FF]">
              Almost aligned.
            </h1>
            <p className="text-[#A3AEC9]">
              You unlocked{' '}
              <span className="font-data text-[#42E8F5]">
                {activeGame.unlockedEdges.length} / {activeGame.requiredConnections}
              </span>{' '}
              constellation connections during the main round. Play a short bonus round
              to illuminate the remaining{' '}
              <span className="font-data text-[#FFD166]">{remaining}</span> connection
              {remaining === 1 ? '' : 's'}, or reveal the constellation as it stands.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  launchBonusRound();
                  navigate('/game/handoff', { replace: true });
                }}
                className="btn-primary"
              >
                <Sparkles size={16} />
                Play Bonus Questions
              </button>
              <button
                type="button"
                onClick={() => {
                  proceedFromBonusToReveal();
                  navigate('/game/reveal', { replace: true });
                }}
                className="btn-secondary"
              >
                Reveal Partial Constellation
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="nebula-card p-5">
              <ConstellationEngine
                constellation={constellation}
                unlockedEdges={activeGame.unlockedEdges}
                revealAll={false}
                showCoordinates={settings.showCoordinates}
                player1Color={activeGame.player1.accentColor}
                player2Color={activeGame.player2.accentColor}
                reducedMotion={settings.reducedMotion}
              />
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  // =========================================================
  // ACTIVE GUESSING VIEW
  // =========================================================
  const isBonus = activeGame.phase === 'BONUS_GUESSING';
  const guesserIdx: PlayerIndex =
    activeGame.phase === 'PLAYER_ONE_GUESSING'
      ? 1
      : activeGame.phase === 'PLAYER_TWO_GUESSING'
        ? 2
        : activeGame.bonusTurnPlayer;

  const guesser = guesserIdx === 1 ? activeGame.player1 : activeGame.player2;
  const partner = guesserIdx === 1 ? activeGame.player2 : activeGame.player1;

  const questionList = isBonus ? activeGame.bonusQuestions : activeGame.questions;
  const currentQuestion = questionList[activeGame.currentQuestionIndex];
  if (!currentQuestion) return null;

  const displayNumber = activeGame.currentQuestionIndex + 1;
  const totalCount = questionList.length;
  const hasSubmitted = Boolean(currentGuessRecord);
  const isLastInTurn = displayNumber >= totalCount;

  const handleSubmitGuess = () => {
    if (selectedOption === null || hasSubmitted) return;
    submitPlayerGuess(guesserIdx, selectedOption);
    const updated = useGameStore.getState().activeGame;
    const latestGuess = updated?.guesses[updated.guesses.length - 1];
    if (latestGuess?.isCorrect) {
      playChime('connect', settings.soundEnabled);
    } else {
      playChime('miss', settings.soundEnabled);
    }
  };

  const handleNext = () => {
    if (!hasSubmitted) return;
    continueAfterGuess();
  };

  return (
    <PageTransition className="relative z-10 mx-auto max-w-[1320px] px-5 py-8 sm:px-8 lg:py-12">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT PANEL (~40%): QUESTION & GUESSING */}
        <section className="nebula-card p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between gap-4 border-b border-[rgba(155,124,255,0.2)] pb-5">
            <div className="flex items-center gap-3.5">
              <AstronomicalAvatar
                avatar={guesser.avatar}
                color={guesser.accentColor}
                size={44}
              />
              <div>
                <p className="font-data text-[11px] tracking-widest text-[#FF6EC7] uppercase">
                  {isBonus ? 'Bonus Guess' : `Discovering ${partner.name}`}
                </p>
                <p className="font-heading text-lg font-bold text-[#F4F5FF]">
                  {guesser.name}’s Turn
                </p>
              </div>
            </div>

            <div className="text-right font-data">
              <p className="text-[11px] text-[#A3AEC9]">QUESTION</p>
              <p className="text-sm font-semibold text-[#42E8F5]">
                {String(displayNumber).padStart(2, '0')} /{' '}
                {String(totalCount).padStart(2, '0')}
              </p>
            </div>
          </div>

          <h1 className="mt-7 font-heading text-2xl leading-snug font-bold text-[#F4F5FF] sm:text-[1.7rem]">
            {formatPartnerPrompt(currentQuestion, partner.name)}
          </h1>

          <div
            role="radiogroup"
            aria-label={formatPartnerPrompt(currentQuestion, partner.name)}
            className="mt-6 space-y-2.5"
          >
            {currentQuestion.options.map((optionText, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedOption === idx;
              const isActual = currentGuessRecord?.actualOptionIndex === idx;
              const isPicked = currentGuessRecord?.selectedOptionIndex === idx;

              let rowClass =
                'border-[rgba(155,124,255,0.22)] bg-[#080B18]/75 text-[#A3AEC9] hover:border-[#42E8F5]/60 hover:text-[#F4F5FF]';

              if (!hasSubmitted && isSelected) {
                rowClass =
                  'border-[#42E8F5] bg-[rgba(66,232,245,0.12)] text-[#F4F5FF] shadow-[0_0_20px_rgba(66,232,245,0.18)]';
              } else if (hasSubmitted && isActual) {
                rowClass =
                  'border-[#42E8F5] bg-[rgba(66,232,245,0.14)] text-[#F4F5FF] shadow-[0_0_18px_rgba(66,232,245,0.22)]';
              } else if (hasSubmitted && isPicked && !currentGuessRecord?.isCorrect) {
                rowClass =
                  'border-[#FF6EC7]/80 bg-[rgba(255,110,199,0.12)] text-[#F4F5FF]';
              } else if (hasSubmitted) {
                rowClass =
                  'border-[rgba(155,124,255,0.12)] bg-[#080B18]/45 text-[#7B88A8]';
              }

              return (
                <button
                  key={`${currentQuestion.id}-guess-${letter}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={hasSubmitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all disabled:cursor-default ${rowClass}`}
                >
                  <span className="font-data mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[rgba(155,124,255,0.3)] text-xs text-[#9B7CFF]">
                    {letter}
                  </span>
                  <span className="flex-1 text-[0.95rem] leading-relaxed">
                    {optionText}
                  </span>
                  {hasSubmitted && isActual && (
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#42E8F5]"
                    />
                  )}
                  {hasSubmitted && isPicked && !currentGuessRecord?.isCorrect && (
                    <XCircle size={18} className="mt-0.5 shrink-0 text-[#FF6EC7]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Contextual feedback */}
          {hasSubmitted && currentGuessRecord && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-xl border px-4 py-3.5 text-sm ${
                currentGuessRecord.isCorrect
                  ? 'border-[#42E8F5]/60 bg-[rgba(66,232,245,0.1)] text-[#F4F5FF] shadow-[0_0_20px_rgba(66,232,245,0.14)]'
                  : 'border-[rgba(255,110,199,0.4)] bg-[rgba(255,110,199,0.08)] text-[#A3AEC9]'
              }`}
            >
              {currentGuessRecord.isCorrect ? (
                <p>
                  <span className="font-semibold text-[#42E8F5]">
                    Connection illuminated.
                  </span>{' '}
                  {currentGuessRecord.unlockedEdgeId
                    ? 'A new cyan vector links across your constellation.'
                    : 'Your constellation is already complete — your score keeps climbing.'}
                </p>
              ) : (
                <p>
                  <span className="font-semibold text-[#FF6EC7]">Not quite.</span>{' '}
                  {partner.name} chose{' '}
                  <span className="text-[#F4F5FF]">
                    &ldquo;{currentQuestion.options[currentGuessRecord.actualOptionIndex]}
                    &rdquo;
                  </span>
                  .
                </p>
              )}
            </div>
          )}

          <div className="mt-6">
            {!hasSubmitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitGuess}
                className="btn-primary w-full"
              >
                <Sparkles size={15} />
                Submit Guess
              </button>
            ) : (
              <button type="button" onClick={handleNext} className="btn-primary w-full">
                {isLastInTurn ? 'Continue' : 'Next Question'}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </section>

        {/* RIGHT PANEL (~60%): LIVE CONSTELLATION */}
        <section className="lg:col-span-7">
          <div className="nebula-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(155,124,255,0.2)] pb-4">
              <div>
                <p className="font-data text-[11px] tracking-wider text-[#9B7CFF] uppercase">
                  {isMystery ? 'Mystery Constellation' : constellation.name}
                </p>
                <p className="mt-0.5 flex items-center gap-2 font-data text-sm text-[#F4F5FF]">
                  {isConstellationComplete && (
                    <Award size={15} className="text-[#FFD166]" />
                  )}
                  <span className={isConstellationComplete ? 'text-[#FFD166]' : 'text-[#42E8F5]'}>
                    {activeGame.unlockedEdges.length} / {activeGame.requiredConnections}
                  </span>{' '}
                  connections illuminated
                </p>
              </div>

              {/* Individual contributions */}
              <div className="flex items-center gap-5 font-data text-xs">
                <span className="inline-flex items-center gap-2 text-[#A3AEC9]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeGame.player1.accentColor }}
                  />
                  {activeGame.player1.name}: {p1Connections}
                </span>
                <span className="inline-flex items-center gap-2 text-[#A3AEC9]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeGame.player2.accentColor }}
                  />
                  {activeGame.player2.name}: {p2Connections}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[rgba(155,124,255,0.16)] bg-[#080B18]/75 p-2 sm:p-3">
              <ConstellationEngine
                constellation={constellation}
                unlockedEdges={activeGame.unlockedEdges}
                revealAll={false}
                showSilhouette={false}
                showCoordinates={settings.showCoordinates}
                player1Color={activeGame.player1.accentColor}
                player2Color={activeGame.player2.accentColor}
                highlightEdgeId={recentEdgeId}
                celebrate={isConstellationComplete}
                reducedMotion={settings.reducedMotion}
              />
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
