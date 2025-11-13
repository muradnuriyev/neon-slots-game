/**
 * styles/colors.ts
 * Central color palette and shared style constants for the game.
 *
 * Keeping these in one place makes it easy to theme levels and UI.
 */

export const Colors = {
  // Core brand colors
  background: 0x10131a, // dark blue/black background
  surface: 0x1a1f2b, // surface panel color
  primary: 0x6acbff, // primary brand accent
  secondary: 0xffc857, // secondary accent
  success: 0x2dcc70, // success (wins)
  danger: 0xff5c5c, // defeat
  warning: 0xffa63d, // warnings
  info: 0x57d8ff, // info highlights

  // Text colors
  text: 0xffffff,
  textDim: 0xb0b9c6,

  // UI states
  buttonIdle: 0x2a3345,
  buttonHover: 0x36425a,
  buttonActive: 0x445274,
  buttonText: 0xffffff,
  panelBorder: 0x2e3647,
};

/**
 * Sizes used across the UI — helpful if we want to scale the game style later.
 */
export const Sizes = {
  padding: 12,
  radius: 12,
  buttonHeight: 48,
  panelPadding: 16,
};

