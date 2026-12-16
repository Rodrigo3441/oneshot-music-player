const { ipcMain, BrowserWindow } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const { openCreatePlaylistWindow } = require('../renderers/create-playlist-window');

const { getPlaylistsPath } = require('../configuration/playlist-state');

function registerPlaylistIpcHandlers(mainWindow) {
    ipcMain.on('playlist:create-window', (event) => {
        const parentWindow = BrowserWindow.fromWebContents(event.sender);
        openCreatePlaylistWindow(parentWindow);
    });

    ipcMain.on("playlist:submit-name", (event, name) => {
        const childWindow = BrowserWindow.fromWebContents(event.sender);
        const parentWindow = childWindow?.getParentWindow();

        if (parentWindow && !parentWindow.isDestroyed()) {
            parentWindow.webContents.send("playlist:name-received", name);
        }
    });

    ipcMain.handle("playlist:get-path", () => {
        return getPlaylistsPath();
    });

    ipcMain.handle("playlist:save", async (_event, playlistData) => {
        const filePath = path.join(getPlaylistsPath(), `${playlistData.id}.json`);

        const jsonContent = JSON.stringify(playlistData, null, 4);

        await fs.writeFile(filePath, jsonContent, "utf-8");
    });
}

module.exports = { registerPlaylistIpcHandlers };