export type Category = "Motor" | "Transmissão" | "Chassis" | "Suspensão" | "Freios" | "Rodas" | "Carroceria" | "Elétrica";
export type Part = {id:string;name:string;category:Category;slot:string;description:string;mass:number;price:number;specs:Record<string,string>};
export const catalog:Part[]=[
{id:"i4-20t",name:"AX I4 2.0 Turbo",category:"Motor",slot:"engine",description:"Quatro cilindros turbo para projetos esportivos.",mass:168,price:18500,specs:{"Configuração":"I4 · 2.0 L","Potência":"250 cv","Torque":"36 kgfm"}},
{id:"v6-30tt",name:"AX V6 3.0 Biturbo",category:"Motor",slot:"engine",description:"Motor V6 biturbo de alto desempenho.",mass:218,price:34200,specs:{"Configuração":"V6 · 3.0 L","Potência":"410 cv","Torque":"56 kgfm"}},
{id:"v8-50",name:"AX V8 5.0",category:"Motor",slot:"engine",description:"Motor V8 aspirado de entrega progressiva.",mass:245,price:39800,specs:{"Configuração":"V8 · 5.0 L","Potência":"450 cv","Torque":"54 kgfm"}},
{id:"e-drive",name:"AX E-Drive 220",category:"Motor",slot:"engine",description:"Unidade elétrica compacta.",mass:112,price:27600,specs:{"Configuração":"Elétrico","Potência":"220 kW","Torque":"42 kgfm"}},
{id:"e-dual",name:"AX E-Drive Dual 400",category:"Motor",slot:"engine",description:"Dois motores elétricos para tração integral.",mass:186,price:46500,specs:{"Configuração":"Elétrico dual","Potência":"400 kW","Torque":"78 kgfm"}},
{id:"manual6",name:"AX Manual 6",category:"Transmissão",slot:"transmission",description:"Transmissão manual de seis marchas.",mass:54,price:6200,specs:{"Tipo":"Manual","Marchas":"6 + ré"}},
{id:"auto8",name:"AX Auto 8",category:"Transmissão",slot:"transmission",description:"Transmissão automática de oito marchas.",mass:82,price:8900,specs:{"Tipo":"Automática","Marchas":"8 + ré"}},
{id:"single",name:"AX Single Speed",category:"Transmissão",slot:"transmission",description:"Redutor de velocidade única para elétricos.",mass:31,price:4300,specs:{"Tipo":"Redução fixa","Marchas":"1 + ré"}},
{id:"mono",name:"Monocoque Street",category:"Chassis",slot:"chassis",description:"Estrutura monobloco para sedãs e cupês.",mass:310,price:22400,specs:{"Arquitetura":"Monocoque","Entre-eixos":"2.650 mm"}},
{id:"space",name:"Space Frame Sport",category:"Chassis",slot:"chassis",description:"Estrutura tubular para esportivos leves.",mass:185,price:19800,specs:{"Arquitetura":"Space frame","Entre-eixos":"2.500 mm"}},
{id:"ladder",name:"Ladder Frame Utility",category:"Chassis",slot:"chassis",description:"Chassis de longarinas para utilitários.",mass:285,price:17600,specs:{"Arquitetura":"Ladder frame","Entre-eixos":"2.950 mm"}},
{id:"sport-sus",name:"Suspensão Sport",category:"Suspensão",slot:"suspension",description:"Conjunto independente com calibração firme.",mass:92,price:7600,specs:{"Dianteira":"Duplo A","Traseira":"Multilink"}},
{id:"comfort-sus",name:"Suspensão Comfort",category:"Suspensão",slot:"suspension",description:"Conjunto independente voltado ao conforto.",mass:88,price:6900,specs:{"Dianteira":"McPherson","Traseira":"Multilink"}},
{id:"trail-sus",name:"Suspensão Trail",category:"Suspensão",slot:"suspension",description:"Curso ampliado para projetos off-road.",mass:118,price:8400,specs:{"Dianteira":"Duplo A","Traseira":"Eixo rígido"}},
{id:"disc330",name:"Freios Disc 330",category:"Freios",slot:"brakes",description:"Discos ventilados nas quatro rodas.",mass:39,price:5100,specs:{"Dianteira":"330 mm","Traseira":"300 mm"}},
{id:"perf380",name:"Freios Performance 380",category:"Freios",slot:"brakes",description:"Conjunto de freios para projetos esportivos.",mass:46,price:9200,specs:{"Dianteira":"380 mm","Traseira":"350 mm"}},
{id:"street18",name:"Street Alloy 18",category:"Rodas",slot:"wheels",description:"Rodas de liga leve com pneus esportivos.",mass:82,price:6400,specs:{"Aro":"18 pol.","Pneu":"235/40 R18"}},
{id:"track20",name:"Track Alloy 20",category:"Rodas",slot:"wheels",description:"Rodas maiores para uso em pista.",mass:96,price:9800,specs:{"Aro":"20 pol.","Pneu":"275/35 R20"}},
{id:"trail17",name:"Trail 17",category:"Rodas",slot:"wheels",description:"Rodas reforçadas e pneus de uso misto.",mass:104,price:7200,specs:{"Aro":"17 pol.","Pneu":"265/65 R17"}},
{id:"coupe",name:"Carroceria Coupé",category:"Carroceria",slot:"body",description:"Carroceria esportiva de duas portas.",mass:205,price:16800,specs:{"Portas":"2","Lugares":"2 + 2"}},
{id:"sedan",name:"Carroceria Sedan",category:"Carroceria",slot:"body",description:"Carroceria de quatro portas.",mass:238,price:18400,specs:{"Portas":"4","Lugares":"5"}},
{id:"suv",name:"Carroceria SUV",category:"Carroceria",slot:"body",description:"Carroceria elevada para utilitário esportivo.",mass:285,price:21200,specs:{"Portas":"5","Lugares":"5"}},
{id:"pickup",name:"Carroceria Pickup",category:"Carroceria",slot:"body",description:"Cabine dupla com caçamba.",mass:320,price:23600,specs:{"Portas":"4","Lugares":"5"}},
{id:"12v",name:"Sistema elétrico 12 V",category:"Elétrica",slot:"electrical",description:"Sistema auxiliar de baixa tensão.",mass:19,price:1800,specs:{"Tensão":"12 V","Bateria":"60 Ah"}},
{id:"hv",name:"Sistema elétrico HV",category:"Elétrica",slot:"electrical",description:"Sistema de alta tensão para tração elétrica.",mass:285,price:15800,specs:{"Tensão":"400 V","Rede":"Alta tensão"}}
];
// Modelos conceituais AUTOLAB. Valores de massa, potência e preço são ilustrativos para montagem recreativa.
