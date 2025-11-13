/**
 * core/Store.ts
 * Central state store for the game. Keeps track of credits, bet, selected
 * level, user settings, etc. This is a tiny reactive store without libs.
 */

export type Settings = {
  sfx: boolean;
  music: boolean; // reserved if you plug in BGM
  spinSpeed: number; // 0.5..2.0 multiplier
};

export type GameState = {
  credits: number;
  bet: number;
  selectedLevelIndex: number;
  settings: Settings;
};

type Listener = (state: Readonly<GameState>) => void;

class StoreClass {
  private state: GameState = {
    credits: 1000,
    bet: 10,
    selectedLevelIndex: 0,
    settings: {
      sfx: true,
      music: false,
      spinSpeed: 1.0,
    },
  };

  private listeners = new Set<Listener>();

  /** Subscribe to state changes. Returns an unsubscribe function. */
  subscribe(listener: Listener) {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  /** Get a snapshot of the current state. */
  get(): Readonly<GameState> {
    return this.state;
  }

  /** Update the state and notify listeners. */
  update(mutator: (draft: GameState) => void) {
    const draft: GameState = JSON.parse(JSON.stringify(this.state));
    mutator(draft);
    this.state = draft;
    for (const l of this.listeners) l(this.state);
  }
}

export const Store = new StoreClass();

