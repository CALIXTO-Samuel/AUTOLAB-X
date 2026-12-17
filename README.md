# AUTOLAB X

**Plataforma desktop de CAD e engenharia automotiva.**

O AUTOLAB X é um ambiente de desenvolvimento técnico para criar, editar, montar, analisar e documentar veículos, componentes e conjuntos mecânicos. Seu objetivo é oferecer ferramentas reais de projeto e engenharia, com geometria editável, propriedades físicas, cálculos rastreáveis e simulações fundamentadas.

A interface terá visual moderno e intuitivo, mas a prioridade do produto é a confiabilidade técnica — não apenas a apresentação visual.

## Posicionamento

**Engenharia profissional.** O AUTOLAB X será desenvolvido para estudantes, projetistas, entusiastas técnicos e profissionais que precisam trabalhar com projetos mecânicos e automotivos.

O software não será apresentado como ferramenta certificadora nem como substituto de validação, ensaios físicos ou responsabilidade técnica. Cada análise deverá informar seu método, hipóteses, limitações e nível de confiança.

## Estado atual — versão 0.1.0

A versão 0.1.0 contém a fundação inicial do aplicativo: estrutura Electron + React + TypeScript + Vite, navegação por módulos, interface visual e painel inicial de projetos.

**Ainda não estão implementados:** núcleo CAD paramétrico, modelagem 3D real, persistência definitiva de projetos, catálogo técnico completo, montagens mecânicas ou motores de simulação. Os módulos apresentados na interface são uma estrutura inicial, não funcionalidades concluídas.

## Módulos do produto

### Plataforma e projetos
- Project Manager: criação, abertura, duplicação, organização e histórico.
- Project Explorer: arquivos, componentes, conjuntos e documentos.
- Preferências, unidades, configurações e recuperação de sessão.

### Projeto e modelagem
- CAD 2D: desenho técnico, camadas, restrições, cotas e vistas.
- CAD 3D: modelagem de sólidos e superfícies, operações e propriedades geométricas.
- Component Catalog: componentes, materiais, propriedades e modelos reutilizáveis.
- Assembly Studio: montagem de peças, juntas, relações e restrições.
- Invention Studio: desenvolvimento de produtos e mecanismos não automotivos.

### Engenharia automotiva
- Vehicle Builder: configuração e desenvolvimento de veículos.
- Chassis & Structure: arquiteturas estruturais e elementos de suporte.
- Body Designer: carroceria e painéis.
- Powertrain: motor, propulsão e transmissão.
- Sistemas veiculares: suspensão, direção, freios, rodas e pneus.
- Engineering Analysis: cálculos, verificações e relatórios.
- Vehicle Dynamics: estudos de comportamento dinâmico.
- Simulation Lab: análises estruturais, térmicas e físicas, conforme os métodos integrados.
- Simulation Auto Lab: ambiente de experimentação e simulação veicular, com modos Recreativo e Profissional.

### Documentação
- Technical Drawing: vistas, cortes, cotas, escalas, listas de materiais e revisões.
- Exportação de documentos e modelos em formatos compatíveis com cada módulo.

## Princípios técnicos

1. **Geometria real:** ferramentas CAD devem criar e editar geometria, não apenas exibir malhas.
2. **Rastreabilidade:** cálculos e simulações devem registrar entradas, unidades, método, hipóteses e resultados.
3. **Unidades consistentes:** sistema de unidades explícito, conversões controladas e prevenção de mistura dimensional.
4. **Projetos duráveis:** arquivos editáveis, formato versionado, salvamento automático e recuperação.
5. **Interoperabilidade:** importar e exportar formatos técnicos de acordo com a capacidade real de cada módulo.
6. **Validação:** testes automatizados, casos de referência e comparação com resultados conhecidos.
7. **Transparência:** distinguir valores medidos, informados, calculados, estimados e simulados.
8. **Internet opcional:** conexão poderá habilitar sincronização, atualizações e bibliotecas remotas, mas não será requisito para abrir e editar projetos locais.

## Tecnologias em avaliação

- Electron: aplicativo desktop.
- React + TypeScript: interface e lógica de apresentação.
- Three.js: visualização e interação 3D.
- Open CASCADE: candidato a núcleo geométrico CAD.
- SQLite: metadados, histórico e indexação local.
- CalculiX: candidato para análise estrutural por elementos finitos.
- Project Chrono ou alternativa especializada: avaliação para dinâmica multicorpos e veicular.

A presença de uma tecnologia nesta lista não significa que ela já esteja integrada. Cada dependência será testada em uma prova de conceito antes de ser adotada como parte essencial do produto.

## Requisitos de desenvolvimento

- Node.js 20 ou superior
- npm
- macOS para executar e empacotar o aplicativo desktop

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

## Estrutura atual do repositório

- `src/`: interface React.
- `desktop/`: processo principal Electron.
- `docs/`: arquitetura, roadmap e critérios de engenharia.
- `.github/workflows/`: automação de build e validação.

A estrutura será ampliada gradualmente para separar interface, domínio, geometria, cálculos, simulação, persistência e interoperabilidade.

## Roadmap

O roadmap detalhado, com entregas e critérios de conclusão, está em [docs/ROADMAP.md](docs/ROADMAP.md).

Consulte [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para a arquitetura e [docs/ENGINEERING_STANDARDS.md](docs/ENGINEERING_STANDARDS.md) para os critérios técnicos. O histórico de alterações está em [CHANGELOG.md](CHANGELOG.md).
