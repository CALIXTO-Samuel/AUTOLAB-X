import { useMemo, useState } from "react";
import {
  Activity, Archive, Box, CarFront, ChevronDown, CircleHelp, Cpu,
  FilePlus2, FolderOpen, Gauge, Layers3, LayoutDashboard, Menu,
  PanelLeftClose, Plus, Search, Settings2, Shapes, ShieldCheck,
  SlidersHorizontal, Sparkles, Wrench, X
} from "lucide-react";

type Module = { id: string; label: string; icon: typeof Box; group: string; status: string };
type Project = { id: string; name: string; kind: string; updated: string };

const modules: Module[] = [
  { id: "dashboard", label: "Visão geral", icon: LayoutDashboard, group: "AMBIENTE", status: "Disponível" },
  { id: "vehicle", label: "Vehicle Builder", icon: CarFront, group: "CRIAÇÃO", status: "Em desenvolvimento" },
  { id: "body", label: "Body Designer", icon: Shapes, group: "CRIAÇÃO", status: "Em desenvolvimento" },
  { id: "catalog", label: "Component Catalog", icon: Archive, group: "BIBLIOTECA", status: "Em desenvolvimento" },
  { id: "assembly", label: "Assembly Studio", icon: Layers3, group: "BIBLIOTECA", status: "Planejado" },
  { id: "invention", label: "Invention Studio", icon: Cpu, group: "CRIAÇÃO", status: "Planejado" },
  { id: "cad", label: "CAD Workspace", icon: Box, group: "FERRAMENTAS", status: "Fundação inicial" },
  { id: "simulation", label: "Simulation Lab", icon: Activity, group: "ANÁLISE", status: "Planejado" },
  { id: "racing", label: "Simulation Auto Lab", icon: Gauge, group: "ANÁLISE", status: "Planejado" },
  { id: "drawings", label: "Technical Drawing", icon: FilePlus2, group: "DOCUMENTAÇÃO", status: "Planejado" },
];

const starterProjects: Project[] = [
  { id: "p1", name: "Meu primeiro projeto", kind: "Projeto de engenharia", updated: "Projeto de exemplo" },
];

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [projects, setProjects] = useState<Project[]>(() => {
    try { return JSON.parse(localStorage.getItem("autolab-projects") || "[]"); }
    catch { return []; }
  });
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectKind, setProjectKind] = useState("Veículo");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const current = modules.find(m => m.id === active) ?? modules[0];
  const filtered = useMemo(() => modules.filter(m => m.label.toLowerCase().includes(query.toLowerCase())), [query]);

  function createProject() {
    const name = projectName.trim();
    if (!name) return;
    const item = { id: crypto.randomUUID(), name, kind: projectKind, updated: "Criado agora" };
    const next = [item, ...projects];
    setProjects(next);
    localStorage.setItem("autolab-projects", JSON.stringify(next));
    setSelectedProject(item.id);
    setProjectName("");
    setShowCreate(false);
    setActive("cad");
  }

  function openModule(id: string) {
    setActive(id);
    setQuery("");
  }

  return <div className="app-shell">
    <aside className={sidebarOpen ? "sidebar" : "sidebar collapsed"}>
      <div className="brand">
        <div className="brand-mark"><span>A</span><i /></div>
        {sidebarOpen && <div><strong>AUTOLAB <b>X</b></strong><small>ENGINEERING ENVIRONMENT</small></div>}
        <button className="icon-button collapse" onClick={() => setSidebarOpen(!sidebarOpen)} title="Recolher menu"><PanelLeftClose size={16}/></button>
      </div>
      {sidebarOpen && <div className="workspace-switch"><div className="workspace-symbol">AX</div><div><strong>Meu ambiente</strong><small>Local · Offline</small></div><ChevronDown size={15}/></div>}
      {sidebarOpen && <div className="nav-search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar ferramenta..." /></div>}
      <nav className="navigation">
        {(sidebarOpen ? ["AMBIENTE", "CRIAÇÃO", "BIBLIOTECA", "FERRAMENTAS", "ANÁLISE", "DOCUMENTAÇÃO"] : ["AMBIENTE", "CRIAÇÃO", "BIBLIOTECA", "FERRAMENTAS", "ANÁLISE", "DOCUMENTAÇÃO"]).map(group => {
          const items = filtered.filter(m => m.group === group);
          if (!items.length) return null;
          return <div className="nav-group" key={group}>
            {sidebarOpen && <div className="nav-label">{group}</div>}
            {items.map(item => <button key={item.id} className={active === item.id ? "nav-item active" : "nav-item"} onClick={() => openModule(item.id)} title={item.label}>
              <item.icon size={17}/>{sidebarOpen && <span>{item.label}</span>}
              {sidebarOpen && item.id === "dashboard" && <span className="nav-dot"/>}
            </button>)}
          </div>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <button className="nav-item" onClick={() => openModule("settings")}><Settings2 size={17}/>{sidebarOpen && <span>Configurações</span>}</button>
        <div className="offline-status"><span className="status-light"/>{sidebarOpen && <span>Modo local ativo</span>}</div>
      </div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <div className="breadcrumbs"><span>Workspace</span><span className="slash">/</span><strong>{current.label}</strong></div>
        <div className="top-actions"><span className="version">ALPHA · 0.1.0</span><button className="icon-button" title="Ajuda"><CircleHelp size={17}/></button><div className="avatar">SX</div></div>
      </header>

      <section className="content">
        {active === "dashboard" ? <>
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> SEU LABORATÓRIO DE CRIAÇÃO</div><h1>Transforme ideias em <em>projetos reais.</em></h1><p>Crie, construa, analise e evolua. Tudo em um só ambiente.</p></div><button className="primary-button" onClick={() => setShowCreate(true)}><Plus size={17}/> Novo projeto</button></div>
          <div className="hero-panel">
            <div className="hero-copy"><div className="hero-tag"><span/> AUTOLAB X / WORKSPACE</div><h2>Do conceito à<br/><em>engenharia.</em></h2><p>Um espaço para projetar veículos, desenvolver invenções e explorar soluções mecânicas.</p><button className="outline-button" onClick={() => setShowCreate(true)}>Começar um projeto <span>↗</span></button></div>
            <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="blueprint-grid"/><div className="car-ghost"><CarFront size={190} strokeWidth={0.65}/></div><div className="axis axis-x">X</div><div className="axis axis-y">Y</div><div className="axis axis-z">Z</div><div className="coordinate">DESIGN SPACE<br/>00.000 / 00.000</div></div>
            <div className="hero-index">01 <span>/ 04</span></div>
          </div>
          <div className="section-heading"><div><h3>Seu espaço de trabalho</h3><p>Acesse seus projetos e ferramentas.</p></div><button className="text-button" onClick={() => openModule("cad")}>Abrir workspace <span>→</span></button></div>
          <div className="dashboard-grid">
            <div className="projects-panel panel"><div className="panel-heading"><div><h4>Projetos recentes</h4><span>{projects.length} projeto(s) local(is)</span></div><button className="small-icon" onClick={() => setShowCreate(true)}><Plus size={17}/></button></div>
              {projects.length === 0 ? <div className="empty-state"><FolderOpen size={27}/><strong>Nenhum projeto por enquanto</strong><span>Crie seu primeiro projeto para começar.</span><button className="text-button" onClick={() => setShowCreate(true)}>Criar projeto →</button></div> :
                <div className="project-list">{projects.map(p => <button key={p.id} className={selectedProject === p.id ? "project-row selected" : "project-row"} onClick={() => {setSelectedProject(p.id); setActive("cad");}}><div className="project-thumb"><CarFront size={24}/></div><div className="project-info"><strong>{p.name}</strong><span>{p.kind} · {p.updated}</span></div><span className="project-arrow">↗</span></button>)}</div>}
            </div>
            <div className="modules-panel panel"><div className="panel-heading"><div><h4>Ferramentas principais</h4><span>Módulos do AUTOLAB X</span></div><SlidersHorizontal size={17}/></div><div className="quick-modules">
              {modules.filter(m => ["vehicle","catalog","cad","simulation","racing","invention"].includes(m.id)).map(m => <button key={m.id} className="quick-module" onClick={() => openModule(m.id)}><span className="quick-icon"><m.icon size={18}/></span><span><strong>{m.label}</strong><small>{m.status}</small></span><span className="quick-arrow">↗</span></button>)}
            </div></div>
          </div>
          <div className="bottom-note"><ShieldCheck size={15}/><span>Seus projetos ficam neste dispositivo. A base do AUTOLAB X foi pensada para funcionar offline.</span><span className="note-version">BUILD 0.1.0</span></div>
        </> : <ModuleWorkspace module={current} onBack={() => openModule("dashboard")} />}
      </section>
    </main>

    {showCreate && <div className="modal-backdrop" onMouseDown={e => {if (e.target === e.currentTarget) setShowCreate(false);}}><div className="modal"><div className="modal-head"><div><span className="eyebrow">NOVO WORKSPACE</span><h2>Criar projeto</h2></div><button className="icon-button" onClick={() => setShowCreate(false)}><X size={18}/></button></div><label>Nome do projeto<input autoFocus value={projectName} onChange={e => setProjectName(e.target.value)} placeholder="Ex.: Projeto esportivo X1" onKeyDown={e => e.key === "Enter" && createProject()}/></label><label>Tipo de projeto<select value={projectKind} onChange={e => setProjectKind(e.target.value)}><option>Veículo</option><option>Invenção</option><option>Peça ou componente</option><option>Projeto livre</option></select></label><div className="modal-actions"><button className="outline-button" onClick={() => setShowCreate(false)}>Cancelar</button><button className="primary-button" disabled={!projectName.trim()} onClick={createProject}><Plus size={16}/> Criar projeto</button></div></div></div>}
  </div>;
}

function ModuleWorkspace({ module, onBack }: { module: Module; onBack: () => void }) {
  const Icon = module.icon;
  const [mode, setMode] = useState("Recreativo");
  return <div className="module-page">
    <div className="module-heading"><div><div className="eyebrow">AUTOLAB X / MÓDULOS</div><h1>{module.label}</h1><p>{module.id === "racing" ? "Leve seus projetos para a pista virtual e explore dois níveis de simulação." : "Este espaço será desenvolvido e integrado ao sistema de projetos do AUTOLAB X."}</p></div><span className="module-status">{module.status}</span></div>
    {module.id === "racing" ? <div className="mode-grid">
      <button className={mode === "Recreativo" ? "mode-card chosen" : "mode-card"} onClick={() => setMode("Recreativo")}><Gauge size={26}/><span className="mode-label">MODO 01</span><h3>Recreativo</h3><p>Liberdade para montar, dirigir e competir. Física simplificada e montagem flexível.</p><strong>{mode === "Recreativo" ? "Selecionado ✓" : "Selecionar modo"}</strong></button>
      <button className={mode === "Profissional" ? "mode-card chosen" : "mode-card"} onClick={() => setMode("Profissional")}><Activity size={26}/><span className="mode-label">MODO 02</span><h3>Profissional</h3><p>Compatibilidade, telemetria, desgaste e diagnóstico baseado nas peças e nas condições simuladas.</p><strong>{mode === "Profissional" ? "Selecionado ✓" : "Selecionar modo"}</strong></button>
      <div className="mode-footnote">Modo selecionado: <b>{mode}</b>. A seleção visual está disponível; o motor de física e os testes serão implementados em versões futuras.</div>
    </div> : <div className="module-placeholder"><div className="placeholder-orb"><Icon size={42}/></div><h2>Seu próximo espaço de criação</h2><p>A estrutura deste módulo já está mapeada. As ferramentas serão adicionadas gradualmente, mantendo os projetos compatíveis entre versões.</p><button className="outline-button" onClick={onBack}>Voltar à visão geral</button></div>}
    <div className="roadmap-strip"><div><span className="roadmap-kicker">EM DESENVOLVIMENTO</span><strong>Construindo a fundação do AUTOLAB X</strong></div><span>0.1.0 <i>→</i> 1.0.0</span></div>
  </div>;
}
