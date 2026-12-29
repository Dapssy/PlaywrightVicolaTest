# Playwright Coffee Shop Tests

This is a standalone Playwright version of the Cypress login and coffee order tests. It lives beside the Cypress project so the two projects remain independent.

## Run locally from Command Prompt

```cmd
cd /d C:\Users\dapss\OneDrive\Desktop\PlaywrightNov
set "CYPRESS_EMAIL=your-test-account-email"
set "CYPRESS_PASSWORD=your-test-account-password"
npm test
```

Keep the Command Prompt window open while tests run. These variables are only set for that terminal session.

To open Playwright's interactive test UI:

```cmd
npm run test:ui
```

## GitHub Actions

The workflow runs on pushes to `main`, can be started manually, and is scheduled for **07:00 UTC every Monday and Friday**.

After adding this project to a GitHub repository, configure these repository secrets under **Settings > Secrets and variables > Actions**:

- `CYPRESS_EMAIL`: email for the test account.
- `CYPRESS_PASSWORD`: password for the test account.

The workflow uses the same secret names as the Cypress project. No credential values belong in this repository.
