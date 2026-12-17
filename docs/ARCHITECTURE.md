# Arquitetura do AUTOLAB X

## Objetivo
Plataforma desktop de CAD e engenharia automotiva, com núcleo geométrico compartilhado, dados técnicos consistentes e simulações verificáveis.

## Princípios
- Separação entre interface, domínio, geometria, cálculos, simulação e persistência.
- Projetos editáveis, formato nativo versionado e migrações testadas.
- Unidades físicas explícitas e validação dimensional.
- Tarefas pesadas fora da thread da interface.
- Resultados rastreáveis e acompanhados de hipóteses e limitações.
- Interoperabilidade por formatos técnicos.
- Serviços online opcionais, isolados do núcleo local.
- Segurança Electron: renderer sem Node.js, isolamento de contexto e IPC validado.

## Camadas propostas

### Aplicação desktop
Electron gerencia janelas, ciclo de vida, menus e integrações com o sistema operacional. O renderer não recebe acesso irrestrito ao Node.js.

### Interface
React + TypeScript organiza ferramentas, painéis, comandos, propriedades e visualizações. A interface consome contratos explícitos dos serviços de domínio.

### Domínio e documentos
Entidades centrais: Project, Document, Revision, Asset, Part, Assembly, Material, ComponentDefinition, Vehicle, Chassis, Body, Powertrain, AnalysisCase, SimulationCase, ResultSet e TechnicalDrawing. O domínio não depende de componentes visuais.

### Núcleo geométrico CAD
Open CASCADE é o principal candidato para modelagem B-rep, operações booleanas, topologia, medições e intercâmbio CAD. Three.js será usado para visualização e interação gráfica, não como substituto do núcleo geométrico.

Prova de conceito obrigatória antes da adoção:
- criação e edição de sólidos;
- operações booleanas e transformações;
- precisão e unidades;
- exportação e reimportação;
- integração com Electron/macOS;
- desempenho e empacotamento.

### Engenharia e cálculos
Serviços separados para propriedades de massa, centro de gravidade, relações mecânicas, balanços e verificações. Cada cálculo registra entradas, unidades, método, hipóteses, versão do algoritmo e resultado.

### Simulação
Motores especializados serão integrados por adaptadores. CalculiX é candidato para análise estrutural por elementos finitos. Project Chrono ou outra solução será avaliada para dinâmica multicorpos/veicular. Não desenvolver solver avançado próprio sem escopo, validação e comparação com referências.

### Persistência
Na versão 0.2.0, o aplicativo persiste a coleção de projetos em JSON no diretório userData do Electron, com escrita temporária e renomeação atômica. O renderer acessa esse repositório por uma API restrita no preload/IPC. O modo navegador usa localStorage apenas como fallback de desenvolvimento. Em versões futuras, SQLite será avaliado para metadados, índices, histórico e relações; geometrias, malhas e resultados volumosos poderão ficar em arquivos dentro de um pacote de projeto versionado. O formato deve permitir migrações, recuperação e backups.

### Serviços online opcionais
Sincronização, bibliotecas compartilhadas, atualizações e colaboração poderão ser oferecidas remotamente. O núcleo local deve abrir e editar projetos locais sem depender desses serviços.

## Estrutura de código alvo
Esta é a direção de organização, a ser introduzida gradualmente:

```text
src/
  app/
  modules/
    projects/
    cad-2d/
    cad-3d/
    catalog/
    assembly/
    vehicle/
    body/
    powertrain/
    engineering/
    simulation/
    technical-drawing/
    invention/
  core/
    domain/
    units/
    geometry/
    materials/
    calculations/
    persistence/
    interchange/
  shared/
    components/
    hooks/
    utilities/
  workers/
desktop/
  main.cjs
  preload/
docs/
  ARCHITECTURE.md
  ROADMAP.md
  ENGINEERING_STANDARDS.md
```

## Estratégia de implementação
1. Validar o núcleo geométrico e o empacotamento no macOS.
2. Definir formato de projeto e sistema de unidades antes de expandir módulos.
3. Construir CAD 2D e 3D como ferramentas reutilizáveis.
4. Fazer catálogo e montagens consumirem definições compartilhadas de peças.
5. Fazer Vehicle Builder usar componentes e conjuntos do núcleo.
6. Integrar cálculos e solvers por adaptadores testáveis.
7. Gerar desenhos e relatórios a partir dos dados reais do projeto.
8. Manter testes de regressão e compatibilidade.

## Decisões ainda abertas
- Escolha final e licença do núcleo geométrico e dos solvers.
- Formato nativo de projeto e estratégia de migração.
- Formatos de intercâmbio por módulo (STEP, IGES, STL, OBJ, DXF etc.).
- Solução de dinâmica veicular e integração.
- Estratégia de sincronização e colaboração online.
