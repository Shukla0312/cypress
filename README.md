# Cypress Production-Grade Automation Framework

This repository contains a production-style Cypress automation framework for UI and API validation.

**Author:** Rahul Shukla

## Framework Highlights

- Page Object Model (POM)
- Test data management using fixtures
- Multi-environment support via `config/*.json`
- Custom commands for login, logout, API calls, stable UI waits, and locator helpers
- UI and API automation coverage
- Mochawesome reporting with screenshots on failure
- GitHub Actions CI workflow
- Structured logging via node task events
- Browser host blocking for third-party trackers (`*.backtrace.io`) to reduce flaky UI page loads

## Project Structure

```
/cypress
  /e2e
    /ui
    /api
  /pages
  /locators
  /fixtures
  /support
    commands.js
    apiCommands.js
/config
/reports
```

## Setup

1. Install dependencies

```bash
npm install
```

2. Run all tests in development mode (headless)

```bash
npm run cypress:run
```

3. Run all tests in headed Chrome (recommended for local stability)

```bash
npx cypress run --env config=dev --headed --browser chrome
```

4. Run a specific environment

```bash
npx cypress run --env config=staging
```

5. Open interactive Cypress runner

```bash
npm run cypress:open
```

## Current Test Strategy

- UI specs use fresh authentication in `beforeEach`.
- Each UI test starts from a clean browser state:
  - `cy.clearCookies()`
  - `cy.clearLocalStorage()`
  - `cy.login(...)`
- `LoginPage.visit()` uses retry-enabled `cy.visit('/')` with a higher visit timeout for better multi-spec reliability.

## Reports

After execution, Mochawesome reports are written to:

- `reports/mochawesome`

## Custom Commands

- `cy.login(username, password)`
- `cy.logout()`
- `cy.apiRequest(options)`
- `cy.getByTestId(testId)`
- `cy.waitForStableUI()`

## CI/CD

The workflow is configured in `.github/workflows/cypress.yml` and runs Cypress tests on push and pull requests.

## Execution Examples

```bash
npx cypress run --env config=dev
npx cypress run --env config=staging
npx cypress run --env config=dev --headed --browser chrome
npx cypress run --env config=dev --spec "cypress/e2e/ui/cart.spec.js,cypress/e2e/ui/checkout.spec.js" --headed --browser chrome
npx cypress open
```

## Latest Execution Proof

All specs passing in headed Chrome:

![All specs passed run proof](/Users/rahul/.cursor/projects/Users-rahul-Desktop-Projects-cypress/assets/Screenshot_2026-05-01_at_10.33.11_PM-cdc7b34e-6d6f-4226-bea4-011726391c7e.png)

## Notes

- Use `config/*.json` to manage environment-specific values.
- Keep tests clean with page objects and locators.
- Avoid hard-coded selectors in test files. Use page object methods instead.
