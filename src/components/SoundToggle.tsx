import { Text, useState } from 'phaser-jsx';

import { FONT_FAMILY } from '../constants';
import { configureSound, getColors, loadSoundConfig } from '../utils';

export function SoundToggle() {
  const { enabled } = loadSoundConfig();
  const [soundEnabled, setSoundEnabled] = useState(enabled);
  const colors = getColors();

  return (
    <Text
      x={16}
      y={16}
      originX={0}
      originY={0}
      text={soundEnabled ? '🔊' : '🔇'}
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 20,
        color: colors.TEXT,
      }}
      input={{ useHandCursor: true }}
      onPointerDown={() => {
        const next = configureSound({ enabled: !soundEnabled });
        setSoundEnabled(next.enabled);
      }}
    />
  );
}
