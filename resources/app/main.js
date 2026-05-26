const { app, BrowserWindow, globalShortcut } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 800,
    fullscreen: false,
    fullscreenable: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      devTools: false
    }
  });

globalShortcut.register('F11', () => {
    win.setFullScreen(!win.isFullScreen());
  }),

globalShortcut.register('Escape', () => {
    win.setFullScreen(false);
  })
  

  win.setFullScreenable(true);
  win.removeMenu();

  win.webContents.on('before-input-event', (event, input) => {
    if (
      (input.control &&
        input.shift &&
        input.key.toLowerCase() === 'i') ||
      input.key === 'F12'
    ) {
      event.preventDefault();
    }
  });

  win.loadFile(
    path.join(__dirname, 'gerador_escalas_datas.html')
  );
}

app.whenReady().then(() => {

  createWindow();

globalShortcut.register('F12', () => {
  });
globalShortcut.register('CommandOrControl+Shift+I', () => {});
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});