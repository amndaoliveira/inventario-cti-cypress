# Melhorias, Defeitos e Observações Identificadas

Este documento reúne os defeitos, inconsistências, oportunidades de melhoria e observações identificadas durante a execução dos testes manuais e automatizados do sistema **Inventário CTI**.

As ocorrências foram registradas durante a validação das histórias de usuário e estão acompanhadas, sempre que possível, de evidências em imagem ou vídeo.

---

# Legenda

| Classificação | Descrição |
|---------------|-----------|
| Defeito | Comportamento incorreto da aplicação |
| Melhoria | Sugestão de melhoria de usabilidade, interface ou experiência do usuário |
| Observação Técnica | Informação relevante para manutenção ou automação |
| Limitação da Automação | Restrição encontrada durante a automação, sem representar defeito da aplicação |

---

# Severidade

| Severidade | Descrição |
|------------|-----------|
| Alta | Compromete um fluxo crítico |
| Média | Impacta a utilização da funcionalidade |
| Baixa | Ajustes visuais, textuais ou de experiência |

---

# Login

## DEF-LOGIN-001 – Sistema realiza tentativa de autenticação com campos obrigatórios vazios

**Classificação:** Defeito Funcional

**Severidade:** Média

### Passos para reprodução

1. Acessar a tela de Login;
2. Não preencher os campos **E-mail** e **Senha**;
3. Clicar no botão **Entrar**.

### Comportamento atual

Mesmo com os campos obrigatórios vazios, o botão **Entrar** permanece habilitado.

Ao clicar no botão, o sistema envia a requisição de autenticação e exibe a mensagem:

> "E-mail ou senha incorretos."

### Resultado esperado

Antes de realizar a autenticação, o sistema deve validar os campos obrigatórios.

Caso algum deles esteja vazio, deve:

- impedir o envio da requisição;
- solicitar o preenchimento dos campos obrigatórios;
- destacar visualmente os campos inválidos.

### Impacto

A mensagem apresentada é incoerente com o cenário, pois informa credenciais inválidas quando nenhuma informação foi fornecida.

Além disso, uma requisição desnecessária é enviada ao backend.

### Evidências

![Login vazio](./evidencias/login/evidencia-login-001.png)

---

## DEF-LOGIN-002 – Erro ortográfico na mensagem institucional da tela de Login

**Classificação:** Defeito Textual

**Severidade:** Baixa

### Comportamento atual

A tela de Login apresenta a seguinte mensagem institucional:

> Bem-vindo!
>
> Serviço disponibilizado para o gerenciamento de Ativos
> que compôem o parque tecnológico da PGE.

### Problemas identificados

- A palavra **"compôem"** está grafada incorretamente; o correto é **"compõem"**;
- O termo **"Ativos"** está com inicial maiúscula sem necessidade, caso não represente uma nomenclatura oficial;
- A quebra de linha prejudica a fluidez da leitura.

### Resultado esperado

Apresentar o texto revisado:

> Bem-vindo!
>
> Serviço disponibilizado para o gerenciamento dos ativos que compõem o parque tecnológico da PGE.

### Impacto

Erros ortográficos e inconsistências textuais comprometem a percepção de qualidade e profissionalismo da aplicação.

### Evidências

![Texto Login](./evidencias/login/evidencia-login-002.png)

---

## MEL-LOGIN-001 – Disponibilizar funcionalidade de recuperação de senha

**Classificação:** Melhoria

**Severidade:** Média

### Comportamento atual

A tela de Login não possui opção para recuperação de senha.

### Resultado esperado

Disponibilizar a funcionalidade **"Esqueci minha senha"**, permitindo que o usuário redefina sua senha de forma autônoma.

### Impacto

Reduz chamados de suporte e melhora a experiência do usuário.

---

## MEL-LOGIN-002 – Disponibilizar opção para visualizar a senha

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

O campo de senha não permite visualizar o conteúdo digitado.

### Resultado esperado

Adicionar um mecanismo para alternar entre exibir e ocultar a senha durante o preenchimento.

### Impacto

Reduz erros de digitação e melhora a usabilidade da tela de Login.

---

## MEL-LOGIN-003 – Disponibilizar opção "Manter conectado"

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

A autenticação é perdida ao encerrar a sessão do navegador, exigindo um novo login em acessos futuros.

### Resultado esperado

Disponibilizar a opção **"Manter conectado"**, permitindo preservar a sessão do usuário entre acessos, conforme as políticas de segurança da aplicação.

### Impacto

Proporciona uma experiência de uso mais prática e reduz a necessidade de autenticações recorrentes.

---

## MEL-LOGIN-004 – Melhorar o feedback visual durante a autenticação

**Classificação:** Melhoria

**Severidade:** Média

### Comportamento atual

Ao clicar no botão **Entrar**, seu estado visual é alterado (aparenta ficar "apagado"), indicando que o clique foi registrado. Entretanto, não há nenhum indicador informando que a autenticação está sendo processada.

Durante esse período, o usuário não consegue identificar se a solicitação está em andamento, o que pode gerar dúvidas e incentivar novos cliques.

### Resultado esperado

Apresentar um feedback visual durante o processamento da autenticação, por exemplo:

- exibição de um indicador de carregamento (spinner);
- alteração visual do botão durante o processamento.

### Impacto

Um feedback visual mais claro melhora a experiência do usuário e torna o comportamento da aplicação mais previsível.

### Evidências

![Feedback durante autenticação](./evidencias/login/evidencia-login-004.png)

---

## MEL-LOGIN-005 – Melhorar a transição entre a autenticação e o Dashboard

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

Após informar credenciais válidas e clicar em **Entrar**, a autenticação é concluída com sucesso. Entretanto, durante o redirecionamento para o Dashboard, a tela apenas "pisca" rapidamente, sem apresentar qualquer indicação de carregamento ou confirmação de que o login foi realizado.

### Resultado esperado

Fornecer uma transição mais fluida entre a autenticação e o Dashboard, apresentando um feedback visual durante o carregamento, como:

- indicador de carregamento (spinner);
- tela de transição (loading screen);
- animação discreta de carregamento;
- mensagem informando que o acesso está sendo realizado.

### Impacto

A ausência de feedback durante o redirecionamento pode transmitir a impressão de instabilidade ou lentidão da aplicação, além de dificultar a compreensão do estado atual do sistema.

Uma transição mais clara melhora a percepção de desempenho e proporciona uma experiência mais fluida ao usuário.

### Evidências

[▶️ Visualizar vídeo](./evidencias/login/evidencia-login-005.mp4)
---

# HU01 — Cadastro de Atribuições

## DEF-HU01-001 – Campo "Pacote Office" pode ser habilitado sem opções disponíveis

**Classificação:** Defeito Funcional

**Severidade:** Média

### Comportamento atual

Ao selecionar a opção **Pacote Office**, o campo correspondente é habilitado para preenchimento. Entretanto, nenhuma opção é disponibilizada para seleção, impossibilitando o preenchimento da informação.

### Resultado esperado

Ao selecionar a opção **Pacote Office**, o sistema deve:

- disponibilizar as opções de software cadastradas para seleção; ou
- manter o campo desabilitado quando não houver opções disponíveis; ou
- informar ao usuário que não existem opções cadastradas para seleção.

### Impacto

O comportamento atual pode gerar dúvidas ao usuário, uma vez que o sistema permite a interação com um campo que não possui informações disponíveis para preenchimento.

Além disso, transmite a impressão de inconsistência na interface e pode indicar ausência de validação entre as regras de negócio e a apresentação dos dados.

### Evidências

[▶️ Visualizar vídeo](./evidencias/hu01/evidencia-cadastro-atribuicoes-001.mp4)

---

# HU03 — Geração de Termos

## DEF-HU03-001 – Erro ortográfico na mensagem de validação

**Classificação:** Defeito Textual

**Severidade:** Baixa

### Comportamento atual

Ao tentar gerar um termo sem selecionar um tipo de documento e uma atribuição, o sistema apresenta a seguinte mensagem de validação:

> Selecione um tipo de Termo e uma ou mais Atribuiçôes

### Resultado esperado

A mensagem deve apresentar a grafia correta e manter a padronização textual da aplicação.

Texto sugerido:

> Selecione um tipo de termo e uma ou mais atribuições.

### Impacto

Embora não comprometa a funcionalidade, o erro ortográfico reduz a percepção de qualidade da aplicação e pode transmitir falta de revisão da interface.

### Evidências

[▶️ Visualizar vídeo](./evidencias/hu03/evidencia-geracao-termos-001.mp4)

---

## DEF-HU03-002 – Título do PDF apresenta erro de acentuação

**Classificação:** Defeito Textual

**Severidade:** Baixa

### Comportamento atual

Ao gerar o documento em PDF, o título é exibido como:

> ATIVOS ATRIBUIDOS

### Resultado esperado

O título deve respeitar a ortografia da língua portuguesa.

Texto esperado:

> ATIVOS ATRIBUÍDOS

### Impacto

O erro ortográfico compromete a apresentação do documento gerado e reduz a percepção de profissionalismo do material emitido pelo sistema.

### Evidências

![Erro ortográfico](./evidencias/hu03/evidencia-geracao-termos-002.png)

---

## MEL-HU03-001 – Padronizar textos dos documentos gerados em PDF

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

Durante a validação dos documentos gerados em PDF, foram identificadas inconsistências relacionadas à padronização textual, incluindo ortografia, uso de letras maiúsculas e formatação.

### Resultado esperado

Realizar uma revisão geral dos textos presentes nos documentos PDF, garantindo consistência quanto a:

- ortografia;
- acentuação;
- capitalização;
- espaçamento;
- padronização das mensagens e títulos.

### Impacto

Uma padronização textual melhora a qualidade visual dos documentos emitidos, reforça a credibilidade da aplicação e proporciona uma experiência mais profissional ao usuário.

### Evidências

As evidências estão contempladas nos registros **DEF-HU03-001** e **DEF-HU03-002**.

---

# HU04 — Relatório de Movimentação

## MEL-HU04-001 – Preservar filtros após pesquisa
**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

Após realizar uma pesquisa, os filtros utilizados podem ser limpos ou perder o estado selecionado, exigindo que o usuário informe novamente os critérios para realizar uma nova consulta.

### Resultado esperado

Os filtros utilizados na última pesquisa devem permanecer preenchidos até que o usuário decida alterá-los ou limpar a consulta manualmente.

### Impacto

Manter os filtros preenchidos facilita consultas sequenciais, reduz a necessidade de preenchimento repetitivo e melhora a experiência do usuário, principalmente em pesquisas com múltiplos critérios.

### Evidências

[▶️ Visualizar vídeo](./evidencias/hu04/evidencia-relatorio-movimentacao-001.mp4)

---

# HU05 — Relatório de Atribuições por Área

## DEF-HU05-001 – Botão "Pesquisar" ultrapassa os limites do contêiner na área de filtros

**Classificação:** Defeito de Interface

**Severidade:** Baixa

### Comportamento atual

Com a página exibida em **100% de zoom**, o botão **Pesquisar** ultrapassa os limites do contêiner ao qual pertence, comprometendo o alinhamento dos elementos da interface.

Além disso, o espaçamento entre os campos de filtro e o botão apresenta inconsistências, resultando em uma distribuição visual desalinhada.

### Resultado esperado

Os elementos do formulário devem permanecer totalmente contidos dentro do contêiner, mantendo alinhamento e espaçamento consistentes entre os campos de filtro e o botão **Pesquisar**, independentemente da resolução da tela ou do nível de zoom padrão do navegador.

### Impacto

Embora não impeça a utilização da funcionalidade, o desalinhamento compromete a organização visual da interface, reduz a percepção de qualidade da aplicação e pode prejudicar a experiência do usuário.

### Evidências

![Layout dos filtros](./evidencias/hu05/evidencia-relatorio-subarea-001.png)

---

## MEL-HU05-002 – Desabilitar o campo "Subárea" enquanto nenhuma Área estiver selecionada

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

O campo **Subárea** permanece habilitado mesmo quando nenhuma **Área** foi selecionada, permitindo a interação com um filtro que depende diretamente da seleção anterior.

### Resultado esperado

O campo **Subárea** deve permanecer desabilitado até que uma **Área** seja selecionada.

Após a seleção da Área, o campo deve ser habilitado e carregar apenas as Subáreas correspondentes.

### Impacto

Restringir a interação com o campo até que os pré-requisitos sejam atendidos torna o fluxo mais intuitivo, reduz dúvidas durante o preenchimento e evita tentativas de seleção sem contexto.

### Evidências

![Layout dos filtros](./evidencias/hu05/evidencia-relatorio-subarea-002.png)

---

# Geral

## DEF-GERAL-001 – Layout da seção "Últimas movimentações" compromete a organização das informações

**Classificação:** Defeito de Interface
**Severidade:** Baixa

### Comportamento atual
A seção **Últimas movimentações** apresenta um grande volume de informações concentradas em um único bloco, com pouco espaçamento e baixa hierarquia visual.

Esse comportamento dificulta a identificação rápida das informações mais relevantes e reduz a legibilidade da interface.

### Resultado esperado
Organizar melhor a apresentação das informações, utilizando espaçamentos consistentes, separação entre registros e uma hierarquia visual que facilite a leitura e a identificação das movimentações.

### Impacto
Embora não comprometa a funcionalidade da aplicação, o layout atual prejudica a experiência do usuário, tornando a consulta das movimentações mais cansativa e menos intuitiva.

### Evidências
![Layout não responsivo](./evidencias/geral/evidencia-geral-001.png)

## DEF-GERAL-002 – Gráfico de Ativos ultrapassa os limites do contêiner
**Classificação:** Defeito de Interface
**Severidade:** Baixa

### Comportamento atual
O gráfico de Ativos ultrapassa os limites do contêiner responsável por sua exibição, comprometendo o alinhamento e a organização visual da página.

### Resultado esperado
O gráfico deve permanecer completamente contido dentro do seu contêiner, respeitando os limites do layout e mantendo alinhamento consistente com os demais componentes da interface.

### Impacto
O desalinhamento compromete a aparência da aplicação, reduz a percepção de qualidade da interface e pode causar problemas de visualização em diferentes resoluções.

### Evidências
![Layout não responsivo](./evidencias/geral/evidencia-geral-002.png)

## MEL-GERAL-001 – Realizar revisão ortográfica da aplicação

**Classificação:** Melhoria

**Severidade:** Baixa

### Comportamento atual

Durante a execução dos testes foram identificados erros ortográficos e inconsistências textuais em diferentes funcionalidades da aplicação.

### Resultado esperado

Realizar uma revisão completa dos textos da aplicação, garantindo:

- ortografia correta;
- padronização de nomenclaturas;
- consistência das mensagens;
- uso adequado de letras maiúsculas e minúsculas;
- padronização da linguagem utilizada.

### Impacto

Uma revisão textual melhora a percepção de qualidade do sistema, aumenta a credibilidade da aplicação e proporciona uma comunicação mais clara ao usuário.

---

## MEL-GERAL-002 – Melhorar o feedback visual durante operações de processamento

**Classificação:** Melhoria

**Severidade:** Média

### Comportamento atual

Algumas funcionalidades executam operações de processamento sem apresentar qualquer indicação visual ao usuário de que a ação está em andamento.

### Resultado esperado

Disponibilizar um feedback visual durante operações que demandem processamento, como por exemplo:

- indicadores de carregamento (spinner);
- mensagens de processamento;
- alteração visual dos componentes durante a execução.

### Impacto

Um feedback visual adequado melhora a experiência do usuário, reduz dúvidas sobre o estado da aplicação e evita múltiplas interações desnecessárias.

---

## MEL-GERAL-003 – Revisar aspectos de acessibilidade dos formulários

**Classificação:** Melhoria

**Severidade:** Média

### Comportamento atual

Durante os testes exploratórios foram identificados pontos que podem ser revisados para melhorar a acessibilidade dos formulários.

### Resultado esperado
Realizar uma revisão dos principais aspectos de acessibilidade, incluindo:

- associação correta entre labels e campos;
- navegação completa por teclado;
- contraste adequado entre textos e elementos visuais;
- indicação clara do foco dos componentes;
- padronização da navegação entre os campos.

### Impacto
Melhorias de acessibilidade tornam a aplicação mais inclusiva, facilitam a navegação para diferentes perfis de usuários e contribuem para uma melhor experiência de uso.

---
# Limitações da Automação

## LIM-AUT-001 – Validação automática do conteúdo do PDF da HU05

**Classificação:** Limitação da Automação

**Severidade:** —

### Comportamento atual

O fluxo de geração do relatório em PDF funciona corretamente quando executado pela interface da aplicação.

Entretanto, durante a automação dos testes, ao consumir diretamente o endpoint responsável pela geração do relatório através do comando `cy.request()`, o retorno obtido foi:

```text
[]
```

Como consequência, o arquivo salvo não possui uma estrutura válida para leitura utilizando a biblioteca `pdf-parse`.

### Resultado esperado

Que o endpoint retorne um arquivo PDF válido também durante a execução automatizada, permitindo a validação programática do conteúdo do documento.

### Impacto

A limitação impossibilita a validação automática do conteúdo interno do PDF.

Apesar disso, foi possível automatizar e validar com sucesso as seguintes etapas do fluxo:

- seleção do tipo de relatório;
- preenchimento dos filtros;
- geração dos gráficos em tela;
- navegação para a URL de geração do relatório;
- abertura da página do PDF.

Essa limitação está relacionada ao comportamento do endpoint durante a execução automatizada, não representando necessariamente um defeito funcional da aplicação, mas uma restrição encontrada durante a automação do fluxo.

---

# Resumo Executivo

| ID | História | Classificação | Severidade | Status |
|----|----------|---------------|------------|--------|
| DEF-LOGIN-001 | Login | Defeito Funcional | Média | Identificado |
| DEF-LOGIN-002 | Login | Defeito Textual | Baixa | Identificado |
| MEL-LOGIN-001 | Login | Melhoria | Média | Identificado |
| MEL-LOGIN-002 | Login | Melhoria | Baixa | Identificado |
| MEL-LOGIN-003 | Login | Melhoria | Baixa | Identificado |
| MEL-LOGIN-004 | Login | Melhoria | Média | Identificado |
| MEL-LOGIN-005 | Login | Melhoria | Baixa | Identificado |
| DEF-HU01-001 | HU01 | Defeito Funcional | Média | Identificado |
| DEF-HU03-001 | HU03 | Defeito Textual | Baixa | Identificado |
| DEF-HU03-002 | HU03 | Defeito Textual | Baixa | Identificado |
| MEL-HU03-001 | HU03 | Melhoria | Baixa | Identificado |
| MEL-HU04-001 | HU04 | Melhoria | Baixa | Identificado |
| DEF-HU05-001 | HU05 | Defeito de Interface | Baixa | Identificado |
| MEL-HU05-002 | HU05 | Melhoria | Baixa | Identificado |
| DEF-GERAL-001 | Geral | Defeito de Interface | Baixa | Identificado |
| DEF-GERAL-002 | Geral | Defeito de Interface | Baixa | Identificado |
| MEL-GERAL-001 | Geral | Melhoria | Baixa | Identificado |
| MEL-GERAL-002 | Geral | Melhoria | Média | Identificado |
| MEL-GERAL-003 | Geral | Melhoria | Média | Identificado |
| LIM-AUT-001 | HU05 | Limitação da Automação | — | Documentado |

---

# Estrutura das Evidências

As evidências coletadas durante a execução dos testes estão organizadas por funcionalidade, facilitando a rastreabilidade entre os registros deste documento e os respectivos arquivos de apoio.

```text
docs/
├── melhorias.md
└── evidencias/
    ├── login/
    ├── hu01/
    ├── hu03/
    ├── hu04/
    ├── hu05/
    └── geral/
```
---

# Considerações Finais

Durante a execução deste desafio foram realizados testes exploratórios, funcionais e automatizados utilizando Cypress.

Foram identificados defeitos funcionais, inconsistências de interface, problemas textuais e oportunidades de melhoria relacionadas à usabilidade e experiência do usuário.

As ocorrências registradas neste documento foram classificadas conforme impacto e acompanhadas, sempre que possível, por evidências em imagem ou vídeo, permitindo sua rastreabilidade e facilitando futuras correções pela equipe de desenvolvimento.

Também foi documentada uma limitação técnica encontrada durante a automação da validação de documentos PDF, garantindo transparência quanto ao escopo efetivamente automatizado.