const { test, expect } = require('./fixtures')

test.describe('Coffee Shop Login', () => {
  test('logs in with valid credentials', async ({ loginPage, credentials }) => {
    const { email, password } = credentials
    await loginPage.login(email, password)
    await expect(loginPage.logoutLink).toBeVisible()
  })

  test('shows an error for an invalid password', async ({ loginPage, credentials }) => {
    const { email, password } = credentials
    await loginPage.login(email, `${password}-invalid`)
    await expect(loginPage.invalidCredentialsMessage).toBeVisible()
  })
})
