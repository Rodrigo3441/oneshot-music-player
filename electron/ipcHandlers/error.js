const { ipcMain, BrowserWindow } = require('electron');
const { createErrorWindow } = require('../renderers/error-window');

function registerErrorIpcHandlers(mainWindow) {
    ipcMain.on("error:show", (event, { title, message }) => {
        createErrorWindow(title, message, mainWindow);
    });
}

module.exports = { registerErrorIpcHandlers }