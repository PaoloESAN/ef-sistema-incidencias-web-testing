# Pruebas Cypress del Centro de incidencias

Suite de pruebas E2E para el aplicativo local de gestión de incidencias. Incluye
15 casos para verificar el panel y sus secciones, las consultas (búsqueda y
filtros por estado) y el registro de incidencias.

## Requisitos

- Node.js y npm.
- El aplicativo disponible en `http://localhost:3000/`.

## Instalación y ejecución

```bash
npm install
npm run cypress:run
```

Para abrir el ejecutor interactivo:

```bash
npm run cypress:open
```

La URL base se configura en `cypress.config.js`.

## Casos cubiertos

### Panel general (`cypress/e2e/dashboard.cy.js`) — 5 casos

1. Encabezado y título del centro de incidencias.
2. Secciones e indicadores del resumen.
3. Tabla de incidencias recientes y columnas.
4. Navegación al listado y regreso al panel.
5. Acceso al listado completo desde «Ver todas».

### Consultas (`cypress/e2e/queries.cy.js`) — 6 casos

6. Búsqueda por título.
7. Búsqueda por código de incidencia.
8. Resultado vacío al buscar un texto sin coincidencias.
9. Filtro por estado «Abierta».
10. Filtro por estado «En progreso».
11. Filtro por estado «Resuelta».

### Registro (`cypress/e2e/incidents.cy.js`) — 4 casos

12. Campos y opciones disponibles en el formulario.
13. Validación de campos obligatorios.
14. Cancelación del registro.
15. Creación de una incidencia y consulta posterior por su título, verificando
    categoría, prioridad, reportante y ubicación.
