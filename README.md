# AUTOLAB X

**Plataforma desktop de CAD e engenharia automotiva profissional.**

O AUTOLAB X está sendo desenvolvido para criar, editar, montar, analisar e documentar veículos, componentes e conjuntos mecânicos. A prioridade é geometria editável, propriedades físicas, cálculos rastreáveis, simulações fundamentadas e documentação técnica.

## Estado atual — 0.2.0

Implementado nesta versão:
- Aplicativo desktop Electron com preload e IPC isolado.
- Gerenciamento de projetos com armazenamento persistente local no aplicativo.
- Fallback de armazenamento no navegador para desenvolvimento.
- CAD 2D vetorial com linhas, retângulos e círculos.
- Seleção, edição de propriedades, cores e exclusão de entidades.
- Conversão de unidades entre mm, cm, m e polegadas.
- Salvamento automático de documentos.

Ainda não implementados: CAD 3D paramétrico, importação/exportação STEP/DXF, materiais técnicos completos, montagens mecânicas, Vehicle Builder, cálculos de engenharia e solvers de simulação.

## Requisitos
- Node.js 20 ou superior
- npm
- macOS para executar e empacotar o aplicativo desktop

## Desenvolvimento
```bash
npm install
npm run desktop:dev
```

## Testes

```bash
npm run test:run
```

## Build
```bash
npm run build
npm run desktop:build
```

## Estrutura
- `src/core/`: domínio, unidades, geometria e persistência.
- `src/App.tsx`: interface e workspace CAD 2D.
- `src/types/`: contratos TypeScript.
- `desktop/`: processo principal e preload Electron.
- `docs/`: arquitetura, roadmap e padrões de engenharia.

## Documentação
- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Padrões de engenharia](docs/ENGINEERING_STANDARDS.md)
- [Changelog](CHANGELOG.md)

Os módulos planejados não são anunciados como concluídos. Cálculos e simulações só serão apresentados como resultados técnicos após implementação e validação com casos de referência.
