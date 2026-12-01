import { create } from 'zustand';
import {
  advanceAfterGuess,
  completeReveal,
  computeGameSummary,
  confirmHandoff,
  createNewGame,
  skipBonusToReveal,
  skipQuestion,
  startBonusRound,
  submitAnswer,
  submitGuess,
  type StartGameParams,
} from '@/engine/gameEngine';
import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  loadActiveGame,
  loadProfiles,
  loadSettings,
  loadUniverse,
  saveActiveGame,
  saveProfiles,
  saveSettings,
  saveUniverse,
} from '@/engine/storage';
import type {
  ActiveGameState,
  AppSettings,
  CompletedGameSummary,
  LocalProfile,
  PlayerConfig,
  PlayerIndex,
} from '@/types/game';

interface GameStoreState {
  activeGame: ActiveGameState | null;
  universe: CompletedGameSummary[];
  profiles: LocalProfile[];
  settings: AppSettings;

  startGame: (params: StartGameParams) => ActiveGameState;
  confirmCurrentHandoff: () => void;
  submitPlayerAnswer: (player: PlayerIndex, optionIndex: number) => void;
  skipCurrentQuestion: (player: PlayerIndex) => void;
  submitPlayerGuess: (guesser: PlayerIndex, optionIndex: number) => void;
  continueAfterGuess: () => void;
  launchBonusRound: () => void;
  proceedFromBonusToReveal: () => void;
  finishReveal: () => CompletedGameSummary | null;
  abandonActiveGame: () => void;
  clearActiveGame: () => void;

  deleteUniverseEntry: (gameId: string) => void;
  importUniverseEntries: (entries: CompletedGameSummary[]) => number;
  upsertProfile: (player: PlayerConfig, incrementPlayed?: boolean) => void;
  deleteProfile: (profileId: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetAllData: () => void;
}

function mergeProfile(
  profiles: LocalProfile[],
  player: PlayerConfig,
  incrementPlayed: boolean,
): LocalProfile[] {
  const cleanName = player.name.trim();
  if (!cleanName) return profiles;
  const now = new Date().toISOString();
  const existingIdx = profiles.findIndex(
    (p) => p.id === player.id || p.name.toLowerCase() === cleanName.toLowerCase(),
  );

  if (existingIdx !== -1) {
    const existing = profiles[existingIdx];
    const updated: LocalProfile = {
      ...existing,
      name: cleanName,
      avatar: player.avatar,
      accentColor: player.accentColor,
      gamesPlayed: existing.gamesPlayed + (incrementPlayed ? 1 : 0),
      lastUsedAt: now,
    };
    const next = [...profiles];
    next[existingIdx] = updated;
    return next.sort((a, b) => b.lastUsedAt.localeCompare(a.lastUsedAt));
  }

  const created: LocalProfile = {
    id: player.id || `prof-${Date.now().toString(36)}`,
    name: cleanName,
    avatar: player.avatar,
    accentColor: player.accentColor,
    gamesPlayed: incrementPlayed ? 1 : 0,
    lastUsedAt: now,
  };
  return [created, ...profiles].slice(0, 16);
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  activeGame: loadActiveGame(),
  universe: loadUniverse(),
  profiles: loadProfiles(),
  settings: loadSettings(),

  startGame: (params) => {
    const completedIds = get()
      .universe.filter((u) => u.status === 'COMPLETED')
      .map((u) => u.constellationId);

    const newGame = createNewGame({
      ...params,
      completedConstellationIds: completedIds,
    });

    let nextProfiles = mergeProfile(get().profiles, newGame.player1, false);
    nextProfiles = mergeProfile(nextProfiles, newGame.player2, false);

    saveActiveGame(newGame);
    saveProfiles(nextProfiles);

    set({ activeGame: newGame, profiles: nextProfiles });
    return newGame;
  },

  confirmCurrentHandoff: () => {
    const current = get().activeGame;
    if (!current) return;
    const next = confirmHandoff(current);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  submitPlayerAnswer: (player, optionIndex) => {
    const current = get().activeGame;
    if (!current) return;
    const next = submitAnswer(current, player, optionIndex);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  skipCurrentQuestion: (player) => {
    const current = get().activeGame;
    if (!current) return;
    const next = skipQuestion(current, player);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  submitPlayerGuess: (guesser, optionIndex) => {
    const current = get().activeGame;
    if (!current) return;
    const next = submitGuess(current, guesser, optionIndex);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  continueAfterGuess: () => {
    const current = get().activeGame;
    if (!current) return;
    const next = advanceAfterGuess(current);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  launchBonusRound: () => {
    const current = get().activeGame;
    if (!current) return;
    const next = startBonusRound(current);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  proceedFromBonusToReveal: () => {
    const current = get().activeGame;
    if (!current) return;
    const next = skipBonusToReveal(current);
    saveActiveGame(next);
    set({ activeGame: next });
  },

  finishReveal: () => {
    const current = get().activeGame;
    if (!current) return null;
    const completed = completeReveal(current);
    const summary = computeGameSummary(completed);

    let nextUniverse = get().universe;
    if (!completed.lastSavedToUniverse) {
      const filtered = nextUniverse.filter((item) => item.gameId !== summary.gameId);
      nextUniverse = [summary, ...filtered];
      saveUniverse(nextUniverse);
    }

    let nextProfiles = mergeProfile(get().profiles, completed.player1, true);
    nextProfiles = mergeProfile(nextProfiles, completed.player2, true);
    saveProfiles(nextProfiles);

    const savedState: ActiveGameState = {
      ...completed,
      lastSavedToUniverse: true,
    };
    saveActiveGame(savedState);

    set({
      activeGame: savedState,
      universe: nextUniverse,
      profiles: nextProfiles,
    });
    return summary;
  },

  abandonActiveGame: () => {
    const current = get().activeGame;
    if (!current) return;
    saveActiveGame(null);
    set({ activeGame: null });
  },

  clearActiveGame: () => {
    saveActiveGame(null);
    set({ activeGame: null });
  },

  deleteUniverseEntry: (gameId) => {
    const next = get().universe.filter((u) => u.gameId !== gameId);
    saveUniverse(next);
    set({ universe: next });
  },

  importUniverseEntries: (entries) => {
    const existingMap = new Map(get().universe.map((u) => [u.gameId, u]));
    let added = 0;
    for (const entry of entries) {
      if (
        entry &&
        entry.gameId &&
        entry.constellationId &&
        !existingMap.has(entry.gameId)
      ) {
        existingMap.set(entry.gameId, entry);
        added += 1;
      }
    }
    const merged = Array.from(existingMap.values()).sort((a, b) =>
      b.completedAt.localeCompare(a.completedAt),
    );
    saveUniverse(merged);
    set({ universe: merged });
    return added;
  },

  upsertProfile: (player, incrementPlayed = false) => {
    const next = mergeProfile(get().profiles, player, incrementPlayed);
    saveProfiles(next);
    set({ profiles: next });
  },

  deleteProfile: (profileId) => {
    const next = get().profiles.filter((p) => p.id !== profileId);
    saveProfiles(next);
    set({ profiles: next });
  },

  updateSettings: (patch) => {
    const next = { ...get().settings, ...patch };
    saveSettings(next);
    set({ settings: next });
  },

  resetAllData: () => {
    clearAllLocalData();
    set({
      activeGame: null,
      universe: [],
      profiles: [],
      settings: DEFAULT_SETTINGS,
    });
  },
}));
