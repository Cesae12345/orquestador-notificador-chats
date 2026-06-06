describe('Pruebas del Endpoint /webhook de la API', () => {

    it('Debe responder alert: true cuando el mensaje contiene palabras clave', () => {
        cy.request('POST', '/webhook', {
            user: 'Ana',
            message: 'Tenemos un ERROR grave en el sistema'
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('alert', true);
        });
    });

    it('Debe responder alert: false cuando el mensaje es normal', () => {
        cy.request('POST', '/webhook', {
            user: 'Juan',
            message: 'Hola, buenos días a todos'
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('alert', false);
        });
    });

});