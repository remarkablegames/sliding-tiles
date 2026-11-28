import { DIFFICULTIES } from '../constants';
import type { Difficulty } from '../types';

export const STORAGE_KEY = 'org.remarkablegames.sliding-tiles';

export interface BestScore {
  time: number;
  moves: number;
}

export type BestScores = Partial<Record<Difficulty, BestScore>>;

export function loadJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);

    if (raw === null) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed)
    ) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

export function saveJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing or when the quota is full.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isDifficulty(value: number): value is Difficulty {
  return DIFFICULTIES.some((difficulty) => difficulty === value);
}

function isNonNegativeInteger(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    Number.isInteger(value) &&
    value >= 0
  );
}

function isBestScore(value: unknown): value is BestScore {
  if (!isRecord(value)) {
    return false;
  }

  return isNonNegativeInteger(value.time) && isNonNegativeInteger(value.moves);
}

export function loadBestScores(): BestScores {
  const parsed = loadJson(STORAGE_KEY) as Record<string, unknown> | null;

  if (!parsed) {
    return {};
  }

  const scores: BestScores = {};

  for (const [key, value] of Object.entries(parsed)) {
    const size = Number(key);

    if (!isDifficulty(size) || !isBestScore(value)) {
      continue;
    }

    scores[size] = value;
  }

  return scores;
}

export function saveBestScores(scores: BestScores): void {
  const existing =
    (loadJson(STORAGE_KEY) as Record<string, unknown> | null) ?? {};
  saveJson(STORAGE_KEY, { ...existing, ...scores });
}

export function isBetterScore(
  next: BestScore,
  current: BestScore | null,
): boolean {
  if (current === null) {
    return true;
  }

  return (
    next.time < current.time ||
    (next.time === current.time && next.moves < current.moves)
  );
}
