# Test Plan

## Objective
Verify the main shopping journey of SauceDemo and catch regressions.

## Scope
**In:** login/logout, product list and sorting, cart, checkout, automated accessibility checks, sample API checks against JSONPlaceholder.

**Out:** real payments, performance, security, visual comparison, SauceDemo backend APIs, faulty demo users.

## Approach
Automated UI tests with Playwright (POM and fixtures). Each test starts in a new browser context. `@smoke` covers critical paths; `@regression` covers everything.

## Environment
Node.js 22; Chromium, Firefox, WebKit; Windows locally and Ubuntu in CI; target https://www.saucedemo.com.

## Entry and exit criteria
**Entry:** application reachable and dependencies installed.
**Exit:** all planned tests executed, failures investigated, confirmed defects recorded.
