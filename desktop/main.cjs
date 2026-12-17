const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
const fs = require("node:fs/promises");

const databasePath = () => path.join(app.getPath("userData"), "autolab-projects.json");
async function readProjects() {
  try {
    const parsed = JSON.parse(await fs.readFile(databasePath(), "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error && error.code === "ENOENT") return [];
    throw error;
  }
}
async function writeProjects(projects) {
  const file = databasePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  const temp = file + ".tmp";
  await fs.writeFile(temp, JSON.stringify(projects, null, 2), "utf8");
  await fs.rename(temp, file);
}
function validateProject(project) {
  if (!project || typeof project.id !== "string" || typeof project.name !== "string" || !project.name.trim() || !project.document || project.document.schemaVersion !== 1 || !Array.isArray(project.document.shapes)) {
    throw new Error("Estrutura de projeto inválida.");
  }
}
function registerProjectHandlers() {
  ipcMain.handle("projects:list", async () => readProjects());
  ipcMain.handle("projects:create", async (_event, project) => {
    validateProject(project);
    const projects = await readProjects();
    if (projects.some(item => item.id === project.id)) throw new Error("Este projeto já existe.");
    await writeProjects([project, ...projects]);
    return project;
  });
  ipcMain.handle("projects:save", async (_event, project) => {
    validateProject(project);
    const projects = await readProjects();
    if (!projects.some(item => item.id === project.id)) throw new Error("Projeto não encontrado.");
    const next = projects.map(item => item.id === project.id ? project : item);
    await writeProjects(next);
    return project;
  });
  ipcMain.handle("projects:delete", async (_event, id) => {
    if (typeof id !== "string") throw new Error("Identificador inválido.");
    await writeProjects((await readProjects()).filter(item => item.id !== id));
  });
}
function createWindow() {
  const win = new BrowserWindow({
    width: 1480, height: 940, minWidth: 1024, minHeight: 680,
    backgroundColor: "#09111b", title: "AUTOLAB X",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true, nodeIntegration: false, sandbox: true
    }
  });
  if (process.env.VITE_DEV_SERVER_URL) win.loadURL(process.env.VITE_DEV_SERVER_URL);
  else win.loadFile(path.join(__dirname, "../dist/index.html"));
}
app.whenReady().then(() => {
  registerProjectHandlers();
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
