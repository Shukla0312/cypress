const { defineConfig } = require('cypress');
const mochawesome = require('cypress-mochawesome-reporter/plugin');
const path = require('path');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  video: false,
  screenshotOnRunFailure: true,
  trashAssetsBeforeRuns: true,
  blockHosts: ['*.backtrace.io'],
  reporterOptions: {
    reportDir: 'reports/mochawesome',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  },
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.spec.js',
    pageLoadTimeout: 60000,
    defaultCommandTimeout: 10000,
    requestTimeout: 20000,
    responseTimeout: 20000,
    taskTimeout: 20000,
    execTimeout: 20000,
    testTimeout: 20000,
    retries: {
      runMode: 1,
      openMode: 1
    },
    setupNodeEvents(on, config) {
      mochawesome(on);

      on('task', {
        log(message) {
          console.log(JSON.stringify(message));
          return null;
        }
      });

      const environment = config.env.config || 'dev';
      const envConfig = require(path.resolve(__dirname, 'config', `${environment}.json`));
      config.baseUrl = envConfig.baseUrl || config.baseUrl;
      config.env = { ...config.env, ...envConfig };

      return config;
    }
  }
});
