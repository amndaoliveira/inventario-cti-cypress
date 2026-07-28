class LoginPage {
  acessar() {
    cy.visit('/admins/sign_in');
  }

  campoEmail() {
    return cy.get('#admin_email');
  }

  campoSenha() {
    return cy.get('#admin_password');
  }

  botaoEntrar() {
    return cy.get('#new_admin input[type="submit"]');
  }

  preencherEmail(email) {
    this.campoEmail()
      .should('be.visible')
      .clear()
      .type(email);
  }

  preencherSenha(senha) {
    this.campoSenha()
      .should('be.visible')
      .clear()
      .type(senha, { log: false });
  }

  clicarEmEntrar() {
    this.botaoEntrar()
      .should('be.visible')
      .and('be.enabled')
      .click();
  }

  realizarLogin(email, senha) {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEmEntrar();
  }
}

export default new LoginPage();