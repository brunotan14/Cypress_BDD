Feature: Login
    Eu como cliente 
    Quero fazer login na aplicação
    Para fazer um pedido de compra

    Scenario: Login com campo e-mail vazio
       Given Eu estou na tela de login
       When Eu clico em login
       Then Devo visualizar a mensagem 'E-mail inválido.'

    Scenario: Login com campo senha vazio
       Given Eu estou na tela de login
       And Preencho e-mail
       When Eu clico em login
       Then Devo visualizar a mensagem "Senha inválida."


    Scenario: Login com sucesso
       Given Eu estou na tela de login
       And Eu preencho minhas credenciais
       When Eu clico em login
       Then Devo visualizar mensagem de sucesso
       