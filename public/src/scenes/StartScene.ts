import { Application, Container, Text, Ticker } from "pixi.js";
import { SceneManager, IScene } from "./SceneManager";
import { Input } from "../core/Input";

export class StartScene implements IScene {
  private app: Application;
  private manager: SceneManager;
  private container: Container;
  private text: Text;
  private loopCallback?: (ticker: Ticker) => void;

  constructor(app: Application, manager: SceneManager) {
    this.app = app;
    this.manager = manager;
    this.container = new Container();

    this.text = new Text("Pixi TypeScript Game\nPress SPACE to start", {
      fontSize: 36,
      fill: 0xffffff,
      align: "center",
    });

    this.text.anchor.set(0.5);
    this.text.x = this.app.renderer.width / 2;
    this.text.y = this.app.renderer.height / 2;

    this.container.addChild(this.text);
  }

  public show(): void {
    Input.init();
    this.app.stage.addChild(this.container);

    this.loopCallback = () => {
      if (Input.isDown(" ")) {
        this.manager.start("game");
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
  }
}

