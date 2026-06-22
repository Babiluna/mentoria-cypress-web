
///<reference types = "cypress"/>
import { faker } from '@faker-js/faker';


describe(`Checkout}`, () => {


    it(`Checkout Realizado com Sucesso`, () => {
       // cy.visit('/login');
        //cy.get('#user').type(email);
        //cy.get('#password').type(senha);
       // cy.get('#btnLogin').click();
       // cy.get('#swal2-title')
       //     .should('have.text', 'Login realizado')
       //     .should('be.visible');

 cy.login('barbar01@teste.com', 123456)

 
    });


});