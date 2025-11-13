/**
 * core/SceneManager.ts
 * Centralized scene switching with simple transitions.
 *
 * For now we manage a single active scene. You can extend this to stacked
 * overlays (e.g., modals) by keeping a stack if needed.
 */

import { Container } from 'pixi.js';
import { App } from './App';
import { Scene, SceneParams } from './Scene';

class SceneManagerClass {
  /** Current active scene container. */
  current?: Scene;

  /** Root container in the stage to which scenes are added. */
  root: Container = new Container();

  /** Initialize and add root container to the stage. */
  init() {
    App.app.stage.addChild(this.root);
  }

  /** Replace the current scene with a new one. */
  set(scene: Scene, params?: SceneParams) {
    // Tear down current scene.
    if (this.current) {
      this.current.onExit();
      this.root.removeChild(this.current);
      this.current.destroy({ children: true });
      this.current = undefined;
    }

    // Add new scene.
    this.current = scene;
    this.root.addChild(scene);
    scene.onEnter(params);
  }

  /** Update the active scene (called from main ticker). */
  update(dt: number) {
    this.current?.update(dt);
  }
}

export const SceneManager = new SceneManagerClass();

