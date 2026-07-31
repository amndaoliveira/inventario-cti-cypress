import RelatorioPage from '../../pages/RelatorioPage';

describe('HU04 - Movimentação de Ativos', () => {
  beforeEach(() => {
    cy.login();
    RelatorioPage.acessarMovimentacaoAtivos();
  });

  it('CT-HU04-001 - Deve acessar a tela de Movimentação de Ativos', () => {
    cy.url().should('include', '/portal_service/reports/index');

    RelatorioPage
      .tituloPagina()
      .should('be.visible');
  });

  it('CT-HU04-002 - Deve exibir os filtros e ações da tela', () => {
    RelatorioPage
      .campoArea()
      .should('be.visible')
      .and('be.enabled');
  
    RelatorioPage
      .campoDataInicial()
      .should('be.visible')
      .and('be.enabled');
  
    RelatorioPage
      .campoDataFinal()
      .should('be.visible')
      .and('be.enabled');
  
    RelatorioPage
      .botaoPesquisar()
      .should('be.visible')
      .and('be.enabled');
  
    RelatorioPage
      .botaoGerarRelatorio()
      .should('be.visible');
  });

  it('CT-HU04-003 - Deve exibir mensagem ao pesquisar sem informar filtros', () => {
    RelatorioPage
      .botaoPesquisar()
      .click();

    RelatorioPage
      .alertaErro()
      .should('be.visible')
      .and(
        'contain.text',
        'Informe uma Área e/ou Período para pesquisar!'
      );
  });
  it('CT-HU04-004 - Deve pesquisar movimentações informando somente a Área', () => {
    RelatorioPage.selecionarArea('CTI');
  
    RelatorioPage
      .campoArea()
      .should('have.value', 'CTI');
  
    RelatorioPage.pesquisar();
  
    cy.url().should('include', '/portal_service/reports/moves_today');
  });
  it('CT-HU04-005 - Deve pesquisar movimentações informando somente o Período', () => {
    RelatorioPage.preencherPeriodo(
      '2026-01-01',
      '2026-12-31'
    );
  
    RelatorioPage
      .campoDataInicial()
      .should('have.value', '2026-01-01');
  
    RelatorioPage
      .campoDataFinal()
      .should('have.value', '2026-12-31');
  
    RelatorioPage
      .campoArea()
      .should('have.value', '');
  
    RelatorioPage.pesquisar();
  
    cy.url().should('include', '/portal_service/reports/moves_today');
  });
  it('CT-HU04-006 - Deve pesquisar movimentações informando Área e Período', () => {
    RelatorioPage.selecionarArea('CTI');
  
    RelatorioPage.preencherPeriodo(
      '2026-01-01',
      '2026-12-31'
    );
  
    RelatorioPage
      .campoArea()
      .should('have.value', 'CTI');
  
    RelatorioPage
      .campoDataInicial()
      .should('have.value', '2026-01-01');
  
    RelatorioPage
      .campoDataFinal()
      .should('have.value', '2026-12-31');
  
    RelatorioPage.pesquisar();
  
    cy.url().should('include', '/portal_service/reports/moves_today');
  });
  it('CT-HU04-007 - Deve exibir os resultados da pesquisa', () => {
    RelatorioPage.selecionarArea('CTI');
    RelatorioPage.preencherPeriodo('2026-01-01', '2026-12-31');
    RelatorioPage.pesquisar();
  
    cy.url().should('include', '/portal_service/reports/moves_today');
  
    cy.get('table tbody tr')
      .should('have.length.greaterThan', 0);
  });
  it('CT-HU04-008 - Deve exibir o agrupamento das movimentações', () => {

    RelatorioPage.selecionarArea('CTI');
    RelatorioPage.preencherPeriodo('2026-01-01', '2026-12-31');
    RelatorioPage.pesquisar();
  
    cy.get('.card.shadow.card-body table')
      .first()
      .find('td')
      .should('be.visible')
      .and('have.text', 'CTI');
  
    cy.get('.card.shadow.card-body table')
      .eq(1)
      .find('thead tr')
      .first()
      .invoke('text')
      .should('match', /\d{1,2} de .+ de \d{4} - \d+ movimentações/);
  });
  it('CT-HU04-009 - Deve exibir as colunas da tabela', () => {
    RelatorioPage.pesquisarMovimentacoes(
      'CTI',
      '2026-01-01',
      '2026-12-31'
    );
  
    cy.get('.card.shadow.card-body table')
      .eq(1)
      .within(() => {
        cy.contains('th', 'Tombo').should('be.visible');
        cy.contains('th', 'Nº de Série').should('be.visible');
        cy.contains('th', 'Descrição').should('be.visible');
        cy.contains('th', 'Lotação Anterior').should('be.visible');
        cy.contains('th', 'Lotação Atual').should('be.visible');
        cy.contains('th', 'Colaborador').should('be.visible');
      });
  });
  it('CT-HU04-010 - Deve exibir registros de movimentação', () => {
    RelatorioPage.selecionarArea('CTI');
    RelatorioPage.preencherPeriodo('2026-01-01', '2026-12-31');
    RelatorioPage.pesquisar();
  
    cy.get('.card.shadow.card-body table')
      .eq(1)
      .find('tbody tr')
      .should('have.length.greaterThan', 0);
  
    cy.get('.card.shadow.card-body table')
      .eq(1)
      .find('tbody tr')
      .first()
      .find('td')
      .should('have.length', 6);
  });
  it('CT-HU04-011 - Deve gerar o relatório em PDF', () => {
    RelatorioPage.selecionarArea('CTI');
    RelatorioPage.preencherPeriodo('2026-01-01', '2026-12-31');
    RelatorioPage.pesquisar();
  
    RelatorioPage.botaoGerarRelatorio()
      .should('have.attr', 'href')
      .and('include', '/portal_service/reports/pdf_create');
  
    RelatorioPage.botaoGerarRelatorio().click();
  
    cy.url().should('include', '/portal_service/reports/pdf_create');
    cy.url().should('include', 'area_name=CTI');
    cy.url().should('include', 'initial_date=2026-01-01');
    cy.url().should('include', 'final_date=2026-12-31');
  });
  it('CT-HU04-012 - Deve validar o conteúdo do relatório em PDF', () => {
    const caminhoPdf = 'cypress/downloads/relatorio-movimentacoes.pdf';
  
    RelatorioPage.selecionarArea('CTI');
    RelatorioPage.preencherPeriodo('2026-01-01', '2026-12-31');
    RelatorioPage.pesquisar();
  
    RelatorioPage.botaoGerarRelatorio()
      .invoke('attr', 'href')
      .then((href) => {
        cy.request({
          method: 'GET',
          url: href,
          encoding: 'binary',
        }).then((response) => {
          expect(response.status).to.eq(200);
  
          cy.writeFile(caminhoPdf, response.body, 'binary').then(() => {
            cy.task('lerPdf', caminhoPdf).then((textoPdf) => {
              const textoNormalizado = textoPdf.replace(/\s+/g, ' ').trim();
  
              expect(textoNormalizado).to.include(
                'Movimentações de Ativos'
              );
  
              expect(textoNormalizado).to.include('CTI');
              expect(textoNormalizado).to.include('01/01/2026');
              expect(textoNormalizado).to.include('31/12/2026');
  
              expect(textoNormalizado).to.include('Tombo');
              expect(textoNormalizado).to.include('Nº_de_Série');
              expect(textoNormalizado).to.include('Descrição');
              expect(textoNormalizado).to.include('Lotação_Atual');
              expect(textoNormalizado).to.include('Lotação_Anterior');
              expect(textoNormalizado).to.include('Colaborador');
  
              expect(textoNormalizado).to.match(
                /\d+\s+Movimentações de Ativos/
              );
  
              expect(textoNormalizado).to.match(
                /\d{2} de [A-Za-zÀ-ÿ]+ de 2026/
              );
            });
          });
        });
      });
  });
});