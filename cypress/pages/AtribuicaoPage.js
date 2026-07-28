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

  tipoColaborador() {
    return cy.get('#bond_employee_type_colaborador');
  }

  tipoSemColaborador() {
    return cy.get('#bond_employee_type_sem_usuario');
  }

  tipoSubarea() {
    return cy.get('#bond_employee_type_subarea');
  }

  campoColaborador() {
    return cy.get('#collaborators');
  }

  campoAtendidoPor() {
    return cy.get('#attended');
  }

  modalidadePresencial() {
    return cy.get('#bond_modality_presencial');
  }

  modalidadeHomeOffice() {
    return cy.get('#bond_modality_home_office');
  }

  campoSistemaOperacional() {
    return cy.get('#so');
  }

  checkboxPacoteOffice() {
    return cy.get('#check_office');
  }

  campoPacoteOffice() {
    return cy.get('#key');
  }

  campoObservacoes() {
    return cy.get('#bond_observation');
  }

  botaoAdicionarAtivo() {
    return cy.get('#btn_asset');
  }
}

export default new AtribuicaoPage();