class Logger {
  ui(message, details = {}) {
    cy.log(`UI: ${message}`);
    cy.task('log', { category: 'UI', message, details });
  }

  api(message, details = {}) {
    cy.log(`API: ${message}`);
    cy.task('log', { category: 'API', message, details });
  }
}

module.exports = new Logger();
