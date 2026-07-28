# Casos de Teste

## Legenda

| Tipo | Descrição |
|------|-----------|
| Positivo | Fluxo realizado com dados válidos |
| Negativo | Fluxo realizado com dados inválidos |
| Alternativo | Variação válida do fluxo principal |
| Funcional | Validação de regra de negócio |

---

## Autenticação

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-LOGIN-001 | Login com credenciais válidas | Positivo | Alta | `login/login.cy.js` | ⏳ Planejado |
| CT-LOGIN-002 | Login com credenciais inválidas | Negativo | Alta | `login/login.cy.js` | ⏳ Planejado |
| CT-LOGIN-003 | Login com e-mail inválido | Negativo | Média | `login/login.cy.js` | ⏳ Planejado |

---

## HU01 – Cadastro de Atribuições

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-HU01-001 | Cadastrar atribuição com dados válidos | Positivo | Alta | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU01-002 | Validar campos obrigatórios | Negativo | Alta | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU01-003 | Cancelar cadastro | Alternativo | Média | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU01-004 | Validar dependência Área/Subárea | Funcional | Alta | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU01-005 | Validar comportamento do Pacote Office | Funcional | Alta | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU01-006 | Vincular múltiplos ativos | Positivo | Alta | `atribuicoes/cadastro-atribuicao.cy.js` | ⏳ Planejado |

---

## HU02 – Editar Atribuições

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-HU02-001 | Editar uma atribuição existente | Positivo | Alta | `atribuicoes/editar-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU02-002 | Remover ativo com defeito | Positivo | Alta | `atribuicoes/editar-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU02-003 | Substituir um ativo | Positivo | Alta | `atribuicoes/editar-atribuicao.cy.js` | ⏳ Planejado |
| CT-HU02-004 | Cancelar edição | Alternativo | Média | `atribuicoes/editar-atribuicao.cy.js` | ⏳ Planejado |

---

## HU03 – Geração de Termos

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-HU03-001 | Gerar Termo de Responsabilidade | Positivo | Alta | `atribuicoes/gerar-termos.cy.js` | ⏳ Planejado |
| CT-HU03-002 | Gerar Termo de Empréstimo | Positivo | Alta | `atribuicoes/gerar-termos.cy.js` | ⏳ Planejado |
| CT-HU03-003 | Fechar modal sem gerar termo | Alternativo | Média | `atribuicoes/gerar-termos.cy.js` | ⏳ Planejado |

---

## HU04 – Relatório de Movimentação

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-HU04-001 | Filtrar movimentações por área | Positivo | Alta | `relatorios/movimentacao.cy.js` | ⏳ Planejado |
| CT-HU04-002 | Filtrar movimentações por período | Positivo | Alta | `relatorios/movimentacao.cy.js` | ⏳ Planejado |
| CT-HU04-003 | Pesquisar período sem resultados | Negativo | Média | `relatorios/movimentacao.cy.js` | ⏳ Planejado |
| CT-HU04-004 | Gerar relatório PDF | Positivo | Alta | `relatorios/movimentacao.cy.js` | ⏳ Planejado |

---

## HU05 – Relatório de Atribuições por Área

| ID | Cenário | Tipo | Prioridade | Arquivo | Status |
|----|----------|------|------------|----------|--------|
| CT-HU05-001 | Consultar atribuições por área | Positivo | Alta | `relatorios/atribuicoes-area.cy.js` | ⏳ Planejado |
| CT-HU05-002 | Gerar relatório PDF | Positivo | Alta | `relatorios/atribuicoes-area.cy.js` | ⏳ Planejado |

---

## Status

| Símbolo | Significado |
|----------|-------------|
| ⏳ | Planejado |
| 🚧 | Em desenvolvimento |
| ✅ | Implementado |
| ❌ | Bloqueado |
| ⚠️ | Requer validação manual |