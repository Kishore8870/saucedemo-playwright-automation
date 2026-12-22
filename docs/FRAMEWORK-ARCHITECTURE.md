# Framework Architecture

```mermaid
flowchart LR
  S[Specs] --> F[Fixtures] --> P[Page objects] --> A[SauceDemo]
  D[Test data] --> S
  E[env.ts] --> C[playwright.config.ts] --> S
  S --> R[HTML report]
```

- **Page objects** (`src/pages`) hold selectors and actions. Assertions stay in the specs.
- **Fixtures** create page objects for each test. `loggedIn` signs in first.
- **Selectors** use `data-test` attributes (`testIdAttribute`) and roles.
- **Configuration** reads `.env` if present, otherwise public demo defaults.
- **Test data** for invalid logins is in `test-data/users.json`.
- **Reporting:** HTML report with screenshots, video and trace. axe results are attached to each accessibility test.
