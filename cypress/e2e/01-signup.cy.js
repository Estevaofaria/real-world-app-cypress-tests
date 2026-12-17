describe('Signup', () => {
  beforeEach(() => {
    cy.visit('/signup')
  })

  it('should create a new account successfully', () => {
    const username = `user_${Date.now()}`

    cy.get('[data-test="signup-first-name"] input').type('Test')
    cy.get('[data-test="signup-last-name"] input').type('User')
    cy.get('[data-test="signup-username"] input').type(username)
    cy.get('[data-test="signup-password"] input').type('s3cret')
    cy.get('[data-test="signup-confirmPassword"] input').type('s3cret')

    cy.get('[data-test="signup-submit"]').should('not.be.disabled').click()

    cy.url().should('include', '/signin')
  })

  it('should require a first name', () => {
    cy.get('[data-test="signup-first-name"] input').focus().blur()

    cy.get('#firstName-helper-text')
      .should('contain', 'First Name is required')
  })

  it('should show an error when passwords do not match', () => {
    cy.get('[data-test="signup-password"] input').type('s3cret')
    cy.get('[data-test="signup-confirmPassword"] input').type('outrasenha').blur()

    cy.get('#confirmPassword-helper-text')
      .should('contain', 'Password does not match')
  })
})