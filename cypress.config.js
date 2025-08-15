const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor")
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor")
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild")


module.exports = defineConfig({
  projectId: 'obz4yo',
  e2e: {
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportPageTitle: 'Cypress Automation Cucumber Report',
    },
    specPattern: "**/*.feature",
    baseUrl: "https://www.automationpratice.com.br",
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      addCucumberPreprocessorPlugin(on, config);
      
       on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },


  },
});
