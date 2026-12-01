import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Monitor,
  Smartphone,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { getConstellationById } from '@/data/constellations';
import { DIFFICULTIES } from '@/data/difficulties';
import { useGameStore } from '@/store/useGameStore';
import type { CompletedGameSummary } from '@/types/game';
import { downloadWallpaper } from '@/utils/wallpaperGenerator';

export function UniversePage() {
  const universe = useGameStore((s) => s.universe);
  const settings = useGameStore((s) => s.settings);
  const deleteUniverseEntry = useGameStore((s) => s.deleteUniverseEntry);

  const [statusFilter, setStatusFilter] = useState<
    'all' | 'COMPLETED' | 'PARTIAL_COMPLETION'
  >('all');
  const [selectedEntry, setSelectedEntry] = useState<CompletedGameSummary | null>(
    universe[0] ?? null,
  );

  const filtered =
    statusFilter === 'all'
      ? universe
      : universe.filter((u) => u.status === statusFilter);

  const activeSelection =
    filtered.find((u) => u.gameId === selectedEntry?.gameId) ?? filtered[0] ?? null;

  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(155,124,255,0.2)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
              Personal Archive
            </p>
            <h1 className="text-page-heading mt-3 font-heading font-bold text-[#F4F5FF]">
              My <span className="text-violet-gradient">Universe</span>
            </h1>
            <p className="mt-3 max-w-xl text-[#A3AEC9]">
              Every constellation you and your partners have illuminated is preserved here
              inside your browser’s local archive.
            </p>
          </div>

          {universe.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `All (${universe.length})` },
                {
                  id: 'COMPLETED',
                  label: `Complete (${universe.filter((u) => u.status === 'COMPLETED').length})`,
                },
                {
                  id: 'PARTIAL_COMPLETION',
                  label: `Partial (${universe.filter((u) => u.status === 'PARTIAL_COMPLETION').length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setStatusFilter(
                      tab.id as 'all' | 'COMPLETED' | 'PARTIAL_COMPLETION',
                    )
                  }
                  className={`rounded-xl border px-3.5 py-2 font-data text-xs transition-all ${
                    statusFilter === tab.id
                      ? 'border-[#42E8F5] bg-[rgba(66,232,245,0.14)] text-[#F4F5FF]'
                      : 'border-[rgba(155,124,255,0.22)] bg-[#131A2E]/70 text-[#A3AEC9] hover:border-[#9B7CFF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {universe.length === 0 ? (
          <div className="nebula-card mx-auto mt-16 max-w-lg p-10 text-center">
            <p className="font-data text-xs tracking-widest text-[#9B7CFF] uppercase">
              Empty Sky
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-[#F4F5FF]">
              No constellations charted yet.
            </h2>
            <p className="mt-3 text-sm text-[#A3AEC9]">
              Complete your first two-player discovery session to preserve a constellation
              and generate downloadable star wallpapers.
            </p>
            <div className="mt-7">
              <Link to="/play" className="btn-primary">
                <Sparkles size={15} />
                Begin First Session
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* List */}
            <div className="space-y-3 lg:col-span-5">
              {filtered.map((entry) => {
                const constellation = getConstellationById(entry.constellationId);
                const isSelected = activeSelection?.gameId === entry.gameId;

                return (
                  <button
                    key={entry.gameId}
                    type="button"
                    onClick={() => setSelectedEntry(entry)}
                    className={`nebula-card nebula-card-interactive flex w-full items-center justify-between gap-4 p-4 text-left ${
                      isSelected
                        ? '!border-[#42E8F5] shadow-[0_0_24px_rgba(66,232,245,0.18)]'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-20 shrink-0 rounded-xl border border-[rgba(155,124,255,0.25)] bg-[#080B18] p-1">
                        <ConstellationEngine
                          constellation={constellation}
                          unlockedEdges={entry.unlockedEdges}
                          revealAll={entry.status === 'COMPLETED'}
                          showCoordinates={false}
                          compact
                          interactive={false}
                          player1Color={entry.player1.accentColor}
                          player2Color={entry.player2.accentColor}
                          reducedMotion
                          className="h-full w-full"
                        />
                      </div>
                      <div>
                        <p className="font-heading text-base font-semibold text-[#F4F5FF]">
                          {constellation.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#FF6EC7]">
                          {entry.player1.name} & {entry.player2.name}
                        </p>
                        <p className="mt-1 font-data text-[11px] text-[#A3AEC9]">
                          {new Date(entry.completedAt).toLocaleDateString()} ·{' '}
                          {DIFFICULTIES[entry.difficulty].name}
                        </p>
                      </div>
                    </div>

                    <div className="text-right font-data">
                      <p className="text-sm font-semibold text-[#FFD166]">
                        {entry.discoveryScorePercent}%
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#42E8F5]">
                        {entry.unlockedConnections}/{entry.requiredConnections}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected detail */}
            {activeSelection && (
              <div className="lg:col-span-7">
                {(() => {
                  const constellation = getConstellationById(
                    activeSelection.constellationId,
                  );
                  return (
                    <div className="nebula-card p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <span className="inline-flex items-center gap-1.5 font-data text-xs text-[#FFD166] uppercase">
                            <Award size={13} />
                            {activeSelection.status === 'COMPLETED'
                              ? 'Complete Constellation'
                              : 'Partial Constellation'}
                          </span>
                          <h2 className="mt-1.5 font-heading text-3xl font-bold text-[#F4F5FF]">
                            {constellation.name}
                          </h2>
                          <p className="font-data text-xs text-[#A3AEC9]">
                            {constellation.latinName} · {constellation.coordinates}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteUniverseEntry(activeSelection.gameId)}
                          aria-label="Delete constellation record"
                          className="btn-ghost !text-[#FF6EC7] hover:!bg-[rgba(255,110,199,0.12)]"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>

                      <div className="my-5 rounded-2xl border border-[rgba(155,124,255,0.2)] bg-[#080B18]/85 p-4">
                        <ConstellationEngine
                          constellation={constellation}
                          unlockedEdges={activeSelection.unlockedEdges}
                          revealAll={activeSelection.status === 'COMPLETED'}
                          showSilhouette={activeSelection.status === 'COMPLETED'}
                          showLabels
                          player1Color={activeSelection.player1.accentColor}
                          player2Color={activeSelection.player2.accentColor}
                          reducedMotion={settings.reducedMotion}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 border-t border-[rgba(155,124,255,0.18)] pt-5 sm:grid-cols-2">
                        <div className="flex items-center gap-3">
                          <AstronomicalAvatar
                            avatar={activeSelection.player1.avatar}
                            color={activeSelection.player1.accentColor}
                            size={40}
                          />
                          <div>
                            <p className="font-heading text-sm font-semibold text-[#F4F5FF]">
                              {activeSelection.player1.name}
                            </p>
                            <p className="font-data text-xs text-[#42E8F5]">
                              {activeSelection.player1CorrectGuesses} stars illuminated
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <AstronomicalAvatar
                            avatar={activeSelection.player2.avatar}
                            color={activeSelection.player2.accentColor}
                            size={40}
                          />
                          <div>
                            <p className="font-heading text-sm font-semibold text-[#F4F5FF]">
                              {activeSelection.player2.name}
                            </p>
                            <p className="font-data text-xs text-[#FF6EC7]">
                              {activeSelection.player2CorrectGuesses} stars illuminated
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[rgba(155,124,255,0.18)] pt-5">
                        <button
                          type="button"
                          onClick={() => downloadWallpaper(activeSelection, 'desktop')}
                          className="btn-primary !text-sm"
                        >
                          <Monitor size={15} />
                          Download Desktop Wallpaper
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadWallpaper(activeSelection, 'mobile')}
                          className="btn-secondary !text-sm"
                        >
                          <Smartphone size={15} />
                          Download Mobile Wallpaper
                        </button>
                        <Link to="/play" className="btn-ghost ml-auto">
                          Play Again
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </PageTransition>
  );
}
