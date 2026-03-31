const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    viewportWidth: 1280, // Resolução HD padrão (ou 1920 para Full HD)
    viewportHeight: 720,
    screenshotOnRunFailure: true, 
    trashAssetsBeforeRuns: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
