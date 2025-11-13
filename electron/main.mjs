// electron/main.mjs
// Electron main process entry for the desktop build and dev.
// - In dev, loads the Vite dev server URL (set via VITE_DEV_SERVER_URL).
// - In production, loads the built index.html from ./dist with relative assets.

import { app, BrowserWindow } from 'electron';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: '#10131a',
    show: true,
    webPreferences: {
      preload: join(__dirname, 'preload.mjs'),
      contextIsolation: true,
      sandbox: true,
    },
  });

  // Harden window.open
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    // Dev mode: point Electron to the Vite dev server
    win.loadURL(devUrl);
    // Optionally open DevTools in a separate window
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    // Production: load file:// from dist (Vite must be built with --base=./)
    win.loadFile(join(__dirname, '../dist/index.html'));
  }
}

// Recommended on Windows so notifications and taskbar use your app id
app.setAppUserModelId('com.pixislots.app');

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

