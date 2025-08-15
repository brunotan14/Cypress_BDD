Feature: Cadastro de usuário
   Eu como usuário de rede
   Quero fazer um pedido de compra 
   Porém ainda não possuo login
   Quero fazer uma conta no sistema


   Scenario: cadastro com nome vazio
      Given Eu estou na página de cadastro
      When Eu clico em registrar
      Then Devo ver a mensagem "O campo nome deve ser prenchido"

    Scenario: Cadastro com email vazio
      Given Eu estou na página de cadastro
      And Digito meu nome
      When Eu clico em registrar
      Then Devo ver a mensagem "O campo e-mail deve ser prenchido corretamente"

   Scenario: Cadastro com formato de email fora do padrão
      Given Eu estou na página de cadastro
      And preencho minhas informações
      When Eu clico em registrar
      Then Devo ver a mensagem de ""

    Scenario: Cadastro com senha vazia
       Given Eu estou na página de cadastro
       And Preencho meu nome e email
       When Eu clico em registrar
       Then Devo ver a mensagem "O campo senha deve ter pelo menos 6 dígitos"


    Scenario: Cadastro realizado com sucesso
       Given Eu estou na página de cadastro
       And Preencho minhas informações 
       When Eu clico em registrar
       Then Devo ver a mensagem sucesso