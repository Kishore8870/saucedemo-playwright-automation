# Test Execution Report

**Date:** 22 December 2026
**Environment:** Linux, Node.js 22, headless Chromium (@sparticuz/chromium binary), one worker, video off.
**Target:** local build of [saucelabs/sample-app-web](https://github.com/saucelabs/sample-app-web) (main branch). The live site was **not** reachable from this environment.

| Run | Result |
|---|---|
| Chromium UI suite (includes accessibility) | 33 passed, 0 failed |
| API suite (JSONPlaceholder) | 3 failed: host unreachable from the test environment |
| Firefox | Not run |
| WebKit | Not run |
| Live https://www.saucedemo.com | Not run |

Also checked: type check, lint and format pass. A temporary failing test produced a screenshot, a trace on retry and an HTML report. Video capture and the GitHub Actions workflow have not been run.

Update this report with your own results after running against the live site.
