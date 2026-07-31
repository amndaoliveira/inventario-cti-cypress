class AtribuicoesPorAreaPage {
  menuRelatorios() {
    return cy.get('a[data-target="#collapseTwo"]');
  }

  menuAtribuicoesPorArea() {
    return cy.get(
      'a[href="/portal_service/reports/assignments_by_area"]'
    );
  }

  tituloPagina() {
    return cy.contains(
      'h1',
      'Atribuições por Área/Subárea'
    );
  }

  botaoGerarRelatorio() {
    return cy.get(
      'a[href="/portal_service/reports/assignments_by_area_pdf"]'
    );
  }

  radioSintetico() {
    return cy.get('#type_syntetic');
  }

  radioAnalitico() {
    return cy.get('#type_analytic');
  }

  campoArea() {
    return cy.get('#search_area');
  }

  campoSubarea() {
    return cy.get('#search_subarea');
  }

  botaoPesquisar() {
    return cy.get('input[type="submit"][value="Pesquisar"]');
  }

  selecionarTipoSintetico() {
    this.radioSintetico().check();
  }

  selecionarTipoAnalitico() {
    this.radioAnalitico().check();
  }

  acessarPagina() {
    this.menuAtribuicoesPorArea().then(($link) => {
      if (!$link.is(':visible')) {
        this.menuRelatorios().click();
      }
    });

    this.menuAtribuicoesPorArea()
      .should('be.visible')
      .click();
  }

  selecionarArea(area) {
    this.campoArea().select(area);
  }

  pesquisar() {
    this.botaoPesquisar().click();
  }
  selecionarSubarea(subarea) {
    this.campoSubarea().select(subarea);
  }
  
  pesquisarPorAreaESubarea(area, subarea) {
    this.selecionarArea(area);
    this.selecionarSubarea(subarea);
    this.pesquisar();
  }

  selecionarPrimeiraSubareaDisponivel() {
    this.campoSubarea()
      .find('option')
      .eq(1)
      .invoke('val')
      .then((valorSubarea) => {
        this.campoSubarea().select(valorSubarea);
      });
  }
  
  botaoGerarRelatorio() {
    return cy.get(
      'a[href*="/portal_service/reports/assignments_by_area_pdf"]'
    );
  }
}

export default new AtribuicoesPorAreaPage();