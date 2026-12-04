
///<reference types = "cypress"/>
import { faker } from '@faker-js/faker';


describe('Checkout', () => {

    beforeEach(() => {
        cy.login('barbar01@teste.com', '123456');
    });


    it(`Checkout com sucesso - Direct Bank`, () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();
        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!");

        cy.clicarDirectBank().should("be.checked");
        cy.contains("button", "Place Order").click();
        cy.contains("h3", "Congrats! Your order was created with sucess!")
            .should("be.visible");

    })

    it(`Checkout com sucesso - Banco Móvel`, () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();
        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!");

        cy.clicarBancoMovel().should("be.checked");
        cy.contains("button", "Place Order").click();
        cy.contains("h3", "Congrats! Your order was created with sucess!")
            .should("be.visible");

    })

    it(`Checkout com sucesso - PayPal`, () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();
        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!");

        cy.clicarPayPal().should("be.checked");
        cy.contains("button", "Place Order").click();
        cy.contains("h3", "Congrats! Your order was created with sucess!")
            .should("be.visible");


    })

    it("Primeiro nome vazio", () => {
        cy.acessarCheckout();
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo First Name deve ser prenchido');

        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")

    })

    it("Segundo nome vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Last Name deve ser prenchido');

        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")

    })

    it("Nome da empresa vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Company deve ser prenchido');

        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")

    })

    it("Email vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo E-mail deve ser prenchido ou é inválido');


    })

    it("País vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Country deve ser prenchido');


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })

    it("Cidade vazia", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo City deve ser prenchido');


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })

    it("Cep vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Zip Code deve ser prenchido');


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })

    it("Endereço vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Address deve ser prenchido');


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })

    it("Notas Adicionais vazio", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.clicarSalvarAgenda();
        cy.clicarSalvar();

        cy.get('#errorMessageFirstName')
            .should('be.visible')
            .and('contain', 'O campo Additional Notes deve ser prenchido');


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })

    it.only("Salvar na agenda sem check", () => {
        cy.acessarCheckout();
        cy.preencherPrimeiroNome("Bárbara");
        cy.preencherSegundoNome("Luna");
        cy.preencherEmpresa("MAP");
        cy.preencherEmail("barbar01@teste.com");
        cy.preencherPais();
        cy.preencherCidade();
        cy.preencherCep("123456");
        cy.preencherEndereçoCompleto("Rua Santana, 123");
        cy.preencherNotasAdicionais("Nada para escrever");
        cy.clicarSalvar();


        cy.get(".check-out-form h3")
            .should("be.visible")
            .and("contain", "Billings Information registred with success!")
    })
})