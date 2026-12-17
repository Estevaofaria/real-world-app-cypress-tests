
const user = require('../fixtures/users.json')

describe('Login', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('should successfully log in with valid credentials', () => {
    cy.get('input[name="username"]').type(user.valid.username)
    cy.get('input[name="password"]').type(user.valid.password)
    cy.get('button[type="submit"]').click()

    cy.get('[data-test="sidenav-username"]')
      .should('be.visible')
      .and('contain', user.valid.username)
  })

  it('should not allow login with invalid credentials', () => {
    cy.get('input[name="username"]').type(user.invalid.username)
    cy.get('input[name="password"]').type(user.invalid.password)
    cy.get('button[type="submit"]').click()

    cy.get('[data-test="signin-error"]')
      .should('be.visible')
      .and('contain', 'Username or password is invalid')
  })

  it('should require a username', () => {
    cy.get('input[name="username"]').focus().blur()

    cy.get('#username-helper-text')
      .should('contain', 'Username is required')
  })
})
