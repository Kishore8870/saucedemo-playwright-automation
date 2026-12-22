# Test Cases

Status is for Chromium against a **local build** of the SauceDemo source on 22 Dec 2026. See the [execution report](TEST-EXECUTION-REPORT.md).

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| TC-A11Y-01 | login page | No WCAG A/AA violations found by axe | Passed |
| TC-A11Y-02 | inventory page | No WCAG A/AA violations found by axe | Passed |
| TC-A11Y-03 | cart page | No WCAG A/AA violations found by axe | Passed |
| TC-A11Y-04 | checkout page | No WCAG A/AA violations found by axe | Passed |
| TC-AUTH-01 | valid user can log in | Products page opens | Passed |
| TC-AUTH-02 | rejects invalid username | Mismatch error shown | Passed |
| TC-AUTH-03 | rejects invalid password | Mismatch error shown | Passed |
| TC-AUTH-04 | rejects empty username | Username required error | Passed |
| TC-AUTH-05 | rejects empty password | Password required error | Passed |
| TC-AUTH-06 | rejects locked out user | Locked-out error | Passed |
| TC-AUTH-07 | user can log out | Login page shown | Passed |
| TC-AUTH-08 | inventory page is blocked without login | Redirected to login with error | Passed |
| TC-CART-01 | shows the selected products | Both selected items listed | Passed |
| TC-CART-02 | shows quantity and price | Quantity 1, price $29.99 | Passed |
| TC-CART-03 | removes an item | One item left, badge 1 | Passed |
| TC-CART-04 | continue shopping returns to products | Products page opens | Passed |
| TC-CART-05 | proceeds to checkout | Checkout details page opens | Passed |
| TC-CHK-01 | completes an order | Confirmation shown, cart emptied | Passed |
| TC-CHK-02 | requires firstName | First name error | Passed |
| TC-CHK-03 | requires lastName | Last name error | Passed |
| TC-CHK-04 | requires postalCode | Postal code error | Passed |
| TC-CHK-05 | summary lists the ordered items | Both items listed | Passed |
| TC-CHK-06 | totals add up | Item total = sum; total = item total + tax | Passed |
| TC-CHK-07 | cancel on details page returns to cart | Returns to cart | Passed |
| TC-CHK-08 | cancel on summary page returns to products | Returns to products | Passed |
| TC-INV-01 | lists six products | 6 products listed | Passed |
| TC-INV-02 | every product has a name and a price | Each has a name and a $ price | Passed |
| TC-INV-03 | sorts by price low to high | Prices ascending | Passed |
| TC-INV-04 | sorts by price high to low | Prices descending | Passed |
| TC-INV-05 | sorts by name in both directions | Names Z-A, then A-Z | Passed |
| TC-INV-06 | adds products and updates the badge | Badge shows 1, then 2 | Passed |
| TC-INV-07 | removes a product and clears the badge | Badge disappears | Passed |
| TC-INV-08 | shows matching product details | Same name and price on detail page | Passed |
| TC-API-01 | Get a single post (JSONPlaceholder) | 200, JSON, post 1 | Blocked: host unreachable |
| TC-API-02 | Get a missing post (JSONPlaceholder) | 404 | Blocked: host unreachable |
| TC-API-03 | Create a post (JSONPlaceholder) | 201, echoes the data | Blocked: host unreachable |
