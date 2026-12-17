# Padrões de engenharia e validação

Estes requisitos definem quando o AUTOLAB X pode apresentar uma ferramenta ou resultado como técnico.

## Dados e unidades
- Toda grandeza física tem unidade explícita.
- Conversões são centralizadas e testadas.
- Não misturar grandezas incompatíveis.
- Dados ausentes não são substituídos silenciosamente por suposições.
- Registrar origem: informado, medido, importado, calculado ou estimado.

## Materiais e componentes
- Propriedades indicam unidade, fonte e condições relevantes.
- Distinguir valores nominais, faixas típicas e medições.
- Registrar origem e versão dos componentes importados.
- Não atribuir resistência, limite de fadiga ou certificação sem fonte verificável.

## Cálculos
Cada cálculo registra entradas e unidades, equações ou método, hipóteses, versão do algoritmo, resultado e avisos ou incertezas conhecidos.

## Simulações
- Diferenciar visualização, estimativa analítica e simulação numérica.
- Registrar solver, versão, malha, condições de contorno, materiais e parâmetros.
- Verificar convergência e qualidade da malha quando aplicável.
- Validar com casos de referência antes de divulgar resultados como confiáveis.
- Sinalizar configurações incompletas e inconsistências físicas.
- Não tratar uma simulação isolada como comprovação de segurança de um veículo real.

## Desenhos técnicos
- Cotas derivam da geometria do projeto.
- Escala, unidades, projeção, revisão e identificação são explícitas.
- Não inventar tolerâncias ou especificações.
- Alterações no modelo devem identificar desenhos desatualizados.

## Testes e qualidade
- Testes unitários para cálculos, unidades e regras geométricas.
- Testes de integração para persistência, importação/exportação e solvers.
- Casos de referência com resultados esperados e tolerâncias documentadas.
- Testes de regressão em projetos de versões anteriores.
- Logs técnicos sem exposição desnecessária de conteúdo privado.

## Linguagem da interface
- **Calculado:** resultado de equação implementada.
- **Estimado:** aproximação com hipóteses explícitas.
- **Simulado:** resultado produzido por solver/modelo.
- **Informado:** dado fornecido pelo usuário.
- **Medido:** dado proveniente de medição identificada.

Evitar termos como "precisão profissional", "certificado" ou "validado" sem evidência correspondente.
