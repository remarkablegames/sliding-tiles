import { COLOR_DARK, COLOR_LIGHT } from '../constants';
import type { ColorMap, Theme } from '../types';
import { loadJson, saveJson, STORAGE_KEY } from './storage';

function readStoredTheme(): Theme | null {
  const parsed = loadJson(STORAGE_KEY) as Record<string, unknown> | null;

  if (!parsed) {
    return null;
  }

  const theme = parsed.theme;

  return theme === 'dark' || theme === 'light' ? theme : null;
}

export function loadTheme(): Theme {
  const stored = readStoredTheme();

  return stored ?? getSystemTheme();
}

export function saveTheme(theme: Theme): void {
  const existing =
    (loadJson(STORAGE_KEY) as Record<string, unknown> | null) ?? {};
  saveJson(STORAGE_KEY, { ...existing, theme });
}

export function getSystemTheme(): Theme {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function'
  ) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  return 'dark';
}

export function getColors(theme?: Theme): ColorMap {
  return (theme ?? loadTheme()) === 'light' ? COLOR_LIGHT : COLOR_DARK;
}
