import { Text, useEffect, useRef, useScene } from 'phaser-jsx';

import { FONT_FAMILY } from '../constants';
import { getColors } from '../utils';

const DOTS_INTERVAL = 250;

interface LoadingTextProps {
  children: string;
  x?: number;
  y?: number;
}

export function LoadingText({ children, x, y }: LoadingTextProps) {
  const scene = useScene();
  const ref = useRef<Phaser.GameObjects.Text>();

  useEffect(() => {
    const event = scene.time.addEvent({
      delay: DOTS_INTERVAL,
      loop: true,
      callback() {
        if (!ref.current) {
          return;
        }
        const ellipsis = ref.current.text.split(children)[1];
        ref.current.text = `${children}${'.'.repeat((ellipsis.length + 1) % 4)}`;
      },
    });

    return () => {
      event.remove();
    };
  }, []);

  return (
    <Text
      x={x}
      y={y}
      text={children}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 24,
        color: getColors().MUTED,
        padding: { bottom: 4 },
      }}
      originX={0.5}
      originY={0.5}
      ref={ref}
    />
  );
}
