import { Application, Assets } from "pixi.js";

export class Loader {
  constructor(
    private app: Application,
    private onComplete: () => void
  ) {}

  public async load(): Promise<void> {
    await Assets.load([
      { alias: "player", src: "/assets/player.png" },
      { alias: "enemy", src: "/assets/enemy.png" },
    ]);

    this.onComplete();
  }
}

