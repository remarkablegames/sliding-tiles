import { Text } from 'phaser-jsx';

import { FONT_FAMILY, type Theme } from '../constants';
import { getColors } from '../utils';

interface ThemeToggleProps {
  width: number;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function ThemeToggle({ width, theme, onThemeChange }: ThemeToggleProps) {
  const colors = getColors(theme);

  return (
    <Text
      x={width - 16}
      y={16}
      originX={1}
      originY={0}
      text={theme === 'dark' ? '☀️' : '🌙'}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 20,
        color: colors.TEXT,
      }}
      input={{ useHandCursor: true }}
      onPointerDown={() => {
        const next = theme === 'dark' ? 'light' : 'dark';
        onThemeChange(next);
      }}
    />
  );
}
