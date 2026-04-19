describe('Cart', () => {

  beforeEach(() => {
    cy.login('standard')
  })

  it('adds item to cart', () => {
    cy.addToCart('sauce-labs-backpack')
    cy.get('.shopping_cart_badge').should('have.text', '1')
  })

  it('shows correct count with multiple items', () => {
    cy.addToCart('sauce-labs-backpack')
    cy.addToCart('sauce-labs-bike-light')
    cy.get('.shopping_cart_badge').should('have.text', '2')
  })

  it('removes item from cart', () => {
    cy.addToCart('sauce-labs-backpack')
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_badge').should('not.exist')
  })

  it('shows item on cart page', () => {
    cy.addToCart('sauce-labs-backpack')
    cy.get('.shopping_cart_link').click()
    cy.get('.cart_item').should('have.length', 1)
    cy.get('.inventory_item_name').should('contain', 'Sauce Labs Backpack')
  })

})
