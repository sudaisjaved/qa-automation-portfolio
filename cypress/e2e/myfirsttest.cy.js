describe("Testing user, password and login fields", () => {
    it("T", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.get("[name='username']").type("Admin")
        cy.get("[name='password']").type("admin123")
        cy.get(".orangehrm-login-button").click()
    })
})
