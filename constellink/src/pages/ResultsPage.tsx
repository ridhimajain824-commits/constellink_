import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Monitor, RotateCcw, Smartphone } from 'lucide-react';
import { AchievementBanner } from '@/components/AchievementBanner';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { Footer } from '@/components/Footer';
import { getConstellationById } from '@/data/constellations';
import { DIFFICULTIES } from '@/data/difficulties';
import { computeGameSummary, getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';
import { downloadWallpaper } from '@/utils/wallpaperGenerator';

export function ResultsPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const universe = useGameStore((s) => s.universe);
  const settings = useGameStore((s) => s.settings);
  const clearActiveGame = useGameStore((s) => s.clearActiveGame);

  const isCompletedPhase =
    activeGame &&
    (activeGame.phase === 'COMPLETED' || activeGame.phase === 'PARTIAL_COMPLETION');

  useEffect(() => {
    if (!activeGame) {
      if (universe.length === 0) {
        navigate('/play', { replace: true });
      }
      return;
    }

    if (!isCompletedPhase) {
      navigate(getRouteForPhase(activeGame.phase), { replace: true });
    }
  }, [activeGame, isCompletedPhase, navigate, universe.length]);

  const summary = isCompletedPhase
    ? computeGameSummary(activeGame)
    : (universe[0] ?? null);

  if (!summary) {
    return null;
  }

  const constellation = getConstellationById(summary.constellationId);
  const diffMeta = DIFFICULTIES[summary.difficulty];

  const handlePlayAgain = () => {
    clearActiveGame();
    navigate('/play');
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1220px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-data text-xs tracking-[0.2em] text-[var(--accent-primary)] uppercase">
              {summary.status === 'COMPLETED'
                ? 'Discovery Complete'
                : 'Partial Discovery Recorded'}
            </p>
            <h1 className="text-page-heading mt-2 font-heading font-semibold text-[var(--text-primary)]">
              {constellation.name}{' '}
              <span className="font-editorial font-normal italic text-[var(--text-secondary)]">
                ({constellation.latinName})
              </span>
            </h1>
          </div>

          <div className="font-data text-left md:text-right">
            <p className="text-xs text-[var(--text-muted)]">DISCOVERY SCORE</p>
            <p className="text-3xl font-medium text-[var(--accent-primary)]">
              {summary.discoveryScorePercent}%
            </p>
          </div>
        </div>

        <AchievementBanner
          completed={summary.status === 'COMPLETED'}
          scorePercent={summary.discoveryScorePercent}
          reducedMotion={settings.reducedMotion}
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Constellation frame */}
          <div className="lg:col-span-7">
            <div className="nebula-panel p-5">
              <ConstellationEngine
                constellation={constellation}
                unlockedEdges={summary.unlockedEdges}
                revealAll={summary.status === 'COMPLETED'}
                showSilhouette={summary.status === 'COMPLETED'}
                showLabels
                showCoordinates={settings.showCoordinates}
                player1Color={summary.player1.accentColor}
                player2Color={summary.player2.accentColor}
                reducedMotion={settings.reducedMotion}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => downloadWallpaper(summary, 'desktop')}
                className="btn-primary !text-sm"
              >
                <Monitor size={15} />
                Download Desktop Wallpaper (1920×1080)
              </button>
              <button
                type="button"
                onClick={() => downloadWallpaper(summary, 'mobile')}
                className="btn-secondary !text-sm"
              >
                <Smartphone size={15} />
                Mobile Wallpaper (1080×1920)
              </button>
            </div>
          </div>

          {/* Metrics & breakdown */}
          <div className="space-y-6 lg:col-span-5">
            <div className="nebula-panel p-6">
              <h2 className="font-data text-xs tracking-wider text-[var(--text-muted)] uppercase">
                Session Summary
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-4 font-data">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <span className="block text-[11px] text-[var(--text-muted)]">
                    CONNECTIONS
                  </span>
                  <span className="mt-1 block text-lg text-[var(--text-primary)]">
                    {summary.unlockedConnections} / {summary.requiredConnections}
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <span className="block text-[11px] text-[var(--text-muted)]">
                    BASE ACCURACY
                  </span>
                  <span className="mt-1 block text-lg text-[var(--text-primary)]">
                    {summary.correctBaseGuesses} / {summary.totalBaseGuesses}
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <span className="block text-[11px] text-[var(--text-muted)]">
                    COMPLEXITY
                  </span>
                  <span className="mt-1 block text-sm text-[var(--text-primary)]">
                    {diffMeta.name}
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <span className="block text-[11px] text-[var(--text-muted)]">
                    BONUS ROUND
                  </span>
                  <span className="mt-1 block text-sm text-[var(--text-primary)]">
                    {summary.totalBonusGuesses > 0
                      ? `${summary.correctBonusGuesses}/${summary.totalBonusGuesses} matched`
                      : 'Not needed'}
                  </span>
                </div>
              </div>

              {/* Player breakdown */}
              <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AstronomicalAvatar
                      avatar={summary.player1.avatar}
                      color={summary.player1.accentColor}
                      size={38}
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {summary.player1.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Guessed {summary.player2.name}’s answers
                      </p>
                    </div>
                  </div>
                  <span className="font-data text-sm text-[var(--accent-primary)]">
                    {summary.player1CorrectGuesses} stars
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AstronomicalAvatar
                      avatar={summary.player2.avatar}
                      color={summary.player2.accentColor}
                      size={38}
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {summary.player2.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Guessed {summary.player1.name}’s answers
                      </p>
                    </div>
                  </div>
                  <span className="font-data text-sm text-[var(--accent-secondary)]">
                    {summary.player2CorrectGuesses} stars
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handlePlayAgain}
                className="btn-primary flex-1"
              >
                <RotateCcw size={15} />
                Play Again
              </button>
              <Link to="/universe" className="btn-secondary flex-1">
                <Compass size={15} />
                My Universe
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
