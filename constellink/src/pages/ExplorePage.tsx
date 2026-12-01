import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Layers, Sparkles } from 'lucide-react';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { CONSTELLATIONS } from '@/data/constellations';
import { DIFFICULTIES } from '@/data/difficulties';
import { useGameStore } from '@/store/useGameStore';
import type { ConstellationDesign, DifficultyId } from '@/types/game';

export function ExplorePage() {
  const settings = useGameStore((s) => s.settings);
  const [filter, setFilter] = useState<'all' | DifficultyId>('all');
  const [selected, setSelected] = useState<ConstellationDesign>(CONSTELLATIONS[0]);
  const [showSilhouette, setShowSilhouette] = useState(true);

  const filtered =
    filter === 'all'
      ? CONSTELLATIONS
      : CONSTELLATIONS.filter((c) => c.difficulty === filter);

  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(155,124,255,0.2)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
              Celestial Atlas
            </p>
            <h1 className="text-page-heading mt-3 font-heading font-bold text-[#F4F5FF]">
              Explore the{' '}
              <span className="text-violet-gradient">twelve constellations.</span>
            </h1>
            <p className="mt-3 text-[#A3AEC9]">
              Inspect every star chart across all three complexity tiers. Mystery Mode
              sessions still keep your active chart hidden until the final reveal.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by difficulty"
          >
            {[
              { id: 'all', label: 'All (12)' },
              { id: 'easy', label: 'First Light · 6' },
              { id: 'medium', label: 'Deep Orbit · 9' },
              { id: 'hard', label: 'Beyond · 12' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id as 'all' | DifficultyId)}
                className={`rounded-xl border px-3.5 py-2 font-data text-xs transition-all ${
                  filter === item.id
                    ? 'border-[#42E8F5] bg-[rgba(66,232,245,0.14)] text-[#F4F5FF] shadow-[0_0_16px_rgba(66,232,245,0.18)]'
                    : 'border-[rgba(155,124,255,0.22)] bg-[#131A2E]/70 text-[#A3AEC9] hover:border-[#9B7CFF] hover:text-[#F4F5FF]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Inspector */}
          <div className="lg:col-span-5">
            <div className="nebula-card sticky top-24 p-6">
              <div className="flex items-center justify-between font-data text-xs text-[#A3AEC9]">
                <span className="text-[#9B7CFF]">{selected.latinName.toUpperCase()}</span>
                <button
                  type="button"
                  onClick={() => setShowSilhouette((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-[#42E8F5] transition-colors hover:text-[#F4F5FF]"
                >
                  <Eye size={13} />
                  {showSilhouette ? 'Hide Silhouette' : 'Show Silhouette'}
                </button>
              </div>

              <div className="my-4 rounded-xl border border-[rgba(155,124,255,0.16)] bg-[#080B18]/75 p-2">
                <ConstellationEngine
                  constellation={selected}
                  revealAll
                  showSilhouette={showSilhouette}
                  showLabels
                  showCoordinates={settings.showCoordinates}
                  reducedMotion={settings.reducedMotion}
                />
              </div>

              <div className="border-t border-[rgba(155,124,255,0.2)] pt-5">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-heading text-2xl font-bold text-[#F4F5FF]">
                    {selected.name}
                  </h2>
                  <span className="font-data text-xs text-[#FFD166]">
                    {DIFFICULTIES[selected.difficulty].name}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A3AEC9]">
                  {selected.lore}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[rgba(155,124,255,0.18)] pt-4 font-data text-xs">
                  <div>
                    <span className="block text-[#7B88A8]">STARS</span>
                    <span className="mt-0.5 block text-[#F4F5FF]">
                      {selected.stars.length}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#7B88A8]">LINKS</span>
                    <span className="mt-0.5 block text-[#42E8F5]">
                      {selected.requiredConnections}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#7B88A8]">TIER</span>
                    <span className="mt-0.5 block capitalize text-[#9B7CFF]">
                      {selected.difficulty}
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link to="/play" className="btn-primary w-full">
                    <Sparkles size={15} />
                    Start a Game
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filtered.map((item) => {
                const isSelected = selected.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`nebula-card nebula-card-interactive group flex flex-col p-5 text-left ${
                      isSelected
                        ? '!border-[#42E8F5] shadow-[0_0_26px_rgba(66,232,245,0.2)]'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between font-data text-[11px] text-[#A3AEC9]">
                      <span>{item.themeTag.toUpperCase()}</span>
                      <span className="inline-flex items-center gap-1 text-[#FFD166]">
                        <Layers size={11} />
                        {item.requiredConnections}
                      </span>
                    </div>
                    <div className="my-3 h-40 w-full">
                      <ConstellationEngine
                        constellation={item}
                        revealAll
                        showSilhouette={isSelected}
                        showCoordinates={false}
                        compact
                        interactive={false}
                        reducedMotion={settings.reducedMotion}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="mt-auto flex items-baseline justify-between border-t border-[rgba(155,124,255,0.18)] pt-3">
                      <span className="font-heading text-lg font-semibold text-[#F4F5FF] group-hover:text-[#42E8F5]">
                        {item.name}
                      </span>
                      <span className="font-data text-xs text-[#9B7CFF]">
                        {DIFFICULTIES[item.difficulty].subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </PageTransition>
  );
}
