const { contextBridge, ipcRenderer } = require('electron');

// Puente seguro entre la página y el proceso principal de Electron.
contextBridge.exposeInMainWorld('focusflow', {
  togglePin: () => ipcRenderer.invoke('toggle-pin'),
  isPinned: () => ipcRenderer.invoke('is-pinned'),
  minimize: () => ipcRenderer.send('minimize'),
  close: () => ipcRenderer.send('close'),
});
