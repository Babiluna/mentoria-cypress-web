
///<reference types = "cypress"/>
import { faker } from '@faker-js/faker';


const telas = [
    { dispositivos: 'Desktop', largura: 1280, altura: 720 },
    { dispositivos: 'Tablet', largura: 768, altura: 1024 },
    { dispositivos: 'Celular (iphone X)', largura: 375, altura: 812 }
]


telas.forEach((tela) => {
    describe(`Login - ${tela.disposito}`, () => {
        beforeEach(() => {
            //Dado
            //Acessar a página de login
            cy.viewport(tela.largura, tela.altura);
            cy.visit('/login');

            //como o /login está na base url, não preciso colocar todo o 
            //o endereço, é só colocar o /login que ele já entende que é o endereço completo,
            //pois o endereço completo já esta na baseurl do config. O beforeEach é para acessar 
            // a página de login antes de cada teste
            //assim não é necessário colocar o cy.visit('/login') em cada teste.
        });

        it(`Login com sucesso - ${tela.disposito}`, () => {
            //Preencher email e senha
            //cy.get('#user').type(faker.internet.email());
            cy.preencherEmail(faker.internet.email());
            cy.get('#password').type(faker.string.numeric(6))
                .should('have.attr', 'type', 'password');

            //Quando
            //Clicar no botão de login/clicar em entrar
            cy.clicarLogin();

            //Então
            //validar que o login foi realizado com sucesso/ monstrar na tela login com sucesso
            cy.get('#swal2-title')
                .should('have.text', 'Login realizado')
                .should('be.visible');


        });

        it(`Login e-mail vazio - ${tela.disposito}`, () => {

            cy.get('#user').type('have.value', '');
            cy.get('#password').type(faker.string.numeric(6));
            cy.get('#btnLogin').click();
            cy.get('.invalid_input')
                .should('have.text', 'E-mail inválido.')
                .should('be.visible');


        });

        it(`Login senha vazia - ${tela.disposito}`, () => {
            cy.get('#user').type(faker.internet.email());
            cy.clicarLogin();
            cy.get('.invalid_input')
                .should('have.text', 'Senha inválida.')
                .should('be.visible');

        });

        it(`Login e-mail inválido - ${tela.disposito}`, () => {
            //cy.get('#user').type(faker.string.numeric(6));
            cy.preencherEmail(faker.string.numeric(6));
            cy.get('#password').type(faker.string.numeric(6));
            cy.clicarLogin();
            cy.get('.invalid_input')
                .should('have.text', 'E-mail inválido.')
                .should('be.visible');

        });

        it(`Login senha inválida - ${tela.disposit}`, () => {
            cy.get('#user').type(faker.internet.email());
            cy.get('#password').type(faker.string.numeric(4));
            cy.clicarLogin();
            cy.get('.invalid_input')
                .should('have.text', 'Senha inválida.')
                .should('be.visible');

        });

        it(`Botão ainda não tem conta - ${tela.disposito}`, () => {
            cy.get('#createAccount').click();
            cy.get('.account_form')
                .find('h3')
                .should('have.text', 'Cadastro de usuário')
                .should('be.visible');

        });
    });

});