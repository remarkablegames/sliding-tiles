import type { ColorMap } from '../types';

export const FONT_FAMILY = '"Lucida Grande", Helvetica, Arial, sans-serif';

export const COLOR_DARK: ColorMap = {
  BACKGROUND: '#0b1220',
  BOARD: 0x111827,
  BOARD_BORDER: 0x334155,
  PANEL: 0x1e293b,
  PANEL_BORDER: 0x475569,
  TEXT: '#e2e8f0',
  MUTED: '#94a3b8',
  ACCENT: '#38bdf8',
  BUTTON_BG: '#1e293b',
  BUTTON_ACTIVE_TEXT: '#082f49',
  BUTTON_HOVER_BG: '#334155',
  BUTTON_HOVER_TEXT: '#ffffff',
  OVERLAY: 0x020617,
} as const;

export const COLOR_LIGHT: ColorMap = {
  BACKGROUND: '#f8fafc',
  BOARD: 0xf1f5f9,
  BOARD_BORDER: 0x94a3b8,
  PANEL: 0xffffff,
  PANEL_BORDER: 0xcbd5e1,
  TEXT: '#0f172a',
  MUTED: '#64748b',
  ACCENT: '#0ea5e9',
  BUTTON_BG: '#f1f5f9',
  BUTTON_ACTIVE_TEXT: '#0f172a',
  BUTTON_HOVER_BG: '#e2e8f0',
  BUTTON_HOVER_TEXT: '#0f172a',
  OVERLAY: 0x000000,
} as const;
