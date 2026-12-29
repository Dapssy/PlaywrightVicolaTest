function getCredentials() {
  const { CYPRESS_EMAIL: email, CYPRESS_PASSWORD: password } = process.env

  if (!email || !password) {
    throw new Error(
      'Set CYPRESS_EMAIL and CYPRESS_PASSWORD environment variables before running the tests.',
    )
  }

  return { email, password }
}

module.exports = { getCredentials }
