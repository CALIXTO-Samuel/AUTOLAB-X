# AUTOLAB X — Garage Edition

AUTOLAB X é um aplicativo local para criação recreativa de veículos. Ele abre em uma janela própria no macOS usando Electron, React, TypeScript e Vite. **Não gera instalador, .dmg ou aplicativo distribuível.**

## Versão 0.3.0

Implementado:
- Catálogo navegável com 25 componentes conceituais AUTOLAB.
- Busca por nome, descrição e especificações.
- Filtros por motor, transmissão, chassis, suspensão, freios, rodas, carroceria e elétrica.
- Montador com oito sistemas e seleção, troca e remoção de componentes.
- Garagem com criação, edição e exclusão de veículos.
- Salvamento automático local.
- Resumo recreativo de massa, potência e valor ilustrativo.

Limites:
- Os itens são componentes conceituais; especificações e preços são ilustrativos.
- Compatibilidade mecânica ainda não é verificada automaticamente.
- A prévia é uma ilustração, não um modelo 3D editável.
- Corridas, direção, física e danos ainda não estão implementados.
- Não há modo profissional, CAD ou simulação técnica nesta edição.

## Executar no Mac

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run desktop:dev
```

O comando inicia o Vite local e abre uma janela própria do AUTOLAB X. Para encerrar, feche a janela ou use Ctrl+C no terminal.

## Validar

```bash
npm run test:run
npm run build
```

Não existe comando de empacotamento ou geração de instalador nesta edição.

## Dados locais

A garagem é salva no armazenamento local do perfil Electron. Os dados não são enviados a um servidor.

## Estrutura
- `src/data/catalog.ts`: catálogo inicial.
- `src/components/ComponentCatalog.tsx`: busca, filtros e seleção de peças.
- `src/components/VehicleBuilder.tsx`: montagem de veículos.
- `src/App.tsx`: navegação, garagem e persistência.
- `desktop/`: janela local Electron.

Consulte [CHANGELOG.md](CHANGELOG.md).
