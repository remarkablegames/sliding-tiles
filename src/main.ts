import Phaser from 'phaser';

import { LAYOUT } from './constants';
import * as scenes from './scenes';
import { getColors, loadTheme } from './utils/theme';

const theme = loadTheme();
const colors = getColors(theme);

document.body.style.backgroundColor = colors.BACKGROUND;

new Phaser.Game({
  width: LAYOUT.WIDTH,
  height: LAYOUT.HEIGHT,
  title: 'Sliding Tiles',
  url: import.meta.env.VITE_APP_HOMEPAGE,
  version: import.meta.env.VITE_APP_VERSION,
  scene: [
    scenes.Boot,
    ...Object.values(scenes).filter((scene) => scene !== scenes.Boot),
  ],
  disableContextMenu: import.meta.env.PROD,
  backgroundColor: colors.BACKGROUND,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
  },
});
