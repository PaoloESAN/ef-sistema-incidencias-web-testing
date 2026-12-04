describe('Panel general de incidencias', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra el encabezado del centro de incidencias', () => {
    cy.title().should('eq', 'Centro de incidencias');
    cy.contains('h1', 'Panel de incidencias').should('be.visible');
    cy.contains('Registra, organiza y da seguimiento a los reportes de tu equipo.')
      .should('be.visible');
  });

  it('presenta las secciones de resumen y sus indicadores', () => {
    cy.get('[aria-label="Resumen de incidencias"]')
      .should('be.visible')
      .within(() => {
        cy.contains('Total de reportes').should('be.visible');
        cy.contains('Abiertas').should('be.visible');
        cy.contains('En progreso').should('be.visible');
        cy.contains('Prioridad alta').should('be.visible');
      });
  });

  it('muestra incidencias recientes con sus columnas principales', () => {
    cy.contains('h2', 'Incidencias recientes').should('be.visible');
    cy.get('table thead').should('contain.text', 'INCIDENCIA')
      .and('contain.text', 'CATEGORÍA')
      .and('contain.text', 'PRIORIDAD')
      .and('contain.text', 'REPORTADO POR')
      .and('contain.text', 'FECHA')
      .and('contain.text', 'ESTADO');
    cy.get('tbody tr').should('have.length.greaterThan', 0);
  });

  it('permite abrir el listado desde la navegación lateral y volver al panel', () => {
    cy.contains('button', 'Incidencias').click();
    cy.contains('h1', 'Todas las incidencias').should('be.visible');

    cy.contains('button', 'Volver al panel').click();
    cy.contains('h1', 'Panel de incidencias').should('be.visible');
  });

  it('permite consultar el listado completo desde incidencias recientes', () => {
    cy.contains('button', 'Ver todas').click();
    cy.contains('h1', 'Todas las incidencias').should('be.visible');
    cy.contains('h2', 'Listado de incidencias').should('be.visible');
  });
});
