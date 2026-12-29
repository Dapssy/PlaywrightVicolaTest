class LoginPage {
  constructor(page) {
    this.page = page
    this.email = page.locator('[name="login-email"], [name="login-emails"]').first()
    this.password = page.locator('#login-password')
    this.submitButton = page.locator('#login-submit')
    this.logoutLink = page.getByText('Log out')
    this.invalidCredentialsMessage = page.getByText('Invalid email or password')
  }

  async login(email, password) {
    await this.page.goto('login')
    await this.email.fill(email)
    await this.password.fill(password)
    await this.submitButton.click()
  }
}

module.exports = LoginPage
