# Plano de Testes – Inventário CTI

## 1. Identificação do documento

**Projeto:** Inventário CTI  
**Tipo de teste:** Testes funcionais manuais e automatizados E2E  
**Ferramenta principal:** Cypress  
**Responsável:** Amanda Oliveira  
**Ambiente:** QA  
**Status:** Concluído  

---

## 2. Introdução

Este documento apresenta o planejamento dos testes realizados no sistema Inventário CTI.

O projeto contempla a validação dos principais fluxos funcionais da aplicação por meio de testes manuais e automatizados End-to-End, com foco na confiabilidade das funcionalidades, na identificação antecipada de falhas e na documentação dos resultados encontrados.

A automação foi desenvolvida com Cypress, JavaScript e o padrão Page Object Model, buscando organização, reutilização de código e facilidade de manutenção.

---

## 3. Objetivo

O objetivo deste plano de testes é definir a estratégia utilizada para validar os principais fluxos do sistema Inventário CTI, garantindo que:

- as funcionalidades atendam aos critérios de aceitação;
- os fluxos críticos possam ser executados corretamente;
- as validações obrigatórias sejam respeitadas;
- os relatórios e documentos sejam gerados conforme esperado;
- possíveis defeitos, inconsistências e melhorias sejam identificados e documentados;
- a suíte automatizada possa ser executada de forma repetível e confiável.

---

## 4. Escopo dos testes

### 4.1 Funcionalidades incluídas

Os testes contemplam:

- autenticação de usuários;
- cadastro de atribuições;
- edição de atribuições;
- geração de termos;
- relatório de movimentação de ativos;
- relatório de atribuições por Área/Subárea;
- validação de filtros;
- validação de campos obrigatórios;
- carregamento dinâmico de dados;
- geração de relatórios em PDF;
- validação da estrutura e do conteúdo de documentos quando tecnicamente possível;
- identificação de bugs, melhorias de interface, usabilidade e acessibilidade.

### 4.2 Histórias de usuário cobertas

- **HU01 – Cadastro de Atribuições**
- **HU02 – Edição de Atribuições**
- **HU03 – Geração de Termos**
- **HU04 – Relatório de Movimentação de Ativos**
- **HU05 – Relatório de Atribuições por Área/Subárea**

### 4.3 Itens fora do escopo

Não fazem parte do escopo principal:

- testes de carga e desempenho;
- testes de segurança;
- testes de infraestrutura;
- testes diretos de banco de dados;
- compatibilidade completa entre navegadores;
- validações visuais por comparação de imagem;
- validação integral de PDFs cuja resposta não possa ser obtida corretamente pela automação;
- funcionalidades não descritas nas histórias de usuário fornecidas.

---

## 5. Estratégia de testes

A estratégia adotada combina testes manuais e automatizados.

### 5.1 Testes manuais

Os testes manuais foram utilizados para:

- explorar os fluxos da aplicação;
- compreender regras de negócio;
- identificar seletores;
- validar mensagens e comportamentos;
- analisar usabilidade, acessibilidade e interface;
- identificar cenários não explicitamente descritos nos critérios de aceitação;
- registrar bugs e oportunidades de melhoria.

### 5.2 Testes automatizados

Os testes automatizados foram utilizados para:

- validar fluxos críticos;
- executar cenários positivos, negativos e alternativos;
- verificar campos obrigatórios;
- validar filtros e carregamentos dinâmicos;
- confirmar navegação e geração de documentos;
- reduzir o esforço de regressão;
- gerar evidências de execução.

### 5.3 Abordagem de automação

Foi utilizado o padrão Page Object Model, separando:

- seletores;
- ações da página;
- regras de interação;
- cenários de teste.

Também foram utilizados:

- comandos customizados;
- interceptação de requisições;
- validação de URLs;
- leitura de PDFs;
- screenshots em falhas;
- gravação de vídeos das execuções.

---

## 6. Tipos de testes aplicados

### 6.1 Testes funcionais

Validação do comportamento das funcionalidades conforme os critérios de aceitação.

### 6.2 Testes positivos

Validação dos fluxos realizados com dados válidos.

### 6.3 Testes negativos

Validação das restrições, mensagens e comportamentos com dados ausentes ou inválidos.

### 6.4 Testes alternativos

Validação de variações válidas dos fluxos principais.

### 6.5 Testes de regressão

Execução repetida dos cenários automatizados para verificar se alterações não afetaram funcionalidades já validadas.

### 6.6 Testes de integração

Validação de comportamentos que dependem da comunicação entre componentes, como o carregamento de Subáreas após selecionar uma Área.

### 6.7 Testes de usabilidade e interface

Observação de:

- clareza das mensagens;
- organização dos elementos;
- consistência visual;
- comportamento de filtros;
- espaçamentos;
- feedback das ações;
- facilidade de uso.

### 6.8 Testes de acessibilidade

Validação exploratória de:

- navegação por teclado;
- foco visível;
- associação entre campos e labels;
- legibilidade e contraste.

---

## 7. Ambiente de testes

| Item | Configuração |
|------|-------------|
| Ambiente | QA |
| URL base | `http://testeqa.pge.ce.gov.br` |
| Cypress | 15.19.0 |
| Navegador principal | Electron 138 |
| Node.js | 26.3.0 |
| Sistema operacional | macOS |
| Linguagem | JavaScript |
| Execução | Local, modo headless e interativo |

---

## 8. Pré-requisitos

Antes da execução dos testes, deve-se garantir que:

- o ambiente de QA esteja disponível;
- o usuário de teste esteja ativo;
- as credenciais estejam configuradas no `cypress.env.json`;
- os dados necessários para os cenários estejam disponíveis;
- o Node.js esteja instalado;
- as dependências do projeto tenham sido instaladas;
- os endpoints utilizados estejam acessíveis;
- as permissões do usuário sejam suficientes para acessar as funcionalidades.

---

## 9. Dados de teste

Os testes utilizam dados existentes no ambiente de QA.

Exemplos:

- usuário de teste autenticado;
- Área CTI;
- Subáreas carregadas dinamicamente;
- atribuições existentes;
- ativos cadastrados;
- registros de movimentação;
- relatórios disponíveis no ambiente.

Sempre que possível, os testes evitam depender de valores fixos e utilizam:

- primeira opção válida;
- seletores baseados em atributos;
- padrões de texto;
- validações de estrutura;
- dados retornados dinamicamente.

### 9.1 Cuidados com os dados

- evitar alterar registros utilizados por outros testes;
- não depender de quantidade fixa de registros;
- evitar tombos, colaboradores ou IDs estáticos quando não necessário;
- garantir independência entre os cenários;
- limpar arquivos temporários gerados durante os testes.

---

## 10. Critérios de entrada

A execução pode começar quando:

- os requisitos e critérios de aceitação estiverem disponíveis;
- o ambiente de QA estiver acessível;
- as credenciais estiverem funcionando;
- as funcionalidades estiverem implantadas;
- os dados mínimos estiverem cadastrados;
- a estrutura do projeto estiver configurada;
- as dependências estiverem instaladas.

---

## 11. Critérios de saída

A etapa de testes pode ser considerada concluída quando:

- todos os cenários planejados tiverem sido executados;
- todos os testes críticos estiverem aprovados;
- não houver falhas bloqueadoras abertas;
- bugs e melhorias estiverem documentados;
- as limitações técnicas estiverem registradas;
- a suíte automatizada executar sem erros inesperados;
- a documentação estiver atualizada;
- as evidências estiverem organizadas;
- o repositório estiver pronto para execução por terceiros.

---

## 12. Critérios de aprovação e reprovação

### Aprovação

Um cenário é aprovado quando:

- o resultado obtido corresponde ao resultado esperado;
- a funcionalidade respeita os critérios de aceitação;
- não ocorre erro inesperado;
- as informações apresentadas estão corretas;
- a navegação e as validações funcionam corretamente.

### Reprovação

Um cenário é reprovado quando:

- o resultado obtido diverge do esperado;
- ocorre erro na aplicação;
- uma validação obrigatória não é aplicada;
- uma informação obrigatória não é exibida;
- a funcionalidade apresenta comportamento inconsistente;
- a geração de documentos ou relatórios falha.

---

## 13. Priorização dos testes

| Prioridade | Definição |
|------------|-----------|
| Alta | Fluxos críticos, regras obrigatórias e funcionalidades essenciais |
| Média | Comportamentos alternativos, interface e regras de impacto moderado |
| Baixa | Validações complementares e melhorias de menor impacto |

São considerados prioritários:

- autenticação;
- cadastro e edição de atribuições;
- validação de campos obrigatórios;
- geração de termos;
- geração de relatórios;
- filtros utilizados nos relatórios;
- carregamento das Subáreas;
- geração de PDFs.

---

## 14. Riscos e limitações

### 14.1 Dependência do ambiente

Os testes utilizam dados do ambiente de QA. Alterações, exclusões ou indisponibilidade podem afetar os resultados.

### 14.2 Dados dinâmicos

A quantidade de atribuições, ativos e movimentações pode variar. Por isso, os testes evitam validar valores absolutos sempre que possível.

### 14.3 Carregamento assíncrono

Algumas funcionalidades dependem de requisições AJAX, o que pode gerar instabilidade caso o ambiente esteja lento.

### 14.4 Cache HTTP

Algumas requisições podem retornar status `304`, embora a funcionalidade esteja operando corretamente.

### 14.5 PDFs

Alguns PDFs puderam ser lidos e validados pela automação. Em um dos relatórios, o endpoint retornou `[]` quando acessado com `cy.request()`, apesar de funcionar corretamente por meio do navegador.

Nesse caso, foram validados:

- o fluxo real do usuário;
- o link de geração;
- os parâmetros da URL;
- a abertura da página do PDF.

A limitação foi documentada e o conteúdo do arquivo não foi validado automaticamente.

### 14.6 Dependência de registros existentes

Alguns cenários precisam de atribuições, ativos ou movimentações previamente cadastrados.

---

## 15. Tratamento de falhas

Quando uma falha é identificada, devem ser registrados:

- título;
- funcionalidade afetada;
- ambiente;
- pré-condições;
- passos para reprodução;
- resultado atual;
- resultado esperado;
- severidade;
- prioridade;
- screenshot ou vídeo;
- logs relevantes;
- request e response, quando aplicável.

Os defeitos e melhorias encontrados estão registrados em:

```text
docs/melhorias.md
```

---

## 16. Evidências

As evidências podem incluir:

- screenshots;
- vídeos do Cypress;
- logs de execução;
- resultados do terminal;
- PDFs gerados;
- imagens de bugs e melhorias;
- registros de requests e responses.

Sugestão de organização:

```text
docs/
└── evidencias/
    ├── login/
    ├── hu01/
    ├── hu02/
    ├── hu03/
    ├── hu04/
    └── hu05/
```

---

## 17. Resultados esperados da automação

A suíte deve:

- executar os cenários de forma independente;
- permitir execução completa ou por spec;
- gerar vídeos das execuções;
- gerar screenshots em caso de falha;
- produzir resultados claros no terminal;
- permitir fácil manutenção dos seletores;
- apoiar futuras execuções de regressão.

---

## 18. Comandos de execução

### Abrir o Cypress

```bash
npx cypress open
```

### Executar toda a suíte

```bash
npx cypress run
```

### Executar uma spec específica

```bash
npx cypress run --spec "cypress/e2e/relatorios/movimentacao.cy.js"
```

---

## 19. Entregáveis

Os entregáveis do projeto incluem:

- código dos testes automatizados;
- Page Objects;
- configurações do Cypress;
- casos de teste;
- plano de testes;
- documentação de bugs e melhorias;
- README com instruções de execução;
- screenshots e vídeos de evidência;
- histórico de commits;
- repositório versionado.

---

## 20. Responsabilidades

| Responsabilidade | Responsável |
|------------------|-------------|
| Planejamento dos testes | Amanda Oliveira |
| Criação dos casos de teste | Amanda Oliveira |
| Execução manual | Amanda Oliveira |
| Desenvolvimento da automação | Amanda Oliveira |
| Registro de bugs e melhorias | Amanda Oliveira |
| Organização das evidências | Amanda Oliveira |
| Documentação final | Amanda Oliveira |

---

## 21. Considerações finais

A estratégia aplicada buscou validar não apenas os fluxos funcionais descritos nas histórias de usuário, mas também aspectos de usabilidade, acessibilidade, consistência da interface e testabilidade da aplicação.

A combinação de testes manuais e automatizados permitiu ampliar a cobertura, identificar riscos, documentar limitações e construir uma suíte reutilizável para futuras execuções de regressão.