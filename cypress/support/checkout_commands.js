import { faker } from '@faker-js/faker';

Cypress.Commands.add('acessarCheckout', () => {
    cy.visit('/checkout-one');
})

Cypress.Commands.add('preencherPrimeiroNome', (primeironome) => {
    cy.get('#fname').type(primeironome);

})
Cypress.Commands.add('preencherSegundoNome', (segundonome) => {
    cy.get('#lname').type(segundonome);

})

Cypress.Commands.add('preencherEmpresa', (empresa) => {
    cy.get('#cname').type(empresa);

})
Cypress.Commands.add('preencherEmail', (email) => {
    cy.get('#email').type(email);

})
Cypress.Commands.add('preencherPais', (pais) => {
    cy.get('#country').select(1);

})
Cypress.Commands.add('preencherCidade', (cidade) => {
    cy.get("#city").select(1);

})

Cypress.Commands.add('preencherCep', (cep) => {
    cy.get('#zip').type(cep);

})
Cypress.Commands.add('preencherEndereçoCompleto', (endereço) => {
    cy.get('#faddress').type(endereço);
})
Cypress.Commands.add('preencherNotasAdicionais', (notas) => {
    cy.get('#messages').type(notas);
})

Cypress.Commands.add('clicarSalvarAgenda', () => {
    cy.get('#materialUnchecked').click();

})
Cypress.Commands.add('clicarSalvar', () => {
    cy.contains('button', 'Save').click();
});

Cypress.Commands.add('clicarDirectBank', () => {
    cy.get('#html').check();
});

Cypress.Commands.add('clicarBancoMovel', () => {
    cy.get('#javascript').check();
});

Cypress.Commands.add('clicarPayPal', () => {
    cy.get('#css').check();
});