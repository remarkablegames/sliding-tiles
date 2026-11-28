import { useState } from 'phaser-jsx';

import { configureSound, loadSoundConfig } from '../utils';
import { IconButton } from './IconButton';

export function SoundToggle() {
  const { enabled } = loadSoundConfig();
  const [soundEnabled, setSoundEnabled] = useState(enabled);

  return (
    <IconButton
      x={16}
      y={16}
      originX={0}
      originY={0}
      onClick={() => {
        const next = configureSound({ enabled: !soundEnabled });
        setSoundEnabled(next.enabled);
      }}
    >
      {soundEnabled ? '🔊' : '🔇'}
    </IconButton>
  );
}
