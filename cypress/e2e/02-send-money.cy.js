describe('Send Money', () => {
  beforeEach(() => {
    cy.visit('/signin')
    cy.get('[data-test="signin-username"] input').type('Heath93')
    cy.get('[data-test="signin-password"] input').type('s3cret')
    cy.get('[data-test="signin-submit"]').click()
    cy.url().should('not.include', '/signin')
  })

  it('should send money successfully', () => {
    cy.get('[data-test="nav-top-new-transaction"]').click()

    cy.get('[data-test="user-list-search-input"]')
      .should('be.visible')
      .type('Kristian Bradtke', { force: true })

    cy.get('[data-test^="user-list-item-"]').first().click()

    cy.get('[data-test="transaction-create-amount-input"] input').type('500')
    cy.get('[data-test="transaction-create-description-input"] input').type('Empréstimo')
    cy.get('[data-test="transaction-create-submit-payment"]').click()

    cy.get('[data-test="alert-bar-success"]').should('be.visible')
  })

  it('incorrectly allows payment with insufficient funds', () => {
    cy.get('[data-test="nav-top-new-transaction"]').click()

    cy.get('[data-test="user-list-search-input"]')
      .should('be.visible')
      .type('Kristian Bradtke', { force: true })

    cy.get('[data-test^="user-list-item-"]').first().click()

    cy.get('[data-test="transaction-create-amount-input"] input').type('5000')
    cy.get('[data-test="transaction-create-description-input"] input').type('Valor alto')
    cy.get('[data-test="transaction-create-submit-payment"]').click()

    cy.contains('Paid $5,000.00 for Valor alto').should('be.visible')
  })
})