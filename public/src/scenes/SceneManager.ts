import { Application } from "pixi.js";
import { StartScene } from "./StartScene";
import { GameScene } from "./GameScene";
import { GameOverScene } from "./GameOverScene";

export interface IScene {
  show(): void;
  hide(): void;
}

export class SceneManager {
  private app: Application;
  private scenes: Record<string, IScene>;

  constructor(app: Application) {
    this.app = app;

    this.scenes = {
      start: new StartScene(this.app, this),
      game: new GameScene(this.app, this),
      gameover: new GameOverScene(this.app, this),
    };
  }

  public start(name: "start" | "game" | "gameover"): void {
    Object.values(this.scenes).forEach((scene) => scene.hide());
    this.scenes[name].show();
  }
}

