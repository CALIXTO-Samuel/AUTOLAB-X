import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  Activity, Archive, ArrowLeft, Box, CarFront, Check, Circle, CircleHelp,
  ClipboardList, FilePlus2, FolderOpen, Grid3X3, Layers3, LayoutDashboard,
  LineChart, MousePointer2, Plus, Search, Shapes, Trash2, X, Ruler, Wrench, Download, Undo2, Redo2,
  type LucideIcon
} from "lucide-react";
import { createProjectModel, type CadShape, type Project, type UnitSystem } from "./core/model";
import { distance, normalizeRect } from "./core/geometry2d";
import { convertLength, formatLength } from "./core/units";
import { projectRepository } from "./core/projectRepository";
import { exportDocumentSvg } from "./core/svgExport";

type Tool = "select" | "line" | "rectangle" | "circle";
const modules = [
  { id: "dashboard", label: "Visão geral", icon: LayoutDashboard, group: "WORKSPACE", state: "Disponível" },
  { id: "cad", label: "CAD 2D", icon: Ruler, group: "PROJETO", state: "Fundação funcional" },
  { id: "vehicle", label: "Vehicle Builder", icon: CarFront, group: "ENGENHARIA", state: "Planejado" },
  { id: "body", label: "Body Designer", icon: Shapes, group: "ENGENHARIA", state: "Planejado" },
  { id: "powertrain", label: "Powertrain", icon: Wrench, group: "ENGENHARIA", state: "Planejado" },
  { id: "catalog", label: "Component Catalog", icon: Archive, group: "RECURSOS", state: "Planejado" },
  { id: "assembly", label: "Assembly Studio", icon: Layers3, group: "RECURSOS", state: "Planejado" },
  { id: "simulation", label: "Engineering Analysis", icon: LineChart, group: "ANÁLISE", state: "Planejado" },
  { id: "dynamics", label: "Vehicle Dynamics", icon: Activity, group: "ANÁLISE", state: "Planejado" },
  { id: "drawings", label: "Technical Drawing", icon: FilePlus2, group: "DOCUMENTAÇÃO", state: "Planejado" },
  { id: "invention", label: "Invention Studio", icon: Box, group: "PROJETO", state: "Planejado" }
] as const;

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectKind, setProjectKind] = useState("Veículo");
  const [search, setSearch] = useState("");
  const [sidebar, setSidebar] = useState(true);

  const activeProject = projects.find(project => project.id === activeProjectId) ?? null;
  const updateProject = useCallback((updated: Project) => {
    setProjects(current => current.map(project => project.id === updated.id ? updated : project));
  }, []);

  useEffect(() => {
    let mounted = true;
    projectRepository.list().then(items => { if (mounted) setProjects(items); })
      .catch(reason => { if (mounted) setError(reason instanceof Error ? reason.message : "Não foi possível abrir os projetos."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    setSaving(true);
    const timer = window.setTimeout(() => {
      projectRepository.save(activeProject)
        .then(() => setSaving(false))
        .catch(reason => { setSaving(false); setError(reason instanceof Error ? reason.message : "Falha ao salvar o projeto."); });
    }, 450);
    return () => window.clearTimeout(timer);
  }, [activeProject]);

  async function createProject() {
    if (!projectName.trim()) return;
    try {
      const project = createProjectModel(projectName, projectKind);
      await projectRepository.create(project);
      setProjects(current => [project, ...current]);
      setActiveProjectId(project.id);
      setActiveModule("cad");
      setProjectName("");
      setShowCreate(false);
      setError("");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Não foi possível criar o projeto."); }
  }

  async function deleteProject(project: Project) {
    if (!window.confirm(`Excluir o projeto "${project.name}"? Esta ação não pode ser desfeita.`)) return;
    try {
      await projectRepository.remove(project.id);
      setProjects(current => current.filter(item => item.id !== project.id));
      if (activeProjectId === project.id) { setActiveProjectId(null); setActiveModule("dashboard"); }
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Não foi possível excluir o projeto."); }
  }

  const filteredModules = useMemo(() => modules.filter(item => item.label.toLowerCase().includes(search.toLowerCase())), [search]);

  return <div className="app-shell">
    <aside className={sidebar ? "sidebar" : "sidebar collapsed"}>
      <div className="brand"><div className="brand-mark">AX</div>{sidebar && <div><strong>AUTOLAB <b>X</b></strong><small>ENGINEERING WORKSPACE</small></div>}<button className="collapse-button" onClick={() => setSidebar(value => !value)} title="Recolher menu">☰</button></div>
      {sidebar && <div className="workspace-chip"><span>AX</span><div><b>Engineering Workspace</b><small>Professional · 0.2.0</small></div></div>}
      {sidebar && <label className="search-box"><Search size={15}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar módulo"/></label>}
      <nav className="nav-list">
        {(["WORKSPACE","PROJETO","ENGENHARIA","RECURSOS","ANÁLISE","DOCUMENTAÇÃO"] as const).map(group => {
          const items = filteredModules.filter(item => item.group === group);
          if (!items.length) return null;
          return <div className="nav-group" key={group}>{sidebar && <div className="nav-label">{group}</div>}
            {items.map(item => <button key={item.id} className={activeModule === item.id ? "nav-item active" : "nav-item"} title={item.label} onClick={() => setActiveModule(item.id)}><item.icon size={17}/>{sidebar && <span>{item.label}</span>}</button>)}
          </div>;
        })}
      </nav>
      <div className="sidebar-footer"><div className="connection-dot"/>{sidebar && <span>{window.autolab ? "Armazenamento local do aplicativo" : "Armazenamento do navegador"}</span>}</div>
    </aside>

    <main className="main-area">
      <header className="topbar"><div className="breadcrumbs">AUTOLAB X <span>/</span> {activeModule === "cad" && activeProject ? activeProject.name : (modules.find(item => item.id === activeModule)?.label ?? "Workspace")}</div>
        <div className="top-actions">{activeProject && <span className="save-indicator">{saving ? "Salvando…" : <><Check size={13}/> Salvo</>}</span>}<span className="version-chip">ENGINEERING · 0.2.0</span><button className="help-button" title="Padrões de engenharia"><CircleHelp size={17}/></button></div>
      </header>

      {error && <div className="error-banner">{error}<button onClick={() => setError("")}><X size={14}/></button></div>}
      <div className="page-content">
        {activeModule === "dashboard" && <Dashboard projects={projects} loading={loading} onCreate={() => setShowCreate(true)} onOpen={project => {setActiveProjectId(project.id);setActiveModule("cad");}} onDelete={deleteProject}/>}
        {activeModule === "cad" && (activeProject
          ? <CadWorkspace key={activeProject.id} project={activeProject} onChange={updateProject} onBack={() => setActiveModule("dashboard")}/>
          : <div className="no-project"><Ruler size={34}/><h2>CAD Workspace</h2><p>Crie ou abra um projeto para começar a desenhar.</p><button className="primary-button" onClick={() => setShowCreate(true)}><Plus size={16}/> Novo projeto</button></div>)}
        {activeModule !== "dashboard" && activeModule !== "cad" && <ModulePage moduleId={activeModule} onCreate={() => setShowCreate(true)}/>}
      </div>
    </main>

    {showCreate && <div className="modal-backdrop" onMouseDown={event => {if (event.target === event.currentTarget) setShowCreate(false);}}><form className="modal" onSubmit={event => {event.preventDefault();void createProject();}}>
      <div className="modal-header"><div><span className="eyebrow">PROJECT MANAGER</span><h2>Novo projeto</h2></div><button type="button" className="icon-button" onClick={() => setShowCreate(false)}><X size={18}/></button></div>
      <label>Nome do projeto<input autoFocus required maxLength={80} value={projectName} onChange={event => setProjectName(event.target.value)} placeholder="Ex.: Chassi experimental AX-01"/></label>
      <label>Categoria<select value={projectKind} onChange={event => setProjectKind(event.target.value)}><option>Veículo</option><option>Peça ou componente</option><option>Invenção mecânica</option><option>Projeto livre</option></select></label>
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowCreate(false)}>Cancelar</button><button className="primary-button" type="submit"><Plus size={15}/> Criar e abrir</button></div>
    </form></div>}
  </div>;
}

function Dashboard({projects,loading,onCreate,onOpen,onDelete}:{projects:Project[];loading:boolean;onCreate:()=>void;onOpen:(project:Project)=>void;onDelete:(project:Project)=>void}) {
  return <div className="dashboard">
    <div className="welcome-row"><div><span className="eyebrow">ENGINEERING ENVIRONMENT / 0.2.0</span><h1>Projetar com <em>fundamento técnico.</em></h1><p>Ambiente de CAD e desenvolvimento automotivo.</p></div><button className="primary-button" onClick={onCreate}><Plus size={16}/> Novo projeto</button></div>
    <section className="hero-panel"><div className="hero-copy"><span className="hero-kicker">AUTOLAB X · PROFESSIONAL ENGINEERING</span><h2>Da geometria<br/>à <em>engenharia.</em></h2><p>Crie documentos técnicos, desenvolva componentes e evolua seus projetos em um ambiente integrado.</p><button className="outline-button" onClick={onCreate}>Iniciar projeto <span>↗</span></button></div><div className="hero-drawing"><div className="hero-grid"/><div className="hero-ring ring-one"/><div className="hero-ring ring-two"/><svg viewBox="0 0 420 220" aria-label="Desenho técnico esquemático"><path d="M52 139 L88 103 L145 87 L267 87 L328 112 L365 139 L350 157 L65 157 Z" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M116 103 L151 68 L259 68 L302 108 M151 68 L145 87 M259 68 L267 87" fill="none" stroke="currentColor"/><circle cx="119" cy="157" r="27" fill="#0d1a28" stroke="currentColor" strokeWidth="2"/><circle cx="119" cy="157" r="12" fill="none" stroke="currentColor"/><circle cx="306" cy="157" r="27" fill="#0d1a28" stroke="currentColor" strokeWidth="2"/><circle cx="306" cy="157" r="12" fill="none" stroke="currentColor"/><path d="M38 185 H380 M52 179 V191 M365 179 V191" stroke="#4b9ad0" strokeDasharray="3 4"/><text x="195" y="202" fill="#6e9ec4" fontSize="8" textAnchor="middle">AX / CONCEPT GEOMETRY</text></svg></div></section>
    <div className="section-title"><div><h2>Projetos</h2><p>Arquivos técnicos recentes.</p></div><span>{projects.length} projeto(s)</span></div>
    {loading ? <div className="empty-panel">Carregando projetos…</div> : projects.length === 0 ? <div className="empty-panel"><FolderOpen size={28}/><b>Nenhum projeto criado</b><span>Crie um projeto para começar a trabalhar no CAD 2D.</span><button className="text-button" onClick={onCreate}>Criar primeiro projeto →</button></div> :
      <div className="project-grid">{projects.map(project => <article className="project-card" key={project.id}><button className="project-open" onClick={() => onOpen(project)}><div className="project-preview"><Grid3X3 size={24}/><span>{project.document.shapes.length} entidade(s)</span></div><div className="project-card-info"><b>{project.name}</b><span>{project.kind} · {new Date(project.updatedAt).toLocaleDateString("pt-BR")}</span></div></button><button className="delete-project" title="Excluir projeto" onClick={() => onDelete(project)}><Trash2 size={15}/></button></article>)}</div>}
    <div className="engineering-note"><ClipboardList size={16}/><span>Resultados técnicos serão identificados como informados, calculados, estimados ou simulados. Nenhuma análise será apresentada como validada sem testes de referência.</span></div>
  </div>;
}

function CadWorkspace({project,onChange,onBack}:{project:Project;onChange:(project:Project)=>void;onBack:()=>void}) {
  const [tool,setTool] = useState<Tool>("select");
  const [selected,setSelected] = useState<string|null>(null);
  const [start,setStart] = useState<{x:number;y:number}|null>(null);
  const [unit,setUnit] = useState<UnitSystem>(project.document.unit);
  const [past,setPast] = useState<CadShape[][]>([]);
  const [future,setFuture] = useState<CadShape[][]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  const doc = project.document;
  const selectedShape = doc.shapes.find(shape => shape.id === selected) ?? null;
  const applyShapes = (shapes:CadShape[]) => onChange({...project,updatedAt:new Date().toISOString(),document:{...doc,shapes,updatedAt:new Date().toISOString()}});\n  const setShapes = (shapes:CadShape[]) => { setPast(current=>[...current.slice(-39),doc.shapes]); setFuture([]); applyShapes(shapes); };\n  const undo = () => { if(!past.length)return; const previous=past[past.length-1]; setPast(past.slice(0,-1)); setFuture([doc.shapes,...future]); applyShapes(previous); };\n  const redo = () => { if(!future.length)return; const next=future[0]; setFuture(future.slice(1)); setPast([...past,doc.shapes]); applyShapes(next); };\n  const exportSvg = () => { const blob=new Blob([exportDocumentSvg(doc)],{type:"image/svg+xml;charset=utf-8"}); const url=URL.createObjectURL(blob); const link=document.createElement("a"); link.href=url; link.download=`${project.name.replace(/[^a-z0-9-_]+/gi,"-")}.svg`; link.click(); URL.revokeObjectURL(url); };\n  useEffect(()=>{ const handler=(event:KeyboardEvent)=>{ if(!(event.metaKey||event.ctrlKey))return; const key=event.key.toLowerCase(); if(key!=="z"&&key!=="y")return; const target=event.target; if(target instanceof HTMLElement && ["INPUT","SELECT","TEXTAREA"].includes(target.tagName))return; event.preventDefault(); if(event.shiftKey||key==="y")redo(); else undo(); }; window.addEventListener("keydown",handler); return()=>window.removeEventListener("keydown",handler); },[past,future,doc.shapes]);
  const pointFromEvent = (event:ReactPointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return {x:Math.max(0,Math.min(doc.width,(event.clientX-rect.left)*doc.width/rect.width)),y:Math.max(0,Math.min(doc.height,(event.clientY-rect.top)*doc.height/rect.height))};
  };
  const pointerDown = (event:ReactPointerEvent<SVGSVGElement>) => {
    if(tool==="select") {setSelected(null);return;}
    if(event.button!==0)return;
    const p=pointFromEvent(event);setStart(p);svgRef.current?.setPointerCapture(event.pointerId);
  };
  const pointerUp = (event:ReactPointerEvent<SVGSVGElement>) => {
    if(!start || tool==="select")return;
    const end=pointFromEvent(event);let shape:CadShape;
    if(tool==="circle") {
      const r=distance(start,end);if(r<0.5){setStart(null);return;}
      shape={id:crypto.randomUUID(),kind:"circle",x:start.x,y:start.y,width:0,height:0,radius:r,stroke:"#63baff",strokeWidth:0.8};
    } else {
      const bounds=normalizeRect(start,end);if(bounds.width<0.5||bounds.height<0.5){setStart(null);return;}
      shape={id:crypto.randomUUID(),kind:tool,...bounds,stroke:"#63baff",strokeWidth:0.8};
    }
    setShapes([...doc.shapes,shape]);setSelected(shape.id);setStart(null);setTool("select");
  };
  const updateSelected = (patch:Partial<CadShape>) => {
    if(!selectedShape)return;
    setShapes(doc.shapes.map(shape=>shape.id===selectedShape.id?{...shape,...patch}:shape));
  };
  const changeUnit = (next:UnitSystem) => {
    const shapes=doc.shapes.map(shape=>({...shape,x:convertLength(shape.x,unit,next),y:convertLength(shape.y,unit,next),width:convertLength(shape.width,unit,next),height:convertLength(shape.height,unit,next),radius:shape.radius===undefined?undefined:convertLength(shape.radius,unit,next)}));
    const updated={...project,updatedAt:new Date().toISOString(),document:{...doc,width:convertLength(doc.width,unit,next),height:convertLength(doc.height,unit,next),unit:next,shapes,updatedAt:new Date().toISOString()}};
    setUnit(next);onChange(updated);
  };
  const removeSelected=()=>{if(!selected)return;setShapes(doc.shapes.filter(shape=>shape.id!==selected));setSelected(null);};
  const tools:[Tool,string,LucideIcon][]=[["select","Selecionar",MousePointer2],["line","Linha",LineChart],["rectangle","Retângulo",Shapes],["circle","Círculo",Circle]];
  return <div className="cad-page">
    <div className="cad-header"><div><button className="back-link" onClick={onBack}><ArrowLeft size={15}/> Projetos</button><h1>{project.name}</h1><p>CAD 2D · Desenho técnico vetorial</p></div><div className="cad-save"><span className="live-dot"/> Salvamento automático</div></div>
    <div className="cad-toolbar"><div className="tool-group">{tools.map(([id,label,Icon])=><button key={id} title={label} className={tool===id?"tool-button active":"tool-button"} onClick={()=>{setTool(id);setStart(null);}}><Icon size={16}/><span>{label}</span></button>)}</div><div className="toolbar-right"><button className="tool-button" disabled={!past.length} onClick={undo} title="Desfazer (⌘Z)"><Undo2 size={15}/></button><button className="tool-button" disabled={!future.length} onClick={redo} title="Refazer (⌘⇧Z)"><Redo2 size={15}/></button><button className="tool-button" onClick={exportSvg} title="Exportar SVG"><Download size={15}/><span>SVG</span></button><label>Unidade<select value={unit} onChange={event=>changeUnit(event.target.value as UnitSystem)}><option value="mm">mm</option><option value="cm">cm</option><option value="m">m</option><option value="in">in</option></select></label><span className="canvas-size">{doc.width} × {doc.height} {unit}</span></div></div>
    <div className="cad-layout"><section className="drawing-area"><div className="drawing-topline"><span>MODEL SPACE / XY</span><span>{doc.shapes.length} ENTIDADE(S)</span></div><div className="sheet-wrap"><svg ref={svgRef} className="drawing-sheet" viewBox={`0 0 ${doc.width} ${doc.height}`} onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={()=>setStart(null)} role="img" aria-label="Área de desenho CAD 2D">
      <defs><pattern id="minorGrid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M 5 0 L 0 0 0 5" fill="none" stroke="#dce6ee" strokeWidth=".12"/></pattern><pattern id="majorGrid" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="url(#minorGrid)"/><path d="M 25 0 L 0 0 0 25" fill="none" stroke="#c5d5e1" strokeWidth=".25"/></pattern></defs>
      <rect width={doc.width} height={doc.height} fill="#f8fafc"/><rect width={doc.width} height={doc.height} fill="url(#majorGrid)" pointerEvents="none"/>
      {doc.shapes.map(shape=><g key={shape.id} onPointerDown={event=>{event.stopPropagation();setSelected(shape.id);setTool("select");}} className="cad-entity">
        {shape.kind==="line"&&<line x1={shape.x} y1={shape.y} x2={shape.x+shape.width} y2={shape.y+shape.height} stroke={shape.stroke} strokeWidth={shape.strokeWidth} vectorEffect="non-scaling-stroke"/>}
        {shape.kind==="rectangle"&&<rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} fill="none" stroke={shape.stroke} strokeWidth={shape.strokeWidth} vectorEffect="non-scaling-stroke"/>}
        {shape.kind==="circle"&&<circle cx={shape.x} cy={shape.y} r={shape.radius} fill="none" stroke={shape.stroke} strokeWidth={shape.strokeWidth} vectorEffect="non-scaling-stroke"/>}
        {selected===shape.id&&<rect {...(shape.kind==="circle"?{x:shape.x-(shape.radius??0),y:shape.y-(shape.radius??0),width:(shape.radius??0)*2,height:(shape.radius??0)*2}:{x:shape.x,y:shape.y,width:shape.width,height:shape.height})} fill="none" stroke="#1685d4" strokeWidth=".45" strokeDasharray="2 1" vectorEffect="non-scaling-stroke" pointerEvents="none"/>}
      </g>)}
      <rect x=".5" y=".5" width={doc.width-1} height={doc.height-1} fill="none" stroke="#a9bac8" strokeWidth=".5" pointerEvents="none"/>
    </svg></div><div className="drawing-footer"><span>ESCALA 1:1</span><span>ORIGEM 0,0</span><span>{tool==="select"?"Selecione uma entidade":`Clique e arraste para criar: ${tool}`}</span></div></section>
    <aside className="properties-panel"><div className="properties-heading"><b>Propriedades</b><span>{selectedShape?"ENTIDADE":"DOCUMENTO"}</span></div>{selectedShape?<div className="property-content"><div className="entity-type"><span>{selectedShape.kind==="circle"?<Circle size={18}/>:selectedShape.kind==="line"?<LineChart size={18}/>:<Shapes size={18}/>}</span><div><b>{selectedShape.kind==="circle"?"Círculo":selectedShape.kind==="line"?"Linha":"Retângulo"}</b><small>Entidade CAD 2D</small></div></div>
      {(["x","y"] as const).map(key=><label className="property-field" key={key}><span>{key.toUpperCase()} ({unit})</span><input type="number" step="0.1" value={Number(selectedShape[key].toFixed(3))} onChange={event=>updateSelected({[key]:Number(event.target.value)})}/></label>)}
      {selectedShape.kind==="circle"?<label className="property-field"><span>Raio ({unit})</span><input type="number" min="0.1" step="0.1" value={Number((selectedShape.radius??1).toFixed(3))} onChange={event=>updateSelected({radius:Math.max(.1,Number(event.target.value))})}/></label>:<><label className="property-field"><span>Largura ({unit})</span><input type="number" min="0.1" step="0.1" value={Number(selectedShape.width.toFixed(3))} onChange={event=>updateSelected({width:Math.max(.1,Number(event.target.value))})}/></label><label className="property-field"><span>Altura ({unit})</span><input type="number" min="0.1" step="0.1" value={Number(selectedShape.height.toFixed(3))} onChange={event=>updateSelected({height:Math.max(.1,Number(event.target.value))})}/></label></>}
      <label className="property-field"><span>Cor de linha</span><input type="color" value={selectedShape.stroke} onChange={event=>updateSelected({stroke:event.target.value})}/></label><button className="danger-button" onClick={removeSelected}><Trash2 size={14}/> Excluir entidade</button></div>:<div className="document-properties"><div className="property-summary"><Ruler size={20}/><b>Folha de desenho</b><span>{doc.width} × {doc.height} {unit}</span></div><p>Selecione uma entidade no desenho para editar suas propriedades.</p><div className="property-divider"/><div className="doc-stat"><span>Entidades</span><b>{doc.shapes.length}</b></div><div className="doc-stat"><span>Unidade</span><b>{unit}</b></div><div className="doc-stat"><span>Formato</span><b>Personalizado</b></div></div>}</aside></div>
    <div className="cad-statusbar"><span><span className="status-dot"/> Documento editável</span><span>{selectedShape?formatLength(selectedShape.kind==="circle"?(selectedShape.radius??0):selectedShape.width,unit):"Nenhuma seleção"}</span><span>Geometria 2D · Vetorial</span></div>
  </div>;
}

function ModulePage({moduleId,onCreate}:{moduleId:string;onCreate:()=>void}) {
  const module=modules.find(item=>item.id===moduleId);
  const Icon=module?.icon??Box;
  return <div className="module-coming"><div className="module-icon"><Icon size={30}/></div><span className="eyebrow">ROADMAP / ENGINEERING PLATFORM</span><h1>{module?.label??"Módulo"}</h1><p>Este módulo será conectado ao núcleo de projetos, geometria e dados técnicos do AUTOLAB X. A implementação será liberada somente quando suas operações e resultados estiverem funcionais e testáveis.</p><div className="module-state">{module?.state??"Planejado"}</div><button className="secondary-button" onClick={onCreate}><Plus size={15}/> Criar projeto</button></div>;
}

export default App;
