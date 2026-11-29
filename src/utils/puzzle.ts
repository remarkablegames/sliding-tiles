import Phaser from 'phaser';

import { PUZZLE } from '../constants';
import { isMobile } from './screen';

export function createSeed(): string {
  return Phaser.Utils.String.UUID();
}

export function getPicsumUrl(seed: string): string {
  const size = isMobile()
    ? PUZZLE.IMAGE_SIZE_MOBILE
    : PUZZLE.IMAGE_SIZE_DESKTOP;
  return `https://picsum.photos/seed/${seed}/${String(size)}/${String(size)}`;
}

export function getPuzzleTextureKey(seed: string): string {
  return `puzzle-${seed}`;
}

function getPuzzleSize(): number {
  return isMobile() ? PUZZLE.IMAGE_SIZE_MOBILE : PUZZLE.IMAGE_SIZE_DESKTOP;
}

export function createFallbackTexture(
  scene: Phaser.Scene,
  textureKey: string,
): void {
  const size = getPuzzleSize();
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');

  if (context) {
    context.fillStyle = '#64748b';
    context.fillRect(0, 0, size, size);
  }

  scene.textures.addCanvas(textureKey, canvas);
}
