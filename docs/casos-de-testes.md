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

## HU02 – Edição de Atribuições

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-HU02-001 | Acessar a tela de edição de uma atribuição | Positivo | Alta | ✅ Implementado |
| CT-HU02-002 | Exibir os dados previamente cadastrados no formulário | Funcional | Alta | ✅ Implementado |
| CT-HU02-003 | Alterar a área da atribuição | Positivo | Alta | ✅ Implementado |
| CT-HU02-004 | Atualizar as subáreas ao alterar a área | Funcional | Alta | ✅ Implementado |
| CT-HU02-005 | Alterar a subárea da atribuição | Positivo | Alta | ✅ Implementado |
| CT-HU02-006 | Alterar o colaborador vinculado | Positivo | Alta | ✅ Implementado |
| CT-HU02-007 | Alterar o campo "Atendido por" | Positivo | Média | ✅ Implementado |
| CT-HU02-008 | Alternar entre as modalidades Presencial e Home Office | Funcional | Média | ✅ Implementado |
| CT-HU02-009 | Alterar o Sistema Operacional | Positivo | Média | ✅ Implementado |
| CT-HU02-010 | Alterar a configuração do Pacote Office | Funcional | Média | ✅ Implementado |
| CT-HU02-011 | Alterar o campo Observações | Positivo | Baixa | ✅ Implementado |
| CT-HU02-012 | Adicionar um novo ativo à atribuição | Positivo | Alta | ✅ Implementado |
| CT-HU02-013 | Remover um ativo vinculado | Alternativo | Média | ✅ Implementado |
| CT-HU02-014 | Salvar as alterações da atribuição com sucesso | Positivo | Alta | ✅ Implementado |
| CT-HU02-015 | Cancelar a edição da atribuição | Alternativo | Média | ✅ Implementado |
| CT-HU02-016 | Impedir o salvamento sem o preenchimento do campo obrigatório "Atendido por" | Negativo | Alta | ✅ Implementado |

---

## HU03 – Geração de Termos

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-HU03-001 | Exibir o botão **Gerar Termos** ao selecionar uma atribuição | Funcional | Alta | ✅ Implementado |
| CT-HU03-002 | Selecionar uma atribuição para geração de termos | Positivo | Alta | ✅ Implementado |
| CT-HU03-003 | Abrir o modal de geração de termos | Positivo | Alta | ✅ Implementado |
| CT-HU03-004 | Exibir os tipos de termo disponíveis e o botão **Gerar** | Funcional | Alta | ✅ Implementado |
| CT-HU03-005 | Selecionar o tipo **Termo de Responsabilidade** | Positivo | Alta | ✅ Implementado |
| CT-HU03-006 | Selecionar o tipo **Termo de Empréstimo** | Positivo | Alta | ✅ Implementado |
| CT-HU03-007 | Permitir selecionar apenas um tipo de termo por vez | Funcional | Alta | ✅ Implementado |
| CT-HU03-008 | Fechar o modal pelo botão **X** | Alternativo | Média | ✅ Implementado |
| CT-HU03-009 | Impedir a geração de termos sem selecionar uma atribuição | Negativo | Alta | ✅ Implementado |
| CT-HU03-010 | Impedir a geração de termos sem selecionar um tipo de termo | Negativo | Alta | ✅ Implementado |
| CT-HU03-011 | Gerar um Termo de Responsabilidade | Positivo | Alta | ✅ Implementado |
| CT-HU03-012 | Gerar um Termo de Empréstimo | Positivo | Alta | ✅ Implementado |
| CT-HU03-013 | Validar a estrutura obrigatória do PDF do Termo de Responsabilidade | Funcional | Alta | ✅ Implementado |
| CT-HU03-014 | Validar a estrutura obrigatória do PDF do Termo de Empréstimo | Funcional | Alta | ✅ Implementado |

---

## HU04 – Relatório de Movimentação de Ativos

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-HU04-001 | Acessar a tela de relatório de movimentação de ativos | Positivo | Alta | ✅ Implementado |
| CT-HU04-002 | Exibir os campos de filtro e ações da tela | Funcional | Alta | ✅ Implementado |
| CT-HU04-003 | Exibir mensagem ao pesquisar sem informar filtros | Negativo | Alta | ✅ Implementado |
| CT-HU04-004 | Pesquisar movimentações informando somente a Área | Positivo | Alta | ✅ Implementado |
| CT-HU04-005 | Pesquisar movimentações informando somente o Período | Positivo | Alta | ✅ Implementado |
| CT-HU04-006 | Pesquisar movimentações informando Área e Período | Positivo | Alta | ✅ Implementado |
| CT-HU04-007 | Exibir os resultados da pesquisa | Funcional | Alta | ✅ Implementado |
| CT-HU04-008 | Exibir o agrupamento das movimentações | Funcional | Média | ✅ Implementado |
| CT-HU04-009 | Exibir as colunas obrigatórias da tabela de movimentações | Funcional | Alta | ✅ Implementado |
| CT-HU04-010 | Exibir os registros de movimentação | Funcional | Alta | ✅ Implementado |
| CT-HU04-011 | Gerar o relatório de movimentações em PDF | Positivo | Alta | ✅ Implementado |
| CT-HU04-012 | Validar o conteúdo obrigatório do relatório de movimentações em PDF | Funcional | Alta | ✅ Implementado |

---

## HU05 – Relatório de Atribuições por Área/Subárea

| ID | Cenário | Tipo | Prioridade | Status |
|----|---------|------|------------|--------|
| CT-HU05-001 | Acessar a tela de relatório de atribuições por Área/Subárea | Positivo | Alta | ✅ Implementado |
| CT-HU05-002 | Exibir os filtros e ações da tela | Funcional | Alta | ✅ Implementado |
| CT-HU05-003 | Selecionar o tipo de relatório Sintético | Funcional | Alta | ✅ Implementado |
| CT-HU05-004 | Selecionar o tipo de relatório Analítico | Funcional | Alta | ✅ Implementado |
| CT-HU05-005 | Permitir apenas um tipo de relatório selecionado por vez | Funcional | Alta | ✅ Implementado |
| CT-HU05-006 | Selecionar uma Área | Positivo | Alta | ✅ Implementado |
| CT-HU05-007 | Carregar as Subáreas conforme a Área selecionada | Funcional | Alta | ✅ Implementado |
| CT-HU05-008 | Limpar a Subárea ao remover a Área selecionada | Funcional | Média | ✅ Implementado |
| CT-HU05-009 | Pesquisar atribuições informando apenas a Área | Positivo | Alta | ✅ Implementado |
| CT-HU05-010 | Pesquisar atribuições informando Área e Subárea | Positivo | Alta | ✅ Implementado |
| CT-HU05-011 | Gerar o relatório Sintético em PDF | Positivo | Alta | ✅ Implementado |
| CT-HU05-012 | Gerar o relatório Analítico em PDF | Positivo | Alta | ✅ Implementado |

---

## Status

| Símbolo | Significado |
|----------|-------------|
| ⏳ | Planejado |
| 🚧 | Em desenvolvimento |
| ✅ | Implementado |
| ❌ | Bloqueado |
| ⚠️ | Requer validação |