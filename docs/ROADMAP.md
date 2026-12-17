# Roadmap de desenvolvimento

O AUTOLAB X será construído como uma plataforma de engenharia profissional. As versões são marcos de entrega, não promessas de prazo. Cada etapa depende de testes e critérios de aceite.

## 0.1.0 — Fundação inicial
**Estado:** concluída como base visual e desktop inicial.
- Estrutura Electron, React, TypeScript e Vite.
- Navegação e painel inicial de projetos.

## 0.2.0 — Engineering Core e CAD 2D
**Estado:** implementado no repositório; validação local/macOS e CI pendentes.
- Domínio tipado de projetos e documentos 2D.
- Persistência local por Electron IPC e armazenamento JSON atômico.
- Fallback localStorage no navegador.
- CAD 2D vetorial com linha, retângulo e círculo.
- Seleção, edição de propriedades, cores e exclusão.
- Conversão de unidades mm, cm, m e polegadas.
- Salvamento automático.
**Limites conhecidos:** sem undo/redo, cotagem técnica, restrições geométricas, DXF ou impressão PDF nesta versão.

## 0.3.0 — CAD 2D técnico
- Camadas, cotas, snaps, grade configurável e precisão.
- Seleção múltipla, copiar/colar, mover e transformar.
- Undo/redo e histórico de operações.
- Folhas, escalas e vistas.
- Importação/exportação DXF/SVG conforme suporte validado.
**Aceite:** desenhos editáveis, cotas coerentes e testes geométricos.

## 0.4.0 — Núcleo CAD 3D
- Prova de conceito e integração do núcleo geométrico.
- Criação e edição de sólidos e superfícies.
- Extrusão, revolução, cortes e booleanas.
- Transformações, medições e vistas.
- Histórico de operações quando suportado.
- Importação/exportação inicial.
**Aceite:** operações verificadas e persistência/reabertura sem perda da geometria.

## 0.5.0 — Materiais e Component Catalog
- Biblioteca de materiais com propriedades documentadas.
- Componentes paramétricos reutilizáveis.
- Dimensões, massa, densidade e metadados técnicos.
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
- Dimensões e distribuição de massa.
- Integração com catálogo e Assembly Studio.
**Aceite:** veículo composto por peças e conjuntos reais, com propriedades consultáveis.

## 0.8.0 — Sistemas automotivos
- Powertrain e transmissão.
- Suspensão e direção.
- Freios, rodas e pneus.
- Carroceria e Body Designer.
- Regras de compatibilidade e interfaces.
**Aceite:** incompatibilidades e dados ausentes identificados por regras explícitas.

## 0.9.0 — Engineering Analysis
- Propriedades de massa e centro de gravidade.
- Relações mecânicas e balanços.
- Cálculos de potência, torque e transmissão.
- Verificações dimensionais.
- Relatórios com fórmulas, entradas, unidades e hipóteses.
**Aceite:** casos de referência, testes e rastreabilidade.

## 0.10.0 — Simulação física e estrutural
- Integração de solver estrutural.
- Preparação de geometria e malha.
- Condições de contorno, cargas e materiais.
- Tensões e deformações conforme solver validado.
- Estudos térmicos se suportados.
**Aceite:** comparação com referências e avisos sobre malha, condições e limites.

## 0.11.0 — Vehicle Dynamics e Simulation Auto Lab
- Modelos de dinâmica veicular e multicorpos.
- Parâmetros de pneus, suspensão, direção e massa.
- Cenários controlados e telemetria.
- Modo Recreativo com simplificações identificadas.
- Modo Profissional com modelos físicos e relatórios.
- Desgaste e falhas modelados causalmente, nunca sorteados sem fundamento.
**Aceite:** cenários repetíveis e resultados confrontados com referências.

## 0.12.0 — Technical Drawing e interoperabilidade
- Vistas ortográficas, cortes e detalhes.
- Cotas extraídas da geometria.
- Lista de materiais, legenda, escala e revisão.
- PDF e formatos técnicos suportados.
**Aceite:** pranchas coerentes com o modelo e cotas verificadas.

## 0.13.0 — Integração e qualidade
- Fluxo completo do projeto à documentação.
- Testes de regressão, desempenho e recuperação.
- Auditoria de unidades, migrações e integridade.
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
