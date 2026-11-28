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
