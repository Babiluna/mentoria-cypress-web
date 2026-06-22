
export function acessarCadastro() {
    cy.visit('/register')
}

export function preencheNome(nome) {
    cy.get('#username').type(nome)
}

export function preencheEmail(email) {
    cy.get('#email').type(email)
}

export function preencheSenha(senha) {
    cy.get('#password').type(senha)
}

export function cadastrar() {
    cy.get('#btnRegister').click()


}

export function validarCadastroSucesso() {
    cy.get('#btnRegister').should('be.visible')

}

export function cadastrarUsuario(nome, email, senha) {
    acessarCadastro()
    preencheNome(nome)
    preencheEmail(email)
    preencheSenha(senha)
    cadastrar()

}