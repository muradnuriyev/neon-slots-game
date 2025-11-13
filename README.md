Pixi Slot Game (TypeScript + Vite)

Features
- Multiple levels with unique volatility, paytables, and themed characters.
- Scenes: Main Menu, Level Select, Gameplay, Pause, Settings, Credits, Victory, Defeat.
- Clean UI with rounded panels/buttons; all artwork is generated with Pixi Graphics.
- Reels snap perfectly to rows after spins; paylines are evaluated left-to-right.
- Lightweight audio via WebAudio beeps (no external audio assets).

Requirements
- Node.js 18 or newer
- Modern browser with WebGL/WebGPU support

Quick Start
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Open the URL Vite prints (e.g., http://localhost:5173)
- Type check (optional): `npx tsc -p tsconfig.json --noEmit`
- Build for production: `npm run build`
- Preview built output: `npm run preview`

Controls
- Spin: click `Spin`
- Bet: `+ Bet` increases, `- Bet` decreases (clamped per level)
- Pause/Resume: `Pause`
- Menu: `Menu` to go back

Gameplay Loop
- Start in Main Menu and choose Play or Level Select.
- Each level grants starting credits and a target. Reach the target to win.
- Press Spin to play; wins add credits based on paylines and symbol payouts.
- If credits drop below the minimum bet, the level ends in Defeat.

Project Structure
- `index.html` – Loads `src/main.ts`.
- `vite.config.ts` – Vite configuration, with `@` alias to `src` and `publicDir: false`.
- `tsconfig.json` – Strict TypeScript config.
- `src/main.ts` – App bootstrap (Pixi init, assets, scenes, ticker).
- `src/core/`
  - `App.ts` – Pixi Application setup and canvas handling.
  - `Scene.ts` – Base class for scenes (enter/update/exit lifecycle).
  - `SceneManager.ts` – Switches active scenes and forwards updates.
  - `Assets.ts` – Generates textures for UI and symbols at runtime.
  - `Audio.ts` – Minimal beep-based SFX manager with volume toggle.
  - `Store.ts` – Central store for credits, bet, selected level, settings.
  - `Tween.ts` – Tiny tween helper on the Pixi ticker.
- `src/ui/` – Reusable UI components:
  - `Button.ts`, `Panel.ts`, `Label.ts`, `Toggle.ts`, `Slider.ts`.
- `src/scenes/` – Implemented scenes:
  - `MainMenuScene.ts`, `LevelSelectScene.ts`, `GameScene.ts`,
  - `VictoryScene.ts`, `DefeatScene.ts`, `SettingsScene.ts`, `CreditsScene.ts`.
- `src/game/slot/` – Slot logic and widgets:
  - `Symbol.ts`, `Reel.ts`, `SlotMachine.ts`, `Paytable.ts`.
- `src/data/levels.ts` – Level configs (symbols, payouts, goals, theme).
- `src/styles/colors.ts` – Color palette and shared sizes.

Architecture Highlights
- Scene-based architecture for clarity and extensibility.
- Generated textures: symbols and UI do not require external image files.
- Reels: spin distance is rounded to whole-cell multiples; on completion, each reel snaps to the nearest cell to ensure perfect row alignment.

Customization
- Add a new level: edit `src/data/levels.ts` (symbols, payouts, goals, theme).
- Change paylines/payouts: `src/game/slot/Paytable.ts`.
- Replace generated art with sprites: adjust `src/core/Assets.ts` to load images via Pixi Assets.
- Theme/UI: tweak colors in `src/styles/colors.ts` and component styles in `src/ui/*`.

Troubleshooting
- Blank page during dev: ensure you’re using the current Vite URL printed in the terminal (ports can change). Hard-refresh with Ctrl+F5 after config changes.
- No sound: browsers block audio until user interaction; click once to unlock audio.
- Canvas not shown: open DevTools Console for errors; confirm a `<canvas>` exists in the DOM.
- Module 404 to `/src/core/Game.ts`: the project entry is `src/main.ts`. We disabled Vite’s `public` directory (`publicDir: false`) to avoid conflicts.

Deploy
- Static hosting: `npm run build` and upload the `dist` directory to your host (Vercel, Netlify, S3, etc.).
- Sub-path deployments (e.g., `/mygame/`): set `base` in `vite.config.ts` accordingly.

Credits
- Engine: Pixi.js 8
- Tooling: Vite + TypeScript
- Art & SFX: procedural (Pixi Graphics + WebAudio)

