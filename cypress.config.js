const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // baseUrl is the website we are testing.
    // cy.visit('/') will go to saucedemo.com
    // cy.visit('/inventory.html') will go to saucedemo.com/inventory.html
    baseUrl: 'https://www.saucedemo.com',

    setupNodeEvents(on, config) {
      // nothing needed here for now
    },
  },
});
