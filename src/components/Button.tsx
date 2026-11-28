import { Text, useState } from 'phaser-jsx';
import { hover } from 'websfx';

import { FONT_FAMILY } from '../constants';
import { getColors } from '../utils';

interface ButtonProps {
  children: string;
  onClick: () => void;
  active?: boolean;
  variant?: 'primary' | 'secondary';
  x?: number;
  y?: number;
  originX?: number;
  originY?: number;
}

export function Button({
  children,
  onClick,
  active = false,
  variant = 'secondary',
  x,
  y,
  originX,
  originY,
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const colors = getColors();

  const isPrimary = active || variant === 'primary';
  const backgroundColor =
    hovered && !isPrimary
      ? colors.BUTTON_HOVER_BG
      : isPrimary
        ? colors.ACCENT
        : colors.BUTTON_BG;
  const color =
    hovered && !isPrimary
      ? colors.BUTTON_HOVER_TEXT
      : isPrimary
        ? colors.BUTTON_ACTIVE_TEXT
        : colors.TEXT;

  return (
    <Text
      x={x}
      y={y}
      text={children}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 18,
        color,
        backgroundColor,
        padding: { x: 14, y: 8 },
      }}
      originX={originX}
      originY={originY}
      input={{ useHandCursor: true }}
      onPointerDown={onClick}
      onPointerOver={() => {
        hover();
        setHovered(true);
      }}
      onPointerOut={() => {
        setHovered(false);
      }}
    />
  );
}
