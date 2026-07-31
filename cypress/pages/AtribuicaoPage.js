class AtribuicaoPage {

  menuAtribuicoes() {
    return cy.get('a[href="/portal_service/bonds"]')
      .contains('Atribuições');
  }

  botaoNovaAtribuicao() {
    return cy.contains('button', 'Nova Atribuição');
  }

  acessarPaginaAtribuicoes() {
    this.menuAtribuicoes().click();
  }

  acessarNovaAtribuicao() {
    this.acessarPaginaAtribuicoes();

    cy.url().should('include', '/portal_service/bonds');

    this.botaoNovaAtribuicao()
      .should('be.visible')
      .click();
  }

  tituloPagina() {
    return cy.contains('h6', 'Nova Atribuição');
  }

  formulario() {
    return cy.get('form[action="/portal_service/bonds"]');
  }

  campoArea() {
    return cy.get('#set_area');
  }

  campoSubarea() {
    return cy.get('#resp_subarea');
  }

  selecionarArea(area) {
    this.campoArea()
      .should('be.visible')
      .select(area);
  }
  
  selecionarSubarea(subarea) {
    this.campoSubarea()
      .should('be.visible')
      .select(subarea);
  }

  tipoColaborador() {
    return cy.get('#bond_employee_type_colaborador');
  }

  tipoSemColaborador() {
    return cy.get('#bond_employee_type_sem_usuario');
  }

  colaboradorSelecionado() {
    return cy.get('#select2-collaborators-container');
  }

  tipoSubarea() {
    return cy.get('#bond_employee_type_subarea');
  }

  campoColaborador() {
    return cy.get('#collaborators');
  }

  opcaoSelecionadaColaborador() {
    return cy.get('#select2-collaborators-container');
  }
  selecionarTipoColaborador() {
    this.tipoColaborador()
      .should('exist')
      .check({ force: true });
  }

  campoAtendidoPor() {
    return cy.get('#attended');
  }

  campoPesquisaColaborador() {
    return cy.get('.select2-search__field');
  }
  
  opcoesColaborador() {
    return cy.get('.select2-results__option');
  }
  
  selecionarColaborador(nome) {
    this.tipoColaborador()
      .check()
      .should('be.checked');
  
    this.colaboradorSelecionado()
      .click();
  
    this.campoPesquisaColaborador()
      .should('be.visible')
      .type(nome);
  
    this.opcoesColaborador()
      .contains(nome)
      .click();
  }

  validarColaboradorSemSelecao() {
    this.colaboradorSelecionado()
      .should('be.visible')
      .and('have.text', 'Selecione ...')
      .and('have.attr', 'title', 'Selecione ...');
  }

  modalidadePresencial() {
    return cy.get('#bond_modality_presencial');
  }

  modalidadeHomeOffice() {
    return cy.get('#bond_modality_home_office');
  }

  selecionarModalidadePresencial() {
    this.modalidadePresencial()
      .check({ force : true })
  }
  
  selecionarModalidadeHomeOffice() {
    this.modalidadeHomeOffice()
      .check({ force: true })
  }

  campoSistemaOperacional() {
    return cy.get('#so');
  }

  selecionarSistemaOperacional(sistemaOperacional) {
    this.campoSistemaOperacional()
      .should('be.visible')
      .select(sistemaOperacional);
  }

  checkboxPacoteOffice() {
    return cy.get('#check_office');
  }

  campoPacoteOffice() {
    return cy.get('#key');
  }

  habilitarPacoteOffice() {
    this.checkboxPacoteOffice()
      .check({ force: true });
  }
  
  campoObservacoes() {
    return cy.get('#bond_observation');
  }
  preencherObservacoes(observacao) {
    this.campoObservacoes()
      .should('be.visible')
      .clear()
      .type(observacao);
  }

  botaoAdicionarAtivo() {
    return cy.get('#btn_asset');
  }
  containerAtivos() {
    return cy.get('#bond_asset');
  }
    
  campoTombo() {
    return cy.get('#set_tombo');
  }
  
  campoDescricaoAtivo() {
    return cy.get('#set_description');
  }
  
  campoStatusAtivo() {
    return cy.get('#set_status');
  }

  adicionarCampoAtivo() {
    this.botaoAdicionarAtivo()
      .click({ force: true });
  }
  
  selecionarTombo(tombo) {
    this.campoTombo()
      .should('exist')
      .select(tombo, { force: true });
  }
  
  selecionarStatusAtivo(status) {
    this.campoStatusAtivo()
      .should('be.visible')
      .select(status);
  }
  linhaAtivo() {
    return cy.get('#bond_asset .nested-fields');
  }
  
  campoTipoVinculo() {
    return cy.get('#set_status');
  }
  
  selecionarTipoVinculo(tipoVinculo) {
    this.campoTipoVinculo()
      .should('be.visible')
      .select(tipoVinculo);
  }

  botaoRemoverAtivo() {
    return cy.get('#bond_asset .remove_fields');
  }
  
  removerAtivo() {
    this.botaoRemoverAtivo()
      .should('be.visible')
      .click();
  }

  botaoSalvar() {
    return cy.get('input[type="submit"][value="Salvar"]');
  }
  
  salvarAtribuicao() {
    this.botaoSalvar()
      .should('be.visible')
      .and('be.enabled')
      .click();
  }
  
  selecionarTomboAleatorio() {
  this.campoTombo()
    .should('exist')
    .find('option')
    .then(($options) => {

      const opcoesValidas = [...$options].filter((option) => {
        const valor = option.value.trim();
        const texto = option.text.trim().toLowerCase();

        return (
          valor !== '' &&
          texto !== 'selecione' &&
          texto !== 'selecione...'
        );
      });

      expect(opcoesValidas, 'Tombos disponíveis')
        .to.have.length.greaterThan(0);

      const tomboSelecionado =
        opcoesValidas[Math.floor(Math.random() * opcoesValidas.length)];

      cy.log(`Tombo selecionado: ${tomboSelecionado.text}`);

      this.campoTombo()
        .select(tomboSelecionado.value, { force: true })
        .should('have.value', tomboSelecionado.value);
    });
  }

  botaoCancelar() {
    return cy.contains('button', 'Cancelar');
  }
  
  cancelarCadastro() {
    this.botaoCancelar()
      .should('be.visible')
      .click();
  }
}
export default new AtribuicaoPage();