export class Input {
  private static keys: Record<string, boolean> = {};
  private static initialized = false;

  public static init(): void {
    if (Input.initialized) return;
    Input.initialized = true;

    window.addEventListener("keydown", (e: KeyboardEvent) => {
      Input.keys[e.key] = true;
    });

    window.addEventListener("keyup", (e: KeyboardEvent) => {
      Input.keys[e.key] = false;
    });
  }

  public static isDown(key: string): boolean {
    return !!Input.keys[key];
  }
}

