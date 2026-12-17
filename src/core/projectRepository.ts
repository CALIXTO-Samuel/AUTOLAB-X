import type { Project } from "./model";
const STORAGE_KEY = "autolab-x.projects.v1";
function readBrowserProjects(): Project[] {
  try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function writeBrowserProjects(projects: Project[]) { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); }
export const projectRepository = {
  async list(): Promise<Project[]> {
    if (window.autolab) return window.autolab.listProjects();
    return readBrowserProjects();
  },
  async create(project: Project): Promise<Project> {
    if (window.autolab) return window.autolab.createProject(project);
    const all = readBrowserProjects();
    if (all.some(item => item.id === project.id)) throw new Error("Projeto já existe.");
    writeBrowserProjects([project, ...all]);
    return project;
  },
  async save(project: Project): Promise<Project> {
    if (window.autolab) return window.autolab.saveProject(project);
    const all = readBrowserProjects();
    if (!all.some(item => item.id === project.id)) throw new Error("Projeto não encontrado.");
    writeBrowserProjects(all.map(item => item.id === project.id ? project : item));
    return project;
  },
  async remove(id: string): Promise<void> {
    if (window.autolab) return window.autolab.deleteProject(id);
    writeBrowserProjects(readBrowserProjects().filter(item => item.id !== id));
  }
};
