import LoginPage from '../../pages/LoginPage';

describe(`Autenticação`, ()=>{
  beforeEach(()=>{
    LoginPage.acessar();
  });

  it('CT-LOGIN-001 - Deve realizar login com credenciais válidas', () => {
    cy.env(['email', 'password']).then(({email, password})=>{
      LoginPage.realizarLogin(email, password);
    });
    cy.url().should('not.include', 'admins/sign_in');
  });

  it('CT-LOGIN-0002 - Deve exibir mensagem ao informar credenciais inválidas', () => {
    LoginPage.realizarLogin('usuario.invalido@teste.com', 'senha.invalida')

  cy.contains('Email ou senha inválidos.').should('be.visible');
  });
});