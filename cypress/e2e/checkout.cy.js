
///<reference types = "cypress"/>
import { faker } from '@faker-js/faker';


describe(`Checkout}`, () => {


    it(`Login`, () => {
        cy.login('barbar01@teste.com', 123456)

    });

    it.only(`Checkout com sucesso - Direct Bank`, () => {
        cy.visit("https://www.automationpratice.com.br/checkout-one");
        cy.get("#fname").type("Bárbara");
        cy.get("#lname").type("Luna");
        cy.get("#cname").type("MAP");
        cy.get("#email").type("barbar01@teste.com");
        cy.get("#country").select(1);
        cy.get("#city").select(1);
        cy.get("#zip").type("123456");
        cy.get("#faddress").type("Rua Santana, 123");
        cy.get("#messages").type("Nada para escrever");
        cy.get("#materialUnchecked").click();
        cy.contains("button", "Save").click();
        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!");

        cy.get("#html").check().should("be.checked");
        cy.contains("button", "Place Order").click();
        cy.contains("h3", "Congrats! Your order was created with sucess!")
            .should("be.visible");

    })

});