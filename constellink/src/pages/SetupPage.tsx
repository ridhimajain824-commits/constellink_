import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  EyeOff,
  Play,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { AstronomicalAvatar } from '@/components/AstronomicalAvatar';
import { ConstellationEngine } from '@/components/ConstellationEngine';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { AVATAR_OPTIONS, PLAYER_ACCENTS } from '@/data/avatars';
import { getConstellationsForDifficulty } from '@/data/constellations';
import { DIFFICULTY_LIST, QUESTION_CATEGORIES } from '@/data/difficulties';
import { getRouteForPhase } from '@/engine/gameEngine';
import { useGameStore } from '@/store/useGameStore';
import type {
  AvatarId,
  ConstellationMode,
  DifficultyId,
  PlayerConfig,
  QuestionCategory,
} from '@/types/game';

interface PlayerEditorProps {
  label: string;
  player: PlayerConfig;
  onChange: (next: PlayerConfig) => void;
  profiles: ReturnType<typeof useGameStore.getState>['profiles'];
  badgeColor: string;
}

function PlayerEditor({
  label,
  player,
  onChange,
  profiles,
  badgeColor,
}: PlayerEditorProps) {
  return (
    <div className="nebula-card space-y-5 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span
          className="font-data text-xs font-medium tracking-wider uppercase"
          style={{ color: badgeColor }}
        >
          {label}
        </span>
        <AstronomicalAvatar
          avatar={player.avatar}
          color={player.accentColor}
          size={44}
        />
      </div>

      {profiles.length > 0 && (
        <div>
          <p className="mb-2 font-data text-[11px] text-[#A3AEC9] uppercase">
            Saved Local Profiles
          </p>
          <div className="flex flex-wrap gap-2">
            {profiles.slice(0, 5).map((prof) => {
              const selected =
                prof.name.toLowerCase() === player.name.trim().toLowerCase() &&
                prof.avatar === player.avatar;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() =>
                    onChange({
                      id: prof.id,
                      name: prof.name,
                      avatar: prof.avatar,
                      accentColor: prof.accentColor,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-all ${
                    selected
                      ? 'border-[#42E8F5] bg-[rgba(66,232,245,0.14)] text-[#F4F5FF]'
                      : 'border-[rgba(155,124,255,0.25)] bg-[#080B18]/80 text-[#A3AEC9] hover:border-[#9B7CFF]'
                  }`}
                >
                  <UserCheck size={12} />
                  <span>{prof.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor={`name-${label}`}
          className="block font-data text-xs text-[#A3AEC9]"
        >
          Display Name
        </label>
        <input
          id={`name-${label}`}
          type="text"
          maxLength={24}
          value={player.name}
          onChange={(e) => onChange({ ...player, name: e.target.value })}
          placeholder="Enter first name or nickname"
          className="mt-2 w-full rounded-xl border border-[rgba(155,124,255,0.28)] bg-[#080B18]/85 px-3.5 py-2.5 text-sm text-[#F4F5FF] placeholder:text-[#7B88A8] focus:border-[#42E8F5] focus:outline-none"
        />
      </div>

      <div>
        <span className="block font-data text-xs text-[#A3AEC9]">
          Astronomical Avatar
        </span>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {AVATAR_OPTIONS.map((opt) => {
            const active = player.avatar === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...player, avatar: opt.id as AvatarId })}
                aria-label={`${label} avatar ${opt.label}`}
                aria-pressed={active}
                className={`flex flex-col items-center gap-1 rounded-xl border py-2 text-[11px] transition-all ${
                  active
                    ? 'border-[#42E8F5] bg-[rgba(66,232,245,0.12)] text-[#F4F5FF] shadow-[0_0_14px_rgba(66,232,245,0.16)]'
                    : 'border-[rgba(155,124,255,0.2)] bg-[#080B18]/70 text-[#A3AEC9] hover:border-[#9B7CFF]/60 hover:text-[#F4F5FF]'
                }`}
              >
                <AstronomicalAvatar
                  avatar={opt.id}
                  color={active ? player.accentColor : '#7B88A8'}
                  size={28}
                  className="!border-0 !bg-transparent !shadow-none"
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="block font-data text-xs text-[#A3AEC9]">
          Starlight Accent
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {PLAYER_ACCENTS.map((accent) => {
            const active = player.accentColor === accent.value;
            return (
              <button
                key={accent.value}
                type="button"
                aria-label={`${label} accent ${accent.label}`}
                aria-pressed={active}
                onClick={() => onChange({ ...player, accentColor: accent.value })}
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-transform ${
                  active
                    ? 'scale-110 border-[#F4F5FF] shadow-[0_0_12px_rgba(244,245,255,0.35)]'
                    : 'border-[rgba(155,124,255,0.3)] opacity-75 hover:opacity-100'
                }`}
                style={{ backgroundColor: accent.value }}
              >
                {active && <span className="h-2 w-2 rounded-full bg-[#080B18]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SetupPage() {
  const navigate = useNavigate();
  const activeGame = useGameStore((s) => s.activeGame);
  const profiles = useGameStore((s) => s.profiles);
  const settings = useGameStore((s) => s.settings);
  const startGame = useGameStore((s) => s.startGame);
  const clearActiveGame = useGameStore((s) => s.clearActiveGame);

  const [player1, setPlayer1] = useState<PlayerConfig>({
    id: 'p1-default',
    name: profiles[0]?.name ?? '',
    avatar: profiles[0]?.avatar ?? 'moon',
    accentColor: profiles[0]?.accentColor ?? '#42E8F5',
  });

  const [player2, setPlayer2] = useState<PlayerConfig>({
    id: 'p2-default',
    name: profiles[1]?.name ?? '',
    avatar: profiles[1]?.avatar ?? 'saturn',
    accentColor: profiles[1]?.accentColor ?? '#FF6EC7',
  });

  const [difficulty, setDifficulty] = useState<DifficultyId>('easy');
  const [category, setCategory] = useState<QuestionCategory>('mixed');
  const [constellationMode, setConstellationMode] =
    useState<ConstellationMode>('mystery');

  const compatibleConstellations = getConstellationsForDifficulty(difficulty);
  const [chosenConstellationId, setChosenConstellationId] = useState<string>(
    compatibleConstellations[0]?.id ?? 'crescent',
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);

  const hasInProgressGame =
    activeGame &&
    activeGame.phase !== 'COMPLETED' &&
    activeGame.phase !== 'PARTIAL_COMPLETION' &&
    activeGame.phase !== 'ABANDONED' &&
    activeGame.phase !== 'SETUP';

  const handleDifficultyChange = (nextDiff: DifficultyId) => {
    setDifficulty(nextDiff);
    const nextList = getConstellationsForDifficulty(nextDiff);
    if (!nextList.some((c) => c.id === chosenConstellationId)) {
      setChosenConstellationId(nextList[0]?.id ?? 'crescent');
    }
  };

  const handleBegin = (e: React.FormEvent) => {
    e.preventDefault();
    const p1Name = player1.name.trim();
    const p2Name = player2.name.trim();

    if (!p1Name || !p2Name) {
      setErrorMsg('Please enter display names for both players before beginning.');
      return;
    }

    if (p1Name.toLowerCase() === p2Name.toLowerCase()) {
      setErrorMsg(
        'Please use two distinct display names so pass-and-play prompts stay clear.',
      );
      return;
    }

    if (hasInProgressGame && !confirmOverwrite) {
      setConfirmOverwrite(true);
      return;
    }

    setErrorMsg(null);
    startGame({
      player1: { ...player1, name: p1Name },
      player2: { ...player2, name: p2Name },
      difficulty,
      category,
      constellationMode,
      chosenConstellationId:
        constellationMode === 'chosen' ? chosenConstellationId : undefined,
    });
    navigate('/game/handoff');
  };

  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
            Session Calibration
          </p>
          <h1 className="text-page-heading mt-3 font-heading font-bold text-[#F4F5FF]">
            Every constellation starts with{' '}
            <span className="text-violet-gradient">two stars.</span>
          </h1>
          <p className="mt-3 text-[#A3AEC9]">
            Choose your identities and begin your shared discovery. No accounts or
            personal credentials are required.
          </p>
        </div>

        {hasInProgressGame && (
          <div className="nebula-card mt-8 flex flex-col justify-between gap-4 !border-[#FFD166]/45 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#FFD166]" />
              <div>
                <p className="font-heading text-sm font-semibold text-[#F4F5FF]">
                  An unfinished session ({activeGame.player1.name} &{' '}
                  {activeGame.player2.name}) is saved locally.
                </p>
                <p className="mt-1 text-xs text-[#A3AEC9]">
                  Resume where you left off, or configure a new session below.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate(getRouteForPhase(activeGame.phase))}
                className="btn-primary !px-4 !py-2 !text-xs"
              >
                <Play size={13} />
                Resume Game
              </button>
              <button
                type="button"
                onClick={() => {
                  clearActiveGame();
                  setConfirmOverwrite(false);
                }}
                className="btn-secondary !px-3.5 !py-2 !text-xs"
              >
                Discard
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleBegin} className="mt-10 space-y-12">
          {/* PLAYER IDENTITIES */}
          <section aria-labelledby="players-heading">
            <h2
              id="players-heading"
              className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase"
            >
              01 // Player Identities
            </h2>

            <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-11">
              <div className="lg:col-span-5">
                <PlayerEditor
                  label="Player 1"
                  player={player1}
                  onChange={setPlayer1}
                  profiles={profiles}
                  badgeColor="#42E8F5"
                />
              </div>

              {/* Central Orbital Graphic */}
              <div className="flex flex-col items-center justify-center py-2 lg:col-span-1">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className={`h-full w-full ${settings.reducedMotion ? '' : 'animate-orbit-slow'}`}
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="38"
                      fill="none"
                      stroke="rgba(155,124,255,0.4)"
                      strokeWidth="1.2"
                      strokeDasharray="3 4"
                    />
                    <circle cx="50" cy="12" r="4.2" fill={player1.accentColor} />
                    <circle cx="50" cy="88" r="4.2" fill={player2.accentColor} />
                  </svg>
                  <div className="absolute h-2.5 w-2.5 rounded-full bg-[#FFD166] shadow-[0_0_10px_#FFD166]" />
                </div>
                <span className="font-data text-[10px] tracking-widest text-[#FF6EC7] uppercase">
                  Syzygy
                </span>
              </div>

              <div className="lg:col-span-5">
                <PlayerEditor
                  label="Player 2"
                  player={player2}
                  onChange={setPlayer2}
                  profiles={profiles}
                  badgeColor="#FF6EC7"
                />
              </div>
            </div>
          </section>

          {/* DIFFICULTY SELECTION */}
          <section aria-labelledby="difficulty-heading">
            <h2
              id="difficulty-heading"
              className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase"
            >
              02 // Celestial Complexity
            </h2>

            <div className="nebula-card mt-4 divide-y divide-[rgba(155,124,255,0.18)] overflow-hidden">
              {DIFFICULTY_LIST.map((item) => {
                const selected = difficulty === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleDifficultyChange(item.id)}
                    aria-pressed={selected}
                    className={`flex w-full flex-col justify-between gap-4 px-5 py-4 text-left transition-colors sm:flex-row sm:items-center sm:px-6 ${
                      selected
                        ? 'bg-[rgba(155,124,255,0.14)]'
                        : 'hover:bg-[rgba(155,124,255,0.06)]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border transition-all ${
                          selected
                            ? 'border-[#42E8F5] bg-[#42E8F5] shadow-[0_0_10px_#42E8F5]'
                            : 'border-[#7B88A8]'
                        }`}
                      />
                      <div>
                        <p className="font-heading text-base font-semibold text-[#F4F5FF]">
                          {item.subtitle} — {item.name}
                        </p>
                        <p className="mt-1 text-sm text-[#A3AEC9]">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-4 pl-7 font-data text-xs text-[#A3AEC9] sm:pl-0">
                      <span>{item.questionsPerPlayer} questions each</span>
                      <span className="text-[#FFD166]">
                        {item.requiredConnections} connections
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* QUESTION CATEGORY SELECTION */}
          <section aria-labelledby="category-heading">
            <h2
              id="category-heading"
              className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase"
            >
              03 // Question Theme
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {QUESTION_CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={selected}
                    className={`rounded-xl border px-4 py-3.5 text-left transition-all ${
                      selected
                        ? 'border-[#42E8F5] bg-[#131A2E] text-[#F4F5FF] shadow-[0_0_20px_rgba(66,232,245,0.15)]'
                        : 'border-[rgba(155,124,255,0.2)] bg-[#131A2E]/60 text-[#A3AEC9] hover:-translate-y-0.5 hover:border-[#9B7CFF]/55 hover:text-[#F4F5FF]'
                    }`}
                  >
                    <p className="font-heading text-sm font-semibold">{cat.label}</p>
                    <p className="mt-0.5 text-xs text-[#A3AEC9]/80">{cat.description}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* CONSTELLATION MODE */}
          <section aria-labelledby="mode-heading">
            <h2
              id="mode-heading"
              className="font-data text-xs tracking-wider text-[#9B7CFF] uppercase"
            >
              04 // Constellation Mode
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() => setConstellationMode('mystery')}
                aria-pressed={constellationMode === 'mystery'}
                className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                  constellationMode === 'mystery'
                    ? 'border-[#42E8F5] bg-[#131A2E] shadow-[0_0_24px_rgba(66,232,245,0.15)]'
                    : 'border-[rgba(155,124,255,0.2)] bg-[#131A2E]/60 hover:border-[#9B7CFF]/55'
                }`}
              >
                <EyeOff size={19} className="mt-0.5 shrink-0 text-[#42E8F5]" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading text-base font-semibold text-[#F4F5FF]">
                      Mystery Mode
                    </p>
                    <span className="rounded-full border border-[#FFD166]/40 bg-[#FFD166]/10 px-2 py-0.5 font-data text-[10px] tracking-wider text-[#FFD166] uppercase">
                      Default
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#A3AEC9]">
                    A hidden constellation matching your difficulty is selected
                    automatically and revealed only once completed.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setConstellationMode('chosen')}
                aria-pressed={constellationMode === 'chosen'}
                className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                  constellationMode === 'chosen'
                    ? 'border-[#42E8F5] bg-[#131A2E] shadow-[0_0_24px_rgba(66,232,245,0.15)]'
                    : 'border-[rgba(155,124,255,0.2)] bg-[#131A2E]/60 hover:border-[#9B7CFF]/55'
                }`}
              >
                <Compass size={19} className="mt-0.5 shrink-0 text-[#9B7CFF]" />
                <div>
                  <p className="font-heading text-base font-semibold text-[#F4F5FF]">
                    Choose a Design
                  </p>
                  <p className="mt-1.5 text-sm text-[#A3AEC9]">
                    Pick a specific star pattern compatible with your chosen complexity.
                  </p>
                </div>
              </button>
            </div>

            {constellationMode === 'chosen' && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {compatibleConstellations.map((item) => {
                  const selected = chosenConstellationId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setChosenConstellationId(item.id)}
                      aria-pressed={selected}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#42E8F5] bg-[#131A2E] shadow-[0_0_20px_rgba(66,232,245,0.18)]'
                          : 'border-[rgba(155,124,255,0.2)] bg-[#131A2E]/55 hover:-translate-y-0.5 hover:border-[#9B7CFF]/55'
                      }`}
                    >
                      <div className="h-28 w-full">
                        <ConstellationEngine
                          constellation={item}
                          revealAll
                          compact
                          showCoordinates={false}
                          interactive={false}
                          reducedMotion={settings.reducedMotion}
                          className="h-full w-full"
                        />
                      </div>
                      <p className="mt-2 font-heading text-sm font-semibold text-[#F4F5FF]">
                        {item.name}
                      </p>
                      <p className="font-data text-[11px] text-[#42E8F5]">
                        {item.requiredConnections} connections
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-[#FF6EC7]/55 bg-[rgba(255,110,199,0.12)] px-4 py-3 text-sm text-[#F4F5FF]"
            >
              {errorMsg}
            </div>
          )}

          {confirmOverwrite && hasInProgressGame && (
            <div
              role="alert"
              className="rounded-xl border border-[#FFD166]/55 bg-[rgba(255,209,102,0.12)] px-4 py-3 text-sm text-[#FFD166]"
            >
              Starting a new session will replace your saved in-progress game. Click
              &ldquo;Begin Discovery&rdquo; again to confirm.
            </div>
          )}

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(155,124,255,0.2)] pt-6 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-xs text-[#A3AEC9]">
              <Sparkles size={14} className="text-[#FFD166]" />
              Casual pass-and-play privacy: answers stay hidden from screen views and
              are stored locally in your browser.
            </p>
            <button type="submit" className="btn-primary shrink-0">
              <Sparkles size={16} />
              Begin Discovery
              <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </PageTransition>
  );
}
