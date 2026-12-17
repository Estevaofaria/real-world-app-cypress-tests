// Seleciona elemento pelo atributo data-test (padrão do Real World App)
Cypress.Commands.add("getBySel", (selector, ...args) => {
  return cy.get(`[data-test="${selector}"]`, ...args);
});

// Seleciona elemento cujo data-test CONTÉM o texto informado
Cypress.Commands.add("getBySelLike", (selector, ...args) => {
  return cy.get(`[data-test*="${selector}"]`, ...args);
});

// Faz login pela interface
Cypress.Commands.add("login", (username, password) => {
  cy.visit("/signin");
  cy.getBySel("signin-username").type(username);
  cy.getBySel("signin-password").type(password);
  cy.getBySel("signin-submit").click();
});

// Preenche e envia o formulário de cadastro
Cypress.Commands.add("signup", ({ firstName, lastName, username, password }) => {
  cy.visit("/signup");
  cy.getBySel("signup-first-name").type(firstName);
  cy.getBySel("signup-last-name").type(lastName);
  cy.getBySel("signup-username").type(username);
  cy.getBySel("signup-password").type(password);
  cy.getBySel("signup-confirmPassword").type(password);
  cy.getBySel("signup-submit").click();
});

// Conclui o onboarding (criação da conta bancária) de um usuário novo
Cypress.Commands.add("completeOnboarding", (bankAccount) => {
  cy.getBySel("user-onboarding-next").click();
  cy.getBySel("bankaccount-bankName-input").type(bankAccount.bankName);
  cy.getBySel("bankaccount-routingNumber-input").type(bankAccount.routingNumber);
  cy.getBySel("bankaccount-accountNumber-input").type(bankAccount.accountNumber);
  cy.getBySel("bankaccount-submit").click();
  cy.getBySel("user-onboarding-next").click();
  cy.getBySel("user-onboarding-dialog-title").should("contain", "Finished");
  cy.getBySel("user-onboarding-next").click();
});

// Abre o fluxo de nova transação e escolhe o primeiro contato da lista
Cypress.Commands.add("startNewTransaction", () => {
  cy.getBySelLike("new-transaction").click();
  cy.getBySel("user-list-item").should("exist");
  cy.getBySel("user-list-item").first().click({ force: true });
});
