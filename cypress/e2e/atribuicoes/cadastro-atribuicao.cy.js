import AtribuicaoPage from '../../pages/AtribuicaoPage';

describe('Cadastro de Atribuições', () => {
  beforeEach(() => {
    cy.login();
    AtribuicaoPage.acessarNovaAtribuicao();
  });

  it('CT-HU01-001 - deve acessar a tela de nova atribuição', () => {
    AtribuicaoPage.tituloPagina()
      .should('be.visible');

    AtribuicaoPage.formulario()
      .should('be.visible');

    cy.url()
      .should('include', '/portal_service/bonds');
  });
  it('CT-HU01-002 – deve exibir os campos principais do formulário', () =>{
    AtribuicaoPage.campoArea()
    .should('be.visible');

    AtribuicaoPage.campoSubarea()
    .should('be.visible');
    
    AtribuicaoPage.tipoColaborador()
    .should('exist');

    AtribuicaoPage.tipoSemColaborador()
    .should('exist');

    AtribuicaoPage.tipoSubarea()
    .should('exist');

    AtribuicaoPage.campoAtendidoPor()
    .should('be.visible');

    AtribuicaoPage.modalidadeHomeOffice()
    .should('exist');

    AtribuicaoPage.modalidadePresencial()
    .should('exist');

    AtribuicaoPage.campoSistemaOperacional()
    .should('be.visible');

  AtribuicaoPage.checkboxPacoteOffice()
    .should('exist');

  AtribuicaoPage.campoObservacoes()
    .should('be.visible');

  AtribuicaoPage.botaoAdicionarAtivo()
    .should('be.visible');
  });
  it('CT-HU01-003 - deve permitir selecionar uma área', () => {
    AtribuicaoPage.selecionarArea('CTI');
  
    AtribuicaoPage.campoArea()
      .should('have.value', '9');
  });
  it('CT-HU01-004 - deve carregar as subáreas relacionadas à área selecionada', () => {
    AtribuicaoPage.selecionarArea('CTI');
  
    AtribuicaoPage.campoSubarea()
      .should('be.visible')
      .find('option')
      .should('have.length.greaterThan', 1);
  });
  it('CT-HU01-005 - deve permitir selecionar uma subárea após escolher a área', () => {
    AtribuicaoPage.selecionarArea('CTI');
  
    AtribuicaoPage.campoSubarea()
      .should('be.visible')
      .find('option')
      .should('have.length.greaterThan', 1);
  
    AtribuicaoPage.selecionarSubarea('NOC');
  
    AtribuicaoPage.campoSubarea()
      .should('not.have.value', '');
  });
  it('CT-HU01-006 - deve exibir o campo de colaborador disponível para seleção', () => {
    AtribuicaoPage.tipoColaborador()
      .check()
      .should('be.checked');
  
    AtribuicaoPage.validarColaboradorSemSelecao();
  });
  it('CT-HU01-007 - deve permitir selecionar um colaborador', () => {
    const nomeColaborador = 'Mariana Oliveira Santos';
  
    AtribuicaoPage.selecionarColaborador(nomeColaborador);
  
    AtribuicaoPage.colaboradorSelecionado()
      .should('be.visible')
      .and('have.text', nomeColaborador)
      .and('have.attr', 'title', nomeColaborador);

  });
  it('CT-HU01-008 - deve exibir Sem usuário no campo colaborador ao selecionar essa opção', () => {
    AtribuicaoPage.tipoSemColaborador()
      .check()
      .should('be.checked');
  
    AtribuicaoPage.colaboradorSelecionado()
      .should('be.visible')
      .and('have.text', 'SEM USUÁRIO');
  });
  it('CT-HU01-009 - deve exibir Subarea no campo colaborador ao selecionar essa opção', () => {
    AtribuicaoPage.tipoSubarea()
      .check()
      .should('be.checked')
      .and('have.value', 'Subarea');
  
    AtribuicaoPage.colaboradorSelecionado()
      .should('be.visible')
      .and('have.text', 'SUBAREA')
      .and('have.attr', 'title', 'SUBAREA');
  });

  it('CT-HU01-010 - deve permitir alternar entre Presencial e Home Office', () => {
    AtribuicaoPage.selecionarModalidadeHomeOffice();
  
    AtribuicaoPage.modalidadeHomeOffice()
      .should('be.checked');
  
    AtribuicaoPage.modalidadePresencial()
      .should('not.be.checked');
  
    AtribuicaoPage.selecionarModalidadePresencial();
  
    AtribuicaoPage.modalidadePresencial()
      .should('be.checked');
  
    AtribuicaoPage.modalidadeHomeOffice()
      .should('not.be.checked');
  });
  it('CT-HU01-011 - deve permitir selecionar um Sistema Operacional', () => {
    const sistemaOperacional = 'WINDOWS 11 PRO';
  
    AtribuicaoPage.selecionarSistemaOperacional(sistemaOperacional);
    AtribuicaoPage.campoSistemaOperacional()
      .should('be.visible')
      .and('have.value', '2');
  
    AtribuicaoPage.campoSistemaOperacional()
      .find('option:selected')
      .should('contain.text', sistemaOperacional);
  });
  it('CT-HU01-012 - deve habilitar o campo Pacote Office ao marcar o checkbox', () => {
    AtribuicaoPage.campoPacoteOffice()
      .should('be.disabled');
  
    AtribuicaoPage.checkboxPacoteOffice()
      .should('not.be.checked');
  
    AtribuicaoPage.habilitarPacoteOffice();
  
    AtribuicaoPage.checkboxPacoteOffice()
      .should('be.checked');
  
    AtribuicaoPage.campoPacoteOffice()
      .should('be.enabled');
  });
  it('CT-HU01-013 - deve evidenciar ausência de opções no campo Pacote Office', () => {
    AtribuicaoPage.habilitarPacoteOffice();
  
    AtribuicaoPage.campoPacoteOffice()
      .should('be.enabled')
      .find('option')
      .should('have.length', 1)
      .and('have.text', 'Selecione ...');
  });
  it('CT-HU01-014 - deve permitir preencher o campo Observações', () => {
    const observacao = 'Colaborador necessita de acesso aos sistemas internos.';
  
    AtribuicaoPage.preencherObservacoes(observacao);
  
    AtribuicaoPage.campoObservacoes()
      .should('be.visible')
      .and('have.value', observacao);
  });
  it('CT-HU01-015 - deve exibir os campos para vincular um ativo', () => {
    AtribuicaoPage.adicionarCampoAtivo();
  
    AtribuicaoPage.linhaAtivo()
      .should('be.visible');
  
    AtribuicaoPage.campoTombo()
      .should('exist');
  
    AtribuicaoPage.campoDescricaoAtivo()
      .should('exist');
  
    AtribuicaoPage.campoStatusAtivo()
      .should('be.visible');
  
    AtribuicaoPage.botaoRemoverAtivo()
      .should('be.visible');
  });
  it('CT-HU01-016 - deve permitir selecionar um ativo pelo tombo', () => {
    const tombo = 'QA-PAM-ISO-A';
  
    AtribuicaoPage.adicionarCampoAtivo();
    AtribuicaoPage.selecionarTombo(tombo);
  
    AtribuicaoPage.campoTombo()
      .should('have.value', '3688');
  
    AtribuicaoPage.campoDescricaoAtivo()
      .should('not.have.value', '');
  
    AtribuicaoPage.campoStatusAtivo()
      .find('option')
      .should('have.length.greaterThan', 1);
  });
  it('CT-HU01-017 - deve preencher os dados do ativo ao selecionar um tombo', () => {
    const tombo = 'QA-PAM-ISO-A';
  
    cy.intercept(
      'GET',
      '**/portal_service/listing_assets.json?id=*'
    ).as('buscarAtivo');
  
    AtribuicaoPage.adicionarCampoAtivo();
    AtribuicaoPage.selecionarTombo(tombo);
  
    cy.wait('@buscarAtivo')
      .its('response.statusCode')
      .should('be.oneOf', [200, 304]);
  
    AtribuicaoPage.campoTombo()
      .find('option:selected')
      .should('have.text', tombo);
  
    AtribuicaoPage.campoDescricaoAtivo()
      .should('be.visible')
      .and('not.have.value', '');
  
    AtribuicaoPage.campoStatusAtivo()
      .should('be.visible')
      .and('not.have.value', '');
    
    AtribuicaoPage.linhaAtivo()
      .should('have.length', 1)
      .and('be.visible');
  });
  it('CT-HU01-018 - deve permitir alterar o tipo de vínculo do ativo', () => {
    const tombo = 'QA-PAM-ISO-A';
  
    cy.intercept(
      'GET',
      '**/portal_service/listing_assets.json?id=*'
    ).as('buscarAtivo');
  
    AtribuicaoPage.adicionarCampoAtivo();
    AtribuicaoPage.selecionarTombo(tombo);
  
    cy.wait('@buscarAtivo')
      .its('response.statusCode')
      .should('be.oneOf', [200, 304]);
  
    // Confirma o valor inicial definido pelo sistema
    AtribuicaoPage.campoTipoVinculo()
      .should('have.value', '6');
  
    // Altera para VINCULADO
    AtribuicaoPage.selecionarTipoVinculo('VINCULADO');
  
    // Confirma a alteração
    AtribuicaoPage.campoTipoVinculo()
      .should('have.value', '5')
      .find('option:selected')
      .should('have.text', 'VINCULADO');
  });
  it('CT-HU01-019 - deve permitir remover um ativo adicionado', () => {
    const tombo = 'QA-PAM-ISO-A';
  
    cy.intercept(
      'GET',
      '**/portal_service/listing_assets.json?id=*'
    ).as('buscarAtivo');
  
    AtribuicaoPage.adicionarCampoAtivo();
    AtribuicaoPage.selecionarTombo(tombo);
  
    cy.wait('@buscarAtivo');
  
    AtribuicaoPage.linhaAtivo()
      .should('exist');
  
    AtribuicaoPage.removerAtivo();
  
    AtribuicaoPage.linhaAtivo()
      .should('not.exist');
  });
  it('CT-HU01-020 - deve salvar uma atribuição com sucesso', () => {
    cy.intercept('GET', '**/portal_service/listing_assets.json?id=*')
    .as('buscarAtivo');

  cy.intercept('POST', '**/portal_service/bonds')
    .as('salvarAtribuicao');

  AtribuicaoPage.selecionarArea('Teste');
  AtribuicaoPage.selecionarSubarea('Teste');
  AtribuicaoPage.selecionarTipoColaborador();
  AtribuicaoPage.selecionarColaborador('Teste');
  AtribuicaoPage.selecionarModalidadePresencial();
  AtribuicaoPage.selecionarSistemaOperacional('WINDOWS 11 PRO');
  AtribuicaoPage.preencherObservacoes('Teste automatizado');
  AtribuicaoPage.adicionarCampoAtivo();

  AtribuicaoPage.selecionarTomboAleatorio()
  .then((tomboSelecionado)=>{
    expect(tomboSelecionado.valor).to.not.be.empty;
    expect(tomboSelecionado.texto).to.not.be.empty;
  });

  cy.wait('@buscarAtivo')
  .its('response.statusCode')
  .should('be.oneOf', [200, 304]);;

  AtribuicaoPage.salvarAtribuicao();

  cy.wait('@salvarAtribuicao')
  .its('response.statusCode')
  .should('be.oneOf', [200, 302]);

  cy.location('pathname')
  .should('eq', '/portal_service/bonds');
  });
  it('CT-HU01-021 - deve cancelar o cadastro de uma atribuição', () => {
    AtribuicaoPage.cancelarCadastro();
  
    cy.location('pathname')
      .should('eq', '/portal_service/bonds');
  });
  it('CT-HU01-022 - não deve permitir salvar sem preencher os campos obrigatórios', () => {
    AtribuicaoPage.salvarAtribuicao();
  
    AtribuicaoPage.campoArea()
      .should('have.attr', 'required');
  
    AtribuicaoPage.campoArea()
      .should('match', ':invalid')
      .then(($campo) => {
        const campo = $campo.get(0);
  
        expect(campo.checkValidity()).to.be.false;
        expect(campo.validationMessage).to.not.be.empty;
      });
  
    cy.location('pathname')
      .should('eq', '/portal_service/bonds/new');
  });
  
  it('CT-HU01-023 - deve exibir erro ao tentar cadastrar um ativo já vinculado', () => {
    const tomboJaVinculado = 'QA-PAM-ISO-A';
  
    cy.intercept(
      'GET',
      '**/portal_service/listing_assets.json?id=*'
    ).as('buscarAtivo');
  
    cy.intercept(
      'POST',
      '**/portal_service/bonds'
    ).as('salvarAtribuicao');
  
    AtribuicaoPage.selecionarArea('Teste');
    AtribuicaoPage.selecionarSubarea('Teste');
  
    AtribuicaoPage.selecionarTipoColaborador();
    AtribuicaoPage.selecionarColaborador('Teste');
  
    AtribuicaoPage.selecionarModalidadePresencial();
  
    AtribuicaoPage.selecionarSistemaOperacional('WINDOWS 11 PRO');
  
    AtribuicaoPage.preencherObservacoes('Validação de ativo já vinculado');
  
    AtribuicaoPage.adicionarCampoAtivo();
    AtribuicaoPage.selecionarTombo(tomboJaVinculado);
  
    cy.wait('@buscarAtivo')
      .its('response.statusCode')
      .should('be.oneOf', [200, 304]);
  
    AtribuicaoPage.salvarAtribuicao();
  
    cy.wait('@salvarAtribuicao')
      .its('response.statusCode')
      .should('eq', 200);
  
    cy.contains('Este Ativo já está vinculado!')
      .should('be.visible');
  
    cy.location('pathname')
      .should('eq', '/portal_service/bonds');
  });
});