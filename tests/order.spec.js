const { test, expect } = require('./fixtures')

test('places an Americano order', async ({ loginPage, orderPage, credentials }) => {
  const { email, password } = credentials
  await loginPage.login(email, password)
  await expect(loginPage.logoutLink).toBeVisible()

  await orderPage.placeOrder({
    coffee: 'americano',
    size: 'large',
    quantity: 3,
    address: '123 Main St, Anytown, USA',
  })

  await expect(orderPage.successMessage).toBeVisible()
})
