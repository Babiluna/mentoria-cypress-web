///<reference types = "cypress"/>
import { faker } from '@faker-js/faker';


describe(`Cadastro de usuário`, () => {


    it(`Cadastro de usuário com sucesso`, () => {
        acessarCadastro();
        preencheNome('Bárbara');
        preencheEmail('barbara@teste.com');
        preencheSenha('123456');
        cadastrar();
        validarCadastroSucesso();

    });

    it(`Cadastro de usuário com e-mail inválido`, () => {
        acessarCadastro();
        preencheNome('Bárbara');
        preencheEmail('vjzxg5454xgjxgz');
        preencheSenha('123456');
        cadastrar();
        validarCadastroSucesso();

    });

    it(`Cadastro de usuário com e-mail sem o @`, () => {
        acessarCadastro();
        preencheNome('Bárbara');
        preencheEmail('barbarabarbara.com');
        preencheSenha('123456');
        cadastrar();
        validarCadastroSucesso();

    });

    
});