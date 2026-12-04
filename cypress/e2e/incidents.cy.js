describe('Registro de incidencias', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('button', 'Reportar incidencia').click();
  });

  it('abre el formulario y muestra sus campos y opciones', () => {
    cy.get('[role="dialog"]').within(() => {
      cy.contains('h2', 'Registrar incidencia').should('be.visible');
      cy.get('input[name="title"]').should('be.visible');
      cy.get('textarea[name="description"]').should('be.visible');
      cy.get('select[name="category"] option').should('have.length', 5);
      cy.get('select[name="priority"] option').should('have.length', 3);
      cy.get('input[name="reporter"]').should('be.visible');
      cy.get('input[name="location"]').should('be.visible');
    });
  });

  it('valida los campos obligatorios al intentar registrar el formulario vacío', () => {
    cy.get('[role="dialog"] input[required], [role="dialog"] textarea[required]')
      .should('have.length', 3);
    cy.contains('[role="dialog"] button', 'Registrar incidencia').click();
    cy.get('[role="dialog"]').should('be.visible');
    cy.get('[role="dialog"] input[required]:invalid, [role="dialog"] textarea[required]:invalid')
      .should('have.length', 3);
  });

  it('cierra el formulario al cancelar el registro', () => {
    cy.contains('[role="dialog"] button', 'Cancelar').click();
    cy.get('[role="dialog"]').should('not.exist');
  });

  it('registra una incidencia y permite encontrarla en el listado', () => {
    const title = `Incidencia Cypress ${Date.now()}`;

    cy.get('[role="dialog"] input[name="title"]').type(title);
    cy.get('[role="dialog"] textarea[name="description"]')
      .type('Prueba automatizada de creación y consulta.');
    cy.get('[role="dialog"] select[name="category"]').select('Infraestructura');
    cy.get('[role="dialog"] select[name="priority"]').select('Alta');
    cy.get('[role="dialog"] input[name="reporter"]').type('Cypress QA');
    cy.get('[role="dialog"] input[name="location"]').type('Laboratorio Cypress');
    cy.contains('[role="dialog"] button', 'Registrar incidencia').click();

    cy.get('[role="dialog"]').should('not.exist');
    cy.get('input[aria-label="Buscar incidencias"]').type(title);
    cy.get('tbody tr').should('have.length', 1)
      .and('contain.text', title)
      .and('contain.text', 'Infraestructura')
      .and('contain.text', 'Alta')
      .and('contain.text', 'Cypress QA')
      .and('contain.text', 'Laboratorio Cypress');
  });
});
