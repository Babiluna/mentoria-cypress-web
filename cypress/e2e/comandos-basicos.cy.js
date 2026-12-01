/// <reference types= 'cypress' />

describe('Comandos Básicos', () => {
  
  it('Abrir uma URL', () => {
    cy.visit('https://www.automationpratice.com.br/login');

    it('Encontrar elementos', () => {
      cy.visit('https://www.automationpratice.com.br/login');

      // get() pegar um id user
      cy.get("#user");


      //find() - encontrar um elemento dentro de outro elemento 
      //diminui a chance de encontrar mais de um elemento como get()
      cy.get(".mc-form").find(".form-control");


      //contains() - encontra um elemento com base no texto que ele contém
      //diminui o escopo com o get()
      cy.get(".mc-form").contains("send");


    });


    it('Prencher um campo', () => {
      Cy.visit('https://www.automationpratice.com.br/login')

      // cy.get('#user').type('teste@teste.com')
      //cy.get('#password').type('123456')
      cy.get(".mc-form").find(".form-control").type("meuemail@teste.com{enter}");


    });


    it("Clicar em um elemento", () => {
      Cy.visit('https://www.automationpratice.com.br/login');

      cy.get(".btnLogin").click();

      cy.get(".btnLogin").rightclick();

      cy.get(".btnLogin").dblclick();


    });

    it("Select/Dropdown", () => {
      Cy.visit('http://automationpratice.com.br/checkout-one');
      cy.get("#country").select(1)

    });

    it("Checkbox/Radio", () => {
      Cy.visit('http://automationpratice.com.br/checkout-one');
      cy.get("#materialunchecked").check();
      cy.get("#materialunchecked").uncheck();
      cy.get("#css").check();

    });


  });

});


