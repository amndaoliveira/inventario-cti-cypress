const { defineConfig } = require('cypress');

module.exports = defineConfig({
  allowCypressEnv: false,

  viewportWidth: 1440,
  viewportHeight: 900,

  video: true,
  screenshotOnRunFailure: true,
  downloadsFolder: 'cypress/downloads',

  e2e: {
    baseUrl: 'http://testeqa.pge.ce.gov.br',

    setupNodeEvents(on, config) {
      return config;
    },
  },
});