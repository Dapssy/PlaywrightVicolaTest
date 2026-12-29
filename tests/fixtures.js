const { test: base, expect } = require('@playwright/test')
const LoginPage = require('../pages/LoginPage')
const OrderPage = require('../pages/OrderPage')
const { getCredentials } = require('./credentials')

const test = base.extend({
  credentials: async ({}, use) => {
    await use(getCredentials())
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
  orderPage: async ({ page }, use) => {
    await use(new OrderPage(page))
  },
})

module.exports = { test, expect }
