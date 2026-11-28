import { type Theme } from '../constants';
import { IconButton } from './IconButton';

interface ThemeToggleProps {
  width: number;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

export function ThemeToggle({ width, theme, onThemeChange }: ThemeToggleProps) {
  return (
    <IconButton
      x={width - 16}
      y={16}
      originX={1}
      originY={0}
      onClick={() => {
        const next = theme === 'dark' ? 'light' : 'dark';
        onThemeChange(next);
      }}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </IconButton>
  );
}
