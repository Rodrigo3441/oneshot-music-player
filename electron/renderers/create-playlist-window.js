const path = require('node:path');
const { BrowserWindow } = require('electron');
const { applyWindowTheme } = require('./apply-window-theme');

let createPlaylistWindow;

function openCreatePlaylistWindow(parentWindow = null) {
    if (createPlaylistWindow && !createPlaylistWindow.isDestroyed()) {
        createPlaylistWindow.focus();
        return createPlaylistWindow;
    }

    createPlaylistWindow = new BrowserWindow({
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

    applyWindowTheme(createPlaylistWindow);

    createPlaylistWindow.loadFile(
        path.join(__dirname, '..', '..', 'pages', 'save-playlist', 'save-playlist.html')
    );

    createPlaylistWindow.on('closed', () => {
        createPlaylistWindow = null;
    });

    return createPlaylistWindow;
}

module.exports = { openCreatePlaylistWindow };
