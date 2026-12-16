const { ipcMain, BrowserWindow } = require('electron');

function registerWindowIpcHandlers(mainWindow) {
    ipcMain.on("window:minimize", () => {
        mainWindow.minimize();
    });

    ipcMain.on("window:close", (event) => {
        const window = BrowserWindow.fromWebContents(event.sender);

        if (window && !window.isDestroyed()) {
            window.close();
        }
    });
}

module.exports = { registerWindowIpcHandlers }