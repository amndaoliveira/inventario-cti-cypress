# Inventário CTI - Automação de Testes

Projeto de automação de testes End-to-End (E2E) desenvolvido com Cypress para validar os principais fluxos do sistema **Inventário CTI**.

A automação foi construída utilizando o padrão **Page Object Model (POM)**, priorizando organização, reutilização de código e facilidade de manutenção dos testes.

> **Status do projeto:** ✅ Concluído

---

# Tecnologias utilizadas

- Cypress 15
- JavaScript (ES6+)
- Node.js
- Git / GitHub

---

# Estrutura do projeto

```text
.
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   ├── pages/
│   ├── reports/
│   ├── screenshots/
│   ├── support/
│   └── videos/
│
├── docs/
│   ├── plano-testes.md
│   ├── melhorias.md
│   └── casos-de-teste.md
│
├── cypress.config.js
├── package.json
└── README.md
```

---

# Funcionalidades automatizadas

O projeto contempla a automação dos principais fluxos da aplicação:

- Login
- HU01 – Cadastro de Atribuições
- HU02 – Consulta de Ativos
- HU03 – Relatório de Ativos
- HU04 – Relatório de Movimentação de Ativos
- HU05 – Relatório de Atribuições por Área/Subárea

---

# Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js 18+ instalado
- npm
- Git

---

# Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Acesse a pasta do projeto:

```bash
cd inventario-cti-cypress
```

Instale as dependências:

```bash
npm install
```

---

# Configuração

Configure as credenciais da aplicação no arquivo:

```text
cypress.env.json
```

Exemplo:

```json
{
  "email": "usuario@email.com",
  "password": "senha"
}
```

---

# Execução dos testes

### Abrir o Cypress

```bash
npx cypress open
```

### Executar todos os testes

```bash
npx cypress run
```

### Executar uma suíte específica

```bash
npx cypress run --spec "cypress/e2e/relatorios/movimentacao.cy.js"
```

---

# Boas práticas adotadas

- Page Object Model (POM)
- Custom Commands
- Reutilização de componentes
- Organização por funcionalidades (HU)
- Testes independentes
- Uso de interceptação de requisições quando necessário
- Evidências automáticas (screenshots e vídeos em caso de falha)

---

# Documentação

A documentação do projeto encontra-se na pasta **docs/** e inclui:

- Plano de Testes
- Casos de Teste
- Melhorias identificadas na aplicação

---

# Observações

Durante o desenvolvimento da automação foram identificadas oportunidades de melhoria na aplicação, registradas no documento **docs/melhorias.md**.

Também foi identificada uma limitação na validação automatizada do conteúdo dos relatórios em PDF. Embora os arquivos sejam gerados corretamente pela aplicação através da interface, o endpoint utilizado para download não retorna um conteúdo compatível com a leitura via `cy.request()`, impossibilitando a validação automatizada do conteúdo do PDF.

---

# Autor

**Amanda Oliveira**

QA Engineer | Testes Manuais e Automatizados