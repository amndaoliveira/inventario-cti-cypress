import AtribuicaoPage from '../../pages/AtribuicaoPage';

describe('Cadastro de Atribuições', () => {
  beforeEach(() => {
    cy.login();
  });

  it('deve acessar a tela de nova atribuição', () => {
    AtribuicaoPage.acessarNovaAtribuicao();

    AtribuicaoPage.tituloPagina()
      .should('be.visible');

    AtribuicaoPage.formulario()
      .should('be.visible');

    cy.url()
      .should('include', '/portal_service/bonds');
  });
});