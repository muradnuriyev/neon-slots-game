/**
 * core/Audio.ts
 * A tiny WebAudio-based beep sound manager with global volume control.
 *
 * We avoid external assets and libraries by synthesizing simple tones.
 * You can replace this with @pixi/sound easily if desired.
 */

class AudioManager {
  private ctx?: AudioContext;
  private _volume = 0.5; // 0..1
  private enabled = true;

  /** Lazily create the AudioContext on first interaction to allow autoplay. */
  private ensureCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.ctx!;
  }

  /** Master volume (0..1). */
  set volume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
  }
  get volume() {
    return this._volume;
  }

  /** Enable or disable all sound effects. */
  setEnabled(on: boolean) {
    this.enabled = on;
  }

  /**
   * Play a short tone using an oscillator.
   * @param frequency Hz
   * @param duration seconds
   * @param type oscillator type
   */
  beep(frequency = 440, duration = 0.1, type: OscillatorType = 'sine') {
    if (!this.enabled || this._volume <= 0) return;
    const ctx = this.ensureCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.value = this._volume * 0.2; // trim loudness
    osc.connect(gain).connect(ctx.destination);
    const now = ctx.currentTime;
    osc.start(now);
    // quick envelope to avoid clicks
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.stop(now + duration + 0.02);
  }
}

export const Audio = new AudioManager();

