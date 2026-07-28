import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('login', () => {
  cy.env(['email', 'password']).then(({ email, password }) => {
    LoginPage.acessar();
    LoginPage.realizarLogin(email, password);
  });
});