const { defineConfig } = require('cypress');
const fs = require('node:fs');
const path = require('node:path');

module.exports = defineConfig({
  video: false,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'reportes/capturas',
  viewportWidth: 1280,
  viewportHeight: 800,
  defaultCommandTimeout: 10000,
  responseTimeout: 30000,
  reporter: 'junit',
  reporterOptions: { mochaFile: 'reportes/junit/resultado-[hash].xml', toConsole: true },
  retries: 0,
  env: { petstoreUrl: 'https://petstore.swagger.io/v2' },
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
    setupNodeEvents(on, config) {
      on('after:spec', (spec, results) => {
        if (!results) return;
        const folder = path.join(config.projectRoot, 'reportes', 'ejecucion');
        fs.mkdirSync(folder, { recursive: true });
        const data = {
          spec: spec.relative,
          fechaUTC: new Date().toISOString(),
          estadisticas: results.stats,
          pruebas: (results.tests || []).map(t => ({ titulo: t.title, estado: t.state,
            intentos: (t.attempts || []).map(a => ({ estado: a.state, error: a.error?.message || null })) })),
          error: results.error || null
        };
        fs.writeFileSync(path.join(folder, `${spec.name}.json`), JSON.stringify(data, null, 2));
      });
      return config;
    }
  }
});
