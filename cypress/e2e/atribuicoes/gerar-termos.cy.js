import GeracaoTermosPage from '../../pages/GeracaoTermosPage';

describe('Geração de Termos', () => {
  beforeEach(() => {
    cy.login();

    GeracaoTermosPage.menuAtribuicoes()
      .contains('Atribuições')
      .click();

    cy.location('pathname')
      .should('eq', '/portal_service/bonds');
  });

  it('CT-HU03-001 - deve exibir o botão Gerar Termos', () => {
    GeracaoTermosPage.botaoGerarTermos()
      .should('be.visible')
      .and('contain.text', 'Gerar Termos');
  });

  it('CT-HU03-002 - deve selecionar uma atribuição', () => {
    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
  });

  it('CT-HU03-003 - deve abrir o modal de geração de termos', () => {
    GeracaoTermosPage.abrirModal();

    GeracaoTermosPage.tituloModal()
      .should('be.visible')
      .and('have.text', 'Gerar Termos');
  });

  it('CT-HU03-004 - deve exibir os tipos de termo e o botão Gerar', () => {
    GeracaoTermosPage.abrirModal();

    GeracaoTermosPage.opcaoResponsabilidade()
      .should('be.visible');

    GeracaoTermosPage.opcaoEmprestimo()
      .should('be.visible');

    GeracaoTermosPage.botaoGerar()
      .should('be.visible')
      .and('contain.text', 'Gerar');
  });

  it('CT-HU03-005 - deve selecionar o termo de Responsabilidade', () => {
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarResponsabilidade();
  });

  it('CT-HU03-006 - deve selecionar o termo de Empréstimo', () => {
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarEmprestimo();
  });

  it('CT-HU03-007 - deve permitir apenas um tipo de termo por vez', () => {
    GeracaoTermosPage.abrirModal();

    GeracaoTermosPage.selecionarResponsabilidade();
    GeracaoTermosPage.selecionarEmprestimo();

    GeracaoTermosPage.opcaoEmprestimo()
      .should('be.checked');

    GeracaoTermosPage.opcaoResponsabilidade()
      .should('not.be.checked');
  });

  it('CT-HU03-008 - deve fechar o modal pelo ícone X', () => {
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.fecharModalComRetentativa();
  });
  it('CT-HU03-009 - deve impedir gerar termo sem selecionar atribuição', () => {

    GeracaoTermosPage.abrirModal();

    GeracaoTermosPage.selecionarResponsabilidade();

    cy.on('window:alert', (texto) => {
        expect(texto).to.equal(
            'Selecione um tipo de Termo e uma ou mais Atribuiçôes'
        );
    });

    GeracaoTermosPage.botaoGerar().click();
  });
  it('CT-HU03-010 - deve impedir gerar termo sem selecionar o tipo', () => {

    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
    GeracaoTermosPage.abrirModal();

    cy.on('window:alert', (texto) => {
        expect(texto).to.equal(
            'Selecione um tipo de Termo e uma ou mais Atribuiçôes'
        );
    });

    GeracaoTermosPage.botaoGerar().click();

  });
  it('CT-HU03-011 - deve gerar Termo de Responsabilidade', () => {
    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarResponsabilidade();
  
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
  
    GeracaoTermosPage.botaoGerar()
      .should('be.visible')
      .click();
  
    cy.get('@windowOpen')
      .should('have.been.calledOnce')
      .then((stub) => {
        const urlGerada = stub.firstCall.args[0];
  
        expect(urlGerada).to.include(
          '/portal_service/bonds/term_responsibility_asset'
        );
  
        expect(urlGerada).to.include('term_type=liability');
        expect(urlGerada).to.match(/bonds_ids=\d+/);
      });
  });
  it('CT-HU03-012 - deve gerar Termo de Empréstimo', () => {
    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarEmprestimo();
  
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
  
    GeracaoTermosPage.botaoGerar()
      .should('be.visible')
      .click();
  
    cy.get('@windowOpen')
      .should('have.been.calledOnce')
      .then((stub) => {
        const urlGerada = stub.firstCall.args[0];
  
        expect(urlGerada).to.include(
          '/portal_service/bonds/term_responsibility_asset'
        );
  
        expect(urlGerada).to.include('term_type=loan');
  
        expect(urlGerada).to.match(/bonds_ids=\d+/);
      });
  });
  it('CT-HU03-013 - deve gerar PDF de Responsabilidade com os dados obrigatórios', () => {
    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarResponsabilidade();
  
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
  
    GeracaoTermosPage.botaoGerar()
      .should('be.visible')
      .click();
  
    cy.get('@windowOpen')
      .should('have.been.calledOnce')
      .then((stub) => {
        const urlGerada = stub.firstCall.args[0];
        const nomeArquivo = 'termo-responsabilidade.pdf';
        const caminhoRelativo = `cypress/downloads/${nomeArquivo}`;
        const caminhoAbsoluto = `${Cypress.config('projectRoot')}/${caminhoRelativo}`;
  
        cy.request({
          url: urlGerada,
          encoding: 'binary',
        }).then((response) => {
          expect(response.status).to.equal(200);
          expect(response.headers['content-type']).to.include('application/pdf');
  
          cy.writeFile(
            caminhoRelativo,
            response.body,
            'binary'
          );
  
          cy.task('lerPdf', caminhoAbsoluto)
            .then((textoPdf) => {
              expect(textoPdf).to.include(
                'TERMO DE RESPONSABILIDADE'
              );
  
              expect(textoPdf).to.include('Nome:');
              expect(textoPdf).to.include('CPF:');
              expect(textoPdf).to.include('Área:');
              expect(textoPdf).to.include('ATIVOS ATRIBUIDOS');
              expect(textoPdf).to.include('Tombo');
              expect(textoPdf).to.include('Descrição');
              expect(textoPdf).to.include('Assinatura');
              expect(textoPdf).to.include('Fortaleza');
            });
        });
      });
  });

  it('CT-HU03-014 - deve gerar PDF de Empréstimo com os dados obrigatórios', () => {
    GeracaoTermosPage.selecionarPrimeiraAtribuicao();
    GeracaoTermosPage.abrirModal();
    GeracaoTermosPage.selecionarEmprestimo();
  
    cy.window().then((win) => {
      cy.stub(win, 'open').as('windowOpen');
    });
  
    GeracaoTermosPage.botaoGerar()
      .should('be.visible')
      .click();
  
    cy.get('@windowOpen')
      .should('have.been.calledOnce')
      .then((stub) => {
        const urlGerada = stub.firstCall.args[0];
  
        const nomeArquivo = 'termo-emprestimo.pdf';
        const caminhoRelativo = `cypress/downloads/${nomeArquivo}`;
        const caminhoAbsoluto =
          `${Cypress.config('projectRoot')}/${caminhoRelativo}`;
  
        cy.request({
          url: urlGerada,
          encoding: 'binary',
        }).then((response) => {
          expect(response.status).to.equal(200);
          expect(response.headers['content-type'])
            .to.include('application/pdf');
  
          cy.writeFile(
            caminhoRelativo,
            response.body,
            'binary'
          );
  
          cy.task('lerPdf', caminhoAbsoluto)
            .then((textoPdf) => {
  
              // ajuste este título conforme o PDF real
              expect(textoPdf).to.include('TERMO DE EMPRÉSTIMO');
  
              expect(textoPdf).to.include('Nome:');
              expect(textoPdf).to.include('CPF:');
              expect(textoPdf).to.include('Área:');
  
              // manter igual ao texto extraído do PDF
              expect(textoPdf).to.include('ATIVOS ATRIBUIDOS');
  
              expect(textoPdf).to.include('Tombo');
              expect(textoPdf).to.include('Descrição');
              expect(textoPdf).to.include('Fortaleza');
              expect(textoPdf).to.include('Assinatura');
            });
        });
      });
  });
});