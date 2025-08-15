import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import Register from "../pages/register_pages";
import { faker } from '@faker-js/faker';

Given ('Eu estou na página de cadastro', () => {
    Register.acessRegister()    
})

When ('Eu clico em registrar', () => {
    cy.get('#btnRegister').click()
})

Then ('Devo ver a mensagem {string}', (mensagem) => {
    Register.registerError(mensagem)
})

Given ('Digito meu nome', () => {
    Register.entername(faker.person.fullName())
})

Given ('Preencho meu nome e email', () => {
    Register.entername(faker.person.fullName())
    Register.enteremail(faker.internet.email())
})

Given ('Preencho minhas informações', () => {
    Register.entername(faker.person.fullName())
    Register.enteremail(faker.internet.email())
    Register.enterpassword(faker.internet.password())
})

Then ('Devo ver a mensagem sucesso', (mensagem) => {
    Register.registerSucess(mensagem)
})