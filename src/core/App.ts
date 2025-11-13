/**
 * core/App.ts
 * Creates and configures the Pixi Application and handles responsive sizing.
 *
 * The App singleton owns the Pixi Application instance and the root stage.
 * Scenes and UI receive a reference to this application through imports.
 */

import { Application } from 'pixi.js';
import { Colors } from '@/styles/colors';

class AppSingleton {
  /**
   * The Pixi Application that owns the WebGL context and ticker.
   */
  app!: Application;

  /**
   * Create the Pixi Application, attach it to `document.body`, and setup resize.
   */
  async init() {
    // Create the Pixi application with high-DPI support and a default background.
    this.app = new Application();
    await this.app.init({
      background: Colors.background,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoDensity: true,
      resizeTo: window,
    });

    // Add the canvas to the page.
    document.body.style.margin = '0';
    document.body.style.overflow = 'hidden';
    document.body.appendChild(this.app.canvas);

    // Use a static event mode to enable pointer interactions by default.
    this.app.stage.eventMode = 'static';
  }
}

export const App = new AppSingleton();

