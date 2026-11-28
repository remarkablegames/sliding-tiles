import type { Difficulty } from '../types';

export const DIFFICULTIES = [3, 4, 5] as const;

export const DEFAULT_DIFFICULTY: Difficulty = 3;

export const PUZZLE = {
  IMAGE_SIZE_DESKTOP: 1024,
  IMAGE_SIZE_MOBILE: 512,
  GAP: 4,
  TWEEN_DURATION: 120, // ms
  SHUFFLE_MOVES_PER_CELL: 50,
} as const;

export const HINT = {
  ALPHA: 0.92,
  FADE_DURATION: 180, // ms
} as const;

export const LAYOUT = {
  // 9:16
  WIDTH: 540,
  HEIGHT: 960,

  BOARD: {
    X: 30,
    Y: 240,
    SIZE: 480,
  },

  HUD: {
    PADDING: 24,
  },
} as const;
