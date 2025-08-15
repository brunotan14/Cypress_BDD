/// <reference types="cypress" />

export default{
    acessRegister(){
        cy.visit('/')
        .get("#top_header")
        cy.get('.fa-lock').click()
    }, 

    registerError(mensagem){
        cy.get(".errorLabel").should('have.text', mensagem)
    }, 

    entername(name){
        cy.get('#user').type(name)
    },

    enteremail(email){
        cy.get('#email').type(email)
    },

    enterpassword(password){
        cy.get('#password').type(password)
    },
    
    registerSucess(mensagem){
        cy.get('.swal2-popup').should('be.visible')
        

    }
}