# Changelog

## 0.2.0 — Engineering Core e CAD 2D
- Adicionado domínio tipado de projetos e documentos CAD 2D.
- Adicionado repositório de projetos com armazenamento persistente no Electron e fallback no navegador.
- Adicionada comunicação IPC isolada por preload e validação básica de documentos no processo principal.
- Implementadas ferramentas CAD 2D para linhas, retângulos e círculos em SVG vetorial.
- Adicionada seleção de entidades, edição de posição e dimensões, cor e exclusão.
- Adicionada conversão entre mm, cm, m e polegadas.
- Adicionado salvamento automático de projetos.
- Reorganizada a interface para o posicionamento de engenharia profissional.
- Os módulos CAD 3D, solver estrutural, dinâmica veicular e cálculos avançados ainda não estão implementados.

## 0.1.0 — Fundação inicial
- Criada a estrutura inicial do AUTOLAB X para macOS.
- Adicionada interface React com navegação por módulos.
- Criada base Electron + Vite + TypeScript.
