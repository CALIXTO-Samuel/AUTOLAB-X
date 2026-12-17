import { useEffect, useState } from "react";
import { Activity, Archive, CarFront, CircleHelp, Plus, Trash2 } from "lucide-react";
import { ComponentCatalog } from "./components/ComponentCatalog";
import { VehicleBuilder, type Vehicle } from "./components/VehicleBuilder";
import { catalog, type Category, type Part } from "./data/catalog";

type Screen="home"|"catalog"|"builder";
const STORAGE_KEY="autolab-x-garage-v1";
export default function App(){
 const [screen,setScreen]=useState<Screen>("home");
 const [vehicles,setVehicles]=useState<Vehicle[]>([]);
 const [activeId,setActiveId]=useState<string|null>(null);
 const [category,setCategory]=useState<Category|"Todas">("Todas");
 const [search,setSearch]=useState("");
 const [notice,setNotice]=useState("");
 const [hydrated,setHydrated]=useState(false);
 useEffect(()=>{try{setVehicles(JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]"));}catch{setVehicles([]);}finally{setHydrated(true);}},[]);
 useEffect(()=>{if(hydrated)localStorage.setItem(STORAGE_KEY,JSON.stringify(vehicles));},[vehicles,hydrated]);
 const active=vehicles.find(v=>v.id===activeId)??null;
 const saveVehicle=(v:Vehicle)=>setVehicles(current=>current.map(x=>x.id===v.id?v:x));
 const createVehicle=()=>{const v:Vehicle={id:crypto.randomUUID(),name:"Novo veículo",category:"Esportivo",parts:{},updatedAt:new Date().toISOString()};setVehicles(current=>[v,...current]);setActiveId(v.id);setScreen("builder");};
 const openVehicle=(v:Vehicle)=>{setActiveId(v.id);setScreen("builder");};
 const deleteVehicle=(id:string)=>{const v=vehicles.find(x=>x.id===id);if(!v||!window.confirm(`Excluir "${v.name}"?`))return;setVehicles(current=>current.filter(x=>x.id!==id));if(activeId===id)setActiveId(null);};
 const addPart=(part:Part)=>{let target=active??vehicles[0];if(!target){target={id:crypto.randomUUID(),name:"Meu primeiro veículo",category:"Esportivo",parts:{},updatedAt:new Date().toISOString()};setVehicles(current=>[target!,...current]);}const updated={...target,parts:{...target.parts,[part.slot]:part.id},updatedAt:new Date().toISOString()};setVehicles(current=>current.some(x=>x.id===updated.id)?current.map(x=>x.id===updated.id?updated:x):[updated,...current]);setActiveId(updated.id);setScreen("builder");setNotice(`${part.name} adicionado a ${updated.name}.`);};
 const installedCount=vehicles.reduce((n,v)=>n+Object.keys(v.parts).length,0);
 return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark">AX</div><div><strong>AUTOLAB <b>X</b></strong><small>VEHICLE CREATION LAB</small></div></div><div className="workspace-chip"><span>AX</span><div><b>Garage Workspace</b><small>Modo recreativo · 0.3.0</small></div></div><div className="nav-label">OFICINA</div><nav className="nav-list"><button className={screen==="home"?"nav-item active":"nav-item"} onClick={()=>setScreen("home")}><Activity size={17}/><span>Visão geral</span></button><button className={screen==="catalog"?"nav-item active":"nav-item"} onClick={()=>setScreen("catalog")}><Archive size={17}/><span>Catálogo de peças</span></button><button className={screen==="builder"?"nav-item active":"nav-item"} onClick={()=>setScreen("builder")}><CarFront size={17}/><span>Montador de veículos</span></button></nav><div className="sidebar-bottom"><span className="connection-dot"/>Dados salvos neste computador</div></aside>
 <main className="main-area"><header className="topbar"><div className="breadcrumbs">AUTOLAB X <span>/</span> {screen==="home"?"Minha garagem":screen==="catalog"?"Catálogo de peças":"Montador de veículos"}</div><div className="top-actions"><span className="version-chip">GARAGE EDITION · 0.3.0</span><CircleHelp size={17} color="#8196ac"/></div></header>
 {notice&&<div className="notice-banner">{notice}<button onClick={()=>setNotice("")}>Fechar</button></div>}
 <div className="page-content">
 {screen==="home"&&<section className="garage-home"><div className="welcome-row"><div><span className="eyebrow">AUTOLAB X / GARAGE EDITION</span><h1>Monte. Personalize. <em>Dirija.</em></h1><p>Uma oficina digital para criar veículos usando peças do catálogo.</p></div><button className="primary-button" onClick={createVehicle}><Plus size={16}/> Criar veículo</button></div>
 <div className="garage-hero"><div><span className="hero-kicker">SEU PROJETO COMEÇA AQUI</span><h2>Do primeiro componente<br/>ao seu <em>próprio carro.</em></h2><p>Escolha uma base, combine sistemas e construa veículos do seu jeito. Esta edição é recreativa.</p><button className="primary-button" onClick={()=>setScreen("catalog")}>Explorar catálogo</button></div><div className="garage-car-art"><svg viewBox="0 0 520 220" role="img" aria-label="Ilustração de carro esportivo"><path d="M55 143 L88 115 Q110 104 157 99 L202 57 Q218 43 253 43 L343 43 Q370 45 394 77 L431 106 L469 120 L480 150 L458 166 L63 166 Z" fill="#142f46" stroke="#65bafa" strokeWidth="2"/><path d="M175 99 L215 59 Q225 51 251 51 L338 51 Q361 53 382 99 Z" fill="#1b5277" stroke="#72c5fa"/><circle cx="150" cy="160" r="29" fill="#09131e" stroke="#79c8fa" strokeWidth="3"/><circle cx="390" cy="160" r="29" fill="#09131e" stroke="#79c8fa" strokeWidth="3"/></svg><span>AX / CONCEPT GARAGE</span></div></div>
 <div className="home-stats"><div><span>PEÇAS DISPONÍVEIS</span><b>{catalog.length}</b><small>Componentes conceituais</small></div><div><span>VEÍCULOS CRIADOS</span><b>{vehicles.length}</b><small>Salvos localmente</small></div><div><span>PEÇAS INSTALADAS</span><b>{installedCount}</b><small>Em todos os veículos</small></div></div>
 <div className="section-title"><div><h2>Minha garagem</h2><p>Seus veículos em desenvolvimento.</p></div><button className="text-button" onClick={createVehicle}>+ Novo veículo</button></div>
 {vehicles.length===0?<div className="empty-panel"><CarFront size={28}/><b>Sua garagem está vazia</b><span>Crie um veículo e comece a escolher as peças.</span><button className="text-button" onClick={createVehicle}>Criar primeiro veículo →</button></div>:<div className="vehicle-cards">{vehicles.map(v=><article className="vehicle-card" key={v.id}><button className="vehicle-card-open" onClick={()=>openVehicle(v)}><div className="vehicle-card-art"><CarFront size={42}/><span>{v.category}</span></div><div className="vehicle-card-info"><b>{v.name}</b><small>{Object.keys(v.parts).length} sistema(s) instalado(s)</small></div></button><button className="delete-project" onClick={()=>deleteVehicle(v.id)} title="Excluir veículo"><Trash2 size={15}/></button></article>)}</div>}</section>}
 {screen==="catalog"&&<ComponentCatalog category={category} onCategoryChange={setCategory} search={search} onSearchChange={setSearch} onAdd={addPart}/>}
 {screen==="builder"&&<VehicleBuilder vehicle={active} onChange={saveVehicle} onBack={()=>setScreen("home")} onOpenCatalog={()=>setScreen("catalog")}/>}
 </div></main></div>;
}
