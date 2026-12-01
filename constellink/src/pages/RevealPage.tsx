import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { getConstellationById } from '@/data/constellations';
import { getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';
import { playChime } from '@/utils/sound';

export function RevealPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const settings = useGameStore((s) => s.settings);
  const finishReveal = useGameStore((s) => s.finishReveal);
  const [silhouetteVisible, setSilhouetteVisible] = useState(false);

  useEffect(() => {
    if (!activeGame) {
      navigate('/play', { replace: true });
      return;
    }
    if (activeGame.phase !== 'REVEAL') {
      navigate(getRouteForPhase(activeGame.phase), { replace: true });
      return;
    }

    playChime('complete', settings.soundEnabled);
    const timer = window.setTimeout(
      () => setSilhouetteVisible(true),
      settings.reducedMotion ? 0 : 450,
    );
    return () => window.clearTimeout(timer);
  }, [activeGame, navigate, settings.reducedMotion, settings.soundEnabled]);

  if (!activeGame || activeGame.phase !== 'REVEAL') {
    return null;
  }

  const constellation = getConstellationById(activeGame.constellationId);
  const isComplete = activeGame.unlockedEdges.length >= activeGame.requiredConnections;

  const handleContinue = () => {
    finishReveal();
    navigate('/results', { replace: true });
  };

  return (
    <main className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1180px] flex-col justify-center px-5 py-10 sm:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--background-secondary)]/90 p-5 sm:p-7">
            <ConstellationEngine
              constellation={constellation}
              unlockedEdges={activeGame.unlockedEdges}
              revealAll={isComplete}
              showSilhouette={silhouetteVisible}
              showLabels
              showCoordinates={settings.showCoordinates}
              player1Color={activeGame.player1.accentColor}
              player2Color={activeGame.player2.accentColor}
              reducedMotion={settings.reducedMotion}
            />
          </div>
        </div>

        <motion.div
          initial={settings.reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: settings.reducedMotion ? 0 : 0.7 }}
          className="space-y-6 lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 font-data text-xs tracking-[0.2em] text-[var(--accent-primary)] uppercase">
            <Sparkles size={14} />
            <span>
              {isComplete ? 'Constellation Illuminated' : 'Partial Sky Revealed'}
            </span>
          </div>

          <div>
            <p className="font-data text-xs text-[var(--text-muted)]">
              {constellation.latinName.toUpperCase()}
            </p>
            <h1 className="mt-2 font-editorial text-5xl font-normal tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {constellation.name}
            </h1>
          </div>

          <p className="text-[1rem] leading-relaxed text-[var(--text-secondary)]">
            {constellation.lore}
          </p>

          <div className="grid grid-cols-2 gap-4 border-y border-[var(--border)] py-4 font-data text-xs">
            <div>
              <span className="block text-[var(--text-muted)]">STARS LINKED</span>
              <span className="mt-1 block text-base text-[var(--text-primary)]">
                {activeGame.unlockedEdges.length} / {activeGame.requiredConnections}
              </span>
            </div>
            <div>
              <span className="block text-[var(--text-muted)]">VOYAGERS</span>
              <span className="mt-1 block text-base text-[var(--text-primary)]">
                {activeGame.player1.name} & {activeGame.player2.name}
              </span>
            </div>
          </div>

          <button type="button" onClick={handleContinue} className="btn-primary w-full">
            View Discovery Results
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </main>
  );
}
