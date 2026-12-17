# Arquitetura inicial

## Princípios
- Offline-first: dados e operações locais por padrão.
- Projetos editáveis: o documento de projeto será separado de exportações.
- Módulos independentes com contratos explícitos.
- Simulações devem expor hipóteses, simplificações e limites.
- Segurança de execução: renderer Electron sem Node.js e com isolamento de contexto.

## Camadas previstas
1. Interface React: navegação, ferramentas e visualizações.
2. Domínio: projetos, veículos, componentes, montagens e simulações.
3. Persistência: SQLite e arquivos locais por projeto.
4. Geometria: núcleo CAD 2D/3D, com avaliação técnica de OpenCascade.js.
5. Renderização: Three.js para visualização 3D.
6. Desktop: Electron para empacotamento e integração com o sistema operacional.

## Próximas decisões técnicas
- Implementar armazenamento persistente em diretório escolhido pelo usuário.
- Definir formato versionado dos arquivos de projeto.
- Validar integração do núcleo geométrico antes de prometer modelagem CAD paramétrica.
- Criar testes unitários para compatibilidade e regras de simulação.
