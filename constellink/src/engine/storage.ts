import type {
  ActiveGameState,
  AppSettings,
  CompletedGameSummary,
  LocalProfile,
} from '@/types/game';

const KEYS = {
  ACTIVE_GAME: 'constellink_active_game_v1',
  UNIVERSE: 'constellink_universe_v1',
  PROFILES: 'constellink_profiles_v1',
  SETTINGS: 'constellink_settings_v1',
  SESSION_BANNER: 'constellink_session_view_v1',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: false,
  reducedMotion: false,
  showCoordinates: true,
  confirmBeforeAbandon: true,
};

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadActiveGame(): ActiveGameState | null {
  return safeReadJson<ActiveGameState | null>(KEYS.ACTIVE_GAME, null);
}

export function saveActiveGame(game: ActiveGameState | null): void {
  if (typeof window === 'undefined') return;
  if (!game) {
    window.localStorage.removeItem(KEYS.ACTIVE_GAME);
    return;
  }
  safeWriteJson(KEYS.ACTIVE_GAME, game);
}

export function loadUniverse(): CompletedGameSummary[] {
  return safeReadJson<CompletedGameSummary[]>(KEYS.UNIVERSE, []);
}

export function saveUniverse(items: CompletedGameSummary[]): void {
  safeWriteJson(KEYS.UNIVERSE, items);
}

export function loadProfiles(): LocalProfile[] {
  return safeReadJson<LocalProfile[]>(KEYS.PROFILES, []);
}

export function saveProfiles(profiles: LocalProfile[]): void {
  safeWriteJson(KEYS.PROFILES, profiles);
}

export function loadSettings(): AppSettings {
  const stored = safeReadJson<Partial<AppSettings>>(KEYS.SETTINGS, {});
  return { ...DEFAULT_SETTINGS, ...stored };
}

export function saveSettings(settings: AppSettings): void {
  safeWriteJson(KEYS.SETTINGS, settings);
}

export function saveSessionLastRoute(route: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(KEYS.SESSION_BANNER, route);
  } catch {
    // Ignore
  }
}

export function clearAllLocalData(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(KEYS.ACTIVE_GAME);
  window.localStorage.removeItem(KEYS.UNIVERSE);
  window.localStorage.removeItem(KEYS.PROFILES);
  window.localStorage.removeItem(KEYS.SETTINGS);
  window.sessionStorage.removeItem(KEYS.SESSION_BANNER);
}
