export type ThemeId = 'daylight-shelf' | 'c64-blue' | 'synth-twilight';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  shortName: string;
  tagline: string;
  tone: 'light' | 'dark';
  themeColor: string;
  swatches: readonly [string, string, string];
}

export const DEFAULT_THEME_ID: ThemeId = 'daylight-shelf';
export const THEME_STORAGE_KEY = 'retro-vibes-theme';

export const THEMES: readonly ThemeDefinition[] = [
  {
    id: 'daylight-shelf',
    name: 'Daylight Shelf',
    shortName: 'Daylight',
    tagline: 'Warm 90s C64/SNES hardware beige',
    tone: 'light',
    themeColor: '#f6f1e6',
    swatches: ['#ebe4d5', '#fffdf8', '#f77f00'],
  },
  {
    id: 'c64-blue',
    name: 'Commodore 64 BASIC',
    shortName: 'C64 Blue',
    tagline: 'Classic C64 royal cobalt & sky cyan',
    tone: 'dark',
    themeColor: '#171d4d',
    swatches: ['#1d245e', '#273078', '#95b5ff'],
  },
  {
    id: 'synth-twilight',
    name: 'Synthwave Arcade',
    shortName: 'Synthwave',
    tagline: 'Deep twilight plum, magenta & cyan',
    tone: 'dark',
    themeColor: '#19122e',
    swatches: ['#140f24', '#21193b', '#ff3e8a'],
  },
];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return THEMES.some((theme) => theme.id === value);
}

export function getThemeDefinition(id: ThemeId): ThemeDefinition {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export function resolveInitialTheme(input: {
  search: string;
  stored: string | null | undefined;
}): ThemeId {
  const fromQuery = new URLSearchParams(input.search).get('theme');
  if (isThemeId(fromQuery)) return fromQuery;
  if (isThemeId(input.stored)) return input.stored;
  return DEFAULT_THEME_ID;
}

export function loadInitialTheme(): ThemeId {
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  return resolveInitialTheme({ search: window.location.search, stored });
}

export function applyTheme(id: ThemeId, persist = true): void {
  const theme = getThemeDefinition(id);
  document.documentElement.dataset.theme = theme.id;

  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) {
    meta.content = theme.themeColor;
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  }
}
