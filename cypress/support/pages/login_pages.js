/// <reference types="cypress" />

export default{
   acessLogin(){
       cy.visit('/')
         .get("#top_header")
       cy.get('.fa-user').click(
           
       )
   },
   enterEmnail(email){
       cy.get('#user').type(email)
   },
   enterPassword(password){
       cy.get('#password').type(password)
   },
   messageError(mensagem){
       cy.get(".invalid_input").should('have.text', mensagem)
   },

   messageSucess(email){
      cy.get('#swal2-title')
        .should('be.visible')
        .should('have.text', "Login realizado")

    cy.get("#swal2-html-container")
        .should('be.visible')
        .should('have.text', `Olá, ${email}`)
   }

}