import Phaser from 'phaser';

import { FONT_FAMILY, KEY } from '../constants';
import {
  createSeed,
  getPicsumUrl,
  getPuzzleTextureKey,
  isMobile,
} from '../utils';
import { getColors } from '../utils/theme';

export class Boot extends Phaser.Scene {
  constructor() {
    super(KEY.SCENE.BOOT);
  }

  preload() {
    this.add
      .text(
        this.scale.width / 2,
        this.scale.height / 2,
        '🧩 Loading puzzle...',
        {
          fontFamily: FONT_FAMILY,
          fontSize: 24,
          color: getColors().MUTED,
          padding: { bottom: 4 },
        },
      )
      .setOrigin(0.5);

    const seed = createSeed();
    this.registry.set(KEY.DATA.SEED, seed);
    this.load.image(getPuzzleTextureKey(seed), getPicsumUrl(seed));
  }

  create() {
    this.lockOrientation();
    this.scene.start(KEY.SCENE.GAME);
  }

  private lockOrientation(): void {
    if (isMobile()) {
      void window.screen.orientation.lock('portrait');
    }
  }
}
