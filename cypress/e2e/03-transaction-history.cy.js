describe('Transaction History', () => {
  beforeEach(() => {
    cy.visit('/signin')
    cy.get('[data-test="signin-username"] input').type('Heath93')
    cy.get('[data-test="signin-password"] input').type('s3cret')
    cy.get('[data-test="signin-submit"]').click()
    cy.url().should('not.include', '/signin')
  })

  it('should display previous transactions', () => {
    cy.get('[data-test="nav-personal-tab"]').click()

    cy.get('[data-test*="transaction-item"]')
      .should('have.length.greaterThan', 0)
  })
})