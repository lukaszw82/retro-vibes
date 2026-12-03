import { describe, expect, it } from 'vitest';
import {
  DEFAULT_THEME_ID,
  THEMES,
  getThemeDefinition,
  isThemeId,
  resolveInitialTheme,
} from './themes';

describe('themes', () => {
  it('exposes Daylight Shelf as default plus C64 BASIC and Synthwave Arcade', () => {
    expect(DEFAULT_THEME_ID).toBe('daylight-shelf');
    expect(THEMES.map((t) => t.id)).toEqual(['daylight-shelf', 'c64-blue', 'synth-twilight']);
  });

  it('validates theme IDs strictly', () => {
    expect(isThemeId('daylight-shelf')).toBe(true);
    expect(isThemeId('c64-blue')).toBe(true);
    expect(isThemeId('synth-twilight')).toBe(true);
    expect(isThemeId('midnight-crt')).toBe(false);
    expect(isThemeId('')).toBe(false);
    expect(isThemeId(null)).toBe(false);
  });

  it('resolves initial theme from URL query param, then stored preference, then default', () => {
    expect(resolveInitialTheme({ search: '?theme=c64-blue', stored: 'synth-twilight' })).toBe(
      'c64-blue'
    );
    expect(resolveInitialTheme({ search: '?theme=unknown', stored: 'synth-twilight' })).toBe(
      'synth-twilight'
    );
    expect(resolveInitialTheme({ search: '', stored: 'c64-blue' })).toBe('c64-blue');
    expect(resolveInitialTheme({ search: '', stored: 'not-a-theme' })).toBe('daylight-shelf');
    expect(resolveInitialTheme({ search: '', stored: null })).toBe('daylight-shelf');
  });

  it('returns theme definition with swatches and themeColor metadata', () => {
    const c64 = getThemeDefinition('c64-blue');
    expect(c64.name).toBe('Commodore 64 BASIC');
    expect(c64.swatches).toHaveLength(3);
    expect(c64.themeColor).toMatch(/^#[0-9a-f]{6}$/i);
  });
});
