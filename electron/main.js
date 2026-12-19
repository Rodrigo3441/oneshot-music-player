const fs = require('node:fs/promises');
const path = require('node:path');
const { app, BrowserWindow, ipcMain } = require('electron');
const { registerSettingsIpcHandlers } = require('./ipcHandlers/settings');
const { registerWindowIpcHandlers } = require('./ipcHandlers/window');
const { registerErrorIpcHandlers } = require('./ipcHandlers/error');
const { registerPlaylistIpcHandlers } = require('./ipcHandlers/playlist');
const { setCurrentThemeIndex } = require('./configuration/theme-state');
const { applyWindowTheme } = require('./renderers/apply-window-theme');

const {
    getConfigPath,
    setConfigPath
} = require('./configuration/config-state');

const { 
    setPlaylistsPath,
    getPlaylistsPath
 } = require('./configuration/playlist-state');

let mainWindow;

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

    applyWindowTheme(mainWindow);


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

    registerSettingsIpcHandlers(mainWindow);
    registerWindowIpcHandlers(mainWindow);
    registerErrorIpcHandlers(mainWindow);
    registerPlaylistIpcHandlers(mainWindow);
}

async function loadConfig() {
    const defaultConfig = {
        themeIndex: 0
    };

    try {
        const configContent = await fs.readFile(getConfigPath(), "utf-8");
        return JSON.parse(configContent);
    } catch {
        await fs.writeFile(
            getConfigPath(),
            JSON.stringify(defaultConfig, null, 4),
            "utf-8"
        );

        return defaultConfig;
    }
}

app.commandLine.appendSwitch('enable-logging');

app.whenReady().then(async () => {
    const userDataPath = app.getPath('userData');

    setPlaylistsPath(path.join(userDataPath, 'playlists'));
    setConfigPath(path.join(userDataPath, 'config.json'));

    const config = await loadConfig();
    setCurrentThemeIndex(config.themeIndex);

    await fs.mkdir(getPlaylistsPath(), { recursive: true });
    console.log("Playlists directory:", getPlaylistsPath());


    createMainWindow();
});
