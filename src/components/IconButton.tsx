import { Text } from 'phaser-jsx';
import { beep, hover } from 'websfx';

import { FONT_FAMILY } from '../constants';
import { getColors } from '../utils';

interface IconButtonProps {
  children: string;
  onClick: () => void;
  x?: number;
  y?: number;
  originX?: number;
  originY?: number;
}

export function IconButton({
  children,
  onClick,
  x,
  y,
  originX,
  originY,
}: IconButtonProps) {
  const colors = getColors();

  return (
    <Text
      x={x}
      y={y}
      originX={originX}
      originY={originY}
      text={children}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 24,
        color: colors.TEXT,
      }}
      input={{ useHandCursor: true }}
      onPointerOver={() => {
        hover();
      }}
      onPointerDown={onClick}
      onPointerUp={() => {
        beep();
      }}
    />
  );
}
