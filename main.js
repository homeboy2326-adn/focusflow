const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 380,
    height: 660,
    minWidth: 320,
    minHeight: 480,
    frame: false,            // sin marco nativo (usamos nuestra barra)
    alwaysOnTop: true,       // siempre encima al iniciar
    resizable: true,
    skipTaskbar: false,
    backgroundColor: '#1a1a2e',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // Flotar incluso sobre pantallas completas
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setVisibleOnAllWorkspaces(true);

  // Posición inicial: esquina superior derecha
  const { screen } = require('electron');
  const { width } = screen.getPrimaryDisplay().workAreaSize;
  win.setPosition(width - 400, 24);

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// ---- IPC: control de la ventana desde el HTML ----
ipcMain.handle('toggle-pin', () => {
  const next = !win.isAlwaysOnTop();
  win.setAlwaysOnTop(next, 'screen-saver');
  return next;
});
ipcMain.handle('is-pinned', () => win.isAlwaysOnTop());
ipcMain.on('minimize', () => win.minimize());
ipcMain.on('close', () => win.close());
