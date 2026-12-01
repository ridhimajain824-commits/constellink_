import { useRef, useState } from 'react';
import { Download, Trash2, Upload } from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { useGameStore } from '@/store/useGameStore';
import type { CompletedGameSummary } from '@/types/game';

export function SettingsPage() {
  const settings = useGameStore((s) => s.settings);
  const profiles = useGameStore((s) => s.profiles);
  const universe = useGameStore((s) => s.universe);
  const activeGame = useGameStore((s) => s.activeGame);

  const updateSettings = useGameStore((s) => s.updateSettings);
  const deleteProfile = useGameStore((s) => s.deleteProfile);
  const clearActiveGame = useGameStore((s) => s.clearActiveGame);
  const importUniverseEntries = useGameStore((s) => s.importUniverseEntries);
  const resetAllData = useGameStore((s) => s.resetAllData);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const payload = JSON.stringify(universe, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `constellink-universe-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported your Universe archive as JSON.');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as CompletedGameSummary[];
      if (!Array.isArray(parsed)) {
        setStatusMessage('Invalid archive file format.');
        return;
      }
      const added = importUniverseEntries(parsed);
      setStatusMessage(`Imported ${added} constellation record(s).`);
    } catch {
      setStatusMessage('Could not parse JSON archive file.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[860px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
          Preferences & Local Storage
        </p>
        <h1 className="text-page-heading mt-3 font-heading font-bold text-[#F4F5FF]">
          Settings
        </h1>
        <p className="mt-3 text-[#A3AEC9]">
          Customize visuals, subtle audio feedback, and local browser storage.
        </p>

        {statusMessage && (
          <div className="nebula-panel mt-6 !border-[#42E8F5]/55 px-4 py-3 text-sm text-[#F4F5FF]">
            {statusMessage}
          </div>
        )}

        {/* Experience toggles */}
        <section className="nebula-card mt-10 divide-y divide-[rgba(155,124,255,0.18)]">
          {[
            {
              key: 'soundEnabled' as const,
              title: 'Subtle Celestial Chimes',
              desc: 'Synthesize quiet harmonic tones via Web Audio when stars connect or complete.',
              checked: settings.soundEnabled,
            },
            {
              key: 'reducedMotion' as const,
              title: 'Reduced Motion',
              desc: 'Minimize starfield drift, shooting stars, orbital rotations, and line animations.',
              checked: settings.reducedMotion,
            },
            {
              key: 'showCoordinates' as const,
              title: 'Astronomical Coordinates',
              desc: 'Display Right Ascension, Declination, and sector ticks inside charts.',
              checked: settings.showCoordinates,
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center justify-between gap-4 p-5 transition-colors hover:bg-[rgba(155,124,255,0.06)]"
            >
              <div>
                <p className="font-heading text-base font-semibold text-[#F4F5FF]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-[#A3AEC9]">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => updateSettings({ [item.key]: e.target.checked })}
                className="h-5 w-5 accent-[#9B7CFF]"
              />
            </label>
          ))}
        </section>

        {/* Saved Profiles */}
        <section className="mt-10">
          <h2 className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase">
            Local Player Profiles ({profiles.length})
          </h2>
          {profiles.length === 0 ? (
            <p className="mt-3 text-sm text-[#A3AEC9]">
              No saved player profiles yet. Players are remembered automatically after
              starting a game.
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profiles.map((prof) => (
                <div
                  key={prof.id}
                  className="nebula-card flex items-center justify-between p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <AstronomicalAvatar
                      avatar={prof.avatar}
                      color={prof.accentColor}
                      size={36}
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-[#F4F5FF]">
                        {prof.name}
                      </p>
                      <p className="font-data text-[11px] text-[#A3AEC9]">
                        {prof.gamesPlayed} completed
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteProfile(prof.id)}
                    aria-label={`Remove profile ${prof.name}`}
                    className="btn-ghost !px-2.5 !py-1.5 text-[#A3AEC9] hover:!text-[#FF6EC7]"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Data Management */}
        <section className="nebula-card mt-10 space-y-4 p-6">
          <h2 className="font-heading text-lg font-semibold text-[#F4F5FF]">
            Local Archive & Data
          </h2>
          <p className="text-sm text-[#A3AEC9]">
            All Constellink data lives exclusively in your browser’s localStorage. Export
            your Universe archive to move it to another device.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleExport}
              disabled={universe.length === 0}
              className="btn-secondary !text-sm"
            >
              <Download size={15} />
              Export Universe JSON
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary !text-sm"
            >
              <Upload size={15} />
              Import Universe JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />

            {activeGame && (
              <button
                type="button"
                onClick={() => {
                  clearActiveGame();
                  setStatusMessage('Cleared active session.');
                }}
                className="btn-secondary !text-sm"
              >
                Clear Active Session
              </button>
            )}
          </div>

          <div className="border-t border-[rgba(155,124,255,0.18)] pt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn-ghost !px-0 !text-sm !text-[#FF6EC7]"
              >
                Erase All Local Data
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-[#FF6EC7]">
                  Delete all saved constellations, profiles, and settings?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setConfirmReset(false);
                    setStatusMessage('All local data erased.');
                  }}
                  className="rounded-lg border border-[#FF6EC7]/60 bg-[rgba(255,110,199,0.16)] px-3 py-1.5 text-xs font-medium text-[#F4F5FF]"
                >
                  Confirm Erase
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn-ghost !text-xs"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </PageTransition>
  );
}
