import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, EyeOff, Sparkles } from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { PageTransition } from '@/components/PageTransition';
import {
  getHandoffNextKind,
  getHandoffTargetPlayer,
  getRouteForPhase,
  isHandoffPhase,
} from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';

export function HandoffPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const settings = useGameStore((s) => s.settings);
  const confirmCurrentHandoff = useGameStore((s) => s.confirmCurrentHandoff);

  useEffect(() => {
    if (!activeGame) {
      navigate('/play', { replace: true });
      return;
    }
    if (!isHandoffPhase(activeGame)) {
      navigate(getRouteForPhase(activeGame.phase), { replace: true });
    }
  }, [activeGame, navigate]);

  if (!activeGame || !isHandoffPhase(activeGame)) {
    return null;
  }

  const targetIndex = getHandoffTargetPlayer(activeGame);
  const targetPlayer = targetIndex === 1 ? activeGame.player1 : activeGame.player2;
  const partnerPlayer = targetIndex === 1 ? activeGame.player2 : activeGame.player1;
  const nextKind = getHandoffNextKind(activeGame);

  const isVeryStart =
    activeGame.phase === 'HANDOFF_TO_PLAYER_ONE' &&
    Object.keys(activeGame.player1Answers).length === 0 &&
    Object.keys(activeGame.player2Answers).length === 0;

  let kicker = 'YOUR TURN IS COMPLETE';
  let instruction = `Your answers are hidden from the next player’s screen.`;

  if (isVeryStart) {
    kicker = 'FIRST DISCOVERY TURN';
    instruction = `Answer ${activeGame.questions.length} personal questions privately before passing the device.`;
  } else if (nextKind === 'reanswering') {
    kicker = 'QUESTION UPDATED';
    instruction = `${partnerPlayer.name} swapped a question during their turn. Answer the replacement question privately before guessing begins.`;
  } else if (nextKind === 'guessing') {
    kicker =
      activeGame.phase === 'HANDOFF_TO_PLAYER_ONE'
        ? 'ANSWERING COMPLETE'
        : 'YOUR TURN IS COMPLETE';
    instruction = `Now guess ${partnerPlayer.name}’s answers to illuminate connections in your shared constellation.`;
  }

  const handleReady = () => {
    confirmCurrentHandoff();
    const dest = nextKind === 'guessing' ? '/game/guess' : '/game/answer';
    navigate(dest, { replace: true });
  };

  return (
    <PageTransition className="relative z-10 flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-5 py-12">
      <div className="nebula-card w-full max-w-lg p-8 text-center sm:p-10">
        {/* Glowing dual orbital graphic */}
        <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
          <svg
            viewBox="0 0 140 140"
            className={`absolute inset-0 h-full w-full ${
              settings.reducedMotion ? '' : 'animate-orbit-slow'
            }`}
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="62"
              fill="none"
              stroke="rgba(155,124,255,0.45)"
              strokeWidth="1.2"
              strokeDasharray="3 6"
            />
            <circle cx="70" cy="8" r="3.6" fill="#42E8F5" />
          </svg>
          <svg
            viewBox="0 0 140 140"
            className={`absolute inset-0 h-full w-full ${
              settings.reducedMotion ? '' : 'animate-orbit-reverse'
            }`}
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="46"
              fill="none"
              stroke="#FF6EC7"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
          </svg>
          <AstronomicalAvatar
            avatar={targetPlayer.avatar}
            color={targetPlayer.accentColor}
            size={66}
            className="relative z-10 !rounded-2xl shadow-[0_0_24px_rgba(66,232,245,0.22)]"
          />
        </div>

        <p className="mt-8 font-data text-xs tracking-[0.22em] text-[#42E8F5] uppercase">
          {kicker}
        </p>

        <h1 className="mt-3 font-heading text-3xl font-bold text-[#F4F5FF] sm:text-4xl">
          Pass the device to{' '}
          <span className="text-[#FF6EC7]">{targetPlayer.name}</span>.
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-[#A3AEC9]">
          {instruction}
        </p>

        <div className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[rgba(155,124,255,0.28)] bg-[#080B18]/75 px-4 py-2 text-xs text-[#A3AEC9]">
          <EyeOff size={13} className="text-[#9B7CFF]" />
          <span>Previous answers are cleared from this screen.</span>
        </div>

        <div className="mt-9">
          <button
            type="button"
            onClick={handleReady}
            className="btn-primary w-full sm:w-auto sm:min-w-[220px]"
          >
            <Sparkles size={15} />
            I&rsquo;m Ready
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
