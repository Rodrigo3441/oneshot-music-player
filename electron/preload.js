const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld("windowControls", {
    minimize: () => ipcRenderer.send("window:minimize"),
    close: () => ipcRenderer.send("window:close")
});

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
    }
})


