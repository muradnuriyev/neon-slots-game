/**
 * main.ts
 * Entry point: initializes Pixi, assets, scene manager, and starts the loop.
 */

import { App } from '@/core/App';
import { prepareAssets } from '@/core/Assets';
import { SceneManager } from '@/core/SceneManager';
import { MainMenuScene } from '@/scenes/MainMenuScene';

async function bootstrap() {
  await App.init();
  await prepareAssets();
  SceneManager.init();
  // Start on main menu
  SceneManager.set(new MainMenuScene());
  // Drive scene updates using the Pixi ticker; dt is in seconds
  App.app.ticker.add((ticker) => {
    const dt = ticker.deltaMS / 1000; // seconds
    SceneManager.update(dt);
  });
}

bootstrap();
