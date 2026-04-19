describe('Checkout', () => {

  beforeEach(() => {
    cy.login('standard')
    cy.addToCart('sauce-labs-backpack')
    cy.get('.shopping_cart_link').click()
    cy.get('[data-test="checkout"]').click()
  })

  it('completes checkout with valid details', () => {
    cy.get('[data-test="firstName"]').type('John')
    cy.get('[data-test="lastName"]').type('Doe')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.get('.complete-header').should('contain', 'Thank you for your order')
  })

  it('shows error when first name is missing', () => {
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'First Name is required')
  })

  it('shows error when last name is missing', () => {
    cy.get('[data-test="firstName"]').type('John')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Last Name is required')
  })

  it('shows error when postal code is missing', () => {
    cy.get('[data-test="firstName"]').type('John')
    cy.get('[data-test="lastName"]').type('Doe')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Postal Code is required')
  })

})
