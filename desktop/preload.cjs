const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("autolab", {
  listProjects: () => ipcRenderer.invoke("projects:list"),
  createProject: (project) => ipcRenderer.invoke("projects:create", project),
  saveProject: (project) => ipcRenderer.invoke("projects:save", project),
  deleteProject: (id) => ipcRenderer.invoke("projects:delete", id)
});
