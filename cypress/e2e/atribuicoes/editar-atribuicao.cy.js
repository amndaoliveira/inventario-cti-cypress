import AtribuicaoPage from '../../pages/AtribuicaoPage';

describe('Edição de Atribuições', () => {
  beforeEach(() => {
    cy.login();
  });

  it('CT-HU02-001 - deve acessar a tela de edição de uma atribuição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();

    cy.location('pathname')
      .should('match', /^\/portal_service\/bonds\/\d+\/edit$/);

    AtribuicaoPage.tituloEdicao()
      .should('be.visible');

    AtribuicaoPage.formularioAtribuicao()
      .should('be.visible');
  });
  it('CT-HU02-002 - deve carregar os dados da atribuição selecionada', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.campoArea()
      .should('be.visible')
      .and('not.have.value', '');
  
    AtribuicaoPage.campoSubarea()
      .should('be.visible')
      .and('not.have.value', '');
  
    AtribuicaoPage.tipoColaboradorSelecionado()
      .should('have.length', 1);
  
    AtribuicaoPage.modalidadeSelecionada()
      .should('have.length', 1);
  
    AtribuicaoPage.campoSistemaOperacional()
      .should('be.visible')
      .and('not.have.value', '');
  });
  it('CT-HU02-003 - deve permitir alterar a área da atribuição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.campoSubarea()
      .find('option')
      .then(($subareasAnteriores) => {
        const opcoesAnteriores = [...$subareasAnteriores]
          .map((option) => option.value)
          .join(',');
  
        AtribuicaoPage.campoArea()
          .invoke('val')
          .then((areaAtual) => {
            AtribuicaoPage.campoArea()
              .find('option')
              .then(($areas) => {
                const novaArea = [...$areas].find((option) => {
                  const valor = option.value.trim();
  
                  return valor !== '' && valor !== areaAtual;
                });
  
                expect(novaArea, 'Área alternativa disponível').to.exist;
  
                AtribuicaoPage.selecionarArea(novaArea.value);
  
                AtribuicaoPage.campoArea()
                  .should('have.value', novaArea.value);
              });
          });
  
        AtribuicaoPage.campoSubarea()
          .should('be.visible')
          .find('option')
          .should(($subareasAtuais) => {
            const opcoesAtuais = [...$subareasAtuais]
              .map((option) => option.value)
              .join(',');
  
            expect(opcoesAtuais).not.to.equal(opcoesAnteriores);
          });
      });
  });
  it('CT-HU02-004 - deve permitir alterar a subárea da atribuição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.campoSubarea()
      .should('be.visible')
      .find('option:selected')
      .invoke('text')
      .then((subareaAtual) => {
        const textoAtual = subareaAtual.trim();
  
        AtribuicaoPage.campoSubarea()
          .find('option')
          .then(($options) => {
            const novaSubarea = [...$options].find((option) => {
              const texto = option.text.trim();
              const valor = option.value.trim();
  
              return (
                valor !== '' &&
                texto !== '' &&
                !['selecione', 'selecione...'].includes(texto.toLowerCase()) &&
                texto !== textoAtual
              );
            });
  
            expect(novaSubarea, 'Subárea alternativa disponível').to.exist;
  
            AtribuicaoPage.selecionarSubarea(novaSubarea.value);
  
            AtribuicaoPage.campoSubarea()
              .find('option:selected')
              .invoke('text')
              .then((textoSelecionado) => {
                expect(textoSelecionado.trim())
                  .to.equal(novaSubarea.text.trim());
              });
          });
      });
  });
  it('CT-HU02-005 - deve permitir alterar o tipo de colaborador', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.opcoesTipoColaborador()
      .then(($opcoes) => {
        const opcaoAtual = [...$opcoes].find((opcao) => opcao.checked);
  
        expect(opcaoAtual, 'Tipo atual selecionado').to.exist;
  
        const novaOpcao = [...$opcoes].find(
          (opcao) => opcao.id !== opcaoAtual.id
        );
  
        expect(novaOpcao, 'Tipo alternativo disponível').to.exist;
  
        cy.get(`#${novaOpcao.id}`)
          .check({ force: true })
          .should('be.checked');
  
        cy.get(`#${opcaoAtual.id}`)
          .should('not.be.checked');
      });
  });
  it('CT-HU02-006 - deve permitir alterar o colaborador da atribuição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.tipoColaborador()
      .check({ force: true })
      .should('be.checked');
  
    AtribuicaoPage.colaboradorSelecionado()
      .invoke('text')
      .then((colaboradorAtual) => {
        AtribuicaoPage.abrirListaColaboradores();
  
        AtribuicaoPage.selecionarPrimeiroColaboradorDisponivelDiferente(
          colaboradorAtual.trim()
        );
      });
  });
  
  it('CT-HU02-007 - deve permitir preencher o campo obrigatório Atendido por', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.validarAtendidoPorVazio();
  
    AtribuicaoPage.selecionarAtendente();
  
    AtribuicaoPage.campoAtendidoPor()
      .find('option:selected')
      .should('have.text', 'Atendente');
  });
  it('CT-HU02-008 - deve permitir alterar a modalidade da atribuição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.opcoesModalidade()
      .then(($opcoes) => {
  
        const modalidadeAtual = [...$opcoes].find(opcao => opcao.checked);
  
        expect(modalidadeAtual).to.exist;
  
        const novaModalidade = [...$opcoes].find(
          opcao => opcao.id !== modalidadeAtual.id
        );
  
        cy.get(`#${novaModalidade.id}`)
          .check({ force: true })
          .should('be.checked');
  
        cy.get(`#${modalidadeAtual.id}`)
          .should('not.be.checked');
      });
  });
  it('CT-HU02-009 - deve permitir alterar o sistema operacional', () => {
    const sistemaOperacional = 'WINDOWS 10 PRO';
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
    cy.url().should('include', '/edit');
    
    AtribuicaoPage
    .tipoColaborador()
    .check()
    .should('be.checked');

  AtribuicaoPage
    .campoSistemaOperacional()
    .should('exist')
    .and('be.visible');

  AtribuicaoPage.selecionarSistemaOperacional(sistemaOperacional);

  AtribuicaoPage
    .campoSistemaOperacional()
    .find('option:selected')
    .invoke('text')
    .then((textoSelecionado) => {
      expect(textoSelecionado.trim()).to.eq(sistemaOperacional);
    });
  });
  it('CT-HU02-010 - deve permitir alterar o Pacote Office', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.habilitarPacoteOffice();
  
    AtribuicaoPage.campoPacoteOffice().then(($select) => {
      const valorAtual = $select.val();
  
      const opcoes = [...$select.find('option')]
        .filter(opcao => opcao.value !== '');
  
      expect(opcoes.length).to.be.greaterThan(0);
  
      const novaOpcao = opcoes.find(
        opcao => opcao.value !== valorAtual
      );
  
      expect(novaOpcao).to.exist;
  
      AtribuicaoPage.selecionarPacoteOffice(novaOpcao.value);
  
      AtribuicaoPage.campoPacoteOffice()
        .find('option:selected')
        .invoke('text')
        .then(texto => {
          expect(texto.trim()).to.equal(novaOpcao.text.trim());
        });
    });
  });
  it('CT-HU02-011 - deve permitir alterar as observações da atribuição', () => {
    const novaObservacao = `Observação alterada em teste automatizado ${Date.now()}`;
  
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.campoObservacoes()
      .invoke('val')
      .then((observacaoAtual) => {
        expect(novaObservacao).to.not.equal(observacaoAtual);
  
        AtribuicaoPage.preencherObservacoes(novaObservacao);
  
        AtribuicaoPage.campoObservacoes()
          .should('have.value', novaObservacao);
      });
  });
  it('CT-HU02-012 - deve permitir adicionar um ativo durante a edição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.ultimaLinhaAtivo()
      .should('be.visible');
  
    AtribuicaoPage.campoTomboUltimoAtivo()
      .should('have.value', '');
  
    AtribuicaoPage.campoStatusUltimoAtivo()
      .should('have.value', '');
  
    AtribuicaoPage.selecionarTomboAleatorioUltimoAtivo()
      .then(({ valor, texto }) => {
        AtribuicaoPage.campoTomboUltimoAtivo()
          .should('have.value', valor)
          .find('option:selected')
          .invoke('text')
          .then((textoSelecionado) => {
            expect(textoSelecionado.trim()).to.equal(texto);
          });
      });
  
    AtribuicaoPage.campoStatusUltimoAtivo()
      .find('option')
      .then(($options) => {
        const opcaoValida = [...$options].find(
          (option) => option.value.trim() !== ''
        );
  
        expect(
          opcaoValida,
          'Tipo de vínculo disponível'
        ).to.exist;
  
        AtribuicaoPage.selecionarTipoVinculoUltimoAtivo(
          opcaoValida.value
        );
      });
  
    AtribuicaoPage.campoTomboUltimoAtivo()
      .should(($campo) => {
        expect($campo.val()).to.not.equal('');
      });
  
    AtribuicaoPage.campoStatusUltimoAtivo()
      .should(($campo) => {
        expect($campo.val()).to.not.equal('');
      });
  });
  it('CT-HU02-013 - deve permitir remover um ativo durante a edição', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.linhaAtivo()
      .filter(':visible')
      .its('length')
      .then((quantidadeInicial) => {
        expect(quantidadeInicial).to.be.greaterThan(1);
  
        AtribuicaoPage.removerPrimeiroAtivo();
  
        AtribuicaoPage.linhaAtivo()
          .filter(':visible')
          .should('have.length', quantidadeInicial - 1);
      });
  });
  it('CT-HU02-014 - deve salvar e persistir as alterações da atribuição', () => {
    const observacaoAtualizada = `Alteração automatizada - ${Date.now()}`;
  
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    cy.url().then((urlEdicao) => {
      AtribuicaoPage.selecionarAtendente();
  
      AtribuicaoPage.preencherObservacoes(observacaoAtualizada);
  
      cy.intercept('POST', '**/portal_service/bonds/**')
        .as('salvarEdicao');
  
      AtribuicaoPage.salvarAtribuicao();
  
      cy.wait('@salvarEdicao')
        .its('response.statusCode')
        .should('be.oneOf', [200, 201, 302]);
  
      cy.visit(urlEdicao);
    });
  
    AtribuicaoPage.campoObservacoes()
      .should('be.visible')
      .and('have.value', observacaoAtualizada);
  });
  it('CT-HU02-015 - deve cancelar a edição sem salvar as alterações', () => {
    const observacaoTemporaria = `Teste cancelamento - ${Date.now()}`;
  
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();

    cy.location('pathname').then((caminhoEdicao)=>{
      
      AtribuicaoPage.campoObservacoes()
      .invoke('val')
      .then((observacaoOriginal) => {    
        AtribuicaoPage.preencherObservacoes(observacaoTemporaria);
        AtribuicaoPage.campoObservacoes()
          .should('have.value', observacaoTemporaria);

        AtribuicaoPage.cancelarCadastro();
        
        cy.location('pathname')
        .should('eq', '/portal_service/bonds');
        
        cy.visit(caminhoEdicao)

        AtribuicaoPage.campoObservacoes()
        .should('have.value', observacaoOriginal)
        .and('have.value', observacaoOriginal);
      });
    })
  });
  it('CT-HU02-016 - deve impedir o salvamento sem preencher o campo Atendido por', () => {
    AtribuicaoPage.acessarEdicaoPrimeiraAtribuicao();
  
    AtribuicaoPage.campoAtendidoPor()
      .should('be.visible')
      .select('')
      .should('have.value', '');
  
    AtribuicaoPage.botaoSalvar()
      .should('be.visible')
      .click();
  
    AtribuicaoPage.campoAtendidoPor()
      .should(($campo) => {
        expect($campo).to.have.attr('required');
        expect($campo).to.have.value('');
        expect($campo[0].checkValidity()).to.be.false;
        expect($campo[0].validationMessage).to.not.be.empty;
      });
  
    cy.location('pathname')
      .should('include', '/edit');
  });
});