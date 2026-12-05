const { contextBridge, ipcRenderer } = require('electron');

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



