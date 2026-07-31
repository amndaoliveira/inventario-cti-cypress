const { defineConfig } = require('cypress');
const fs = require('fs');
const pdf = require('pdf-parse');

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
      on('task', {
        async lerPdf(caminhoArquivo) {
          if (!fs.existsSync(caminhoArquivo)) {
            throw new Error(
              `PDF não encontrado no caminho: ${caminhoArquivo}`
            );
          }

          const buffer = fs.readFileSync(caminhoArquivo);
          const resultado = await pdf(buffer);

          return resultado.text;
        },
      });
      return config;
    },
  },
});