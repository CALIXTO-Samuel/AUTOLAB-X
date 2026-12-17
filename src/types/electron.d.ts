import type { Project } from "../core/model";
declare global {
  interface Window {
    autolab?: {
      listProjects(): Promise<Project[]>;
      createProject(project: Project): Promise<Project>;
      saveProject(project: Project): Promise<Project>;
      deleteProject(id: string): Promise<void>;
    };
  }
}
export {};
