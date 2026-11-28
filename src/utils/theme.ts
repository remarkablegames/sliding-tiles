import { COLOR_DARK, COLOR_LIGHT, type ColorMap } from '../constants';
import { STORAGE_KEY } from './storage';

export type Theme = 'dark' | 'light';

function readStoredTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw === null) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed)
    ) {
      const theme = (parsed as Record<string, unknown>).theme;

      return theme === 'dark' || theme === 'light' ? theme : null;
    }
  } catch {
    return null;
  }

  return null;
}

export function loadTheme(): Theme {
  const stored = readStoredTheme();

  return stored ?? getSystemTheme();
}

export function saveTheme(theme: Theme): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let existing: Record<string, unknown> = {};

    if (raw !== null) {
      try {
        const parsed = JSON.parse(raw) as unknown;

        if (
          typeof parsed === 'object' &&
          parsed !== null &&
          !Array.isArray(parsed)
        ) {
          existing = parsed as Record<string, unknown>;
        }
      } catch {
        existing = {};
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...existing, theme }));
  } catch {
    // Storage can be unavailable in private browsing or when the quota is full.
  }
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
