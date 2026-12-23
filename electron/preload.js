const { contextBridge, ipcRenderer, webUtils } = require('electron');

// Window controls: minimize or close the current application window
contextBridge.exposeInMainWorld("windowControls", {
    minimize: () => ipcRenderer.send("window:minimize"),
    close: () => ipcRenderer.send("window:close")
});

// Error handling: display error dialogs and receive error information
contextBridge.exposeInMainWorld("errorControls", {
    showError: (title, message) => {
        ipcRenderer.send("error:show", { title, message });
    },
    onErrorDisplay: (callback) => {
        ipcRenderer.on("error:display", (_event, error) => {
            callback(error);
        });
    }
});

// Playlist management: access playlist storage, save playlists,
// retrieve file paths and communicate with the playlist creation window
contextBridge.exposeInMainWorld("playlistStorage", {
    getPlaylistsPath: () => ipcRenderer.invoke("playlist:get-path"),
    getFilePath: (file) => webUtils.getPathForFile(file),
    savePlaylist: (playlistData) => ipcRenderer.invoke("playlist:save", playlistData),
    openCreatePlaylistWindow: () => ipcRenderer.send('playlist:create-window'),
    submitPlaylistName: (name) => ipcRenderer.send("playlist:submit-name", name),
    onPlaylistNameReceived: (callback) => {
        ipcRenderer.on("playlist:name-received", (_event, name) => {
            callback(name);
        });
    },
    getSavedPlaylists: () => ipcRenderer.invoke("playlist:get-saved-playlists"),
})

// Settings management: open the settings window, update the selected theme
// and retrieve the currently configured theme index
contextBridge.exposeInMainWorld("settings", {
    showSettings: () => {ipcRenderer.send("settings:show")},
    updateThemeColor: (themeColor, themeIndex) => {ipcRenderer.send("settings:updateThemeColor", themeColor, themeIndex)},
    onThemeColorUpdate: (callback) => {
        ipcRenderer.on("window:updateThemeColor", (_event, themeIndex) => {
            callback(themeIndex);
        });
    },
    getCurrentThemeIndex: () => ipcRenderer.invoke("settings:getCurrentThemeIndex")
})
