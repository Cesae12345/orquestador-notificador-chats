const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        baseUrl: 'http://localhost:8000',
        supportFile: false, // 👈 ¡Esta línea es la clave! Le dice a Cypress que no busque ese archivo
    },
});