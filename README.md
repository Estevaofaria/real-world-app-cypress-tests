# Automação de Testes E2E com Cypress — Real World App

![Cypress](https://img.shields.io/badge/Testado%20com-Cypress-04C38E)
![JavaScript](https://img.shields.io/badge/Linguagem-JavaScript-yellow)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-green)

---

## Sobre o projeto

Este repositório reúne os testes automatizados end-to-end desenvolvidos com **Cypress** durante o curso **Guardião da Qualidade (LumeStack)**.

Os testes rodam contra o **Real World App**, aplicação open source da equipe do Cypress que simula um sistema bancário (cadastro, login, transferências e histórico de transações).

Aplicação original: https://github.com/cypress-io/cypress-realworld-app

---

## Cenários cobertos

| Exercício | Feature | Cenário positivo | Cenário negativo |
|---|---|---|---|
| 1 | Login | Login com credenciais válidas | Login inválido e campos obrigatórios vazios |
| 1 | Registro de usuário | Cadastro com dados válidos | Campo obrigatório vazio e senhas diferentes |
| 2 | Enviar dinheiro | Envio com saldo suficiente | Envio com saldo insuficiente |
| 3 | Histórico de transações | Usuário com transações anteriores | Usuário novo, sem transações |

Os casos de teste detalhados estão em [`docs/casos-de-teste.md`](docs/casos-de-teste.md).

> **Bug encontrado:** no cenário *Enviar dinheiro com saldo insuficiente* (CT-02), a aplicação permite concluir a transação em vez de bloquear. O teste valida o comportamento esperado e, por isso, falha, evidenciando o defeito.

---

## Tecnologias

- Cypress
- JavaScript
- Node.js

---

## Estrutura do projeto

```
real-world-app-cypress-tests/
├── cypress/
│   ├── e2e/
│   │   ├── 01-login.cy.js
│   │   ├── 01-signup.cy.js
│   │   ├── 02-send-money.cy.js
│   │   └── 03-transaction-history.cy.js
│   ├── fixtures/
│   │   └── users.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── docs/
│   ├── casos-de-teste.md
│   └── gifs/
├── cypress.config.js
├── package.json
└── README.md
```

- **e2e**: cenários de teste automatizados
- **fixtures**: dados reutilizáveis (usuários e conta bancária)
- **support**: comandos customizados (`login`, `signup`, `completeOnboarding`, `getBySel`)
- **docs**: casos de teste e evidências (GIFs das execuções)

---

## Como executar

### Pré-requisitos

- Git
- Node.js (versão recomendada pelo Real World App)
- Yarn Classic (v1) para a aplicação
- npm para este projeto de testes

### 1. Subir a aplicação

```bash
git clone https://github.com/cypress-io/cypress-realworld-app.git
cd cypress-realworld-app
yarn install
yarn dev
```

Mantenha este terminal aberto. A aplicação usa as portas 3000 (frontend) e 3001 (API).

### 2. Instalar os testes

Em outro terminal:

```bash
git clone https://github.com/SEU-USUARIO/real-world-app-cypress-tests.git
cd real-world-app-cypress-tests
npm install
```

### 3. Executar

```bash
npm test          # modo headless
npm run test:open # modo interativo
```

A URL base dos testes é `http://localhost:3000`.

---

## Estratégia de automação

- Um arquivo de teste por feature
- Comandos reutilizáveis e dados centralizados em fixtures
- Seletores estáveis via atributo `data-test`
- Cobertura de fluxos positivos e negativos
- Usuários novos gerados com `Date.now()` para evitar conflito entre execuções
