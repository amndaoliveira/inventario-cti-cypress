# Casos de Teste

## Legenda

| Tipo | Descrição |
|------|-----------|
| Positivo | Fluxo realizado com dados válidos |
| Negativo | Fluxo realizado com dados inválidos |
| Alternativo | Variação válida do fluxo principal |
| Funcional | Validação de comportamento ou regra do sistema |

---

## Autenticação

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-LOGIN-001 | Login com credenciais válidas | Positivo | Alta | ✅ Implementado |
| CT-LOGIN-002 | Login com credenciais inválidas | Negativo | Alta | ✅ Implementado |

---

## HU01 – Cadastro de Atribuições

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-HU01-001 | Acessar a tela de nova atribuição | Positivo | Alta | ✅ Implementado |
| CT-HU01-002 | Exibir os campos principais do formulário | Funcional | Alta | ✅ Implementado |
| CT-HU01-003 | Selecionar uma área | Positivo | Alta | ✅ Implementado |
| CT-HU01-004 | Carregar as subáreas relacionadas à área selecionada | Funcional | Alta | ✅ Implementado |
| CT-HU01-005 | Selecionar uma subárea após escolher a área | Positivo | Alta | ✅ Implementado |
| CT-HU01-006 | Exibir o campo de colaborador disponível para seleção | Funcional | Média | ✅ Implementado |
| CT-HU01-007 | Selecionar um colaborador | Positivo | Alta | ✅ Implementado |
| CT-HU01-008 | Exibir “Sem usuário” ao selecionar essa opção | Alternativo | Média | ✅ Implementado |
| CT-HU01-009 | Exibir “Subárea” ao selecionar essa opção | Alternativo | Média | ✅ Implementado |
| CT-HU01-010 | Alternar entre as modalidades Presencial e Home Office | Funcional | Média | ✅ Implementado |
| CT-HU01-011 | Selecionar um Sistema Operacional | Positivo | Média | ✅ Implementado |
| CT-HU01-012 | Habilitar o campo Pacote Office ao marcar o checkbox | Funcional | Média | ✅ Implementado |
| CT-HU01-013 | Evidenciar ausência de opções no campo Pacote Office | Funcional | Média | ⚠️ Requer validação |
| CT-HU01-014 | Preencher o campo Observações | Positivo | Baixa | ✅ Implementado |
| CT-HU01-015 | Exibir os campos para vincular um ativo | Funcional | Alta | ✅ Implementado |
| CT-HU01-016 | Selecionar um ativo pelo tombo | Positivo | Alta | ✅ Implementado |
| CT-HU01-017 | Preencher os dados do ativo ao selecionar um tombo | Funcional | Alta | ✅ Implementado |
| CT-HU01-018 | Alterar o tipo de vínculo do ativo | Funcional | Média | ✅ Implementado |
| CT-HU01-019 | Remover um ativo adicionado | Alternativo | Média | ✅ Implementado |
| CT-HU01-020 | Salvar uma atribuição com sucesso | Positivo | Alta | ✅ Implementado |
| CT-HU01-021 | Cancelar o cadastro de uma atribuição | Alternativo | Média | ✅ Implementado |
| CT-HU01-022 | Impedir o salvamento sem o preenchimento dos campos obrigatórios | Negativo | Alta | ✅ Implementado |
| CT-HU01-023 | Exibir erro ao tentar cadastrar um ativo já vinculado | Negativo | Alta | ✅ Implementado |

---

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
| ⚠️ | Requer validação |