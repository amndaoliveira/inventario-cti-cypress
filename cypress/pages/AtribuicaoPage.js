class AtribuicaoPage {

  menuAtribuicoes() {
    return cy.get('a[href="/portal_service/bonds"]')
      .contains('Atribuições');
  }

  botaoNovaAtribuicao() {
    return cy.contains('button', 'Nova Atribuição');
  }

  acessarPaginaAtribuicoes() {
    this.menuAtribuicoes().click();
  }

  acessarNovaAtribuicao() {
    this.acessarPaginaAtribuicoes();

    cy.url().should('include', '/portal_service/bonds');

    this.botaoNovaAtribuicao()
      .should('be.visible')
      .click();
  }

  tituloPagina() {
    return cy.contains('h6', 'Nova Atribuição');
  }

  formulario() {
    return cy.get('form[action="/portal_service/bonds"]');
  }

  campoArea() {
    return cy.get('#set_area');
  }

  campoSubarea() {
    return cy.get('#resp_subarea');
  }

  selecionarArea(area) {
    this.campoArea()
      .should('be.visible')
      .select(area);
  }
  
  selecionarSubarea(subarea) {
    this.campoSubarea()
      .should('be.visible')
      .select(subarea);
  }

  tipoColaborador() {
    return cy.get('#bond_employee_type_colaborador');
  }

  tipoSemColaborador() {
    return cy.get('#bond_employee_type_sem_usuario');
  }

  colaboradorSelecionado() {
    return cy.get('#select2-collaborators-container');
  }

  tipoColaboradorSelecionado() {
    return cy.get(
      '#bond_employee_type_colaborador:checked,' +
     '#bond_employee_type_sem_usuario:checked, ' +
      '#bond_employee_type_subarea:checked'
      );
  }

  opcoesTipoColaborador() {
    return cy.get(
      '#bond_employee_type_colaborador, ' +
      '#bond_employee_type_sem_usuario, ' +
      '#bond_employee_type_subarea'
    );
  }

  abrirListaColaboradores() {
    this.colaboradorSelecionado()
      .should('be.visible')
      .click();
  }
  
  selecionarPrimeiroColaboradorDisponivelDiferente(nomeAtual) {
    this.opcoesColaborador()
      .should('be.visible')
      .then(($opcoes) => {
        const novaOpcao = [...$opcoes].find((opcao) => {
          const nome = opcao.textContent.trim();
  
          return (
            nome !== '' &&
            nome !== nomeAtual &&
            nome.toLowerCase() !== 'selecione ...'
          );
        });
  
        expect(novaOpcao, 'Colaborador alternativo disponível').to.exist;
  
        cy.wrap(novaOpcao).click();
  
        this.colaboradorSelecionado()
          .invoke('text')
          .then((nomeSelecionado) => {
            expect(nomeSelecionado.trim())
              .to.equal(novaOpcao.textContent.trim());
          });
      });
  }

  tipoSubarea() {
    return cy.get('#bond_employee_type_subarea');
  }

  campoColaborador() {
    return cy.get('#collaborators');
  }

  opcaoSelecionadaColaborador() {
    return cy.get('#select2-collaborators-container');
  }

  selecionarTipoColaborador() {
    this.tipoColaborador()
      .should('exist')
      .check({ force: true });
  }

  campoAtendidoPor() {
    return cy.get('#attended');
  }

  validarAtendidoPorVazio() {
    this.campoAtendidoPor()
      .should('be.visible')
      .and('have.attr', 'required');
  
    this.campoAtendidoPor()
      .should('have.value', '');
  }
  
  selecionarAtendente() {
    this.campoAtendidoPor()
      .should('be.visible')
      .select('Atendente')
      .should('have.value', '11');
  }

  campoPesquisaColaborador() {
    return cy.get('.select2-search__field');
  }
  
  opcoesColaborador() {
    return cy.get('.select2-results__option');
  }
  
  selecionarColaborador(nome) {
    this.tipoColaborador()
      .check()
      .should('be.checked');
  
    this.colaboradorSelecionado()
      .click();
  
    this.campoPesquisaColaborador()
      .should('be.visible')
      .type(nome);
  
    this.opcoesColaborador()
      .contains(nome)
      .click();
  }

  validarColaboradorSemSelecao() {
    this.colaboradorSelecionado()
      .should('be.visible')
      .and('have.text', 'Selecione ...')
      .and('have.attr', 'title', 'Selecione ...');
  }

  modalidadePresencial() {
    return cy.get('#bond_modality_presencial');
  }

  modalidadeHomeOffice() {
    return cy.get('#bond_modality_home_office');
  }
  
  opcoesModalidade() {
    return cy.get(
      '#bond_modality_presencial, #bond_modality_home_office'
    );
  }

  selecionarModalidadePresencial() {
    this.modalidadePresencial()
      .check({ force : true })
  }
  
  selecionarModalidadeHomeOffice() {
    this.modalidadeHomeOffice()
      .check({ force: true })
  }

  modalidadeSelecionada() {
    return cy.get(
      '#bond_modality_presencial:checked, ' +
      '#bond_modality_home_office:checked'
      );
  }

  campoSistemaOperacional() {
    return cy.get('#so');
  }

  selecionarSistemaOperacional(sistemaOperacional) {
    this.campoSistemaOperacional()
      .should('be.visible')
      .select(sistemaOperacional);

      this.campoSistemaOperacional()
      .find('option:selected')
      .invoke('text')
      .then((textoSelecionado) => {
        expect(textoSelecionado.trim()).to.eq(sistemaOperacional);
      });
  }

  checkboxPacoteOffice() {
    return cy.get('#check_office');
  }

  campoPacoteOffice() {
    return cy.get('#key');
  }

  habilitarPacoteOffice() {
    this.checkboxPacoteOffice()
      .should('be.visible')
      .check({ force: true })
      .should('be.checked');
  }

  selecionarPacoteOffice(pacoteOffice) {
    this.campoPacoteOffice()
      .should('be.visible')
      .select(pacoteOffice)
      .should('have.value', pacoteOffice);
  }

  campoObservacoes() {
    return cy.get('#bond_observation');
  }

  preencherObservacoes(observacao) {
    this.campoObservacoes()
      .should('be.visible')
      .clear()
      .type(observacao)
      .should('have.value', observacao);
  }

  botaoAdicionarAtivo() {
    return cy.get('#btn_asset');
  }

  containerAtivos() {
    return cy.get('#bond_asset');
  }
    
  campoTombo() {
    return cy.get('#set_tombo');
  }
  
  campoDescricaoAtivo() {
    return cy.get('#set_description');
  }
  
  campoStatusAtivo() {
    return cy.get('#set_status');
  }

  adicionarCampoAtivo() {
    this.botaoAdicionarAtivo()
      .click({ force: true });
  }
  
  selecionarTombo(tombo) {
    this.campoTombo()
      .should('exist')
      .select(tombo, { force: true });
  }
  
  selecionarStatusAtivo(status) {
    this.campoStatusAtivo()
      .should('be.visible')
      .select(status);
  }

  linhaAtivo() {
    return cy.get('#bond_asset .nested-fields');
  }
  
  campoTipoVinculo() {
    return cy.get('#set_status');
  }
  
  selecionarTipoVinculo(tipoVinculo) {
    this.campoTipoVinculo()
      .should('be.visible')
      .select(tipoVinculo);
  }

  botaoRemoverAtivo() {
    return cy.get('#bond_asset .remove_fields');
  }
  
  removerAtivo() {
    this.botaoRemoverAtivo()
      .should('be.visible')
      .click();
  }
  
  botaoRemoverPrimeiroAtivo() {
    return cy.get('#bond_asset .remove_fields').first();
  }
  
  removerPrimeiroAtivo() {
    this.botaoRemoverPrimeiroAtivo()
      .should('be.visible')
      .click();
  }
  botaoSalvar() {
    return cy.get('input[type="submit"][value="Salvar"]');
  }
  
  salvarAtribuicao() {
    this.botaoSalvar()
      .should('be.visible')
      .and('be.enabled')
      .click();
  }
  
  selecionarTomboAleatorio() {
    return this.campoTombo()
      .should('exist')
      .find('option')
      .then(($options) => {
        const opcoesValidas = [...$options].filter((option) => {
          const valor = option.value.trim();
          const texto = option.text.trim().toLowerCase();
  
          return (
            valor !== '' &&
            texto !== 'selecione' &&
            texto !== 'selecione...'
          );
        });
  
        expect(opcoesValidas, 'Tombos disponíveis')
          .to.have.length.greaterThan(0);
  
        const tomboSelecionado =
          opcoesValidas[
            Math.floor(Math.random() * opcoesValidas.length)
          ];
  
        const dadosTombo = {
          valor: tomboSelecionado.value,
          texto: tomboSelecionado.text.trim(),
        };
  
        cy.log(`Tombo selecionado: ${dadosTombo.texto}`);
  
        return this.campoTombo()
          .select(dadosTombo.valor, { force: true })
          .should('have.value', dadosTombo.valor)
          .then(() => dadosTombo);
      });
  }
  
  ultimaLinhaAtivo() {
    return this.linhaAtivo().last();
  }
  
  campoTomboUltimoAtivo() {
    return this.ultimaLinhaAtivo().find('#set_tombo');
  }
  
  campoStatusUltimoAtivo() {
    return this.ultimaLinhaAtivo().find('#set_status');
  }

  selecionarTipoVinculoUltimoAtivo(tipoVinculo) {
    this.campoStatusUltimoAtivo()
      .should('be.visible')
      .select(tipoVinculo)
      .should('have.value', tipoVinculo);
  }

  selecionarTomboAleatorioUltimoAtivo() {
    return this.campoTomboUltimoAtivo()
      .should('exist')
      .find('option')
      .then(($options) => {
        const opcoesValidas = [...$options].filter((option) => {
          const valor = option.value.trim();
          const texto = option.textContent.trim().toLowerCase();
  
          return (
            valor !== '' &&
            texto !== 'selecione' &&
            texto !== 'selecione...' &&
            texto !== 'selecione ...'
          );
        });
  
        expect(opcoesValidas, 'Tombos disponíveis')
          .to.have.length.greaterThan(0);
  
        const tomboSelecionado =
          opcoesValidas[Math.floor(Math.random() * opcoesValidas.length)];
  
        const valor = tomboSelecionado.value;
        const texto = tomboSelecionado.textContent.trim();
  
        return this.campoTomboUltimoAtivo()
          .select(valor, { force: true })
          .should('have.value', valor)
          .then(() => {
            return { valor, texto };
          });
      });
  }
  
  botaoCancelar() {
    return cy.contains('button', 'Cancelar');
  }
  
  cancelarCadastro() {
    this.botaoCancelar()
      .should('be.visible')
      .click();
  }
  botaoEditarPrimeiraAtribuicao() {
    return cy.get('a[href*="/portal_service/bonds/"][href$="/edit"]')
      .first();
  }
  
  acessarEdicaoPrimeiraAtribuicao() {
    this.acessarPaginaAtribuicoes();
  
    cy.location('pathname')
      .should('eq', '/portal_service/bonds');
  
    this.botaoEditarPrimeiraAtribuicao()
      .should('be.visible')
      .click();
  }
  
  tituloEdicao() {
    return cy.contains('h6', 'Atualizando Atribuição');
  }
  
  formularioAtribuicao() {
    return cy.get('form')
      .filter((_, formulario) => {
        const action = formulario.getAttribute('action') || '';
  
        return action.includes('/portal_service/bonds');
      });
  }
}
export default new AtribuicaoPage();