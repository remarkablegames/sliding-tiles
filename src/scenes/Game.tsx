import Phaser from 'phaser';
import { Fragment, render, useState } from 'phaser-jsx';
import { click, open, select, success } from 'websfx';

import {
  Hud,
  type HudHandle,
  SoundToggle,
  ThemeToggle,
  WinOverlay,
  type WinOverlayHandle,
} from '../components';
import { DEFAULT_DIFFICULTY, KEY, LAYOUT } from '../constants';
import { PuzzleBoard } from '../gameobjects';
import type { Difficulty, Theme } from '../types';
import {
  type BestScore,
  type BestScores,
  configureSound,
  createFallbackTexture,
  createSeed,
  getColors,
  getPicsumUrl,
  getPuzzleTextureKey,
  isBetterScore,
  loadBestScores,
  loadSoundConfig,
  loadTheme,
  saveBestScores,
  saveTheme,
  searchParams,
} from '../utils';

function GameUI({
  theme,
  onThemeChange,
  onHudReady,
  onOverlayReady,
  onNewGame,
  onNewImage,
  onSelectDifficulty,
  onHint,
  onPlayAgain,
  width,
  boardX,
  boardY,
  boardSize,
  height,
}: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onHudReady: (handle: HudHandle) => void;
  onOverlayReady: (handle: WinOverlayHandle) => void;
  onNewGame: () => void;
  onNewImage: () => void;
  onSelectDifficulty: (size: Difficulty) => void;
  onHint: () => void;
  onPlayAgain: () => void;
  width: number;
  boardX: number;
  boardY: number;
  boardSize: number;
  height: number;
}) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(theme);

  const handleThemeChange = (next: Theme): void => {
    saveTheme(next);
    setCurrentTheme(next);
    onThemeChange(next);
  };

  return (
    <Fragment>
      <Hud
        onReady={onHudReady}
        onNewGame={onNewGame}
        onNewImage={onNewImage}
        onSelectDifficulty={onSelectDifficulty}
        onHint={onHint}
        width={width}
        boardX={boardX}
        boardY={boardY}
        boardSize={boardSize}
      />

      <SoundToggle />

      <ThemeToggle
        width={width}
        theme={currentTheme}
        onThemeChange={handleThemeChange}
      />

      <WinOverlay
        onReady={onOverlayReady}
        onPlayAgain={onPlayAgain}
        onNewImage={onNewImage}
        width={width}
        height={height}
      />
    </Fragment>
  );
}

export class Game extends Phaser.Scene {
  private board?: PuzzleBoard;
  private hud!: HudHandle;
  private overlay!: WinOverlayHandle;
  private timerEvent?: Phaser.Time.TimerEvent;
  private bestScores: BestScores = {};
  private difficulty: Difficulty = DEFAULT_DIFFICULTY;
  private moves = 0;
  private startedAt: number | null = null;
  private seed = '';
  private textureKey = '';
  private theme: Theme = 'dark';
  private isFallback = false;
  private loading = false;

  constructor() {
    super(KEY.SCENE.GAME);
  }

  create() {
    configureSound(loadSoundConfig());

    this.bestScores = loadBestScores();
    this.difficulty = DEFAULT_DIFFICULTY;
    this.moves = 0;
    this.startedAt = null;
    this.loading = false;

    const storedSeed = this.registry.get(KEY.DATA.SEED) as unknown;

    this.seed =
      typeof storedSeed === 'string' && storedSeed.length > 0
        ? storedSeed
        : createSeed();
    this.textureKey = getPuzzleTextureKey(this.seed);
    this.isFallback = this.registry.get(KEY.DATA.IS_FALLBACK) === true;

    const theme = loadTheme();
    this.theme = theme;
    this.applyTheme(theme);

    render(
      <GameUI
        theme={theme}
        onThemeChange={this.handleThemeChange}
        onHudReady={(handle) => {
          this.hud = handle;
        }}
        onOverlayReady={(handle) => {
          this.overlay = handle;
        }}
        onNewGame={() => {
          this.startNewGame();
        }}
        onNewImage={() => {
          this.loadNewImage();
        }}
        onSelectDifficulty={(size) => {
          this.changeDifficulty(size);
        }}
        onHint={() => {
          click();
          this.board?.toggleHint();
        }}
        onPlayAgain={() => {
          this.startNewGame();
        }}
        width={this.scale.width}
        boardX={LAYOUT.BOARD.X}
        boardY={LAYOUT.BOARD.Y}
        boardSize={LAYOUT.BOARD.SIZE}
        height={this.scale.height}
      />,
      this,
    );

    this.hud.setDifficulty(this.difficulty);
    this.hud.setBest(this.bestScores[this.difficulty] ?? null);

    this.timerEvent = this.time.addEvent({
      delay: 1000,
      loop: true,
      paused: true,
      callback: () => {
        this.updateTimer();
      },
    });

    if (this.textures.exists(this.textureKey)) {
      this.createBoard();
    } else {
      this.hud.setStatus("⚠️ Couldn't load a puzzle. Try again.");
    }

    if (searchParams.has('win')) {
      this.overlay.show({
        moves: 10,
        elapsed: 42,
        best: null,
        isNewBest: false,
      });
    }
  }

  private applyTheme(theme: Theme): void {
    const colors = getColors(theme);

    document.body.style.backgroundColor = colors.BACKGROUND;
    this.cameras.main.setBackgroundColor(colors.BACKGROUND);
  }

  private handleThemeChange = (next: Theme): void => {
    this.theme = next;
    this.applyTheme(next);
    this.board?.applyTheme(next);
  };

  private createBoard(): void {
    this.board?.destroy();
    this.board = undefined;
    this.resetRun();

    this.board = new PuzzleBoard(
      this,
      this.difficulty,
      this.textureKey,
      this.handleMove,
      this.handleSolve,
      this.theme,
      this.isFallback,
    );

    this.hud.setStatus('');
    this.hud.setDifficulty(this.difficulty);
    this.hud.setBest(this.bestScores[this.difficulty] ?? null);
  }

  private resetRun(): void {
    this.moves = 0;
    this.startedAt = null;

    if (this.timerEvent) {
      this.timerEvent.paused = true;
    }

    this.hud.setMoves(0);
    this.hud.setElapsed(0);
    this.overlay.hide();
  }

  private handleMove = (): void => {
    select();
    this.moves += 1;
    this.hud.setMoves(this.moves);

    if (this.startedAt === null) {
      this.startedAt = this.time.now;

      if (this.timerEvent) {
        this.timerEvent.paused = false;
      }
    }
  };

  private updateTimer(): void {
    if (this.startedAt === null) {
      return;
    }

    this.hud.setElapsed(this.getElapsedSeconds());
  }

  private getElapsedSeconds(): number {
    if (this.startedAt === null) {
      return 0;
    }

    return Math.floor((this.time.now - this.startedAt) / 1000);
  }

  private handleSolve = (): void => {
    success();
    const elapsed = this.getElapsedSeconds();

    if (this.timerEvent) {
      this.timerEvent.paused = true;
    }

    this.hud.setElapsed(elapsed);

    const previousBest = this.bestScores[this.difficulty] ?? null;
    const score: BestScore = { time: elapsed, moves: this.moves };
    const isNewBest = isBetterScore(score, previousBest);
    let best = previousBest;

    if (isNewBest) {
      best = score;
      this.bestScores = { ...this.bestScores, [this.difficulty]: score };
      saveBestScores(this.bestScores);
      this.hud.setBest(score);
    }

    this.overlay.show({
      moves: this.moves,
      elapsed,
      best,
      isNewBest,
    });
  };

  private startNewGame(): void {
    if (this.loading) {
      return;
    }

    if (!this.textures.exists(this.textureKey)) {
      createFallbackTexture(this, this.textureKey);
      this.isFallback = true;
      this.registry.set(KEY.DATA.IS_FALLBACK, true);
    }

    this.hud.setStatus('');
    open();
    this.resetRun();

    if (this.board) {
      this.board.reset();
    } else {
      this.createBoard();
    }
  }

  private changeDifficulty(size: Difficulty): void {
    if (this.loading || size === this.difficulty) {
      return;
    }

    this.difficulty = size;
    select();
    this.hud.setDifficulty(size);
    this.hud.setBest(this.bestScores[size] ?? null);

    if (!this.textures.exists(this.textureKey)) {
      createFallbackTexture(this, this.textureKey);
      this.isFallback = true;
      this.registry.set(KEY.DATA.IS_FALLBACK, true);
    }

    this.createBoard();
  }

  private finalizeNewImage(
    seed: string,
    textureKey: string,
    previousTextureKey: string,
  ): void {
    this.loading = false;
    this.seed = seed;
    this.textureKey = textureKey;
    this.registry.set(KEY.DATA.SEED, seed);
    this.registry.set(KEY.DATA.IS_FALLBACK, this.isFallback);

    this.board?.destroy();
    this.board = undefined;

    if (
      this.textures.exists(previousTextureKey) &&
      previousTextureKey !== textureKey
    ) {
      this.textures.remove(previousTextureKey);
    }

    this.createBoard();
  }

  private loadNewImage(): void {
    if (this.loading) {
      return;
    }

    this.loading = true;
    open();
    this.overlay.hide();
    this.board?.setLocked(true);
    this.hud.setStatus('🧩 Loading a new puzzle...');

    const wasTimerRunning = this.timerEvent?.paused === false;
    const pausedAt = this.time.now;

    if (this.timerEvent) {
      this.timerEvent.paused = true;
    }

    const seed = createSeed();
    const textureKey = getPuzzleTextureKey(seed);
    const previousTextureKey = this.textureKey;

    const resumeTimer = (): void => {
      if (wasTimerRunning && this.startedAt !== null) {
        this.startedAt += this.time.now - pausedAt;

        if (this.timerEvent) {
          this.timerEvent.paused = false;
        }
      }
    };

    const finalize = (fallback: boolean): void => {
      this.isFallback = fallback;
      resumeTimer();
      this.finalizeNewImage(seed, textureKey, previousTextureKey);
    };

    if (!navigator.onLine) {
      createFallbackTexture(this, textureKey);
      finalize(true);
      return;
    }

    this.load.once(Phaser.Loader.Events.COMPLETE, () => {
      this.loading = false;

      if (!this.textures.exists(textureKey)) {
        createFallbackTexture(this, textureKey);
        finalize(true);
        return;
      }

      finalize(false);
    });

    this.load.once(Phaser.Loader.Events.FILE_LOAD_ERROR, () => {
      createFallbackTexture(this, textureKey);
      finalize(true);
    });

    this.load.image(textureKey, getPicsumUrl(seed));
    this.load.start();
  }
}
