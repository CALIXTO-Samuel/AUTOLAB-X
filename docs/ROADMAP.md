# Roadmap de desenvolvimento

O AUTOLAB X será construído como uma plataforma de engenharia profissional. As versões são marcos de entrega, não promessas de prazo. Cada etapa depende de testes e critérios de aceite.

## 0.1.0 — Fundação inicial
**Estado:** base inicial registrada no repositório.
- Estrutura Electron, React, TypeScript e Vite.
- Navegação inicial e identidade visual.
- Painel inicial de projetos.
- Estrutura preliminar de módulos.
**Limite:** ainda não é um CAD funcional e não contém simulação física.

## 0.2.0 — Fundação técnica e gerenciamento de projetos
- Separação de camadas e módulos.
- Formato nativo de projeto versionado.
- Persistência confiável, abertura, salvamento, duplicação e recuperação.
- Histórico de revisões e migração de documentos.
- Sistema de unidades e propriedades.
- Provas de conceito de núcleo geométrico e empacotamento macOS.
**Aceite:** criar, salvar, fechar, reabrir e migrar projetos de teste sem perda; validar a prova de conceito CAD antes de fixar a tecnologia.

## 0.3.0 — CAD 2D
- Primitivas geométricas, seleção e edição.
- Camadas, transformações, restrições e cotas.
- Grade, precisão e snaps.
- Vistas e folhas técnicas.
- Importação/exportação inicial conforme suporte validado.
**Aceite:** desenhos editáveis, cotas coerentes, undo/redo e testes geométricos.

## 0.4.0 — CAD 3D
- Criação e edição de sólidos e superfícies.
- Extrusão, revolução, cortes e booleanas.
- Transformações e medições.
- Vistas ortográficas e perspectiva.
- Histórico de operações, conforme suporte do núcleo.
- Importação/exportação inicial.
**Aceite:** operações verificadas e persistência/reabertura sem perda da geometria.

## 0.5.0 — Materiais e Component Catalog
- Biblioteca de materiais com propriedades documentadas.
- Componentes paramétricos reutilizáveis.
- Dimensões, massa, densidade e propriedades técnicas.
- Origem e licença de cada asset.
- Importação de modelos próprios.
**Aceite:** peças reutilizáveis mantendo propriedades e unidades.

## 0.6.0 — Assembly Studio
- Montagem de peças e submontagens.
- Restrições e juntas mecânicas.
- Hierarquia de conjuntos.
- Detecção de interferências.
- Lista de materiais e propriedades agregadas.
**Aceite:** montagens persistentes e relatórios reproduzíveis.

## 0.7.0 — Vehicle Builder e estruturas
- Categorias e configurações de veículos.
- Arquiteturas de chassi e estrutura.
- Posicionamento de componentes.
- Dimensões principais e distribuição de massa.
- Integração com catálogo e Assembly Studio.
**Aceite:** veículo composto por peças e conjuntos reais, com dimensões e propriedades consultáveis.

## 0.8.0 — Sistemas automotivos
- Powertrain e transmissão.
- Suspensão e direção.
- Freios, rodas e pneus.
- Carroceria e Body Designer.
- Regras de compatibilidade e interfaces.
**Aceite:** configurações verificadas por regras explícitas, com incompatibilidades e dados ausentes identificados.

## 0.9.0 — Engineering Analysis
- Propriedades de massa e centro de gravidade.
- Relações mecânicas e balanços.
- Cálculos de potência, torque e transmissão.
- Verificações dimensionais e de consistência.
- Relatórios com fórmulas, entradas, unidades e hipóteses.
**Aceite:** casos de referência, testes unitários e rastreabilidade.

## 0.10.0 — Simulação física e estrutural
- Integração experimental de solver estrutural.
- Preparação de geometria e malha.
- Condições de contorno, cargas e materiais.
- Tensões e deformações, conforme solver validado.
- Estudos térmicos quando houver suporte.
- Exportação de resultados.
**Aceite:** comparação com casos de referência e avisos sobre malha, condições e limites do modelo.

## 0.11.0 — Vehicle Dynamics e Simulation Auto Lab
- Modelos de dinâmica veicular e multicorpos.
- Parâmetros de pneus, suspensão, direção e massa.
- Cenários controlados, telemetria e repetibilidade.
- Modo Recreativo: experimentação acessível, com simplificações identificadas.
- Modo Profissional: modelos físicos, configurações explícitas e relatórios.
- Desgaste e falhas somente quando representados por modelos causais definidos.
**Aceite:** cenários repetíveis e resultados confrontados com referências.

## 0.12.0 — Technical Drawing e interoperabilidade
- Vistas ortográficas, cortes e detalhes.
- Cotas extraídas da geometria.
- Lista de materiais, legenda, escala, revisão e identificação.
- Exportação PDF e formatos técnicos suportados.
- Importação/exportação CAD com limitações documentadas.
**Aceite:** pranchas coerentes com o modelo e cotas verificadas.

## 0.13.0 — Integração e qualidade
- Fluxo completo do projeto até documentação.
- Testes de regressão, desempenho e recuperação.
- Auditoria de unidades, migrações e integridade.
- Melhorias de acessibilidade e usabilidade.
- Atualizações e serviços online opcionais.
- Documentação de usuário e desenvolvedor.

## 1.0.0 — Primeira versão estável
Somente quando os fluxos principais estiverem implementados e testados; projetos puderem ser salvos, reabertos e migrados; CAD e montagens forem verificáveis; cálculos e simulações tiverem casos de validação; exportações forem confiáveis; limitações estiverem documentadas; e o aplicativo estiver empacotado e testado no macOS.

## Regras de evolução
- Nenhum módulo será concluído apenas por possuir uma tela.
- Não apresentar resultados fictícios como cálculos reais.
- Avaliar tecnologias candidatas em provas de conceito.
- Atualizar CHANGELOG.md em cada versão.
- Mudanças no formato de projeto exigem migração e testes.
- Priorizar confiabilidade técnica, não quantidade de recursos.
