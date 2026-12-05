const path = require('node:path');
const { app, BrowserWindow, ipcMain } = require('electron');

let mainWindow;
let errorWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 640,
    height: 530,
    minWidth: 640,
    minHeight: 530,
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

  ipcMain.on("window:close", (event) => {
      const window = BrowserWindow.fromWebContents(event.sender);

      if (window && !window.isDestroyed()) {
          window.close();
      }
  });

  ipcMain.on("error:show", (event, { title, message }) => {
      createErrorWindow(title, message);
  });
}

function createErrorWindow(title, message) {
    if (errorWindow && !errorWindow.isDestroyed()) {
        errorWindow.focus();
        return;
    }

    errorWindow = new BrowserWindow({
        width: 500,
        height: 300,
        minWidth: 500,
        minHeight: 300,
        maxWidth: 500,
        maxHeight: 300,
        parent: mainWindow,
        modal: true,
        frame: false,
        resizable: false,
        webPreferences: {
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    errorWindow.loadFile(
        path.join(__dirname, '..', 'pages', 'error', 'error.html')
    );

    errorWindow.webContents.once('did-finish-load', () => {
        errorWindow.webContents.send('error:display', { title, message });
    });

    errorWindow.on('closed', () => {
        errorWindow = null;
    });    
}

app.whenReady().then(() => {
    createMainWindow();
});
