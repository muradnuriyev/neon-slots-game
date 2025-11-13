import { Application } from "pixi.js";
import { Loader } from "./Loader";
import { SceneManager } from "../scenes/SceneManager";

export interface GameConfig {
  width: number;
  height: number;
  background: string;
}

export class Game {
  public app: Application;
  private sceneManager!: SceneManager;

  constructor(config: GameConfig) {
    // Note: This uses the simple constructor form for clarity in the demo.
    // If you are on Pixi v8, you can also do: const app = new Application(); await app.init({ ... })
    this.app = new Application({
      width: config.width as any,
      height: config.height as any,
      background: config.background as any,
    } as any);

    document.body.appendChild(this.app.view as HTMLCanvasElement);

    const loader = new Loader(this.app, () => {
      this.sceneManager = new SceneManager(this.app);
      this.sceneManager.start("start");
    });

    loader.load();
  }
}

