# Changelog

## 0.2.0 — Engineering Core e CAD 2D
- Adicionado domínio tipado de projetos e documentos CAD 2D.
- Adicionado armazenamento persistente local no Electron por IPC isolado e escrita atômica em JSON.
- Adicionado fallback de armazenamento no navegador.
- Implementadas ferramentas CAD vetoriais para linhas, retângulos e círculos.
- Adicionadas seleção, edição de posição/dimensões, cores e exclusão de entidades.
- Adicionada conversão entre mm, cm, m e polegadas.
- Adicionado salvamento automático.
- Adicionados desfazer/refazer com atalhos de teclado.
- Adicionada exportação vetorial SVG.
- Adicionada suíte inicial de testes para unidades, geometria 2D e exportação SVG.
- Corrigido workflow de CI para executar testes e build de produção.
- Reorganizada a interface para o posicionamento de engenharia profissional.
- CAD 3D, importação/exportação STEP/DXF, materiais avançados, montagens e solvers de simulação ainda não estão implementados.

## 0.1.0 — Fundação inicial
- Criada a estrutura inicial do AUTOLAB X para macOS.
- Adicionada interface React com navegação por módulos.
- Criada base Electron + Vite + TypeScript.
