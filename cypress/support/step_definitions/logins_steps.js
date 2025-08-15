/// <reference types="cypress" />

import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/login_pages";
Given ('Eu estou na tela de login', () => {
    LoginPage.acessLogin()
})

When ('Eu clico em login', () => {
    cy.get('#btnLogin').click()
})

Then ('Devo visualizar a mensagem {string}', (mensagem) => {
    LoginPage.messageError(mensagem)
})

Given ('Preencho e-mail', () => {
    LoginPage.enterEmnail('email@email.com')
})

Given ('Eu preencho minhas credenciais', () => {
    LoginPage.enterEmnail('email@email.com')
    LoginPage.enterPassword('123456')
})

Then ('Devo visualizar mensagem de sucesso', (mensagem) => {
    LoginPage.messageSucess("email@email.com")
})
