import { Container, Graphics } from 'pixi.js';

// Simple fallback explosion effect using vector graphics
export class Explosion extends Container {
  private g: Graphics;
  private life = 0.4; // seconds
  private age = 0;

  constructor(x: number, y: number, color = 0xffcc00) {
    super();
    this.g = new Graphics();
    this.addChild(this.g);
    this.position.set(x, y);
    this.renderStep(0, color);
  }

  private renderStep(t: number, color: number): void {
    const r = 10 + 50 * t;
    const a = 1 - t;
    this.g.clear();
    this.g.circle(0, 0, r).fill({ color, alpha: a });
  }

  update(dt: number): boolean {
    this.age += dt / 60;
    const t = Math.min(1, this.age / this.life);
    this.renderStep(t, 0xffcc00);
    this.scale.set(1 + t);
    this.alpha = 1 - t;
    return this.age >= this.life;
  }
}

