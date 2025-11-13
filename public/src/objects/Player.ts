import { Sprite, Texture } from 'pixi.js';
// Use a relative path because the alias '@' maps to the top-level 'src',
// while this file lives under 'public/src'. We import the class (not type)
// so we can refer to its static members via `typeof Input`.
import { Input } from '../core/Input';

export class Player extends Sprite {
  speed = 240; // px/sec

  constructor() {
    // Start with a simple 1x1 pixel texture (tinted)
    super({ texture: Texture.from('pixel') });
    this.anchor.set(0.5);
    this.tint = 0x4cc9f0;
    this.width = 32;
    this.height = 32;
  }

  // Accept the class type (`typeof Input`) because `Input.isDown` is a static method.
  update(input: typeof Input, bounds: { width: number; height: number }, dt: number): void {
    let vx = 0, vy = 0;
    if (input.isDown('ArrowLeft') || input.isDown('a')) vx -= 1;
    if (input.isDown('ArrowRight') || input.isDown('d')) vx += 1;
    if (input.isDown('ArrowUp') || input.isDown('w')) vy -= 1;
    if (input.isDown('ArrowDown') || input.isDown('s')) vy += 1;

    const len = Math.hypot(vx, vy) || 1;
    const x = this.x + (vx / len) * this.speed * (dt / 60);
    const y = this.y + (vy / len) * this.speed * (dt / 60);

    // clamp to bounds
    this.x = Math.max(0, Math.min(bounds.width, x));
    this.y = Math.max(0, Math.min(bounds.height, y));
  }
}

