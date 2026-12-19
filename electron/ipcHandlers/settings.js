const fs = require('node:fs/promises');
const { ipcMain, BrowserWindow } = require('electron');
const { openSettingsWindow } = require('../renderers/settings-window');
const {
    setCurrentThemeColor,
    setCurrentThemeIndex,
    getCurrentThemeIndex
} = require('../configuration/theme-state');

const {
    getConfigPath
} = require('../configuration/config-state');

function registerSettingsIpcHandlers(mainWindow, currentThemeColor) {
    ipcMain.on("settings:show", (event) => {
        const parentWindow = BrowserWindow.fromWebContents(event.sender);
        openSettingsWindow(parentWindow);
    });

    ipcMain.on("settings:updateThemeColor", async (event, themeColor, themeIndex) => {
        setCurrentThemeColor(themeColor);
        setCurrentThemeIndex(themeIndex);

        const configPath = getConfigPath();

        const configContent = await fs.readFile(configPath, "utf-8");
        const config = JSON.parse(configContent); 

        config.themeIndex = themeIndex;

        await fs.writeFile(
            configPath,
            JSON.stringify(config, null, 4),
            "utf-8"
        );

        BrowserWindow.getAllWindows().forEach((window) => {
            window.webContents.send("window:updateThemeColor", themeIndex);
        });
    });

    ipcMain.handle("settings:getCurrentThemeIndex", () => {
        return getCurrentThemeIndex();
    });
}

module.exports = { registerSettingsIpcHandlers };