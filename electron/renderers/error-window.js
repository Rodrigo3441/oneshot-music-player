const path = require('node:path');
const { BrowserWindow } = require('electron');
const { applyWindowTheme } = require('./apply-window-theme');

let errorWindow;

function createErrorWindow(title, message, parentWindow = null) {
    if (errorWindow && !errorWindow.isDestroyed()) {
        errorWindow.focus();
        return errorWindow;
    }

    errorWindow = new BrowserWindow({
        width: 500,
        height: 300,
        minWidth: 500,
        minHeight: 300,
        maxWidth: 500,
        maxHeight: 300,
        parent: parentWindow || null,
        modal: true,
        frame: false,
        resizable: false,
        webPreferences: {
            contextIsolation: true,
            preload: path.join(__dirname, '..', 'preload.js')
        }
    });

    applyWindowTheme(errorWindow);

    errorWindow.loadFile(
        path.join(__dirname, '..', '..', 'pages', 'error', 'error.html')
    );

    errorWindow.webContents.once('did-finish-load', () => {
        errorWindow.webContents.send('error:display', { title, message });
    });

    errorWindow.on('closed', () => {
        errorWindow = null;
    });  

    return errorWindow;
}

module.exports = { createErrorWindow };