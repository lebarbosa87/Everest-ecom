const { defineConfig } = require('cypress')

module.exports = defineConfig({
  expose: {
    apiUrl: 'https://serverest.dev',
  },
  e2e: {
    baseUrl: 'https://front.serverest.dev',
    viewportWidth: 1366,
    viewportHeight: 768,
  },
})