# Sauce Demo E2E Automation Tests

Cypress test suite for saucedemo.com covering login, product listing, cart, and checkout flows.

## Test Coverage

- **Login**: Valid/invalid credentials, locked user, empty fields
- **Product Listing**: Display, sorting (A-Z, Z-A, price low-high, price high-low)
- **Cart**: Add/remove items, item count
- **Checkout**: Form validation, successful order completion

## Tech Stack

- Cypress 13+
- Custom Commands
- Fixtures for test data
- Page Object Model ready structure

## Running Tests

```bash
npm install
npx cypress open
```

## Test Structure

- `cypress/e2e/` - Test files
- `cypress/support/commands.js` - Custom commands (login, addToCart)
- `cypress/fixtures/users.json` - Test data
