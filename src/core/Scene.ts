/**
 * core/Scene.ts
 * Base class for all scenes in the game.
 *
 * Scenes extend Pixi's Container and implement lifecycle hooks that the
 * SceneManager calls when switching scenes.
 */

import { Container } from 'pixi.js';

export type SceneParams = Record<string, unknown> | undefined;

export abstract class Scene extends Container {
  /**
   * Called when the scene becomes the active scene.
   * Use this to create children and start any timers/tickers.
   */
  onEnter(_params?: SceneParams): void {}

  /**
   * Called on each frame with delta time (in seconds).
   * Avoid heavy allocations here; keep updates lightweight.
   */
  update(_dt: number): void {}

  /**
   * Called when the scene is no longer active.
   * Clean up intervals/listeners and remove children you created.
   */
  onExit(): void {}
}

