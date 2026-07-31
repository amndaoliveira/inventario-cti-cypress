class RelatorioPage {
  menuRelatorios() {
    return cy.contains('span', 'Relatórios');
  }

  opcaoMovimentacaoAtivos() {
    return cy.get('a[href="/portal_service/reports/index"]');
  }

  tituloPagina() {
    return cy.contains('h1', 'Movimentação de Ativos');
  }

  botaoGerarRelatorio() {
    return cy.get('a[href*="/portal_service/reports/pdf_create"]');
  }

  campoArea() {
    return cy.get('#area_name');
  }

  campoDataInicial() {
    return cy.get('#initial_date');
  }

  campoDataFinal() {
    return cy.get('#final_date');
  }

  botaoPesquisar() {
    return cy.get('input[type="submit"][value="Pesquisar"]');
  }

  alertaErro() {
    return cy.get('.bootstrap-growl.alert-danger');
  }

  acessarMovimentacaoAtivos() {
    this.menuRelatorios().click();
    this.opcaoMovimentacaoAtivos().click();
  }

  selecionarArea(area) {
    this.campoArea().select(area);
  }
  pesquisar() {
    this.botaoPesquisar().click();
  }
  
  acessarMovimentacaoAtivos() {
    this.menuRelatorios().click();
    this.opcaoMovimentacaoAtivos().click();
  }
  preencherDataInicial(data) {
    this.campoDataInicial().type(data);
  }
  
  preencherDataFinal(data) {
    this.campoDataFinal().type(data);
  }
  
  preencherPeriodo(dataInicial, dataFinal) {
    this.preencherDataInicial(dataInicial);
    this.preencherDataFinal(dataFinal);
  }

  pesquisarMovimentacoes(area, dataInicial, dataFinal) {
    this.selecionarArea(area);
    this.preencherPeriodo(dataInicial, dataFinal);
    this.pesquisar();
  }
}

export default new RelatorioPage();