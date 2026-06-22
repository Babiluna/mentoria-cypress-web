const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    defaultCommandTimeout: 10000,
    baseUrl:'https://www.automationpratice.com.br',
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
