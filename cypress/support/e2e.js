require('./commands');
require('./apiCommands');
require('cypress-mochawesome-reporter/register');

Cypress.on('uncaught:exception', (err, runnable) => {
  cy.task('log', { category: 'UI', level: 'warn', message: 'Unhandled exception in application', error: err.message });
  return false;
});
