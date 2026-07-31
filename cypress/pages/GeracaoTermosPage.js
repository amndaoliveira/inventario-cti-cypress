class GeracaoTermosPage {
  menuAtribuicoes() {
    return cy.get('a[href="/portal_service/bonds"]');
  }

  checkboxAtribuicoes() {
    return cy.get('input[name="bonds_ids[]"]');
  }

  primeiraAtribuicao() {
    return this.checkboxAtribuicoes().first();
  }

  selecionarPrimeiraAtribuicao() {
    this.primeiraAtribuicao()
      .should('be.visible')
      .check()
      .should('be.checked');
  }

  botaoGerarTermos() {
    return cy.get('button[data-target="#generate_term"]');
  }

  modalGerarTermos() {
    return cy.get('#generate_term');
  }

  tituloModal() {
    return cy.get('#generate_termTitle');
  }

  opcaoResponsabilidade() {
    return cy.get('#term_type_liability');
  }

  opcaoEmprestimo() {
    return cy.get('#term_type_loan');
  }

  botaoGerar() {
    return cy.get('#btn-termo');
  }

  botaoFecharModal() {
    return cy
      .get('#generate_term .modal-header i.fa-xmark')
      .parent('button[data-dismiss="modal"]');
  }

  abrirModal() {
    this.botaoGerarTermos()
      .should('be.visible')
      .click();

    this.modalGerarTermos()
      .should('be.visible');
  }

  selecionarResponsabilidade() {
    this.opcaoResponsabilidade()
      .check()
      .should('be.checked');

    this.opcaoEmprestimo()
      .should('not.be.checked');
  }

  selecionarEmprestimo() {
    this.opcaoEmprestimo()
      .check()
      .should('be.checked');

    this.opcaoResponsabilidade()
      .should('not.be.checked');
  }

  fecharModal() {
    this.botaoFecharModal()
      .should('be.visible')
      .click();
  
    this.modalGerarTermos()
      .should('not.be.visible');
  }
  fecharModalComRetentativa(tentativas = 3) {
    const fechar = (restantes) => {
      this.botaoFecharModal()
        .should('be.visible')
        .click();
  
      cy.wait(300);
  
      return this.modalGerarTermos().then(($modal) => {
        if (!$modal.hasClass('show')) {
          return;
        }
  
        if (restantes === 1) {
          throw new Error(
            'Não foi possível fechar o modal após as retentativas.'
          );
        }
  
        return fechar(restantes - 1);
      });
    };
  
    fechar(tentativas);
  
    this.modalGerarTermos()
      .should('not.have.class', 'show');
  }
}

export default new GeracaoTermosPage();