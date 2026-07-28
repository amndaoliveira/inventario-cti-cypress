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
    this.campoEmail().clear().type(email);
  }

  preencherSenha(password) {
    this.campoSenha().clear().type(password, {
      log: false,
    });
  }

  clicarEmEntrar() {
    this.botaoEntrar().click();
  }

  realizarLogin(email, password) {
    this.preencherEmail(email);
    this.preencherSenha(password);
    this.clicarEmEntrar();
  }
}

export default new LoginPage();