# Casos de Teste — Real World App

Documento dos casos de teste que originaram a automação em Cypress.

## Exercício 1 — Login e Registro de Usuário

### Feature: Login

| ID | Cenário | Pré-condição | Passos | Resultado esperado | Arquivo |
|---|---|---|---|---|---|
| CT-L01 | Login com credenciais válidas | Usuário existente (Heath93 / s3cret) | 1. Acessar /signin 2. Informar usuário e senha 3. Clicar em "Sign In" | Usuário autenticado e redirecionado para a página inicial | `01-login.cy.js` |
| CT-L02 | Login com credenciais inválidas | Nenhuma | Informar usuário inexistente e senha incorreta e clicar em "Sign In" | Mensagem "Username or password is invalid" | `01-login.cy.js` |
| CT-L03 | Login com campos obrigatórios vazios | Nenhuma | Focar e sair do campo de usuário sem preencher | Mensagem "Username is required" | `01-login.cy.js` |

### Feature: Registro de usuário

| ID | Cenário | Pré-condição | Passos | Resultado esperado | Arquivo |
|---|---|---|---|---|---|
| CT-R01 | Registro com dados válidos | Nenhuma | 1. Acessar /signup 2. Preencher nome, sobrenome, usuário único, senha e confirmação 3. Clicar em "Sign Up" | Conta criada e onboarding exibido | `01-signup.cy.js` |
| CT-R02 | Registro com campo obrigatório vazio | Nenhuma | Focar e sair do campo "First Name" sem preencher | Mensagem "First Name is required" | `01-signup.cy.js` |
| CT-R03 | Registro com senhas diferentes | Nenhuma | Preencher senha e confirmação com valores distintos | Mensagem "Password does not match" | `01-signup.cy.js` |

## Exercício 2 — Enviar Dinheiro

| ID | Cenário | Pré-condição | Passos | Resultado esperado | Arquivo |
|---|---|---|---|---|---|
| CT-01 | Enviar dinheiro com saldo suficiente | Usuário logado com saldo maior que o valor | 1. Clicar em "New" 2. Selecionar um contato 3. Informar valor e descrição 4. Clicar em "Pay" | Pagamento concluído com mensagem de sucesso | `02-send-money.cy.js` |
| CT-02 | Enviar dinheiro com saldo insuficiente | Usuário logado, valor acima do saldo | Mesmos passos do CT-01 com valor muito alto | Sistema bloqueia o envio e exibe mensagem de erro | `02-send-money.cy.js` |

> **Bug identificado:** o Real World App permite concluir a transação mesmo sem saldo, então o CT-02 falha. Isso evidencia um defeito na regra de validação de saldo insuficiente.

## Exercício 3 — Visualizar Histórico de Transações

| ID | Cenário | Pré-condição | Passos | Resultado esperado | Arquivo |
|---|---|---|---|---|---|
| CT-03 | Visualizar histórico com transações anteriores | Usuário com transações existentes | 1. Fazer login 2. Abrir a aba "Mine" | Lista de transações exibida corretamente | `03-transaction-history.cy.js` |
| CT-04 | Visualizar histórico sem transações anteriores | Usuário recém-criado, sem transações | 1. Cadastrar usuário e concluir onboarding 2. Abrir a aba "Mine" | Mensagem "No Transactions" | `03-transaction-history.cy.js` |
