const fs = require('node:fs/promises');
const path = require('node:path');
const { createErrorWindow } = require('./error-window');
const { openCreatePlaylistWindow } = require('./create-playlist-window');
const { app, BrowserWindow, ipcMain } = require('electron');

let mainWindow;

let playlistsPath

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 640,
        height: 530,
        minWidth: 640,
        minHeight: 530,
        frame: false,
        resizable: true,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
        },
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
        createErrorWindow(title, message, mainWindow);
    });

    ipcMain.on('playlist:create-window', (event) => {
        const parentWindow = BrowserWindow.fromWebContents(event.sender);
        openCreatePlaylistWindow(parentWindow);
    });

    ipcMain.handle("playlist:get-path", () => {
        return playlistsPath;
    })

    ipcMain.handle("playlist:save", async (_event, playlistData) => {
        const filePath = path.join(playlistsPath, `${playlistData.id}.json`);

        const jsonContent = JSON.stringify(playlistData, null, 4);

        await fs.writeFile(filePath, jsonContent, "utf-8");
    })

    ipcMain.on("playlist:submit-name", (event, name) => {
        const childWindow = BrowserWindow.fromWebContents(event.sender);
        const parentWindow = childWindow?.getParentWindow();

        if (parentWindow && !parentWindow.isDestroyed()) {
            parentWindow.webContents.send("playlist:name-received", name);
        }
    });
}

app.commandLine.appendSwitch('enable-logging');

app.whenReady().then(async () => {
    const userDataPath = app.getPath('userData');
    playlistsPath = path.join(userDataPath, 'playlists');

    await fs.mkdir(playlistsPath, { recursive: true });
    console.log("Playlists directory:", playlistsPath);


    createMainWindow();
});
