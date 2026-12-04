describe('Consulta de incidencias', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('busca incidencias por parte del título', () => {
    cy.get('input[aria-label="Buscar incidencias"]').type('sistema de ventas');
    cy.get('tbody tr').should('have.length', 1)
      .and('contain.text', 'No se puede acceder al sistema de ventas');
  });

  it('busca una incidencia por su código', () => {
    cy.get('input[aria-label="Buscar incidencias"]').type('INC-1042');
    cy.get('tbody tr').should('have.length', 1)
      .and('contain.text', 'INC-1042');
  });

  it('no muestra filas cuando la búsqueda no encuentra coincidencias', () => {
    cy.get('input[aria-label="Buscar incidencias"]').type('sin-coincidencias-cypress');
    cy.get('tbody tr').should('have.length', 1)
      .and('contain.text', 'No hay incidencias que coincidan con la búsqueda.');
  });

  it('filtra los resultados por estado abierta', () => {
    cy.get('select[aria-label="Filtrar por estado"]').select('Abierta');
    cy.get('tbody tr').should('have.length.greaterThan', 0)
      .each(($row) => {
        cy.wrap($row).should('contain.text', 'Abierta');
      });
  });

  it('filtra los resultados por estado en progreso', () => {
    cy.get('select[aria-label="Filtrar por estado"]').select('En progreso');
    cy.get('tbody tr').should('have.length.greaterThan', 0)
      .each(($row) => {
        cy.wrap($row).should('contain.text', 'En progreso');
      });
  });

  it('filtra los resultados por estado resuelta', () => {
    cy.get('select[aria-label="Filtrar por estado"]').select('Resuelta');
    cy.get('tbody tr').should('have.length.greaterThan', 0)
      .each(($row) => {
        cy.wrap($row).should('contain.text', 'Resuelta');
      });
  });
});
