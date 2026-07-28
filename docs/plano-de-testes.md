# Plano de Testes — Inventário CTI

## 1. Objetivo

Validar as principais funcionalidades do sistema Inventário CTI por meio de testes manuais e automatizados com Cypress, garantindo a qualidade dos fluxos de atribuição de ativos, edição, geração de termos e relatórios.

---

## 2. Escopo

Serão testadas as seguintes funcionalidades:

- Autenticação do usuário;
- Cadastro de atribuições;
- Edição de atribuições;
- Vinculação, remoção e substituição de ativos;
- Geração de Termo de Responsabilidade;
- Geração de Termo de Empréstimo;
- Relatório de movimentação de ativos;
- Relatório de atribuições por área;
- Validação de campos obrigatórios;
- Geração e validação básica de documentos PDF.

---

## 3. Fora do escopo

Não serão realizados:

- Testes de carga ou estresse;
- Pentest ou testes aprofundados de segurança;
- Testes em todos os navegadores;
- Testes de aplicações móveis;
- Validação de infraestrutura;
- Testes de API sem documentação disponível.

---

## 4. Abordagem

A estratégia será baseada nas histórias de usuário e nos riscos dos fluxos
principais.

Serão utilizados:

- Testes exploratórios manuais;
- Testes funcionais;
- Cenários positivos;
- Cenários negativos;
- Testes de interface;
- Testes de regressão automatizados;
- Validação básica dos PDFs gerados.

Os fluxos mais críticos terão prioridade:

1. Cadastro de atribuição;
2. Edição de atribuição;
3. Vinculação e remoção de ativos;
4. Persistência das informações;
5. Geração de termos;
6. Consulta e geração de relatórios.

---

## 5. Técnicas de teste

Serão aplicadas, quando adequadas:

- Particionamento de equivalência;
- Análise de valores limite;
- Tabela de decisão;
- Transição de estado;
- Testes baseados em risco.

Exemplos:

- Campos preenchidos e não preenchidos;
- Período válido, inválido e sem resultados;
- Atribuição para colaborador ou subárea;
- Pacote Office marcado ou desmarcado;
- Ativo disponível, atribuído ou com defeito.

---

## 6. Ferramentas

| Ferramenta | Finalidade |
|---|---|
| Cypress | Automação dos testes E2E |
| JavaScript | Implementação dos testes |
| Node.js e npm | Execução e dependências |
| Chrome | Navegação e execução |
| DevTools | Inspeção de elementos e requisições |
| Git e GitHub | Versionamento e entrega |
| Markdown | Documentação |
| Screenshots e vídeos | Evidências |

---

## 7. Ambiente

- **Aplicação:** Inventário CTI;
- **Tipo de ambiente:** Ambiente de testes disponibilizado;
- **Navegador principal:** Google Chrome;
- **Resolução padrão:** 1440 × 900;
- **Sistema operacional utilizado:** macOS;
- **Framework:** Cypress 15.19.0.

As credenciais devem ser armazenadas localmente e não versionadas no
repositório.

---

## 8. Dados necessários

Para os testes, será necessário que o ambiente possua:

- Usuário válido;
- Área e subárea cadastradas;
- Colaborador disponível;
- Ativo disponível;
- Atribuição existente;
- Ativo atribuído;
- Movimentações cadastradas;
- Período sem movimentações.

Como o ambiente pode ser compartilhado, os testes deverão evitar dependência
exclusiva de dados fixos.

---

## 9. Critérios de entrada

Os testes poderão ser iniciados quando:

- O ambiente estiver disponível;
- As credenciais estiverem válidas;
- Os requisitos e critérios de aceitação estiverem acessíveis;
- Os dados mínimos necessários existirem;
- O projeto Cypress estiver configurado;
- Os cenários prioritários estiverem documentados.

---

## 10. Critérios de saída

A execução será considerada concluída quando:

- Os fluxos de prioridade alta forem executados;
- Os critérios de aceitação principais estiverem cobertos;
- Houver cenários positivos e negativos;
- As falhas encontradas estiverem documentadas;
- As evidências estiverem disponíveis;
- O README possuir instruções de instalação e execução;
- A suíte puder ser executada pelo avaliador.

---

## 11. Critérios de suspensão

Os testes poderão ser suspensos quando:

- O ambiente estiver indisponível;
- O login estiver bloqueado;
- Não houver dados mínimos;
- Um defeito bloqueador impedir os demais fluxos;
- A execução puder comprometer dados compartilhados.

---

## 12. Estratégia de automação

A suíte será organizada por funcionalidade:

```text
cypress/
├── e2e/
│   ├── login/
│   ├── atribuicoes/
│   └── relatorios/
├── fixtures/
├── pages/
└── support/