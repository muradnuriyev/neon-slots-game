/**
 * core/Tween.ts
 * Micro tween helper using the Pixi ticker. Avoids external deps.
 *
 * Example:
 *   Tween.to(sprite, { x: 500 }, 0.5, 'quadOut').then(() => ...)
 */

import { Ticker } from 'pixi.js';

type EasingName = 'linear' | 'quadIn' | 'quadOut' | 'quadInOut' | 'easeOutBack';

const Easings: Record<EasingName, (t: number) => number> = {
  linear: (t) => t,
  quadIn: (t) => t * t,
  quadOut: (t) => t * (2 - t),
  quadInOut: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeOutBack: (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};

export class Tween {
  /**
   * Tween numeric properties of a target over time.
   * Only numeric properties in `to` are changed.
   */
  static to<T extends object>(
    target: T,
    to: Partial<Record<keyof T, number>>,
    duration: number,
    easing: EasingName = 'quadOut'
  ): Promise<void> {
    const from: Record<string, number> = {};
    const keys: string[] = [];
    for (const k in to) {
      const key = k as keyof T;
      const value = (target as any)[key];
      if (typeof value === 'number' && typeof to[key] === 'number') {
        from[k] = value;
        keys.push(k);
      }
    }
    const ease = Easings[easing] ?? Easings.linear;
    let elapsed = 0;
    return new Promise((resolve) => {
      const tick = (ticker: Ticker) => {
        const seconds = ticker.deltaMS / 1000;
        elapsed += seconds;
        const t = Math.min(1, elapsed / duration);
        const e = ease(t);
        for (const k of keys) {
          const start = from[k];
          const end = to[k as keyof T] as number;
          (target as any)[k] = start + (end - start) * e;
        }
        if (t >= 1) {
          Ticker.shared.remove(tick);
          resolve();
        }
      };
      Ticker.shared.add(tick);
    });
  }
}
