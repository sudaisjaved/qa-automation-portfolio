// cy.login('standard' | 'locked' | 'invalid')
// Loads credentials from fixtures/users.json and logs in
Cypress.Commands.add('login', (userType) => {
  cy.fixture('users').then((users) => {
    const user = users[userType]
    cy.visit('/')
    cy.get('#user-name').type(user.username)
    cy.get('#password').type(user.password)
    cy.get('#login-button').click()
  })
})

// cy.addToCart('sauce-labs-backpack')
// Clicks the Add to Cart button for a given product slug
Cypress.Commands.add('addToCart', (productSlug) => {
  cy.get(`[data-test="add-to-cart-${productSlug}"]`).click()
})
