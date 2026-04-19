describe('Product Listing', () => {

  beforeEach(() => {
    cy.login('standard')
  })

  it('displays all 6 products', () => {
    cy.get('.inventory_item').should('have.length', 6)
  })

  it('sorts products A to Z', () => {
    cy.get('.product_sort_container').select('Name (A to Z)')
    cy.get('.inventory_item_name').then((items) => {
      const names = [...items].map(i => i.innerText)
      expect(names).to.deep.equal([...names].sort())
    })
  })

  it('sorts products Z to A', () => {
    cy.get('.product_sort_container').select('Name (Z to A)')
    cy.get('.inventory_item_name').then((items) => {
      const names = [...items].map(i => i.innerText)
      expect(names).to.deep.equal([...names].sort().reverse())
    })
  })

  it('sorts products price low to high', () => {
    cy.get('.product_sort_container').select('Price (low to high)')
    cy.get('.inventory_item_price').then((items) => {
      const prices = [...items].map(i => parseFloat(i.innerText.replace('$', '')))
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.lte(prices[i + 1])
      }
    })
  })

  it('sorts products price high to low', () => {
    cy.get('.product_sort_container').select('Price (high to low)')
    cy.get('.inventory_item_price').then((items) => {
      const prices = [...items].map(i => parseFloat(i.innerText.replace('$', '')))
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.gte(prices[i + 1])
      }
    })
  })

})
