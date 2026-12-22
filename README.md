# SauceDemo – Enterprise E2E Automation Framework

End-to-end test framework for [SauceDemo](https://www.saucedemo.com/), built with Playwright and TypeScript.

[![Playwright Tests](https://github.com/Kishore8870/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Kishore8870/saucedemo-playwright-automation/actions/workflows/playwright.yml)

## Features

- Page Object Model and custom fixtures
- Data-driven login tests
- `@smoke`, `@regression` and `@a11y` tags
- Chromium, Firefox and WebKit projects, run in parallel
- Accessibility scans with axe-core
- HTML report; screenshot and video on failure; trace on first retry
- GitHub Actions pipeline

**Stack:** Playwright, TypeScript, Node.js, @axe-core/playwright, ESLint, Prettier

## Structure

```text
src/pages       page objects and selectors
src/fixtures    shared fixtures
src/utils       environment and test data helpers
src/types       shared types
tests/ui        SauceDemo browser tests
tests/api       public practice API tests
test-data       login data
docs            test documentation
```

## Coverage

| Area | Tests |
|---|---|
| Authentication | 8 |
| Inventory | 8 |
| Cart | 5 |
| Checkout | 8 |
| Accessibility | 4 |
| API (JSONPlaceholder, not SauceDemo) | 3 |

The 33 UI tests run on each of the three browsers.

## Setup

Requires Node.js 20.19 or later (22 LTS recommended).

```bash
npm ci
npx playwright install
```

Optional: copy `.env.example` to `.env` to override URLs.

## Commands

| Command | Purpose |
|---|---|
| `npm test` | All tests |
| `npm run test:smoke` | Smoke tests |
| `npm run test:regression` | Regression tests |
| `npm run test:chromium` / `test:firefox` / `test:webkit` | One browser |
| `npm run test:a11y` | Accessibility scans |
| `npm run test:api` | API tests |
| `npm run test:headed` | Visible browser (Chromium) |
| `npm run test:report` | Open the HTML report |
| `npm run lint` / `typecheck` / `format:check` | Code quality |

## CI/CD

On every push and pull request, GitHub Actions runs type, lint and format checks, then tests Chromium, Firefox, WebKit and the API in separate jobs. Each job uploads its report and failure evidence.

## Screenshots

Captured from a local build of the SauceDemo source.

![Login](screenshots/login.png)
![Inventory](screenshots/inventory.png)
![Checkout summary](screenshots/checkout-summary.png)

## Known limitations

- SauceDemo has no documented public API, so API tests use [JSONPlaceholder](https://jsonplaceholder.typicode.com/) to demonstrate API testing. They say nothing about SauceDemo's backend.
- axe-core finds only some accessibility problems. A passing scan does not prove WCAG compliance.
- Only `standard_user` and `locked_out_user` are covered, not the intentionally faulty demo users.
- The tests depend on a third-party site that can change.

## Author

Kishore D · [github.com/Kishore8870](https://github.com/Kishore8870)
