import { Application, Container, Text, Ticker, Sprite } from "pixi.js";
import { SceneManager, IScene } from "./SceneManager";
import { Player } from "../objects/Player";
import { Enemy } from "../objects/Enemy";
import { Input } from "../core/Input";

export class GameScene implements IScene {
  private app: Application;
  private manager: SceneManager;
  private container: Container;

  private player!: Player;
  private enemies: Enemy[] = [];

  private lives = 3;
  private score = 0;

  private hudText: Text;
  private loopCallback?: (ticker: Ticker) => void;

  constructor(app: Application, manager: SceneManager) {
    this.app = app;
    this.manager = manager;
    this.container = new Container();

    this.hudText = new Text("", {
      fontSize: 20,
      fill: 0xffffff,
    });
    this.hudText.x = 10;
    this.hudText.y = 10;
    this.container.addChild(this.hudText);
  }

  public show(): void {
    this.app.stage.addChild(this.container);

    this.lives = 3;
    this.score = 0;

    // Create player centered
    this.player = new Player();
    this.player.x = this.app.renderer.width / 2;
    this.player.y = this.app.renderer.height / 2;
    this.container.addChild(this.player);

    // Spawn enemies
    this.enemies = [];
    for (let i = 0; i < 5; i++) {
      const enemy = new Enemy();
      enemy.reset(this.app.renderer.width);
      this.enemies.push(enemy);
      this.container.addChild(enemy);
    }

    this.updateHud();

    this.loopCallback = (ticker: Ticker) => {
      const delta = ticker.deltaTime;
      // Update player using static Input and bounds
      this.player.update(Input, { width: this.app.renderer.width, height: this.app.renderer.height }, delta);
      this.enemies.forEach((e) => e.update(delta));

      for (const enemy of this.enemies) {
        if (this.checkCollision(this.player, enemy)) {
          this.lives--;
          this.score += 10;
          this.updateHud();
          enemy.reset(this.app.renderer.width);
          if (this.lives <= 0) {
            this.manager.start("gameover");
          }
        }
      }
    };

    this.app.ticker.add(this.loopCallback);
  }

  public hide(): void {
    if (this.loopCallback) {
      this.app.ticker.remove(this.loopCallback);
      this.loopCallback = undefined;
    }

    if (this.container.parent) {
      this.app.stage.removeChild(this.container);
    }

    this.container.removeChildren();
    this.container.addChild(this.hudText);
  }

  private updateHud(): void {
    this.hudText.text = `Lives: ${this.lives}  |  Score: ${this.score}`;
  }

  // Both Player and Enemy extend Sprite, so typing to Sprite is sufficient.
  private checkCollision(a: Sprite, b: Sprite): boolean {
    const A = (a as any).getBounds();
    const B = (b as any).getBounds();
    return (
      A.x < B.x + B.width &&
      A.x + A.width > B.x &&
      A.y < B.y + B.height &&
      A.y + A.height > B.y
    );
  }
}

