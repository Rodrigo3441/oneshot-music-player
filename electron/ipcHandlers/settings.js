const { ipcMain, BrowserWindow } = require('electron');
const { openSettingsWindow } = require('../renderers/settings-window');
const {
    setCurrentThemeColor,
    getCurrentThemeColor,
    setCurrentThemeIndex,
    getCurrentThemeIndex
} = require('../configuration/theme-state');

function registerSettingsIpcHandlers(mainWindow, currentThemeColor) {
    ipcMain.on("settings:show", (event) => {
        const parentWindow = BrowserWindow.fromWebContents(event.sender);
        openSettingsWindow(parentWindow);
    });

    ipcMain.on("settings:updateThemeColor", (event, themeColor, themeIndex) => {
        setCurrentThemeColor(themeColor);
        setCurrentThemeIndex(themeIndex);

        BrowserWindow.getAllWindows().forEach((window) => {
            window.webContents.send("window:updateThemeColor", themeColor);
        });
    });

    ipcMain.handle("settings:getCurrentThemeIndex", () => {
        return getCurrentThemeIndex();
    });
}

module.exports = { registerSettingsIpcHandlers };