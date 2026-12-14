import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    specPattern: 'cypress/storybook/**/*.cy.js',
    supportFile: false,
  },
  video: false,
  screenshotOnRunFailure: false,
});
