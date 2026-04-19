describe('Login', () => {

  // ── Positive ──────────────────────────────────────
  it('logs in successfully with valid credentials', () => {
    cy.login('standard')
    cy.url().should('include', '/inventory.html')
    cy.get('.inventory_list').should('be.visible')
  })

  // ── Negative ──────────────────────────────────────
  it('shows error with wrong password', () => {
    cy.login('invalid')
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match')
  })

  it('shows error for locked out user', () => {
    cy.login('locked')
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out')
  })

  it('shows error when fields are empty', () => {
    cy.visit('/')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username is required')
  })

})
