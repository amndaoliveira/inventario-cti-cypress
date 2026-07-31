import AtribuicoesPorAreaPage from '../../pages/AtribuicoesPorAreaPage';

describe('HU05 - Atribuições por Área/Subárea', () => {
  beforeEach(() => {
    cy.login();
  });

  it('CT-HU05-001 - Deve acessar a tela de Atribuições por Área/Subárea', () => {
    AtribuicoesPorAreaPage.acessarPagina();

    cy.url().should(
      'include',
      '/portal_service/reports/assignments_by_area'
    );

    AtribuicoesPorAreaPage
      .tituloPagina()
      .should('be.visible');
  });
  it('CT-HU05-002 - Deve exibir os filtros e ações da tela', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    AtribuicoesPorAreaPage
      .botaoGerarRelatorio()
      .should('be.visible');
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('be.visible')
      .and('be.enabled');
  
    AtribuicoesPorAreaPage
      .radioAnalitico()
      .should('be.visible')
      .and('be.enabled');
  
    AtribuicoesPorAreaPage
      .campoArea()
      .should('be.visible')
      .and('be.enabled');
  
    AtribuicoesPorAreaPage
      .campoSubarea()
      .should('be.visible')
      .and('be.enabled');
  
    AtribuicoesPorAreaPage
      .botaoPesquisar()
      .should('be.visible')
      .and('be.enabled');
  });
  it('CT-HU05-003 - Deve selecionar o tipo Sintético', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    AtribuicoesPorAreaPage.selecionarTipoSintetico();
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('be.checked');
  
    AtribuicoesPorAreaPage
      .radioAnalitico()
      .should('not.be.checked');
  });
  it('CT-HU05-004 - Deve selecionar o tipo Analítico', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    AtribuicoesPorAreaPage.selecionarTipoAnalitico();
  
    AtribuicoesPorAreaPage
      .radioAnalitico()
      .should('be.checked');
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('not.be.checked');
  });
  it('CT-HU05-005 - Deve permitir apenas um tipo de relatório selecionado por vez', () => {
    AtribuicoesPorAreaPage.acessarPagina();
    AtribuicoesPorAreaPage.selecionarTipoSintetico();
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('be.checked');
  
    AtribuicoesPorAreaPage
      .radioAnalitico()
      .should('not.be.checked');
  
    AtribuicoesPorAreaPage.selecionarTipoAnalitico();
  
    AtribuicoesPorAreaPage
      .radioAnalitico()
      .should('be.checked');
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('not.be.checked');
  });
  it('CT-HU05-006 - Deve permitir selecionar uma Área', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    AtribuicoesPorAreaPage
      .campoArea()
      .should('have.value', '9');
  });
  
  it('CT-HU05-007 - Deve atualizar as Subáreas ao selecionar uma Área', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    cy.intercept(
      'GET',
      '**/portal_service/subareas.json?area_id=*'
    ).as('carregarSubareas');
  
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    cy.wait('@carregarSubareas')
      .its('response.statusCode')
      .should('be.oneOf', [200, 304]);
  
    AtribuicoesPorAreaPage
      .campoSubarea()
      .should('be.visible')
      .find('option')
      .should('have.length.greaterThan', 1);
  });
  it('CT-HU05-008 - Deve restaurar o estado inicial da Subárea ao limpar a Área', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    cy.intercept(
      'GET',
      /\/portal_service\/subareas\.json\?area_id=\d+/
    ).as('carregarSubareas');
  
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    cy.wait('@carregarSubareas');
  
    AtribuicoesPorAreaPage
      .campoSubarea()
      .find('option')
      .should('have.length.greaterThan', 1);
  
    AtribuicoesPorAreaPage
      .campoArea()
      .select('');
  
    AtribuicoesPorAreaPage
      .campoArea()
      .should('have.value', '');
  
    AtribuicoesPorAreaPage
      .campoSubarea()
      .should('have.value', null)
      .find('option')
      .should('have.length', 0);
  });
  it('CT-HU05-009 - Deve pesquisar atribuições informando somente a Área', () => {
    AtribuicoesPorAreaPage.acessarPagina();
    AtribuicoesPorAreaPage.selecionarArea('CTI');
    AtribuicoesPorAreaPage.pesquisar();
  
    AtribuicoesPorAreaPage
      .campoArea()
      .should('have.value', '9');
  
    cy.url().should('include', '/portal_service/reports/assignments_by_area');
  });
  it('CT-HU05-010 - Deve exibir o relatório ao pesquisar por Área e Subárea', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    cy.intercept(
      'GET',
      /\/portal_service\/subareas\.json\?area_id=\d+/
    ).as('carregarSubareas');
  
    AtribuicoesPorAreaPage.selecionarTipoSintetico();
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    cy.wait('@carregarSubareas');
  
    AtribuicoesPorAreaPage
      .campoSubarea()
      .find('option')
      .should('have.length.greaterThan', 1);
  
    AtribuicoesPorAreaPage.selecionarPrimeiraSubareaDisponivel();
  
    AtribuicoesPorAreaPage.pesquisar();
  
    cy.get('.card-header h6')
      .should('be.visible')
      .and('contain.text', 'Relatório Sintético');
  
    cy.contains('Total de Atribuições')
      .should('be.visible');
  });
  it('CT-HU05-011 - Deve gerar o relatório Sintético em PDF', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    AtribuicoesPorAreaPage.selecionarTipoSintetico();
  
    AtribuicoesPorAreaPage
      .radioSintetico()
      .should('be.checked');
  
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    AtribuicoesPorAreaPage.pesquisar();
  
    cy.get('.card-header h6')
      .should('be.visible')
      .and('contain.text', 'Relatório Sintético');
  
    AtribuicoesPorAreaPage
      .botaoGerarRelatorio()
      .should('be.visible')
      .and('have.attr', 'href')
      .and('include', '/portal_service/reports/assignments_by_area_pdf')
      .and('include', 'area=9')
      .and('include', 'type=syntetic');
  
    AtribuicoesPorAreaPage
      .botaoGerarRelatorio()
      .invoke('removeAttr', 'target')
      .click();
  
    cy.url()
      .should('include', '/portal_service/reports/assignments_by_area_pdf')
      .and('include', 'area=9')
      .and('include', 'type=syntetic');
  });
  it('CT-HU05-012 - Deve exibir o relatório Analítico por Área e Subárea', () => {
    AtribuicoesPorAreaPage.acessarPagina();
  
    cy.intercept(
      'GET',
      /\/portal_service\/subareas\.json\?area_id=\d+/
    ).as('carregarSubareas');
  
    AtribuicoesPorAreaPage.selecionarTipoAnalitico();
    AtribuicoesPorAreaPage.selecionarArea('CTI');
  
    cy.wait('@carregarSubareas');
  
    AtribuicoesPorAreaPage
      .selecionarPrimeiraSubareaDisponivel();
  
    AtribuicoesPorAreaPage.pesquisar();
  
    cy.get('.card-header h6')
      .should('be.visible')
      .and('contain.text', 'Relatório Analítico');
  
    cy.get('.card.shadow')
      .should('be.visible');
  });

});