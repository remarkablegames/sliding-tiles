import Phaser from 'phaser';

import { FONT_FAMILY } from '../constants';

export class Tile extends Phaser.GameObjects.Image {
  readonly value: number;
  private numberText?: Phaser.GameObjects.Text;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string,
    frame: string,
    value: number,
    showNumber = false,
  ) {
    super(scene, x, y, texture, frame);

    this.value = value;
    this.setOrigin(0);

    scene.add.existing(this);

    if (showNumber) {
      this.createNumberText(scene);
    }
  }

  private createNumberText(scene: Phaser.Scene): void {
    this.numberText = scene.add.text(0, 0, String(this.value + 1), {
      fontFamily: FONT_FAMILY,
      color: '#f8fafc',
      stroke: '#0f172a',
      strokeThickness: 4,
      align: 'center',
    });
    this.numberText.setOrigin(0.5);
  }

  layoutNumber(): void {
    if (!this.numberText) {
      return;
    }

    this.numberText.setFontSize(Math.floor(this.displayWidth * 0.5));
    this.updateNumberPosition();
  }

  updateNumberPosition(): void {
    if (this.numberText) {
      this.numberText.setPosition(
        this.x + this.displayWidth / 2,
        this.y + this.displayHeight / 2,
      );
    }
  }

  setNumberVisible(visible: boolean): void {
    if (this.numberText) {
      this.numberText.setVisible(visible);
    }
  }
}
