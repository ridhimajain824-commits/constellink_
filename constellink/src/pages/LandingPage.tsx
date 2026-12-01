import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { Footer } from '@/components/Footer';
import { HeroConstellation } from '@/components/HeroConstellation';
import { PageTransition } from '@/components/PageTransition';
import { CONSTELLATIONS } from '@/data/constellations';
import { useGameStore } from '@/store/useGameStore';
import type { UnlockedEdgeRecord } from '@/types/game';

const DEMO_OPTIONS = [
  'Exploring somewhere new.',
  'Watching a movie.',
  'Playing games.',
  'Relaxing at home.',
] as const;

const DEMO_CORRECT_INDEX = 0;

const SHOWCASE_IDS = ['crescent', 'kite', 'butterfly', 'saturn', 'phoenix', 'dragon'];

export function LandingPage() {
  const settings = useGameStore((s) => s.settings);
  const [demoSelected, setDemoSelected] = useState<number | null>(null);
  const [hoveredShowcaseId, setHoveredShowcaseId] = useState<string | null>(null);

  const demoConstellation = CONSTELLATIONS[0]; // Crescent
  const demoSolved = demoSelected === DEMO_CORRECT_INDEX;

  const demoUnlockedEdges: UnlockedEdgeRecord[] = demoSolved
    ? [
        {
          edgeId: demoConstellation.edges[0].id,
          unlockedBy: 1,
          questionId: 'demo',
          order: 1,
        },
        {
          edgeId: demoConstellation.edges[1].id,
          unlockedBy: 2,
          questionId: 'demo-2',
          order: 2,
        },
      ]
    : [
        {
          edgeId: demoConstellation.edges[0].id,
          unlockedBy: 1,
          questionId: 'demo',
          order: 1,
        },
      ];

  const showcaseConstellations = SHOWCASE_IDS.map(
    (id) => CONSTELLATIONS.find((c) => c.id === id)!,
  ).filter(Boolean);

  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-20 sm:px-8 lg:pt-16 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(155,124,255,0.3)] bg-[#131A2E]/70 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#42E8F5] shadow-[0_0_8px_#42E8F5]" />
                <span className="font-data text-[11px] tracking-[0.2em] text-[#A3AEC9] uppercase">
                  A Shared Universe
                </span>
              </div>

              <h1 className="text-hero mt-6 font-heading font-bold text-[#F4F5FF]">
                Some connections are{' '}
                <span className="font-editorial text-violet-gradient font-normal italic">
                  written in the stars.
                </span>
              </h1>

              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-[#A3AEC9]">
                Discover how well you know each other, one question and one star at a
                time. Every accurate guess illuminates a new cyan path across a hidden
                constellation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/play" className="btn-primary">
                  <Sparkles size={16} />
                  Start Playing
                  <ArrowRight size={16} />
                </Link>
                <Link to="/explore" className="btn-secondary">
                  Explore Constellations
                </Link>
              </div>

              <div className="mt-9 flex items-center gap-3 border-t border-[rgba(155,124,255,0.2)] pt-5 text-sm text-[#A3AEC9]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#FF6EC7] shadow-[0_0_8px_#FF6EC7]" />
                <span>Two minds. One shared constellation.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroConstellation reducedMotion={settings.reducedMotion} />
            </div>
          </div>
        </section>

        {/* INTERACTIVE PREVIEW */}
        <section
          aria-labelledby="demo-heading"
          className="border-y border-[rgba(155,124,255,0.2)] bg-[#0C1124]/65 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-data text-xs tracking-[0.18em] text-[#42E8F5] uppercase">
                    Interactive Preview · Predefined Example
                  </span>
                  {demoSelected !== null && (
                    <button
                      type="button"
                      onClick={() => setDemoSelected(null)}
                      className="inline-flex items-center gap-1.5 font-data text-xs text-[#A3AEC9] transition-colors hover:text-[#42E8F5]"
                    >
                      <RotateCcw size={12} />
                      Reset
                    </button>
                  )}
                </div>

                <h2
                  id="demo-heading"
                  className="text-section-heading mt-3 font-heading font-semibold text-[#F4F5FF]"
                >
                  How well do you know your friend?
                </h2>
                <p className="mt-2 text-sm text-[#A3AEC9]">
                  Try this sample prompt below—it uses a predefined example answer and
                  never alters your local game history.
                </p>

                <div className="nebula-card mt-7 p-6">
                  <p className="font-data text-xs text-[#FF6EC7] uppercase">
                    Sample Discovery Prompt
                  </p>
                  <p className="mt-2 text-lg font-medium text-[#F4F5FF]">
                    What would they choose for a perfect weekend?
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {DEMO_OPTIONS.map((option, idx) => {
                      const isPicked = demoSelected === idx;
                      const isCorrect = idx === DEMO_CORRECT_INDEX;
                      const showResult = demoSelected !== null;

                      let stateClass =
                        'border-[rgba(155,124,255,0.22)] bg-[#080B18]/75 text-[#A3AEC9] hover:border-[#42E8F5]/60 hover:text-[#F4F5FF]';

                      if (showResult && isCorrect && isPicked) {
                        stateClass =
                          'border-[#42E8F5] bg-[rgba(66,232,245,0.12)] text-[#F4F5FF] shadow-[0_0_18px_rgba(66,232,245,0.2)]';
                      } else if (showResult && isPicked && !isCorrect) {
                        stateClass =
                          'border-[#FF6EC7]/70 bg-[rgba(255,110,199,0.12)] text-[#F4F5FF]';
                      } else if (showResult && isCorrect) {
                        stateClass =
                          'border-[#42E8F5]/45 bg-[#131A2E] text-[#F4F5FF]';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setDemoSelected(idx)}
                          className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${stateClass}`}
                        >
                          <span className="font-data mt-0.5 text-xs text-[#9B7CFF]">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {demoSelected !== null && (
                    <p className="mt-4 text-sm text-[#A3AEC9]">
                      {demoSolved ? (
                        <span className="text-[#42E8F5]">
                          Connection illuminated — watch the new cyan star line draw
                          across the crescent chart.
                        </span>
                      ) : (
                        <span>
                          Not quite — in this example, their answer was{' '}
                          <span className="text-[#F4F5FF]">
                            Exploring somewhere new.
                          </span>{' '}
                          Select option A to see the star connection animate.
                        </span>
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="nebula-card p-5 sm:p-6">
                  <div className="mb-2 flex items-center justify-between font-data text-xs text-[#A3AEC9]">
                    <span>PREVIEW CHART // CRESCENT ARC</span>
                    <span className={demoSolved ? 'text-[#FFD166]' : 'text-[#42E8F5]'}>
                      {demoSolved ? '2 / 6' : '1 / 6'} CONNECTIONS
                    </span>
                  </div>
                  <div className="mx-auto max-w-[430px]">
                    <ConstellationEngine
                      constellation={demoConstellation}
                      unlockedEdges={demoUnlockedEdges}
                      highlightEdgeId={
                        demoSolved ? demoConstellation.edges[1].id : null
                      }
                      player1Color="#42E8F5"
                      player2Color="#FF6EC7"
                      showCoordinates={false}
                      reducedMotion={settings.reducedMotion}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-xl">
            <p className="font-data text-xs tracking-[0.2em] text-[#9B7CFF] uppercase">
              The Pass-and-Play Ritual
            </p>
            <h2 className="text-section-heading mt-3 font-heading font-semibold text-[#F4F5FF]">
              Three luminous acts on one shared screen.
            </h2>
          </div>

          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute top-4 right-0 left-0 hidden h-[2px] bg-gradient-to-r from-[#42E8F5] via-[#9B7CFF] to-[#FF6EC7] opacity-45 md:block"
            />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Discover',
                  accent: '#42E8F5',
                  copy: 'Answer thoughtful questions about yourself privately before passing the device across.',
                },
                {
                  num: '02',
                  title: 'Connect',
                  accent: '#9B7CFF',
                  copy: 'Guess what your partner chose and illuminate cyan star vectors in real time.',
                },
                {
                  num: '03',
                  title: 'Reveal',
                  accent: '#FFD166',
                  copy: 'Complete the hidden celestial artwork, earn achievements, and save your star wallpaper.',
                },
              ].map((step) => (
                <div key={step.num} className="relative pt-0 md:pt-12">
                  <div className="mb-4 flex items-center gap-3 md:absolute md:top-0 md:left-0">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border bg-[#131A2E] font-data text-xs font-medium text-[#F4F5FF]"
                      style={{
                        borderColor: step.accent,
                        boxShadow: `0 0 16px ${step.accent}45`,
                      }}
                    >
                      {step.num}
                    </span>
                    <span className="h-px flex-1 bg-[rgba(155,124,255,0.25)] md:hidden" />
                  </div>
                  <div className="nebula-card nebula-card-interactive h-full p-6">
                    <p
                      className="font-data text-xs tracking-wider uppercase"
                      style={{ color: step.accent }}
                    >
                      {step.num} — {step.title}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-[#F4F5FF]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#A3AEC9]">
                      {step.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONSTELLATION SHOWCASE */}
        <section className="border-t border-[rgba(155,124,255,0.2)] bg-[#0C1124]/55">
          <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-24">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
                  Celestial Atlas
                </p>
                <h2 className="text-section-heading mt-3 font-heading font-semibold text-[#F4F5FF]">
                  Twelve hidden constellations awaiting discovery.
                </h2>
              </div>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 font-heading text-sm font-medium text-[#42E8F5] transition-colors hover:text-[#F4F5FF]"
              >
                <Compass size={16} />
                View Full Atlas
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {showcaseConstellations.map((item) => {
                const isHovered = hoveredShowcaseId === item.id;
                return (
                  <Link
                    key={item.id}
                    to="/explore"
                    onMouseEnter={() => setHoveredShowcaseId(item.id)}
                    onMouseLeave={() => setHoveredShowcaseId(null)}
                    className="nebula-card nebula-card-interactive group flex flex-col p-6"
                  >
                    <div className="flex items-center justify-between font-data text-[11px] text-[#A3AEC9]">
                      <span>{item.latinName.toUpperCase()}</span>
                      <span className="text-[#FFD166]">
                        {item.requiredConnections} LINKS
                      </span>
                    </div>
                    <div className="my-4 h-44 w-full">
                      <ConstellationEngine
                        constellation={item}
                        revealAll
                        showSilhouette={isHovered}
                        showCoordinates={false}
                        compact
                        interactive={false}
                        reducedMotion={settings.reducedMotion}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="mt-auto flex items-baseline justify-between border-t border-[rgba(155,124,255,0.18)] pt-4">
                      <span className="font-heading text-lg font-semibold text-[#F4F5FF] transition-colors group-hover:text-[#42E8F5]">
                        {item.name}
                      </span>
                      <span className="font-data text-xs text-[#9B7CFF] capitalize">
                        {item.difficulty}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
          <div className="nebula-card mx-auto max-w-3xl p-8 text-center sm:p-14">
            <Sparkles
              size={24}
              className="mx-auto text-[#FFD166] drop-shadow-[0_0_12px_rgba(255,209,102,0.5)]"
              aria-hidden="true"
            />
            <h2 className="text-page-heading mt-5 font-heading font-bold text-[#F4F5FF]">
              Your universe begins with a{' '}
              <span className="text-cosmic-gradient">connection.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[#A3AEC9]">
              Two minds. One constellation. Sit beside someone you want to know even
              better and map the night together.
            </p>
            <div className="mt-8">
              <Link to="/play" className="btn-primary">
                <Sparkles size={16} />
                Start Playing
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </PageTransition>
  );
}
