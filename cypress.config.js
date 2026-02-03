const { defineConfig } = require('cypress')

module.exports = defineConfig({
    e2e: {
        baseUrl: 'https://restful-booker.herokuapp.com',
        supportFile: 'cypress/support/e2e.js',
        specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        fixturesFolder: 'cypress/fixtures',
        screenshotsFolder: 'cypress/screenshots',
        videosFolder: 'cypress/videos',
        viewportWidth: 1280,
        viewportHeight: 720,
        defaultCommandTimeout: 10000,
        requestTimeout: 10000,
        responseTimeout: 10000,
        video: true,
        screenshotOnRunFailure: true,
        watchForFileChanges: false,
        chromeWebSecurity: false,
        env: {
            apiUrl: 'https://restful-booker.herokuapp.com',
            username: 'admin',
            password: 'password123'
        },
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
    },
})