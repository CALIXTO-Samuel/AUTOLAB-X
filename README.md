# AUTOLAB X

Ambiente desktop de criação, engenharia e simulação automotiva. O objetivo é funcionar localmente no macOS, sem exigir conta, API ou conexão com a internet para os recursos locais.

## Estado atual — 0.1.0
Esta primeira base entrega a estrutura do aplicativo, navegação entre áreas, painel de projetos local e ambiente visual inicial. CAD geométrico, catálogo 3D completo e simulações físicas serão implementados em etapas posteriores; ainda não são recursos concluídos.

## Requisitos
- Node.js 20 ou superior
- npm
- macOS para empacotar o aplicativo desktop

## Desenvolvimento
```bash
npm install
npm run dev
```

## Aplicativo desktop
```bash
npm run desktop:dev
npm run desktop:build
```

## Estrutura
- `src/`: interface React
- `desktop/`: processo principal Electron
- `src/styles/`: identidade visual
- `docs/`: arquitetura e decisões técnicas

## Roadmap
- 0.1.0 — Fundação desktop, interface, projetos locais e navegação.
- 0.2.0 — Vehicle Builder e estruturas de veículos.
- 0.3.0 — Catálogo visual e componentes reutilizáveis.
- 0.4.0 — Invention Studio.
- 0.5.0 — Assembly Studio.
- 0.6.0 — Simulation Lab.
- 0.7.0 — Simulation Auto Lab: Recreativo e Profissional.
- 0.8.0 — Desenhos técnicos e PDF.
- 1.0.0 — Consolidação e estabilidade.

Consulte `CHANGELOG.md` para o histórico de versões.
