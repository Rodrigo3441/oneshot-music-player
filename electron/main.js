const path = require('node:path');
const { app, BrowserWindow, ipcMain } = require('electron');


let mainWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 640,
    height: 510,
    minWidth: 640,
    minHeight: 510,
    frame: false,
    // menu: null,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  // Remova a margem padrão
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.insertCSS(`
      body {
        margin: 0;
        padding: 0;
      }
      #custom-title-bar {
        -webkit-app-region: drag;
      }
      #custom-title-bar button {
        -webkit-app-region: no-drag;
      }
    `);
  });

  // Impedir zoom usando as teclas de atalho (Ctrl +, Ctrl -)
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.control && (input.key === '+' || input.key === '-')) {
      event.preventDefault(); // Impedir a ação padrão do zoom
    }
	
	if (input.key === 'F11') {
      event.preventDefault();
    }
  });
  
  

  mainWindow.loadFile(path.join(__dirname, '..', 'index.html'));

  ipcMain.on("window:minimize", () => {
    mainWindow.minimize();
  });

  ipcMain.on("window:close", () => {
    mainWindow.close();
  });
}

app.whenReady().then(() => {
    createMainWindow();
});
