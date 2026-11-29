import Phaser from 'phaser';
import { render } from 'phaser-jsx';

import { LoadingText } from '../components';
import { KEY } from '../constants';
import {
  createFallbackTexture,
  createSeed,
  getPicsumUrl,
  getPuzzleTextureKey,
  isMobile,
} from '../utils';

export class Boot extends Phaser.Scene {
  constructor() {
    super(KEY.SCENE.BOOT);
  }

  preload() {
    render(
      <LoadingText x={this.scale.width / 2} y={this.scale.height / 2}>
        🧩 Loading puzzle
      </LoadingText>,
      this,
    );

    const seed = createSeed();
    const textureKey = getPuzzleTextureKey(seed);
    this.registry.set(KEY.DATA.SEED, seed);

    if (!navigator.onLine) {
      createFallbackTexture(this, textureKey);
      this.registry.set(KEY.DATA.IS_FALLBACK, true);
    } else {
      this.load.once(Phaser.Loader.Events.FILE_LOAD_ERROR, () => {
        createFallbackTexture(this, textureKey);
        this.registry.set(KEY.DATA.IS_FALLBACK, true);
      });

      this.load.image(textureKey, getPicsumUrl(seed));
    }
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
