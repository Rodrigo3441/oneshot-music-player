const path = require('node:path');
const { BrowserWindow } = require('electron');
const { applyWindowTheme } = require('./apply-window-theme');

let settingsWindow;

function openSettingsWindow(parentWindow = null) {
    if (settingsWindow && !settingsWindow.isDestroyed()) {
        settingsWindow.focus();
        return settingsWindow;
    }

    settingsWindow = new BrowserWindow({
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

    applyWindowTheme(settingsWindow);

    settingsWindow.loadFile(
        path.join(__dirname, '..', '..', 'pages', 'settings', 'settings.html')
    );

    settingsWindow.on('closed', () => {
        settingsWindow = null;
    });

    return settingsWindow;
}

module.exports = { openSettingsWindow };
