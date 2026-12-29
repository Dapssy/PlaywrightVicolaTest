class OrderPage {
  constructor(page) {
    this.page = page
    this.quantity = page.locator('#order-quantity')
    this.address = page.locator('[name="order-address"]')
    this.submitButton = page.locator('#order-submit')
    this.successMessage = page.getByText('Order placed successfully')
  }

  async selectCoffee(coffee) {
    await this.page.locator(`[data-cy="coffee-${coffee}"]`).click()
  }

  async selectSize(size) {
    await this.page.locator(`[data-cy="size-${size}"]`).click()
  }

  async setQuantity(quantity) {
    await this.quantity.fill(String(quantity))
  }

  async fillAddress(address) {
    await this.address.fill(address)
  }

  async submit() {
    await this.submitButton.click()
  }

  async placeOrder({ coffee, size, quantity, address }) {
    await this.selectCoffee(coffee)
    await this.selectSize(size)
    await this.setQuantity(quantity)
    await this.fillAddress(address)
    await this.submit()
  }
}

module.exports = OrderPage
